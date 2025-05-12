import "../../globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { AdminNavbar } from "@/components/layout/navbar";
import { AdminSidebar } from "@/components/layout/sidebar";
import QueryProvider from "@/components/queryProvider";
import SessionHandler from "@/lib/SessionHandler";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TicketHub Admin",
  description: "Admin dashboard for TicketHub",
};

export default function AdminLayout({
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
              <div className="flex h-screen overflow-hidden">
                {/* Sticky Sidebar */}
                <div className="hidden md:flex md:flex-shrink-0">
                  <div className="flex flex-col w-64 h-full border-r">
                    <AdminSidebar className="flex-1 overflow-y-auto" />
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col overflow-hidden">
                  {/* Sticky Navbar */}
                  <AdminNavbar />

                  {/* Scrollable Content */}
                  <main className="flex-1 overflow-y-auto p-6">{children}</main>
                </div>
              </div>
            </QueryProvider>
          </ThemeProvider>
        </SessionHandler>
      </body>
    </html>
  );
}
