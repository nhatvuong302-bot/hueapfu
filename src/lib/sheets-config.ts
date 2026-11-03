/** Registration spreadsheet — change these two values to point the form at another sheet. */
export const REGISTRATION_SHEET_ID = "1gT8mRunm1lhNd8esFCO9wRT-V3EImCt9KfLIPmEdU24";
export const REGISTRATION_SHEET_TAB = "Sheet1";
export const REGISTRATION_SHEET_URL = `https://docs.google.com/spreadsheets/d/${REGISTRATION_SHEET_ID}/edit`;

/** Column order must match the header row in the sheet. */
export const REGISTRATION_COLUMNS = [
  "Thời gian đăng ký",
  "Tên đội thi",
  "Họ và tên đội trưởng",
  "Email đội trưởng",
  "Số điện thoại",
  "Trường & Lớp",
  "Số lượng thành viên",
  "Danh sách thành viên",
  "Tóm tắt ý tưởng dự án",
] as const;
