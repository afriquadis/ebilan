'use client';

import React from 'react';
import { useAuthStore } from '@/store/authStore';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

export default function ProfilePage() {
  const { user } = useAuthStore();

  return (
    <DashboardLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-8"
      >
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-accent-500 mb-2">👤 Mon Profil</h1>
          <p className="text-gray-600">Gérez vos informations personnelles et paramètres</p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <div className="flex items-center gap-6 mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-orange-600 rounded-full flex items-center justify-center text-5xl text-white">
              {user?.firstName?.charAt(0)}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-accent-500">
                {user?.firstName} {user?.lastName}
              </h2>
              <p className="text-gray-600">{user?.email}</p>
              <p className="text-sm text-gray-500 mt-2">
                Membre depuis {new Date(user?.createdAt || Date.now()).toLocaleDateString('fr-FR', {
                  year: 'numeric',
                  month: 'long',
                })}
              </p>
            </div>
          </div>

          {/* Edit Profile Button */}
          <button className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition">
            ✏️ Éditer le profil
          </button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-blue-50 rounded-xl p-6 border border-blue-200"
          >
            <p className="text-blue-600 font-semibold mb-2">📋 Bilans Complétés</p>
            <p className="text-4xl font-bold text-blue-700">0</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-green-50 rounded-xl p-6 border border-green-200"
          >
            <p className="text-green-600 font-semibold mb-2">🛒 Achats</p>
            <p className="text-4xl font-bold text-green-700">0</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-purple-50 rounded-xl p-6 border border-purple-200"
          >
            <p className="text-purple-600 font-semibold mb-2">👥 Followers</p>
            <p className="text-4xl font-bold text-purple-700">0</p>
          </motion.div>
        </div>

        {/* Settings */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <h3 className="text-2xl font-bold text-accent-500 mb-6">⚙️ Paramètres</h3>

          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-semibold text-gray-800">Notifications par E-mail</p>
                <p className="text-sm text-gray-600">Recevoir les mises à jour importantes</p>
              </div>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="w-5 h-5" />
              </label>
            </div>

            <div className="flex items-center justify-between pb-4 border-b">
              <div>
                <p className="font-semibold text-gray-800">Partage de données anonymes</p>
                <p className="text-sm text-gray-600">Aider à améliorer E-BILAN</p>
              </div>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="w-5 h-5" />
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-800">Profil Privé</p>
                <p className="text-sm text-gray-600">Masquer mon profil de la communauté</p>
              </div>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" className="w-5 h-5" />
              </label>
            </div>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-red-50 rounded-xl border border-red-200 p-8"
        >
          <h3 className="text-2xl font-bold text-red-600 mb-6">⚠️ Zone Dangereuse</h3>

          <div className="space-y-4">
            <button className="w-full px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
              🔐 Changer le mot de passe
            </button>
            <button className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition">
              🗑️ Supprimer le compte
            </button>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
