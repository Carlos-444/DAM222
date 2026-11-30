import * as SQLite from 'expo-sqlite';

let db = null;

// Abre la conexión con la base de datos local y crea la tabla si no existe
export const inicializarBD = async () => {
  try {
    if (!db) {
      db = await SQLite.openDatabaseAsync('usuarios.db');
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS usuarios (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          nombre TEXT NOT NULL,
          edad INTEGER NOT NULL
        );
      `);
      console.log('Base de datos inicializada correctamente');
    }
    return db;
  } catch (error) {
    console.error('Error al inicializar la base de datos:', error);
    throw error;
  }
};
