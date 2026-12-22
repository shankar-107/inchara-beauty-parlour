import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;
  return (
    <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })} className="fixed bottom-5 right-5 z-30 flex size-12 animate-rise items-center justify-center rounded-full bg-rose-deep text-white shadow-soft hover:bg-ink">
      <ArrowUp className="size-5" />
    </button>
  );
}
