import { SquarePen, Trash2 } from "lucide-react";

import { UnstyledButton } from "@mantine/core";
import clsx from "clsx";

interface TileButtonProps {
  onClick: () => void;
  variant: "EDIT" | "DELETE";
  label: string;
}

const TileButton = ({ onClick, variant, label }: TileButtonProps) => {
  const icons = {
    EDIT: <SquarePen {...iconProps} />,
    DELETE: <Trash2 {...iconProps} />,
  };

  return (
    <UnstyledButton
      onClick={onClick}
      className={clsx(
        "flex items-center gap-2 text-sm transition-colors text-white/70",
        variant === "DELETE" && "hover:text-red-400",
        variant === "EDIT" && "hover:text-white"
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
