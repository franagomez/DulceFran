import { useState } from "react";
import { useNavigate, NavLink } from "react-router";
import { registrarUsuario } from "../data/usuarios";
import { esCorreoValido, esContrasenaValida, esLargoValido } from "../data/validaciones";

const REGIONES = [
  "Arica y Parinacota", "Tarapacá", "Antofagasta", "Atacama", "Coquimbo",
  "Valparaíso", "Metropolitana", "O'Higgins", "Maule", "Ñuble", "Biobío",
  "La Araucanía", "Los Ríos", "Los Lagos", "Aysén", "Magallanes",
];

// Sugerencias para el campo comuna (datalist): no restringe, solo ayuda a
// autocompletar las comunas más comunes de la Región Metropolitana, donde
// opera la mayoría de nuestras clientas.
const COMUNAS_SUGERIDAS = [
  "Santiago", "Providencia", "Las Condes", "Ñuñoa", "La Florida",
  "Maipú", "Puente Alto", "San Miguel", "Vitacura", "La Reina",
  "Macul", "Peñalolén", "Independencia", "Recoleta", "Quilicura",
];

export function Registro() {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [telefono, setTelefono] = useState("");
  const [region, setRegion] = useState("");
  const [comuna, setComuna] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [esError, setEsError] = useState(false);
  const [errores, setErrores] = useState({});

  const [enviando, setEnviando] = useState(false);

  async function manejarEnvio(e) {
    e.preventDefault();

    const erroresCampos = {
      nombre: esLargoValido(nombre, 3, 100) ? "" : "El nombre debe tener entre 3 y 100 caracteres.",
      correo: esCorreoValido(correo) ? "" : "Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com",
      contrasena: esContrasenaValida(contrasena) ? "" : "La contraseña debe tener entre 4 y 10 caracteres.",
      confirmar: confirmar === contrasena ? "" : "Las contraseñas no coinciden.",
      region: region ? "" : "Selecciona una región.",
      comuna: esLargoValido(comuna, 2, 100) ? "" : "Ingresa una comuna válida.",
    };
    setErrores(erroresCampos);
    if (Object.values(erroresCampos).some(Boolean)) {
      setEsError(true);
      setMensaje("Revisa los campos marcados en rojo.");
      return;
    }

    setMensaje("");
    setEnviando(true);
    const resultado = await registrarUsuario({
      nombre: nombre.trim(),
      correo: correo.trim(),
      contrasena,
      telefono: telefono.trim(),
      region,
      comuna: comuna.trim(),
    });
    setEnviando(false);

    if (resultado.ok) {
      setEsError(false);
      setErrores({});
      setMensaje("¡Cuenta creada! Ya puedes iniciar sesión.");
      setTimeout(() => navigate("/login"), 1500);
    } else {
      setEsError(true);
      setMensaje(resultado.mensaje);
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: "500px" }}>
      <h1 className="mb-4">Crear cuenta</h1>

      <form onSubmit={manejarEnvio}>
        <div className="mb-3">
          <label htmlFor="registro-nombre" className="form-label">Nombre</label>
          <input
            id="registro-nombre"
            name="name"
            autoComplete="name"
            className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="registro-correo" className="form-label">Correo</label>
          <input
            id="registro-correo"
            name="email"
            type="email"
            autoComplete="email"
            className={`form-control ${errores.correo ? "is-invalid" : ""}`}
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="registro-contrasena" className="form-label">Contraseña</label>
          <input
            id="registro-contrasena"
            name="new-password"
            type="password"
            autoComplete="new-password"
            className={`form-control ${errores.contrasena ? "is-invalid" : ""}`}
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
          />
          {errores.contrasena && <div className="invalid-feedback">{errores.contrasena}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="registro-confirmar" className="form-label">Confirmar contraseña</label>
          <input
            id="registro-confirmar"
            name="confirmar-password"
            type="password"
            autoComplete="new-password"
            className={`form-control ${errores.confirmar ? "is-invalid" : ""}`}
            value={confirmar}
            onChange={(e) => setConfirmar(e.target.value)}
          />
          {errores.confirmar && <div className="invalid-feedback">{errores.confirmar}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="registro-telefono" className="form-label">Teléfono (opcional)</label>
          <input
            id="registro-telefono"
            name="tel"
            type="tel"
            autoComplete="tel"
            className="form-control"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="registro-region" className="form-label">Región</label>
          <select
            id="registro-region"
            name="address-level1"
            autoComplete="address-level1"
            className={`form-select ${errores.region ? "is-invalid" : ""}`}
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            <option value="">Selecciona tu región</option>
            {REGIONES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          {errores.region && <div className="invalid-feedback">{errores.region}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="registro-comuna" className="form-label">Comuna</label>
          <input
            id="registro-comuna"
            name="address-level2"
            autoComplete="address-level2"
            list="lista-comunas"
            className={`form-control ${errores.comuna ? "is-invalid" : ""}`}
            value={comuna}
            onChange={(e) => setComuna(e.target.value)}
          />
          <datalist id="lista-comunas">
            {COMUNAS_SUGERIDAS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          {errores.comuna && <div className="invalid-feedback">{errores.comuna}</div>}
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
          {enviando ? "Creando cuenta..." : "Registrarme"}
        </button>

        {mensaje && (
          <p className={`mt-3 ${esError ? "text-danger" : "text-success"}`}>{mensaje}</p>
        )}
      </form>

      <p className="mt-3 text-center">
        ¿Ya tienes cuenta? <NavLink to="/login">Inicia sesión</NavLink>
      </p>
    </div>
  );
}