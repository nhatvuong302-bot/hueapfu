import type { z } from "zod";
import type { registrationSchema } from "./competition";

type Parsed = z.output<typeof registrationSchema>;

/** Turns a validated registration into one sheet row (same order as REGISTRATION_COLUMNS). */
export function toSheetRow(d: Parsed, now: Date = new Date()): string[] {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const time = `${parts["day"]}/${parts["month"]}/${parts["year"]} ${parts["hour"]}:${parts["minute"]}:${parts["second"]}`;
  const names = [`${d.leaderName} (Đội trưởng)`, ...d.members.map((m) => m.name)];
  return [
    time,
    d.teamName,
    d.leaderName,
    d.email,
    d.phone,
    d.school,
    String(names.length),
    names.join("; "),
    d.idea,
  ];
}
