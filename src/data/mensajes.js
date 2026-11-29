// Formulario de contacto de DulceFran.
// Antes solo mostraba un mensaje de éxito local; ahora el mensaje se
// guarda de verdad en el backend (tabla MensajeContacto), para que el
// panel de Administrador/Vendedor pueda revisarlos después.
import { peticion, ErrorAPI } from "./api";

export async function enviarMensaje(datos) {
  try {
    await peticion("/mensajes/", { method: "POST", body: datos, conAuth: false });
    return { ok: true };
  } catch (error) {
    if (error instanceof ErrorAPI) return { ok: false, mensaje: error.message };
    return { ok: false, mensaje: "No se pudo conectar con el servidor." };
  }
}

export async function obtenerMensajes() {
  return peticion("/mensajes/");
}
