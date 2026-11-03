import type { z } from "zod";
import type { registrationSchema } from "./competition";

type Parsed = z.output<typeof registrationSchema>;

/** Turns a validated registration into one sheet row (same order as REGISTRATION_COLUMNS). */
export function toSheetRow(d: Parsed, now: Date = new Date()): string[] {
  const time = new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    dateStyle: "short",
    timeStyle: "medium",
  }).format(now);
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
