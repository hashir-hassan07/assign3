import "dotenv/config";
import cors from "cors";
import express from "express";
import { AppDataSource, initializeDatabase } from "./config/dataSource.js";
import routes from "./routes/index.js";

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET must be set before the API can start.");
}

const app = express();
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_request, response) => response.json({ status: "ok" }));
app.use("/api", routes);

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ message: "Something went wrong on our end." });
});

const port = Number(process.env.PORT) || 4000;
await initializeDatabase();
app.listen(port, () => console.log(`Common Goods API listening on http://localhost:${port}`));

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, async () => {
    await AppDataSource.destroy();
    process.exit(0);
  });
}
