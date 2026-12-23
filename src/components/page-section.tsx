import { cn } from "cn";

import { Typography } from "@/components/ui/typography";

type PageSectionProps = {
  id?: string;
  title?: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
};

/** A band of the public site, between the page rails. */
export function PageSection({ id, title, description, className, children }: PageSectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-16 bg-dots", className)}>
      <div className="mx-auto w-full max-w-7xl bg-background rails py-12 sm:py-20">
        {title && (
          <div className="mx-auto mb-10 max-w-2xl px-4 text-center sm:px-8">
            <Typography variant="h2">{title}</Typography>
            {description && (
              <Typography variant="lead" className="mt-4">
                {description}
              </Typography>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
