export default function SectionDivider({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`gold-divider my-10 ${light ? "opacity-80" : ""}`}
      role="presentation"
      aria-hidden="true"
    >
      <span />
    </div>
  );
}
