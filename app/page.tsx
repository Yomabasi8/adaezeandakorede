import Image from "next/image";
import { Countdown } from "./components/Countdown";
import { CopyButton } from "./components/CopyButton";
import { Colours } from "./components/Colours";
import { Envelope } from "./components/Envelope";
import { RevealObserver } from "./components/RevealObserver";
import { account, couple, galleries, rsvp, story, storyClosing, toast, wedding, wishlist } from "./content";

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
              src="/Images/hero-hands.jpg"
              alt="Their hands resting together, her engagement ring on show, rose petals on the floor"
              fill
              priority
              sizes="(min-width: 560px) 56svh, 100vw"
            />
            <div className="hero-shade" aria-hidden="true" />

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
        <section id="story" className="story-note-section">
          {/* An ivory note card with a lace bow, held by a gloved hand. */}
          <div className="note-wrap">
            <div className="note">
              <div className="section-title reveal">
                <Eyebrow>A Note From Us</Eyebrow>
                <h2>Our Story</h2>
                <Flourish />
              </div>

              <figure className="portrait reveal">
                <Image
                  className="portrait-rings"
                  src="/Images/rings.png"
                  alt="Two gold wedding bands set with diamonds"
                  width={586}
                  height={445}
                  sizes="(max-width: 520px) 62vw, 300px"
                />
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
              <Flourish />
            </div>
          </div>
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

        {/* ── View our pictures: one button per Google Drive album ── */}
        <section id="pictures" className="section section-navy pictures-section">
          <div className="container narrow center">
            <div className="section-title reveal">
              <Eyebrow>Memories</Eyebrow>
              <h2>View Our Pictures</h2>
              <Flourish light />
            </div>
            <ul className="albums reveal">
              {galleries.map((g) => (
                <li key={g.label}>
                  {g.link ? (
                    <a className="album" href={g.link} target="_blank" rel="noopener noreferrer">
                      <span className="album-label">{g.label}</span>
                      <span className="album-note">
                        View album <span aria-hidden="true">→</span>
                      </span>
                    </a>
                  ) : (
                    <span className="album is-soon" aria-disabled="true">
                      <span className="album-label">{g.label}</span>
                      <span className="album-note">Coming soon</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Save the date: calendar + countdown ────────────── */}
        <section id="date" className="section section-paper">
          <div className="container">
            <div className="section-title reveal">
              <Eyebrow>Save the Date</Eyebrow>
              <h2>{wedding.shortDate}</h2>
              <Flourish />
              <div className="date-location">
                <Eyebrow>Location</Eyebrow>
                <p>{wedding.location}</p>
              </div>
            </div>

            <div className="date-grid">
              <div className="reveal">
                <Calendar />
                <div className="cal-actions">
                  <a className="btn btn-outline" href={googleCalendarUrl} target="_blank" rel="noopener noreferrer">
                    Google Calendar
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

        {/* ── RSVP ───────────────────────────────────────────── */}
        <section id="rsvp" className="section section-navy rsvp-section">
          <div className="container narrow center">
            <div className="section-title reveal">
              <Eyebrow>Kindly Respond</Eyebrow>
              <h2>R.S.V.P</h2>
              <Flourish light />
              <p className="section-lede">{rsvp.text}</p>
            </div>
            <ul className="rsvp-phones reveal">
              {rsvp.phones.map((p) => (
                <li key={p.tel}>
                  <a className="btn rsvp-phone" href={`tel:${p.tel}`}>
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Colours of the Day ─────────────────────────────── */}
        <section id="colours" className="section colours-section">
          <div className="container narrow">
            <div className="colours-card center">
              <div className="colours-title reveal">
                <Eyebrow>Dress Code · {wedding.shortDate}</Eyebrow>
                <h2>Colours of the Day</h2>
                <Flourish />
              </div>
              <div className="reveal">
                <Colours />
              </div>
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
                  {w.note && <p>{w.note}</p>}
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
          <p className="footer-mono">A &amp; A</p>
          <Flourish light />
          <p className="footer-date">{wedding.shortDate}</p>
          <p className="footer-hashtag">{couple.hashtag}</p>
        </footer>
      </main>
    </>
  );
}
