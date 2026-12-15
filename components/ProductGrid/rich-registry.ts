import type { ComponentType } from "react";
import PromoBanner from "@/components/PromoBanner/PromoBanner";

// Adding a rich component type: create its folder, register it here, and
// reference the type in config/rich-grid.ts. No grid changes needed.
export const RICH_COMPONENTS: Record<string, ComponentType> = {
  promoBanner: PromoBanner,
};