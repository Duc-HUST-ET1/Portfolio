/** The static routes remain visible when the decorative motion is paused. */
export function SignalField() {
  return <svg
    className="signal-field"
    viewBox="0 0 480 400"
    preserveAspectRatio="none"
    aria-hidden="true"
    focusable="false"
  >
    <g className="signal-grid" fill="none">
      <path d="M40 112H440M40 200H440M40 288H440M128 32V368M240 32V368M352 32V368" />
      <path d="M44 108V116M40 112H48M432 108V116M428 112H436M44 284V292M40 288H48M432 284V292M428 288H436" />
    </g>

    <g className="signal-routes" fill="none">
      <path className="signal-route" d="M142 74C188 39 264 44 310 73S369 132 382 184" />
      <path className="signal-route" d="M382 184C426 229 408 287 350 315S203 351 120 340" />
      <path className="signal-route" d="M120 340C64 310 47 250 67 198S99 103 142 74" />
    </g>

    <g className="signal-junctions">
      <circle className="signal-junction-ring" cx="142" cy="74" r="7" />
      <circle className="signal-junction-ring" cx="382" cy="184" r="7" />
      <circle className="signal-junction-ring" cx="120" cy="340" r="7" />
      <circle cx="142" cy="74" r="2.5" />
      <circle cx="382" cy="184" r="2.5" />
      <circle cx="120" cy="340" r="2.5" />
    </g>

    <g transform="translate(240 200) rotate(-24) scale(1 .62) translate(-240 -200)">
      <circle className="signal-orbit-track" cx="240" cy="200" r="158" />
      <g className="signal-packet signal-packet-one">
        <circle className="signal-packet-halo" cx="398" cy="200" r="8" />
        <circle className="signal-packet-core" cx="398" cy="200" r="3" />
      </g>
    </g>

    <g transform="translate(240 200) rotate(58) scale(1 .68) translate(-240 -200)">
      <circle className="signal-orbit-track signal-orbit-track-secondary" cx="240" cy="200" r="150" />
      <g className="signal-packet signal-packet-two">
        <circle className="signal-packet-halo" cx="390" cy="200" r="7" />
        <circle className="signal-packet-core" cx="390" cy="200" r="2.5" />
      </g>
    </g>

    <g className="signal-ticks" fill="none">
      <path d="M228 30H252M235 25V35M245 25V35M422 223V247M417 230H427M417 240H427M45 163V179M40 171H50" />
      <circle cx="330" cy="54" r="2" />
      <circle cx="295" cy="352" r="2" />
    </g>
  </svg>;
}
