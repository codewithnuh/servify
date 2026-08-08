import type { ProviderDetail } from "./types";

const DAY_ORDER = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

const DAY_LABELS: Record<string, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

export default function WorkingHoursSection({ provider }: { provider: ProviderDetail }) {
  const hoursByDay = new Map(
    provider.workingHours.map((h) => [h.dayOfWeek, h]),
  );

  const todayKey = new Date().toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();
  const today = DAY_ORDER.find((d) => d === todayKey) ?? "monday";

  return (
    <section className="scroll-mt-24" id="hours">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">Working Hours</h2>
        <p className="mt-1 text-sm text-muted">Available times for booking.</p>

        <div className="mt-4 space-y-1">
          {DAY_ORDER.map((day) => {
            const hours = hoursByDay.get(day);
            const isToday = day === today;
            const open = hours?.isAvailable === true;

            return (
              <div
                key={day}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
                  isToday ? "bg-accent/[0.04] font-medium" : ""
                }`}
              >
                <span className={isToday ? "text-accent" : "text-foreground"}>
                  {DAY_LABELS[day]}
                  {isToday && <span className="ms-1.5 text-xs text-accent">(Today)</span>}
                </span>
                <span className={open ? "text-foreground" : "text-muted"}>
                  {open && hours ? `${hours.openTime} – ${hours.closeTime}` : "Closed"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
