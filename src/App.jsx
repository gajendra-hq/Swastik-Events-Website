import React, { useState, useEffect, Suspense, lazy } from 'react';
import Scene3D from './components/Scene3D';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import { INITIAL_EVENTS_DATA } from './data/eventsData';

const EventsSection = lazy(() => import('./components/EventsSection'));
const AboutSection = lazy(() => import('./components/AboutSection'));
const RegistrationSection = lazy(() => import('./components/RegistrationSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const BookingModal = lazy(() => import('./components/BookingModal'));
const HostEventModal = lazy(() => import('./components/HostEventModal'));

const HASH_TO_PAGE = {
  '': 'home',
  '#/': 'home',
  '#/events': 'events',
  '#/about': 'about',
  '#/registration': 'registration',
  '#/contact': 'contact',
};

const PAGE_TO_HASH = {
  home: '#/',
  events: '#/events',
  about: '#/about',
  registration: '#/registration',
  contact: '#/contact',
};

function getPageFromHash() {
  return HASH_TO_PAGE[window.location.hash] || 'home';
}

function getInitialLightTheme() {
  const params = new URLSearchParams(window.location.search);
  const forced = params.get('theme');
  if (forced === 'light') return true;
  if (forced === 'dark') return false;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
}

function PageLoader() {
  return (
    <div
      style={{
        minHeight: '55vh',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--text-secondary)',
      }}
    >
      <span className="font-mono" style={{ fontSize: '0.85rem' }}>
        Loading page...
      </span>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [pulseTrigger, setPulseTrigger] = useState(0);
  const [bookingState, setBookingState] = useState({ open: false, item: null });
  const [hostModalOpen, setHostModalOpen] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(getInitialLightTheme);

  const [events, setEvents] = useState(() => {
    try {
      const savedCustom = localStorage.getItem('aether_custom_events');
      const customList = savedCustom ? JSON.parse(savedCustom) : [];
      return [...customList, ...INITIAL_EVENTS_DATA];
    } catch {
      return INITIAL_EVENTS_DATA;
    }
  });

  // Sync theme attribute & notify 3D scenes; also follow system changes unless overridden
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forced = params.get('theme');
    if (forced === 'light' || forced === 'dark') {
      document.documentElement.setAttribute('data-theme', forced);
    }
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onSysChange = (e) => {
      if (!document.documentElement.hasAttribute('data-theme')) {
        setIsLightTheme(e.matches);
        window.dispatchEvent(new CustomEvent('swastik-theme-change', { detail: { isLight: e.matches } }));
      }
    };
    mq.addEventListener('change', onSysChange);
    return () => mq.removeEventListener('change', onSysChange);
  }, []);

  const handleToggleTheme = () => {
    setIsLightTheme((prev) => {
      const next = !prev;
      document.documentElement.setAttribute('data-theme', next ? 'light' : 'dark');
      window.dispatchEvent(new CustomEvent('swastik-theme-change', { detail: { isLight: next } }));
      return next;
    });
  };

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (pageId) => {
    const targetHash = PAGE_TO_HASH[pageId] || '#/';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActivePage(pageId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCreateEvent = (newEvent) => {
    setEvents((prev) => {
      const updated = [newEvent, ...prev];
      try {
        const customOnly = updated.filter((ev) => String(ev.id).startsWith('custom-'));
        localStorage.setItem('aether_custom_events', JSON.stringify(customOnly));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
    navigateTo('events');
  };

  const openBooking = (item = null) => {
    setBookingState({ open: true, item });
  };

  return (
    <div className="cyber-grid-overlay" style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Scene3D pulseTrigger={pulseTrigger} />

      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenBooking={() => openBooking(null)}
        onOpenHost={() => setHostModalOpen(true)}
        isLightTheme={isLightTheme}
        onToggleTheme={handleToggleTheme}
      />

      <main key={activePage} className="page-transition" style={{ flex: 1, paddingTop: activePage === 'home' ? 0 : '3.5rem' }}>
        {activePage === 'home' && (
          <>
            <HeroSection
              onPulse={() => setPulseTrigger((p) => p + 1)}
              onNavigate={navigateTo}
              onOpenHost={() => setHostModalOpen(true)}
            />
            <TestimonialsSection />
          </>
        )}

        <Suspense fallback={<PageLoader />}>
          {activePage === 'events' && (
            <EventsSection
              events={events}
              onBookEvent={(ev) => openBooking(ev)}
              onOpenHost={() => setHostModalOpen(true)}
            />
          )}

          {activePage === 'about' && <AboutSection />}

          {activePage === 'registration' && (
            <RegistrationSection
              events={events}
              onBookPass={(passItem) => openBooking(passItem)}
            />
          )}

          {activePage === 'contact' && <ContactSection />}
        </Suspense>
      </main>

      <Footer onNavigate={navigateTo} onOpenHost={() => setHostModalOpen(true)} />

      <Suspense fallback={null}>
        {hostModalOpen && (
          <HostEventModal
            isOpen={hostModalOpen}
            onClose={() => setHostModalOpen(false)}
            onCreateEvent={handleCreateEvent}
          />
        )}

        {bookingState.open && (
          <BookingModal
            isOpen={bookingState.open}
            item={bookingState.item}
            onClose={() => setBookingState({ open: false, item: null })}
          />
        )}
      </Suspense>
    </div>
  );
}
