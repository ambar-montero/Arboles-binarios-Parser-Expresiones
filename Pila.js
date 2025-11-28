export class Pila {
  constructor() {
    this.datos = [];
    this.tope = 0; // Indica la ubicación del siguiente lugar libre en la pila
  }

  guardar(x) {  // Metodo para agregar elementos a la pila
    this.datos[this.tope] = x; // Coloca el elemento en la posición tope
    this.tope++; // Mueve el tope al siguiente lugar libre 
  }

  sacar() {  // Método para quitar y devolver el ultimo elemento que fue agregado
    this.tope--; // Retrocede el tope al elemento anterior
    return this.datos[this.tope]; // Regresa el elemento que estabá en el tope
  }

  vacia() { // Me permite saber si no hay elementos en la pila
    return this.tope === 0; // Si tope es 0 significa que no hay mas elementos
  }
}
