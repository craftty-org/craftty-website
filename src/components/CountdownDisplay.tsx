import { CountdownParts, formatPad2 } from '../utils/countdown';

interface CountdownDisplayProps {
  countdown: CountdownParts;
}

export function CountdownDisplay({ countdown }: CountdownDisplayProps) {
  const units = [
    { label: 'days', value: formatPad2(countdown.days), highlight: false },
    { label: 'hours', value: formatPad2(countdown.hours), highlight: false },
    { label: 'minutes', value: formatPad2(countdown.minutes), highlight: false },
    { label: 'seconds', value: formatPad2(countdown.seconds), highlight: true },
  ];

  return (
    <section
      id="countdown"
      aria-label="40-day launch countdown"
      className="border border-[#1E242E] bg-[#10141B] rounded-sm p-6 sm:p-8"
      data-testid="countdown-timer"
    >
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
        role="timer"
        aria-live="off"
        aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds remaining`}
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-start border border-[#1E242E] bg-[#0B0E13] rounded-sm px-4 py-3.5 sm:px-4 sm:py-4"
          >
            <span
              className={`text-2xl sm:text-4xl lg:text-[2.5rem] font-bold leading-none tabular-nums tracking-tight ${
                unit.highlight ? 'text-[#3DDC84]' : 'text-[#E6EDF3]'
              }`}
            >
              {unit.value}
            </span>
            <span className="mt-2 text-[11px] sm:text-xs text-[#8B949E]">{unit.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <div
          className="h-1 w-full bg-[#1B212B] overflow-hidden rounded-xs"
          role="progressbar"
          aria-valuenow={Math.round(countdown.progressPercent)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Launch window progress"
        >
          <div
            className="h-full bg-[#3DDC84] transition-transform duration-500 origin-left"
            style={{ width: `${Math.max(2, countdown.progressPercent)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
