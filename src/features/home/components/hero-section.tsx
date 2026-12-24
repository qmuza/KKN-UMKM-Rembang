import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-6 sm:px-8 sm:pb-8">
      <div className="rounded-xl bg-brand-glow px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
        <Typography variant="display" className="max-w-2xl">
          Usaha warga {siteConfig.villageFullName}
        </Typography>
      </div>
    </section>
  );
}
