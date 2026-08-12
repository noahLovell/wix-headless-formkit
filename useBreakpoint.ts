import { useEffect, useState } from "react";
import type { Breakpoint } from "./types";

export function getBreakpoint(viewportWidth: number): Breakpoint {
  if (viewportWidth >= 1024) return "large";
  if (viewportWidth >= 769) return "medium";
  return "small";
}

export default function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>("large");

  useEffect(() => {
    const updateBreakpoint = () => setBreakpoint(getBreakpoint(window.innerWidth));

    updateBreakpoint();
    window.addEventListener("resize", updateBreakpoint);
    return () => window.removeEventListener("resize", updateBreakpoint);
  }, []);

  return breakpoint;
}