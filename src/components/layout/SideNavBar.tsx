"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";

export function SideNavBar() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const data = await apiClient("/api/auth/me");
        setUser(data);
      } catch (err) {
        console.error("Failed to load user:", err);
      }
    }
    loadUser();
  }, []);

  const handleLogout = () => {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    toast.success("Logged out successfully");
    router.push("/sign-in");
    router.refresh();
  };

  return (
    <nav className="bg-[#0f1729] text-on-primary font-headline text-sm font-medium tracking-wide h-screen w-64 fixed left-0 top-0 z-40 shadow-[4px_0_24px_rgba(0,0,0,0.15)] flex flex-col p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3 px-2">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex-shrink-0 flex items-center justify-center">
          <span className="material-symbols-outlined text-white text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-black text-white tracking-tight leading-none">
            VentureForge <span className="text-emerald-400 font-medium text-xs">AI</span>
          </span>
          <span className="text-xs text-slate-500 mt-1">
            Business Operating System
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 flex flex-col gap-2 mt-8">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 text-white rounded-lg font-bold transition-transform duration-200"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
          Dashboard
        </Link>
        <Link
          href="/compare"
          className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
        >
          <span className="material-symbols-outlined">compare_arrows</span>
          Compare Ideas
        </Link>
        <Link
          href="/billing"
          className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
        >
          <span className="material-symbols-outlined">payments</span>
          Billing
        </Link>
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
        >
          <span className="material-symbols-outlined">settings</span>
          Settings
        </Link>
      </div>

      {/* Main CTA */}
      <div className="px-2 w-full">
        <Link
          href="/validate/new"
          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:from-emerald-500 hover:to-teal-500 transition-all shadow-lg shadow-emerald-500/20"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          New Business DNA
        </Link>
      </div>

      {/* Footer / User Profile */}
      <div className="mt-auto flex flex-col gap-1 border-t border-slate-800 pt-4">
        {user ? (
          <div className="flex items-center gap-3 px-4 py-2 text-slate-300 mb-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center font-bold text-white uppercase shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold text-white truncate">{user.name}</span>
              <span className="text-xs text-slate-400 truncate">{user.email}</span>
            </div>
          </div>
        ) : (
          <div className="px-4 py-2 text-slate-400 text-xs animate-pulse">Loading profile...</div>
        )}
        
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 rounded-lg transition-all duration-300 text-left w-full"
        >
          <span className="material-symbols-outlined text-sm">
            logout
          </span>
          Log out
        </button>
      </div>
    </nav>
  );
}
