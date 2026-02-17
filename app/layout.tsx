import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import Navbar from "@/Components/Navbar/Navbar";
import Footer from "@/Components/Footer/Footer";
import { LanguageProvider } from "@/context/LanguageContext"; // 1. ضفنا هذا الاستيراد
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic"] });

export const metadata: Metadata = {
  title: "غرفة المدينة المنورة MCCI",
  description: "بوابة الخدمات الإلكترونية",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // ملاحظة: الـ LanguageContext حيتكفل بتغيير dir و lang برمجياً
    <html lang="ar" dir="rtl"> 
      <body className={cairo.className}>
        
        {/* 2. تغليف كل محتوى الموقع بـ LanguageProvider */}
        <LanguageProvider>
          
          <Navbar />

          {children}

          <Footer />
          
        </LanguageProvider>
        
      </body>
    </html>
  );
}