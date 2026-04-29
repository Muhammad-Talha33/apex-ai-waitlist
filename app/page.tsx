import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { LogoCloud } from "@/components/logo-cloud";
import { Features } from "@/components/features";
import { CtaStrip } from "@/components/cta-strip";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      <Nav />
      <Hero />
      <LogoCloud />
      <Features />
      <CtaStrip />
      <Footer />
    </main>
  );
}
