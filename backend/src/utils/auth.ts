import jwt from 'jsonwebtoken';
import { config } from '../config';

export function generateToken(userId: string): string {
  return jwt.sign({ userId }, config.jwtSecret, { expiresIn: '7d' });
}

export function verifyToken(token: string): { userId: string } {
  return jwt.verify(token, config.jwtSecret) as { userId: string };
}

export function getErrorMessage(error: any): string {
  if (error.code === 'auth/user-not-found') {
    return 'Utilisateur non trouvé';
  }
  if (error.code === 'auth/wrong-password') {
    return 'Mot de passe incorrect';
  }
  if (error.code === 'auth/email-already-in-use') {
    return 'Cet email est déjà utilisé';
  }
  if (error.code === 'auth/weak-password') {
    return 'Le mot de passe est trop faible';
  }
  return error.message || 'Une erreur est survenue';
}
