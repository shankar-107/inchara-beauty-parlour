import Logo from './Logo.jsx';
import { SocialLinks } from './ui.jsx';
import { business, navLinks } from '../data/business.js';
import { services } from '../data/services.js';

export default function Footer({ onViewService }) {
  return (
    <footer className="border-t-4 border-blush bg-petal/50 pt-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="my-5 text-sm font-light leading-relaxed">Caring beauty services for hair, skin and your most special days.</p>
          <SocialLinks socials={business.socials} />
        </div>
        <nav aria-label="Quick links">
          <h3 className="mb-4 text-2xl font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {navLinks.map(([id, label]) => <li key={id}><a href={`#${id}`} className="hover:text-rose-deep">{label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h3 className="mb-4 text-2xl font-semibold">Services</h3>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.title}><button type="button" onClick={() => onViewService(s)} className="text-left hover:text-rose-deep">{s.title}</button></li>
            ))}
          </ul>
        </div>
        <div className="min-w-0 break-words text-sm font-light">
          <h3 className="mb-4 font-display text-2xl font-semibold">Contact</h3>
          <p>{business.address}</p>
          <p className="mt-2">{business.phone}</p>
          <p className="mt-2">{business.email}</p>
        </div>
      </div>
      <p className="mt-12 border-t border-blush px-5 py-6 pb-24 text-center text-xs sm:pb-6">
        © {new Date().getFullYear()} {business.name}. All rights reserved.
      </p>
    </footer>
  );
}
