import {
  obtenerTodos,
  obtenerPorId,
  insertar,
  actualizar,
  eliminar,
} from '../repositories/usuariosRepository';

// Valida que el usuario tenga nombre y una edad numérica mayor a 0
export const validarUsuario = (usuario) => {
  if (!usuario.nombre || usuario.nombre.trim() === '') {
    return 'El nombre es obligatorio';
  }

  const edadNum = Number(usuario.edad);
  if (!usuario.edad || isNaN(edadNum) || edadNum <= 0) {
    return 'La edad debe ser un número mayor a 0';
  }

  return null;
};

// Obtiene la lista de usuarios desde SQLite
export const obtenerUsuarios = async () => {
  return await obtenerTodos();
};

// Obtiene un usuario específico por su id
export const obtenerUsuariosId = async (id) => {
  return await obtenerPorId(id);
};

// Valida los datos y guarda el usuario en SQLite
export const agregarUsuario = async (datos) => {
  const error = validarUsuario(datos);
  if (error !== null) {
    throw new Error(error);
  }

  await insertar(datos.nombre.trim(), Number(datos.edad));
};

// Valida los datos y actualiza el usuario en SQLite
export const actualizarUsuario = async (datos) => {
  const error = validarUsuario(datos);
  if (error !== null) {
    throw new Error(error);
  }

  await actualizar(datos.id, datos.nombre.trim(), Number(datos.edad));
};

// Elimina un usuario de SQLite por su id
export const eliminarUsuario = async (id) => {
  await eliminar(id);
};
