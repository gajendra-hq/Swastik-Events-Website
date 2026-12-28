// Shared export utilities: E-Pass PNG renderer and .ICS Calendar invite generator

export function downloadEventPassPNG({
  title,
  date,
  venue,
  attendeeName,
  qty = 1,
  passId,
  total = 0,
  email = "",
}) {
  const canvas = document.createElement("canvas");
  canvas.width = 920;
  canvas.height = 480;
  const ctx = canvas.getContext("2d");

  // Executive Midnight Slate card background
  const grad = ctx.createLinearGradient(0, 0, 920, 480);
  grad.addColorStop(0, "#090d16");
  grad.addColorStop(1, "#111827");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 920, 480);

  // Subtle Royal Indigo & Sky Blue border
  const border = ctx.createLinearGradient(0, 0, 920, 480);
  border.addColorStop(0, "#6366f1");
  border.addColorStop(1, "#0ea5e9");
  ctx.strokeStyle = border;
  ctx.lineWidth = 8;
  ctx.strokeRect(16, 16, 888, 448);

  // Header
  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 20px monospace";
  ctx.fillText("SWASTIK EVENTS // OFFICIAL E-PASS", 48, 66);

  // Event Title
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText(String(title || "Swastik Summit Pass").slice(0, 36), 48, 134);

  // Date & Venue
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "20px sans-serif";
  ctx.fillText(
    `${date || "Upcoming"}  •  ${venue || "Main Campus Hub"}`,
    48,
    178,
  );

  // Attendee
  ctx.fillStyle = "#818cf8";
  ctx.font = "bold 26px sans-serif";
  ctx.fillText(
    `ATTENDEE: ${String(attendeeName || "GUEST").toUpperCase()} (${qty}x)`,
    48,
    260,
  );

  // Pass Metadata
  ctx.fillStyle = "#94a3b8";
  ctx.font = "19px monospace";
  ctx.fillText(
    `PASS ID: ${passId}   |   PAID: ${total === 0 ? "FREE" : `₹${total}`}`,
    48,
    325,
  );
  if (email) {
    ctx.fillText(`EMAIL: ${email}`, 48, 362);
  }
  ctx.fillStyle = "#64748b";
  ctx.font = "16px monospace";
  ctx.fillText("VERIFIED DIGITAL ENTRY PASS • PRESENT AT VENUE GATE", 48, 422);

  // Deterministic Mini QR Verification Matrix on Right
  const qrX = 720;
  const qrY = 230;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(qrX - 10, qrY - 10, 148, 148);
  ctx.fillStyle = "#090d16";
  const seed = `${passId}${attendeeName}`;
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const ch = seed.charCodeAt((r * 9 + c) % seed.length) || 7;
      if (
        (ch + r * 3 + c * 5) % 2 === 0 ||
        (r < 2 && c < 2) ||
        (r > 6 && c < 2) ||
        (r < 2 && c > 6)
      ) {
        ctx.fillRect(qrX + c * 14, qrY + r * 14, 12, 12);
      }
    }
  }

  const link = document.createElement("a");
  link.download = `${passId}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function downloadCalendarICS({ title, venue, description }) {
  const start = new Date(Date.now() + 7 * 86400000);
  const end = new Date(start.getTime() + 3 * 3600000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Swastik Events//Event Platform//EN",
    "BEGIN:VEVENT",
    `UID:swk-${Date.now()}@swastikevents.in`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${title || "Swastik Event"}`,
    `LOCATION:${venue || "Swastik Events Venue"}`,
    `DESCRIPTION:${(description || "").replace(/\n/g, " ")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${(title || "swastik-event").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

export const PROMO_CODES = {
  STUDENT50: { label: "50% Student Discount", pct: 0.5 },
  SWASTIK20: { label: "20% Early Bird Off", pct: 0.2 },
};
