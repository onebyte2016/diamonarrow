import '@fontsource-variable/alexandria'
import './globals.css'

export const metadata = { title: 'Page not found | Diamond Arrow' }

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="wrap notfound">
          <h1>This page does not exist</h1>
          <p className="lead">The address may have changed. Start again from the <a href="/">home page</a>.</p>
          <p className="lead" lang="ar" dir="rtl">هذه الصفحة غير موجودة. ابدأ من <a href="/ar/">الصفحة الرئيسية</a>.</p>
        </main>
      </body>
    </html>
  )
}
