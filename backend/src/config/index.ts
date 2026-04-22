import * as dotenv from 'dotenv';

dotenv.config();

const defaultFrontend = 'http://localhost:3000';

/** Origines autorisées pour CORS (séparées par des virgules si plusieurs, ex. LAN + localhost) */
export const frontendOrigins = (process.env.FRONTEND_URL || defaultFrontend)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

export const config = {
  port: process.env.BACKEND_PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
  firebaseProjectId: process.env.FIREBASE_PROJECT_ID,
  /** @deprecated utiliser frontendOrigins */
  frontendUrl: frontendOrigins[0] || defaultFrontend,
  frontendOrigins,
};
