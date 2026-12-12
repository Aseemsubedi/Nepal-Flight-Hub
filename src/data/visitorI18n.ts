/** Translated text for the visitor domestic-flight page (zh-Hans, fr, nl). */
export interface VisitorDict {
  lang: string;
  routeHeading: string;
  cols: [string, string, string, string];
  ask: string;
  payBy: string;
  footnote: string;
  arriveHeading: string;
  arrive: string[];
  trekHeading: string;
  trek: string[];
  agentHeading: string;
  agent: string[];
  callLine: string;
  englishLink: string;
  lead: string;
  wa: string;
  /** Show euro estimates next to USD */
  euro?: boolean;
  routes: Record<string, { label: string; bags: string; tip: string }>;
}

export const ZH: VisitorDict = {
  lang: 'zh-Hans',
  lead: '已经买好国际机票？我们为您预订尼泊尔境内航班：博卡拉、卢卡拉、久姆索姆、奇特旺、蓝毗尼和珠峰观光航班，并根据您的抵达时间安排。客服使用英语，您也可以直接发中文信息。',
  wa: 'Hi Nepal Flight Hub, 我将于 [日期] 抵达尼泊尔，需要预订国内航班。\nFrom 出发地: \nTo 目的地: \nPassengers 人数: ',
  routeHeading: '热门国内航线（外国护照票价）',
  cols: ['航线', '单程（美元）*', '行李', '提示'],
  ask: '请询价',
  payBy: '支付方式：',
  footnote:
    '*参考价，核对日期 2026 年 12 月 11 日。持外国护照（包括中国护照）的旅客支付美元票价，最终价格以付款前确认为准。“请询价”表示请发送日期，我们报当天票价。',
  arriveHeading: '抵达加德满都后转国内航班',
  arrive: [
    '国际和国内机票分开：取行李、过海关后，步行几分钟到国内航站楼重新值机。',
    '落地签、入境和取行李可能需要 1–2 小时，建议预留 3–4 小时，或改订次日早班。',
    '早班航班最准时，下午航班更容易因天气延误。',
  ],
  trekHeading: '徒步旅行者：卢卡拉和久姆索姆',
  trek: [
    '旺季大多数卢卡拉航班从拉梅查普（曼塔利）起飞，距加德满都约 4–5 小时车程。',
    '小型飞机，行李合计约 15 公斤。',
    '山区天气常导致延误，回国航班前请预留 1–2 天。',
    '请确认旅行保险涵盖尼泊尔国内航班和高海拔救援。',
  ],
  agentHeading: '专属客服全程跟进',
  agent: [
    '同一位客服负责您的全部预订，通过 WhatsApp 随时更新。',
    '航空公司因天气取消航班时，我们为您改签下一班。',
    '付款前说明改签和退款规则，需要时由我们向航空公司办理。',
  ],
  callLine: '我们 24 小时在线。WhatsApp 5 分钟内未回复？请直接致电：',
  englishLink: 'Read this page in English →',
  routes: {
    'kathmandu-to-pokhara': { label: '加德满都 → 博卡拉', bags: '托运 20 公斤 + 手提 5 公斤', tip: '坐右侧可看安纳布尔纳雪山。' },
    'kathmandu-to-lukla': { label: '加德满都 / 拉梅查普 → 卢卡拉', bags: '合计约 15 公斤', tip: '选最早的航班，预留 1–2 天。' },
    'pokhara-to-jomsom': { label: '博卡拉 → 久姆索姆', bags: '合计约 15 公斤', tip: '上午 10 点后风大，请选早班。' },
    'everest-mountain-flight': { label: '珠峰观光航班（加德满都往返）', bags: '仅限相机包', tip: '每位乘客都有靠窗座位。' },
    'kathmandu-to-bharatpur': { label: '加德满都 → 巴拉特普尔（奇特旺）', bags: '托运 20 公斤 + 手提 5 公斤', tip: '到索拉哈约 30 分钟车程。' },
    'kathmandu-to-bhairahawa': { label: '加德满都 → 拜拉哈瓦（蓝毗尼）', bags: '托运 20 公斤 + 手提 5 公斤', tip: '到蓝毗尼约 30 分钟车程。' },
    'kathmandu-to-bhadrapur': { label: '加德满都 → 珀德尔布尔（伊拉姆）', bags: '托运 20 公斤 + 手提 5 公斤', tip: '离大吉岭最近的尼泊尔机场。' },
  },
};

