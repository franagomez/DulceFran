import { NavLink } from "react-router";
import { totalUnidadesCarrito } from "../data/carrito";

export function Header({ carrito, sesion, cerrarSesion }) {
  const totalCarrito = totalUnidadesCarrito(carrito);
  const esStaff = sesion && (sesion.rol === "Administrador" || sesion.rol === "Vendedor");

  return (
    <header>
      <nav
        className="navbar navbar-expand-lg navbar-light"
        style={{ background: "var(--df-cream)", borderBottom: "1px solid rgba(91,58,51,0.08)" }}
      >
        <div className="container">
          <NavLink className="navbar-brand df-brand d-flex align-items-center gap-2" to="/">
            <span className="df-logo-mark" aria-hidden="true"></span>
            DulceFran
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menuPrincipal"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="menuPrincipal">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">Inicio</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/productos">Productos</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/nosotros">Nosotros</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/blog">Blog</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/contacto">Contacto</NavLink>
              </li>

              {esStaff && (
                <li className="nav-item">
                  <NavLink className="nav-link fw-bold" to="/admin" style={{ color: "var(--df-accent)" }}>
                    Admin
                  </NavLink>
                </li>
              )}

              {sesion ? (
                <>
                  <li className="nav-item">
                    <span className="nav-link">Hola, {sesion.nombre}</span>
                  </li>
                  <li className="nav-item">
                    <button className="btn btn-link nav-link" onClick={cerrarSesion}>
                      Cerrar sesión
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/login">Iniciar sesión</NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/registro">Registrarse</NavLink>
                  </li>
                </>
              )}

              <li className="nav-item">
                <NavLink className="nav-link fw-semibold" to="/carrito">
                  Carrito ({totalCarrito})
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
