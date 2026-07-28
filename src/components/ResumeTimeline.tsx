interface TimelineEntry {
  title: string;
  subtitle?: string;
  organisation?: string;
  location?: string;
  startDate: string;
  endDate: string;
  description?: string[];
  highlights?: string[];
}

interface ResumeTimelineProps {
  entries: TimelineEntry[];
}

export default function ResumeTimeline({ entries }: ResumeTimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-5 top-2 bottom-2 w-px bg-navy-200" />

      <div className="space-y-8">
        {entries.map((entry, index) => (
          <div key={index} className="relative pl-14">
            {/* Timeline dot */}
            <div className="absolute left-3 top-1 w-5 h-5 rounded-full bg-white border-2 border-navy-400 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-navy-400" />
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h4 className="font-serif text-lg font-bold text-ink">
                {entry.title}
              </h4>
              {entry.organisation && (
                <p className="text-accent text-sm font-medium mt-0.5">
                  {entry.organisation}
                </p>
              )}
              {entry.subtitle && !entry.organisation && (
                <p className="text-accent text-sm font-medium mt-0.5">
                  {entry.subtitle}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 text-sm text-ink-light mt-1">
                <span>
                  {entry.startDate} — {entry.endDate}
                </span>
                {entry.location && (
                  <>
                    <span>&middot;</span>
                    <span>{entry.location}</span>
                  </>
                )}
              </div>
              {(entry.description || entry.highlights) && (
                <ul className="mt-3 space-y-1.5">
                  {(entry.description || entry.highlights || []).map(
                    (item, i) => (
                      <li
                        key={i}
                        className="text-ink-light text-sm leading-relaxed flex items-start"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-navy-400 mt-1.5 mr-2 flex-shrink-0" />
                        {item}
                      </li>
                    )
                  )}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
