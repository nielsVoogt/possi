import { LayoutGrid, List } from "lucide-react";
import { SegmentedControl, VisuallyHidden } from "@mantine/core";

import { useLocalStorage } from "@mantine/hooks";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { VIEW_PREFERENCES } from "../../constants/viewPreferences";
import type { ViewPreference } from "../../types/viewPreference";

interface ViewControlProps {
  localStorageKey: string;
  setPreferredView: Dispatch<SetStateAction<ViewPreference | undefined>>;
}

const ViewControl = ({
  localStorageKey,
  setPreferredView,
}: ViewControlProps) => {
  const [viewPreference, setViewPreference] = useLocalStorage<ViewPreference>({
    key: localStorageKey,
    defaultValue: VIEW_PREFERENCES.GRID,
  });

  const handleChange = (val: ViewPreference) => {
    setViewPreference(val);
    setPreferredView(val);
  };

  useEffect(() => {
    if (viewPreference) setPreferredView(viewPreference);
  }, [setPreferredView, viewPreference]);

  return (
    <SegmentedControl
      value={viewPreference}
      h={36}
      classNames={{
        label: "h-full flex items-center justify-center",
      }}
      onChange={(value: string) =>
        handleChange(value as unknown as ViewPreference)
      }
      data={[
        {
          label: (
            <>
              <List size={18} />
              <VisuallyHidden>Table</VisuallyHidden>
            </>
          ),
          value: VIEW_PREFERENCES.TABLE,
        },
        {
          label: (
            <>
              <LayoutGrid size={18} />
              <VisuallyHidden>Grid</VisuallyHidden>
            </>
          ),
          value: VIEW_PREFERENCES.GRID,
        },
      ]}
    />
  );
};

export default ViewControl;
