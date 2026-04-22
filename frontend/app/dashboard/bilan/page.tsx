'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import BilanForm from '@/components/bilan/BilanForm';
import BilanResults from '@/components/bilan/BilanResults';
import { BilanData, RiskAssessment } from '../../../../shared/src/types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export default function BilanPage() {
  const [bilanData, setBilanData] = useState<BilanData | null>(null);
  const [showResults, setShowResults] = useState(false);

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants}>
          <h1 className="text-4xl font-bold text-accent-500 mb-2">📋 E-BILAN</h1>
          <p className="text-gray-600">
            Évaluation intelligente et personnalisée de votre santé
          </p>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          variants={itemVariants}
          className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-4"
        >
          <p className="text-yellow-800 font-semibold mb-1">⚠️ Disclaimer Important</p>
          <p className="text-yellow-700 text-sm">
            Ce bilan est un outil de prévention et ne remplace pas un avis médical professionnel.
            En cas de doute, consultez un médecin qualifié.
          </p>
        </motion.div>

        {/* Content */}
        {!showResults ? (
          <motion.div variants={itemVariants}>
            <BilanForm
              onSubmit={(data) => {
                setBilanData(data);
                setShowResults(true);
              }}
            />
          </motion.div>
        ) : bilanData ? (
          <motion.div variants={itemVariants}>
            <BilanResults
              data={bilanData}
              onNewBilan={() => {
                setBilanData(null);
                setShowResults(false);
              }}
            />
          </motion.div>
        ) : null}
      </motion.div>
    </DashboardLayout>
  );
}
