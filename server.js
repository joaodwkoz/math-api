import express from "express";
import { PORT } from "./src/config/config.js";

const app = express();

app.listen(PORT, () => {
  console.log(`Server running at port ${PORT}.`);
});
