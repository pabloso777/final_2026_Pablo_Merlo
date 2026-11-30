const FORMATO_ID = /^[a-zA-Z0-9]{6}$/;

const enRango = (valor, minimo, maximo = Infinity) =>
  Number.isFinite(valor) && valor >= minimo && valor <= maximo;

export default class Dron {
  constructor({ id, latitud, longitud, altura }) {
    this.id = id;
    this.latitud = latitud;
    this.longitud = longitud;
    this.altura = altura;
    this.fechaActualizacion = new Date();
  }

  static validar(datos) {
    const { id, latitud, longitud, altura } = datos ?? {};

    return (
      typeof id === "string" &&
      FORMATO_ID.test(id) &&
      enRango(latitud, -90, 90) &&
      enRango(longitud, -180, 180) &&
      enRango(altura, 0)
    );
  }
}
