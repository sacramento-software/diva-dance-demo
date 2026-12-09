import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs } from '../../components/ui';
import { PageTitle } from '../../components/layout/PanelShell';
import { PLANES } from '../../data/planes';
import { fmt } from '../../domain/pricing';
import { useApp } from '../../store/app';
import { useCliente } from '../../store/cliente';
import type { Plan, PlanKind } from '../../types';
import s from './Cliente.module.css';

type Step = 'idle' | 'processing' | 'transfer' | 'done';
type Method = 'mp' | 'transfer';
const TABS = [{ key: 'mensual', label: 'Plan mensual' }, { key: 'cuponera', label: 'Cuponera' }, { key: 'suelta', label: 'Clase suelta' }] as const;
const perWeek = (p: Plan) => `${p.n / 4} clase${p.n > 4 ? 's' : ''}/semana`;
const planTitle = (p: Plan) => (p.kind === 'mensual' ? `Plan ${perWeek(p)}` : p.title);
const METHODS: { k: Method; label: string; sub: string; abbr: string }[] = [
  { k: 'mp', label: 'Mercado Pago', sub: 'Tarjeta, débito o saldo en cuenta', abbr: 'MP' },
  { k: 'transfer', label: 'Transferencia bancaria', sub: 'Se acredita al verificar el comprobante', abbr: 'TB' },
];

export function Comprar() {
  const nav = useNavigate();
  const prices = useApp((x) => x.prices);
  const addCompra = useCliente((x) => x.addCompra);
  const [tab, setTab] = useState<PlanKind>('mensual');
  const [sel, setSel] = useState(1);
  const [method, setMethod] = useState<Method>('mp');
  const [step, setStep] = useState<Step>('idle');
  const [result, setResult] = useState<'ok' | 'pending'>('ok');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const opts = PLANES.filter((p) => p.kind === tab);
  const cur: Plan = opts[Math.min(sel, opts.length - 1)];
  const price = prices[cur.priceKey];
  const label = cur.kind === 'mensual' ? `Plan mensual · ${perWeek(cur)}` : cur.title;
  const today = '14 dic';

  const payNow = () => {
    if (method === 'transfer') { setStep('transfer'); return; }
    setStep('processing');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      addCompra({ date: today, title: label, sub: 'Mercado Pago', amount: price, status: 'Aprobado' }, cur.n, cur.kind === 'mensual' ? label : undefined);
      setResult('ok');
      setStep('done');
    }, 1400);
  };
  const confirmTransfer = () => {
    addCompra({ date: today, title: label, sub: 'Transferencia', amount: price, status: 'Pendiente' }, cur.n);
    setResult('pending');
    setStep('done');
  };

  return (
    <div className={s.stack18}>
      <PageTitle>Comprar</PageTitle>
      <Tabs tabs={TABS} value={tab} onChange={(k) => { setTab(k); setSel(k === 'suelta' ? 0 : 1); setStep('idle'); }} />
      <div className={s.buyGrid}>
        <div className={s.opts}>
          {opts.map((o, i) => (
            <button key={o.id} className={`${s.opt} ${o === cur ? s.optOn : ''}`} onClick={() => { setSel(i); setStep('idle'); }}>
              <span className={s.radio}><i /></span>
              <span className={s.optText}><b>{planTitle(o)}</b><span>{o.sub}</span></span>
              <span className={s.optPrice}>{fmt(prices[o.priceKey])}</span>
            </button>
          ))}
        </div>
        <div className={s.card} style={{ gap: 16 }}>
          {step === 'idle' && (
            <>
              <div className={s.label}>Resumen</div>
              <div className={s.sumRow}><span>{planTitle(cur)}</span><span className={s.sumPrice}>{fmt(price)}</span></div>
              <div className={s.label}>Medio de pago</div>
              {METHODS.map((m) => (
                <button key={m.k} className={`${s.method} ${method === m.k ? s.methodOn : ''}`} onClick={() => setMethod(m.k)}>
                  <span className={s.mIcon}>{m.abbr}</span>
                  <span className={s.mText}><b>{m.label}</b><span>{m.sub}</span></span>
                </button>
              ))}
              <button className={s.cta} onClick={payNow}>Pagar {fmt(price)}</button>
            </>
          )}
          {step === 'processing' && (
            <div className={s.processing}>
              <div className={s.p1} /><div className={s.p2} />
              <div className={s.t}>Conectando con Mercado Pago…</div>
            </div>
          )}
          {step === 'transfer' && (
            <>
              <div className={s.transferTitle}>Datos para transferir</div>
              <div className={s.bank}>
                <div><span>Banco</span><b>BROU · Caja de ahorro $</b></div>
                <div><span>Cuenta</span><b>001234567-00001</b></div>
                <div><span>Titular</span><b>Diva Dance</b></div>
                <div><span>Importe</span><b>{fmt(price)}</b></div>
              </div>
              <button className={s.cta} onClick={confirmTransfer}>Ya transferí, enviar comprobante</button>
              <button className={s.link} style={{ fontWeight: 400, fontSize: 14 }} onClick={() => setStep('idle')}>Cambiar medio de pago</button>
            </>
          )}
          {step === 'done' && (
            <div className={s.done}>
              <span className={s.doneIcon} style={{ background: result === 'pending' ? 'var(--pend-bg)' : 'var(--ok-bg)', color: result === 'pending' ? 'var(--pend)' : 'var(--ok)' }}>{result === 'pending' ? '…' : '✓'}</span>
              <div className={s.doneTitle}>{result === 'pending' ? 'Comprobante enviado' : '¡Pago aprobado!'}</div>
              <p>{result === 'pending' ? 'Te avisamos cuando la academia verifique la transferencia. Mientras, tu compra queda pendiente.' : `Sumamos ${cur.n} ${cur.n === 1 ? 'clase' : 'clases'} a tu saldo. Ya puedes anotarte.`}</p>
              <button className={s.ctaSm} onClick={() => nav('/cliente/clases')}>Ir a anotarme</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
