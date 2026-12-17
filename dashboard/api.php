<?php
/**
 * Nepal Flight Hub desk receiver. One file, no database.
 *
 * 1. action=lead   (public)  Website forms post inquiries here. Stored in inbox.json until the desk picks them up.
 * 2. Desk actions  (PIN)     The desk page stores its data here as an ENCRYPTED blob. The browser encrypts it with
 *                            a key made from the PIN; this server never sees the PIN or the plain data.
 *
 * Data folder: one level above the website folder (not reachable from the web) when possible,
 * otherwise dashboard/data/ (blocked by its .htaccess).
 * Forgot the PIN? Delete the folder "nfh-desk-data" (next to public_html) in Hostinger File Manager,
 * then open /dashboard to set a new PIN and restore your latest backup file.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

const MAX_BODY = 6000000;         // 6 MB: the encrypted desk data
const LEAD_FIELD_MAX = 500;
const LEAD_PER_IP = 6;            // per 10 minutes
const LEAD_PER_DAY = 300;         // all visitors together
const INBOX_MAX = 2000;
const LOGIN_FAILS_IP = 5;         // then lock that address, doubling each time
const LOGIN_FAILS_ALL_HOUR = 30;  // all addresses together, per hour
const SESSION_IDLE = 1800;        // 30 minutes
const SESSION_MAX = 43200;        // 12 hours

function out(int $code, array $data): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    out(405, ['error' => 'POST only']);
}

$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
    || strtolower($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https'
    || in_array($_SERVER['SERVER_NAME'] ?? '', ['localhost', '127.0.0.1'], true);
if (!$https) {
    out(403, ['error' => 'https only']);
}

// Same-site only: the browser always sends Origin on POST.
$host = strtolower(preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? ''));
$origin = strtolower($_SERVER['HTTP_ORIGIN'] ?? '');
$originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
$bare = preg_replace('/^www\./', '', $host);
if ($originHost === '' || preg_replace('/^www\./', '', $originHost) !== $bare) {
    out(403, ['error' => 'origin']);
}

$len = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($len <= 0 || $len > MAX_BODY) {
    out(413, ['error' => 'size']);
}
$in = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($in)) {
    out(400, ['error' => 'json']);
}
$action = (string) ($in['a'] ?? '');

/* ---------- storage ---------- */

function data_dir(): string
{
    static $dir = null;
    if ($dir !== null) {
        return $dir;
    }
    $cands = [];
    $root = rtrim((string) ($_SERVER['DOCUMENT_ROOT'] ?? ''), '/');
    if ($root !== '') {
        $cands[] = dirname($root) . '/nfh-desk-data';
    }
    $cands[] = __DIR__ . '/data';
    foreach ($cands as $c) {
        if ((is_dir($c) || @mkdir($c, 0700, true)) && is_writable($c)) {
            if (!file_exists($c . '/.htaccess')) {
                @file_put_contents($c . '/.htaccess', "Require all denied\nDeny from all\n");
            }
            return $dir = $c;
        }
    }
    out(500, ['error' => 'storage']);
}

/** Runs $fn with an exclusive lock so two requests never write at the same time. */
function locked(callable $fn)
{
    $h = fopen(data_dir() . '/.lock', 'c');
    if (!$h || !flock($h, LOCK_EX)) {
        out(500, ['error' => 'lock']);
    }
    try {
        return $fn();
    } finally {
        flock($h, LOCK_UN);
        fclose($h);
    }
}

function rd(string $name, $default)
{
    $f = data_dir() . '/' . $name;
    if (!is_file($f)) {
        return $default;
    }
    $v = json_decode((string) file_get_contents($f), true);
    return $v === null ? $default : $v;
}

function wr(string $name, $value): void
{
    $f = data_dir() . '/' . $name;
    $tmp = $f . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if (file_put_contents($tmp, json_encode($value, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)) === false || !rename($tmp, $f)) {
        @unlink($tmp);
        out(500, ['error' => 'write']);
    }
    @chmod($f, 0600);
}

function secret(): string
{
    $s = rd('secret.json', null);
    if (!is_string($s)) {
        $s = bin2hex(random_bytes(32));
        wr('secret.json', $s);
    }
    return $s;
}

function client_id(): string
{
    $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
    $fwd = trim(explode(',', (string) ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? ''))[0]);
    return substr(hash_hmac('sha256', $ip . '|' . $fwd, secret()), 0, 24);
}

