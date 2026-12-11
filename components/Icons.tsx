import { Boxes, Code2, Link2, RefreshCw, Sparkles, Workflow } from "lucide-react";

const icons = {
  boxes: Boxes,
  code: Code2,
  link: Link2,
  workflow: Workflow,
  refresh: RefreshCw,
  spark: Sparkles,
};

export function ServiceIcon({ name }: { name: keyof typeof icons }) {
  const Icon = icons[name];
  return <Icon className="h-5 w-5 text-accent" aria-hidden />;
}
