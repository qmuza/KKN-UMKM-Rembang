import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="px-4 pb-4 sm:px-8 sm:pb-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 rounded-2xl bg-brand-glow px-6 pt-16 pb-24 text-primary-foreground sm:pt-24 sm:pb-36">
        <Typography variant="display" align="center" className="max-w-3xl">
          Usaha warga {siteConfig.villageFullName}
        </Typography>
        <Button variant="inverse" size="lg" shape="pill" render={<a href="#katalog" />}>
          Jelajahi katalog
        </Button>
      </div>
    </section>
  );
}
