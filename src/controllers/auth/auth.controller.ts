import type { FastifyReply } from "fastify/types/reply.js";
import type { FastifyRequest } from "fastify/types/request.js";
import z from "zod";
import type { AuthServices } from "../../services/auth/auth.services.js";
import { hash } from "bcrypt";

export class AuthController {
  constructor(private authServices: AuthServices) {}

  async register(request: FastifyRequest, reply: FastifyReply) {
    const validateBody = z.object({
      name: z
        .string({ error: "O nome tem que ter no minimio 4 caracteres." })
        .min(4),
      email: z.email({ error: "E-mail invalido!" }),
      password: z
        .string({ error: "A senha precisa ter no minimo 8 caracteres." })
        .min(8),
    });

    const { name, email, password } = await validateBody.parse(request.body);

    const passwordHash = await hash(password, 10);

    const user = (await this.authServices.register({
      name,
      email,
      password: passwordHash,
    })) as {
      id: string;
      name: string;
      email: string;
      role: string;
    };

    const token = await reply.jwtSign(
      { name: user.name, email: user.email, role: user.role },
      {
        sign: {
          sub: user.id,
        },
      },
    );

    return reply
      .setCookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: true,
        path: "/",
        maxAge: 7 * 60 * 60 * 24,
      })
      .status(201)
      .send({ message: "Sucesso" });
  }

  /*async login(request: FastifyRequest, reply: FastifyReply) {
    const validateBody = z.object({
      email: z.email({ error: "E-mail invalido!" }),
      password: z
        .string({ error: "A senha precisa ter no minimo 8 caracteres." })
        .min(8),
    });

    const { email, password } = await validateBody.parse(request.body);

    const passwordHash = await hash(password, 10)

    const user = (await this.authServices.login({ name, email, password: passwordHash })) as {
      id: string,
      name: string;
      email: string;
      role: string;
    };

    const token = await reply.jwtSign({ name: user.name, email: user.email, role: user.role },
      {
        sign: {
          sub: user.id
        }
      }
    );
    
    return reply.setCookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: true,
      path: "/",
      maxAge: 7 * 60 * 60 * 24
    }).status(200).send({ message: "Sucesso" });
  }*/
}
