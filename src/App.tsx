import { useEffect, useState } from 'react';
import { retryQueuedLeads } from './services/leadSheet';
import { Header } from './components/Header';
import { HeroWidget, type SearchQuotePayload, type WidgetTab } from './components/HeroWidget';
import { TrustStrip } from './components/TrustStrip';
import { VacationsAndTreks } from './components/VacationsAndTreks';
import { SelfCheckInSection } from './components/SelfCheckInSection';
import { EditorialSections } from './components/EditorialSections';
import { FaqAccordion } from './components/FaqAccordion';
import { ReviewsAndAwards } from './components/ReviewsAndAwards';
import { Footer } from './components/Footer';
import { FloatingWidgets } from './components/FloatingWidgets';
import { QuoteModal, type ModalContext } from './components/QuoteModal';
import { ReviewModal } from './components/ReviewModal';
import { RoadBlockerModal } from './components/RoadBlockerModal';
import { FlightRoutePage } from './components/FlightRoutePage';
import { WebCheckInPage } from './components/WebCheckInPage';
import { VisaAssistancePage } from './components/VisaAssistancePage';
import { TreksAndVacationsPage } from './components/TreksAndVacationsPage';
import { GuidesPage } from './components/GuidesPage';
import { ContactPage } from './components/ContactPage';
import { TermsPage } from './components/TermsPage';
import { getPageMetaAndSchema, isKnownPath, normalizePathname } from './seo/pageMeta';
import { LandingPage, NotFoundPage } from './components/LandingPages';
import { NepaliRoutePage } from './components/NepaliRoutePage';
import { PopularRoutesFromNepal } from './components/PopularRoutesFromNepal';
import { getLandingPage } from './data/landingPages';
import {
  BRAND,
  CUSTOMER_REVIEWS,
  type FeaturedTrek,
  type ReviewItem,
  type VacationPackage,
} from './data/travelData';

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath = '/' }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => normalizePathname(initialPath));
  const [heroTab, setHeroTab] = useState<WidgetTab>('flights');
  const [modalContext, setModalContext] = useState<ModalContext | null>(null);
  const [reviews, setReviews] = useState<ReviewItem[]>(CUSTOMER_REVIEWS);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [roadBlockerOpen, setRoadBlockerOpen] = useState(false);

  useEffect(() => {
    retryQueuedLeads();
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = getPageMetaAndSchema(currentPath);
    document.title = meta.title;
    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descEl) descEl.content = meta.description;
    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.href = meta.canonical;
    const robotsEl = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (robotsEl) robotsEl.content = meta.robots;
  }, [currentPath]);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem('anc_roadblocker_seen');
    if (alreadySeen) return;

    const timer = window.setTimeout(() => {
      setRoadBlockerOpen((currentlyOpen) => {
        if (currentlyOpen) return currentlyOpen;
        return true;
      });
    }, 3500);

    return () => window.clearTimeout(timer);
  }, []);

  const navigate = (nextPath: string) => {
    const normalized = normalizePathname(nextPath);
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseRoadBlocker = () => {
    setRoadBlockerOpen(false);
    sessionStorage.setItem('anc_roadblocker_seen', '1');
  };

  const handleSearchQuote = (payload: SearchQuotePayload) => {
    setModalContext({
      title: payload.title,
      subtitle: payload.summary,
      highlights: payload.details,
    });
  };

  const handleOpenTopic = (topic: string) => {
    setModalContext({
      title: topic,
      subtitle: `Speak with a Nepal Flight Hub advisor about ${topic}`,
      highlights: [
        `Office: ${BRAND.address}`,
        `24/7 Phone & WhatsApp: ${BRAND.phoneDisplay}`,
        `Email: ${BRAND.email}`,
      ],
    });
  };

  const handleSelectPackage = (pkg: VacationPackage) => {
    setModalContext({
      title: pkg.title,
      subtitle: `Starting from ${pkg.priceNpr} (${pkg.priceUsd}) Per Person`,
      image: pkg.image,
      imageAlt: pkg.alt,
      highlights: pkg.highlights,
      submitLabel: 'Request Full Itinerary or Quote',
    });
  };

  const handleInquireTrek = (trek: FeaturedTrek) => {
    setModalContext({
      title: `${trek.title} (${trek.days})`,
      subtitle: `${trek.price} · ${trek.difficulty} · ${trek.elevation}`,
      image: trek.image,
      imageAlt: trek.alt,
      highlights: [
        ...trek.highlights,
        `Nepal Flight Hub Desk: ${BRAND.phoneDisplay} (${BRAND.shortAddress}).`,
      ],
      submitLabel: 'Request Full Itinerary or Quote',
    });
  };

  const scrollToHomeSection = (href: string) => {
    if (href === '#visa-assistance') {
      setHeroTab('visa');
      document.getElementById('hero-booking')?.scrollIntoView({ behavior: 'smooth' });
    } else if (href === '#hero-booking') {
      setHeroTab('flights');
      document.getElementById('hero-booking')?.scrollIntoView({ behavior: 'smooth' });
    } else if (href === '#self-checkin') {
      document.getElementById('self-checkin')?.scrollIntoView({ behavior: 'smooth' });
    } else if (href === '#vacations') {
      document.getElementById('vacations')?.scrollIntoView({ behavior: 'smooth' });
    } else if (href === '#faq') {
      document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (href: string) => {
    if (href.startsWith('/')) {
      navigate(href);
      return;
    }

    if (currentPath !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
      window.setTimeout(() => scrollToHomeSection(href), 60);
      return;
    }

    scrollToHomeSection(href);
  };

  const isFlightsHub = currentPath === '/flights';
  const isFlightRoute = currentPath.startsWith('/flights/');
  const isVisaHub = currentPath === '/visa-assistance';
  const isVisaCountry = currentPath.startsWith('/visa-assistance/');
  const isTreksHub = currentPath === '/treks';
  const isTrekDetail = currentPath.startsWith('/treks/');
  const isVacationsHub = currentPath === '/vacations';
  const isVacationDetail = currentPath.startsWith('/vacations/');
  const isGuidesHub = currentPath === '/guides';
  const isGuideDetail = currentPath.startsWith('/guides/');
  const isContactPage = currentPath === '/contact';
  const isCheckinHub = currentPath === '/web-check-in';
  const isCheckinAirline = currentPath.startsWith('/web-check-in/');
  const isTermsPage = currentPath === '/terms-and-conditions';
  const isLandingPage = Boolean(getLandingPage(currentPath));
  const isUnknownPage = !isKnownPath(currentPath);

  return (
    <div id="top">
      <Header onOpenQuickInquiry={handleOpenTopic} onNavAction={handleNavClick} />
      {isUnknownPage ? (
        <NotFoundPage onNavigate={navigate} />
      ) : currentPath.startsWith('/ne/flights/') ? (
        <NepaliRoutePage slug={currentPath.replace('/ne/flights/', '')} onNavigate={navigate} />
      ) : isLandingPage ? (
        <LandingPage path={currentPath} onNavigate={navigate} />
      ) : isTermsPage ? (
        <TermsPage onNavigate={navigate} />
      ) : isContactPage ? (
        <ContactPage onNavigate={navigate} onOpenInquiry={handleOpenTopic} />
      ) : isVisaHub ? (
        <VisaAssistancePage onNavigate={navigate} onOpenInquiry={handleOpenTopic} />
      ) : isVisaCountry ? (
        <VisaAssistancePage
          slug={currentPath.replace('/visa-assistance/', '')}
          onNavigate={navigate}
          onOpenInquiry={handleOpenTopic}
        />
      ) : isTreksHub ? (
        <TreksAndVacationsPage mode="treks" onNavigate={navigate} onOpenInquiry={handleOpenTopic} />
      ) : isTrekDetail ? (
        <TreksAndVacationsPage
          mode="treks"
          slug={currentPath.replace('/treks/', '')}
          onNavigate={navigate}
          onOpenInquiry={handleOpenTopic}
        />
      ) : isVacationsHub ? (
        <TreksAndVacationsPage
          mode="vacations"
          onNavigate={navigate}
          onOpenInquiry={handleOpenTopic}
        />
      ) : isVacationDetail ? (
        <TreksAndVacationsPage
          mode="vacations"
          slug={currentPath.replace('/vacations/', '')}
          onNavigate={navigate}
          onOpenInquiry={handleOpenTopic}
        />
      ) : isGuidesHub ? (
        <GuidesPage onNavigate={navigate} onOpenInquiry={handleOpenTopic} />
      ) : isGuideDetail ? (
        <GuidesPage
          slug={currentPath.replace('/guides/', '')}
          onNavigate={navigate}
          onOpenInquiry={handleOpenTopic}
        />
      ) : isFlightsHub ? (
        <FlightRoutePage onNavigate={navigate} onOpenInquiry={handleOpenTopic} />
      ) : isFlightRoute ? (
        <FlightRoutePage
          slug={currentPath.replace('/flights/', '')}
          onNavigate={navigate}
          onOpenInquiry={handleOpenTopic}
        />
      ) : isCheckinHub ? (
        <WebCheckInPage onNavigate={navigate} onOpenInquiry={handleOpenTopic} />
      ) : isCheckinAirline ? (
        <WebCheckInPage
          slug={currentPath.replace('/web-check-in/', '')}
          onNavigate={navigate}
          onOpenInquiry={handleOpenTopic}
        />
      ) : (
        <main>
          <HeroWidget
            activeTab={heroTab}
            onTabChange={setHeroTab}
            onSubmitSearch={handleSearchQuote}
            onNavigate={navigate}
          />
          <TrustStrip />
          <PopularRoutesFromNepal onNavigate={navigate} />
          <VacationsAndTreks
            onSelectPackage={handleSelectPackage}
            onInquireTrek={handleInquireTrek}
            onNavigate={navigate}
          />
          <SelfCheckInSection onNavigate={navigate} />
          <EditorialSections onOpenInquiry={handleOpenTopic} onNavigate={navigate} />
          <FaqAccordion onOpenInquiry={handleOpenTopic} />
          <ReviewsAndAwards reviews={reviews} onOpenReviewModal={() => setReviewModalOpen(true)} />
        </main>
      )}
      <Footer onOpenInquiry={handleOpenTopic} onNavigate={navigate} />
      <FloatingWidgets />
      <QuoteModal
        context={modalContext}
        onClose={() => setModalContext(null)}
        onNavigate={navigate}
      />
      <ReviewModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        onAddReview={(rev) => setReviews((prev) => [rev, ...prev])}
      />
      <RoadBlockerModal
        open={roadBlockerOpen && !modalContext && !reviewModalOpen}
        onClose={handleCloseRoadBlocker}
      />
    </div>
  );
}

export default App;
