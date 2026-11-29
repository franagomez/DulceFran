// Catálogo de productos de DulceFran.
// Antes vivía en localStorage; ahora cada función habla con el backend
// real (FastAPI). Lectura es pública; crear/editar/eliminar requieren
// estar logeada como Administrador o Vendedor (el backend lo valida con
// el JWT guardado).
import { peticion, ErrorAPI } from "./api";

export function formatoPrecio(valor) {
  return `$${Number(valor).toLocaleString("es-CL")}`;
}

export async function obtenerProductos() {
  return peticion("/productos/", { conAuth: false });
}

export async function obtenerProductoPorCodigo(codigo) {
  try {
    return await peticion(`/productos/${encodeURIComponent(codigo)}`, { conAuth: false });
  } catch (error) {
    if (error instanceof ErrorAPI && error.status === 404) return undefined;
    throw error;
  }
}

export async function agregarProducto(datos) {
  try {
    await peticion("/productos/", { method: "POST", body: datos });
    return { ok: true };
  } catch (error) {
    if (error instanceof ErrorAPI) return { ok: false, mensaje: error.message };
    return { ok: false, mensaje: "No se pudo conectar con el servidor." };
  }
}

export async function editarProducto(codigoOriginal, datosNuevos) {
  try {
    await peticion(`/productos/${encodeURIComponent(codigoOriginal)}`, {
      method: "PUT",
      body: datosNuevos,
    });
    return { ok: true };
  } catch (error) {
    if (error instanceof ErrorAPI) return { ok: false, mensaje: error.message };
    return { ok: false, mensaje: "No se pudo conectar con el servidor." };
  }
}

export async function eliminarProducto(codigo) {
  await peticion(`/productos/${encodeURIComponent(codigo)}`, { method: "DELETE" });
}
