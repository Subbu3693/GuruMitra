import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { UserProvider } from "@/context/UserContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GuruMitra | Trusted College Mentors",
  description: "GuruMitra connects verified college students with parents looking for quality offline home tutoring.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className={`${inter.className} min-h-full flex flex-col bg-white text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900`}>
        <UserProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
        </UserProvider>
      </body>
    </html>
  );
}

