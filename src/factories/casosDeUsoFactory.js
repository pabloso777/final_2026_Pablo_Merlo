import DAOFactory from "./daoFactory.js";
import RegistrarReporte from "../negocio/casosDeUso/registrarReporte.js";
import ListarDrones from "../negocio/casosDeUso/listarDrones.js";
import ListarZonas from "../negocio/casosDeUso/listarZonas.js";

export default class CasosDeUsoFactory {
  static getRegistrarReporte() {
    return new RegistrarReporte(DAOFactory.getDronesDAO(), DAOFactory.getZonasDAO());
  }

  static getListarDrones() {
    return new ListarDrones(DAOFactory.getDronesDAO());
  }

  static getListarZonas() {
    return new ListarZonas(DAOFactory.getZonasDAO());
  }
}
