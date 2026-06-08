import { useMemo, useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { points, pointTypes } from '../data/belleile.js'

const iconCache = {}
function pinIcon(type) {
  if (!iconCache[type]) {
    const t = pointTypes[type]
    iconCache[type] = L.divIcon({
      className: 'leaflet-pin',
      html: `<div class="map-pin" style="background:${t.color}"><span>${t.emoji}</span></div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 20],
      popupAnchor: [0, -18],
    })
  }
  return iconCache[type]
}

function FitBounds({ pts }) {
  const map = useMap()
  useEffect(() => {
    if (pts.length) map.fitBounds(pts.map((p) => [p.lat, p.lng]), { padding: [28, 28] })
    // recalcule la taille après l'animation d'apparition de l'onglet
    const t = setTimeout(() => map.invalidateSize(), 450)
    return () => clearTimeout(t)
  }, [map, pts])
  return null
}

export default function IslandMap() {
  const cats = Object.keys(pointTypes)
  const [active, setActive] = useState(() => new Set(cats))
  const list = useMemo(() => points.filter((p) => active.has(p.type)), [active])
  const route = points.filter((p) => !p.offRoute).map((p) => [p.lat, p.lng])

  const toggle = (c) =>
    setActive((prev) => {
      const next = new Set(prev)
      next.has(c) ? next.delete(c) : next.add(c)
      return next
    })

  return (
    <div className="map-wrap">
      <div className="map-filters">
        {cats.map((c) => (
          <button key={c} className="filter-chip" data-on={active.has(c)} onClick={() => toggle(c)} style={{ '--chip': pointTypes[c].color }}>
            <span className="filter-dot" style={{ background: pointTypes[c].color }} />
            {pointTypes[c].emoji} {pointTypes[c].label}
          </button>
        ))}
      </div>

      <MapContainer center={[47.335, -3.155]} zoom={11} className="map" scrollWheelZoom>
        <TileLayer attribution="&copy; OpenStreetMap" url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Polyline positions={route} pathOptions={{ color: '#2dd4bf', weight: 3, opacity: 0.85, dashArray: '6 7' }} />
        <FitBounds pts={points} />
        {list.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]} icon={pinIcon(p.type)}>
            <Popup>
              <strong>{p.nom}</strong>
              {p.eau && <span> 💧</span>}
              {p.note && <div className="popup-note">{p.note}</div>}
              <a className="popup-go" href={`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`} target="_blank" rel="noreferrer">Itinéraire ↗</a>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <p className="chart-sub">Tracé indicatif (le GR340 longe la côte au plus près). 💧 = eau possible.</p>
    </div>
  )
}
