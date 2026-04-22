'use client';

import React from 'react';
import html2pdf from 'html2pdf.js';
import { motion } from 'framer-motion';
import { BilanData } from '../../../../shared/src/types';

interface BilanResultsProps {
  data: BilanData;
  onNewBilan: () => void;
}

export default function BilanResults({ data, onNewBilan }: BilanResultsProps) {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'bg-green-50 border-green-500 text-green-800';
      case 'moderate':
        return 'bg-yellow-50 border-yellow-500 text-yellow-800';
      case 'high':
        return 'bg-red-50 border-red-500 text-red-800';
      default:
        return 'bg-gray-50';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'low':
        return '✅';
      case 'moderate':
        return '⚠️';
      case 'high':
        return '🚨';
      default:
        return '❓';
    }
  };

  const generatePDF = () => {
    const element = document.getElementById('bilan-report');
    const opt = {
      margin: 10,
      filename: `E-BILAN-Report-${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' },
    };

    html2pdf().set(opt).from(element).save();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div id="bilan-report" className="bg-white rounded-xl shadow-lg p-8">
        {/* Header */}
        <div className="text-center border-b-2 border-primary-500 pb-6 mb-6">
          <h1 className="text-3xl font-bold text-accent-500 mb-2">📋 RAPPORT E-BILAN</h1>
          <p className="text-gray-600">Report d'évaluation de santé personnalisé</p>
          <p className="text-sm text-gray-500 mt-2">
            Généré le {new Date().toLocaleDateString('fr-FR')}
          </p>
        </div>

        {/* Personal Information */}
        <div className="mb-8 p-6 bg-gray-50 rounded-lg">
          <h2 className="text-xl font-bold text-accent-500 mb-4">👤 Informations Personnelles</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Âge</p>
              <p className="font-semibold text-gray-800">{data.age} ans</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Sexe</p>
              <p className="font-semibold text-gray-800">
                {data.gender === 'male' ? 'Homme' : data.gender === 'female' ? 'Femme' : 'Autre'}
              </p>
            </div>
            {data.height && (
              <div>
                <p className="text-sm text-gray-600">Taille</p>
                <p className="font-semibold text-gray-800">{data.height} cm</p>
              </div>
            )}
            {data.weight && (
              <div>
                <p className="text-sm text-gray-600">Poids</p>
                <p className="font-semibold text-gray-800">{data.weight} kg</p>
              </div>
            )}
          </div>
        </div>

        {/* Risk Assessment */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-accent-500 mb-4">⚖️ Évaluation du Risque</h2>
          <div className={`border-l-4 p-6 rounded-lg ${getRiskColor(data.riskAssessment.level)}`}>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{getRiskIcon(data.riskAssessment.level)}</span>
              <div>
                <p className="font-bold capitalize">{data.riskAssessment.level === 'low' ? 'Risque Faible' : data.riskAssessment.level === 'moderate' ? 'Risque Modéré' : 'Risque Élevé'}</p>
                <p className="text-sm">{data.riskAssessment.description}</p>
              </div>
            </div>

            {data.riskAssessment.alerts && data.riskAssessment.alerts.length > 0 && (
              <div className="mt-4 pt-4 border-t border-current border-opacity-20">
                <p className="font-semibold mb-2">⚡ Alertes:</p>
                <ul className="list-disc list-inside space-y-1">
                  {data.riskAssessment.alerts.map((alert, index) => (
                    <li key={index} className="text-sm">{alert}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Affected Systems */}
        {data.riskAssessment.affectedSystems.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-accent-500 mb-4">🔍 Systèmes Affectés</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.riskAssessment.affectedSystems.map((system) => (
                <div key={system} className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <p className="font-semibold text-accent-500 capitalize">{system}</p>
                  <p className="text-sm text-gray-600 mt-2">
                    {Object.entries(data.symptoms).find(([key]) => key === system)?.[1]?.length || 0} symptômes détectés
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-accent-500 mb-4">💡 Recommandations Personnalisées</h2>
          <div className="space-y-3">
            {data.recommendations.map((rec, index) => (
              <div key={index} className="flex gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <span className="text-xl">✓</span>
                <p className="text-gray-700">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded">
          <p className="text-sm text-yellow-800">
            <strong>⚠️ Disclaimer:</strong> Ce bilan est un outil de prévention et ne remplace pas un avis médical professionnel. 
            En cas de symptômes graves ou persistants, consultez immédiatement un médecin qualifié.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center">
        <button
          onClick={generatePDF}
          className="flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition"
        >
          📥 Télécharger PDF
        </button>
        <button
          onClick={onNewBilan}
          className="flex items-center gap-2 px-6 py-3 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-lg transition"
        >
          🔄 Nouveau Bilan
        </button>
      </div>
    </motion.div>
  );
}
