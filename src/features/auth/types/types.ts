export type User = {
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
  id: number;
  email: string;
  name: string;
  token: string;
};

export type AuthSignInDto = {
  email: string;
  password: string;
};

export type AuthSignUpDto = AuthSignInDto & {
  name: string;
};
