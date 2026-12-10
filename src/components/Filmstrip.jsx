import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { filmstrip, products } from '../data/content';

const nameOf = Object.fromEntries(products.map((p) => [p.id, p.name]));

/** A row of real product screens under the home headline. Scrolls sideways and runs off the right edge. */
export default function Filmstrip() {
  const track = useRef(null);
  const move = (dir) => track.current?.scrollBy({ left: dir * Math.min(720, window.innerWidth * 0.8), behavior: 'smooth' });

  return (
    <div>
      <div className="container-x flex items-end justify-between gap-6 pb-5">
        <p className="label">Our products, as they look today</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous screens"
            className="inline-flex h-11 w-11 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next screens"
            className="inline-flex h-11 w-11 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={track}
        role="region"
        aria-label="Product screens"
        tabIndex={0}
        className="bleed-right flex snap-x gap-4 overflow-x-auto scroll-smooth sm:gap-6"
        style={{ scrollPaddingLeft: 'max(1.25rem, calc((100vw - 80rem) / 2 + 2rem))' }}
      >
        {filmstrip.map((s, i) => (
          <Link key={s.product + s.src} to={`/products#${s.product}`} className="group shrink-0 snap-start">
            <img
              src={`/products/${s.product}/${s.src}-${s.phone ? 600 : 1600}.webp`}
              alt={`${nameOf[s.product]}: ${s.alt}`}
              width={s.phone ? 600 : 1600}
              height={s.phone ? 1298 : 1000}
              loading={i < 3 ? 'eager' : 'lazy'}
              decoding="async"
              className="block h-[240px] w-auto border border-rule bg-paper sm:h-[360px] lg:h-[440px]"
            />
            <p className="mt-3 text-sm text-muted">
              <span className="font-semibold text-ink group-hover:text-blue">{nameOf[s.product]}</span>
              {s.note && ` · ${s.note}`}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
