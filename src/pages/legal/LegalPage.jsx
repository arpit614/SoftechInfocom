import { Link, NavLink } from 'react-router-dom';
import Seo from '../../components/Seo';
import { PageHeader, cx } from '../../components/ui';
import { OPEN_COOKIE_SETTINGS } from '../../components/CookieConsent';
import { site, legalLinks, isPlaceholder } from '../../config/site';
import { legalPages } from '../../data/legal';
import NotFound from '../NotFound';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function Block({ block }) {
  if (typeof block === 'string') return <p>{block}</p>;
  if (block.subheading) return <h3>{block.subheading}</h3>;
  if (block.list)
    return (
      <ul>
        {block.list.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ul>
    );
  return null;
}

export default function LegalPage({ slug }) {
  const page = legalPages[slug];
  if (!page) return <NotFound />;

  return (
    <>
      <Seo title={`${page.title} | Softech Infocom Pvt. Ltd.`} description={`${page.title} of Softech Infocom Pvt. Ltd.`} />
      <PageHeader label="Softech Infocom Pvt. Ltd." title={page.title}>
        {/* Hidden until a real date is set in src/config/site.js */}
        {!isPlaceholder(site.legalEffectiveDate) && (
          <p className="mt-8 font-mono text-sm text-muted">Effective Date: {site.legalEffectiveDate}</p>
        )}
      </PageHeader>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <aside className="lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
            <p className="label">Legal</p>
            <nav aria-label="Legal pages" className="mt-4 flex flex-col border-b border-rule">
              {legalLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    cx(
                      'border-t border-rule py-3 text-[15px] transition-colors',
                      isActive ? 'font-semibold text-ink' : 'font-medium text-muted hover:text-ink',
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </aside>

          <article className="prose-legal max-w-3xl lg:col-span-8 lg:col-start-5">
            <div className="text-lg font-medium text-ink">
              {page.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {page.sections.map((s, i) => (
              <div key={s.heading}>
                <h2 id={slugify(s.heading)}>
                  {i + 1}. {s.heading}
                </h2>
                {s.blocks.map((b, j) => (
                  <Block key={j} block={b} />
                ))}
                {s.cookieSettings && (
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
                    className="mb-4 inline-flex h-11 items-center rounded-[2px] border border-ink px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    Manage cookie preferences
                  </button>
                )}
                {s.contact && (
                  <address className="mt-2 border-l-2 border-ink pl-5 not-italic">
                    <span className="block font-semibold text-ink">Softech Infocom Pvt. Ltd.</span>
                    <span className="mt-1 block">
                      Email:{' '}
                      <a href={`mailto:${site.email}`} className="font-medium text-ink underline underline-offset-4 hover:text-blue">
                        {site.email}
                      </a>
                    </span>
                    {s.contact.address &&
                      site.offices.map((o) => (
                        <span key={o.city} className="mt-1 block">
                          Address: {o.address}
                        </span>
                      ))}
                  </address>
                )}
              </div>
            ))}

            <p className="mt-14 border-t border-rule pt-6 text-[15px]">
              Questions?{' '}
              <Link to="/contact" className="font-semibold text-ink underline underline-offset-4 hover:text-blue">
                Contact us
              </Link>
              .
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
