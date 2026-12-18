import { upcomingSchoolEvents } from "@/lib/upcoming-school-events";

export const dynamic = "force-static";
export const revalidate = 60;

const utf8 = new TextEncoder();
const page = "https://www.lbasarasota.com/events";

function escapeText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/[,;]/g, "\\$&");
}

function fold(line: string) {
  const parts = [];
  let part = "";
  let bytes = 0;
  for (const c of line) {
    const size = utf8.encode(c).length;
    if (bytes + size > 75) {
      parts.push(part);
      part = " ";
      bytes = 1;
    }
    part += c;
    bytes += size;
  }
  return [...parts, part].join("\r\n");
}

export function GET() {
  const timestamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Liberty Baptist Academy Sarasota//School Calendar//EN",
    "CALSCALE:GREGORIAN",
    "X-WR-CALNAME:Liberty Baptist Academy School Calendar",
    "X-WR-TIMEZONE:America/New_York",
  ];
  for (const { title, note, start, end } of upcomingSchoolEvents()) {
    if (!start) continue;
    const allDay = start.length === 8;
    const kind = allDay ? ";VALUE=DATE" : "";
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    lines.push(
      "BEGIN:VEVENT",
      "UID:" + start.slice(0, 8) + "-" + slug + "@lbasarasota.com",
      "DTSTAMP:" + timestamp,
      "DTSTART" + kind + ":" + start,
      ...(end ? ["DTEND" + kind + ":" + end] : []),
      "SUMMARY:" + escapeText(title),
      "DESCRIPTION:" + escapeText([note, "See the school calendar for current details."].filter(Boolean).join("\n")),
      ...(allDay ? ["TRANSP:TRANSPARENT"] : []),
      "URL:" + page,
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return new Response(lines.map(fold).join("\r\n") + "\r\n", {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
