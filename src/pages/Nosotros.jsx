export function Nosotros() {
  return (
    <div className="container py-5" style={{ maxWidth: "800px" }}>
      <h1 className="mb-4">Nuestra historia</h1>
      <p>
        DulceFran es un emprendimiento artesanal de mini donuts, gestionado por Panchita
        desde Santiago, Región Metropolitana. Nació hace poco más de un año vendiendo por
        Instagram y WhatsApp, y hoy nuestro catálogo supera las 30 referencias entre sabores
        clásicos, premium, rellenos, packs y extras de personalización.
      </p>

      <h2 className="h4 mt-5 mb-3">¿Quiénes hacen posible DulceFran?</h2>
      <p>
        Detrás de cada caja de mini donas hay un equipo pequeño pero dedicado: la persona
        a cargo de producción prepara cada pedido, controla los insumos y arma los packs a
        mano; y Panchita, la dueña, se encarga de las compras, los precios y la relación
        directa con cada clienta.
      </p>
      <p>
        Nuestras clientas son tan variadas como nuestros sabores: desde quienes piden un
        pack chico para darse un gusto, hasta quienes organizan cumpleaños, matrimonios o
        eventos corporativos y necesitan cientos de unidades con semanas de anticipación.
      </p>

      <h2 className="h4 mt-5 mb-3">Por qué creamos esta tienda online</h2>
      <p>
        Hasta ahora, cada pedido se coordinaba por mensajes de Instagram y WhatsApp:
        preguntar disponibilidad, calcular precios según la cantidad, y anotar todo a mano.
        En temporada alta llegábamos a recibir entre 15 y 25 mensajes diarios, y algunos
        quedaban sin responder a tiempo.
      </p>
      <p>
        Esta tienda online nace para que puedas ver el catálogo completo, armar tu pedido y
        conocer los precios de inmediato, sin tener que esperar una respuesta por chat.
      </p>

      <h2 className="h4 mt-5 mb-3">Mira cómo preparamos nuestras mini donas</h2>
      <video
        className="shadow-sm rounded-4"
        style={{ width: "100%", maxWidth: "360px", display: "block", margin: "0 auto" }}
        src="/video/proceso-donas.mp4"
        controls
        playsInline
        preload="metadata"
      >
        Tu navegador no soporta el video. Puedes descargarlo
        <a href="/video/proceso-donas.mp4"> aquí</a>.
      </video>
    </div>
  );
}