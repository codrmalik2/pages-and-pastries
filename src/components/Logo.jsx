export default function Logo({ size = 44 }) {
  return (
    <img
      src="/logo.jpeg"
      alt="Pages & Pastries logo"
      width={size}
      height={size}
      className="rounded-full border-2 border-cocoa object-cover"
      style={{ width: size, height: size }}
    />
  )
}
