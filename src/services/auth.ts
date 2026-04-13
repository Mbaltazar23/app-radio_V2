import { USERS } from '../data/users';
import { SessionUser } from '../types';

export async function login(
  username: string,
  password: string
): Promise<SessionUser | null> {
  const found = USERS.find(
    (item) =>
      item.username === username.trim() &&
      item.password === password.trim()
  );

  if (!found) return null;

  return {
    username: found.username,
    role: found.role,
  };
}