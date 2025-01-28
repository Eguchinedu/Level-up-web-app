export interface ILogin {
  email: string;
  password: string;
}

export interface ILoginRes {
  errorReason: string;
  success: boolean;
  token: string;
}
