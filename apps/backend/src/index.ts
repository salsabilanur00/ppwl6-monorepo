import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { swagger } from "@elysiajs/swagger";
import { prisma } from "../prisma/db";

import type { ApiResponse, HealthCheck, User } from "shared";

const app = new Elysia();

app
  .use(
    cors({
      origin: [
        "http://localhost:5173",
        "http://localhost:5174"
      ]
    })
  )
  .use(swagger())

  // health check
  .get("/", (): ApiResponse<HealthCheck> => {
    return {
      data: { status: "ok" },
      message: "server running"
    };
  })

  // users endpoint
  .get("/users", async (): Promise<ApiResponse<User[]>> => {
    const users = await prisma.user.findMany();

    return {
      data: users,
      message: "User list retrieved"
    };
  });

app.listen(3000);

console.log(`🦊 Backend → http://localhost:${app.server?.port}`);
console.log(`📖 Swagger → http://localhost:${app.server?.port}/swagger`);

export type App = typeof app;