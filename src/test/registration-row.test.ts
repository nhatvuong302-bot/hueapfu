import { describe, expect, it } from "vitest";
import { registrationSchema } from "@/lib/competition";
import { toSheetRow } from "@/lib/registration-row";
import { REGISTRATION_COLUMNS } from "@/lib/sheets-config";

const parsed = registrationSchema.parse({
  teamName: "Đội Alpha",
  leaderName: "Nguyễn Văn A",
  email: "a@example.com",
  phone: "090 123 4567",
  school: "K57 HTTT",
  members: [{ name: "Trần B" }, { name: "Lê C" }],
  idea: "Ứng dụng AI hỗ trợ sinh viên lập kế hoạch học tập cá nhân hóa.",
});

describe("Google Sheet row", () => {
  const row = toSheetRow(parsed, new Date("2026-11-03T10:00:00Z"));
  it("has one value per sheet column", () => expect(row).toHaveLength(REGISTRATION_COLUMNS.length));
  it("counts the leader in team size", () => expect(row[6]).toBe("3"));
  it("lists the leader first, then members", () =>
    expect(row[7]).toBe("Nguyễn Văn A (Đội trưởng); Trần B; Lê C"));
  it("records time in Vietnam timezone", () => expect(row[0]).toBe("03/11/2026 17:00:00"));
});
