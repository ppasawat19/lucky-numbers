'use client'; // บอก Next.js ว่านี้คือ client Component (ใช้ useState ได้)

// import React hooks และไอคอนจาก lucide-react
import React, { useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';

export default function LuckyNumberGenerator() {
  // State สำหรับเก็บตัวเลขทั้งหมด
  const [ numbers,setNumbers ] = useState ({
    sixDigit:'------', // เลข 6 หลัก
    threeTop:'---', // เลข 3 ตัวหน้า
    threeBottom:'---', // เลข 3 ตัวหลัง
    twoDigit:'--' // 2 ตัว
  });

  //  State สำหรับเช็คว่ากำลังแอนิเมชันอยู่หรือเปล่า
  const [isAnimating, setIsAnimating] = useState(false);

  // ฟังก์ชันสุ่มตัวเลข
  const generateRandomNumber = (digits) => {
    // สุ่มเลข 0 ถึง 10z^digits - 1
    // เช่น digits=3 จะได้ 0-999
    return Math.floor(Math.random()* Math.pow(10, digits))
    .toString() // แปลงเป็น String
    .padStart(digits, '0'); // เติม 0 ข้างหน้าถ้าหลักไม่พอ เช่น 5-> 005
  };

  // ฟังก์ชันแอนิเมชันการสุ่มเลข
  const animateNumbers = () => {
    setIsAnimating(true); //  เริ่มแอนิเมชัน
    let count = 0; // นับจำนวนรอบ

  // ทำซ้ำ ทุก 80 ms
  const interval = setInterval(() =>{

  setNumbers({
    sixDigit : generateRandomNumber(6),
    threeTop : generateRandomNumber(3),
    threeBottom : generateRandomNumber(3),
    twoDigit : generateRandomNumber(2)
  });

  count++;

  // หยุดหลังจาก 15 รอบ (ใช้เวลา 1.2 วินาที)
  if (count > 15) {
    clearInterval(interval);
    setIsAnimating(false); // หยุดแอนิเมชัน
  }
  },88);
};

return (
  // Container หลัก - พื้นหลังไล่สีส้ม
  <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-yellow-50 p-4 sm:p-8">
    <div className="max-w-4xl mx-auto">

      {/* ======= Header =======*/}
      <div className="text-center mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 mb-4">
          <Sparkles className="w-8 h-8 text-orange-500"/>
          <h1 className="text-4xl sm:text-5xl font-bold text-orange-600">
            เลขเด็ด
          </h1>
          <Sparkles className="w-8 h-8 text-orange-500"/>
        </div>
        <p className="text-orange-700 text-lg">สุ่มเลขนำโชคของคุณ</p>
      </div>

      {/*======== กล่องแสดงตัวเลข ========*/}
      <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 mb-6 border-orange-300">

        {/* เลข 6 หลัก */}
        <div className="mb-8">
          <h2 className="text-orange-600 font-semibold text-lg mb-3 text-center">เลข 6 หลัก</h2>
          {/* เลข 6 หลัก */}
          <div className="flex justify-center gap-2 sm:gap-3">
            {/* แยกตัวเลขแต่ละหลัก*/}
            {numbers.sixDigit.split('').map((digit, idx) => (
              <div
              key={idx}
              className="bg-gradient-to-br from-orange-500 to-orange-600 text-white text-3xl sm:text-5xl font-bold w-12 h-16 sm:w-16 sm:h-20 flex items-center justify-center rounded-xl shadow-lg transform transition-transform hover:scale-110"
              >
                {digit}
              </div>
            ))}
        </div>
      </div>

      {/* 3 ตััวหน้า และ 3 ตัวหลัง */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">

        {/* 3 ตัวหน้า */}
        <div>
          <h2 className="text-orange-600 font-semibold text-lg mb-3 text-center"> 3 ตัวหน้า </h2>
          <div className="flex justify-center gap-2">
            {numbers.threeTop?.split('').map((digit, idx) => (
              <div
              key={idx}
              className="bg-gradient-to-r from-orange-400 to-orange-500 text-white text-2xl sm:text-4xl font-bold w-12 h-14 sm:w-14 sm:h-16 flex items-center justify-center rounded-lg shadow-md"
              >
                {digit}
              </div>
            ))}
          </div>
        </div>

        {/* 3 ตัวหลัง */}
        <div>
          <h2 className="text-orange-600 font-semibold text-lg mb-3 text-center">3 ตัวหลัง</h2>
          <div className="flex justify-center gap-2">
            {numbers.threeBottom.split('').map((digit, idx) => (
              <div
              key={idx}
              className="bg-gradient-to-br from-orange-400 to-orange-500 text-white text-2xl sm:text-4xl font-bold w-12 h-14 sm:w-14 sm:h-16 flex items-center justify-center rounded-lg shadow-md">
                {digit}
              </div>
            ))}
          </div>
        </div>
        </div>

        {/* เลข 2 ตัว */}
        <div>
          <h2 className="text-orange-600 font-semibold text-lg mb-3 text-center">เลข 2 ตัวท้าย</h2>
          <div className="flex justify-center gap-3">
            {numbers.twoDigit.split('').map((digit, idx) => (
              <div
              key={idx}
              className="bg-gradient-to-br from-orange-400 to-orange-500 text-white text-2xl sm:text-4xl font-bold w-12 h-14 sm:w-14 sm:h-16 flex items-center justify-center rounded-xl shadow-lg">
                {digit}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/*======= ปุ่มสุ่มเลข =========*/}
      <div className="text-center">
        <button
        onClick={animateNumbers}
        disabled={isAnimating}
        className="bg-gradient-to-br from-orange-500 to-orange-600 hover:from-orange-700 text-white font-bold text-xl px-12 py-4 rounded-full shadow-2xl transform transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-3">

          <RefreshCw className={`w-6 h-6 ${isAnimating ? 'animate-spin' : ''}`}/>
          {isAnimating ? ' กำลังสุ่ม... ' : 'สุ่มเลขเด็ด'}
        </button>
      </div>

      {/* ====== Footer ======*/}
      <div className="text-center mt-8 text-orange-600 text-sm">
        <p>ขอให้คุณโชคดีนะครับ</p>
      </div>
    </div>
  </div>
);
}