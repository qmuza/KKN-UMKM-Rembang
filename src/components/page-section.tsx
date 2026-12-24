type PageSectionProps = {
  id: string;
  children: React.ReactNode;
};

/** A band of the public site, between the page rails. */
export function PageSection({ id, children }: PageSectionProps) {
  return (
    <section id={id} className="scroll-mt-16 bg-dots px-4 sm:px-8">
      <div className="mx-auto w-full max-w-7xl bg-background rails">{children}</div>
    </section>
  );
}
