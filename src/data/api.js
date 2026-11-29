// Capa de comunicación con el backend (FastAPI) de DulceFran.
// Centraliza la URL base, el manejo del token JWT y el fetch con
// Authorization, para que el resto de los archivos de src/data/*.js no
// tengan que repetir esta lógica.

export const BASE_URL = "http://127.0.0.1:8000/api/v1";

const CLAVE_TOKEN = "dulcefran_token";
const CLAVE_SESION = "dulcefran_sesion";

// --- Manejo del token JWT (persistencia de sesión) ---
// Se guarda en localStorage para que la sesión sobreviva a recargas de
// página (y a cerrar y volver a abrir el navegador).

export function guardarSesion(token, usuario) {
  localStorage.setItem(CLAVE_TOKEN, token);
  localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
}

export function borrarSesion() {
  localStorage.removeItem(CLAVE_TOKEN);
  localStorage.removeItem(CLAVE_SESION);
}

export function obtenerToken() {
  return localStorage.getItem(CLAVE_TOKEN);
}

// Decodifica el "payload" del JWT (sin verificar la firma - eso lo hace el
// backend) solo para leer su fecha de expiración y así poder cerrar la
// sesión en el frontend si el token ya venció, sin esperar a que el
// backend responda 401.
function decodificarPayloadJWT(token) {
  try {
    const payload = token.split(".")[1];
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function tokenEsValido(token) {
  if (!token) return false;
  const payload = decodificarPayloadJWT(token);
  if (!payload || !payload.exp) return false;
  const ahoraEnSegundos = Date.now() / 1000;
  return payload.exp > ahoraEnSegundos;
}

// Lee la sesión guardada en localStorage, pero solo si el token todavía es
// válido (no ha expirado). Si expiró, limpia todo y devuelve null: así la
// restricción de acceso del frontend queda ligada a un JWT realmente
// vigente, no solo a "había algo guardado".
export function obtenerSesionGuardada() {
  const token = obtenerToken();
  if (!tokenEsValido(token)) {
    borrarSesion();
    return null;
  }
  const guardado = localStorage.getItem(CLAVE_SESION);
  return guardado ? JSON.parse(guardado) : null;
}

// Error personalizado para poder mostrar el mensaje que manda el backend
// (campo "detail" de FastAPI) en vez de un error genérico.
export class ErrorAPI extends Error {
  constructor(mensaje, status) {
    super(mensaje);
    this.status = status;
  }
}

// Wrapper de fetch: arma la URL, agrega Content-Type y Authorization
// (si hay token guardado), y convierte errores HTTP en ErrorAPI con el
// mensaje que haya mandado el backend.
export async function peticion(ruta, { method = "GET", body, conAuth = true } = {}) {
  const headers = { "Content-Type": "application/json" };

  if (conAuth) {
    const token = obtenerToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const respuesta = await fetch(`${BASE_URL}${ruta}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // 204 No Content (DELETE exitoso): no hay body que parsear.
  if (respuesta.status === 204) return null;

  let datos = null;
  try {
    datos = await respuesta.json();
  } catch {
    datos = null;
  }

  if (!respuesta.ok) {
    const detalle = datos?.detail;
    const mensaje = Array.isArray(detalle)
      ? detalle.map((d) => d.msg).join(" / ")
      : detalle || "Ocurrió un error al conectar con el servidor.";
    throw new ErrorAPI(mensaje, respuesta.status);
  }

  return datos;
}
