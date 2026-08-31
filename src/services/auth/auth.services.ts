import type { IAuthRepository } from "../../repository/auth.repository.js";

interface IAuthUser {
  name?: string;
  email?: string;
  password?: string;
}

export class AuthServices {
  constructor(private authRepository: IAuthRepository) {}

  async register({ name, email, password }: IAuthUser) {
    //logicas e regras de negocios, ex: verificar se o usuario ja existe.

    const user = await this.authRepository.create({ name, email, password } as {
      name: string;
      email: string;
      password: string;
    });
    return user;
  }
}
