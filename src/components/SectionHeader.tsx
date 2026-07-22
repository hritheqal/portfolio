interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 text-center">
      <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-3 h-1 w-16 rounded bg-blue-600" />
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}
