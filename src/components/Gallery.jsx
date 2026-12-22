import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { Modal, Photo, Reveal, SectionTitle } from './ui.jsx';
import { gallery } from '../data/images.js';

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const move = (step) => setIndex((i) => (i + step + gallery.length) % gallery.length);
  const onKey = (event) => {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  };
  const arrow = 'absolute top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2.5 hover:bg-blush';

  return (
    <section id="gallery" className="bg-linear-to-b from-petal/60 to-white py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="Our work and space" title="Gallery" text="Tap any picture to view it larger. Stock photos are shown until salon photos are added." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 100}>
              <button type="button" onClick={() => setIndex(i)} aria-label={`Open ${item.title} photo`} className="group relative block w-full overflow-hidden rounded-3xl shadow-soft">
                <Photo src={item.src} alt={item.title} className="aspect-4/3 w-full transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 flex items-end justify-between bg-linear-to-t from-ink/70 via-transparent p-5 text-white">
                  <span className="font-display text-2xl">{item.title}</span>
                  <Expand className="size-5" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {index !== null && (
        <Modal label={gallery[index].title} onClose={() => setIndex(null)} onKey={onKey} className="max-w-4xl">
          <div className="relative">
            <Photo key={gallery[index].src} eager src={gallery[index].src} alt={gallery[index].title} className="h-[65dvh] w-full" />
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={`${arrow} left-3`}><ChevronLeft /></button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)} className={`${arrow} right-3`}><ChevronRight /></button>
          </div>
          <p className="p-4 text-center font-display text-2xl" aria-live="polite">{gallery[index].title} <span className="font-body text-sm text-rose-deep">{index + 1} / {gallery.length}</span></p>
        </Modal>
      )}
    </section>
  );
}
