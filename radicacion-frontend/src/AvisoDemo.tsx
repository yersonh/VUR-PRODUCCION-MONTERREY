// Aviso visible en instalaciones de demostración (VITE_DEMO_MODE=true al compilar).
export function AvisoDemo() {
  if (import.meta.env.VITE_DEMO_MODE !== 'true') return null

  return (
    <div
      role="note"
      style={{
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 2147483647, pointerEvents: 'none',
        background: 'rgba(185, 28, 28, 0.95)', color: '#fff', textAlign: 'center',
        font: '700 12px/1.4 system-ui, sans-serif', padding: '5px 8px',
      }}
    >
      DEMOSTRACIÓN · Sitio de prueba sin validez oficial · No ingrese datos personales reales
    </div>
  )
}
