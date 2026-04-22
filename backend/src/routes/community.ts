import { Router, Request, Response } from 'express';
import { authenticateToken } from '../middleware/auth';
import { communityController } from '../controllers/communityController';
import { adminMiddleware } from '../middleware/admin';

const router = Router();

/**
 * GET /api/posts
 * Récupérer le flux des publications (public)
 */
router.get('/', communityController.getPosts);

/**
 * GET /api/posts/:id
 * Récupérer une publication spécifique (public)
 */
router.get('/:id', communityController.getPostById);

// Routes protégées - nécessitent authentification
router.use(authenticateToken);

/**
 * POST /api/posts
 * Créer une nouvelle publication
 */
router.post('/', communityController.createPost);

/**
 * PUT /api/posts/:id
 * Mettre à jour une publication
 */
router.put('/:id', communityController.updatePost);

/**
 * DELETE /api/posts/:id
 * Supprimer une publication
 */
router.delete('/:id', communityController.deletePost);

/**
 * POST /api/posts/:id/like
 * Aimer une publication
 */
router.post('/:id/like', communityController.likePost);

/**
 * DELETE /api/posts/:id/like
 * Retirer un like
 */
router.delete('/:id/like', communityController.unlikePost);

/**
 * POST /api/posts/:id/comment
 * Ajouter un commentaire
 */
router.post('/:id/comment', communityController.addComment);

/**
 * DELETE /api/posts/:id/comment/:commentId
 * Supprimer un commentaire
 */
router.delete('/:id/comment/:commentId', communityController.deleteComment);

/**
 * GET /api/posts/:id/comments
 * Récupérer tous les commentaires d'une publication
 */
router.get('/:id/comments', communityController.getComments);

// Routes de modération (Admin)
router.use(adminMiddleware);

/**
 * POST /api/posts/:id/flag
 * Signaler une publication (Admin)
 */
router.post('/:id/flag', communityController.flagPost);

/**
 * POST /api/posts/:id/unflag
 * Retirer le signalement (Admin)
 */
router.post('/:id/unflag', communityController.unflagPost);

export default router;
