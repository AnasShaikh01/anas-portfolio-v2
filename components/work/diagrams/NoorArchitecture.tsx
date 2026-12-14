export default function NoorArchitecture() {
  return (
    <svg
      viewBox="0 0 960 380"
      role="img"
      aria-labelledby="noor-arch-title noor-arch-desc"
      className="h-auto w-full select-none"
    >
      <title id="noor-arch-title">
        Noor Mobiles Device Valuation and Persistence Architecture
      </title>
      <desc id="noor-arch-desc">
        Flow showing Device Selection querying the PostgreSQL Catalog, Condition
        Assessment feeding into the Valuation Engine with deduction rules, and
        Resale Request persisted via Supabase Auth and PostgreSQL.
      </desc>

      <defs>
        <marker
          id="noor-arrow-ink"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--ink)" />
        </marker>
        <marker
          id="noor-arrow-mut"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--mut)" />
        </marker>
        <marker
          id="noor-arrow-acc"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--acc)" />
        </marker>
      </defs>

      {/* Node 1: Device Selection */}
      <g>
        <rect
          x="24"
          y="48"
          width="196"
          height="112"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="39"
          y="71"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          01 / CATALOG UI
        </text>
        <text
          x="39"
          y="94"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Device Selection
        </text>
        <text
          x="39"
          y="116"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="39" dy="0">
            Brand → Series → Model
          </tspan>
          <tspan x="39" dy="16">
            Storage &amp; RAM variant
          </tspan>
        </text>
      </g>

      {/* Connector 1 -> 2 */}
      <line
        x1="220"
        y1="104"
        x2="262"
        y2="104"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#noor-arrow-ink)"
      />

      {/* Node 2: Condition Assessment */}
      <g>
        <rect
          x="266"
          y="48"
          width="202"
          height="112"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="281"
          y="71"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          02 / GRADING
        </text>
        <text
          x="281"
          y="94"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Condition Assessment
        </text>
        <text
          x="281"
          y="116"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="281" dy="0">
            Screen, body &amp; battery
          </tspan>
          <tspan x="281" dy="16">
            Functional checks
          </tspan>
        </text>
      </g>

      {/* Connector 2 -> 3 */}
      <line
        x1="468"
        y1="104"
        x2="510"
        y2="104"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#noor-arrow-ink)"
      />

      {/* Node 3: Valuation Engine */}
      <g>
        <rect
          x="514"
          y="48"
          width="202"
          height="112"
          rx="2"
          fill="var(--bg)"
          stroke="var(--acc)"
          strokeWidth="1.3"
        />
        <text
          x="529"
          y="71"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          03 / PRICING LOGIC
        </text>
        <text
          x="529"
          y="94"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Valuation Engine
        </text>
        <text
          x="529"
          y="116"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="529" dy="0">
            Variant base price
          </tspan>
          <tspan x="529" dy="16">
            − Condition deductions
          </tspan>
        </text>
      </g>

      {/* Connector 3 -> 4 */}
      <line
        x1="716"
        y1="104"
        x2="756"
        y2="104"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#noor-arrow-ink)"
      />

      {/* Node 4: Resale Request */}
      <g>
        <rect
          x="760"
          y="48"
          width="176"
          height="112"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="775"
          y="71"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          04 / CHECKOUT
        </text>
        <text
          x="775"
          y="94"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Resale Request
        </text>
        <text
          x="775"
          y="116"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="775" dy="0">
            Quote summary
          </tspan>
          <tspan x="775" dy="16">
            Pickup / order record
          </tspan>
        </text>
      </g>

      {/* BACKEND LAYER: SUPABASE & POSTGRESQL */}
      <g>
        <rect
          x="24"
          y="256"
          width="444"
          height="92"
          rx="2"
          fill="var(--bg)"
          stroke="var(--mut)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text
          x="40"
          y="280"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          RELATIONAL CATALOG SCHEMA (POSTGRESQL)
        </text>
        <text
          x="40"
          y="303"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14"
          fontWeight="500"
        >
          Normalized Device &amp; Variant Tables
        </text>
        <text
          x="40"
          y="324"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          brands · series · models · variants · base_valuations
        </text>
      </g>

      <g>
        <rect
          x="514"
          y="256"
          width="422"
          height="92"
          rx="2"
          fill="var(--bg)"
          stroke="var(--mut)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text
          x="530"
          y="280"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          SUPABASE AUTH &amp; PERSISTENCE
        </text>
        <text
          x="530"
          y="303"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14"
          fontWeight="500"
        >
          Session Auth &amp; Resale Orders
        </text>
        <text
          x="530"
          y="324"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          Row-level policies · deduction_rules · submissions
        </text>
      </g>

      {/* Vertical Connectors Between Frontend & Backend */}
      <line
        x1="122"
        y1="256"
        x2="122"
        y2="164"
        stroke="var(--mut)"
        strokeWidth="1"
        strokeDasharray="4 3"
        markerEnd="url(#noor-arrow-mut)"
      />
      <text
        x="132"
        y="214"
        fill="var(--mut)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
      >
        query variants
      </text>

      <line
        x1="615"
        y1="256"
        x2="615"
        y2="164"
        stroke="var(--acc)"
        strokeWidth="1.1"
        strokeDasharray="4 3"
        markerEnd="url(#noor-arrow-acc)"
      />
      <text
        x="625"
        y="214"
        fill="var(--acc)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
      >
        load deduction rules
      </text>

      <line
        x1="848"
        y1="160"
        x2="848"
        y2="252"
        stroke="var(--ink)"
        strokeWidth="1.1"
        markerEnd="url(#noor-arrow-ink)"
      />
      <text
        x="838"
        y="214"
        textAnchor="end"
        fill="var(--mut)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
      >
        insert quote
      </text>
    </svg>
  );
}