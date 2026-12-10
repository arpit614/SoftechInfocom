import { Link } from 'react-router-dom';
import { site, nav, legalLinks } from '../config/site';
import { products } from '../data/content';

const productLabel = (p) => (p.id === 'samayo' ? p.name : `${p.name} — ${p.id === 'conversant' ? 'HR & Payroll Portal' : p.fullName}`);

const link = 'w-fit text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline';

function Column({ title, children }) {
  return (
    <div>
      <h3 className="label text-white/55!">{title}</h3>
      <div className="mt-5 flex flex-col gap-3 text-[15px]">{children}</div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img src="/brand/softech-logo-white.png" alt="Softech Infocom Private Limited" className="h-20 w-auto" width="161" height="80" />
            <p className="display mt-8 text-2xl">{site.tagline}</p>
            <p className="mt-4 max-w-sm text-[15px] text-white/75">{site.description}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <Column title="Quick Links">
              {nav.map((n) => (
                <Link key={n.to} to={n.to} className={link}>
                  {n.label}
                </Link>
              ))}
            </Column>
            <Column title="Our Products">
              {products.map((p) => (
                <Link key={p.id} to={`/products#${p.id}`} className={link}>
                  {productLabel(p)}
                </Link>
              ))}
            </Column>
            <Column title="Contact">
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
              <a href={`tel:${site.phone.replace(/\s/g, '')}`} className={link}>
                {site.phone}
              </a>
              <p className="text-white/75">{site.address}</p>
            </Column>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-white/25 pt-7 text-sm lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <Link key={l.to} to={l.to} className={link}>
                {l.label}
              </Link>
            ))}
          </nav>
          <p className="text-white/75">© {new Date().getFullYear()} Softech Infocom Pvt. Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
