"use client";

import { useAuth } from "./AuthProvider";
import { Car, LogOut, Shield, User } from "lucide-react";

interface NavbarProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export default function Navbar({ onLoginClick, onRegisterClick }: NavbarProps) {
  const { user, logout, isAdmin } = useAuth();

  return (
    <nav className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg">
              <Car className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">KATA</h1>
              <p className="text-[10px] text-amber-400 tracking-widest uppercase -mt-0.5">Premium Dealership</p>
            </div>
          </div>

          {/* User Area */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <div className="hidden sm:flex items-center gap-2 bg-slate-700/50 rounded-full px-4 py-1.5">
                  {isAdmin ? (
                    <Shield className="w-4 h-4 text-amber-400" />
                  ) : (
                    <User className="w-4 h-4 text-slate-400" />
                  )}
                  <span className="text-sm font-medium">{user.name}</span>
                  {isAdmin && (
                    <span className="text-[10px] bg-amber-500 text-slate-900 px-1.5 py-0.5 rounded font-bold uppercase">
                      Admin
                    </span>
                  )}
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors bg-slate-700/30 hover:bg-slate-700/60 rounded-lg px-3 py-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onLoginClick}
                  className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-4 py-2"
                >
                  Sign In
                </button>
                <button
                  onClick={onRegisterClick}
                  className="text-sm font-medium bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-900 px-5 py-2 rounded-lg transition-all shadow-lg shadow-amber-500/20"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
