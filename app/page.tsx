import Image from "next/image";
import { Countdown } from "./components/Countdown";
import { CopyButton } from "./components/CopyButton";
import { Colours } from "./components/Colours";
import { Envelope } from "./components/Envelope";
import { Glimpse } from "./components/Glimpse";
import { HeartDivider, OrnateFrame } from "./components/OrnateFrame";
import { RevealObserver } from "./components/RevealObserver";
import { account, couple, story, storyClosing, toast, wedding, wishlist } from "./content";

const googleCalendarUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(`${couple.bride} & ${couple.groom}'s Wedding`)}` +
  "&dates=20270220/20270221" +
  `&details=${encodeURIComponent(couple.hashtag)}`;

// February 2027 starts on a Monday and has 28 days.
const FEB_2027_FIRST_WEEKDAY = 1;
const FEB_2027_DAYS = 28;
const WEDDING_DAY = 20;

function Flourish({ light = false }: { light?: boolean }) {
  return (
    <svg
      className={`flourish ${light ? "flourish-light" : ""}`}
      viewBox="0 0 240 24"
      aria-hidden="true"
    >
      <path d="M4 12H96" />
      <path d="M144 12H236" />
      <path d="M120 4c-6 4-6 12 0 16 6-4 6-12 0-16Z" />
      <path d="M104 12c6-6 12-6 16 0-4 6-10 6-16 0Z" />
      <path d="M136 12c-6-6-12-6-16 0 4 6 10 6 16 0Z" />
      <circle cx="98" cy="12" r="1.6" />
      <circle cx="142" cy="12" r="1.6" />
    </svg>
  );
}

/** Fine gold line-art flourish for the corners of the opening card. */
function HeroCorner({ className }: { className: string }) {
  return (
    <svg className={`hero-corner ${className}`} viewBox="0 0 80 80" aria-hidden="true">
      <g fill="none" stroke="#e9c977" strokeWidth="1.2" strokeLinecap="round">
        <path d="M6 74V14c0-4 4-8 8-8h60" />
        <path d="M12 60V20c0-5 3-8 8-8h40" opacity=".6" />
        <path d="M14 14c8 2 14 8 16 16-8-2-14-8-16-16Z" fill="#e9c977" fillOpacity=".35" />
        <path d="M30 30c6-2 10-8 8-14-4 0-8 4-8 9" />
        <path d="M30 30c-2 6-8 10-14 8 0-4 4-8 9-8" />
        <circle cx="38" cy="12" r="1.6" fill="#e9c977" />
        <circle cx="12" cy="38" r="1.6" fill="#e9c977" />
      </g>
    </svg>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function Calendar() {
  const cells: (number | null)[] = [
    ...Array.from({ length: FEB_2027_FIRST_WEEKDAY }, () => null),
    ...Array.from({ length: FEB_2027_DAYS }, (_, i) => i + 1),
  ];
  return (
    <div className="calendar" aria-label="February 2027 calendar, the 20th is marked">
      <div className="calendar-head">
        <span className="calendar-month">February</span>
        <span className="calendar-year">2027</span>
      </div>
      <div className="calendar-grid">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <span key={d} className="calendar-dow">
            {d}
          </span>
        ))}
        {cells.map((day, i) =>
          day === WEDDING_DAY ? (
            <span key={i} className="calendar-day is-wedding" aria-current="date">
              <svg viewBox="0 0 48 44" aria-hidden="true">
                <path d="M24 41S3 28.5 3 14.5C3 7.6 8.4 3 14.3 3c4.2 0 7.7 2.3 9.7 5.6C26 5.3 29.5 3 33.7 3 39.6 3 45 7.6 45 14.5 45 28.5 24 41 24 41Z" />
              </svg>
              <span>{day}</span>
            </span>
          ) : (
            <span key={i} className="calendar-day">
              {day ?? ""}
            </span>
          ),
        )}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Envelope hashtag={couple.hashtag} />
      <RevealObserver />

      <main>
        {/* ── Hero ───────────────────────────────────────────── */}
        <header className="hero">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="hero-card">
            <Image
              className="hero-photo"
              src="/Images/couples.jpeg"
              alt={`${couple.bride} and ${couple.groom}, smiling, dressed in white`}
              fill
              sizes="(max-width: 560px) 100vw, 480px"
              priority
            />
            <div className="hero-shade" aria-hidden="true" />
            <div className="hero-border" aria-hidden="true">
              <HeroCorner className="tl" />
              <HeroCorner className="tr" />
              <HeroCorner className="bl" />
              <HeroCorner className="br" />
            </div>

            <div className="hero-text">
              <p className="hero-kicker">We are getting married</p>
              <h1 className="hero-names">
                <span>{couple.bride}</span>
                <span className="hero-amp">
                  <i aria-hidden="true" />&amp;<i aria-hidden="true" />
                </span>
                <span>{couple.groom}</span>
              </h1>
              <p className="hero-date">{wedding.longDate}</p>
              <p className="hero-tag">{couple.hashtag}</p>
            </div>
          </div>
          <a href="#story" className="scroll-cue" aria-label="Scroll to our story">
            <span />
          </a>
        </header>

        {/* A quiet neutral pause between the opening card and Our Story. */}
        <div className="hero-pause" aria-hidden="true" />

        {/* ── Our Story ──────────────────────────────────────── */}
        <section id="story" className="section section-maroon">
          <div className="maroon-vines maroon-vines-tl" aria-hidden="true" />
          <div className="maroon-vines maroon-vines-br" aria-hidden="true" />
          <div className="container narrow">
            <div className="section-title reveal">
              <Eyebrow>A Note From Us</Eyebrow>
              <h2>Our Story</h2>
              <HeartDivider />
            </div>

            <figure className="portrait reveal">
              <OrnateFrame>
                <Image
                  src="/Images/couples.jpeg"
                  alt={`${couple.bride} and ${couple.groom}, smiling, dressed in white`}
                  width={736}
                  height={920}
                  sizes="(max-width: 520px) 75vw, 360px"
                />
              </OrnateFrame>
              <figcaption>{couple.bride} &amp; {couple.groom}</figcaption>
            </figure>

            <ol className="timeline">
              {story.map((s) => (
                <li key={s.year} className="timeline-item reveal">
                  <span className="timeline-year">{s.year}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>

            <p className="story-closing reveal">{storyClosing}</p>
            <HeartDivider />
          </div>
        </section>

        {/* ── A Glimpse of Us ───────────────────────────────── */}
        <section id="glimpse" className="section section-paper glimpse-section">
          <div className="container">
            <div className="section-title reveal">
              <Eyebrow>Moments</Eyebrow>
              <h2>A Glimpse of Us</h2>
              <Flourish />
            </div>
          </div>
          <Glimpse />
        </section>

        {/* ── Toast ──────────────────────────────────────────── */}
        <section id="toast" className="section section-ivory toast-light">
          <div className="container narrow center">
            <svg className="glasses reveal" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M14 8h14l-2 16a7 7 0 0 1-7 6 7 7 0 0 1-7-6L10.5 10" transform="rotate(-12 21 20)" />
              <path d="M19.6 30.5 22 50M16 51.5l12-2.2" transform="rotate(-12 21 20)" />
              <path d="M36 8h14l-1.5 16a7 7 0 0 1-7 6 7 7 0 0 1-7-6L34 8" transform="rotate(12 43 20)" />
              <path d="M41.6 30.5 42 50M36 50h12" transform="rotate(12 43 20)" />
              <path d="M32 3v4M27 5l2 3M37 5l-2 3" />
            </svg>
            <Eyebrow>A Toast</Eyebrow>
            <blockquote className="toast reveal">
              <p>{toast}</p>
              <footer>Cheers</footer>
            </blockquote>
            <Flourish />
          </div>
        </section>

        {/* ── Save the date: calendar + countdown ────────────── */}
        <section id="date" className="section section-paper">
          <div className="container">
            <div className="section-title reveal">
              <Eyebrow>Save the Date</Eyebrow>
              <h2>{wedding.shortDate}</h2>
              <Flourish />
            </div>

            <div className="date-grid">
              <div className="reveal">
                <Calendar />
                <div className="cal-actions">
                  <a className="btn btn-outline" href={googleCalendarUrl} target="_blank" rel="noopener noreferrer">
                    Google Calendar
                  </a>
                  <a className="btn btn-outline" href="/adaeze-akorede-wedding.ics" download>
                    Apple / Outlook
                  </a>
                </div>
              </div>

              <div className="countdown-card reveal">
                <Eyebrow>The Official Countdown</Eyebrow>
                <p className="countdown-intro">until we say &ldquo;I do&rdquo;</p>
                <Countdown isoTarget={wedding.isoStart} />
              </div>
            </div>
          </div>
        </section>

        {/* ── Colours of the Day ─────────────────────────────── */}
        <section id="colours" className="section section-maroon">
          <div className="maroon-vines maroon-vines-tl" aria-hidden="true" />
          <div className="container narrow center">
            <Image className="colours-seal reveal" src="/seal.png" alt="" width={516} height={516} />
            <div className="section-title reveal">
              <Eyebrow>Dress Code</Eyebrow>
              <h2>Colours of the Day</h2>
              <HeartDivider />
            </div>
            <div className="reveal">
              <Colours />
            </div>
          </div>
        </section>

        {/* ── Wishlist ───────────────────────────────────────── */}
        <section id="wishlist" className="section section-ivory">
          <div className="container">
            <div className="section-title reveal">
              <Eyebrow>Gifts &amp; Blessings</Eyebrow>
              <h2>Wishlist</h2>
              <Flourish />
              <p className="section-lede">
                Your presence is the greatest gift. If you would love to bless us further,
                here are a few things that will help us build our new home.
              </p>
            </div>

            <ul className="wishlist">
              {wishlist.map((w, i) => (
                <li key={w.item} className="wish reveal">
                  <span className="wish-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{w.item}</h3>
                  <p>{w.note}</p>
                  {w.link && (
                    <a href={w.link} target="_blank" rel="noopener noreferrer" className="wish-link">
                      View item →
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Account details ────────────────────────────────── */}
        <section id="gift" className="section section-paper">
          <div className="container narrow">
            <div className="account-card reveal">
              <div className="account-corner tl" aria-hidden="true" />
              <div className="account-corner br" aria-hidden="true" />
              <Eyebrow>Cash Gift</Eyebrow>
              <h2>Bless the Couple</h2>
              <Flourish />
              <dl className="account">
                <div>
                  <dt>Bank</dt>
                  <dd>{account.bankName}</dd>
                </div>
                <div>
                  <dt>Account Name</dt>
                  <dd>{account.accountName}</dd>
                </div>
                <div>
                  <dt>Account Number</dt>
                  <dd className="account-number">{account.accountNumber}</dd>
                </div>
              </dl>
              <CopyButton value={account.accountNumber} label="Copy Account Number" />
            </div>
          </div>
        </section>

        {/* ── Footer ─────────────────────────────────────────── */}
        <footer className="site-footer">
          <p className="footer-mono">A &amp; K</p>
          <Flourish light />
          <p className="footer-date">{wedding.shortDate}</p>
          <p className="footer-hashtag">{couple.hashtag}</p>
        </footer>
      </main>
    </>
  );
}
