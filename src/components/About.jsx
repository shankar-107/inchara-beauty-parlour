import { BadgeCheck, HandHeart, ShieldCheck, Smile } from 'lucide-react';
import { Photo, Reveal } from './ui.jsx';
import { images } from '../data/images.js';

const highlights = [
  [HandHeart, 'Professional Care', 'Attentive service from start to finish.'],
  [ShieldCheck, 'Hygiene First', 'Clean tools and a fresh, tidy space.'],
  [BadgeCheck, 'Quality', 'Products chosen with your skin in mind.'],
  [Smile, 'Satisfaction', 'We listen, so you leave happy.'],
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="absolute -bottom-5 -left-3 size-2/3 rounded-[2.5rem] bg-petal sm:-left-5" aria-hidden="true" />
          <Photo src={images.about} alt="Modern salon with round mirrors and styling chairs" className="relative aspect-5/4 w-full rounded-[2.5rem] shadow-soft" />
        </Reveal>
        <Reveal delay={120}>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-rose-deep">About Us</p>
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">Welcome to Inchara Beauty Parlour</h2>
          <p className="mt-5 font-light leading-relaxed">
            Inchara is a friendly neighbourhood salon where beauty care feels personal. From a quick brow shape to your wedding-day look, we take time to understand what you want and care for you with patience and skill.
          </p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {highlights.map(([Icon, title, text]) => (
              <li key={title} className="flex gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-petal text-rose-deep"><Icon className="size-5" /></span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="text-sm font-light">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <a href="#services" className="btn btn-outline mt-9">Discover Our Services</a>
        </Reveal>
      </div>
    </section>
  );
}
