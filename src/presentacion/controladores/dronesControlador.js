export default class DronesControlador {
  constructor(registrarReporte, listarDrones) {
    this.registrarReporte = registrarReporte;
    this.listarDrones = listarDrones;
  }

  registrar = async (req, res) => {
    const { guardado, creado, alerta } = await this.registrarReporte.ejecutar(req.body);

    if (!guardado) {
      return res.status(400).json({ guardado });
    }

    res.status(creado ? 201 : 200).json({ guardado, alerta });
  };

  listar = async (req, res) => {
    const drones = await this.listarDrones.ejecutar();
    res.status(200).json(drones);
  };
}
