import { SquarePen, Trash2 } from "lucide-react";

import { UnstyledButton } from "@mantine/core";
import clsx from "clsx";

interface TileButtonProps {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  hoverClass?: string;
  variant: "EDIT" | "DELETE";
  label: string;
}

const TileButton = ({
  onClick,
  variant,
  label,
  hoverClass,
}: TileButtonProps) => {
  const icons = {
    EDIT: <SquarePen {...iconProps} />,
    DELETE: <Trash2 {...iconProps} />,
  };

  return (
    <UnstyledButton
      onClick={onClick}
      className={clsx(
        "flex items-center gap-2 text-sm transition-colors text-current/60",
        variant === "DELETE" && !hoverClass && "hover:text-red-400",
        variant === "EDIT" && !hoverClass && "hover:text-current/100",
        hoverClass
      )}
    >
      {icons[variant]}
      <span>{label}</span>
    </UnstyledButton>
  );
};

export default TileButton;

const iconProps = {
  size: 15,
  strokeWidth: 1.75,
  className: "relative -top-0.25",
};
