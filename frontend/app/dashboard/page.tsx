'use client';

import React from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';

const features = [
  {
    icon: '🩺',
    title: 'E-BILAN',
    description: 'Évaluation intelligente de votre santé',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: '🛒',
    title: 'Pharmacie',
    description: 'Accédez aux produits de santé',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: '👥',
    title: 'Communauté',
    description: 'Connectez-vous avec d\'autres utilisateurs',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: '💬',
    title: 'Chat Assistance',
    description: 'Support client 24/7',
    color: 'from-orange-500 to-orange-600',
  },
];

export default function DashboardPage() {
  const [bilanCount, setBilanCount] = React.useState(0);
  const [lastBilan, setLastBilan] = React.useState<string | null>(null);

  React.useEffect(() => {
    // Load stats from localStorage or API
    const savedStats = localStorage.getItem('bilanStats');
    if (savedStats) {
      const stats = JSON.parse(savedStats);
      setBilanCount(stats.count || 0);
      setLastBilan(stats.lastDate || null);
    }
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-bold text-accent-500 mb-2">Bienvenue!</h1>
          <p className="text-gray-600">
            Gérez votre santé avec E-BILAN, la plateforme intelligente de prévention.
          </p>
          <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
            <p className="text-sm text-blue-700">
              💡 <strong>Conseil:</strong> Complétez un bilan E-BILAN régulièrement pour suivre votre santé.
            </p>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-primary-500 to-orange-600 text-white rounded-xl p-6 shadow-lg"
          >
            <div className="text-4xl mb-2">🩺</div>
            <h3 className="text-3xl font-bold">{bilanCount}</h3>
            <p className="text-orange-100">Bilans complétés</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg"
          >
            <div className="text-4xl mb-2">🛒</div>
            <h3 className="text-3xl font-bold">0</h3>
            <p className="text-green-100">Achats sauvegardés</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg"
          >
            <div className="text-4xl mb-2">👥</div>
            <h3 className="text-3xl font-bold">0</h3>
            <p className="text-purple-100">Followers</p>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-2xl font-bold text-accent-500 mb-4">Accès Rapide</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <motion.a
                key={feature.title}
                href={`/dashboard/${feature.title.toLowerCase().replace(/[^a-z]/g, '')}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
                className={`bg-gradient-to-br ${feature.color} text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer`}
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-bold text-lg mb-1">{feature.title}</h3>
                <p className="text-sm opacity-90">{feature.description}</p>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-md p-6"
        >
          <h2 className="text-2xl font-bold text-accent-500 mb-4">Activité Récente</h2>
          <div className="space-y-3">
            {lastBilan ? (
              <p className="text-gray-600">
                Dernier bilan: <strong>{lastBilan}</strong>
              </p>
            ) : (
              <p className="text-gray-500 italic">
                Aucun bilan complété. Commencez maintenant! 🎯
              </p>
            )}
            <div className="border-t pt-4">
              <p className="text-sm text-gray-500">
                Mise à jour: {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
