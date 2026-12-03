export default function ProductVisual({
  name,
  image,
  large = false,
}: {
  name: string;
  image?: string;
  large?: boolean;
}) {
  if (image) {
    return (
      <div className={`group/visual flex w-full items-center justify-center overflow-hidden bg-primary-soft ${large ? "h-64" : "h-36"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- catalog images are CMS-managed paths served from /public */}
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover/visual:scale-105"
          loading="lazy"
        />
      </div>
    );
  }
  const initials = name
    .replace("Herbal ", "")
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("");
  return (
    <div aria-hidden="true" className={`flex w-full items-center justify-center bg-primary-soft ${large ? "h-64" : "h-36"}`}>
      <div className="flex flex-col items-center gap-2 px-3 text-center">
        <svg viewBox="0 0 48 64" className={large ? "h-28" : "h-16"} role="img" aria-label={`${name} bottle placeholder`}>
          <rect x="16" y="2" width="16" height="10" rx="2" fill="var(--primary)" />
          <rect x="8" y="12" width="32" height="50" rx="6" fill="var(--surface)" stroke="var(--primary)" />
          <text x="24" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--primary)">
            {initials}
          </text>
        </svg>
        <span className="text-xs font-semibold text-primary">Herbal Power</span>
      </div>
    </div>
  );
}
