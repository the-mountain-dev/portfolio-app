import { profile } from "../../data/content";
import Highlighted from "../ui/Highlighted";

function Hero() {
  return (
    <section className="relative mx-auto flex min-h-[70svh] max-w-5xl flex-col justify-center sm:min-h-[80svh] md:min-h-[90svh]">
      <div className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[radial-gradient(var(--color-slate-700)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_75%_50%,black,transparent_60%)]" />
      <p className="animate-fade-up font-mono text-lg text-accent">
        Hi, my name is
      </p>
      <h1 className="-ml-0.5 md:-ml-1 lg:-ml-1.5 animate-fade-up mt-3 bg-linear-to-r from-slate-100 via-accent to-sky-500 bg-clip-text pb-2 text-transparent [animation-delay:100ms] md:text-6xl lg:text-7xl motion-reduce:animate-none">
        {profile.name}
      </h1>
      <h2 className="animate-fade-up mt-3 text-slate-400 [animation-delay:200ms] md:text-3xl motion-reduce:animate-none">
        {profile.title}
      </h2>
      <p className="animate-fade-up mt-3 max-w-2xl [animation-delay:300ms] md:text-lg motion-reduce:animate-none">
        <Highlighted text={profile.tagline} />
      </p>
    </section>
  );
}

export default Hero;
