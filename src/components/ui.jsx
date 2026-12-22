import { useEffect, useRef, useState } from 'react';
import { Flower2, X } from 'lucide-react';

/** Fades content in the first time it scrolls into view. */
export function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return setVisible(true);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Image with a branded fallback, so a failed load never shows a broken icon. */
export function Photo({ src, alt, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-linear-to-br from-petal via-blush to-rose ${className}`}>
        <Flower2 className="size-12 text-white" strokeWidth={1.2} />
      </div>
    );
  }
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}

export function SectionTitle({ eyebrow, title, text }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-rose-deep">{eyebrow}</p>
      <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{title}</h2>
      <div className="mx-auto mt-4 flex items-center justify-center gap-3 text-rose">
        <span className="h-px w-12 bg-rose/60" />
        <Flower2 className="size-5" />
        <span className="h-px w-12 bg-rose/60" />
      </div>
      {text && <p className="mt-4 font-light leading-relaxed">{text}</p>}
    </Reveal>
  );
}

/** Accessible overlay: closes on Escape or backdrop click, traps focus and locks scrolling. */
export function Modal({ label, onClose, onKey, children, className = '' }) {
  const panel = useRef(null);
  const handlers = useRef({ onClose, onKey });
  handlers.current = { onClose, onKey };

  useEffect(() => {
    const previous = document.activeElement;
    document.body.style.overflow = 'hidden';
    panel.current.focus();
    const keydown = (event) => {
      if (event.key === 'Escape') handlers.current.onClose();
      if (event.key === 'Tab') {
        const items = panel.current.querySelectorAll('button, a[href]');
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
      handlers.current.onKey?.(event);
    };
    document.addEventListener('keydown', keydown);
    return () => {
      document.removeEventListener('keydown', keydown);
      document.body.style.overflow = '';
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm" onClick={onClose}>
      <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.stopPropagation()} className={`relative max-h-[90dvh] w-full animate-rise overflow-y-auto rounded-3xl bg-white outline-none ${className}`}>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 shadow-soft hover:bg-blush">
          <X className="size-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

const socialPaths = {
  Instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.2-1.8v.1',
  Facebook: 'M14 21v-8h3l.5-3.5H14V7.500c0-1 .5-1.800 2-1.800h1.700V2.800S16.500 2.600 15.300 2.600c-2.700 0-4.300 1.600-4.300 4.500v2.400H8V13h3v8Z',
  WhatsApp: 'M4 20l1.300-4A8.500 8.500 0 1 1 8.500 19Zm5-12c-1 1 0 3.500 2 5.500s4.500 3 5.500 2l.5-1.500-2.500-1-1 1c-1.500-.5-2.500-1.500-3-3l1-1-1-2.500Z',
  YouTube: 'M3 8c0-1.500 1-2.500 2.500-2.700C9 5 15 5 18.500 5.300 20 5.500 21 6.500 21 8v8c0 1.500-1 2.500-2.500 2.700-3.500.3-9.500.3-13 0C4 18.500 3 17.500 3 16Zm7 1v6l5-3Z',
};

export function SocialLinks({ socials }) {
  const [note, setNote] = useState('');
  const style = 'flex size-11 items-center justify-center rounded-full border border-rose/50 bg-white text-rose-deep transition hover:-translate-y-1 hover:bg-blush';
  const icon = (name) => (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={socialPaths[name]} />
    </svg>
  );
  return (
    <div>
      <div className="flex gap-3">
        {Object.entries(socials).map(([name, url]) =>
          url ? (
            <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} className={style}>{icon(name)}</a>
          ) : (
            <button key={name} type="button" aria-label={name} className={style} onClick={() => setNote(`${name} link will be added soon.`)}>{icon(name)}</button>
          ),
        )}
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-rose-deep">{note}</p>
    </div>
  );
}
