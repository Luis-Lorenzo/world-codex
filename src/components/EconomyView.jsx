import React, { useMemo, useState } from 'react';
import {
  Coins,
  MapPin,
  Sparkles,
  Search,
  Swords,
  Shield,
  Briefcase,
  HeartPulse,
  BedDouble,
  Compass,
  ShieldCheck,
  Radio,
  Drama,
  Utensils,
  Scale,
  Package,
  User,
  Globe2,
} from 'lucide-react';
import {
  SETTLEMENT_SCALES,
  QUALITY_TIERS,
  CURRENCIES,
  LIVING_TIERS,
  SERVICE_CATEGORIES,
  WEAPON_GROUPS,
  ARMOR_GROUPS,
  REGIONAL_NOTES,
} from '../data/economyData';
import { LoreText } from './LoreRichText';
import '../styles/economy.css';

const SERVICE_ICONS = {
  HeartPulse,
  BedDouble,
  Compass,
  ShieldCheck,
  Radio,
  Drama,
  Utensils,
  Scale,
  Sparkles,
  Package,
  User,
};

function formatCr(value) {
  return `${Math.round(value).toLocaleString('es-ES')} Cr`;
}

function formatRange(min, max, factor = 1) {
  return `${formatCr(min * factor)} – ${formatCr(max * factor)}`;
}

