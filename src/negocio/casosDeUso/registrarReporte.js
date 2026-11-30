import Dron from "../modelos/dron.js";
import Alerta from "../modelos/alerta.js";
import distanciaGPS from "../utils/distanciaGPS.js";

const DISTANCIA_ALERTA = 120;

export default class RegistrarReporte {
  constructor(dronesDAO, zonasDAO) {
    this.dronesDAO = dronesDAO;
    this.zonasDAO = zonasDAO;
  }

  async ejecutar(datos) {
    if (!Dron.validar(datos)) {
      return { guardado: false };
    }

    const dron = new Dron(datos);
    const existente = await this.dronesDAO.obtenerPorId(dron.id);

    if (existente) {
      const { latitud, longitud, altura, fechaActualizacion } = dron;
      await this.dronesDAO.actualizar(dron.id, { latitud, longitud, altura, fechaActualizacion });
    } else {
      await this.dronesDAO.guardar(dron);
    }

    const zonas = await this.zonasDAO.obtenerTodas();

    return { guardado: true, creado: !existente, alerta: this.detectarAlerta(dron, zonas) };
  }

  detectarAlerta(dron, zonas) {
    const [masCercana] = zonas
      .map((zona) => ({
        zona,
        distancia: distanciaGPS(dron.latitud, dron.longitud, zona.latitud, zona.longitud),
      }))
      .filter(({ zona, distancia }) => distancia < DISTANCIA_ALERTA && dron.altura < zona.alturaMaxima)
      .sort((a, b) => a.distancia - b.distancia);

    return masCercana ? new Alerta(masCercana.zona, masCercana.distancia, dron.altura) : null;
  }
}
