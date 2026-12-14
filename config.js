/**
 * MCPE Host System - Shared Configuration (Web GitHub Pages)
 * Design by sbbmod (https://www.youtube.com/@SakuraSenpai08)
 *
 * HƯỚNG DẪN CẤU HÌNH:
 * 1. Thay thế FIREBASE_CONFIG bằng thông số từ Firebase Console -> Project Settings.
 * 2. Đảm bảo HMAC_SECRET trùng khớp với secret trong Android App (gradle.properties / BuildConfig).
 */

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBkJn2rGa0g-opHtu8gGIKwPMBzx3fRYd0",
  authDomain: "mcpe-host-sbbmod.firebaseapp.com",
  databaseURL: "https://mcpe-host-sbbmod-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "mcpe-host-sbbmod",
  storageBucket: "mcpe-host-sbbmod.firebasestorage.app",
  messagingSenderId: "865428821156",
  appId: "1:865428821156:web:24e2f06c63c6b69061c231",
  measurementId: "G-WR1S58XXPW"
};

// Secret dùng để xác thực chữ ký HMAC-SHA256 giữa Android App và Web Get Key
// PHẢI TRÙNG KHỚP với HMAC_SECRET trong android-app/app/build.gradle.kts
export const HMAC_SECRET = "SBBMOD_MCPE_HOST_HMAC_2026_SECRET_KEY_V1";

// Tiền tố mặc định nếu Admin chưa cấu hình trên Firebase
export const DEFAULT_KEY_PREFIX = "SSB-";

// Token Link4m mặc định (Admin có thể cập nhật động tại admin.html -> app_config/link4m_token)
export const DEFAULT_LINK4M_TOKEN = "651ea4a1fab7ff0f0934044d";

// Múi giờ Việt Nam (GMT+7) tính bằng milliseconds
export const GMT7_OFFSET_MS = 7 * 60 * 60 * 1000;

/**
 * Tính mốc 00:00 (12h đêm) tiếp theo theo giờ GMT+7 dựa trên timestamp chuẩn Internet.
 * Key tự động reset vào 00:00 GMT+7 hằng ngày hoặc tối đa 24h kể từ lúc tạo.
 */
export function getNextMidnightGmt7(nowMs) {
  const gmt7Now = nowMs + GMT7_OFFSET_MS;
  const msPerDay = 24 * 60 * 60 * 1000;
  const nextMidnightGmt7 = Math.floor(gmt7Now / msPerDay + 1) * msPerDay;
  const nextMidnightUtc = nextMidnightGmt7 - GMT7_OFFSET_MS;
  const max24h = nowMs + msPerDay;
  return Math.min(nextMidnightUtc, max24h);
}

/**
 * Tạo chuỗi ngày YYYY-MM-DD theo GMT+7 để định danh chu kỳ ngày hiện tại.
 */
export function getGmt7DateId(nowMs) {
  const d = new Date(nowMs + GMT7_OFFSET_MS);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Tính chữ ký HMAC-SHA256 dạng hex chữ thường bằng Web Crypto API.
 */
export async function computeHmacSha256Hex(message, secret = HMAC_SECRET) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuffer = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Sinh chuỗi ngẫu nhiên an toàn (tránh ký tự dễ nhầm lẫn như 0/O, 1/I/L).
 */
export function generateRandomKeySuffix(length = 8) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const arr = new Uint8Array(length);
  crypto.getRandomValues(arr);
  let out = "";
  for (let i = 0; i < length; i++) {
    out += chars[arr[i] % chars.length];
  }
  return out;
}

/**
 * Định dạng thời gian còn lại dạng HH:MM:SS hoặc Xd HH:MM:SS.
 */
export function formatCountdown(remainingMs) {
  if (remainingMs <= 0) return "00:00:00";
  const totalSec = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hrs = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return days > 0
    ? `${days}d ${pad(hrs)}:${pad(mins)}:${pad(secs)}`
    : `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}