export const FR: VisitorDict = {
  lang: 'fr',
  euro: true,
  lead: 'Vous avez déjà votre billet international ? Nous réservons vos vols intérieurs au Népal : Pokhara, Lukla, Jomsom, Chitwan, Lumbini et le vol panoramique de l’Everest, calés sur votre arrivée. Nos agents répondent en anglais ; vous pouvez écrire en français.',
  wa: 'Hi Nepal Flight Hub, j’arrive au Népal le [date] et j’ai besoin d’un vol intérieur.\nFrom (départ) : \nTo (arrivée) : \nPassengers (passagers) : ',
  routeHeading: 'Vols intérieurs populaires (tarif passeport étranger)',
  cols: ['Trajet', 'Aller simple (USD, ≈ EUR)*', 'Bagages', 'Conseil'],
  ask: 'Sur demande',
  payBy: 'Paiement :',
  footnote:
    '*Tarifs indicatifs vérifiés le 11 décembre 2026. Les passeports étrangers paient un tarif en dollars US ; les montants en euros sont des estimations. Nous confirmons le prix exact avant paiement. « Sur demande » : envoyez-nous votre date.',
  arriveHeading: 'Arrivée à Katmandou et correspondance',
  arrive: [
    'Billets international et intérieur sont séparés : récupérez vos bagages, passez la douane, puis marchez quelques minutes jusqu’au terminal intérieur pour un nouvel enregistrement.',
    'Visa à l’arrivée, immigration et bagages peuvent prendre 1 à 2 heures : prévoyez 3 à 4 heures, ou un vol le lendemain matin.',
    'Les vols du matin sont les plus fiables ; l’après-midi, la météo cause plus de retards.',
  ],
  trekHeading: 'Trekkeurs : Lukla et Jomsom',
  trek: [
    'En haute saison, la plupart des vols pour Lukla partent de Manthali (Ramechhap), à 4–5 heures de route de Katmandou, avec un départ très matinal.',
    'Petits avions : environ 15 kg au total par personne.',
    'La météo de montagne annule souvent des vols : gardez 1 à 2 jours de marge avant votre vol retour.',
    'Vérifiez que votre assurance couvre les vols intérieurs népalais et le secours en altitude.',
  ],
  agentHeading: 'Un agent qui s’occupe de tout',
  agent: [
    'Un seul interlocuteur pour toutes vos réservations, joignable sur WhatsApp.',
    'Si la compagnie annule pour la météo, nous vous replaçons sur le vol suivant.',
    'Règles de modification et de remboursement expliquées avant paiement ; nous faisons les démarches auprès de la compagnie.',
  ],
  callLine: 'Notre équipe répond 24 h/24. Pas de réponse sur WhatsApp en 5 minutes ? Appelez-nous :',
  englishLink: 'Read this page in English →',
  routes: {
    'kathmandu-to-pokhara': { label: 'Katmandou → Pokhara', bags: '20 kg + 5 kg cabine', tip: 'Côté droit pour voir les Annapurnas.' },
    'kathmandu-to-lukla': { label: 'Katmandou / Ramechhap → Lukla', bags: '15 kg au total', tip: 'Premier vol du matin ; 1–2 jours de marge.' },
    'pokhara-to-jomsom': { label: 'Pokhara → Jomsom', bags: '15 kg au total', tip: 'Le vent se lève après 10 h : volez tôt.' },
    'everest-mountain-flight': { label: 'Vol panoramique de l’Everest (Katmandou)', bags: 'Sac photo uniquement', tip: 'Hublot pour chaque passager.' },
    'kathmandu-to-bharatpur': { label: 'Katmandou → Bharatpur (Chitwan)', bags: '20 kg + 5 kg cabine', tip: 'Sauraha à environ 30 min de route.' },
    'kathmandu-to-bhairahawa': { label: 'Katmandou → Bhairahawa (Lumbini)', bags: '20 kg + 5 kg cabine', tip: 'Lumbini à environ 30 min de route.' },
    'kathmandu-to-bhadrapur': { label: 'Katmandou → Bhadrapur (Ilam)', bags: '20 kg + 5 kg cabine', tip: 'Aéroport népalais le plus proche de Darjeeling.' },
  },
};

