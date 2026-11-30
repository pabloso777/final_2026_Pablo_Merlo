export default class ListarZonas {
  constructor(zonasDAO) {
    this.zonasDAO = zonasDAO;
  }

  async ejecutar() {
    return this.zonasDAO.obtenerTodas();
  }
}
