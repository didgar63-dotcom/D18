
import './globals.css'
export const metadata = {
  title: 'آکادمی دیدگر',
  description: 'یادگیری با کیفیت'
}
export default function RootLayout({children}){
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