export const NL: VisitorDict = {
  lang: 'nl',
  euro: true,
  lead: 'Heeft u uw internationale ticket al? Wij boeken uw binnenlandse vluchten in Nepal: Pokhara, Lukla, Jomsom, Chitwan, Lumbini en de Everest-rondvlucht, afgestemd op uw aankomst. Onze agenten antwoorden in het Engels; u mag in het Nederlands schrijven.',
  wa: 'Hi Nepal Flight Hub, ik kom op [datum] aan in Nepal en zoek een binnenlandse vlucht.\nFrom (van): \nTo (naar): \nPassengers (personen): ',
  routeHeading: 'Populaire binnenlandse vluchten (tarief buitenlands paspoort)',
  cols: ['Route', 'Enkele reis (USD, ≈ EUR)*', 'Bagage', 'Tip'],
  ask: 'Op aanvraag',
  payBy: 'Betalen met:',
  footnote:
    '*Indicatieve tarieven, gecontroleerd op 11 december 2026. Buitenlandse paspoorten betalen een tarief in Amerikaanse dollars; de eurobedragen zijn schattingen. Wij bevestigen de exacte prijs vóór betaling. “Op aanvraag”: stuur ons uw datum.',
  arriveHeading: 'Aankomen in Kathmandu en doorvliegen',
  arrive: [
    'Internationale en binnenlandse tickets zijn apart: haal uw bagage op, ga door de douane en loop een paar minuten naar de binnenlandse terminal om opnieuw in te checken.',
    'Visum bij aankomst, paspoortcontrole en bagage kunnen 1 tot 2 uur duren: houd 3 tot 4 uur aan, of vlieg de volgende ochtend.',
    'Ochtendvluchten zijn het betrouwbaarst; ’s middags zorgt het weer vaker voor vertraging.',
  ],
  trekHeading: 'Trekkers: Lukla en Jomsom',
  trek: [
    'In het hoogseizoen vertrekken de meeste vluchten naar Lukla vanaf Manthali (Ramechhap), 4–5 uur rijden van Kathmandu, met een heel vroege start.',
    'Kleine vliegtuigen: ongeveer 15 kg in totaal per persoon.',
    'Bergweer annuleert regelmatig vluchten: plan 1 à 2 reservedagen vóór uw terugvlucht.',
    'Controleer of uw reisverzekering binnenlandse vluchten in Nepal en redding op hoogte dekt.',
  ],
  agentHeading: 'Eén agent die alles regelt',
  agent: [
    'Eén vast aanspreekpunt voor al uw boekingen, bereikbaar via WhatsApp.',
    'Annuleert de maatschappij vanwege het weer, dan boeken wij u om naar de volgende vlucht.',
    'Wijzigings- en terugbetalingsregels uitgelegd vóór betaling; wij regelen het verzoek bij de maatschappij.',
  ],
  callLine: 'Ons team is 24/7 bereikbaar. Geen antwoord op WhatsApp binnen 5 minuten? Bel ons:',
  englishLink: 'Read this page in English →',
  routes: {
    'kathmandu-to-pokhara': { label: 'Kathmandu → Pokhara', bags: '20 kg + 5 kg handbagage', tip: 'Zit rechts voor uitzicht op de Annapurna.' },
    'kathmandu-to-lukla': { label: 'Kathmandu / Ramechhap → Lukla', bags: '15 kg totaal', tip: 'Vroegste vlucht; 1–2 reservedagen.' },
    'pokhara-to-jomsom': { label: 'Pokhara → Jomsom', bags: '15 kg totaal', tip: 'Na 10 uur steekt de wind op: vlieg vroeg.' },
    'everest-mountain-flight': { label: 'Everest-rondvlucht (Kathmandu)', bags: 'Alleen cameratas', tip: 'Iedere passagier zit aan het raam.' },
    'kathmandu-to-bharatpur': { label: 'Kathmandu → Bharatpur (Chitwan)', bags: '20 kg + 5 kg handbagage', tip: 'Sauraha ligt ongeveer 30 minuten rijden verderop.' },
    'kathmandu-to-bhairahawa': { label: 'Kathmandu → Bhairahawa (Lumbini)', bags: '20 kg + 5 kg handbagage', tip: 'Lumbini ligt ongeveer 30 minuten rijden verderop.' },
    'kathmandu-to-bhadrapur': { label: 'Kathmandu → Bhadrapur (Ilam)', bags: '20 kg + 5 kg handbagage', tip: 'Dichtstbijzijnde Nepalese luchthaven bij Darjeeling.' },
  },
};
