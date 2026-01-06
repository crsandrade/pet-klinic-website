import '../styles/index.css';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pet Klinic",
  description: "Pet Klinic Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
