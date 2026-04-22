import { Router, Request, Response } from 'express';
import { authenticateToken } from '../middleware/auth';
import { userController } from '../controllers/userController';
import { adminMiddleware } from '../middleware/admin';

const router = Router();

// Routes protégées - nécessitent authentification
router.use(authenticateToken);

/**
 * GET /api/users/:id
 * Récupérer les informations d'un utilisateur
 */
router.get('/:id', userController.getUserInfo);

/**
 * PUT /api/users/:id
 * Mettre à jour les informations d'un utilisateur
 */
router.put('/:id', userController.updateUserInfo);

/**
 * GET /api/users/:id/stats
 * Récupérer les statistiques d'un utilisateur
 */
router.get('/:id/stats', userController.getUserStats);

/**
 * GET /api/users/:id/history
 * Récupérer l'historique des bilans d'un utilisateur
 */
router.get('/:id/history', userController.getUserHistory);

/**
 * PUT /api/users/:id/settings
 * Mettre à jour les paramètres d'un utilisateur
 */
router.put('/:id/settings', userController.updateUserSettings);

// Routes admin seulement
router.use(adminMiddleware);

/**
 * GET /api/users
 * Lister tous les utilisateurs (Admin)
 */
router.get('/', userController.getAllUsers);

/**
 * DELETE /api/users/:id
 * Supprimer un utilisateur (Admin)
 */
router.delete('/:id', userController.deleteUser);

/**
 * POST /api/users/:id/promote
 * Promouvoir un utilisateur en admin (Admin)
 */
router.post('/:id/promote', userController.promoteUser);

export default router;
