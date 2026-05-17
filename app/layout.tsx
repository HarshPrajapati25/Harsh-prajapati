import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/frontend/components/navbar";
import Footer from "@/frontend/components/footer";

export const metadata: Metadata = {
  title: "Harsh Prajapati | Backend Engineer",
  description:
    "Portfolio of Harsh Prajapati, a backend engineer building production systems across FinTech, AI, and Healthcare.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
