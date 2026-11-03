import { describe, expect, it } from "vitest";
import { ROUND2_CRITERIA, ROUND2_TOTAL, registrationSchema } from "@/lib/competition";

const base = {
  teamName: "Đội Alpha",
  leaderName: "Nguyễn Văn A",
  email: "a@example.com",
  phone: "0901234567",
  school: "K57 HTTT",
  idea: "Ứng dụng AI hỗ trợ sinh viên lập kế hoạch học tập cá nhân hóa.",
};

describe("Round 2 criteria", () => {
  it("totals 100 points", () => expect(ROUND2_TOTAL).toBe(100));
  it("gives product effectiveness 25 points", () =>
    expect(ROUND2_CRITERIA.find((c) => c.key === "effect")?.points).toBe(25));
  it("gives presentation skills 10 points", () =>
    expect(ROUND2_CRITERIA.find((c) => c.key === "pitch")?.points).toBe(10));
});

describe("Team size 2–4", () => {
  it("rejects a solo team", () =>
    expect(registrationSchema.safeParse({ ...base, members: [] }).success).toBe(false));
  it("accepts a team of 2", () =>
    expect(registrationSchema.safeParse({ ...base, members: [{ name: "Trần B" }] }).success).toBe(true));
  it("accepts a team of 4", () =>
    expect(
      registrationSchema.safeParse({ ...base, members: [{ name: "Trần B" }, { name: "Lê C" }, { name: "Phạm D" }] }).success,
    ).toBe(true));
  it("rejects a team of 5", () =>
    expect(
      registrationSchema.safeParse({
        ...base,
        members: [{ name: "Trần B" }, { name: "Lê C" }, { name: "Phạm D" }, { name: "Võ E" }],
      }).success,
    ).toBe(false));
});
