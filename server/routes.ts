import type { Express } from "express";
import { createServer, type Server } from "http";
import connectDatabase from "./config/database";
import routes from "./routes/index";
import { errorHandler } from "./middleware/errorHandler";

export async function registerRoutes(app: Express): Promise<Server> {
  await connectDatabase();
  
  app.use("/api", routes);
  
  app.use(errorHandler);

  const server = createServer(app);
  return server;
}