/** Counts events in a window. Returns how many happened (before this one) in $window seconds. */
function hits(array &$rl, string $key, int $window): int
{
    $now = time();
    $rl[$key] = array_values(array_filter($rl[$key] ?? [], function ($t) use ($now, $window) {
        return $t > $now - $window;
    }));
    return count($rl[$key]);
}

function clean(string $s, int $max): string
{
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
    return mb_substr(trim($s), 0, $max);
}

/* ---------- 1. website leads ---------- */

if ($action === 'lead') {
    if (trim((string) ($in['website'] ?? '')) !== '') {
        out(200, ['ok' => true]); // honeypot: pretend success
    }
    $fields = ['source', 'name', 'phone', 'email', 'from', 'to', 'departDate', 'returnDate', 'tripType', 'passengers',
        'travellerType', 'nationality', 'cabinClass', 'airline', 'notes', 'page'];
    $lead = [];
    foreach ($fields as $k) {
        $v = $in[$k] ?? '';
        if (is_string($v) || is_int($v)) {
            $v = clean((string) $v, LEAD_FIELD_MAX);
            if ($v !== '') {
                $lead[$k] = $v;
            }
        }
    }
    if (count($lead) === 0 || (count($lead) === 1 && isset($lead['page']))) {
        out(400, ['error' => 'empty']);
    }
    locked(function () use ($lead) {
        $rl = rd('lead-limits.json', []);
        $cid = client_id();
        if (hits($rl, $cid, 600) >= LEAD_PER_IP || hits($rl, '_all', 86400) >= LEAD_PER_DAY) {
            wr('lead-limits.json', $rl);
            out(429, ['error' => 'busy']);
        }
        $rl[$cid][] = time();
        $rl['_all'][] = time();
        foreach (array_keys($rl) as $k) {
            if ($k !== '_all' && $k !== $cid) {
                hits($rl, $k, 600);
                if (!$rl[$k]) {
                    unset($rl[$k]);
                }
            }
        }
        wr('lead-limits.json', $rl);

        $inbox = rd('inbox.json', []);
        if (count($inbox) >= INBOX_MAX) {
            out(507, ['error' => 'inbox full']);
        }
        $lead['id'] = 'w' . bin2hex(random_bytes(6));
        $lead['at'] = gmdate('c');
        $inbox[] = $lead;
        wr('inbox.json', $inbox);
    });
    out(200, ['ok' => true]);
}

/* ---------- 2. desk ---------- */

function auth_cfg(): ?array
{
    $a = rd('auth.json', null);
    return is_array($a) ? $a : null;
}

function salts(array $a): array
{
    return ['encSalt' => $a['encSalt'], 'authSalt' => $a['authSalt'], 'iter' => $a['iter']];
}

function valid_salts(array $in): bool
{
    return is_string($in['encSalt'] ?? null) && strlen($in['encSalt']) <= 64
        && is_string($in['authSalt'] ?? null) && strlen($in['authSalt']) <= 64
        && is_int($in['iter'] ?? null) && $in['iter'] >= 100000 && $in['iter'] <= 5000000
        && is_string($in['auth'] ?? null) && preg_match('/^[0-9a-f]{64}$/', $in['auth'])
        && is_string($in['vault'] ?? null) && strlen($in['vault']) > 10;
}

function new_session(): string
{
    $token = bin2hex(random_bytes(32));
    $s = rd('sessions.json', []);
    $now = time();
    foreach ($s as $k => $v) {
        if ($v['last'] < $now - SESSION_IDLE || $v['start'] < $now - SESSION_MAX) {
            unset($s[$k]);
        }
    }
    $s[hash('sha256', $token)] = ['start' => $now, 'last' => $now];
    wr('sessions.json', $s);
    return $token;
}

function require_session(array $in): void
{
    $t = (string) ($in['token'] ?? '');
    if (!preg_match('/^[0-9a-f]{64}$/', $t)) {
        out(401, ['error' => 'login']);
    }
    $s = rd('sessions.json', []);
    $k = hash('sha256', $t);
    $now = time();
    if (!isset($s[$k]) || $s[$k]['last'] < $now - SESSION_IDLE || $s[$k]['start'] < $now - SESSION_MAX) {
        out(401, ['error' => 'login']);
    }
    $s[$k]['last'] = $now;
    wr('sessions.json', $s);
}

