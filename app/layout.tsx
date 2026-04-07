import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 dark:bg-gray-950 text-gray-900 dark:text-white">
        <ThemeProvider>
          <div className="flex">
            <Sidebar />
            <main className="p-6 w-full">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}