import type { WorkingHours } from "./types";

interface WorkingHoursSectionProps {
  workingHours: WorkingHours;
}

export default function WorkingHoursSection({
  workingHours,
}: WorkingHoursSectionProps) {
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  return (
    <section className="scroll-mt-24" id="hours">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">
          Working Hours
        </h2>
        <p className="mt-1 text-sm text-muted">
          Available times for booking.
        </p>

        <div className="mt-4 space-y-1">
          {days.map((day) => {
            const hours = workingHours[day];
            const isToday = day === today;
            return (
              <div
                key={day}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
                  isToday ? "bg-accent/[0.04] font-medium" : ""
                }`}
              >
                <span
                  className={`text-sm ${
                    isToday ? "text-accent" : "text-foreground"
                  }`}
                >
                  {day}
                  {isToday && (
                    <span className="ml-1.5 text-xs text-accent">(Today)</span>
                  )}
                </span>
                <span
                  className={`text-sm ${
                    hours ? "text-foreground" : "text-muted"
                  }`}
                >
                  {hours ? `${hours.open} – ${hours.close}` : "Closed"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
