import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "lime" | "outline" | "quiet";
  size?: "default" | "small";
};

export function Button({
  className,
  variant = "lime",
  size = "default",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn("button", `button--${variant}`, size === "small" && "button--small", className)}
      {...props}
    />
  );
}
