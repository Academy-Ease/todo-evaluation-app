// Temporary module type overrides – replace with real types later.

// (Removed duplicate emoji-picker-react block; enum-based declaration lives in emoji-picker-react.d.ts)

declare module "@dnd-kit/utilities" {
  export const CSS: { Transform: { toString(t: unknown): string } };
}

declare module "../PriorityBadge" {
  import * as React from "react";
  export interface PriorityBadgeProps {
    label: string;
    color: string;
  }
  const PriorityBadge: React.FC<PriorityBadgeProps>;
  export default PriorityBadge;
}
