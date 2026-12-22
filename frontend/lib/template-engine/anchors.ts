import type { SectionType } from "@/types/template";

/** Anchor id of the first section of a type (set by RenderSections, used by the invitation's bottom navigation). */
export const sectionAnchor = (type: SectionType) => `bagian-${type}`;
