export default async function handler(req, res) {
  const SUPABASE_URL = 'https://rdjvzxjmhmunjdjvcpzu.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_8-lfo6s7hsgE-Qmy9ADs7g_Y2_5jpZO';

  let trackTitle = 'رادیو مجازی امّا واقعی | پخش زنده و ۲۴ ساعته';
  let trackChannel = 'استریم ۲۴ ساعته کلاب‌هاوس';
  let dedication = '';

  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/radio_live_state?id=eq.1&select=title,channel,dedication,video_id`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      }
    );

    if (response.ok) {
      const rows = await response.json();
      const row = Array.isArray(rows) ? rows[0] : null;
      if (row && row.title && String(row.title).trim()) {
        trackTitle = String(row.title).trim();
      }
      if (row && row.channel && String(row.channel).trim()) {
        trackChannel = String(row.channel).trim();
      }
      if (row && row.dedication && String(row.dedication).trim()) {
        dedication = String(row.dedication).trim();
      }
    }
  } catch (_) {}

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const safeTitle = escapeHtml(
    dedication ? `${trackTitle} • تقدیم به: ${dedication}` : trackTitle
  );
  const safeDesc = escapeHtml(`${trackChannel} • رادیو مجازی امّا واقعی`);

  const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDesc}" />
  <meta property="og:title" content="${safeTitle}" />
  <meta property="og:description" content="${safeDesc}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://mav-music.vercel.app/live" />
  <meta http-equiv="refresh" content="0;url=https://mav-music.vercel.app/" />
</head>
<body>
  <p>در حال انتقال به رادیو مجازی امّا واقعی...</p>
  <script>window.location.replace("https://mav-music.vercel.app/");</script>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  return res.status(200).send(html);
}
