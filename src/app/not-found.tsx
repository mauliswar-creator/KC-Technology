import { AnimatedBackground } from "@/components/animations/AnimatedBackground";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden px-5 pt-24 text-center text-white">
      <AnimatedBackground />
      <div className="relative">
        <p className="text-gradient font-display text-8xl font-extrabold sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-slate-300">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" arrow>Back to home</Button>
          <Button href="/contact" variant="ghost">Contact us</Button>
        </div>
      </div>
    </section>
  );
}
