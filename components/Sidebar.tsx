"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const path = usePathname();

  const links = [
    { name: "Dashboard", href: "/" },
    { name: "Users", href: "/users" },
    { name: "Analytics", href: "/analytics" },
    { name: "Settings", href: "/settings" },
  ];

  return (
    <div className="h-screen w-64 bg-white dark:bg-gray-900 border-r dark:border-gray-700 p-5">
      <h1 className="text-xl font-bold mb-6 text-indigo-600">My Dashboard</h1>

      <div className="space-y-2">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            <div
              className={`p-3 rounded-lg cursor-pointer transition ${
                path === link.href
                  ? "bg-indigo-500 text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {link.name}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}