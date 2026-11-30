export default class ZonasControlador {
  constructor(listarZonas) {
    this.listarZonas = listarZonas;
  }

  listar = async (req, res) => {
    const zonas = await this.listarZonas.ejecutar();
    res.status(200).json(zonas);
  };
}
