import Seo from '../components/Seo';
import ScreenSwitcher from '../components/ScreenSwitcher';
import { Button, Closing, PageHeader, PhoneShot, Status } from '../components/ui';
import { products } from '../data/content';

export default function Products() {
  return (
    <>
      <Seo
        title="Our Products | Softech Infocom Pvt. Ltd."
        description="Samayo, the Conversant HR & Payroll portal, and the Nivora Investment & ERP Management System: digital products by Softech Infocom Pvt. Ltd."
      />
      <PageHeader
        label="Our Products"
        title="Digital Products. Practical Innovation."
        text="At Softech Infocom Pvt. Ltd., we develop technology-driven products designed to simplify experiences, organise operations, and create new possibilities. Our growing portfolio brings together solutions across different domains."
      >
        <nav aria-label="Products on this page" className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {products.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="font-semibold text-ink underline decoration-1 underline-offset-[5px] hover:text-blue">
              {p.name}
            </a>
          ))}
        </nav>
      </PageHeader>

      {products.map((p, i) => (
        <ProductSection key={p.id} product={p} index={i} />
      ))}

      <Closing
        title="Driven by Ideas. Developed for Impact."
        text="We continue to expand our product portfolio with technology that addresses evolving requirements and creates meaningful digital experiences."
        cta="Get in Touch"
      />
    </>
  );
}

function Features({ product: p, className }) {
  return (
    <div className={className}>
      <h3 className="label">{p.featuresTitle}</h3>
      <ul className="mt-5 grid gap-x-8 border-b border-rule text-[15px] sm:grid-cols-2">
        {p.features.map((f) => (
          <li key={f} className="border-t border-rule py-3.5 font-medium text-ink">
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProductSection({ product: p, index }) {
  const hasPhones = p.phones.length > 0;
  return (
    <section id={p.id} className={`scroll-mt-[72px] py-20 sm:py-24 ${index > 0 ? 'border-t border-ink' : ''}`}>
      <div className="container-x">
        {/* Name, tagline and where it stands */}
        <div className="grid gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label">
              Product {index + 1} · {p.kind}
            </p>
            <h2 className="display mt-4 text-[clamp(2.75rem,7vw,5.5rem)]">{p.name}</h2>
            <p className="mt-5 text-xl font-medium text-ink sm:text-2xl">{p.tagline}</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:justify-end lg:text-right">
            <Status status={p.status} />
            <p className="max-w-xs text-[15px]">
              <span className="font-semibold text-ink">Platform Availability: </span>
              {p.availability}
            </p>
            {p.url && <Button href={p.url}>{p.cta}</Button>}
          </div>
        </div>

        {/* The product itself */}
        <div className="mt-12">
          <ScreenSwitcher product={p} eager={index === 0} />
        </div>

        {/* What it is, what it does, and how it looks on a phone */}
        <div className="mt-16 grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="space-y-5 text-lg lg:col-span-5">
            {p.description.map((d) => (
              <p key={d}>{d}</p>
            ))}
            {hasPhones && <Features product={p} className="pt-8" />}
          </div>

          {hasPhones ? (
            <div className="lg:col-span-6 lg:col-start-7">
              <h3 className="label">On a phone</h3>
              <div className="mt-5 flex gap-4 overflow-x-auto pb-2">
                {p.phones.map((ph) => (
                  <figure key={ph.src} className="shrink-0">
                    <PhoneShot product={p.id} src={ph.src} alt={ph.alt} className="h-[400px] w-auto" />
                    <figcaption className="mt-3 text-sm text-muted">{ph.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : (
            <Features product={p} className="lg:col-span-6 lg:col-start-7" />
          )}
        </div>
      </div>
    </section>
  );
}
