export class Nodo {
  constructor(valor) {
    this.valor = valor; // Guarda el valor de nodo independientemente de si es un número o un operador
    this.izq = null; 
    this.der = null;
  }
}
