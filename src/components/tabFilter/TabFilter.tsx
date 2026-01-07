import TabFilterButton from "./TabFIlterButton";

interface TabFilterProps {
  setSelected: (_: string | null) => void;
  selected: string | null;
  tabs: string[];
  lg?: boolean;
}

const TabFilter = ({ setSelected, selected, tabs, lg }: TabFilterProps) => {
  return (
    <nav>
      <ul className="flex px-2 border-b divide-x divide-white/20 border-b-white/20">
        <li>
          <TabFilterButton
            onClick={() => setSelected(null)}
            isSelected={selected === null}
            tab="All"
            lg={lg}
          />
        </li>

        {tabs.map((tab) => (
          <li key={tab}>
            <TabFilterButton
              onClick={() => setSelected(tab)}
              isSelected={selected === tab}
              tab={tab}
              lg={lg}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TabFilter;
