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
  { src: "/media/adriana-silk.jpg", w: 1467, h: 2200, pos: "50% 15%", alt: "Adriana Cox in a white silk blouse, leaning against a pale wall" },
  { src: "/media/adriana-bench.jpg", w: 1467, h: 2200, pos: "50% 20%", alt: "Adriana laughing on a wooden bench in a white silk blouse" },
  { src: "/media/adriana-wall.jpg", w: 2400, h: 1600, pos: "38% 30%", alt: "Adriana Cox in a white shirt against a concrete wall" },
];

// Paragraph indexes for each part: her story, why she started it, the invitation.
const parts = [
  [0, 1],
  [2, 3, 4],
  [5],
];

const P = ({ i }: { i: number }) => (
  <p className="jc__p">{letter.paragraphs[i].map((r, j) => (typeof r === "string" ? r : <strong key={j}>{r.b}</strong>))}</p>
);

export default function Page() {
  return (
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
              {s === 2 && (
                <>
                  <p className="jc__closing">{letter.closing}</p>
                  <p className="jc__sign">
                    {letter.signoff}
                    <span className="jc__name">{letter.name}</span>
                    {letter.role}
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      </article>
      <PhotoSync />

      <section className="jc__stay" aria-labelledby="stay-label">
        <h2 className="jc__label" id="stay-label">
          Sign up to receive event updates
        </h2>
        <EmailForm />
        <p className="jc__follow">To follow recent topics, conversations and events:</p>
        <ul className="jc__links">
          <li>
            <a href={SUBSTACK} target="_blank" rel="noreferrer">
              Substack
            </a>
          </li>
          <li>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
