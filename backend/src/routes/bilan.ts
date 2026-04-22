import { Router, Request, Response } from 'express';
import { authenticateToken } from '../middleware/auth';
import { bilanController } from '../controllers/bilanController';

const router = Router();

// Routes protégées - nécessitent authentification
router.use(authenticateToken);

/**
 * POST /api/bilans
 * Créer un nouveau bilan
 */
router.post('/', bilanController.createBilan);

/**
 * GET /api/bilans
 * Récupérer tous les bilans de l'utilisateur
 */
router.get('/', bilanController.getUserBilans);

/**
 * GET /api/bilans/:id
 * Récupérer un bilan spécifique
 */
router.get('/:id', bilanController.getBilanById);

/**
 * PUT /api/bilans/:id
 * Mettre à jour un bilan
 */
router.put('/:id', bilanController.updateBilan);

/**
 * DELETE /api/bilans/:id
 * Supprimer un bilan
 */
router.delete('/:id', bilanController.deleteBilan);

/**
 * GET /api/bilans/:id/pdf
 * Télécharger le rapport PDF
 */
router.get('/:id/pdf', bilanController.downloadPDF);

export default router;
