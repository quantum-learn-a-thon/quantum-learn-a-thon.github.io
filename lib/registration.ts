/**
 * Sends a team registration to the Google Apps Script web app
 * (backend/apps-script/Code.gs). See backend/SETUP.md.
 */

// Paste the Apps Script web-app URL here (ends in /exec).
export const REGISTRATION_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbwPNrCbCra1kl5hxOGOeYjwa5SJMt2DmCW9EgDm819IC7nryqNjUhu58ia6PaomwEm6Vg/exec";

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_IMAGE_SIDE = 1600;

export type ReceiptPayload = { mimeType: string; data: string };

export type RegistrationPayload = {
  teamName: string;
  college: string;
  github: string;
  website: string; // honeypot, must stay empty
  members: { name: string; phone: string; email: string; receipt: ReceiptPayload }[];
};

export type RegistrationResult =
  | { ok: true; loginId: string; emailStatus?: string }
  | { ok: false; error: string };

const toBase64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

/** Images are downscaled to JPEG (keeps uploads small and fits in a Sheet cell); PDFs are sent as-is. */
export async function prepareReceipt(file: File): Promise<ReceiptPayload> {
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  if (isPdf) {
    if (file.size > MAX_FILE_BYTES) throw new Error(`${file.name} is larger than 5 MB.`);
    return { mimeType: "application/pdf", data: await toBase64(file) };
  }

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error(`${file.name} could not be read as an image.`);
  });
  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not process the receipt image.");
  ctx.fillStyle = "#fff"; // transparent PNGs → white, not black
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.82));
  if (!blob) throw new Error(`${file.name} could not be processed.`);
  return { mimeType: "image/jpeg", data: await toBase64(blob) };
}

export async function submitRegistration(payload: RegistrationPayload): Promise<RegistrationResult> {
  if (!REGISTRATION_ENDPOINT) {
    return { ok: false, error: "Registration is not open yet. Please try again later." };
  }
  // No Content-Type header → sent as text/plain, which avoids a CORS preflight
  // (Apps Script web apps can't answer OPTIONS requests).
  const response = await fetch(REGISTRATION_ENDPOINT, {
    method: "POST",
    body: JSON.stringify(payload),
    redirect: "follow",
  });
  if (!response.ok) throw new Error(`Server responded ${response.status}`);
  return (await response.json()) as RegistrationResult;
}
