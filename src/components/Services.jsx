import { ArrowRight, Check } from 'lucide-react';
import { Modal, Photo, Reveal, SectionTitle } from './ui.jsx';
import { services } from '../data/services.js';

export default function Services({ selected, onView, onClose, onBook }) {
  return (
    <section id="services" className="bg-linear-to-b from-white via-cream to-petal/60 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="What we offer" title="Our Services" text="Everyday grooming to bridal beauty, all under one roof." />
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 4) * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition duration-500 hover:-translate-y-2">
                <div className="overflow-hidden">
                  <Photo src={service.image} alt={service.title} className="aspect-4/3 w-full transition duration-700 group-hover:scale-110" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm font-light leading-relaxed">{service.summary}</p>
                  <p className="mt-4 text-xs uppercase tracking-widest text-rose-deep">Contact for Pricing</p>
                  <button type="button" onClick={() => onView(service)} aria-label={`View details: ${service.title}`} className="btn btn-outline mt-4 w-full">
                    View Details <ArrowRight className="size-4" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && (
        <Modal label={selected.title} onClose={onClose} className="max-w-lg">
          <Photo eager src={selected.image} alt={selected.title} className="h-56 w-full" />
          <div className="p-7">
            <h3 className="text-3xl font-semibold">{selected.title}</h3>
            <p className="mt-2 font-light">{selected.summary}</p>
            <ul className="mt-5 space-y-2">
              {selected.includes.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm"><Check className="size-4 text-rose-deep" />{item}</li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-rose-deep">Contact for Pricing</p>
            <button type="button" className="btn btn-primary mt-5 w-full" onClick={() => onBook(selected.title)}>Book this service</button>
          </div>
        </Modal>
      )}
    </section>
  );
}
