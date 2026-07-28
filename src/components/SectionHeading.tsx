interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  title,
  subtitle,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : ""}`}>
      <div className="section-line mx-auto mb-6" />
      <h2 className="font-serif text-3xl md:text-4xl font-bold text-ink tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-ink-light text-lg max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
