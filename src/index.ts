import express from "express";
import vehiclesRouter from "./routes/vehicles";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/", vehiclesRouter);

app.get("/", (req, res) => {
  res.json({ message: "API de Gestión de Vehículos - activa" });
});

app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
});
