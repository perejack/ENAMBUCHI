import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Armchair,
  ArrowDownUp,
  ArrowRight,
  BusFront,
  Menu,
  MessageCircle,
  Minus,
  Plus,
  Search,
  Smartphone,
  Wifi,
  X,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PaymentModal, type BookingSummary } from "@/components/PaymentModal";

// ── Route database (origin → destination → fare KES) ──────────────────────
// Source: Ena Coach official schedule at aesthetic-coach-hub.lovable.app
export const ROUTES: { origin: string; destination: string; fare: number }[] = [
  // From Ruiru
  { origin: "Ruiru", destination: "Nairobi CBD", fare: 200 },
  { origin: "Ruiru", destination: "Mombasa", fare: 2800 },
  { origin: "Ruiru", destination: "Kwale", fare: 3000 },
  { origin: "Ruiru", destination: "Kilifi", fare: 3000 },
  { origin: "Ruiru", destination: "Tana River (Hola)", fare: 2800 },
  { origin: "Ruiru", destination: "Lamu", fare: 3500 },
  { origin: "Ruiru", destination: "Taita-Taveta (Voi)", fare: 2200 },
  { origin: "Ruiru", destination: "Garissa", fare: 1800 },
  { origin: "Ruiru", destination: "Wajir", fare: 2800 },
  { origin: "Ruiru", destination: "Mandera", fare: 3500 },
  { origin: "Ruiru", destination: "Marsabit", fare: 2000 },
  { origin: "Ruiru", destination: "Isiolo", fare: 1000 },
  { origin: "Ruiru", destination: "Meru", fare: 900 },
  { origin: "Ruiru", destination: "Tharaka-Nithi (Chuka)", fare: 800 },
  { origin: "Ruiru", destination: "Embu", fare: 700 },
  { origin: "Ruiru", destination: "Kitui", fare: 700 },
  { origin: "Ruiru", destination: "Machakos", fare: 350 },
  { origin: "Ruiru", destination: "Makueni (Wote)", fare: 600 },
  { origin: "Ruiru", destination: "Nyandarua (Ol Kalou)", fare: 700 },
  { origin: "Ruiru", destination: "Nyeri", fare: 600 },
  { origin: "Ruiru", destination: "Kirinyaga (Kerugoya)", fare: 600 },
  { origin: "Ruiru", destination: "Murang'a", fare: 400 },
  { origin: "Ruiru", destination: "Kiambu", fare: 200 },
  { origin: "Ruiru", destination: "Turkana (Lodwar)", fare: 2500 },
  { origin: "Ruiru", destination: "West Pokot (Kapenguria)", fare: 1800 },
  { origin: "Ruiru", destination: "Samburu (Maralal)", fare: 1500 },
  { origin: "Ruiru", destination: "Trans-Nzoia (Kitale)", fare: 1700 },
  { origin: "Ruiru", destination: "Uasin Gishu (Eldoret)", fare: 1500 },
  { origin: "Ruiru", destination: "Elgeyo-Marakwet (Iten)", fare: 1600 },
  { origin: "Ruiru", destination: "Nandi (Kapsabet)", fare: 1500 },
  { origin: "Ruiru", destination: "Baringo (Kabarnet)", fare: 1400 },
  { origin: "Ruiru", destination: "Laikipia (Nanyuki)", fare: 900 },
  { origin: "Ruiru", destination: "Nakuru", fare: 1200 },
  { origin: "Ruiru", destination: "Narok", fare: 800 },
  { origin: "Ruiru", destination: "Kajiado", fare: 500 },
  { origin: "Ruiru", destination: "Kericho", fare: 1300 },
  { origin: "Ruiru", destination: "Bomet", fare: 1300 },
  { origin: "Ruiru", destination: "Kakamega", fare: 1600 },
  { origin: "Ruiru", destination: "Vihiga", fare: 1600 },
  { origin: "Ruiru", destination: "Bungoma", fare: 1700 },
  { origin: "Ruiru", destination: "Busia", fare: 1800 },
  { origin: "Ruiru", destination: "Siaya", fare: 1700 },
  { origin: "Ruiru", destination: "Kisumu", fare: 1800 },
  { origin: "Ruiru", destination: "Homa Bay", fare: 1900 },
  { origin: "Ruiru", destination: "Migori", fare: 2000 },
  { origin: "Ruiru", destination: "Kisii", fare: 1800 },
  { origin: "Ruiru", destination: "Nyamira", fare: 1800 },
  { origin: "Ruiru", destination: "Kampala (Uganda)", fare: 3500 },
  { origin: "Ruiru", destination: "Entebbe (Uganda)", fare: 3800 },
  { origin: "Ruiru", destination: "Jinja (Uganda)", fare: 3200 },
  { origin: "Ruiru", destination: "Dar es Salaam (Tanzania)", fare: 4500 },
  { origin: "Ruiru", destination: "Arusha (Tanzania)", fare: 2800 },
  { origin: "Ruiru", destination: "Mwanza (Tanzania)", fare: 4200 },
  { origin: "Ruiru", destination: "Dodoma (Tanzania)", fare: 4000 },
  { origin: "Ruiru", destination: "Kigali (Rwanda)", fare: 5000 },
  { origin: "Ruiru", destination: "Bujumbura (Burundi)", fare: 5500 },
  { origin: "Ruiru", destination: "Juba (South Sudan)", fare: 6500 },
  { origin: "Ruiru", destination: "Addis Ababa (Ethiopia)", fare: 7500 },
  // From Nairobi CBD
  { origin: "Nairobi CBD", destination: "Mombasa", fare: 2800 },
  { origin: "Nairobi CBD", destination: "Kwale", fare: 3000 },
  { origin: "Nairobi CBD", destination: "Kilifi", fare: 3000 },
  { origin: "Nairobi CBD", destination: "Tana River (Hola)", fare: 2800 },
  { origin: "Nairobi CBD", destination: "Lamu", fare: 3500 },
  { origin: "Nairobi CBD", destination: "Taita-Taveta (Voi)", fare: 2200 },
  { origin: "Nairobi CBD", destination: "Garissa", fare: 1800 },
  { origin: "Nairobi CBD", destination: "Wajir", fare: 2800 },
  { origin: "Nairobi CBD", destination: "Mandera", fare: 3500 },
  { origin: "Nairobi CBD", destination: "Marsabit", fare: 2000 },
  { origin: "Nairobi CBD", destination: "Isiolo", fare: 1000 },
  { origin: "Nairobi CBD", destination: "Meru", fare: 900 },
  { origin: "Nairobi CBD", destination: "Tharaka-Nithi (Chuka)", fare: 800 },
  { origin: "Nairobi CBD", destination: "Embu", fare: 700 },
  { origin: "Nairobi CBD", destination: "Kitui", fare: 700 },
  { origin: "Nairobi CBD", destination: "Machakos", fare: 350 },
  { origin: "Nairobi CBD", destination: "Makueni (Wote)", fare: 600 },
  { origin: "Nairobi CBD", destination: "Nyandarua (Ol Kalou)", fare: 700 },
  { origin: "Nairobi CBD", destination: "Nyeri", fare: 600 },
  { origin: "Nairobi CBD", destination: "Kirinyaga (Kerugoya)", fare: 600 },
  { origin: "Nairobi CBD", destination: "Murang'a", fare: 400 },
  { origin: "Nairobi CBD", destination: "Kiambu", fare: 200 },
  { origin: "Nairobi CBD", destination: "Turkana (Lodwar)", fare: 2500 },
  { origin: "Nairobi CBD", destination: "West Pokot (Kapenguria)", fare: 1800 },
  { origin: "Nairobi CBD", destination: "Samburu (Maralal)", fare: 1500 },
  { origin: "Nairobi CBD", destination: "Trans-Nzoia (Kitale)", fare: 1700 },
  { origin: "Nairobi CBD", destination: "Uasin Gishu (Eldoret)", fare: 1500 },
  { origin: "Nairobi CBD", destination: "Elgeyo-Marakwet (Iten)", fare: 1600 },
  { origin: "Nairobi CBD", destination: "Nandi (Kapsabet)", fare: 1500 },
  { origin: "Nairobi CBD", destination: "Baringo (Kabarnet)", fare: 1400 },
  { origin: "Nairobi CBD", destination: "Laikipia (Nanyuki)", fare: 900 },
  { origin: "Nairobi CBD", destination: "Nakuru", fare: 1200 },
  { origin: "Nairobi CBD", destination: "Narok", fare: 800 },
  { origin: "Nairobi CBD", destination: "Kajiado", fare: 500 },
  { origin: "Nairobi CBD", destination: "Kericho", fare: 1300 },
  { origin: "Nairobi CBD", destination: "Bomet", fare: 1300 },
  { origin: "Nairobi CBD", destination: "Kakamega", fare: 1600 },
  { origin: "Nairobi CBD", destination: "Vihiga", fare: 1600 },
  { origin: "Nairobi CBD", destination: "Bungoma", fare: 1700 },
  { origin: "Nairobi CBD", destination: "Busia", fare: 1800 },
  { origin: "Nairobi CBD", destination: "Siaya", fare: 1700 },
  { origin: "Nairobi CBD", destination: "Kisumu", fare: 1800 },
  { origin: "Nairobi CBD", destination: "Homa Bay", fare: 1900 },
  { origin: "Nairobi CBD", destination: "Migori", fare: 2000 },
  { origin: "Nairobi CBD", destination: "Kisii", fare: 1800 },
  { origin: "Nairobi CBD", destination: "Nyamira", fare: 1800 },
  { origin: "Nairobi CBD", destination: "Kampala (Uganda)", fare: 3500 },
  { origin: "Nairobi CBD", destination: "Entebbe (Uganda)", fare: 3800 },
  { origin: "Nairobi CBD", destination: "Jinja (Uganda)", fare: 3200 },
  { origin: "Nairobi CBD", destination: "Dar es Salaam (Tanzania)", fare: 4500 },
  { origin: "Nairobi CBD", destination: "Arusha (Tanzania)", fare: 2800 },
  { origin: "Nairobi CBD", destination: "Mwanza (Tanzania)", fare: 4200 },
  { origin: "Nairobi CBD", destination: "Dodoma (Tanzania)", fare: 4000 },
  { origin: "Nairobi CBD", destination: "Kigali (Rwanda)", fare: 5000 },
  { origin: "Nairobi CBD", destination: "Bujumbura (Burundi)", fare: 5500 },
  { origin: "Nairobi CBD", destination: "Juba (South Sudan)", fare: 6500 },
  { origin: "Nairobi CBD", destination: "Addis Ababa (Ethiopia)", fare: 7500 },
];

