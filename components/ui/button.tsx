import * as React from "react";
import { cn } from "@/lib/utils"; // Utility to combine class names

type Variant = "default" | "ghost" | "secondary";
type Size = "default" | "icon" | "sm";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantClasses: Record<Variant, string> = {
  default: "bg-blue-500 text-white hover:bg-blue-600",
  ghost: "bg-transparent hover:bg-gray-100 text-black",
  secondary: "bg-gray-200 text-black hover:bg-gray-300",
};

const sizeClasses: Record<Size, string> = {
  default: "px-4 py-2 text-sm",
  sm: "px-2 py-1 text-sm",
  icon: "w-10 h-10 p-2 flex items-center justify-center",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "rounded transition-all focus:outline-none focus:ring-2 focus:ring-offset-2",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
