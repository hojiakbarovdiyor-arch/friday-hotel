import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";

export const metadata: Metadata = {
  title: "Booking Requests | Friday Old City Hotel",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#073D37",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <html lang="uz"><body>{children}</body></html>;
}
