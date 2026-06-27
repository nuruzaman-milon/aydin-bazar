import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface PrimaryButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  icon?: React.ReactNode;
  showArrow?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "outline" | "ghost";
  className?: string;
  disabled?: boolean;
}

const sizeStyles = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-6 py-3 text-sm gap-2",
  lg: "px-8 py-4 text-base gap-2",
};

const variantStyles = {
  primary: "bg-accent text-accent-foreground hover:bg-accent/90",
  outline:
    "border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground",
  ghost: "text-accent hover:bg-accent/10",
};

const PrimaryButton = ({
  children,
  href,
  onClick,
  type = "button",
  icon,
  showArrow = true,
  size = "lg",
  variant = "primary",
  className = "",
  disabled = false,
}: PrimaryButtonProps) => {
  const baseStyles = `inline-flex items-center font-semibold rounded-lg transition-all group
    ${sizeStyles[size]} ${variantStyles[variant]}
    ${disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""}
    ${className}`;

  const content = (
    <>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
      {showArrow && (
        <ArrowRight className="w-4 h-4 flex-shrink-0 transition-transform group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseStyles}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseStyles}
    >
      {content}
    </button>
  );
};

export default PrimaryButton;
