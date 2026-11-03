import { z } from "zod";

/** Placeholder used for any detail the organizers have not announced yet. */
export const TBA = "[Sẽ được BTC công bố sớm]";

export const TEAM_MIN = 2;
export const TEAM_MAX = 4;
export const PITCH_MINUTES = 7;
export const QA_MINUTES = 5;

export const ROUND2_CRITERIA = [
  { key: "effect", label: "Hiệu quả của sản phẩm", points: 25 },
  { key: "urgency", label: "Tính cấp thiết của vấn đề", points: 20 },
  { key: "feasibility", label: "Tính khả thi và khả năng tiếp cận người dùng", points: 15 },
  { key: "creativity", label: "Tính sáng tạo", points: 15 },
  { key: "ai", label: "Kỹ năng ứng dụng AI", points: 15 },
  { key: "pitch", label: "Kỹ năng thuyết trình", points: 10 },
] as const;

export const ROUND2_TOTAL = ROUND2_CRITERIA.reduce((s, c) => s + c.points, 0);

const phone = /^(\+?84|0)\d{9,10}$/;

/** Leader counts as one member, so extra members must be TEAM_MIN-1 .. TEAM_MAX-1. */
export const registrationSchema = z.object({
  teamName: z.string().trim().min(2, "Tên đội tối thiểu 2 ký tự").max(80, "Tên đội tối đa 80 ký tự"),
  leaderName: z.string().trim().min(2, "Vui lòng nhập họ tên đội trưởng").max(100, "Tối đa 100 ký tự"),
  email: z.string().trim().email("Email không hợp lệ").max(255, "Tối đa 255 ký tự"),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s.-]/g, ""))
    .refine((v) => phone.test(v), "Số điện thoại không hợp lệ"),
  school: z.string().trim().min(2, "Vui lòng nhập trường / lớp").max(150, "Tối đa 150 ký tự"),
  members: z
    .array(z.object({ name: z.string().trim().min(2, "Nhập họ tên thành viên").max(100, "Tối đa 100 ký tự") }))
    .min(TEAM_MIN - 1, `Đội cần tối thiểu ${TEAM_MIN} thành viên (gồm đội trưởng)`)
    .max(TEAM_MAX - 1, `Đội tối đa ${TEAM_MAX} thành viên (gồm đội trưởng)`),
  idea: z.string().trim().min(30, "Tóm tắt ý tưởng tối thiểu 30 ký tự").max(1500, "Tối đa 1500 ký tự"),
});

export type RegistrationInput = z.input<typeof registrationSchema>;
