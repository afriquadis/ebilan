import { Request, Response } from 'express';
import { auth } from '../config/firebase';
import { createUser, getUserByEmail, getUserById } from '../services/userService';
import { generateToken, getErrorMessage } from '../utils/auth';
import { LoginSchema, SignupSchema } from '../../../shared/src/types/schemas';

export async function signup(req: Request, res: Response) {
  try {
    const validationResult = SignupSchema.safeParse(req.body);
    if (!validationResult.success) {
      return res.status(400).json({ error: 'Données invalides' });
    }

    const { email, firstName, lastName, firebaseUid } = req.body;

    // Check if user already exists
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Cet email est déjà utilisé' });
    }

    // Create user in Firestore
    const user = await createUser({
      id: firebaseUid,
      email,
      firstName,
      lastName,
    });

    const token = generateToken(user.id);

    res.status(201).json({
      success: true,
      data: {
        user,
        token,
      },
    });
  } catch (error) {
    res.status(500).json({ error: getErrorMessage(error) });
  }
}

export async function login(req: Request, res: Response) {
  try {
    const validationResult = LoginSchema.safeParse(req.body);
    if (!validationResult.success) {
      return res.status(400).json({ error: 'Données invalides' });
    }

    const { email, firebaseUid } = req.body;

    // Get user from Firestore
    const user = await getUserById(firebaseUid);
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    const token = generateToken(user.id);

    res.status(200).json({
      success: true,
      data: {
        user,
        token,
      },
    });
  } catch (error) {
    res.status(500).json({ error: getErrorMessage(error) });
  }
}
