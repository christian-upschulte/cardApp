import { forwardRef } from 'react'
import type { Card, Faction } from '../types/card'
import { RARITY_COLORS } from '../types/card'
import { SymbolIcon } from './SymbolPicker'

interface Props {
  card: Card
  faction?: Faction
  scale?: number
}

const CARD_W_IN = 2.5
const CARD_H_IN = 3.5
const BASE_PX = 300

const ICON_SIZES: Record<'sm' | 'md' | 'lg', number> = { sm: 0.1, md: 0.16, lg: 0.22 }

const CardPreview = forwardRef<HTMLDivElement, Props>(({ card, faction, scale = 1 }, ref) => {
  const w = CARD_W_IN * BASE_PX * scale
  const h = CARD_H_IN * BASE_PX * scale
  const u = scale * BASE_PX

  const accentColor = faction?.color ?? '#94a3b8'
  const border = Math.round(u * 0.025)
  const pad = Math.round(u * 0.1)

  const fs = {
    name: Math.round(u * 0.16),
    cost: Math.round(u * 0.17),
    typeLine: Math.round(u * 0.12),
    body: Math.round(u * 0.125),
    flavor: Math.round(u * 0.11),
    stat: Math.round(u * 0.14),
    statLabel: Math.round(u * 0.09),
    setNum: Math.round(u * 0.09),
  }

  const rarityColor = RARITY_COLORS[card.rarity]

  // Position icons absolutely relative to card inner content
  const iconPositionStyle = (position: string): React.CSSProperties => {
    const offset = Math.round(u * 0.06)
    switch (position) {
      case 'top-left':     return { position: 'absolute', top: offset, left: offset }
      case 'top-right':    return { position: 'absolute', top: offset, right: offset }
      case 'bottom-left':  return { position: 'absolute', bottom: offset, left: offset }
      case 'bottom-right': return { position: 'absolute', bottom: offset, right: offset }
      default:             return { position: 'absolute', top: offset, right: offset }
    }
  }

  return (
    <div
      ref={ref}
      style={{
        width: w,
        height: h,
        borderRadius: Math.round(u * 0.1),
        border: `${border}px solid ${accentColor}`,
        background: '#fefefe',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        fontFamily: 'Georgia, "Times New Roman", serif',
        boxShadow: `0 ${Math.round(u * 0.06)}px ${Math.round(u * 0.18)}px rgba(0,0,0,0.25), 0 0 0 ${Math.round(u * 0.005)}px ${accentColor}44`,
        position: 'relative',
        flexShrink: 0,
        color: '#1f2937',
      }}
    >
      {/* Top accent stripe */}
      <div style={{ height: Math.round(u * 0.022), background: accentColor, flexShrink: 0 }} />

      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: Math.round(pad * 0.5),
          padding: `${Math.round(pad * 0.55)}px ${pad}px`,
          background: '#ffffff',
          borderBottom: `1px solid ${accentColor}33`,
          flexShrink: 0,
        }}
      >
        {/* Faction symbol */}
        {faction && (
          <div
            style={{
              width: Math.round(u * 0.18),
              height: Math.round(u * 0.18),
              borderRadius: '50%',
              background: accentColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <SymbolIcon
              symbolId={faction.symbolId}
              customUrl={faction.customSymbolUrl}
              color="#fff"
              size={Math.round(u * 0.11)}
            />
          </div>
        )}

        {/* Card name */}
        <span
          style={{
            flex: 1,
            fontSize: fs.name,
            fontWeight: 'bold',
            color: '#111827',
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {card.name || 'Unnamed'}
        </span>

        {/* Cost badge */}
        {card.cost !== '' && (
          <div
            style={{
              width: Math.round(u * 0.2),
              height: Math.round(u * 0.2),
              borderRadius: '50%',
              background: '#ffffff',
              border: `${Math.round(u * 0.018)}px solid ${accentColor}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: fs.cost,
              fontWeight: 'bold',
              color: accentColor,
              flexShrink: 0,
            }}
          >
            {card.cost}
          </div>
        )}
      </div>

      {/* Art area */}
      <div
        style={{
          flex: '0 0 auto',
          height: Math.round(h * 0.4),
          background: card.artUrl
            ? `url("${card.artUrl}") center/cover no-repeat`
            : card.artColor,
          borderBottom: `2px solid ${accentColor}44`,
          position: 'relative',
        }}
      >
        {!card.artUrl && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.2,
            }}
          >
            <svg width={Math.round(u * 0.45)} height={Math.round(u * 0.45)} viewBox="0 0 24 24" fill="#374151">
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
            </svg>
          </div>
        )}
      </div>

      {/* Type line */}
      <div
        style={{
          padding: `${Math.round(pad * 0.45)}px ${pad}px`,
          background: '#f3f4f6',
          borderLeft: `${Math.round(u * 0.018)}px solid ${accentColor}`,
          borderBottom: `1px solid #e5e7eb`,
          fontSize: fs.typeLine,
          color: '#374151',
          fontStyle: 'italic',
          flexShrink: 0,
        }}
      >
        {[card.type, card.subtype].filter(Boolean).join(' — ') || 'Type'}
      </div>

      {/* Text box */}
      <div
        style={{
          flex: 1,
          padding: pad,
          background: '#ffffff',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          gap: Math.round(pad * 0.4),
          borderBottom: `1px solid #e5e7eb`,
        }}
      >
        {card.description && (
          <p style={{ margin: 0, fontSize: fs.body, color: '#1f2937', lineHeight: 1.4 }}>
            {card.description}
          </p>
        )}
        {card.flavorText && (
          <p
            style={{
              margin: 0,
              fontSize: fs.flavor,
              color: '#6b7280',
              fontStyle: 'italic',
              lineHeight: 1.35,
              borderTop: `1px solid #e5e7eb`,
              paddingTop: Math.round(pad * 0.35),
            }}
          >
            {card.flavorText}
          </p>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: `${Math.round(pad * 0.45)}px ${pad}px`,
          background: '#f9fafb',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', gap: Math.round(pad * 0.5), alignItems: 'center' }}>
          {card.stats.map((stat, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                background: '#ffffff',
                borderRadius: Math.round(u * 0.035),
                padding: `${Math.round(pad * 0.15)}px ${Math.round(pad * 0.35)}px`,
                border: `1px solid ${accentColor}66`,
                minWidth: Math.round(u * 0.2),
              }}
            >
              <span style={{ fontSize: fs.statLabel, color: '#9ca3af', lineHeight: 1 }}>{stat.label}</span>
              <span style={{ fontSize: fs.stat, color: '#111827', fontWeight: 'bold', lineHeight: 1.2 }}>{stat.value}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: Math.round(pad * 0.35) }}>
          {faction && (
            <span style={{ fontSize: fs.setNum, color: '#9ca3af', fontStyle: 'italic' }}>{faction.name}</span>
          )}
          <div
            style={{
              width: Math.round(u * 0.1),
              height: Math.round(u * 0.1),
              borderRadius: '50%',
              background: rarityColor,
            }}
            title={card.rarity}
          />
          <span style={{ fontSize: fs.setNum, color: '#9ca3af' }}>{card.setNumber}</span>
        </div>
      </div>

      {/* Bottom accent stripe */}
      <div style={{ height: Math.round(u * 0.022), background: accentColor, flexShrink: 0 }} />

      {/* Icon overlays */}
      {card.icons.map((icon) => {
        const iconSizePx = Math.round(u * ICON_SIZES[icon.size])
        return (
          <div
            key={icon.id}
            style={{
              ...iconPositionStyle(icon.position),
              width: iconSizePx,
              height: iconSizePx,
              pointerEvents: 'none',
            }}
          >
            <SymbolIcon
              symbolId={icon.symbolId}
              customUrl={icon.customUrl}
              color={icon.color}
              size={iconSizePx}
            />
          </div>
        )
      })}
    </div>
  )
})

CardPreview.displayName = 'CardPreview'

export default CardPreview
