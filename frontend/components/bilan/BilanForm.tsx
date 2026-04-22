'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { BilanData, SymptomData, RiskAssessment } from '../../../../shared/src/types';

const BilanFormSchema = z.object({
  firstName: z.string().min(2),
  age: z.number().min(0).max(150),
  gender: z.enum(['male', 'female', 'other']),
  height: z.number().min(100).max(250).optional(),
  weight: z.number().min(20).max(300).optional(),
});

type BilanFormInputs = z.infer<typeof BilanFormSchema>;

interface BilanFormProps {
  onSubmit: (data: BilanData) => void;
}

const systemsQuestions: Record<string, string[]> = {
  cardiovascular: [
    'Palpitations cardiaques',
    'Douleur thoracique',
    'Essoufflement à l\'effort',
    'Hypertension',
    'Vertiges ou étourdissements',
  ],
  respiratory: [
    'Toux persistante',
    'Essoufflement',
    'Douleur lors de la respiration',
    'Allergies nasales',
    'Ronflement',
  ],
  digestive: [
    'Douleurs abdominales',
    'Ballonnements',
    'Constipation',
    'Diarrhée',
    'Reflux gastrique',
  ],
  urinary: [
    'Difficultés urinaires',
    'Infection urinaire',
    'Incontinence',
    'Urgence urinaire',
    'Douleur lombaire',
  ],
  nervous: [
    'Maux de tête fréquents',
    'Migraines',
    'Tremblements',
    'Fourmillements',
    'Problèmes de mémoire',
  ],
  immune: [
    'Infections fréquentes',
    'Fatigue chronique',
    'Fièvre récurrente',
    'Ganglions gonflés',
    'Inflammation',
  ],
  hormonal: [
    'Variations de poids',
    'Changements d\'appétit',
    'Cycles menstruels irréguliers',
    'Troubles de la libido',
    'Changements d\'humeur',
  ],
  emotional: [
    'Stress ou anxiété',
    'Dépression',
    'Insomnie',
    'Irritabilité',
    'Difficulté de concentration',
  ],
  general: [
    'Fatigue générale',
    'Douleurs musculaires',
    'Fièvre',
    'Perte de poids',
    'Changements cutanés',
  ],
};

