import { Router, Request, Response } from 'express';
import { authenticateToken } from '../middleware/auth';
import { productController } from '../controllers/productController';
import { adminMiddleware } from '../middleware/admin';

const router = Router();

/**
 * GET /api/products
 * Récupérer la liste des produits (public)
 */
router.get('/', productController.getProducts);

/**
 * GET /api/products/:id
 * Récupérer un produit spécifique (public)
 */
router.get('/:id', productController.getProductById);

// Routes protégées - nécessitent authentification admin
router.use(authenticateToken);
router.use(adminMiddleware);

/**
 * POST /api/products
 * Créer un nouveau produit (Admin)
 */
router.post('/', productController.createProduct);

/**
 * PUT /api/products/:id
 * Mettre à jour un produit (Admin)
 */
router.put('/:id', productController.updateProduct);

/**
 * DELETE /api/products/:id
 * Supprimer un produit (Admin)
 */
router.delete('/:id', productController.deleteProduct);

/**
 * POST /api/products/:id/upload
 * Uploader une image de produit (Admin)
 */
router.post('/:id/upload', productController.uploadImage);

export default router;
