import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/componets/Sidebar"
import Headder from "@/componets/Headder"
import Footer from "@/componets/Footer"


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex bg-color-100 h-screen">
        <Sidebar></Sidebar>

        <div className="flex flex-1 flex-col h-screen overflow-hidden">
          <Headder></Headder>
          <main className="flex-1 overflow-y-auto p-6">
            {children}
          </main>
          <Footer></Footer>
        </div>
        
      </body>
    </html>
  );
}