export default function BilanForm({ onSubmit }: BilanFormProps) {
  const [step, setStep] = useState(0);
  const [selectedSymptoms, setSelectedSymptoms] = useState<Record<string, string[]>>({
    cardiovascular: [],
    respiratory: [],
    digestive: [],
    urinary: [],
    nervous: [],
    immune: [],
    hormonal: [],
    emotional: [],
    general: [],
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<BilanFormInputs>({
    resolver: zodResolver(BilanFormSchema),
  });

  const age = watch('age');
  const gender = watch('gender');
  const height = watch('height') || 0;
  const weight = watch('weight') || 0;

  const systemKeys = Object.keys(systemsQuestions) as Array<keyof typeof systemsQuestions>;

  const toggleSymptom = (system: string, symptom: string) => {
    setSelectedSymptoms((prev) => ({
      ...prev,
      [system]: prev[system].includes(symptom)
        ? prev[system].filter((s) => s !== symptom)
        : [...prev[system], symptom],
    }));
  };

  const analyzeRisks = (symptoms: Record<string, string[]>): RiskAssessment => {
    let totalSymptoms = 0;
    const affectedSystems: string[] = [];

    for (const [system, items] of Object.entries(symptoms)) {
      if (items.length > 0) {
        affectedSystems.push(system);
        totalSymptoms += items.length;
      }
    }

    let level: 'low' | 'moderate' | 'high' = 'low';
    let description = 'Votre profil de santé semble bon.';
    const alerts: string[] = [];

    if (affectedSystems.length >= 4 || totalSymptoms >= 10) {
      level = 'high';
      description = 'Plusieurs systèmes du corps montrent des signes de dysfonctionnement.';
      alerts.push('Consulter un professionnel de santé est recommandé.');
    } else if (affectedSystems.length >= 2 || totalSymptoms >= 5) {
      level = 'moderate';
      description = 'Certains systèmes du corps nécessitent une attention.';
      alerts.push('Suivi médical recommandé.');
    } else if (affectedSystems.length === 1 && totalSymptoms <= 3) {
      level = 'low';
      description = 'Symptômes légers détectés. Maintenir une bonne hygiène de vie.';
    }

    return {
      level,
      affectedSystems,
      description,
      alerts,
    };
  };

  const handleFormSubmit = (data: BilanFormInputs) => {
    if (step === 0) {
      setStep(1);
      return;
    }

    const riskAssessment = analyzeRisks(selectedSymptoms);
    const bilanData: BilanData = {
      id: Date.now().toString(),
      userId: localStorage.getItem('userId') || 'user123',
      age: data.age,
      gender: data.gender as 'male' | 'female' | 'other',
      height: data.height,
      weight: data.weight,
      symptoms: selectedSymptoms as SymptomData,
      riskAssessment,
      recommendations: generateRecommendations(riskAssessment),
      productRecommendations: generateProductRecommendations(riskAssessment),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    onSubmit(bilanData);
  };

  const generateRecommendations = (assessment: RiskAssessment): string[] => {
    const recommendations = [
      'Maintenir une activité physique régulière (30 min par jour)',
      'Adopter une alimentation équilibrée et variée',
      'Dormir suffisamment (7-8 heures par nuit)',
      'Gérer le stress par la méditation ou le yoga',
    ];

    if (assessment.affectedSystems.includes('cardiovascular')) {
      recommendations.push('Réduire la consommation de sel et de gras saturés');
    }
    if (assessment.affectedSystems.includes('respiratory')) {
      recommendations.push('Éviter la pollution et les irritants respiratoires');
    }
    if (assessment.affectedSystems.includes('digestive')) {
      recommendations.push('Consulter un nutritionniste');
    }

    return recommendations;
  };

  const generateProductRecommendations = (assessment: RiskAssessment): string[] => {
    const products: string[] = [];

    if (assessment.affectedSystems.includes('immune')) {
      products.push('vitaminC-1000mg', 'multivitamins-daily');
    }
    if (assessment.affectedSystems.includes('emotional')) {
      products.push('magnesium-200mg', 'omega3-supplements');
    }

    return products;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-lg p-8 max-w-2xl"
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {step === 0 ? (
          // Personal Information Step
          <>
            <h2 className="text-2xl font-bold text-accent-500 mb-6">Étape 1/2 - Informations Personnelles</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
              <input
                {...register('firstName')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                placeholder="Votre prénom"
              />
              {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Âge</label>
                <input
                  {...register('age', { valueAsNumber: true })}
                  type="number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="30"
                />
                {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sexe</label>
                <select
                  {...register('gender')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Sélectionner</option>
                  <option value="male">Homme</option>
                  <option value="female">Femme</option>
                  <option value="other">Autre</option>
                </select>
                {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Taille (cm)</label>
                <input
                  {...register('height', { valueAsNumber: true })}
                  type="number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="170"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Poids (kg)</label>
              <input
                {...register('weight', { valueAsNumber: true })}
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                placeholder="70"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 rounded-lg transition"
            >
              Suivant →
            </button>
          </>
        ) : (
          // Symptoms Step
          <>
            <h2 className="text-2xl font-bold text-accent-500 mb-6">Étape 2/2 - Vos Symptômes</h2>
            <p className="text-gray-600 mb-6">Sélectionnez tous les symptômes que vous ressentez actuellement</p>

            <div className="space-y-6 max-h-96 overflow-y-auto">
              {systemKeys.map((system) => (
                <div key={system} className="border rounded-lg p-4">
                  <h3 className="font-semibold text-accent-500 mb-3 capitalize">
                    {system === 'cardiovascular' && '❤️ Système Cardiovasculaire'}
                    {system === 'respiratory' && '🫁 Système Respiratoire'}
                    {system === 'digestive' && '🍽️ Système Digestif'}
                    {system === 'urinary' && '💧 Système Urinaire'}
                    {system === 'nervous' && '🧠 Système Nerveux'}
                    {system === 'immune' && '🛡️ Système Immunitaire'}
                    {system === 'hormonal' && '⚗️ Système Hormonal'}
                    {system === 'emotional' && '😊 Santé Émotionnelle'}
                    {system === 'general' && '⚠️ État Général'}
                  </h3>

                  <div className="space-y-2">
                    {systemsQuestions[system].map((symptom) => (
                      <label key={symptom} className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded">
                        <input
                          type="checkbox"
                          checked={selectedSymptoms[system].includes(symptom)}
                          onChange={() => toggleSymptom(system, symptom)}
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <span className="text-gray-700">{symptom}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 rounded-lg transition"
              >
                ← Précédent
              </button>
              <button
                type="submit"
                className="flex-1 bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 rounded-lg transition"
              >
                Analyser Maintenant 🔍
              </button>
            </div>
          </>
        )}
      </form>

      <div className="mt-6 flex gap-2 justify-center">
        <div className={`w-3 h-3 rounded-full ${step === 0 ? 'bg-primary-500' : 'bg-gray-300'}`}></div>
        <div className={`w-3 h-3 rounded-full ${step === 1 ? 'bg-primary-500' : 'bg-gray-300'}`}></div>
      </div>
    </motion.div>
  );
}
