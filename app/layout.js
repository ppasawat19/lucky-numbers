// import CSS ที่มี Tailwind 
import './globals.css';

//ตั้งค่า metadata สำหรับ seo
export const metadata = {
   title: 'เลขเด็ด - สุุ่มเลขนำโชค',
   description: 'สุ่มเลขเด็ด 6 หลัก, 3 ตัวหน้า , 3 ตัวหลัง  และ 2 ตัว'
}

// layout หลักที่  warp ทุกหน้า
 export default function RootLayout({ children }) {
  return (
    <html lang="th">
    <body>{children}</body>
    </html>
  )
 }