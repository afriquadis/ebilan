'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { logout } from '@/lib/auth';
import { motion } from 'framer-motion';

interface NavigationProps {
  onMenuClick: () => void;
}

export default function Navigation({ onMenuClick }: NavigationProps) {
  const { user, logout: logoutStore } = useAuthStore();
  const router = useRouter();
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      logoutStore();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className="bg-white shadow-md border-b-4 border-primary-500">
      <div className="px-4 md:px-8 py-4 flex items-center justify-between">
        {/* Left Side */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden text-2xl hover:bg-gray-100 rounded p-2 transition"
          >
            ☰
          </button>
          <h1 className="text-2xl font-bold text-accent-500 hidden sm:inline">E-BILAN</h1>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative text-gray-600 hover:text-primary-500 transition">
            <span className="text-2xl">🔔</span>
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-orange-600 rounded-full flex items-center justify-center text-white font-semibold">
                {user?.firstName?.charAt(0)}
              </div>
              <div className="hidden md:block text-left">
                <p className="font-medium text-gray-800">{user?.firstName}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
              <span className="text-gray-600">▼</span>
            </button>

            {/* Dropdown */}
            {showUserMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-50"
              >
                <Link
                  href="/dashboard/profile"
                  className="block px-4 py-2 text-gray-800 hover:bg-gray-100 rounded-t-lg transition"
                >
                  👤 Profil
                </Link>
                <Link
                  href="/dashboard/settings"
                  className="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition"
                >
                  ⚙️ Paramètres
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-b-lg transition"
                >
                  🚪 Déconnexion
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
