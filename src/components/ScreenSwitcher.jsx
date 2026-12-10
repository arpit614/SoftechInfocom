import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Shot } from './ui';

const arrow =
  'inline-flex h-11 w-11 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-white';

/** One large product screen with previous / next arrows. Screens are numbered, not named. */
export default function ScreenSwitcher({ product, eager = false }) {
  const [active, setActive] = useState(0);
  const total = product.screens.length;
  const screen = product.screens[active];
  const step = (dir) => setActive((i) => (i + dir + total) % total);

  return (
    <figure>
      <div className="flex items-center justify-between gap-6 border-b border-rule pb-4">
        <p className="label" aria-live="polite">
          {product.name} · Screen {active + 1} of {total}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => step(-1)} aria-label={`Previous ${product.name} screen`} className={arrow}>
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={`Next ${product.name} screen`} className={arrow}>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <Shot product={product.id} src={screen.src} alt={screen.alt} eager={eager} className="mt-5" />
      {product.screensNote && <figcaption className="mt-3 text-sm text-muted">{product.screensNote}</figcaption>}
    </figure>
  );
}
