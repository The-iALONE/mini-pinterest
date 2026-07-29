"use client"
import { SessionProvider } from "next-auth/react";
import Header from "@/app/_components/Header";
import "./globals.css";
import Footer from "./_components/Footer";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased" //rtl-enabled
    >
      <body className="min-h-full flex flex-col bg-navy-500" dir="rtl">
        <div className="w-screen h-screen bg-navy-500 flex flex-col gap-3.5">
            <SessionProvider>
              <Header />
              <div className="flex flex-col flex-1 items-center font-sans"> {/* dark:bg-black */}
                {children}
              </div>
            </SessionProvider>
          <Footer />
        </div>
      </body>
    </html>
  );
}
