export default class ListarDrones {
  constructor(dronesDAO) {
    this.dronesDAO = dronesDAO;
  }

  async ejecutar() {
    return this.dronesDAO.obtenerTodos();
  }
}
