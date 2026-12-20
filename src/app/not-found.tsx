import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { art } from "@/data/art";

export default function NotFound() {
  return (
    <section className="prologue-stage flex min-h-screen items-center justify-center px-5 text-center">
      <img src={art.galaxyBackground} alt="" className="prologue-art" />
      <div className="prologue-fade-top fade-void-top" />
      <div className="prologue-fade-bottom fade-void-bottom" />
      <div className="relative z-10 max-w-xl">
        <div className="flex justify-center">
          <BrandLogo size={72} />
        </div>
        <h1 className="mt-6 font-display text-4xl text-white">This path is uncharted</h1>
        <p className="mt-4 text-silver/80">
          The place you asked for is not part of this prologue.
        </p>
        <Link href="/" className="quiet-cta mt-8 px-7 py-3 text-xs">
          Return to the Beginning
        </Link>
      </div>
    </section>
  );
}
