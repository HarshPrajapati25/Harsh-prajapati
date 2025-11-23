import type { Metadata, Viewport } from "next";
import "./globals.css";
import { GeistSans, GeistMono } from 'geist/font';
import Navbar from "@/frontend/components/navbar";
import Footer from "@/frontend/components/footer";

export const metadata: Metadata = {
  title: "Harsh Prajapati - Portfolio",
  description: "Personal portfolio of Harsh Prajapati, showcasing projects and skills.",
  metadataBase: new URL('https://yourdomain.com'),
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

// Create font variables
const fontVariables = `${GeistSans.variable} ${GeistMono.variable}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="en" 
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{
          __html: `
            :root {
              --font-sans: "${GeistSans.style.fontFamily.replace(/"/g, '\'')}";
              --font-mono: "${GeistMono.style.fontFamily.replace(/"/g, '\'')}";
            }
          `
        }} />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
