'use client';

import React from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

export default function AdminDashboard() {
  const stats = [
    { label: 'Utilisateurs', value: '1,234', icon: '👥', color: 'from-blue-500 to-blue-600' },
    { label: 'Bilans', value: '3,456', icon: '📋', color: 'from-green-500 to-green-600' },
    { label: 'Produits', value: '89', icon: '🛒', color: 'from-orange-500 to-orange-600' },
    { label: 'Revenus', value: '45,678€', icon: '💰', color: 'from-purple-500 to-purple-600' },
  ];

  const recentUsers = [
    { id: 1, name: 'Marie Dupont', email: 'marie@example.com', joinDate: '2024-03-28' },
    { id: 2, name: 'Jean Martin', email: 'jean@example.com', joinDate: '2024-03-27' },
    { id: 3, name: 'Sophie Bernard', email: 'sophie@example.com', joinDate: '2024-03-26' },
  ];

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-accent-500 mb-2">⚙️ Administration</h1>
          <p className="text-gray-600">Gérez les utilisateurs, produits et contenu de la plateforme</p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-gradient-to-br ${stat.color} text-white rounded-xl p-6 shadow-lg`}
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <p className="text-opacity-90 text-sm">{stat.label}</p>
              <h3 className="text-3xl font-bold">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        {/* Admin Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            { label: '👥 Utilisateurs', href: '/admin/users' },
            { label: '🛒 Produits', href: '/admin/products' },
            { label: '📊 Rapports', href: '/admin/reports' },
          ].map((tab, index) => (
            <motion.a
              key={tab.label}
              href={tab.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all cursor-pointer"
            >
              <h3 className="text-xl font-bold text-accent-500 mb-2">{tab.label}</h3>
              <p className="text-gray-600">Gérer et surveiller</p>
            </motion.a>
          ))}
        </div>

        {/* Recent Users Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h2 className="text-2xl font-bold text-accent-500 mb-6">👥 Utilisateurs Récents</h2>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b-2">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Nom</th>
                  <th className="px-6 py-3 text-left font-semibold">Email</th>
                  <th className="px-6 py-3 text-left font-semibold">Date d\'inscription</th>
                  <th className="px-6 py-3 text-left font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">{user.name}</td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4 text-gray-600">{user.joinDate}</td>
                    <td className="px-6 py-4">
                      <button className="text-blue-500 hover:text-blue-700 mr-3">✏️</button>
                      <button className="text-red-500 hover:text-red-700">🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
