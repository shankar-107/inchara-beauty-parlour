import { Flower, Gem, HeartHandshake, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { Reveal, SectionTitle } from './ui.jsx';

const features = [
  [Sparkles, 'Professional Beauty Experts', 'Careful, trained hands for every service.'],
  [Gem, 'Quality Beauty Products', 'Trusted products suited to your skin and hair.'],
  [ShieldCheck, 'Hygienic Environment', 'Sanitised tools and fresh linen for your comfort.'],
  [Wallet, 'Affordable Services', 'Thoughtful care that respects your budget.'],
  [HeartHandshake, 'Personalized Care', 'Advice and styles shaped around you.'],
  [Flower, 'Friendly Atmosphere', 'A warm, relaxed space where you feel welcome.'],
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-petal/60 py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionTitle eyebrow="The Inchara difference" title="Why Choose Us" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, title, text], index) => (
            <Reveal key={title} delay={(index % 3) * 100}>
              <article className="group h-full rounded-3xl border border-white bg-white/75 p-8 text-center transition duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-soft">
                <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-petal text-rose-deep transition group-hover:rotate-6 group-hover:bg-blush">
                  <Icon className="size-7" strokeWidth={1.4} />
                </span>
                <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm font-light">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
