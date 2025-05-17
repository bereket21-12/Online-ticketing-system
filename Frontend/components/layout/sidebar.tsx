"use client";
import Link from "next/link";
import { LayoutDashboard, Users, Key, Calendar, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

export function AdminSidebar({
  className,
  collapsed,
}: {
  className?: string;
  collapsed?: boolean;
}) {
  return (
    <div
      className={cn("pb-12 transition-all duration-300", className, {
        "w-20": collapsed,
        "w-64": !collapsed,
      })}
    >
      <div className="space-y-4 py-4">
        <div className="px-4 py-2">
          <h2 className="mb-2 px-2 text-lg font-semibold tracking-tight">
            Admin Dashboard
          </h2>
          <div className="space-y-1">
            <NavLink
              href="/admin"
              icon={<LayoutDashboard className="h-4 w-4" />}
            >
              Overview
            </NavLink>
            <NavLink href="/admin/users" icon={<Users className="h-4 w-4" />}>
              Users
            </NavLink>
            <NavLink href="/admin/roles" icon={<Key className="h-4 w-4" />}>
              Roles
            </NavLink>
            <NavLink
              href="/admin/permissions"
              icon={<Key className="h-4 w-4" />}
            >
              Permissions
            </NavLink>
            <NavLink
              href="/admin/events"
              icon={<Calendar className="h-4 w-4" />}
            >
              Events
            </NavLink>
            <NavLink href="/admin/venues" icon={<MapPin className="h-4 w-4" />}>
              Venues
            </NavLink>
            <NavLink
              href="/admin/categories"
              icon={<MapPin className="h-4 w-4" />}
            >
              Ticket Categories
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

function NavLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "group flex w-full items-center rounded-md px-3 py-2 text-sm font-medium",
        isActive
          ? "bg-primary/10 text-primary"
          : "hover:bg-accent hover:text-accent-foreground",
        "transition-colors"
      )}
    >
      <span className="mr-2 h-4 w-4">{icon}</span>
      {children}
    </Link>
  );
}
