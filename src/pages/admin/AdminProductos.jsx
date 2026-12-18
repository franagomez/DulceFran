import { useState } from "react";
import {
  formatoPrecio,
  agregarProducto,
  editarProducto,
  eliminarProducto,
} from "../../data/productos";

const CATEGORIAS = [
  "Sabores Clásicos",
  "Sabores Premium",
  "Sabores con Relleno",
  "Packs y Combos",
  "Extras y Personalización",
];

const PRODUCTO_VACIO = {
  codigo: "",
  nombre: "",
  categoria: "",
  descripcion: "",
  precio: "",
  stock: "",
  stockCritico: "",
};

export function AdminProductos({ sesion, productos, recargarProductos }) {
  const esSoloLectura = sesion.rol !== "Administrador";

  const [codigoOriginal, setCodigoOriginal] = useState("");
  const [form, setForm] = useState(PRODUCTO_VACIO);
  const [mensaje, setMensaje] = useState("");
  const [esError, setEsError] = useState(false);
  const [errores, setErrores] = useState({});

  function actualizarCampo(campo, valor) {
    setForm((actual) => ({ ...actual, [campo]: valor }));
  }

  function cargarEnFormulario(producto) {
    setErrores({});
    setCodigoOriginal(producto.codigo);
    setForm({
      codigo: producto.codigo,
      nombre: producto.nombre,
      categoria: producto.categoria,
      descripcion: producto.descripcion || "",
      precio: producto.precio,
      stock: producto.stock,
      stockCritico: producto.stockCritico,
    });
  }

  function limpiarFormulario() {
    setCodigoOriginal("");
    setForm(PRODUCTO_VACIO);
    setErrores({});
  }

  async function manejarEliminar(codigo) {
    if (!window.confirm("¿Eliminar este producto del catálogo?")) return;
    try {
      await eliminarProducto(codigo);
      await recargarProductos();
    } catch {
      setEsError(true);
      setMensaje("No se pudo eliminar el producto (revisa tu sesión o el backend).");
    }
  }

  async function manejarEnvio(e) {
    e.preventDefault();

    const precio = Number(form.precio);
    const stock = Number(form.stock);
    const stockCritico = form.stockCritico === "" ? 0 : Number(form.stockCritico);

    const erroresCampos = {
      codigo:
        form.codigo.trim().length < 3 || form.codigo.trim().length > 10
          ? "El código debe tener entre 3 y 10 caracteres."
          : "",
      nombre:
        form.nombre.trim().length < 3 || form.nombre.trim().length > 100
          ? "El nombre debe tener entre 3 y 100 caracteres."
          : "",
      categoria: form.categoria ? "" : "Selecciona una categoría.",
      precio: isNaN(precio) || precio < 0 ? "Ingresa un precio válido (0 o más)." : "",
      stock: isNaN(stock) || stock < 0 ? "Ingresa un stock válido (0 o más)." : "",
    };
    setErrores(erroresCampos);
    if (Object.values(erroresCampos).some(Boolean)) {
      setEsError(true);
      setMensaje("Revisa los campos marcados en rojo.");
      return;
    }

    setMensaje("");

    const datosProducto = {
      codigo: form.codigo.trim(),
      nombre: form.nombre.trim(),
      categoria: form.categoria,
      descripcion: form.descripcion.trim(),
      precio,
      stock,
      stockCritico,
    };

    const resultado = codigoOriginal
      ? await editarProducto(codigoOriginal, datosProducto)
      : await agregarProducto(datosProducto);

    if (resultado.ok) {
      setEsError(false);
      setErrores({});
      setMensaje(codigoOriginal ? "Producto actualizado." : "Producto agregado.");
      limpiarFormulario();
      await recargarProductos();
    } else {
      setEsError(true);
      setMensaje(resultado.mensaje);
    }
  }

  return (
    <div>
      <h2 className="h4 mb-4">Productos</h2>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Stock crítico</th>
              {!esSoloLectura && <th>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {productos.map((p) => {
              const enAlerta = p.stock <= p.stockCritico;
              return (
                <tr key={p.codigo} className={enAlerta ? "table-warning" : ""}>
                  <td>{p.codigo}</td>
                  <td>{p.nombre}</td>
                  <td>{p.categoria}</td>
                  <td>{formatoPrecio(p.precio)}</td>
                  <td>{p.stock}{enAlerta ? " ⚠️" : ""}</td>
                  <td>{p.stockCritico}</td>
                  {!esSoloLectura && (
                    <td>
                      <button className="btn btn-outline-secondary btn-sm me-2" onClick={() => cargarEnFormulario(p)}>
                        Editar
                      </button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => manejarEliminar(p.codigo)}>
                        Eliminar
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {esSoloLectura ? (
        <p className="text-muted mt-3">Estás viendo este listado en modo solo lectura (rol Vendedor).</p>
      ) : (
        <form onSubmit={manejarEnvio} className="mt-4">
          <h3 className="h5">{codigoOriginal ? "Editar producto" : "Agregar producto"}</h3>

          <div className="row g-3">
            <div className="col-6 col-md-3">
              <label htmlFor="producto-codigo" className="form-label">Código</label>
              <input
                id="producto-codigo"
                name="codigo"
                className={`form-control ${errores.codigo ? "is-invalid" : ""}`}
                value={form.codigo}
                onChange={(e) => actualizarCampo("codigo", e.target.value)}
                disabled={!!codigoOriginal}
              />
              {errores.codigo && <div className="invalid-feedback">{errores.codigo}</div>}
            </div>
            <div className="col-6 col-md-5">
              <label htmlFor="producto-nombre" className="form-label">Nombre</label>
              <input
                id="producto-nombre"
                name="nombre"
                className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
                value={form.nombre}
                onChange={(e) => actualizarCampo("nombre", e.target.value)}
              />
              {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>
            <div className="col-6 col-md-4">
              <label htmlFor="producto-categoria" className="form-label">Categoría</label>
              <select
                id="producto-categoria"
                name="categoria"
                className={`form-select ${errores.categoria ? "is-invalid" : ""}`}
                value={form.categoria}
                onChange={(e) => actualizarCampo("categoria", e.target.value)}
              >
                <option value="">Selecciona</option>
                {CATEGORIAS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              {errores.categoria && <div className="invalid-feedback">{errores.categoria}</div>}
            </div>
            <div className="col-12">
              <label htmlFor="producto-descripcion" className="form-label">Descripción</label>
              <textarea
                id="producto-descripcion"
                name="descripcion"
                className="form-control"
                rows="2"
                value={form.descripcion}
                onChange={(e) => actualizarCampo("descripcion", e.target.value)}
              />
            </div>
            <div className="col-4">
              <label htmlFor="producto-precio" className="form-label">Precio</label>
              <input
                id="producto-precio"
                name="precio"
                type="number"
                className={`form-control ${errores.precio ? "is-invalid" : ""}`}
                value={form.precio}
                onChange={(e) => actualizarCampo("precio", e.target.value)}
              />
              {errores.precio && <div className="invalid-feedback">{errores.precio}</div>}
            </div>
            <div className="col-4">
              <label htmlFor="producto-stock" className="form-label">Stock</label>
              <input
                id="producto-stock"
                name="stock"
                type="number"
                className={`form-control ${errores.stock ? "is-invalid" : ""}`}
                value={form.stock}
                onChange={(e) => actualizarCampo("stock", e.target.value)}
              />
              {errores.stock && <div className="invalid-feedback">{errores.stock}</div>}
            </div>
            <div className="col-4">
              <label htmlFor="producto-stock-critico" className="form-label">Stock crítico</label>
              <input
                id="producto-stock-critico"
                name="stockCritico"
                type="number"
                className="form-control"
                value={form.stockCritico}
                onChange={(e) => actualizarCampo("stockCritico", e.target.value)}
              />
            </div>
          </div>

          <div className="mt-3">
            <button type="submit" className="btn btn-primary me-2">
              {codigoOriginal ? "Guardar cambios" : "Agregar"}
            </button>
            {codigoOriginal && (
              <button type="button" className="btn btn-outline-secondary" onClick={limpiarFormulario}>
                Cancelar edición
              </button>
            )}
          </div>

          {mensaje && <p className={`mt-3 ${esError ? "text-danger" : "text-success"}`}>{mensaje}</p>}
        </form>
      )}
    </div>
  );
}