import { AppGlyph } from "@/components/apps/app-glyph";
import { cn } from "@/lib/utils";

/** An app's icon in its own accent. Needs an `app-theme` ancestor for the colour. */
export function AppTile({ icon, className, glyphClassName }: { icon?: string; className?: string; glyphClassName?: string }) {
  return (
    <span
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[color:color-mix(in_srgb,var(--app)_40%,transparent)] bg-[color:color-mix(in_srgb,var(--app)_14%,var(--card))] text-[var(--app)]",
        className,
      )}
    >
      {icon ? <AppGlyph icon={icon} className={cn("h-5 w-5", glyphClassName)} /> : null}
    </span>
  );
}
