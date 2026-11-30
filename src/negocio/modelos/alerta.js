export default class Alerta {
  constructor(zona, distanciaGPS, altura) {
    this.idZona = zona.idZona;
    this.nombre = zona.nombre;
    this.distanciaGPS = distanciaGPS;
    this.altura = altura;
  }
}
