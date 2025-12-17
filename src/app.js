import express from "express";
import mocksRouter from "./routes/mocks.router.js";
import { connectMongo } from "./config/mongo.js";

const app = express();
const PORT = 8080;

app.use(express.json());
connectMongo();

app.use("/api/mocks", mocksRouter);

app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en puerto ${PORT}`);
});
