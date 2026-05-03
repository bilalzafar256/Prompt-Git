import type { User } from "@supabase/supabase-js";
import { Bell, LogOut } from "lucide-react";
import { signOut } from "@/components/auth/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  user: User;
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const userEmail = user.email ?? "";
  const initials = userEmail.split("@")[0].slice(0, 2).toUpperCase();
  const avatarUrl = user.user_metadata?.avatar_url as string | undefined;

  return (
    <header className="flex items-center justify-between h-16 px-6 border-b border-[var(--color-border)] bg-[var(--color-card)] shrink-0">
      <div />
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Bell className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-3">
          <Avatar>
            {avatarUrl && <AvatarImage src={avatarUrl} alt={userEmail} />}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-medium leading-none">{userEmail}</span>
          </div>
        </div>
        <form action={signOut}>
          <Button type="submit" variant="ghost" size="icon" className="h-9 w-9">
            <LogOut className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </header>
  );
}
