import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { STATUS } from '../data/content';

export const cx = (...c) => c.filter(Boolean).join(' ');

/* ── Actions ─────────────────────────────────────────────── */

const buttonStyles = {
  solid: 'bg-ink text-white hover:bg-blue',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-white',
  light: 'bg-white text-ink hover:bg-blue hover:text-white',
};

/** Rectangular button. `to` = internal page, `href` = external site, neither = <button>. */
export function Button({ to, href, children, variant = 'solid', className, ...rest }) {
  const Icon = href ? ArrowUpRight : ArrowRight;
  const classes = cx(
    'inline-flex h-12 items-center justify-center gap-2.5 rounded-[2px] px-6 text-[15px] font-semibold transition-colors',
    buttonStyles[variant],
    className,
  );
  const inner = (
    <>
      {children}
      <Icon className="h-4 w-4" aria-hidden />
    </>
  );
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {inner}
      </a>
    );
  if (to)
    return (
      <Link to={to} className={classes} {...rest}>
        {inner}
      </Link>
    );
  return (
    <button className={classes} {...rest}>
      {inner}
    </button>
  );
}

/** Underlined text link with an arrow. */
export function TextLink({ to, href, children, onDark = false, className }) {
  const Icon = href ? ArrowUpRight : ArrowRight;
  const classes = cx(
    'inline-flex items-center gap-1.5 font-semibold underline decoration-1 underline-offset-[5px] transition-colors',
    onDark ? 'text-white hover:text-white/70' : 'text-ink hover:text-blue',
    className,
  );
  const inner = (
    <>
      {children}
      <Icon className="h-4 w-4 shrink-0" aria-hidden />
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={classes}>
      {inner}
    </Link>
  );
}

/* ── Product status ──────────────────────────────────────── */

// Told apart by shape, not colour: solid = available, half = built and in use, outline = being built.
const marks = {
  live: 'bg-current',
  developed: 'bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]',
  building: '',
};

export function Status({ status, className }) {
  return (
    <span className={cx('inline-flex items-center gap-2 text-sm font-semibold text-ink', className)}>
      <span aria-hidden className={cx('h-2.5 w-2.5 border border-current', marks[status])} />
      {STATUS[status]}
    </span>
  );
}

/* ── Brand ───────────────────────────────────────────────── */

export function Logo({ dark = false, className }) {
  return (
    <span className={cx('flex items-center gap-2.5', className)}>
      <img src={dark ? '/brand/softech-mark-white.png' : '/brand/softech-mark.png'} alt="" className="h-9 w-auto" width="50" height="36" />
      <img
        src={dark ? '/brand/softech-wordmark-white.png' : '/brand/softech-wordmark.png'}
        alt="Softech Infocom Private Limited"
        className="h-7 w-auto"
        width="184"
        height="28"
      />
    </span>
  );
}

/* ── Product screens ─────────────────────────────────────── */

const file = (product, src, w) => `/products/${product}/${src}-${w}.webp`;

/** A desktop screenshot (16:10) in a plain hairline frame. */
export function Shot({ product, src, alt, sizes = '(min-width: 1280px) 1216px, 100vw', eager = false, className }) {
  return (
    <img
      src={file(product, src, 1600)}
      srcSet={`${file(product, src, 800)} 800w, ${file(product, src, 1600)} 1600w`}
      sizes={sizes}
      alt={alt}
      width="1600"
      height="1000"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={cx('block h-auto w-full border border-rule bg-paper', className)}
    />
  );
}

/** A phone screenshot in a plain hairline frame. */
export function PhoneShot({ product, src, alt, eager = false, className }) {
  return (
    <img
      src={file(product, src, 600)}
      alt={alt}
      width="600"
      height="1298"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={cx('block border border-rule bg-paper', className)}
    />
  );
}

/* ── Layout helpers ──────────────────────────────────────── */

/** Section heading: small label, large title, optional lead text and a link on the right. */
export function SectionHead({ label, title, text, action, onDark = false, className }) {
  return (
    <div className={cx('flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between', className)}>
      <div className="max-w-3xl">
        <p className={cx('label', onDark && 'text-white/60!')}>{label}</p>
        <h2 className={cx('display mt-4 text-[clamp(2rem,4.2vw,3.5rem)]', onDark && 'text-white')}>{title}</h2>
        {text && <p className={cx('mt-6 max-w-2xl text-lg', onDark && 'text-white/75')}>{text}</p>}
      </div>
      {action}
    </div>
  );
}

/** Top-of-page heading for every page except Home. */
export function PageHeader({ label, title, text, children }) {
  return (
    <header className="border-b border-ink">
      <div className="container-x pt-14 pb-12 sm:pt-20 sm:pb-16">
        <p className="label">{label}</p>
        <h1 className="display mt-5 max-w-[20ch] text-[clamp(2.5rem,6.4vw,5.25rem)]">{title}</h1>
        {text && <p className="mt-8 max-w-2xl text-lg sm:text-xl">{text}</p>}
        {children}
      </div>
    </header>
  );
}

/** Closing call to action used at the end of each page. */
export function Closing({ title, text, cta = 'Contact Softech Infocom', to = '/contact' }) {
  return (
    <section className="border-t border-ink">
      <div className="container-x grid gap-10 py-20 sm:py-28 lg:grid-cols-12">
        <h2 className="display text-[clamp(2.25rem,5.4vw,4.5rem)] lg:col-span-8">{title}</h2>
        <div className="flex flex-col items-start gap-8 lg:col-span-4 lg:justify-end">
          {text && <p className="text-lg">{text}</p>}
          <Button to={to}>{cta}</Button>
        </div>
      </div>
    </section>
  );
}
