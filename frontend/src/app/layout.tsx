import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CardioVision 3D",
  description: "Educational 3D visualization of the human heart",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
