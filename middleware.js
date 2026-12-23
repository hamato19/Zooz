// يقفل صفحة لوحة التحكم: لا تُرسل الصفحة أصلاً إلا بعد كلمة المرور.
// كلمة المرور تُضبط في Vercel: Settings ← Environment Variables ← ADMIN_PAGE_PASSWORD
export const config = { matcher: ['/admin', '/admin/', '/admin.html'] };

export default function middleware(request) {
  const password = process.env.ADMIN_PAGE_PASSWORD;
  const [scheme, encoded] = (request.headers.get('authorization') || '').split(' ');
  if (password && scheme === 'Basic' && encoded) {
    try {
      const decoded = atob(encoded);
      if (decoded.slice(decoded.indexOf(':') + 1) === password) return; // تمرير الصفحة
    } catch {}
  }
  return new Response('غير مصرح', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="admin", charset="UTF-8"',
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
