import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { navLinks } from '../data/business.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      let current = 'home';
      for (const [id] of navLinks) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = (id) => `text-sm transition hover:text-rose-deep ${active === id ? 'font-medium text-rose-deep' : ''}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all ${scrolled || open ? 'bg-white/95 shadow-soft backdrop-blur' : 'bg-cream/80 backdrop-blur-sm'}`}>
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={linkClass(id)} aria-current={active === id ? 'location' : undefined}>{label}</a></li>
          ))}
        </ul>
        <a href="#appointment" className="btn btn-primary hidden lg:inline-flex">Book Appointment</a>
        <button type="button" className="rounded-full p-2 hover:bg-petal lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-petal bg-white px-5 pb-6 pt-2 lg:hidden">
          {navLinks.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`block border-b border-petal/60 py-3.5 ${linkClass(id)}`}>{label}</a>
          ))}
          <a href="#appointment" onClick={() => setOpen(false)} className="btn btn-primary mt-5 w-full">Book Appointment</a>
        </div>
      )}
    </header>
  );
}
