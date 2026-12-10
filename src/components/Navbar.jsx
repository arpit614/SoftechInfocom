import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { nav } from '../config/site';
import { Button, Logo, cx } from './ui';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const links = nav.filter((n) => n.to !== '/contact');

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-white">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Softech Infocom, home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cx(
                  'border-b-2 py-1 text-[15px] font-medium transition-colors',
                  isActive ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button to="/contact" className="!h-11 !px-5">
            Let&apos;s Connect
          </Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="fixed inset-x-0 top-[73px] bottom-0 overflow-y-auto bg-white lg:hidden">
          <div className="container-x flex flex-col pt-2 pb-10">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cx('display border-b border-rule py-5 text-3xl', isActive ? 'text-blue' : 'text-ink')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
