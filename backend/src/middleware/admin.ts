import { Request, Response, NextFunction } from 'express';

/**
 * Middleware de vérification des droits administrateur
 * Vérifie que l'utilisateur authentifié a le rôle 'admin'
 */
export const adminMiddleware = async (
  req: Request & { userId?: string; userRole?: string },
  res: Response,
  next: NextFunction
) => {
  try {
    // Récupérer le rôle de l'utilisateur (défini par le middleware auth)
    const userRole = req.userRole;

    // Vérifier que l'utilisateur est admin
    if (userRole !== 'admin') {
      return res.status(403).json({
        success: false,
        data: null,
        message: 'Accès refusé. Seuls les administrateurs peuvent accéder à cette ressource.',
        error: 'FORBIDDEN'
      });
    }

    next();
  } catch (error) {
    console.error('Erreur middleware admin:', error);
    res.status(500).json({
      success: false,
      data: null,
      message: 'Erreur serveur lors de la vérification des droits',
      error: 'SERVER_ERROR'
    });
  }
};

/**
 * Middleware de vérification des droits modérateur
 * Vérifie que l'utilisateur a le rôle 'admin' ou 'moderator'
 */
export const moderatorMiddleware = async (
  req: Request & { userId?: string; userRole?: string },
  res: Response,
  next: NextFunction
) => {
  try {
    const userRole = req.userRole;

    if (!['admin', 'moderator'].includes(userRole || '')) {
      return res.status(403).json({
        success: false,
        data: null,
        message: 'Accès refusé. Seuls les modérateurs peuvent accéder à cette ressource.',
        error: 'FORBIDDEN'
      });
    }

    next();
  } catch (error) {
    console.error('Erreur middleware modération:', error);
    res.status(500).json({
      success: false,
      data: null,
      message: 'Erreur serveur lors de la vérification des droits',
      error: 'SERVER_ERROR'
    });
  }
};
