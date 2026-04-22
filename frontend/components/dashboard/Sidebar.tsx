'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const menuItems = [
  { href: '/dashboard', label: 'Tableau de bord', icon: '📊' },
  { href: '/dashboard/bilan', label: 'E-BILAN', icon: '🩺' },
  { href: '/dashboard/pharmacy', label: 'Pharmacie', icon: '🛒' },
  { href: '/dashboard/community', label: 'Communauté', icon: '👥' },
  { href: '/dashboard/assistance', label: 'Chat Assistance', icon: '💬' },
  { href: '/dashboard/profile', label: 'Profil', icon: '👤' },
];

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        ></div>
      )}

      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-accent-600 to-accent-700 text-white p-6 overflow-y-auto z-50 lg:relative lg:translate-x-0 hidden lg:flex flex-col"
      >
        {/* Logo */}
        <div className="mb-8 flex items-center justify-between">
          <Link href="/dashboard" className="text-2xl font-bold">
            E-BILAN
          </Link>
          <button
            onClick={onToggle}
            className="lg:hidden text-2xl hover:bg-white hover:bg-opacity-10 rounded p-1"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                pathname === item.href
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-300 hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-white border-opacity-20 pt-4">
          <p className="text-xs text-gray-400 text-center">
            E-BILAN v1.0
            <br />
            by AFRIQUADIS
          </p>
        </div>
      </motion.div>
    </>
  );
}
