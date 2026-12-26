export function SpecimenPlate() {
  return (
    <figure className="specimen-plate" data-motion="specimen-plate">
      <figcaption className="plate-label">Specimen plate · architecture</figcaption>
      <svg
        viewBox="0 0 640 400"
        role="img"
        aria-label="Placeholder architecture plate with edge, API, data, and identity layers"
      >
        <rect x="24" y="24" width="592" height="352" fill="none" stroke="currentColor" strokeWidth="1" />
        <g data-layer="edge" fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M64 88 H576" />
          <path d="M64 88 V128 H576 V88" />
        </g>
        <g data-layer="api" fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M64 168 H576" />
          <path d="M64 168 V208 H576 V168" />
        </g>
        <g data-layer="data" fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M64 248 H576" />
          <path d="M64 248 V288 H576 V248" />
        </g>
        <g data-layer="identity" fill="none" stroke="currentColor" strokeWidth="1.25">
          <path d="M64 328 H576" />
          <path d="M320 128 V168" />
          <path d="M320 208 V248" />
          <path d="M320 288 V328" />
        </g>
        <g fill="currentColor" fontFamily="IBM Plex Mono, monospace" fontSize="12">
          <text x="76" y="114">EDGE</text>
          <text x="76" y="194">API</text>
          <text x="76" y="274">DATA</text>
          <text x="76" y="322">IDENTITY</text>
        </g>
      </svg>
    </figure>
  );
}
