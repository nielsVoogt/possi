import { LayoutGrid, List } from "lucide-react";
import { SegmentedControl, VisuallyHidden } from "@mantine/core";

import { useState } from "react";

const ViewControl = () => {
  const [value, setValue] = useState<string>("GRID");

  const handleChange = (val: string) => {
    setValue(val);
  };

  return (
    <SegmentedControl
      value={value}
      h={36}
      classNames={{ label: "h-full flex items-center justify-center" }}
      onChange={(value: string) => handleChange(value)}
      data={[
        {
          label: (
            <>
              <List size={18} />
              <VisuallyHidden>List</VisuallyHidden>
            </>
          ),
          value: "LIST",
        },
        {
          label: (
            <>
              <LayoutGrid size={18} />
              <VisuallyHidden>Grid</VisuallyHidden>
            </>
          ),
          value: "GRID",
        },
      ]}
    />
  );
};

export default ViewControl;
