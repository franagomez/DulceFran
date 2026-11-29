export function Footer() {
  return (
    <footer
      className="text-center py-4 mt-5"
      style={{ background: "var(--df-cocoa-dark, #4a332c)", color: "#f3e6dd" }}
    >
      <p className="df-brand mb-1" style={{ color: "#fff" }}>
        DulceFran
      </p>
      <p className="mb-0 small" style={{ color: "#d8c2b8" }}>
        &copy; 2026 DulceFran - Mini donuts artesanales, hechas con cariño en Santiago.
      </p>
    </footer>
  );
}
