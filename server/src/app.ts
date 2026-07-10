import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import vaultRoutes from "./routes/vault.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
	res.send("Secure Vault API");
});

app.use("/auth", authRoutes);
app.use("/vaults", vaultRoutes);

// Always register the error middleware last.
app.use(errorMiddleware);

export default app;
