// Usuarias y sesión de DulceFran.
// Antes todo vivía en localStorage; ahora cada función habla con el
// backend real (FastAPI + JWT). La sesión (token + datos de la usuaria)
// se guarda en localStorage para que sobreviva a recargas de página.
import { peticion, guardarSesion, borrarSesion, obtenerSesionGuardada, ErrorAPI } from "./api";

export function obtenerSesion() {
  return obtenerSesionGuardada();
}

export function cerrarSesion() {
  borrarSesion();
}

// Intenta iniciar sesión contra el backend. Devuelve { ok, mensaje, sesion }
export async function iniciarSesion(correo, contrasena) {
  try {
    const respuesta = await peticion("/auth/login", {
      method: "POST",
      body: { correo, contrasena },
      conAuth: false,
    });
    guardarSesion(respuesta.token, respuesta.usuario);
    return { ok: true, sesion: respuesta.usuario };
  } catch (error) {
    if (error instanceof ErrorAPI) {
      return { ok: false, mensaje: error.message };
    }
    return { ok: false, mensaje: "No se pudo conectar con el servidor." };
  }
}

// Registro público: siempre crea la cuenta con rol Cliente.
// Devuelve { ok, mensaje }
export async function registrarUsuario(datos) {
  try {
    await peticion("/auth/registro", {
      method: "POST",
      body: datos,
      conAuth: false,
    });
    return { ok: true };
  } catch (error) {
    if (error instanceof ErrorAPI) {
      return { ok: false, mensaje: error.message };
    }
    return { ok: false, mensaje: "No se pudo conectar con el servidor." };
  }
}

// --- Funciones usadas por el panel de Administrador (requieren JWT) ---

export async function obtenerUsuarios() {
  return peticion("/usuarios/");
}

export async function agregarUsuarioAdmin(datos) {
  try {
    await peticion("/usuarios/", { method: "POST", body: datos });
    return { ok: true };
  } catch (error) {
    if (error instanceof ErrorAPI) return { ok: false, mensaje: error.message };
    return { ok: false, mensaje: "No se pudo conectar con el servidor." };
  }
}

export async function editarUsuarioAdmin(correoOriginal, datosNuevos) {
  try {
    await peticion(`/usuarios/${encodeURIComponent(correoOriginal)}`, {
      method: "PUT",
      body: datosNuevos,
    });
    return { ok: true };
  } catch (error) {
    if (error instanceof ErrorAPI) return { ok: false, mensaje: error.message };
    return { ok: false, mensaje: "No se pudo conectar con el servidor." };
  }
}

export async function eliminarUsuario(correo) {
  await peticion(`/usuarios/${encodeURIComponent(correo)}`, { method: "DELETE" });
}
