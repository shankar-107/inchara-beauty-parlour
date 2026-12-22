import { Flower2 } from 'lucide-react';

export default function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2.5">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blush to-rose text-white">
        <Flower2 className="size-6" strokeWidth={1.5} />
      </span>
      <span className="leading-none">
        <span className="block font-display text-2xl font-bold">Inchara</span>
        <span className="block text-[10px] uppercase tracking-[0.28em] text-rose-deep">Beauty Parlour</span>
      </span>
    </a>
  );
}
