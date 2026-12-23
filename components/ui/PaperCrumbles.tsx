import React from 'react'

const TILE = 270
const GRID = 9
const CELL = TILE / GRID

interface Point3D {
  x: number
  y: number
  z: number
}

type ShadeBucket = 'bright' | 'light' | 'mid' | 'shadow' | 'deep'

interface Facet {
  points: string
  shade: ShadeBucket
  ridge?: string
}

/**
 * Deterministic hash in [0, 1) for periodic grid coordinates.
 */
function hash2D(ix: number, iy: number, salt: number): number {
  const wx = ((ix % GRID) + GRID) % GRID
  const wy = ((iy % GRID) + GRID) % GRID
  let h = (wx * 374761393 + wy * 668265263 + salt * 1442695041) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h = h ^ (h >>> 16)
  return (h >>> 0) / 4294967296
}

function getVertex(gx: number, gy: number): Point3D {
  const jx = (hash2D(gx, gy, 1) - 0.5) * CELL * 0.68
  const jy = (hash2D(gx, gy, 2) - 0.5) * CELL * 0.68
  const z = (hash2D(gx, gy, 3) - 0.5) * 28
  return {
    x: Number((gx * CELL + jx).toFixed(1)),
    y: Number((gy * CELL + jy).toFixed(1)),
    z,
  }
}

function computeShade(a: Point3D, b: Point3D, c: Point3D): ShadeBucket {
  const ux = b.x - a.x
  const uy = b.y - a.y
  const uz = b.z - a.z
  const vx = c.x - a.x
  const vy = c.y - a.y
  const vz = c.z - a.z

  // Surface normal (flipped so +z faces viewer)
  let nx = uy * vz - uz * vy
  let ny = uz * vx - ux * vz
  let nz = ux * vy - uy * vx
  if (nz < 0) {
    nx = -nx
    ny = -ny
    nz = -nz
  }

  const len = Math.hypot(nx, ny, nz) || 1
  nx /= len
  ny /= len
  nz /= len

  // Upper-left directional paper lighting
  const dot = nx * -0.68 + ny * -0.62 + nz * 0.39

  if (dot > 0.42) return 'bright'
  if (dot > 0.2) return 'light'
  if (dot > 0.02) return 'mid'
  if (dot > -0.18) return 'shadow'
  return 'deep'
}

function buildFacets(): Facet[] {
  const facets: Facet[] = []

  const addTri = (a: Point3D, b: Point3D, c: Point3D) => {
    const shade = computeShade(a, b, c)
    const points = `${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`
    const ridge = shade === 'bright' ? `M${a.x} ${a.y} L${b.x} ${b.y}` : undefined
    facets.push({ points, shade, ridge })
  }

  for (let gy = -1; gy <= GRID; gy++) {
    for (let gx = -1; gx <= GRID; gx++) {
      const p00 = getVertex(gx, gy)
      const p10 = getVertex(gx + 1, gy)
      const p01 = getVertex(gx, gy + 1)
      const p11 = getVertex(gx + 1, gy + 1)

      if (hash2D(gx, gy, 4) > 0.5) {
        addTri(p00, p10, p11)
        addTri(p00, p11, p01)
      } else {
        addTri(p00, p10, p01)
        addTri(p10, p11, p01)
      }
    }
  }

  return facets
}

const CRUMPLE_FACETS = buildFacets()

export function CrumpledPaperDefs({ idPrefix }: { idPrefix: string }) {
  const fillByShade: Record<ShadeBucket, string> = {
    bright: `url(#${idPrefix}-bright)`,
    light: `url(#${idPrefix}-light)`,
    mid: `url(#${idPrefix}-mid)`,
    shadow: `url(#${idPrefix}-shadow)`,
    deep: `url(#${idPrefix}-deep)`,
  }

  return (
    <defs>
      <linearGradient
        id={`${idPrefix}-bright`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop
          offset="0%"
          stopColor="var(--paper-white)"
          stopOpacity="0.85"
        />
        <stop
          offset="100%"
          stopColor="var(--paper-bg)"
          stopOpacity="0.45"
        />
      </linearGradient>

      <linearGradient
        id={`${idPrefix}-light`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop
          offset="0%"
          stopColor="var(--paper-white)"
          stopOpacity="0.55"
        />
        <stop
          offset="100%"
          stopColor="var(--paper-card)"
          stopOpacity="0.65"
        />
      </linearGradient>

      <linearGradient
        id={`${idPrefix}-mid`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop
          offset="0%"
          stopColor="var(--paper-card)"
          stopOpacity="0.55"
        />
        <stop
          offset="100%"
          stopColor="var(--paper-aged)"
          stopOpacity="0.7"
        />
      </linearGradient>

      <linearGradient
        id={`${idPrefix}-shadow`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop
          offset="0%"
          stopColor="var(--paper-aged)"
          stopOpacity="0.65"
        />
        <stop
          offset="100%"
          stopColor="var(--ink-faint)"
          stopOpacity="0.18"
        />
      </linearGradient>

      <linearGradient
        id={`${idPrefix}-deep`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop
          offset="0%"
          stopColor="var(--ink-faint)"
          stopOpacity="0.2"
        />
        <stop
          offset="100%"
          stopColor="var(--ink-light)"
          stopOpacity="0.26"
        />
      </linearGradient>

      <pattern
        id={`${idPrefix}-crumpled-paper-tile`}
        width={TILE}
        height={TILE}
        patternUnits="userSpaceOnUse"
      >
        {CRUMPLE_FACETS.map((facet, idx) => (
          <polygon
            key={idx}
            points={facet.points}
            fill={fillByShade[facet.shade]}
          />
        ))}
        {CRUMPLE_FACETS.map((facet, idx) =>
          facet.ridge ? (
            <path
              key={`r-${idx}`}
              d={facet.ridge}
              fill="none"
              stroke="color-mix(in srgb, var(--paper-white) 55%, transparent)"
              strokeWidth="0.9"
            />
          ) : null,
        )}
      </pattern>
    </defs>
  )
}

/**
 * Lightweight stepped (1s per step) dense crumpled-paper backdrop using theme CSS variables.
 */
export default function PaperCrumbles() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{ contain: 'strict' }}
      aria-hidden="true"
    >
      <svg className="paper-crumble-sheet absolute -inset-[18%] h-[136%] w-[136%] opacity-38">
        <CrumpledPaperDefs idPrefix="bg" />

        <rect
          width="100%"
          height="100%"
          fill="url(#bg-crumpled-paper-tile)"
        />
      </svg>
    </div>
  )
}
