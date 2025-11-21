import { Mail, SquarePen, Trash2 } from "lucide-react";

import { UnstyledButton } from "@mantine/core";
import clsx from "clsx";

interface ContextActionButtonProps {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  hoverClass?: string;
  variant: "EDIT" | "DELETE" | "MAIL";
  label: string;
  disabled?: boolean;
}

const ContextActionButton = ({
  onClick,
  variant,
  label,
  hoverClass,
  disabled,
}: ContextActionButtonProps) => {
  const icons = {
    EDIT: <SquarePen {...iconProps} />,
    DELETE: <Trash2 {...iconProps} />,
    MAIL: <Mail {...iconProps} />,
  };

  return (
    <UnstyledButton
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "flex items-center gap-2 text-sm transition-colors text-current/60",
        disabled && "opacity-50 cursor-not-allowed pointer-events-none",
        variant === "DELETE" && !hoverClass && "hover:text-red-400",
        (variant === "EDIT" || variant === "MAIL") &&
          !hoverClass &&
          "hover:text-current",
        hoverClass
      )}
    >
      {icons[variant]}
      <span>{label}</span>
    </UnstyledButton>
  );
};

export default ContextActionButton;

const iconProps = {
  size: 15,
  strokeWidth: 1.75,
  className: "relative -top-0.25",
};
