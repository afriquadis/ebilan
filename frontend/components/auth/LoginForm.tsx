'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginSchema } from '@shared/types/schemas';
import { login } from '@/lib/auth';
import { useAuthStore } from '@/store/authStore';
import apiClient from '@/lib/api';
import { motion } from 'framer-motion';

type LoginFormInputs = {
  email: string;
  password: string;
  rememberMe?: boolean;
};

export default function LoginForm() {
  const router = useRouter();
  const { setUser, setIsLoading, setError, isLoading } = useAuthStore();
  const [showPassword, setShowPassword] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError: setFormError,
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(LoginSchema),
    mode: 'onBlur',
  });

  const onSubmit = async (data: LoginFormInputs) => {
    setIsLoading(true);
    setError(null);

    try {
      const firebaseUser = await login(data.email, data.password);
      const token = await firebaseUser.getIdToken();
      const response = await apiClient.post('/api/auth/login', {
        email: data.email,
        firebaseUid: firebaseUser.uid,
      });

      localStorage.setItem('authToken', token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      setUser(response.data.user);
      setIsLoading(false);
      router.push('/dashboard');
    } catch (err: any) {
      setIsLoading(false);
      const errorMessage = err.response?.data?.error || 'Erreur de connexion. Veuillez réessayer.';
      setError(errorMessage);
      setFormError('email', {
        type: 'manual',
        message: errorMessage,
      });
    }
  };

  return (
    <motion.div
      className="w-full max-w-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >

      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full">
        <div className="text-center mb-8">
          <Image
            src="/logo.png"
            alt="E-BILAN Logo"
            width={100}
            height={100}
            className="mx-auto mb-2"
            priority
          />
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#003366] mb-1">Bienvenue sur E-BILAN</h1>
          <p className="text-gray-500 text-base">Analysez votre santé intelligemment</p>
        </div>

        {errors.email && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{errors.email.message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          <div>
            <label className="block text-sm font-medium text-[#003366] mb-2">Adresse e-mail</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                ✉️
              </span>
              <input
                {...register('email')}
                type="email"
                placeholder="Adresse e-mail"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF9D00] transition shadow-sm"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>


          <div>
            <label className="block text-sm font-medium text-[#003366] mb-2">Mot de passe</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                🔒
              </span>
              <input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                placeholder="Mot de passe"
                className="w-full pl-10 pr-12 py-3 border border-gray-200 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF9D00] transition shadow-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>


          <div className="flex items-center justify-between">
            <div></div>
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-[#FF9D00] hover:underline"
            >
              Mot de passe oubliée ?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-[#FF9D00] to-orange-400 hover:from-orange-500 hover:to-orange-600 text-white font-bold py-3 rounded-2xl text-lg shadow-md transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="animate-spin">⏳</span>
                Connexion...
              </>
            ) : (
              'Connexion'
            )}
          </button>
        </form>



        <div className="text-center mt-6">
          <p className="text-gray-600 text-sm">
            Vous n'avez pas de compte ?{' '}
            <Link href="/signup" className="text-[#FF9D00] hover:underline font-semibold">
              Créer un compte
            </Link>
          </p>
        </div>
      </div>

      {/* <p className="text-center text-gray-500 text-xs mt-6">
        En vous connectant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
      </p> */}
    </motion.div>
  );
}
