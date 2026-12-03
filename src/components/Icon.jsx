const ICONS = {
  heart: (filled) => (
    <path
      d="M20.8 4.8a5.4 5.4 0 0 0-7.6 0L12 6l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.4 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z"
      fill={filled ? "currentColor" : "none"}
    />
  ),
  shirt: () => (
    <path d="m8 5-5 3-2 5 4 2 2-2v8h10v-8l2 2 4-2-2-5-5-3a4 4 0 0 1-8 0Z" />
  ),
  store: () => (
    <>
      <path d="M3 10v10h18V10" />
      <path d="m2 10 2-7h16l2 7" />
      <path d="M2 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  hanger: () => (
    <>
      <path d="M12 7a2 2 0 1 0-2-2" />
      <path d="M12 7v2l9 6a1.5 1.5 0 0 1-.8 2.8H3.8A1.5 1.5 0 0 1 3 15l9-6" />
    </>
  ),
  user: () => (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
};

export default function Icon({ name, size = 24, filled = false, className }) {
  const content = ICONS[name];
  if (!content) throw new Error(`Unknown icon: ${name}`);

  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      {content(filled)}
    </svg>
  );
}
