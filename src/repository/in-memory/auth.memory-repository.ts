import { randomUUID } from "node:crypto";
import type { IAuthRepository } from "../auth.repository.js";

enum ERole {
  ADMIN,
  MEMBER,
}

interface IAuthUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: ERole;
}

export class AuthMemory implements IAuthRepository {
  private memory: IAuthUser[] = [];

  async create({ name, email, password }: IAuthUser): Promise<IAuthUser> {
    const user: IAuthUser = {
      id: randomUUID(),
      name,
      email,
      password,
      role: ERole.MEMBER,
    };
    this.memory.push(user);
    return user;
  }
}