function vault(): array
{
    $v = rd('vault.json', null);
    return is_array($v) ? $v : ['version' => 0, 'data' => ''];
}

$res = locked(function () use ($action, $in) {
    $a = auth_cfg();

    if ($action === 'status') {
        return ['setup' => $a !== null] + ($a ? salts($a) : []);
    }

    if ($action === 'setup') {
        if ($a !== null) {
            out(409, ['error' => 'already set up']);
        }
        if (!valid_salts($in)) {
            out(400, ['error' => 'bad setup']);
        }
        wr('auth.json', [
            'hash' => password_hash($in['auth'], PASSWORD_DEFAULT),
            'encSalt' => $in['encSalt'], 'authSalt' => $in['authSalt'], 'iter' => $in['iter'], 'created' => gmdate('c'),
        ]);
        wr('vault.json', ['version' => 1, 'data' => $in['vault'], 'saved' => gmdate('c')]);
        return ['ok' => true, 'token' => new_session(), 'version' => 1];
    }

    if ($a === null) {
        out(409, ['error' => 'not set up']);
    }

    if ($action === 'login') {
        $rl = rd('login-limits.json', []);
        $cid = client_id();
        $now = time();
        $lockUntil = (int) ($rl['lock'][$cid] ?? 0);
        if ($lockUntil > $now) {
            out(429, ['error' => 'locked', 'wait' => $lockUntil - $now]);
        }
        if (hits($rl, '_all', 3600) >= LOGIN_FAILS_ALL_HOUR) {
            out(429, ['error' => 'locked', 'wait' => 900]);
        }
        $auth = (string) ($in['auth'] ?? '');
        if (preg_match('/^[0-9a-f]{64}$/', $auth) && password_verify($auth, $a['hash'])) {
            unset($rl['fails'][$cid], $rl['lock'][$cid]);
            wr('login-limits.json', $rl);
            return ['ok' => true, 'token' => new_session()];
        }
        $fails = (int) ($rl['fails'][$cid] ?? 0) + 1;
        $rl['fails'][$cid] = $fails;
        $rl['_all'][] = $now;
        $wait = 0;
        if ($fails >= LOGIN_FAILS_IP) {
            $wait = min(3600, 60 * (2 ** ($fails - LOGIN_FAILS_IP)));
            $rl['lock'][$cid] = $now + $wait;
        }
        wr('login-limits.json', $rl);
        usleep(400000);
        out(403, ['error' => 'wrong', 'wait' => $wait]);
    }

    require_session($in);

    if ($action === 'pull') {
        $v = vault();
        return ['version' => $v['version'], 'vault' => $v['data'], 'inbox' => rd('inbox.json', [])];
    }

    if ($action === 'push' || $action === 'repin') {
        $v = vault();
        if ((int) ($in['base'] ?? -1) !== (int) $v['version']) {
            out(409, ['error' => 'changed', 'version' => $v['version']]);
        }
        if (!is_string($in['vault'] ?? null) || strlen($in['vault']) < 10) {
            out(400, ['error' => 'vault']);
        }
        if ($action === 'repin') {
            if (!valid_salts($in)) {
                out(400, ['error' => 'bad pin data']);
            }
            wr('auth.json', [
                'hash' => password_hash($in['auth'], PASSWORD_DEFAULT),
                'encSalt' => $in['encSalt'], 'authSalt' => $in['authSalt'], 'iter' => $in['iter'],
                'created' => $a['created'] ?? gmdate('c'), 'changed' => gmdate('c'),
            ]);
        }
        $ver = (int) $v['version'] + 1;
        wr('vault.json', ['version' => $ver, 'data' => $in['vault'], 'saved' => gmdate('c')]);
        $ack = is_array($in['ack'] ?? null) ? array_flip(array_map('strval', $in['ack'])) : [];
        if ($ack) {
            wr('inbox.json', array_values(array_filter(rd('inbox.json', []), function ($l) use ($ack) {
                return !isset($ack[$l['id'] ?? '']);
            })));
        }
        $r = ['ok' => true, 'version' => $ver];
        if ($action === 'repin') {
            wr('sessions.json', []);
            $r['token'] = new_session();
        }
        return $r;
    }

    if ($action === 'logout') {
        $s = rd('sessions.json', []);
        unset($s[hash('sha256', (string) $in['token'])]);
        wr('sessions.json', $s);
        return ['ok' => true];
    }

    out(400, ['error' => 'action']);
});
out(200, $res);
