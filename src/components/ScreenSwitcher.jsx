import { useState } from 'react';
import { Shot, cx } from './ui';

/** One large product screen with text tabs to switch between screens. */
export default function ScreenSwitcher({ product, eager = false }) {
  const [active, setActive] = useState(0);
  const screen = product.screens[active];

  return (
    <figure>
      <div role="tablist" aria-label={`${product.name} screens`} className="flex flex-wrap gap-x-7 border-b border-rule">
        {product.screens.map((s, i) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cx(
              '-mb-px h-11 border-b-2 text-[15px] transition-colors',
              i === active ? 'border-ink font-semibold text-ink' : 'border-transparent font-medium text-muted hover:text-ink',
            )}
          >
            {s.label}
          </button>
        ))}
      </div>
      <Shot product={product.id} src={screen.src} alt={screen.alt} eager={eager} className="mt-5" />
      {product.screensNote && <figcaption className="mt-3 text-sm text-muted">{product.screensNote}</figcaption>}
    </figure>
  );
}
