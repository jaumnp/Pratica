import type { FastifyInstance } from "fastify/types/instance.js";
import { AuthMemory } from "../../repository/in-memory/auth.memory-repository.js";
import { AuthServices } from "../../services/auth/auth.services.js";
import { AuthController } from "../../controllers/auth/auth.controller.js";

export async function registerRoute(app: FastifyInstance) {
  const repository = new AuthMemory();
  const services = new AuthServices(repository);
  const controller = new AuthController(services);

  app.post("/account-create", controller.register);
}
