import { db } from '../config/firebase';
import { User } from '../../../shared/src/types';

export async function createUser(userData: Partial<User>): Promise<User> {
  const user: User = {
    id: userData.id || '',
    email: userData.email || '',
    firstName: userData.firstName || '',
    lastName: userData.lastName || '',
    role: 'user',
    createdAt: new Date(),
    updatedAt: new Date(),
    ...userData,
  };

  await db.collection('users').doc(user.id).set(user);
  return user;
}

export async function getUserById(userId: string): Promise<User | null> {
  const doc = await db.collection('users').doc(userId).get();
  return doc.exists ? (doc.data() as User) : null;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const query = await db.collection('users').where('email', '==', email).limit(1).get();
  if (query.empty) return null;
  return query.docs[0].data() as User;
}

export async function updateUser(userId: string, updateData: Partial<User>): Promise<User> {
  await db.collection('users').doc(userId).update({
    ...updateData,
    updatedAt: new Date(),
  });

  const user = await getUserById(userId);
  return user!;
}
