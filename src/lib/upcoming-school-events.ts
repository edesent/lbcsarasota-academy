import { schoolEvents } from "@/lib/school-calendar";

const easternDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
});

function compactDate(date: Date) {
  return easternDate.format(date).replace(/-/g, "");
}

export function upcomingSchoolEvents(now = new Date()) {
  const today = compactDate(now);
  const nowUtc = now.toISOString().replace(/[-:]|\.\d{3}/g, "");
  return schoolEvents.filter(({ start, end }) => {
    if (!start) return true;
    if (start.length === 8) return end ? end > today : start >= today;
    if (end) return end > nowUtc;
    const startUtc = new Date(start.replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z$/, "$1-$2-$3T$4:$5:$6Z"));
    return compactDate(startUtc) >= today;
  });
}
