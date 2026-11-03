import { createServerFn } from "@tanstack/react-start";
import { registrationSchema } from "./competition";
import { toSheetRow } from "./registration-row";
import { REGISTRATION_SHEET_ID, REGISTRATION_SHEET_TAB } from "./sheets-config";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_sheets/v4";

export type SubmitResult = { ok: true; teamName: string; savedAt: string } | { ok: false; error: string };

/**
 * Appends a registration to the organizers' Google Sheet.
 * Default path: the linked Google Sheets connection.
 * Optional: set GOOGLE_APPS_SCRIPT_WEBHOOK_URL to send rows to an Apps Script web app instead.
 */
export const submitRegistration = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => registrationSchema.parse(input))
  .handler(async ({ data }): Promise<SubmitResult> => {
    const row = toSheetRow(data);
    try {
      const webhook = process.env["GOOGLE_APPS_SCRIPT_WEBHOOK_URL"];
      if (webhook) {
        const res = await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ row }),
        });
        if (!res.ok) {
          console.error(`Apps Script webhook failed [${res.status}]: ${await res.text()}`);
          return { ok: false, error: "Không gửi được đăng ký. Vui lòng thử lại sau." };
        }
      } else {
        const lovableKey = process.env["LOVABLE_API_KEY"];
        const sheetsKey = process.env["GOOGLE_SHEETS_API_KEY"];
        if (!lovableKey || !sheetsKey) {
          console.error("Google Sheets connection is not configured");
          return { ok: false, error: "Hệ thống đăng ký chưa được cấu hình. Vui lòng liên hệ BTC." };
        }
        const range = `${REGISTRATION_SHEET_TAB}!A:I`;
        const res = await fetch(
          `${GATEWAY_URL}/spreadsheets/${REGISTRATION_SHEET_ID}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${lovableKey}`,
              "X-Connection-Api-Key": sheetsKey,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ values: [row] }),
          },
        );
        if (!res.ok) {
          console.error(`Google Sheets append failed [${res.status}]: ${await res.text()}`);
          return { ok: false, error: "Không lưu được đăng ký. Vui lòng thử lại sau." };
        }
      }
      return { ok: true, teamName: data.teamName, savedAt: row[0] ?? "" };
    } catch (e) {
      console.error("Registration submit error", e);
      return { ok: false, error: "Có lỗi kết nối. Vui lòng thử lại sau." };
    }
  });
