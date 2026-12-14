export default function AgentArchitecture() {
  return (
    <svg
      viewBox="0 0 960 440"
      role="img"
      aria-labelledby="agent-arch-title agent-arch-desc"
      className="h-auto w-full select-none"
    >
      <title id="agent-arch-title">
        General AI Agent Architecture Diagram
      </title>
      <desc id="agent-arch-desc">
        Flow showing User Objective entering the Planner Node with ChromaDB BGE
        Vector Memory lookup, routing through the Executor to Coding and
        Research Sub-Agents, then evaluated by the Verifier Node with a bounded
        revision loop back to the Planner or branching into Verified Output vs.
        Max Retries Exhausted exit states.
      </desc>

      <defs>
        <marker
          id="agent-arrow-ink"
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
          id="agent-arrow-mut"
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
          id="agent-arrow-acc"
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

      {/* Node 1: User Objective (w=148, inner=118) */}
      <g>
        <rect
          x="24"
          y="124"
          width="148"
          height="104"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="39"
          y="147"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          01 / INPUT
        </text>
        <text
          x="39"
          y="170"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          User Objective
        </text>
        <text
          x="39"
          y="192"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="39" dy="0">
            Flask API
          </tspan>
          <tspan x="39" dy="16">
            Task state
          </tspan>
        </text>
      </g>

      {/* Connector 1 -> 2 */}
      <line
        x1="172"
        y1="176"
        x2="206"
        y2="176"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#agent-arrow-ink)"
      />

      {/* Node 2: Planner Node (w=168, inner=138) */}
      <g>
        <rect
          x="210"
          y="118"
          width="168"
          height="116"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1.2"
        />
        <text
          x="225"
          y="141"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          02 / PLANNER
        </text>
        <text
          x="225"
          y="164"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Planner Node
        </text>
        <text
          x="225"
          y="186"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="225" dy="0">
            LangGraph graph
          </tspan>
          <tspan x="225" dy="16">
            Sub-task split
          </tspan>
        </text>
      </g>

      {/* Supporting Memory: ChromaDB + BGE */}
      <g>
        <rect
          x="210"
          y="314"
          width="168"
          height="96"
          rx="2"
          fill="var(--bg)"
          stroke="var(--mut)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text
          x="225"
          y="337"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          VECTOR MEMORY
        </text>
        <text
          x="225"
          y="360"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14"
          fontWeight="500"
        >
          ChromaDB + BGE
        </text>
        <text
          x="225"
          y="382"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          Context retrieval
        </text>
      </g>

      {/* Bidirectional Dashed Connector: Planner <-> Memory */}
      <line
        x1="274"
        y1="314"
        x2="274"
        y2="238"
        stroke="var(--mut)"
        strokeWidth="1"
        strokeDasharray="4 3"
        markerEnd="url(#agent-arrow-mut)"
      />
      <line
        x1="306"
        y1="234"
        x2="306"
        y2="310"
        stroke="var(--mut)"
        strokeWidth="1"
        strokeDasharray="4 3"
        markerEnd="url(#agent-arrow-mut)"
      />
      <text
        x="316"
        y="278"
        fill="var(--mut)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
      >
        read / write
      </text>

      {/* Connector 2 -> 3 */}
      <line
        x1="378"
        y1="176"
        x2="412"
        y2="176"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#agent-arrow-ink)"
      />

      {/* Node 3: Executor (w=138, inner=108) */}
      <g>
        <rect
          x="416"
          y="128"
          width="138"
          height="96"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="431"
          y="151"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          03 / ROUTER
        </text>
        <text
          x="431"
          y="174"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Executor
        </text>
        <text
          x="431"
          y="196"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          Tool dispatch
        </text>
      </g>

      {/* Branch Connectors: Executor -> Workers */}
      <path
        d="M 554 158 L 574 158 L 574 114 L 590 114"
        fill="none"
        stroke="var(--mut)"
        strokeWidth="1"
        strokeDasharray="4 3"
        markerEnd="url(#agent-arrow-mut)"
      />
      <path
        d="M 554 194 L 574 194 L 574 238 L 590 238"
        fill="none"
        stroke="var(--mut)"
        strokeWidth="1"
        strokeDasharray="4 3"
        markerEnd="url(#agent-arrow-mut)"
      />

      {/* Worker A: Coding Agent (w=164, inner=134) */}
      <g>
        <rect
          x="594"
          y="64"
          width="164"
          height="98"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="609"
          y="87"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          WORKER A
        </text>
        <text
          x="609"
          y="110"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Coding Agent
        </text>
        <text
          x="609"
          y="132"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="609" dy="0">
            Code generation
          </tspan>
          <tspan x="609" dy="16">
            &amp; execution
          </tspan>
        </text>
      </g>

      {/* Worker B: Research Agent (w=164, inner=134) */}
      <g>
        <rect
          x="594"
          y="188"
          width="164"
          height="98"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="609"
          y="211"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          WORKER B
        </text>
        <text
          x="609"
          y="234"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Research Agent
        </text>
        <text
          x="609"
          y="256"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="609" dy="0">
            Source search
          </tspan>
          <tspan x="609" dy="16">
            &amp; synthesis
          </tspan>
        </text>
      </g>

      {/* Merge Connectors: Workers -> Verifier */}
      <path
        d="M 758 114 L 774 114 L 774 158 L 788 158"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#agent-arrow-ink)"
      />
      <path
        d="M 758 238 L 774 238 L 774 194 L 788 194"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#agent-arrow-ink)"
      />

      {/* Node 4: Verifier Node (w=144, inner=114) */}
      <g>
        <rect
          x="792"
          y="118"
          width="144"
          height="116"
          rx="2"
          fill="var(--bg)"
          stroke="var(--acc)"
          strokeWidth="1.3"
        />
        <text
          x="807"
          y="141"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          04 / GUARD
        </text>
        <text
          x="807"
          y="164"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Verifier
        </text>
        <text
          x="807"
          y="186"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="807" dy="0">
            Output check
          </tspan>
          <tspan x="807" dy="16">
            retry &lt; max
          </tspan>
        </text>
      </g>

      {/* Bounded Revision Loop (Accent Top Arc) */}
      <path
        d="M 864 118 L 864 32 L 294 32 L 294 114"
        fill="none"
        stroke="var(--acc)"
        strokeWidth="1.2"
        strokeDasharray="5 3"
        markerEnd="url(#agent-arrow-acc)"
      />
      <rect x="444" y="20" width="268" height="22" fill="var(--bg)" />
      <text
        x="578"
        y="35"
        textAnchor="middle"
        fill="var(--acc)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        letterSpacing="0.04em"
      >
        FAILED CHECK &amp; RETRY &lt; MAX → REVISE
      </text>

      {/* Exit Branching: Pass vs. Max Retries Exhausted */}
      <path
        d="M 832 234 L 832 268 L 760 268 L 760 310"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#agent-arrow-ink)"
      />
      <path
        d="M 896 234 L 896 268 L 896 310"
        fill="none"
        stroke="var(--mut)"
        strokeWidth="1"
        strokeDasharray="4 3"
        markerEnd="url(#agent-arrow-mut)"
      />

      {/* Exit A: Verified Completion */}
      <g>
        <rect
          x="676"
          y="314"
          width="124"
          height="96"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="690"
          y="337"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          PASSED
        </text>
        <text
          x="690"
          y="360"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14"
          fontWeight="500"
        >
          Final Output
        </text>
        <text
          x="690"
          y="382"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          Verified result
        </text>
      </g>

      {/* Exit B: Retry Limit Exit */}
      <g>
        <rect
          x="812"
          y="314"
          width="124"
          height="96"
          rx="2"
          fill="var(--bg)"
          stroke="var(--mut)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text
          x="826"
          y="337"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          letterSpacing="0.06em"
        >
          RETRY = MAX
        </text>
        <text
          x="826"
          y="360"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14"
          fontWeight="500"
        >
          Safe Exit
        </text>
        <text
          x="826"
          y="382"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          Error trace
        </text>
      </g>
    </svg>
  );
}