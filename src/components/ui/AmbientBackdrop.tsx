/** A static atmosphere for the page; all marks are decorative. */
export function AmbientBackdrop() {
  return <div className="ambient-backdrop" aria-hidden="true">
    <svg
      className="ambient-backdrop__registration ambient-backdrop__registration--north-east"
      viewBox="0 0 120 120"
      fill="none"
      focusable="false"
    >
      <path d="M12 18H78L102 42V108M78 12V24M6 18H18M96 42H108" />
      <path d="M67 62H89M78 51V73M97 93H107M102 88V98" />
      <circle cx="78" cy="62" r="15" />
      <circle cx="78" cy="62" r="2" />
    </svg>
    <svg
      className="ambient-backdrop__registration ambient-backdrop__registration--south-west"
      viewBox="0 0 120 120"
      fill="none"
      focusable="false"
    >
      <path d="M18 12V78L42 102H108M12 78H24M18 6V18M42 96V108" />
      <path d="M51 51H73M62 40V62M88 102H98M93 97V107" />
      <circle cx="62" cy="51" r="15" />
      <circle cx="62" cy="51" r="2" />
    </svg>
  </div>;
}
