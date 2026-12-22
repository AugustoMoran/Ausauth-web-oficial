const Frame = ({ title, children }) => (
  <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0C1018] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>
      <p className="text-[11px] font-medium text-zinc-400">{title}</p>
      <span className="rounded-full border border-[#1EB6FF]/30 px-2 py-0.5 text-[10px] text-[#1EB6FF]">Ejemplo</span>
    </div>
    <div className="p-4">{children}</div>
  </div>
);

function SiteMockup() {
  return (
    <Frame title="Sitio comercial">
      <div className="rounded-xl bg-[#121826] p-4">
        <p className="text-[11px] text-[#1EB6FF]">Presencia comercial</p>
        <p className="mt-2 font-display text-xl font-semibold text-white">Una web que explica el negocio</p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">Servicios, forma de trabajo y un camino claro para consultar.</p>
        <span className="mt-4 inline-flex rounded-full bg-[#1EB6FF] px-3 py-1.5 text-xs font-semibold text-[#041018]">Consultar</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {['Servicios', 'Proceso', 'Contacto'].map((item) => (
          <div key={item} className="rounded-xl border border-white/10 bg-white/[0.03] px-2 py-3 text-center text-xs text-zinc-300">
            {item}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function StoreMockup() {
  return (
    <Frame title="Tienda o plataforma">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Catálogo</p>
        <span className="rounded-full bg-white/5 px-2 py-1 text-[11px] text-zinc-400">Carrito</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {['Producto', 'Producto', 'Producto', 'Producto'].map((item, index) => (
          <div key={`${item}-${index}`} className="rounded-xl border border-white/10 bg-[#141B28] p-2.5">
            <div className="h-9 rounded-lg bg-gradient-to-br from-[#1EB6FF]/25 to-[#7C5CFF]/20" />
            <p className="mt-2 text-xs text-zinc-300">{item}</p>
            <p className="mt-1 text-[11px] text-zinc-500">Ver detalle</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-white/10 px-3 py-2 text-xs text-zinc-400">Checkout y cobro, según el alcance.</div>
    </Frame>
  );
}

function SystemMockup() {
  return (
    <Frame title="Sistema de gestión">
      <div className="grid grid-cols-[88px_1fr] gap-3">
        <div className="space-y-2">
          {['Inicio', 'Pedidos', 'Stock', 'Clientes'].map((item, index) => (
            <div key={item} className={`rounded-lg px-2 py-1.5 text-[11px] ${index === 0 ? 'bg-[#1EB6FF]/15 text-[#1EB6FF]' : 'text-zinc-500'}`}>
              {item}
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <div className="rounded-xl border border-white/10 bg-[#141B28] p-3">
            <p className="text-xs text-zinc-400">Operación</p>
            <p className="mt-1 text-sm font-medium text-white">Módulos según el proceso real</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {['Altas', 'Estados', 'Usuarios', 'Reportes'].map((item) => (
              <div key={item} className="rounded-xl border border-white/10 px-3 py-3 text-xs text-zinc-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function AppMockup() {
  return (
    <Frame title="Aplicación">
      <div className="mx-auto w-[180px] rounded-[1.6rem] border border-white/10 bg-[#10151E] p-3">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/15" />
        <p className="text-sm font-semibold text-white">Uso diario</p>
        <p className="mt-1 text-[11px] text-zinc-500">Pantallas para el equipo o el cliente.</p>
        <div className="mt-3 space-y-2">
          {['Ingresar', 'Ver tarea', 'Confirmar'].map((item) => (
            <div key={item} className="rounded-xl bg-white/[0.04] px-3 py-2 text-xs text-zinc-300">
              {item}
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-full bg-[#1EB6FF] py-2 text-center text-xs font-semibold text-[#041018]">Continuar</div>
      </div>
    </Frame>
  );
}

const MOCKUPS = {
  sitio: SiteMockup,
  tienda: StoreMockup,
  sistema: SystemMockup,
  aplicacion: AppMockup,
};

export default function ServiceMockup({ kind = 'sitio' }) {
  const Mockup = MOCKUPS[kind] || SiteMockup;
  return <Mockup />;
}
