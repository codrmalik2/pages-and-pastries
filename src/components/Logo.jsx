export default function Logo({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {/* badge */}
      <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#2F5233" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="30" fill="#D1FAE5" opacity="0.35" />

      {/* green book, slightly behind the cup */}
      <g stroke="#2F5233" strokeWidth="2" strokeLinejoin="round">
        <path d="M34 30 h16 a2 2 0 0 1 2 2 v18 a2 2 0 0 1 -2 2 h-16 Z" fill="#7AA874" />
        <path d="M34 30 v22 q-5 -3 -10 0 V30 q5 -3 10 0 Z" fill="#FFFBEB" />
        <path d="M37 36 h12 M37 41 h12 M37 46 h12" stroke="#2F5233" strokeWidth="1.3" opacity="0.5" />
      </g>

      {/* matcha latte cup */}
      <g stroke="#2F5233" strokeWidth="2" strokeLinejoin="round">
        <path d="M16 26 h18 l-2 26 a2 2 0 0 1 -2 2 h-10 a2 2 0 0 1 -2 -2 Z" fill="#FFFBEB" />
        {/* matcha fill */}
        <path d="M16.6 33 h16.8 l-1.5 19 a2 2 0 0 1 -2 2 h-10 a2 2 0 0 1 -2 -2 Z" fill="#9CC982" stroke="none" />
        {/* foam top */}
        <ellipse cx="25" cy="26" rx="9" ry="2.6" fill="#EFF7E6" />
        {/* cup outline redraw on top of fill */}
        <path d="M16 26 h18 l-2 26 a2 2 0 0 1 -2 2 h-10 a2 2 0 0 1 -2 -2 Z" fill="none" />
      </g>

      {/* pink straw */}
      <path d="M30 14 L26 27" stroke="#F4A6C0" strokeWidth="3.2" strokeLinecap="round" />

      {/* leaves */}
      <g fill="#7AA874" stroke="#2F5233" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M14 50 q-5 -1 -7 4 q6 1 7 -4 Z" />
      </g>
      <circle cx="40" cy="55" r="1.8" fill="#9CC982" stroke="none" />
      <circle cx="45" cy="53" r="1.4" fill="#9CC982" stroke="none" />
    </svg>
  )
}
