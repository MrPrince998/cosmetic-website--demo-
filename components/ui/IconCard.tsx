import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface IconCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export const IconCard = ({
  icon: Icon,
  title,
  description,
  className,
}: IconCardProps) => {
  return (
    <div
      className={cn(
        "group flex flex-col items-center rounded-lg border border-border bg-card p-6 text-center transition-all duration-300 hover:border-secondary hover:shadow-gold",
        className,
      )}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-secondary/20">
        <Icon className="h-7 w-7 text-secondary transition-transform group-hover:scale-110" />
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold text-foreground">
        {title}
      </h3>
      <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
};
