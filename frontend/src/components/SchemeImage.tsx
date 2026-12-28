"use client";
import { useState } from "react";

const DEFAULT = "/schemes/default.jpg";

// Picture of a scheme. Uses the link saved in the admin panel, or /schemes/<slug>.jpg from frontend/public/schemes.
// If that file does not exist, a general housing picture is shown instead.
export default function SchemeImage({ slug, src, className = "" }: { slug: string; src?: string; className?: string }) {
  const [url, setUrl] = useState(src || `/schemes/${slug}.jpg`);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt="" loading="lazy" decoding="async" onError={() => { if (url !== DEFAULT) setUrl(DEFAULT); }} className={`bg-yellow-50 object-cover ${className}`} />;
}
