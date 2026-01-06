import { UnstyledButton } from "@mantine/core";
import clsx from "clsx";

interface TabFilterProps {
  setSelected: (_: string | null) => void;
  selected: string | null;
  tabs: string[];
}

const TabFilter = ({ setSelected, selected, tabs }: TabFilterProps) => {
  // const { tableLocations } = useTables();

  return (
    <nav>
      <ul className="flex px-2 border-b divide-x divide-white/20 border-b-white/20">
        <li>
          <LocationFilterButton
            tab="All"
            isSelected={selected === null}
            onClick={() => setSelected(null)}
          />
        </li>

        {tabs.map((tab) => (
          <li key={tab}>
            <LocationFilterButton
              tab={tab}
              isSelected={selected === tab}
              onClick={() => setSelected(tab)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};

interface LocationFilterButtonProps {
  tab: string;
  isSelected: boolean;
  onClick: (location: string) => void;
}

const LocationFilterButton = ({
  tab,
  isSelected,
  onClick,
}: LocationFilterButtonProps) => {
  return (
    <UnstyledButton
      onClick={() => onClick(tab)}
      className={clsx(
        "py-2 px-4 hover:text-primary transition-colors text-sm",
        isSelected ? "text-primary pointer-events-none" : ""
      )}
    >
      {tab}
    </UnstyledButton>
  );
};

export default TabFilter;
