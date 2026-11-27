// Guarda un valor (objeto o arreglo) convertido a texto JSON en el LocalStorage del navegador
export const guardarDatos = async (clave, valor) => {
  window.localStorage.setItem(clave, JSON.stringify(valor));
};

// Obtiene los datos guardados en LocalStorage por clave y los convierte desde JSON
export const obtenerDatos = async (clave) => {
  const dato = window.localStorage.getItem(clave);
  return dato !== null ? JSON.parse(dato) : null;
};

// Elimina un dato del LocalStorage usando su clave
export const eliminarDato = async (clave) => {
  window.localStorage.removeItem(clave);
};