// All unique city names for the datalist
const ALL_CITIES = Array.from(
  new Set(ROUTES.flatMap((r) => [r.origin, r.destination]))
).sort();

// Popular route pills shown on the page
const POPULAR_ROUTES = [
  { origin: "Nairobi CBD", destination: "Mombasa" },
  { origin: "Nairobi CBD", destination: "Kisumu" },
  { origin: "Nairobi CBD", destination: "Nakuru" },
  { origin: "Nairobi CBD", destination: "Kisii" },
  { origin: "Ruiru", destination: "Nairobi CBD" },
  { origin: "Ruiru", destination: "Mombasa" },
  { origin: "Nairobi CBD", destination: "Kampala (Uganda)" },
  { origin: "Nairobi CBD", destination: "Dar es Salaam (Tanzania)" },
];

function getFare(origin: string, destination: string): number | null {
  const match = ROUTES.find(
    (r) =>
      r.origin.toLocaleLowerCase() === origin.toLocaleLowerCase() &&
      r.destination.toLocaleLowerCase() === destination.toLocaleLowerCase()
  );
  return match ? match.fare : null;
}

const comforts = [
  {
    title: "Room to settle in",
    detail: "Thoughtful comfort and extra legroom for the miles ahead.",
    icon: Armchair,
    tone: "comfort-feature--orange",
  },
  {
    title: "Stay connected",
    detail: "Free onboard Wi-Fi keeps your journey moving with you.",
    icon: Wifi,
    tone: "comfort-feature--green",
  },
  {
    title: "Power along the way",
    detail: "Power outlets keep your devices ready for arrival.",
    icon: Zap,
    tone: "comfort-feature--gold",
  },
];

