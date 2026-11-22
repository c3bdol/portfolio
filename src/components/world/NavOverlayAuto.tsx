"use client";

import { usePathname } from "next/navigation";
import NavOverlay from "@/components/world/NavOverlay";
import { HOME_SLUG } from "@/data/regions";

export default function NavOverlayAuto() {
  const pathname = usePathname();
  const slug = pathname.replace(/^\//, "").split(/[?#]/)[0] || HOME_SLUG;
  return <NavOverlay currentSlug={slug} />;
}
