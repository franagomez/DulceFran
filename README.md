# DulceFran 🍩

Tienda online de mini donuts artesanales, hechas a mano. Catálogo de productos, carrito de compras, registro e inicio de sesión, y un panel de administración para gestionar productos, usuarias y pedidos.

Proyecto desarrollado para la asignatura **DSY1104 - Desarrollo Full Stack II** (Duoc UC): HTML/CSS/JS puro (Parcial 1) → **React + Vite** con datos en `localStorage` (Parcial 2) → conectado a un **backend real en FastAPI con JWT** (Parcial 3, repo [`DulceFran-backend`](https://github.com/franagomez/DulceFran-backend)).

## Tecnologías

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [react-router](https://reactrouter.com/) para la navegación entre páginas
- [Bootstrap 5](https://getbootstrap.com/) para el diseño responsivo
- [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) para las pruebas unitarias
- Backend propio en **FastAPI + JWT** (repo aparte `DulceFran-backend`) para productos, usuarias y mensajes de contacto. El carrito y los pedidos siguen guardándose en `localStorage` (no forman parte del alcance del backend de este parcial).

## Cómo correr el proyecto

Este frontend necesita el backend corriendo para funcionar (catálogo, login, panel admin, contacto). Primero levanta `DulceFran-backend` (ver su propio README: `pip install -r requirements.txt`, `python seed.py`, `uvicorn main:app --reload`, queda en `http://127.0.0.1:8000`), y luego:

```bash
npm install
npm run dev
```

Esto abre el sitio en `http://localhost:5173`.

## Cómo correr las pruebas

```bash
npm test              # corre las 15 pruebas unitarias
npm run test:coverage # corre las pruebas y genera el reporte de cobertura
```

## Cuentas de prueba

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administradora | panchita@gmail.com | admin123 |
| Vendedor | repostera@gmail.com | vende123 |

También puedes registrarte como clienta nueva desde `/registro`.

## Estructura del proyecto

```
src/
├── components/     # Header, Footer, ProductoCard, RutaProtegida
├── data/           # api.js (fetch + JWT) y las funciones de productos, usuarios y mensajes que hablan con el backend;
│                   # carrito.js y pedidos.js siguen en localStorage, y validaciones.js son los validadores de formularios
├── pages/          # páginas públicas (Inicio, Productos, Carrito, Login, etc.)
│   └── admin/      # panel de administración (Resumen, Productos, Usuarias, Pedidos)
└── App.jsx         # rutas y estado principal de la aplicación
```

## Funcionalidades principales

- Catálogo de productos agrupado por categoría, con detalle y agregar al carrito — datos reales desde la API
- Carrito de compras con cambio de cantidad, eliminar productos y confirmar pedido
- Registro e inicio de sesión contra el backend, con JWT guardado en `localStorage`: la sesión persiste aunque recargues la página
- Formulario de Contacto: el mensaje se guarda de verdad en el backend (tabla de mensajes de contacto)
- Restricción de acceso real por rol: sin sesión o con un rol no autorizado, `/admin` redirige a Login/Inicio
- Panel de administración protegido por rol:
  - **Resumen**: estadísticas generales
  - **Productos**: CRUD completo (agregar, editar, eliminar) contra la API
  - **Usuarias**: CRUD de cuentas contra la API (solo Administradora; las contraseñas nunca se exponen, solo se cambian si se escribe una nueva)
  - **Pedidos**: historial de compras registradas (local, no forma parte del backend de este parcial)

## Nota sobre el sitio desplegado en Vercel (Parcial 2)

El link de Vercel de la entrega anterior (`https://dulce-fran.vercel.app`) quedó pensado para la versión sin backend (Parcial 2). Como ahora el sitio necesita la API real corriendo en `http://127.0.0.1:8000`, esa versión desplegada no va a poder cargar el catálogo ni el login. La entrega de este parcial se evalúa corriendo ambos proyectos en local (ver "Cómo correr el proyecto" arriba).

---

Proyecto de **Francisca Gómez Cancino**.
