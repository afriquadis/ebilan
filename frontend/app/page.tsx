'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF9D00]/10 via-white to-[#003366]/10">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-4 bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="E-BILAN Logo"
            width={50}
            height={50}
            className="drop-shadow-md"
          />
          <span className="text-2xl font-extrabold text-[#003366]">E-BILAN</span>
        </div>
        <div className="flex items-center gap-4">
          <Link 
            href="/login" 
            className="px-6 py-2 text-[#003366] font-semibold hover:text-[#FF9D00] transition"
          >
            Connexion
          </Link>
          <Link 
            href="/signup" 
            className="px-6 py-2 bg-gradient-to-r from-[#FF9D00] to-orange-400 text-white font-bold rounded-full hover:from-orange-500 hover:to-orange-600 transition shadow-md"
          >
            Inscription
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-[#003366] mb-6 leading-tight">
            Analysez votre santé<br />
            <span className="text-[#FF9D00]">intelligemment</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            E-BILAN est votre assistant santé intelligent. Obtenez des bilans de santé personnalisés, 
            des recommandations adaptées et un suivi de votre bien-être.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/signup" 
              className="px-8 py-4 bg-gradient-to-r from-[#FF9D00] to-orange-400 text-white font-bold text-lg rounded-full hover:from-orange-500 hover:to-orange-600 transition shadow-lg"
            >
              Commencer gratuitement
            </Link>
            <Link 
              href="/login" 
              className="px-8 py-4 border-2 border-[#003366] text-[#003366] font-bold text-lg rounded-full hover:bg-[#003366] hover:text-white transition"
            >
              Se connecter
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="px-8 py-16 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003366] text-center mb-12">
            Pourquoi choisir E-BILAN ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <motion.div 
              className="bg-white p-8 rounded-3xl shadow-lg text-center hover:shadow-xl transition"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-5xl mb-4">🩺</div>
              <h3 className="text-xl font-bold text-[#003366] mb-3">Système expert</h3>
              <p className="text-gray-600">
                Notre IA analyse vos réponses pour vous fournir un bilan de santé précis et personnalisé.
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div 
              className="bg-white p-8 rounded-3xl shadow-lg text-center hover:shadow-xl transition"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-[#003366] mb-3">Sécurisé et privé</h3>
              <p className="text-gray-600">
                Vos données de santé sont chiffrées et protégées. Votre vie privée est notre priorité.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div 
              className="bg-white p-8 rounded-3xl shadow-lg text-center hover:shadow-xl transition"
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-xl font-bold text-[#003366] mb-3">Suivi personnalisé</h3>
              <p className="text-gray-600">
                Obtenez des recommandations adaptées à votre profil et suivez votre évolution dans le temps.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-20 bg-gradient-to-r from-[#FF9D00]/20 to-[#003366]/10 text-center">
        <h2 className="text-3xl font-bold text-[#003366] mb-4">
          Prêt à prendre soin de votre santé ?
        </h2>
        <p className="text-gray-600 mb-8">
          Rejoignez des milliers d'utilisateurs qui font confiance à E-BILAN.
        </p>
        <Link 
          href="/signup" 
          className="inline-block px-10 py-4 bg-gradient-to-r from-[#FF9D00] to-orange-400 text-white font-bold text-lg rounded-full hover:from-orange-500 hover:to-orange-600 transition shadow-lg"
        >
          Créer mon compte
        </Link>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 bg-[#003366] text-white text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Image
            src="/logo.png"
            alt="E-BILAN Logo"
            width={30}
            height={30}
          />
          <span className="text-xl font-bold">E-BILAN</span>
        </div>
        <p className="text-gray-300 text-sm">
          Powered by <span className="text-[#FF9D00] font-bold">AFRIQUADIS</span>
        </p>
        <p className="text-gray-400 text-xs mt-2">
          © 2026 E-BILAN. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
}
