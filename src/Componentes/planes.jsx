
import { useState } from 'react';
import './planes.css';

// IMAGEN DEL TRANSPORTISTA
import TransportistaImg from '../assets/Transportista.jpeg';
import ProdImg from '../assets/Productor.jpeg';
import IngImg from '../assets/Ingenio.jpeg';
import SupImg from '../assets/Supervisor.jpeg';

const AVATARES_PERFIL = [
  {
    id: 'transportistas',
    emoji: '🚛',
    imagen: TransportistaImg,
    label: 'Transportista',
  },
  {
    id: 'productor',
    emoji: '🌾',
    imagen: ProdImg,
    label: 'productor',
  },
  {
    id: 'ingenio',
    emoji: '🏭',
     imagen: IngImg,
    label: 'Ingenio',
  },
  {
    id: 'supervisor',
    emoji: '👷',
     imagen: SupImg,
    label: 'Supervisor',
  },
];

const PLANES = [
  {
    nombre: 'Plan Básico',
    etiqueta: 'Básico',
    icono: '👤',
    precio: 'Bs 100 / mes',
    popular: false,
    descripcion: 'Todo lo esencial para comenzar a trabajar.',
    beneficios: [
      'Registro de viajes',
      'Notificaciones básicas',
      'Soporte en línea',
    ],
  },
  {
    nombre: 'Plan Estándar',
    etiqueta: 'Más elegido',
    icono: '🚛',
    precio: 'Bs 450 / mes',
    popular: true,
    descripcion: 'Organiza tu transporte con herramientas avanzadas.',
    beneficios: [
      'Control de flotas',
      'Rutas optimizadas',
      'Reportes mensuales',
    ],
  },
  {
    nombre: 'Plan Empresarial',
    etiqueta: 'Empresarial',
    icono: '🏢',
    precio: 'Bs 1500 / mes',
    popular: false,
    descripcion: 'Soluciones completas para grandes operaciones.',
    beneficios: [
      'Licencias ilimitadas',
      'Soporte prioritario',
      'Analítica avanzada',
    ],
  },
];

