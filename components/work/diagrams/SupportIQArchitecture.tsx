export default function SupportIQArchitecture() {
  return (
    <svg
      viewBox="0 0 960 510"
      role="img"
      aria-labelledby="supportiq-arch-title supportiq-arch-desc"
      className="h-auto w-full select-none"
    >
      <title id="supportiq-arch-title">
        SupportIQ Hybrid Retrieval and Grounded Generation Architecture
      </title>
      <desc id="supportiq-arch-desc">
        Two-row pipeline showing Support Query branching into pgvector Dense
        Search and PostgreSQL Full-Text Search, merging via RRF Fusion and
        Cross-Encoder Reranker, transitioning cleanly into Stage II Context
        Assembly, Grounded Generation, and Citation and Answerability Checks
        with labeled corrective retry and safe abstention branches.
      </desc>

      <defs>
        <marker
          id="siq-arrow-ink"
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
          id="siq-arrow-mut"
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
          id="siq-arrow-acc"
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

      {/* ROW 1: RETRIEVAL & RERANKING */}
      <text
        x="24"
        y="26"
        fill="var(--mut)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        letterSpacing="0.08em"
      >
        STAGE I — HYBRID RETRIEVAL &amp; RERANKING
      </text>

      {/* 1. Query */}
      <g>
        <rect
          x="24"
          y="76"
          width="164"
          height="92"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="39"
          y="99"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
        >
          01 / QUERY
        </text>
        <text
          x="39"
          y="122"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Support Query
        </text>
        <text
          x="39"
          y="144"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          FastAPI endpoint
        </text>
      </g>

      {/* Split Connectors */}
      <path
        d="M 188 106 L 218 106 L 218 78 L 244 78"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#siq-arrow-ink)"
      />
      <path
        d="M 188 138 L 218 138 L 218 166 L 244 166"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#siq-arrow-ink)"
      />

      {/* 2A. Dense Search */}
      <g>
        <rect
          x="248"
          y="42"
          width="206"
          height="72"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="263"
          y="63"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11"
        >
          DENSE VECTOR
        </text>
        <text
          x="263"
          y="84"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14"
          fontWeight="500"
        >
          pgvector + BGE Search
        </text>
        <text
          x="263"
          y="102"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          Cosine top-k candidates
        </text>
      </g>

      {/* 2B. Lexical Search */}
      <g>
        <rect
          x="248"
          y="130"
          width="206"
          height="72"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="263"
          y="151"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11"
        >
          LEXICAL FULL-TEXT
        </text>
        <text
          x="263"
          y="172"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14"
          fontWeight="500"
        >
          PostgreSQL FTS
        </text>
        <text
          x="263"
          y="190"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          Exact terms &amp; codes
        </text>
      </g>

      {/* Merge to RRF */}
      <path
        d="M 454 78 L 482 78 L 482 108 L 508 108"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#siq-arrow-ink)"
      />
      <path
        d="M 454 166 L 482 166 L 482 136 L 508 136"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#siq-arrow-ink)"
      />

      {/* 3. RRF Fusion */}
      <g>
        <rect
          x="512"
          y="76"
          width="172"
          height="92"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="527"
          y="99"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
        >
          02 / FUSION
        </text>
        <text
          x="527"
          y="122"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          RRF Fusion
        </text>
        <text
          x="527"
          y="144"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          Hybrid rank merge
        </text>
      </g>

      {/* Connector 3 -> 4 */}
      <line
        x1="684"
        y1="122"
        x2="722"
        y2="122"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#siq-arrow-ink)"
      />

      {/* 4. Cross-Encoder Reranker */}
      <g>
        <rect
          x="726"
          y="76"
          width="210"
          height="92"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1.2"
        />
        <text
          x="741"
          y="99"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
        >
          03 / RERANK
        </text>
        <text
          x="741"
          y="122"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Cross-Encoder Reranker
        </text>
        <text
          x="741"
          y="144"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          Query-passage scoring
        </text>
      </g>

      {/* Stage Transition Connector (routed cleanly above Stage II label) */}
      <path
        d="M 831 168 L 831 232 L 116 232 L 116 306"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#siq-arrow-ink)"
      />

      {/* ROW 2: GROUNDED GENERATION & VALIDATION */}
      <text
        x="148"
        y="278"
        fill="var(--mut)"
        fontFamily="var(--font-mono)"
        fontSize="11.5"
        letterSpacing="0.08em"
      >
        STAGE II — GROUNDED GENERATION &amp; VALIDATION
      </text>

      {/* 5. Context Assembly */}
      <g>
        <rect
          x="24"
          y="310"
          width="184"
          height="108"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="39"
          y="333"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
        >
          04 / CONTEXT
        </text>
        <text
          x="39"
          y="356"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Context Assembly
        </text>
        <text
          x="39"
          y="378"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="39" dy="0">
            Token budgeting
          </tspan>
          <tspan x="39" dy="16">
            Citation IDs [S1..Sn]
          </tspan>
        </text>
      </g>

      {/* Connector 5 -> 6 */}
      <line
        x1="208"
        y1="364"
        x2="246"
        y2="364"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#siq-arrow-ink)"
      />

      {/* 6. Grounded Generation */}
      <g>
        <rect
          x="250"
          y="310"
          width="196"
          height="108"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1.2"
        />
        <text
          x="265"
          y="333"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
        >
          05 / GENERATION
        </text>
        <text
          x="265"
          y="356"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Grounded Generation
        </text>
        <text
          x="265"
          y="378"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="265" dy="0">
            Evidence-only output
          </tspan>
          <tspan x="265" dy="16">
            Inline [S#] citations
          </tspan>
        </text>
      </g>

      {/* Connector 6 -> 7 */}
      <line
        x1="446"
        y1="364"
        x2="484"
        y2="364"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#siq-arrow-ink)"
      />

      {/* 7. Citation & Guard Check */}
      <g>
        <rect
          x="488"
          y="310"
          width="196"
          height="108"
          rx="2"
          fill="var(--bg)"
          stroke="var(--acc)"
          strokeWidth="1.3"
        />
        <text
          x="503"
          y="333"
          fill="var(--acc)"
          fontFamily="var(--font-mono)"
          fontSize="11"
        >
          06 / VALIDATION
        </text>
        <text
          x="503"
          y="356"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="14.5"
          fontWeight="500"
        >
          Citation &amp; Guard Check
        </text>
        <text
          x="503"
          y="378"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="12"
        >
          <tspan x="503" dy="0">
            Citation &amp;
          </tspan>
          <tspan x="503" dy="16">
            answerability checks
          </tspan>
        </text>
      </g>

      {/* Corrective Retry Loop (Accent Bottom Arc) */}
      <path
        d="M 586 418 L 586 474 L 348 474 L 348 422"
        fill="none"
        stroke="var(--acc)"
        strokeWidth="1.2"
        strokeDasharray="5 3"
        markerEnd="url(#siq-arrow-acc)"
      />
      <rect x="364" y="463" width="206" height="20" fill="var(--bg)" />
      <text
        x="467"
        y="477"
        textAnchor="middle"
        fill="var(--acc)"
        fontFamily="var(--font-mono)"
        fontSize="11"
      >
        INVALID CITATION → RETRY
      </text>

      {/* Output Branching: Valid Answer vs Safe Abstention */}
      <path
        d="M 684 334 L 764 334"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.2"
        markerEnd="url(#siq-arrow-ink)"
      />
      <text
        x="724"
        y="326"
        textAnchor="middle"
        fill="var(--ink)"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
      >
        valid
      </text>

      <path
        d="M 684 394 L 764 394"
        fill="none"
        stroke="var(--mut)"
        strokeWidth="1"
        strokeDasharray="4 3"
        markerEnd="url(#siq-arrow-mut)"
      />
      <text
        x="724"
        y="386"
        textAnchor="middle"
        fill="var(--mut)"
        fontFamily="var(--font-mono)"
        fontSize="10.5"
      >
        no evidence
      </text>

      {/* 8A. Verified Cited Response */}
      <g>
        <rect
          x="768"
          y="306"
          width="168"
          height="52"
          rx="2"
          fill="var(--bg)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <text
          x="782"
          y="327"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="13.5"
          fontWeight="500"
        >
          Cited Response
        </text>
        <text
          x="782"
          y="346"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11.5"
        >
          Grounded + verified
        </text>
      </g>

      {/* 8B. Safe Abstention Fallback */}
      <g>
        <rect
          x="768"
          y="370"
          width="168"
          height="52"
          rx="2"
          fill="var(--bg)"
          stroke="var(--mut)"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text
          x="782"
          y="391"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
          fontSize="13.5"
          fontWeight="500"
        >
          Safe Abstention
        </text>
        <text
          x="782"
          y="410"
          fill="var(--mut)"
          fontFamily="var(--font-mono)"
          fontSize="11.5"
        >
          Abstain fallback
        </text>
      </g>
    </svg>
  );
}