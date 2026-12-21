import Image from "next/image";
import { gallery } from "../content";

// Enough cards per set to more than fill a wide screen, however few photos there are.
const MIN_PER_SET = 8;

export function Glimpse() {
  const set = Array.from(
    { length: Math.max(MIN_PER_SET, gallery.length) },
    (_, i) => gallery[i % gallery.length],
  );

  return (
    <div className="glimpse" aria-label="Photos of the couple">
      {/* The set is rendered twice; the strip slides by exactly one set, then loops seamlessly. */}
      <div className="glimpse-track">
        {[0, 1].map((copy) =>
          set.map((photo, i) => (
            <figure
              key={`${copy}-${i}`}
              className="glimpse-card"
              aria-hidden={copy === 1 || i >= gallery.length ? true : undefined}
            >
              <Image
                src={photo.src}
                alt={copy === 0 && i < gallery.length ? photo.alt : ""}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 60vw, 300px"
              />
            </figure>
          )),
        )}
      </div>
    </div>
  );
}
