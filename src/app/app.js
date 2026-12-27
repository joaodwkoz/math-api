import express from "express";
import { router } from "./routes/routes.js";

export const app = express();

app.use(router);
