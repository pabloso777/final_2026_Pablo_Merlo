import config from "../config.js";
import DronesMemoriaDAO from "../persistencia/daos/dronesMemoriaDAO.js";
import ZonasMemoriaDAO from "../persistencia/daos/zonasMemoriaDAO.js";

const crearDAOs = (persistencia) => {
  switch (persistencia) {
    case "MEMORIA":
      return { dronesDAO: new DronesMemoriaDAO(), zonasDAO: new ZonasMemoriaDAO() };
    default:
      throw new Error(`Persistencia no soportada: ${persistencia}`);
  }
};

const { dronesDAO, zonasDAO } = crearDAOs(config.PERSISTENCIA);

export default class DAOFactory {
  static getDronesDAO() {
    return dronesDAO;
  }

  static getZonasDAO() {
    return zonasDAO;
  }
}
