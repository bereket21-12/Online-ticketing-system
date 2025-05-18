import "../globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SessionHandler from "@/lib/SessionHandler";
import QueryProvider from "@/components/queryProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TicketHub - Your Ticket Destination",
  description: "Find and book tickets for events, concerts, sports, and more",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <SessionHandler>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <QueryProvider>
              <div className="flex flex-col min-h-screen  ">
                <Header />
                <main className="flex-1 ">{children}</main>
                <Footer />
              </div>
            </QueryProvider>
          </ThemeProvider>
        </SessionHandler>
      </body>
    </html>
  );
}