function normalize(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function EconomyView() {
  const [activeTab, setActiveTab] = useState('resumen');
  const [settlementId, setSettlementId] = useState('ciudad-normal');
  const [qualityId, setQualityId] = useState('baja');
  const [search, setSearch] = useState('');

  const settlement =
    SETTLEMENT_SCALES.find((s) => s.id === settlementId) || SETTLEMENT_SCALES[1];
  const quality = QUALITY_TIERS.find((q) => q.id === qualityId) || QUALITY_TIERS[1];

  const query = normalize(search.trim());

  const filteredServices = useMemo(() => {
    if (!query) return SERVICE_CATEGORIES;
    return SERVICE_CATEGORIES.map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          normalize(item.name).includes(query) ||
          normalize(cat.name).includes(query) ||
          normalize(item.unit || '').includes(query)
      ),
    })).filter((cat) => cat.items.length > 0);
  }, [query]);

  const filterEquipGroups = (groups) => {
    if (!query) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            normalize(item.name).includes(query) || normalize(g.name).includes(query)
        ),
      }))
      .filter((g) => g.items.length > 0);
  };

  const filteredWeapons = useMemo(() => filterEquipGroups(WEAPON_GROUPS), [query]);
  const filteredArmor = useMemo(() => filterEquipGroups(ARMOR_GROUPS), [query]);

  const [primaryCurrency, ...otherCurrencies] = CURRENCIES;

  return (
    <div className="ledger-root">
      {/* Barra imperial de escala de precios */}
      <section className="ledger-bar" aria-label="Escala de precios de referencia">
        <div className="ledger-ctrl">
          <span className="ledger-ctrl-label">
            <MapPin size={13} aria-hidden="true" />
            Tamaño del Asentamiento
          </span>
          <div className="ledger-seg-group">
            {SETTLEMENT_SCALES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`ledger-seg-btn ${settlementId === s.id ? 'ledger-seg-btn--active' : ''}`}
                onClick={() => setSettlementId(s.id)}
              >
                <span>{s.label}</span>
                <span className="ledger-seg-mult">{s.badge}</span>
              </button>
            ))}
          </div>
          <p className="ledger-ctrl-note">{settlement.description}</p>
        </div>

        <div className="ledger-ctrl">
          <span className="ledger-ctrl-label">
            <Sparkles size={13} aria-hidden="true" />
            Calidad de Forja (Armas y Armaduras)
          </span>
          <div className="ledger-seg-group">
            {QUALITY_TIERS.map((q) => (
              <button
                key={q.id}
                type="button"
                className={`ledger-seg-btn ${qualityId === q.id ? 'ledger-seg-btn--active' : ''}`}
                onClick={() => setQualityId(q.id)}
              >
                <span>{q.label}</span>
                <span className="ledger-seg-mult">{q.badge}</span>
              </button>
            ))}
          </div>
          <p className="ledger-ctrl-note">{quality.description}</p>
        </div>

        <div className="ledger-ctrl">
          <label htmlFor="ledger-search" className="ledger-ctrl-label">
            <Search size={13} aria-hidden="true" />
            Filtrar registro
          </label>
          <div className="ledger-search-box">
            <Search size={15} className="ledger-search-icon" aria-hidden="true" />
            <input
              id="ledger-search"
              type="search"
              className="ledger-search-input"
              placeholder="Espada, Mitrilo, Transporte..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (activeTab === 'resumen' && e.target.value.trim()) {
                  setActiveTab('equipo');
                }
              }}
            />
          </div>
          <p className="ledger-ctrl-note">
            Referencia activa: <strong>{settlement.label} ({settlement.badge})</strong> ·{' '}
            <strong>{quality.label} ({quality.badge})</strong>
          </p>
        </div>
      </section>

      {/* Pestañas editoriales */}
      <nav className="ledger-tabs" role="tablist" aria-label="Apartados de Economía">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'resumen'}
          className={`ledger-tab ${activeTab === 'resumen' ? 'ledger-tab--active' : ''}`}
          onClick={() => setActiveTab('resumen')}
        >
          <Coins size={15} aria-hidden="true" />
          <span>I · Monedas y Nivel de Vida</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'servicios'}
          className={`ledger-tab ${activeTab === 'servicios' ? 'ledger-tab--active' : ''}`}
          onClick={() => setActiveTab('servicios')}
        >
          <Briefcase size={15} aria-hidden="true" />
          <span>II · Tarifas de Servicios</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'equipo'}
          className={`ledger-tab ${activeTab === 'equipo' ? 'ledger-tab--active' : ''}`}
          onClick={() => setActiveTab('equipo')}
        >
          <Swords size={15} aria-hidden="true" />
          <span>III · Armas y Armaduras</span>
        </button>
      </nav>

      {/* TAB I: MONEDAS, NIVEL DE VIDA Y REGIONES */}
      {activeTab === 'resumen' && (
        <>
          <section className="ledger-section">
            <div className="ledger-section-head">
              <h2 className="ledger-section-title">Monedas y Dónde se Usan</h2>
              <span className="ledger-section-sub">
                El Crédito (Cr) domina el comercio internacional desde el año 13.621
              </span>
            </div>

            <div className="ledger-currency-layout">
              {/* Divisa principal destacada */}
              <article className="ledger-currency-hero">
                <div className="ledger-cur-top">
                  <div>
                    <span className="ledger-cur-tag">{primaryCurrency.tag}</span>
                    <h3 className="ledger-cur-name">{primaryCurrency.name}</h3>
                  </div>
                  <span className="ledger-cur-emblem">{primaryCurrency.symbol}</span>
                </div>

                <p className="ledger-cur-summary">
                  <LoreText text={primaryCurrency.summary} />
                </p>

                <ul className="ledger-bullet-list">
                  {primaryCurrency.highlights.map((h) => (
                    <li key={h}>
                      <LoreText text={h} />
                    </li>
                  ))}
                </ul>

                <div className="ledger-cur-foot">
                  <strong>Dónde se usa:</strong> <LoreText text={primaryCurrency.regions} /> ·{' '}
                  <em>{primaryCurrency.rateLabel}</em>
                </div>
              </article>

              {/* Otras monedas regionales */}
              <div className="ledger-currency-side">
                {otherCurrencies.map((cur) => (
                  <article key={cur.id} className="ledger-currency-card">
                    <div className="ledger-cur-top">
                      <div>
                        <span className="ledger-cur-tag">{cur.tag}</span>
                        <h3 className="ledger-cur-name">{cur.name}</h3>
                      </div>
                      <span className="ledger-cur-emblem">{cur.symbol}</span>
                    </div>
                    <p className="ledger-cur-summary">
                      <LoreText text={cur.summary} />
                    </p>
                    <div className="ledger-cur-foot">
                      <strong>Zonas:</strong> <LoreText text={cur.regions} /> ·{' '}
                      <em>{cur.rateLabel}</em>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="ledger-section">
            <div className="ledger-section-head">
              <h2 className="ledger-section-title">Costos de Vida Mensuales</h2>
              <span className="ledger-section-sub">
                Referencia en <strong>{settlement.label} ({settlement.badge})</strong>
              </span>
            </div>

            <div className="ledger-living-grid">
              {LIVING_TIERS.map((tier) => (
                <article
                  key={tier.id}
                  className="ledger-living-card"
                  style={{ '--tier-color': tier.color }}
                >
                  <div className="ledger-living-top">
                    <div>
                      <span className="ledger-living-badge">{tier.badge}</span>
                      <h3 className="ledger-living-title">{tier.label}</h3>
                    </div>
                    <div className="ledger-living-figure">
                      <div className="ledger-living-amount">
                        {tier.id === 'bajo'
                          ? `< ${formatCr(tier.monthlyCr * settlement.factor)}`
                          : formatCr(tier.monthlyCr * settlement.factor)}
                      </div>
                      <div className="ledger-living-per">/ mes ({settlement.label})</div>
                    </div>
                  </div>

                  <p className="ledger-cur-summary">{tier.summary}</p>

                  <ul className="ledger-bullet-list">
                    {tier.perks.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>

                  <div style={{ marginTop: 'auto' }}>
                    <div className="ledger-split-track" aria-hidden="true">
                      {tier.sampleSplit.map((seg, i) => (
                        <div
                          key={seg.label}
                          style={{
                            width: `${seg.pct}%`,
                            background: tier.color,
                            opacity: 1 - i * 0.28,
                          }}
                        />
                      ))}
                    </div>
                    <div className="ledger-split-legend">
                      {tier.sampleSplit.map((seg) => (
                        <span key={seg.label}>
                          {seg.label} ({seg.pct}%)
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="ledger-section">
            <div className="ledger-section-head">
              <h2 className="ledger-section-title">
                <Globe2 size={16} style={{ verticalAlign: '-2px', marginRight: '0.45rem' }} aria-hidden="true" />
                Panorama Económico por Región
              </h2>
              <span className="ledger-section-sub">
                Comercio, aranceles y divisas aceptadas en los continentes de Geneg
              </span>
            </div>

            <div className="ledger-regions-grid">
              {REGIONAL_NOTES.map((rn) => (
                <article key={rn.region} className="ledger-region-box">
                  <h3 className="ledger-region-name">{rn.region}</h3>
                  <p className="ledger-region-note">
                    <LoreText text={rn.note} />
                  </p>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {/* TAB II: SERVICIOS */}
      {activeTab === 'servicios' && (
        <section className="ledger-section">
          <div className="ledger-section-head">
            <h2 className="ledger-section-title">Tarifas de Servicios</h2>
            <span className="ledger-section-sub">
              Escala aplicada: <strong>{settlement.label} ({settlement.badge})</strong> · Pueblo ×0,5 · Ciudad Normal ×1 · Ciudad Grande ×2
            </span>
          </div>

          {filteredServices.length === 0 ? (
            <div className="pending-placeholder">
              <span>No hay servicios que coincidan con «{search}».</span>
            </div>
          ) : (
            <div className="ledger-tables-grid">
              {filteredServices.map((cat) => {
                const Icon = SERVICE_ICONS[cat.icon] || Briefcase;
                return (
                  <article key={cat.id} className="ledger-table-card">
                    <header className="ledger-table-head">
                      <Icon size={16} aria-hidden="true" />
                      <h3 className="ledger-table-title">{cat.name}</h3>
                    </header>
                    <div className="ledger-rows">
                      {cat.items.map((item) => (
                        <div key={item.id} className="ledger-row">
                          <div>
                            <div className="ledger-item-name">{item.name}</div>
                            <div className="ledger-item-meta">{item.unit}</div>
                          </div>
                          <div className="ledger-price-wrap">
                            <div className="ledger-price-main">
                              {formatRange(item.min, item.max, settlement.factor)}
                            </div>
                            {settlement.factor !== 1 && (
                              <div className="ledger-price-base">
                                Base: {formatRange(item.min, item.max)}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB III: ARMAS, ARMADURAS Y CALIDADES */}
      {activeTab === 'equipo' && (
        <>
          <section className="ledger-section">
            <div className="ledger-section-head">
              <h2 className="ledger-section-title">Escala de Calidades</h2>
              <span className="ledger-section-sub">
                Pulsa en una calidad para recalcular todas las tablas de equipo
              </span>
            </div>

            <div className="ledger-qualities">
              {QUALITY_TIERS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  style={{ '--q-color': q.color }}
                  className={`ledger-quality-btn ${qualityId === q.id ? 'ledger-quality-btn--active' : ''}`}
                  onClick={() => setQualityId(q.id)}
                >
                  <div className="ledger-quality-top">
                    <span className="ledger-quality-name">{q.label}</span>
                    <span className="ledger-quality-mult">{q.badge}</span>
                  </div>
                  <p className="ledger-quality-desc">{q.description}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="ledger-section">
            <div className="ledger-section-head">
              <h2 className="ledger-section-title">
                <Swords size={16} style={{ verticalAlign: '-2px', marginRight: '0.45rem' }} aria-hidden="true" />
                Catálogo de Armas
              </h2>
              <span className="ledger-section-sub">
                {settlement.label} ({settlement.badge}) × Calidad {quality.label} ({quality.badge}) ={' '}
                <strong>×{(settlement.factor * quality.factor).toLocaleString('es-ES')}</strong>
              </span>
            </div>

            {filteredWeapons.length === 0 ? (
              <div className="pending-placeholder">
                <span>No hay armas que coincidan con «{search}».</span>
              </div>
            ) : (
              <div className="ledger-tables-grid">
                {filteredWeapons.map((group) => (
                  <article key={group.id} className="ledger-table-card">
                    <header className="ledger-table-head">
                      <Swords size={15} aria-hidden="true" />
                      <h3 className="ledger-table-title">{group.name}</h3>
                    </header>
                    <div className="ledger-rows">
                      {group.items.map((item) => {
                        const totalFactor = settlement.factor * quality.factor;
                        return (
                          <div key={item.id} className="ledger-row">
                            <div>
                              <div className="ledger-item-name">{item.name}</div>
                              <div className="ledger-item-meta">Calidad {quality.label}</div>
                            </div>
                            <div className="ledger-price-wrap">
                              <div className="ledger-price-main">
                                {formatRange(item.min, item.max, totalFactor)}
                              </div>
                              {totalFactor !== 1 && (
                                <div className="ledger-price-base">
                                  Base: {formatRange(item.min, item.max)}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="ledger-section">
            <div className="ledger-section-head">
              <h2 className="ledger-section-title">
                <Shield size={16} style={{ verticalAlign: '-2px', marginRight: '0.45rem' }} aria-hidden="true" />
                Armaduras y Complementos
              </h2>
              <span className="ledger-section-sub">
                En ciudades grandes el coste de forja y distribución aumenta notablemente
              </span>
            </div>

            {filteredArmor.length === 0 ? (
              <div className="pending-placeholder">
                <span>No hay armaduras que coincidan con «{search}».</span>
              </div>
            ) : (
              <div className="ledger-tables-grid">
                {filteredArmor.map((group) => (
                  <article key={group.id} className="ledger-table-card">
                    <header className="ledger-table-head">
                      <Shield size={15} aria-hidden="true" />
                      <h3 className="ledger-table-title">{group.name}</h3>
                    </header>
                    <div className="ledger-rows">
                      {group.items.map((item) => {
                        const totalFactor = settlement.factor * quality.factor;
                        return (
                          <div key={item.id} className="ledger-row">
                            <div>
                              <div className="ledger-item-name">{item.name}</div>
                              <div className="ledger-item-meta">Calidad {quality.label}</div>
                            </div>
                            <div className="ledger-price-wrap">
                              <div className="ledger-price-main">
                                {formatRange(item.min, item.max, totalFactor)}
                              </div>
                              {totalFactor !== 1 && (
                                <div className="ledger-price-base">
                                  Base: {formatRange(item.min, item.max)}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
