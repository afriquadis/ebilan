'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';


export default function AuthLayout({ children, type = 'login' }: any) {
  const isLogin = type === 'login';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF9D00]/10 via-white to-[#003366]/10 flex items-center justify-center">
      <div className="flex flex-col lg:flex-row w-full max-w-5xl shadow-2xl rounded-3xl overflow-hidden bg-white/80 backdrop-blur">
        {/* Left Section - Branding */}
        <div className="hidden lg:flex flex-1 bg-gradient-to-br from-[#FF9D00]/20 to-[#003366]/10 p-12 items-center justify-center">
          <div className="text-center">
            <Image
              src='/logo.png'
              alt="E-BILAN Logo"
              width={180}
              height={180}
              className="mx-auto mb-6 drop-shadow-xl"
              priority
            />
            <h1 className="text-5xl font-extrabold text-[#003366] mb-2 tracking-tight">E-BILAN</h1>
            <p className="text-lg font-light text-gray-500">
              Powered by <span className="font-bold text-[#FF9D00]">AFRIQUADIS</span>
            </p>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="flex-1 bg-white/90 p-10 flex items-center justify-center rounded-3xl">
          {children}
        </div>
      </div>
    </div>
  );
}