export default function Planes({
  usuarioRegistrado,
  onSuscribirPlan,
  onVolverInicio,
}) {
  const [planParaSuscribir, setPlanParaSuscribir] = useState(null);

  const [formPlan, setFormPlan] = useState({
    correo: '',
    celular: '',
    nombreTransportista: '',
    ci: '',
    metodoPago: 'QR Simple / Transferencia',
    avatar: AVATARES_PERFIL[0].emoji,
  });

  const actualizarCampo = (campo, valor) => {
    setFormPlan((actual) => ({
      ...actual,
      [campo]: valor,
    }));
  };

  const abrirFormularioPlan = (plan) => {
    setFormPlan({
      correo: usuarioRegistrado?.correo || '',
      celular: usuarioRegistrado?.celular || '',
      nombreTransportista:
        usuarioRegistrado?.nombreTransportista || '',
      ci: usuarioRegistrado?.ci || '',
      metodoPago:
        usuarioRegistrado?.metodoPago ||
        'QR Simple / Transferencia',
      avatar:
        usuarioRegistrado?.avatar ||
        AVATARES_PERFIL[0].emoji,
    });

    setPlanParaSuscribir(plan);
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    if (!planParaSuscribir) return;

    onSuscribirPlan({
      ...formPlan,
      planNombre: planParaSuscribir.nombre,
      planPrecio: planParaSuscribir.precio,
    });

    setPlanParaSuscribir(null);
  };

  return (
    <main id="planes" className="plans-section plans-page-view">

      {/* CABECERA */}
      <div className="plans-top-bar">
        <button
          type="button"
          className="back-home-btn"
          onClick={onVolverInicio}
        >
          <span>←</span> Volver a Inicio
        </button>
      </div>

      {/* PRESENTACIÓN */}
      <section className="plans-container">

        <div className="plans-intro">
          <span className="plans-mini-title">
            CAÑA LOGITRANS
          </span>

          <h1>PLANES</h1>

          <p>
            Encuentra el plan ideal para impulsar
            la gestión de tu transporte.
          </p>

          <div className="plans-decoration">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {/* TARJETAS DE PLANES */}
        <div className="plans-grid">

          {PLANES.map((plan, index) => {
            const esActivo =
              usuarioRegistrado?.planNombre === plan.nombre;

            return (
              <article
                key={plan.nombre}
                className={`
                  plan-card
                  ${plan.popular ? 'popular' : ''}
                  ${esActivo ? 'selected' : ''}
                  plan-card-${index + 1}
                `}
              >

                {plan.popular && (
                  <div className="badge-popular">
                    ★ {plan.etiqueta}
                  </div>
                )}

                {!plan.popular && (
                  <div className="plan-label">
                    {plan.etiqueta}
                  </div>
                )}

                <div className="plan-icon">
                  {plan.icono}
                </div>

                <h2>{plan.nombre}</h2>

                <p className="plan-description">
                  {plan.descripcion}
                </p>

                <div className="plan-divider"></div>

                <div className="plan-price">
                  {plan.precio.split(' / ')[0]}
                  <small> / mes</small>
                </div>

                <div className="plan-divider"></div>

                <ul className="plan-benefits">
                  {plan.beneficios.map((beneficio) => (
                    <li key={beneficio}>
                      <span className="benefit-check">✓</span>
                      {beneficio}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={
                    plan.popular
                      ? 'plan-button plan-button-featured'
                      : 'plan-button'
                  }
                  onClick={() => abrirFormularioPlan(plan)}
                >
                  {esActivo
                    ? 'Plan Activo ✓'
                    : 'Seleccionar plan'}
                </button>

                {esActivo && (
                  <span className="plan-active-text">
                    Actualmente estás suscrito
                  </span>
                )}

              </article>
            );
          })}

        </div>

        <div className="plans-bottom-text">
          <span>🌿</span>
          <p>
            CAÑA LOGITRANS · Gestión inteligente del transporte
          </p>
        </div>

      </section>

      {/* FORMULARIO DE SUSCRIPCIÓN */}
      {planParaSuscribir && (
        <div
          className="auth-backdrop plans-backdrop"
          onClick={() => setPlanParaSuscribir(null)}
        >
          <div
            className="auth-modal plan-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="plan-modal-header">
              <div>
                <span className="plan-modal-eyebrow">
                  CAÑA LOGITRANS
                </span>

                <h3>
                  Suscribirse a {planParaSuscribir.nombre}
                </h3>
              </div>

              <button
                type="button"
                className="plan-close-button"
                onClick={() => setPlanParaSuscribir(null)}
              >
                ×
              </button>

              <span className="plan-modal-price">
                {planParaSuscribir.precio}
              </span>
            </div>

            <form onSubmit={manejarEnvio}>

              <label className="field-label">
                Escoge tu avatar de perfil:
              </label>

              <div className="avatar-selector-grid">

                {AVATARES_PERFIL.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    className={`
                      avatar-option
                      ${formPlan.avatar === av.emoji
                        ? 'is-chosen'
                        : ''}
                    `}
                    onClick={() =>
                      actualizarCampo('avatar', av.emoji)
                    }
                  >

                    {av.imagen ? (
                      <img
                        src={av.imagen}
                        alt={av.label}
                        className="avatar-image"
                      />
                    ) : (
                      <span className="avatar-emoji">
                        {av.emoji}
                      </span>
                    )}

                    <span className="avatar-name">
                      {av.label}
                    </span>

                  </button>
                ))}

              </div>

              <label className="field-label">
                Nombre del transportista
              </label>

              <input
                type="text"
                placeholder="Nombre del transportista"
                value={formPlan.nombreTransportista}
                onChange={(e) =>
                  actualizarCampo(
                    'nombreTransportista',
                    e.target.value
                  )
                }
                required
              />

              <div className="two-inputs-row">

                <div>
                  <label className="field-label">
                    Cédula de identidad
                  </label>

                  <input
                    type="text"
                    placeholder="CI"
                    value={formPlan.ci}
                    onChange={(e) =>
                      actualizarCampo('ci', e.target.value)
                    }
                    required
                  />
                </div>

                <div>
                  <label className="field-label">
                    Celular
                  </label>

                  <input
                    type="tel"
                    placeholder="Número de celular"
                    value={formPlan.celular}
                    onChange={(e) =>
                      actualizarCampo(
                        'celular',
                        e.target.value
                      )
                    }
                    required
                  />
                </div>

              </div>

              <label className="field-label">
                Correo electrónico
              </label>

              <input
                type="email"
                placeholder="Correo electrónico"
                value={formPlan.correo}
                onChange={(e) =>
                  actualizarCampo('correo', e.target.value)
                }
                required
              />

              <label
                className="field-label"
                htmlFor="metodo-pago"
              >
                Método de pago:
              </label>

              <select
                id="metodo-pago"
                className="payment-select"
                value={formPlan.metodoPago}
                onChange={(e) =>
                  actualizarCampo(
                    'metodoPago',
                    e.target.value
                  )
                }
                required
              >
                <option value="QR Simple / Transferencia">
                  QR Simple / Transferencia Bancaria
                </option>

                <option value="Tarjeta de Débito / Crédito">
                  Tarjeta de Débito / Crédito
                </option>

                <option value="Tigo Money">
                  Tigo Money
                </option>

                <option value="Pago en Efectivo">
                  Pago en Efectivo
                </option>
              </select>

              <div className="auth-modal-btns">

                <button
                  type="button"
                  className="login-btn"
                  onClick={() => setPlanParaSuscribir(null)}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="register-btn"
                >
                  Confirmar Plan
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </main>
  );
}
