import React, { useState, useEffect, Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HomeEditorialShowcase from "./components/HomeEditorialShowcase";
import PortfolioSection from "./components/PortfolioSection";
import FeaturesSection from "./components/FeaturesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import Footer from "./components/Footer";
import { INITIAL_EVENTS_DATA } from "./data/eventsData";

const EventsSection = lazy(() => import("./components/EventsSection"));
const AboutSection = lazy(() => import("./components/AboutSection"));
const RegistrationSection = lazy(
  () => import("./components/RegistrationSection"),
);
const ContactSection = lazy(() => import("./components/ContactSection"));
const BookingModal = lazy(() => import("./components/BookingModal"));
const HostEventModal = lazy(() => import("./components/HostEventModal"));
const MyPassesModal = lazy(() => import("./components/MyPassesModal"));

const HASH_TO_PAGE = {
  "": "home",
  "#/": "home",
  "#/events": "events",
  "#/about": "about",
  "#/registration": "registration",
  "#/contact": "contact",
};

const PAGE_TO_HASH = {
  home: "#/",
  events: "#/events",
  about: "#/about",
  registration: "#/registration",
  contact: "#/contact",
};

function getPageFromHash() {
  return HASH_TO_PAGE[window.location.hash] || "home";
}

function getInitialLightTheme() {
  const params = new URLSearchParams(window.location.search);
  const forced = params.get("theme");
  if (forced === "light") return true;
  if (forced === "dark") return false;
  return (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
  );
}

function PageLoader() {
  return (
    <div
      style={{
        minHeight: "55vh",
        display: "grid",
        placeItems: "center",
        color: "var(--text-secondary)",
      }}
    >
      <span className="font-mono" style={{ fontSize: "0.85rem" }}>
        Loading page...
      </span>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [bookingState, setBookingState] = useState({ open: false, item: null });
  const [hostModalOpen, setHostModalOpen] = useState(false);
  const [passesModalOpen, setPassesModalOpen] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(getInitialLightTheme);

  const [events, setEvents] = useState(() => {
    try {
      const savedCustom = localStorage.getItem("swastik_custom_events");
      const rawCustom = savedCustom ? JSON.parse(savedCustom) : [];
      const customList = rawCustom.map((ev) => ({
        ...ev,
        image:
          ev.image === "./images/dj_party.jpg"
            ? "./images/concert.jpg"
            : ev.image === "./images/workshop.svg"
              ? "./images/workshop.jpg"
              : ev.image,
      }));
      return [...customList, ...INITIAL_EVENTS_DATA];
    } catch {
      return INITIAL_EVENTS_DATA;
    }
  });

  const [savedEventIds, setSavedEventIds] = useState(() => {
    try {
      const raw = localStorage.getItem("swastik_saved_events");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [bookedPasses, setBookedPasses] = useState(() => {
    try {
      const raw = localStorage.getItem("swastik_booked_passes");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forced = params.get("theme");
    if (forced === "light" || forced === "dark") {
      document.documentElement.setAttribute("data-theme", forced);
    }
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onSysChange = (e) => {
      if (!document.documentElement.hasAttribute("data-theme")) {
        setIsLightTheme(e.matches);
        window.dispatchEvent(
          new CustomEvent("swastik-theme-change", {
            detail: { isLight: e.matches },
          }),
        );
      }
    };
    mq.addEventListener("change", onSysChange);
    return () => mq.removeEventListener("change", onSysChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "swastik_saved_events",
        JSON.stringify(savedEventIds),
      );
    } catch {
      // ignore storage errors
    }
  }, [savedEventIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "swastik_booked_passes",
        JSON.stringify(bookedPasses),
      );
    } catch {
      // ignore storage errors
    }
  }, [bookedPasses]);

  const handleToggleTheme = () => {
    setIsLightTheme((prev) => {
      const next = !prev;
      document.documentElement.setAttribute(
        "data-theme",
        next ? "light" : "dark",
      );
      window.dispatchEvent(
        new CustomEvent("swastik-theme-change", { detail: { isLight: next } }),
      );
      return next;
    });
  };

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigateTo = (pageId) => {
    const targetHash = PAGE_TO_HASH[pageId] || "#/";
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActivePage(pageId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCreateEvent = (newEvent) => {
    setEvents((prev) => {
      const updated = [newEvent, ...prev];
      try {
        const customOnly = updated.filter((ev) =>
          String(ev.id).startsWith("custom-"),
        );
        localStorage.setItem(
          "swastik_custom_events",
          JSON.stringify(customOnly),
        );
      } catch {
        // ignore storage errors
      }
      return updated;
    });
    navigateTo("events");
  };

  const handleDeleteEvent = (eventId) => {
    setEvents((prev) => {
      const updated = prev.filter((ev) => ev.id !== eventId);
      try {
        const customOnly = updated.filter((ev) =>
          String(ev.id).startsWith("custom-"),
        );
        localStorage.setItem(
          "swastik_custom_events",
          JSON.stringify(customOnly),
        );
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  };

  const handleToggleSaveEvent = (eventId) => {
    setSavedEventIds((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId],
    );
  };

  const handleConfirmBooking = (passRecord, eventId, qty = 1) => {
    setBookedPasses((prev) => [passRecord, ...prev]);
    if (eventId) {
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === eventId
            ? { ...ev, seatsLeft: Math.max(0, ev.seatsLeft - qty) }
            : ev,
        ),
      );
    }
  };

  const handleClearPass = (passId) => {
    setBookedPasses((prev) => prev.filter((p) => p.id !== passId));
  };

  const handleSelectCategory = (categoryId) => {
    setSelectedCategory(categoryId || "all");
    navigateTo("events");
  };

  const openBooking = (item = null) => {
    setBookingState({ open: true, item });
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onOpenHost={() => setHostModalOpen(true)}
        onOpenPasses={() => setPassesModalOpen(true)}
        passCount={bookedPasses.length}
        isLightTheme={isLightTheme}
        onToggleTheme={handleToggleTheme}
      />

      <main
        key={activePage}
        className={`page-transition page-main ${activePage === "home" ? "is-home" : ""}`}
      >
        {activePage === "home" && (
          <>
            <HeroSection
              onNavigate={navigateTo}
              onOpenHost={() => setHostModalOpen(true)}
            />
            <HomeEditorialShowcase
              onNavigate={navigateTo}
              onSelectCategory={handleSelectCategory}
              onOpenHost={() => setHostModalOpen(true)}
              onBookFeatured={(ev) => openBooking(ev)}
            />
            <PortfolioSection onNavigate={navigateTo} />
            <FeaturesSection
              onNavigate={navigateTo}
              onOpenHost={() => setHostModalOpen(true)}
              onOpenPasses={() => setPassesModalOpen(true)}
            />
            <TestimonialsSection />
          </>
        )}

        <Suspense fallback={<PageLoader />}>
          {activePage === "events" && (
            <EventsSection
              events={events}
              activeCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              savedEventIds={savedEventIds}
              onToggleSaveEvent={handleToggleSaveEvent}
              onBookEvent={(ev) => openBooking(ev)}
              onOpenHost={() => setHostModalOpen(true)}
              onDeleteEvent={handleDeleteEvent}
            />
          )}

          {activePage === "about" && (
            <AboutSection
              onNavigate={navigateTo}
              onOpenHost={() => setHostModalOpen(true)}
            />
          )}

          {activePage === "registration" && (
            <RegistrationSection
              events={events}
              onBookPass={(passItem) => openBooking(passItem)}
              onConfirmBooking={handleConfirmBooking}
            />
          )}

          {activePage === "contact" && <ContactSection />}
        </Suspense>
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenHost={() => setHostModalOpen(true)}
      />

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
            onConfirmBooking={handleConfirmBooking}
          />
        )}

        {passesModalOpen && (
          <MyPassesModal
            isOpen={passesModalOpen}
            passes={bookedPasses}
            onClose={() => setPassesModalOpen(false)}
            onClearPass={handleClearPass}
          />
        )}
      </Suspense>
    </div>
  );
}
