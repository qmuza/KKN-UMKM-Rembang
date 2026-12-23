import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="px-2">
      <div className="rounded-2xl bg-brand-glow px-4 py-16 text-center text-primary-foreground sm:py-24">
        <Typography variant="display" className="mx-auto max-w-4xl">
          Katalog Digital &amp; Peta UMKM {siteConfig.villageFullName}
        </Typography>
        <Button size="lg" variant="outline" className="mt-8" render={<a href="#katalog" />}>
          Jelajahi katalog
        </Button>
      </div>
    </section>
  );
}
