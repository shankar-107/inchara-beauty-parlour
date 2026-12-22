import { Quote, Star } from 'lucide-react';
import { Reveal, SectionTitle } from './ui.jsx';

const reviews = [
  ['Demo Customer A', 'Sample review: The salon felt calm and clean, and my facial was very relaxing.', 5],
  ['Demo Customer B', 'Sample review: The team listened carefully and my bridal look was just as I imagined.', 5],
  ['Demo Customer C', 'Sample review: Quick, neat threading and a friendly welcome every time.', 4],
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="Kind words" title="Testimonials" text="These are demo testimonials for design preview only, not real customer reviews." />
        <div className="grid gap-7 md:grid-cols-3">
          {reviews.map(([name, text, stars], index) => (
            <Reveal key={name} delay={index * 120}>
              <figure className="relative flex h-full flex-col rounded-3xl border border-petal bg-cream p-8 shadow-soft">
                <Quote className="size-9 text-rose" />
                <div className="mt-4 flex gap-1" role="img" aria-label={`${stars} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={`size-4 text-rose-deep ${n <= stars ? 'fill-rose-deep' : ''}`} />)}
                </div>
                <blockquote className="mt-4 flex-1 font-display text-xl italic leading-relaxed">{text}</blockquote>
                <figcaption className="mt-6 text-sm font-medium">{name}<span className="block text-xs font-light text-rose-deep">Demo testimonial</span></figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
