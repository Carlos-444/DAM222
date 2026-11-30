import { inicializarBD } from '../database/database';

// Obtiene todos los registros de la tabla usuarios
export const obtenerTodos = async () => {
  try {
    const db = await inicializarBD();
    const resultado = await db.getAllAsync('SELECT * FROM usuarios ORDER BY id DESC');
    console.log('Usuarios obtenidos:', resultado);
    return resultado;
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    return [];
  }
};

// Obtiene un usuario por su id usando consulta SQL parametrizada
export const obtenerPorId = async (id) => {
  try {
    const db = await inicializarBD();
    return await db.getFirstAsync('SELECT * FROM usuarios WHERE id = ?', [Number(id)]);
  } catch (error) {
    console.error('Error al obtener usuario por id:', error);
    return null;
  }
};

// Inserta un nuevo usuario usando consulta SQL parametrizada
export const insertar = async (nombre, edad) => {
  try {
    const db = await inicializarBD();
    const resultado = await db.runAsync(
      'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
      [nombre, edad]
    );
    console.log('Usuario insertado, id:', resultado.lastInsertRowId);
    return resultado;
  } catch (error) {
    console.error('Error al insertar usuario:', error);
    throw error;
  }
};

// Actualiza un usuario existente por id usando consulta SQL parametrizada
export const actualizar = async (id, nombre, edad) => {
  try {
    const db = await inicializarBD();
    const resultado = await db.runAsync(
      'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
      [nombre, edad, Number(id)]
    );
    console.log('Usuario actualizado, cambios:', resultado.changes);
    return resultado;
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    throw error;
  }
};

// Elimina un usuario por id usando consulta SQL parametrizada
export const eliminar = async (id) => {
  try {
    const db = await inicializarBD();
    const resultado = await db.runAsync('DELETE FROM usuarios WHERE id = ?', [Number(id)]);
    console.log('Usuario eliminado, cambios:', resultado.changes);
    return resultado;
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    throw error;
  }
};
