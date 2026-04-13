export type UserRole = 'admin' | 'user';

export type AppUser = {
  username: string;
  password: string;
  role: UserRole;
};

export type SessionUser = {
  username: string;
  role: UserRole;
};

export type AppSettings = {
  backgroundUri: string | null;
};