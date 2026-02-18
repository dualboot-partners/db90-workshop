// This component should be refactored anyway
import { ReactNode } from "react";
import Link from "../Link/Link";

interface ButtonProps {
  href?: string;
  label?: string;
  variant?: "primary" | "secondary" | "link";
  children?: ReactNode;
  target?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const Button = ({
  href,
  label,
  variant = "secondary",
  children,
  target = undefined,
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ...props
}: ButtonProps) => {
  const getButtonClasses = () => {
    const baseClasses =
      "inline-flex items-center justify-center font-medium text-sm transition-all duration-200";

    switch (variant) {
      case "primary":
        return `${baseClasses} loop-button-primary ${className}`;
      case "link":
        return `${baseClasses} text-blue-600 hover:text-blue-700 hover:underline ${className}`;
      default:
        return `${baseClasses} loop-button-secondary ${className}`;
    }
  };

  const buttonClasses = getButtonClasses();

  if (href) {
    return (
      <Link href={href} target={target} className={buttonClasses}>
        {label}
        {children}
      </Link>
    );
  }

  return (
    <button
      className={buttonClasses}
      onClick={onClick}
      type={type}
      disabled={disabled}
      {...props}
    >
      {label}
      {children}
    </button>
  );
};

export default Button;
