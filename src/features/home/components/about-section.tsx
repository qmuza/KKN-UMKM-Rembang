import { PageSection } from "@/components/page-section";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

export function AboutSection() {
  return (
    <PageSection id="tentang">
      <div className="grid gap-4 px-4 py-12 sm:px-8 sm:py-16 md:grid-cols-2">
        <Typography variant="h2">Tentang katalog</Typography>
        <Typography variant="lead">
          Katalog ini bagian dari program {siteConfig.programName} di {siteConfig.villageFullName}.
          Data usaha dikelola oleh perangkat desa.
        </Typography>
      </div>
    </PageSection>
  );
}
