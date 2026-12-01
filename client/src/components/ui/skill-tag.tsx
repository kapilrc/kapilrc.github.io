import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { cn } from "@/lib/utils";

interface SkillTagProps {
  children: React.ReactNode;
  delay?: number;
}

export function SkillTag({ children, delay = 0 }: SkillTagProps) {
  const { elementRef, isIntersecting } =
    useIntersectionObserver<HTMLSpanElement>();

  return (
    <span
      ref={elementRef}
      className={cn(
        "skill-tag animate-fade-in cursor-pointer rounded-full bg-muted px-6 py-3 font-medium text-text",
        isIntersecting && "visible",
      )}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </span>
  );
}
