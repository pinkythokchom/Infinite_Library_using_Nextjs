import { cn } from "../../lib/utils";

export function Button({ className, ...props }) {
  return (
    <button
      className={cn(
        "rounded-md bg-primary px-4 py-2 text-sm text-white",
        className
      )}
      {...props}
    />
  );
}
