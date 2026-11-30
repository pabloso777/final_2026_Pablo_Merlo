export default class DronesMemoriaDAO {
  constructor() {
    this.drones = [];
  }

  async obtenerTodos() {
    return this.drones.map((dron) => ({ ...dron }));
  }

  async obtenerPorId(id) {
    const dron = this.drones.find((d) => d.id === id);
    return dron ? { ...dron } : null;
  }

  async guardar(dron) {
    this.drones.push({ ...dron });
    return { ...dron };
  }

  async actualizar(id, cambios) {
    const dron = this.drones.find((d) => d.id === id);

    if (!dron) {
      return null;
    }

    Object.assign(dron, cambios);
    return { ...dron };
  }
}
