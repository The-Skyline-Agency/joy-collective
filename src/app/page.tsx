import type { Metadata, Viewport } from "next";
import Image from "next/image";
import EmailForm from "@/components/EmailForm";
import PhotoSync from "@/components/PhotoSync";
import { INSTAGRAM, letter, SUBSTACK } from "@/components/content";
import "./page.css";

export const metadata: Metadata = { title: "The Joy Collective" };
// Phone browser chrome matches the ivory page.
export const viewport: Viewport = { themeColor: "#eeebe2", colorScheme: "light" };

// One photo per part of the letter. `pos` is the crop inside the 4:5 frame.
const photos = [
  { src: "/media/adriana-standing.webp", w: 933, h: 1400, pos: "50% 15%", alt: "Adriana Cox in a white silk blouse and jeans, leaning against a pale wall" },
  { src: "/media/adriana-bench.jpg", w: 1334, h: 2000, pos: "50% 20%", alt: "Adriana laughing on a wooden bench in a white silk blouse and jeans" },
];

// Paragraph indexes for each part: her story, then the invitation.
const parts = [
  [0, 1, 2],
  [3, 4, 5],
];

const P = ({ i }: { i: number }) => (
  <p className="jc__p">{letter.paragraphs[i].map((r, j) => (typeof r === "string" ? r : <strong key={j}>{r.b}</strong>))}</p>
);

export default function Page() {
  return (
    <>
      <main className="jc">
        <h1 className="jc__title">
          <Image src="/media/logo-joycollective.svg" alt="The Joy Collective" width={1433} height={217} preload />
        </h1>

        <article className="jc__letter" aria-labelledby="letter-label">
          {/* Desktop: pinned and cross-fading. Phones: only the first photo shows here, the rest sit inline. */}
          <figure className="jc__stack" data-active="0">
            {photos.map((p, i) => (
              <Image
                key={p.src}
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                data-i={i}
                style={{ objectPosition: p.pos }}
                sizes="(width <= 767px) 100vw, 26rem"
                preload={i === 0}
              />
            ))}
          </figure>

          <div className="jc__body">
            {parts.map((paras, s) => (
              <div key={s} className="jc__part" data-seg={s}>
                {s === 0 ? (
                  <>
                    <p className="jc__label" id="letter-label">
                      Letter from Adriana
                    </p>
                    <h2 className="jc__greeting">{letter.greeting}</h2>
                  </>
                ) : (
                  <figure className="jc__inline">
                    <Image src={photos[s].src} alt={photos[s].alt} width={photos[s].w} height={photos[s].h} sizes="100vw" />
                  </figure>
                )}
                {paras.map((i) => (
                  <P key={i} i={i} />
                ))}
                {s === parts.length - 1 && (
                  <>
                    <p className="jc__closing">{letter.closing}</p>
                    <div className="jc__sign">
                      <p>{letter.signoff}</p>
                      <p className="jc__sig">{letter.name}</p>
                      <p className="jc__role">{letter.role}</p>
                    </div>
                  </>
                )}
              </div>
            ))}

            <section className="jc__stay" aria-labelledby="stay-label">
              <h2 className="jc__stay-title" id="stay-label">
                Stay in touch
              </h2>
              <p className="jc__stay-sub">Leave your email to receive event updates.</p>
              <EmailForm />
            </section>
          </div>
        </article>
        <PhotoSync />
      </main>

      <footer className="jc-foot">
        <div className="jc-foot__in">
          <Image className="jc-foot__logo" src="/media/logo-joycollective.svg" alt="The Joy Collective" width={1433} height={217} />
          <div className="jc-foot__follow">
            <p id="follow-label">To follow recent topics, conversations and events:</p>
            <nav className="jc-foot__links" aria-labelledby="follow-label">
              <a href={SUBSTACK} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M5 4h14v2.2H5zM5 8.2h14v2.2H5zM5 12.4h14V20l-7-3.9L5 20z" />
                </svg>
                Substack
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none" />
                </svg>
                Instagram
              </a>
            </nav>
          </div>
        </div>
        <p className="jc-foot__copy">© 2026 The Joy Collective</p>
      </footer>
    </>
  );
}
