import express from "express";
import dronesRouter from "./presentacion/routers/dronesRouter.js";
import zonasRouter from "./presentacion/routers/zonasRouter.js";

export default class Server {
  constructor(puerto) {
    this.puerto = puerto;
    this.app = express();
  }

  start() {
    this.app.use(express.json());

    this.app.use("/drones", dronesRouter());
    this.app.use("/zonas", zonasRouter());

    this.app.use((req, res) => {
      res.status(404).json({ error: `Ruta ${req.method} ${req.originalUrl} no encontrada` });
    });

    this.app.use((error, req, res, next) => {
      if (error.type === "entity.parse.failed") {
        return res.status(400).json({ guardado: false });
      }
      res.status(error.status ?? 500).json({ error: error.message });
    });

    this.app.listen(this.puerto, (error) => {
      if (error) {
        return console.log(`Error al iniciar el servidor: ${error.message}`);
      }
      console.log(`Servidor escuchando en http://localhost:${this.puerto}`);
    });
  }
}
