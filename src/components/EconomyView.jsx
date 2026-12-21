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
  Info,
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
  const rounded = Math.round(value);
  return `${rounded.toLocaleString('es-ES')} Cr`;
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

  return (
    <div className="economy-root">
      {/* Simuladores globales de escala de mercado */}
      <section className="economy-controls" aria-label="Filtros y multiplicadores de referencia">
        <div className="economy-control-group">
          <span className="economy-control-label">
            <MapPin size={14} aria-hidden="true" />
            Tamaño del Asentamiento
          </span>
          <div className="economy-pill-row">
            {SETTLEMENT_SCALES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`economy-pill ${settlementId === s.id ? 'economy-pill--active' : ''}`}
                onClick={() => setSettlementId(s.id)}
              >
                <span>{s.label}</span>
                <span className="economy-pill-mult">{s.badge}</span>
              </button>
            ))}
          </div>
          <p className="economy-control-hint">{settlement.description}</p>
        </div>

        <div className="economy-control-group">
          <span className="economy-control-label">
            <Sparkles size={14} aria-hidden="true" />
            Calidad del Equipo (Armas / Armaduras)
          </span>
          <div className="economy-pill-row">
            {QUALITY_TIERS.map((q) => (
              <button
                key={q.id}
                type="button"
                className={`economy-pill ${qualityId === q.id ? 'economy-pill--active' : ''}`}
                onClick={() => setQualityId(q.id)}
              >
                <span>{q.label}</span>
                <span className="economy-pill-mult">{q.badge}</span>
              </button>
            ))}
          </div>
          <p className="economy-control-hint">{quality.description}</p>
        </div>

        <div className="economy-control-group">
          <label htmlFor="economy-search" className="economy-control-label">
            <Search size={14} aria-hidden="true" />
            Buscar en tablas
          </label>
          <div className="economy-search-wrap">
            <Search size={15} className="economy-search-icon" aria-hidden="true" />
            <input
              id="economy-search"
              type="search"
              className="economy-search-input"
              placeholder="Ej. Espada, Mitrilo, Transporte..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (activeTab === 'resumen' && e.target.value.trim()) {
                  setActiveTab('equipo');
                }
              }}
            />
          </div>
          <p className="economy-control-hint">
            Mostrando referencia para <strong>{settlement.label} ({settlement.badge})</strong> ·{' '}
            Calidad <strong>{quality.label} ({quality.badge})</strong>.
          </p>
        </div>
      </section>

      {/* Pestañas informativas */}
      <nav className="economy-tabs" role="tablist" aria-label="Secciones de Economía">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'resumen'}
          className={`economy-tab ${activeTab === 'resumen' ? 'economy-tab--active' : ''}`}
          onClick={() => setActiveTab('resumen')}
        >
          <Coins size={15} aria-hidden="true" />
          <span>Monedas y Nivel de Vida</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'servicios'}
          className={`economy-tab ${activeTab === 'servicios' ? 'economy-tab--active' : ''}`}
          onClick={() => setActiveTab('servicios')}
        >
          <Briefcase size={15} aria-hidden="true" />
          <span>Servicios</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'equipo'}
          className={`economy-tab ${activeTab === 'equipo' ? 'economy-tab--active' : ''}`}
          onClick={() => setActiveTab('equipo')}
        >
          <Swords size={15} aria-hidden="true" />
          <span>Armas y Armaduras</span>
        </button>
      </nav>

      {/* TAB: MONEDAS Y NIVEL DE VIDA */}
      {activeTab === 'resumen' && (
        <>
          <section className="content-section">
            <div className="economy-section-head">
              <h2 className="economy-section-title">Monedas y Dónde se Usan</h2>
              <span className="economy-section-sub">
                El Crédito (Cr) es la divisa principal desde el año 13.621, aunque no todas las regiones lo aceptan
              </span>
            </div>

            <div className="economy-currency-grid">
              {CURRENCIES.map((cur, idx) => (
                <article
                  key={cur.id}
                  className={`economy-card ${idx === 0 ? 'economy-card--primary' : ''}`}
                >
                  <div className="economy-card-top">
                    <div>
                      <span className="economy-card-tag">{cur.tag}</span>
                      <h3 className="economy-card-title">{cur.name}</h3>
                    </div>
                    <span className="economy-symbol-chip">{cur.symbol}</span>
                  </div>
                  <p className="economy-card-body">{cur.summary}</p>
                  <ul className="economy-list">
                    {cur.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="economy-card-regions">
                    <strong>Dónde se usa:</strong> {cur.regions} · <em>{cur.rateLabel}</em>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="content-section">
            <div className="economy-section-head">
              <h2 className="economy-section-title">Costos de Vida Mensuales</h2>
              <span className="economy-section-sub">
                Ajustado a <strong>{settlement.label} ({settlement.badge})</strong>
              </span>
            </div>

            <div className="economy-living-grid">
              {LIVING_TIERS.map((tier) => (
                <article
                  key={tier.id}
                  className="economy-living-card"
                  style={{ '--tier-color': tier.color }}
                >
                  <div className="economy-card-top">
                    <div>
                      <span className="economy-living-badge">{tier.badge}</span>
                      <h3 className="economy-card-title" style={{ marginTop: '0.4rem' }}>
                        {tier.label}
                      </h3>
                    </div>
                    <div className="economy-living-price">
                      {tier.id === 'bajo'
                        ? `< ${formatCr(tier.monthlyCr * settlement.factor)}`
                        : formatCr(tier.monthlyCr * settlement.factor)}
                      <div className="economy-price-base" style={{ textAlign: 'right' }}>
                        / mes ({settlement.label})
                      </div>
                    </div>
                  </div>

                  <p className="economy-card-body">{tier.summary}</p>

                  <ul className="economy-list">
                    {tier.perks.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>

                  <div>
                    <div className="economy-split-bar" aria-hidden="true">
                      {tier.sampleSplit.map((seg, i) => (
                        <div
                          key={seg.label}
                          className="economy-split-seg"
                          style={{
                            width: `${seg.pct}%`,
                            background: tier.color,
                            opacity: 1 - i * 0.28,
                          }}
                        />
                      ))}
                    </div>
                    <div className="economy-split-legend" style={{ marginTop: '0.4rem' }}>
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

          <section className="content-section">
            <div className="economy-section-head">
              <h2 className="economy-section-title">
                <Globe2 size={17} style={{ verticalAlign: '-2px', marginRight: '0.4rem' }} aria-hidden="true" />
                Panorama Económico por Región
              </h2>
              <span className="economy-section-sub">Aceptación de divisas y rasgos de mercado en Geneg</span>
            </div>
            <div className="economy-currency-grid">
              {REGIONAL_NOTES.map((rn) => (
                <article key={rn.region} className="economy-card" style={{ padding: '1rem' }}>
                  <h3 className="economy-card-title" style={{ fontSize: '0.92rem' }}>
                    {rn.region}
                  </h3>
                  <p className="economy-card-body" style={{ fontSize: '0.82rem' }}>
                    {rn.note}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {/* TAB: SERVICIOS */}
      {activeTab === 'servicios' && (
        <section className="content-section">
          <div className="economy-section-head">
            <h2 className="economy-section-title">Cuánto Cuestan los Servicios</h2>
            <span className="economy-section-sub">
              Tarifas aproximadas en <strong>{settlement.label} ({settlement.badge})</strong>
            </span>
          </div>

          <div className="economy-note-banner" style={{ marginBottom: '1rem' }}>
            <Info size={16} aria-hidden="true" />
            <span>
              Multiplicador según el tamaño de población: <strong>Pueblo (×0,5)</strong>,{' '}
              <strong>Ciudad Normal (×1)</strong> y <strong>Ciudad Grande (×2)</strong>.
            </span>
          </div>

          {filteredServices.length === 0 ? (
            <div className="pending-placeholder">
              <span>No hay servicios que coincidan con «{search}».</span>
            </div>
          ) : (
            <div className="economy-groups-grid">
              {filteredServices.map((cat) => {
                const Icon = SERVICE_ICONS[cat.icon] || Briefcase;
                return (
                  <article key={cat.id} className="economy-group-card">
                    <div className="economy-group-header">
                      <Icon size={17} aria-hidden="true" />
                      <h3 className="economy-group-title">{cat.name}</h3>
                    </div>
                    {cat.items.map((item) => (
                      <div key={item.id} className="economy-item-row">
                        <div className="economy-item-info">
                          <span className="economy-item-name">{item.name}</span>
                          <span className="economy-item-unit">{item.unit}</span>
                        </div>
                        <div className="economy-price-col">
                          <div className="economy-price-main">
                            {formatRange(item.min, item.max, settlement.factor)}
                          </div>
                          {settlement.factor !== 1 && (
                            <div className="economy-price-base">
                              Base: {formatRange(item.min, item.max)}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB: ARMAS Y ARMADURAS */}
      {activeTab === 'equipo' && (
        <>
          <section className="content-section">
            <div className="economy-section-head">
              <h2 className="economy-section-title">Multiplicadores de Calidad</h2>
              <span className="economy-section-sub">
                Selecciona una calidad para ver cuánto cuesta el equipo en ese rango
              </span>
            </div>
            <div className="economy-quality-grid">
              {QUALITY_TIERS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  style={{ '--q-color': q.color, textAlign: 'left' }}
                  className={`economy-quality-card ${qualityId === q.id ? 'economy-quality-card--active' : ''}`}
                  onClick={() => setQualityId(q.id)}
                >
                  <div className="economy-quality-head">
                    <span className="economy-quality-name">{q.label}</span>
                    <span className="economy-quality-mult">{q.badge}</span>
                  </div>
                  <p className="economy-quality-desc">{q.description}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="content-section">
            <div className="economy-section-head">
              <h2 className="economy-section-title">
                <Swords size={17} style={{ verticalAlign: '-2px', marginRight: '0.4rem' }} aria-hidden="true" />
                Armas
              </h2>
              <span className="economy-section-sub">
                {settlement.label} ({settlement.badge}) × Calidad {quality.label} ({quality.badge})
                = <strong>×{(settlement.factor * quality.factor).toLocaleString('es-ES')}</strong>
              </span>
            </div>

            {filteredWeapons.length === 0 ? (
              <div className="pending-placeholder">
                <span>No hay armas que coincidan con «{search}».</span>
              </div>
            ) : (
              <div className="economy-groups-grid">
                {filteredWeapons.map((group) => (
                  <article key={group.id} className="economy-group-card">
                    <div className="economy-group-header">
                      <Swords size={16} aria-hidden="true" />
                      <h3 className="economy-group-title">{group.name}</h3>
                    </div>
                    {group.items.map((item) => {
                      const totalFactor = settlement.factor * quality.factor;
                      return (
                        <div key={item.id} className="economy-item-row">
                          <div className="economy-item-info">
                            <span className="economy-item-name">{item.name}</span>
                            <span className="economy-item-unit">Calidad {quality.label}</span>
                          </div>
                          <div className="economy-price-col">
                            <div className="economy-price-main">
                              {formatRange(item.min, item.max, totalFactor)}
                            </div>
                            {totalFactor !== 1 && (
                              <div className="economy-price-base">
                                Base: {formatRange(item.min, item.max)}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="content-section">
            <div className="economy-section-head">
              <h2 className="economy-section-title">
                <Shield size={17} style={{ verticalAlign: '-2px', marginRight: '0.4rem' }} aria-hidden="true" />
                Armaduras y Accesorios
              </h2>
              <span className="economy-section-sub">
                En ciudades grandes los precios de forja y comercio son más altos
              </span>
            </div>

            {filteredArmor.length === 0 ? (
              <div className="pending-placeholder">
                <span>No hay armaduras que coincidan con «{search}».</span>
              </div>
            ) : (
              <div className="economy-groups-grid">
                {filteredArmor.map((group) => (
                  <article key={group.id} className="economy-group-card">
                    <div className="economy-group-header">
                      <Shield size={16} aria-hidden="true" />
                      <h3 className="economy-group-title">{group.name}</h3>
                    </div>
                    {group.items.map((item) => {
                      const totalFactor = settlement.factor * quality.factor;
                      return (
                        <div key={item.id} className="economy-item-row">
                          <div className="economy-item-info">
                            <span className="economy-item-name">{item.name}</span>
                            <span className="economy-item-unit">Calidad {quality.label}</span>
                          </div>
                          <div className="economy-price-col">
                            <div className="economy-price-main">
                              {formatRange(item.min, item.max, totalFactor)}
                            </div>
                            {totalFactor !== 1 && (
                              <div className="economy-price-base">
                                Base: {formatRange(item.min, item.max)}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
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
