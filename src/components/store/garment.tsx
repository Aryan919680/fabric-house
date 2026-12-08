import { useId } from "react";
import type { Artwork, GarmentColor, GarmentShape } from "@/lib/catalog";

export function GarmentMockup({ color, shape, artwork = null, placeholder = false, compact = false }: {
  color: GarmentColor; shape: GarmentShape; artwork?: Artwork | null; placeholder?: boolean; compact?: boolean;
}) {
  const id = useId();
  const hooded = shape === "hoodie" || shape === "zip-hoodie";
  const short = shape === "tee" || shape === "polo";
  const path = short
    ? "M116 54 Q87 58 68 78 L28 115 L60 161 L94 140 L94 354 Q94 371 112 371 L248 371 Q266 371 266 354 L266 140 L300 161 L332 115 L292 78 Q273 58 244 54 Q231 85 180 85 Q129 85 116 54 Z"
    : "M116 54 Q87 58 68 78 L24 248 L69 262 L96 203 L94 354 Q94 371 112 371 L248 371 Q266 371 266 354 L264 203 L291 262 L336 248 L292 78 Q273 58 244 54 Q231 85 180 85 Q129 85 116 54 Z";
  return <div className={`atelier-garment-artboard${compact ? " is-compact" : ""}`} data-garment-color={color} data-garment-shape={shape}>
    <svg className="atelier-garment-svg" role="img" aria-label={`${color} ${shape} garment illustration`} viewBox="0 0 360 420">
      <defs><linearGradient id={`${id}-fabric`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--garment-seam)" }} /><stop offset=".28" style={{ stopColor: "var(--garment-fill)" }} /><stop offset=".78" style={{ stopColor: "var(--garment-fill)" }} /><stop offset="1" style={{ stopColor: "var(--garment-shade)" }} /></linearGradient></defs>
      {hooded && <path className="atelier-garment-body" d="M116 61 Q119 8 180 8 Q241 8 244 61 L231 112 L129 112 Z" />}
      <path className="atelier-garment-shadow" d={path} transform="translate(0 6)" />
      <path d={path} fill={`url(#${id}-fabric)`} stroke="var(--garment-shade)" strokeWidth="1.4" />
      <path className="atelier-garment-neckline" d="M145 60 Q152 85 180 87 Q208 85 215 60" />
      <path className="atelier-garment-seam" d="M96 140 L109 127 M264 140 L251 127 M95 352 Q180 364 265 352" />
      <path d="M108 158 Q114 230 103 332 M252 158 Q246 230 257 332" stroke="var(--garment-shade)" strokeWidth="2" fill="none" opacity=".23" />
      {(hooded || shape === "crewneck" || shape === "half-zip") && <g className="atelier-garment-ribbing"><path d="M27 239 L71 253 M289 253 L333 239 M98 348 Q180 358 262 348"/><path d="M34 246 L39 257 M48 250 L52 261 M310 250 L306 261 M325 246 L320 257" /></g>}
      {hooded && <g><path d="M137 61 Q180 112 223 61" fill="none" stroke="var(--garment-shade)" strokeWidth="3"/><path d="M160 90 L156 145 M200 90 L204 145" stroke="var(--garment-seam)" strokeWidth="3"/><path className="atelier-garment-body" d="M136 272 L224 272 L242 324 L118 324 Z"/><path className="atelier-garment-seam" d="M132 282 L122 314 M228 282 L238 314"/></g>}
      {shape === "zip-hoodie" && <g><path d="M180 90V365" stroke="var(--garment-shade)" strokeWidth="5"/><path d="M180 92V365" stroke="var(--garment-seam)" strokeWidth="1.4" strokeDasharray="3 2"/><rect x="176" y="96" width="8" height="14" rx="2" fill="var(--garment-seam)"/></g>}
      {shape === "half-zip" && <g><path className="atelier-garment-body" d="M145 60 L145 34 Q180 23 215 34 L215 60 Q180 93 145 60Z"/><path d="M180 36V158" stroke="var(--garment-shade)" strokeWidth="4"/><path d="M180 38V158" stroke="var(--garment-seam)" strokeWidth="1.3" strokeDasharray="3 2"/><rect x="176" y="76" width="8" height="13" rx="2" fill="var(--garment-seam)"/></g>}
      {shape === "polo" && <g><path className="atelier-garment-body" d="M133 57 L180 83 L227 57 L213 113 L180 91 L147 113 Z"/><path className="atelier-garment-seam" d="M180 91 L180 145"/><circle cx="180" cy="119" r="2.5" fill="var(--garment-shade)"/><circle cx="180" cy="136" r="2.5" fill="var(--garment-shade)"/></g>}
    </svg>
    {artwork ? <div className="print-area"><img className="print-art" src={artwork.url} alt="Uploaded artwork on garment" style={{ left: `${50 + artwork.x}%`, top: `${50 + artwork.y}%`, width: `${artwork.scale}%`, height: `${artwork.scale}%`, transform: `translate(-50%, -50%) rotate(${artwork.rotation}deg)` }} /></div> : placeholder && <div className="print-area print-guide"><span>PRINT AREA</span></div>}
  </div>;
}
