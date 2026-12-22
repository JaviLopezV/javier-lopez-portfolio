export function LoaderVisual({ visible = true }: { visible?: boolean }) {
  return (
    <div
      className="site-loader"
      data-visible={visible}
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
    >
      <div className="site-loader__content">
        <div className="site-loader__mark" aria-hidden="true">
          JL
        </div>
        <span className="site-loader__brand">JAVIER LÓPEZ</span>
        <span className="site-loader__track" aria-hidden="true">
          <span />
        </span>
        <span className="site-loader__label">
          <span lang="es">Cargando</span> / <span lang="en">Loading</span>
        </span>
      </div>
    </div>
  );
}
