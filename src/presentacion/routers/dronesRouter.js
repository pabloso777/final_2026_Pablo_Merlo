import { Router } from "express";
import CasosDeUsoFactory from "../../factories/casosDeUsoFactory.js";
import DronesControlador from "../controladores/dronesControlador.js";

const dronesRouter = () => {
  const router = Router();
  const controlador = new DronesControlador(
    CasosDeUsoFactory.getRegistrarReporte(),
    CasosDeUsoFactory.getListarDrones()
  );

  router.get("/", controlador.listar);
  router.post("/", controlador.registrar);

  return router;
};

export default dronesRouter;