type SearchSummary = {
  origin: string;
  destination: string;
  date: string;
  passengers: number;
  fare: number;
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Find a coach trip | Ena Coach" },
      {
        name: "description",
        content:
          "Book Ena Coach tickets online. Travel from Ruiru and Nairobi to 100+ destinations across Kenya and East Africa. Pay with M-Pesa.",
      },
      { property: "og:title", content: "Find a coach trip | Ena Coach" },
      {
        property: "og:description",
        content: "Book comfortable coach travel across Kenya with Ena Coach. Pay with M-Pesa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [formError, setFormError] = useState("");
  const [searchSummary, setSearchSummary] = useState<SearchSummary | null>(null);
  const [paymentBooking, setPaymentBooking] = useState<BookingSummary | null>(null);

  function chooseRoute(r: { origin: string; destination: string }) {
    setOrigin(r.origin);
    setDestination(r.destination);
    setFormError("");
    setSearchSummary(null);
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanOrigin = origin.trim();
    const cleanDestination = destination.trim();

    if (!cleanOrigin || !cleanDestination || !travelDate) {
      setFormError("Add your starting point, destination and travel date to continue.");
      setSearchSummary(null);
      return;
    }

    if (cleanOrigin.toLocaleLowerCase() === cleanDestination.toLocaleLowerCase()) {
      setFormError("Choose two different places for your journey.");
      setSearchSummary(null);
      return;
    }

    const fare = getFare(cleanOrigin, cleanDestination);
    if (!fare) {
      setFormError(
        `No direct route found from ${cleanOrigin} to ${cleanDestination}. Try Ruiru or Nairobi CBD as your starting point.`
      );
      setSearchSummary(null);
      return;
    }

    setFormError("");
    setSearchSummary({ origin: cleanOrigin, destination: cleanDestination, date: travelDate, passengers, fare });
  }

  function swapCities() {
    setOrigin(destination);
    setDestination(origin);
    setSearchSummary(null);
    setFormError("");
  }

  return (
    <>
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <a className="brand-lockup" href="#home" aria-label="Ena Coach home">
            <span className="brand-lockup__mark" aria-hidden="true">E</span>
            <span className="brand-lockup__words">
              <span className="brand-lockup__name">Ena<span>Coach</span></span>
              <span className="brand-lockup__tagline">Exemplary service</span>
            </span>
          </a>

          <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
            <a href="#journey" onClick={() => setMenuOpen(false)}>Book a trip</a>
            <a href="#routes" onClick={() => setMenuOpen(false)}>Our routes</a>
            <a href="#comfort" onClick={() => setMenuOpen(false)}>On board</a>
          </nav>

          <div className="site-header__actions">
            <Button asChild className="header-booking" size="default">
              <a href="#journey">Find a bus <ArrowRight aria-hidden="true" /></a>
            </Button>
            <Button
              className="menu-toggle"
              type="button"
              variant="outline"
              size="icon"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="intro-section" aria-labelledby="intro-title">
          <div className="intro-section__copy">
            <p className="eyebrow"><span className="eyebrow__dot" /> Coach travel across Kenya &amp; East Africa</p>
            <h1 id="intro-title">Good journeys<br />start with <span>Ena.</span></h1>
            <p className="intro-section__description">
              100+ destinations. Book your seat and pay with M-Pesa right here.
            </p>
            <Button asChild className="intro-section__cta" size="lg">
              <a href="#journey">Book now <ArrowRight aria-hidden="true" /></a>
            </Button>
            <div className="intro-section__proof" aria-label="Travel highlights">
              <span><BusFront aria-hidden="true" /> Comfortable coaches</span>
              <span><Smartphone aria-hidden="true" /> M-Pesa payment</span>
            </div>
          </div>
          <figure className="intro-section__photo">
            <img src="/ena-coach-bus.jpg" alt="An Ena Coach bus travelling through a green landscape" />
            <figcaption><span className="photo-caption__dot" /> The road feels better with Ena</figcaption>
          </figure>
        </section>

        <section className="booking-section" id="journey" aria-labelledby="journey-title">
          <div className="section-heading section-heading--compact">
            <div>
              <p className="eyebrow">Book your seat</p>
              <h2 id="journey-title">Where are you headed?</h2>
            </div>
            <p className="section-heading__note">Pick a route, choose a date, then pay with M-Pesa.</p>
          </div>

          <form className="booking-form" onSubmit={handleSearch} noValidate>
            <div className="journey-pair">
              <label className="booking-field" htmlFor="journey-origin">
                <span className="booking-field__label">From</span>
                <span className="booking-field__control">
                  <BusFront aria-hidden="true" />
                  <Input
                    id="journey-origin"
                    className="booking-input"
                    list="city-list"
                    autoComplete="off"
                    placeholder="e.g. Nairobi CBD"
                    value={origin}
                    onChange={(event) => { setOrigin(event.target.value); setFormError(""); }}
                  />
                </span>
              </label>

              <Button
                className="swap-button"
                type="button"
                variant="outline"
                size="icon"
                aria-label="Swap departure and destination"
                onClick={swapCities}
              >
                <ArrowDownUp aria-hidden="true" />
              </Button>

              <label className="booking-field" htmlFor="journey-destination">
                <span className="booking-field__label">To</span>
                <span className="booking-field__control">
                  <ArrowRight aria-hidden="true" />
                  <Input
                    id="journey-destination"
                    className="booking-input"
                    list="city-list"
                    autoComplete="off"
                    placeholder="e.g. Mombasa"
                    value={destination}
                    onChange={(event) => { setDestination(event.target.value); setFormError(""); }}
                  />
                </span>
              </label>
            </div>

            <datalist id="city-list">
              {ALL_CITIES.map((city) => <option key={city} value={city} />)}
            </datalist>

            <div className="booking-options">
              <label className="booking-field" htmlFor="journey-date">
                <span className="booking-field__label">Travel date</span>
                <span className="booking-field__control booking-field__control--date">
                  <Input
                    id="journey-date"
                    className="booking-input"
                    type="date"
                    value={travelDate}
                    onChange={(event) => { setTravelDate(event.target.value); setFormError(""); }}
                  />
                </span>
              </label>

              <div className="booking-field">
                <span className="booking-field__label" id="passenger-label">Passengers</span>
                <div className="passenger-control" aria-labelledby="passenger-label">
                  <Button
                    className="passenger-control__button"
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Remove one passenger"
                    disabled={passengers <= 1}
                    onClick={() => setPassengers((c) => Math.max(1, c - 1))}
                  >
                    <Minus aria-hidden="true" />
                  </Button>
                  <span className="passenger-control__count" aria-live="polite">{passengers}</span>
                  <Button
                    className="passenger-control__button"
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Add one passenger"
                    onClick={() => setPassengers((c) => c + 1)}
                  >
                    <Plus aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>

            {formError && <p className="form-message form-message--error" role="alert">{formError}</p>}

            <Button className="search-button" type="submit" size="lg">
              <Search aria-hidden="true" /> Search buses
            </Button>

            {searchSummary && (
              <div className="search-result" role="status" aria-live="polite">
                <span className="search-result__icon"><BusFront aria-hidden="true" /></span>
                <div className="search-result__copy">
                  <strong>{searchSummary.origin} <ArrowRight aria-hidden="true" /> {searchSummary.destination}</strong>
                  <p>{searchSummary.date} &middot; {searchSummary.passengers} {searchSummary.passengers === 1 ? "passenger" : "passengers"}</p>
                  <div className="search-result__fare-row">
                    <span>KES {searchSummary.fare.toLocaleString()} per seat</span>
                    <strong className="search-result__total">Total: KES {(searchSummary.fare * searchSummary.passengers).toLocaleString()}</strong>
                  </div>
                  <Button
                    className="search-result__pay-btn"
                    type="button"
                    size="default"
                    onClick={() =>
                      setPaymentBooking({
                        origin: searchSummary.origin,
                        destination: searchSummary.destination,
                        date: searchSummary.date,
                        passengers: searchSummary.passengers,
                        amount: searchSummary.fare,
                      })
                    }
                  >
                    <Smartphone size={15} aria-hidden="true" /> Reserve &amp; Pay with M-Pesa
                  </Button>
                </div>
              </div>
            )}
          </form>
        </section>

        <section className="routes-section" id="routes" aria-labelledby="routes-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Popular routes</p>
              <h2 id="routes-title">Pick a route to get started.</h2>
            </div>
            <p className="section-heading__note">Click any route to fill in the booking form above.</p>
          </div>

          <div className="route-list">
            {POPULAR_ROUTES.map((r) => {
              const fare = getFare(r.origin, r.destination);
              const isSelected = origin === r.origin && destination === r.destination;
              return (
                <Button
                  key={`${r.origin}-${r.destination}`}
                  className={`route-pill${isSelected ? " route-pill--selected" : ""}`}
                  type="button"
                  variant="outline"
                  aria-pressed={isSelected}
                  onClick={() => { chooseRoute(r); window.location.hash = "#journey"; }}
                >
                  <span>
                    {r.origin} &rarr; {r.destination}
                    {fare ? <em className="route-pill__fare"> KES {fare.toLocaleString()}</em> : null}
                  </span>
                  <ArrowRight aria-hidden="true" />
                </Button>
              );
            })}
          </div>
        </section>

        <section className="comfort-section" id="comfort" aria-labelledby="comfort-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">The Ena difference</p>
              <h2 id="comfort-title">A little more comfort, all the way.</h2>
            </div>
            <p className="section-heading__note">Thoughtful touches make time on the road feel like time well spent.</p>
          </div>

          <div className="comfort-grid">
            {comforts.map(({ title, detail, icon: Icon, tone }) => (
              <article className={`comfort-feature ${tone}`} key={title}>
                <span className="comfort-feature__icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="payment-strip" aria-label="Payment information">
          <span className="payment-strip__icon"><Smartphone aria-hidden="true" /></span>
          <div>
            <h2>Book online. Pay with M-Pesa.</h2>
            <p>Reserve your seat and get confirmation in seconds.</p>
          </div>
          <a href="#journey" className="payment-strip__link">Book now <ArrowRight aria-hidden="true" /></a>
        </section>
      </main>

      <footer className="site-footer" id="help">
        <a className="brand-lockup brand-lockup--footer" href="#home" aria-label="Ena Coach home">
          <span className="brand-lockup__mark" aria-hidden="true">E</span>
          <span className="brand-lockup__words">
            <span className="brand-lockup__name">Ena<span>Coach</span></span>
            <span className="brand-lockup__tagline">Exemplary service</span>
          </span>
        </a>
        <p>Departs from Wakulima House, Ruiru &middot; 0737 289 797</p>
        <a href="#journey">Book a seat <ArrowRight aria-hidden="true" /></a>
      </footer>
    </div>

    <Button asChild className="whatsapp-float" size="default">
      <a
        href="https://wa.me/254735809068"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Talk to us on WhatsApp"
      >
        <span className="whatsapp-float__icon"><MessageCircle aria-hidden="true" /></span>
        <span className="whatsapp-float__copy">
          <strong>Talk to us</strong>
          <small>WhatsApp</small>
        </span>
      </a>
    </Button>

    {paymentBooking && (
      <PaymentModal
        booking={paymentBooking}
        onClose={() => setPaymentBooking(null)}
      />
    )}
    </>
  );
}
