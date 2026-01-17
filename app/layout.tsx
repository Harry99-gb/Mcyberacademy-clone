import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google"; // Using Inter as it's closer to the modern look
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans", // Keeping variable name for compatibility with globals.css
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "M Cyber Academy | Best Ethical Hacking & Cybersecurity Course",
  description: "Leading Top Cybersecurity & Ethical Hacking Courses in Rohtak. Join M Cyber Academy for job-oriented training.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${robotoMono.variable} antialiased`}
      >
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
