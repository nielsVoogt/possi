import { UnstyledButton } from "@mantine/core";
import clsx from "clsx";

interface TabFilterButtonProps {
  tab: string;
  isSelected: boolean;
  onClick: (location: string) => void;
  lg?: boolean;
}

const TabFilterButton = ({
  tab,
  isSelected,
  onClick,
  lg,
}: TabFilterButtonProps) => {
  return (
    <UnstyledButton
      onClick={() => onClick(tab)}
      className={clsx(
        "py-2 px-4 hover:text-primary transition-colors text-sm",
        isSelected ? "text-primary pointer-events-none" : "",
        lg ? "text-lg py-3 px-5" : ""
      )}
    >
      {tab}
    </UnstyledButton>
  );
};

export default TabFilterButton;
