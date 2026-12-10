import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageTitle } from '../../components/layout/PanelShell';
import { Badge, Button, Modal, type BadgeTone } from '../../components/ui';
import { contarEstado, filtrarClientes, type FiltroCliente } from '../../domain/clientes';
import { fmt, parseMonto } from '../../domain/pricing';
import { initials } from '../../domain/schedule';
import { useAdmin } from '../../store/admin';
import { useToast } from '../../store/toast';
import type { ClienteEstado } from '../../types';
import s from './Admin.module.css';

const TONO: Record<ClienteEstado, BadgeTone> = { 'Al día': 'ok', 'Pago pendiente': 'bad', 'Por vencer': 'pend' };
const METODOS = ['Efectivo', 'Transferencia', 'Mercado Pago'];
const FILTROS: FiltroCliente[] = ['todas', 'Al día', 'Pago pendiente', 'Por vencer'];

function DetalleCliente({ name, onClose }: { name: string; onClose: () => void }) {
  const c = useAdmin((x) => x.clientes).find((x) => x.name === name);
  const registrarPago = useAdmin((x) => x.registrarPago);
  const logActividad = useAdmin((x) => x.logActividad);
  const show = useToast((x) => x.show);
  const [monto, setMonto] = useState('');
  const [metodo, setMetodo] = useState(METODOS[0]);
  if (!c) return null;

  const registrar = () => {
    const n = parseMonto(monto);
    if (!n) return show('Ingresa un monto');
    registrarPago(c.name, n, metodo);
    logActividad(`Pago manual registrado · ${c.name} · ${fmt(n)}`, 'verde');
    show(`Pago de ${fmt(n)} registrado · ${c.name} al día`);
    setMonto('');
  };

  return (
    <Modal open onClose={onClose} label={c.name} maxWidth={560}>
      <div className={s.modalTitle}>{c.name}</div>
      <div className={s.cliTop}>
        <span className={s.cliAva}>{initials(c.name)}</span>
        <div>{c.phone} · alumna desde {c.since}</div>
        <Badge tone={TONO[c.status]}>{c.status}</Badge>
      </div>
      <div className={s.three}>
        <div className={s.stat}><span>Plan</span><b>{c.plan}</b></div>
        <div className={s.stat}><span>Saldo</span><b>{c.saldo}</b></div>
        <div className={s.stat}><span>Asistencias</span><b>{c.att} este año</b></div>
      </div>
      <div>
        <div className={s.label}>Pagos</div>
        {c.pays.map((p, i) => (
          <div key={i} className={s.pay}><span>{p.date} · {p.concept}</span><b>{p.amount}</b></div>
        ))}
      </div>
      <div className={s.manual}>
        <b>Registrar pago manual</b>
        <div className={s.two}>
          <input value={monto} onChange={(e) => setMonto(e.target.value.replace(/\D/g, ''))} placeholder="Monto" inputMode="numeric" aria-label="Monto" />
          <select value={metodo} onChange={(e) => setMetodo(e.target.value)} aria-label="Medio de pago">
            {METODOS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </div>
        <Button size="lg" onClick={registrar}>Registrar pago</Button>
      </div>
    </Modal>
  );
}

export function Clientes() {
  const clientes = useAdmin((x) => x.clientes);
  const [params] = useSearchParams();
  const inicial = FILTROS.find((f) => f === params.get('estado')) ?? 'todas';
  const [q, setQ] = useState('');
  const [filtro, setFiltro] = useState<FiltroCliente>(inicial);
  const [abierta, setAbierta] = useState<string | null>(null);
  const shown = filtrarClientes(clientes, q, filtro);
  const morosas = contarEstado(clientes, 'Pago pendiente');
  const label = (f: FiltroCliente) =>
    f === 'todas' ? `Todas (${clientes.length})` : f === 'Pago pendiente' ? `Pago pendiente (${morosas})` : f === 'Por vencer' ? `Por vencer (${contarEstado(clientes, 'Por vencer')})` : f;

  return (
    <div className={s.stack18}>
      <div className={s.head}>
        <PageTitle>Clientes</PageTitle>
        <span className={s.updated}>{clientes.length} clientas · {morosas} con pago pendiente</span>
      </div>
      <input className={s.search} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre o plan…" />
      <div className={s.filters}>
        {FILTROS.map((f) => (
          <button key={f} className={`${s.pill} ${filtro === f ? s.pillOn : ''}`} onClick={() => setFiltro(f)}>{label(f)}</button>
        ))}
      </div>
      <div className={s.listBox}>
        {shown.map((c) => (
          <button key={c.name} className={s.cliRow} onClick={() => setAbierta(c.name)}>
            <span className={s.cliAvaSm}>{initials(c.name)}</span>
            <span className={s.cliText}><b>{c.name}</b><span>{c.plan} · {c.saldo}</span></span>
            <Badge tone={TONO[c.status]}>{c.status}</Badge>
          </button>
        ))}
        {shown.length === 0 && <div className={s.none}>No hay clientes que coincidan con la búsqueda.</div>}
      </div>
      {abierta && <DetalleCliente name={abierta} onClose={() => setAbierta(null)} />}
    </div>
  );
}
