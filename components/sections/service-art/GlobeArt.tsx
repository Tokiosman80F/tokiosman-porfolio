import { cn } from "@/lib/utils";
import { Globe } from "../Globe";
import { lift } from "./lift";

/* 5 · Dotted 3D globe with client pins (bottom-right, partly cropped like the reference): see Globe.tsx */
export function GlobeArt({ clients }: { clients: string[] }) {
  return <Globe clients={clients} className={cn("absolute -right-6 -bottom-16 size-96 lg:size-104", lift)} />;
}
