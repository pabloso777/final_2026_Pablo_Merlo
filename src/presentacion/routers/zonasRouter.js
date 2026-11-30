import { Router } from "express";
import CasosDeUsoFactory from "../../factories/casosDeUsoFactory.js";
import ZonasControlador from "../controladores/zonasControlador.js";

const zonasRouter = () => {
  const router = Router();
  const controlador = new ZonasControlador(CasosDeUsoFactory.getListarZonas());

  router.get("/", controlador.listar);

  return router;
};

export default zonasRouter;
