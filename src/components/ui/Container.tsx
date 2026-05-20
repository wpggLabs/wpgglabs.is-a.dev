import { cn } from "@/lib/cn";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export function Container({ children, className, id }: ContainerProps) {
  return (
    <div
      id={id}
      className={cn(
        "mx-auto w-full max-w-[1760px] px-[clamp(20px,4vw,64px)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
