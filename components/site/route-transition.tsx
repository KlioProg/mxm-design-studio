import type {} from "react/canary";
import { ViewTransition, type ReactNode } from "react";

export function ProjectImageTransition({ id, children }: { id: string; children: ReactNode }) {
  return <ViewTransition name={`project-${id}`} share="project-image" default="none">{children}</ViewTransition>;
}
