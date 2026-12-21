import { Clapperboard } from "lucide-react";

// Logo Simple Icons en vert ; CapCut n'y est pas, d'où le clap.
export function SkillIcon({ icon, className }: { icon: string; className: string }) {
  if (icon === "capcut") return <Clapperboard className={`text-primary ${className}`} strokeWidth={2} />;
  return <img src={`https://cdn.simpleicons.org/${icon}/0f7a43`} alt="" className={className} />;
}
