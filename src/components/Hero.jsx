import { ArrowRight, Flower2, Heart, Sparkles } from 'lucide-react';
import { Photo } from './ui.jsx';
import { images } from '../data/images.js';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-linear-to-br from-cream via-white to-petal pb-24 pt-32 lg:pb-32 lg:pt-40">
      <div className="absolute -left-32 top-24 size-96 rounded-full bg-blush/40 blur-3xl" aria-hidden="true" />
      <Flower2 aria-hidden="true" className="absolute right-6 top-28 size-16 animate-float text-rose/40" strokeWidth={1} />
      <Flower2 aria-hidden="true" className="absolute bottom-24 left-[46%] hidden size-10 animate-float text-rose/50 lg:block" strokeWidth={1.2} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div className="animate-rise text-center lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blush bg-white px-4 py-2 text-xs uppercase tracking-[0.2em] text-rose-deep">
            <Sparkles className="size-4" /> Welcome to Inchara
          </p>
          <h1 className="text-5xl font-semibold leading-[1.05] sm:text-7xl xl:text-8xl">
            Your Beauty, <em className="block font-medium text-rose-deep">Our Passion</em>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg font-light leading-relaxed lg:mx-0">
            Step into a calm, caring space for hair, skin and bridal beauty. Every visit is unhurried, hygienic and tailored to you.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <a href="#appointment" className="btn btn-primary">Book Appointment <ArrowRight className="size-4" /></a>
            <a href="#services" className="btn btn-outline">Explore Services</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-rise" style={{ animationDelay: '200ms' }}>
          <div className="absolute -inset-4 translate-x-3 rounded-t-full rounded-b-[3rem] border border-rose/50" aria-hidden="true" />
          <Photo eager src={images.hero} alt="Elegant salon interior with styling chairs and mirrors" className="relative aspect-4/5 w-full rounded-t-full rounded-b-[2.5rem] border-8 border-white shadow-soft" />
          <div className="absolute -bottom-6 left-2 flex animate-float items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-soft sm:-left-8">
            <Heart className="size-6 fill-blush text-rose-deep" />
            <p className="text-sm leading-tight"><strong className="block font-medium">Made for you</strong>Personalised care</p>
          </div>
        </div>
      </div>

      <svg className="absolute inset-x-0 -bottom-px h-12 w-full text-white" viewBox="0 0 1440 60" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
        <path d="M0 30C240 65 480 0 720 25s480 40 720 0v35H0Z" />
      </svg>
    </section>
  );
}
