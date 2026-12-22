import { Fragment } from "react";
import type { SectionConfig } from "@/types/template";
import { RenderSection } from "./render-section";
import { sectionAnchor } from "./anchors";

/** Sections always stack vertically, one full-width row each. */
export function RenderSections({
  sections,
  getContent,
}: {
  sections: SectionConfig[];
  getContent: (section: SectionConfig) => unknown;
}) {
  return (
    <>
      {sections.map((section, index) => {
        const element = <RenderSection section={section} content={getContent(section)} />;
        // The first section of each type is an anchor for the invitation's bottom navigation.
        const first = section.enabled && sections.findIndex((other) => other.enabled && other.type === section.type) === index;
        return first ? (
          <div key={`${section.type}-${index}`} id={sectionAnchor(section.type)} data-section={section.type}>
            {element}
          </div>
        ) : (
          <Fragment key={`${section.type}-${index}`}>{element}</Fragment>
        );
      })}
    </>
  );
}
