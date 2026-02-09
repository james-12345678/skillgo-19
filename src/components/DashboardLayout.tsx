import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import { Toaster } from "@/components/ui/toaster";
import { apiFetch } from "@/lib/api";
import AnansiLogo from "@/components/AnansiLogo";
import FollowUpHubConnector from '@/components/FollowUpHubConnector';
import UserReflectionHubConnector from '@/components/UserReflectionHubConnector';
import { LogOut, UserCircle, FolderKanban } from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/train-your-twin-app" },
    { name: "Education", path: "/train-your-twin-app/education" },
    { name: "Experience", path: "/train-your-twin-app/experience" },
    { name: "Projects", path: "/train-your-twin-app/projects" },
    { name: "Portfolio", path: "/train-your-twin-app/portfolio" },
  ];

  return (
    <div className="min-h-screen bg-white font-poppins text-slate-900">
      <FollowUpHubConnector />
      <UserReflectionHubConnector />
      
      {/* Minimal Header */}
      <header className="border-b border-slate-100 sticky top-0 z-50 bg-white/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 h-32 lg:h-48 flex items-center justify-between">
          <AnansiLogo size="xl" />

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "text-logo-teal"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-slate-600 hover:bg-slate-200 transition-colors">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 mt-2">
                <div className="px-3 py-2 text-xs text-slate-500 border-b border-slate-50 mb-1">
                  {user?.email}
                </div>
                <DropdownMenuItem asChild>
                  <Link to="/train-your-twin-app" className="cursor-pointer py-2">
                    <UserCircle className="mr-2 h-4 w-4" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/train-your-twin-app/projects" className="cursor-pointer py-2">
                    <FolderKanban className="mr-2 h-4 w-4" />
                    My Projects
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => { logout(); navigate("/"); }}
                  className="text-red-600 cursor-pointer py-2"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-12">
        {children}
      </main>

      <Toaster />
    </div>
  );
};

export default DashboardLayout;
