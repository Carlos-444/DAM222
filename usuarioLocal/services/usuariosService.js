import { guardarDatos, obtenerDatos } from "../Storage/localStorage";

const CLAVE = "usuarios";

// Valida que el usuario tenga nombre y una edad numérica válida
export const validarUsuario = (usuario) => {
  if (!usuario.nombre || usuario.nombre.trim() === "") {
    return "El nombre es obligatorio";
  }

  const edadNum = Number(usuario.edad);
  if (!usuario.edad || isNaN(edadNum) || edadNum <= 0) {
    return "La edad debe ser un número mayor a 0";
  }

  return null;
};

// Obtiene todos los usuarios guardados 
export const obtenerUsuarios = async () => {
  const usuarios = await obtenerDatos(CLAVE);
  if (usuarios === null) {
    return [];
  }
  return usuarios;
};

// Busca y devuelve un usuario específico por su id
export const obtenerUsuariosId = async (id) => {
  const usuarios = await obtenerUsuarios();

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].id === id) {
      return usuarios[i];
    }
  }
  return null;
};

// Valida, genera un id único y guarda un nuevo usuario en la lista
export const agregarUsuario = async (datos) => {
  const usuarios = await obtenerUsuarios();

  const error = validarUsuario(datos);
  if (error != null) {
    throw new Error(error);
  }

  const nuevoUsuario = {
    id: Date.now().toString(),
    nombre: datos.nombre.trim(),
    edad: Number(datos.edad),
  };

  usuarios.push(nuevoUsuario);
  await guardarDatos(CLAVE, usuarios);
};

// Valida y reemplaza los datos del usuario que coincida con datos.id
export const actualizarUsuario = async (datos) => {
  const usuarios = await obtenerUsuarios();

  const error = validarUsuario(datos);
  if (error != null) {
    throw new Error(error);
  }

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].id === datos.id) {
      usuarios[i] = {
        ...usuarios[i],
        nombre: datos.nombre.trim(),
        edad: Number(datos.edad),
      };
    }
  }
  await guardarDatos(CLAVE, usuarios);
};

// Crea una nueva lista excluyendo al usuario con el id indicado y la guarda
export const eliminarUsuario = async (id) => {
  const usuarios = await obtenerUsuarios();
  const nuevaLista = [];

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].id !== id) {
      nuevaLista.push(usuarios[i]);
    }
  }
  await guardarDatos(CLAVE, nuevaLista);
};
