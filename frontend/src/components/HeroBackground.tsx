// Yellow + white hero background with a building picture behind a light overlay.
// The picture is public/hero-building.jpg. To use a real photograph, save it with the same name over that file
// (landscape, about 1920 x 1080, under 500 KB). Nothing else needs to change.
export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-yellow-300 via-yellow-100 to-white" aria-hidden="true">
      <div className="absolute inset-0 bg-cover bg-[position:80%_bottom] opacity-75 sm:bg-[position:center_bottom] lg:bg-right-bottom" style={{ backgroundImage: "url(/hero-building.jpg)" }} />
      {/* light yellow-white overlay: strong on the left (where the text is) and on small screens, lighter on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-white via-yellow-50/90 to-yellow-100/40 lg:via-yellow-50/80 lg:to-transparent" />
      {/* soft glows and a fine dotted pattern */}
      <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-yellow-300/50 blur-3xl" />
      <div className="absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-amber-200/50 blur-3xl" />
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "radial-gradient(#eab308 1px, transparent 1px)", backgroundSize: "22px 22px", WebkitMaskImage: "linear-gradient(to bottom, black, transparent 65%)", maskImage: "linear-gradient(to bottom, black, transparent 65%)" }} />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </div>
  );
}
