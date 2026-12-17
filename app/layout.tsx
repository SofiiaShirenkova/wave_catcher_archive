import "./globals.css";
import BottomMenu from "@/components/BottomMenu";
import Footer from "@/components/Footer";
import { ibmPlexMono } from "./fonts";
import { Suspense } from "react";
import Cursor from "@/components/Cursor";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={ibmPlexMono.variable}>
      <body className="min-h-screen flex flex-col px-16 text-[0.8rem]">
        <Cursor />
        <Suspense fallback={<div className="h-12" />}>
          <BottomMenu />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
