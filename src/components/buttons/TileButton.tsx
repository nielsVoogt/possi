import { SquarePen, Trash2 } from "lucide-react";

import { UnstyledButton } from "@mantine/core";

interface TileButtonProps {
  onClick: () => void;
  icon: "EDIT" | "DELETE";
  label: string;
}

const TileButton = ({ onClick, icon, label }: TileButtonProps) => {
  const icons = {
    EDIT: <SquarePen {...iconProps} />,
    DELETE: <Trash2 {...iconProps} />,
  };

  return (
    <UnstyledButton
      onClick={onClick}
      className="flex items-center gap-2 text-sm transition-colors text-white/70 hover:text-white"
    >
      {icons[icon]}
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
