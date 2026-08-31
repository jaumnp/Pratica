import type { FastifyReply, FastifyRequest } from "fastify";

export async function authMiddleware(roleToVerify: string) {
  async function jwtVerify(request: FastifyRequest, reply: FastifyReply) {
    try {
      await request.jwtVerify({ onlyCookie: true });
    } catch (e) {
      reply.status(401).send({ message: "Autenticação necessaria." });
    }
  }

  async function jwtRoleVerify(request: FastifyRequest, reply: FastifyReply) {
    try {
      await request.jwtVerify({ onlyCookie: true });

      const { role } = request.user as { role: string };

      if (role != roleToVerify) throw new Error();
    } catch (e) {
      reply.status(401).send({ message: "Sem autorização." });
    }
  }

  return {
    jwtVerify,
    jwtRoleVerify,
  };
}
