export interface IAuthRepository {
  create(data: {
    name: string;
    email: string;
    password: string;
  }): Promise<object>;
}
