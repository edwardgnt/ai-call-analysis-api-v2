import express from "express";
import type { Express } from "express";

export function createApp(): Express {
  const app = express();

  app.use((req, _res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
  });

  app.use(express.json());

  app.get("/health", (req, res) => {
    res.status(200).json({
      status: "ok",
    });
  });

  return app;
}
