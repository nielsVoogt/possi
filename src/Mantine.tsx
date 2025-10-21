import { MantineProvider, type MantineThemeOverride } from "@mantine/core";

import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import type { ReactNode } from "react";

const theme: MantineThemeOverride = {};

const Mantine = ({ children }: { children: ReactNode }) => {
  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <ModalsProvider>
        <Notifications />
        {children}
      </ModalsProvider>
    </MantineProvider>
  );
};

export default Mantine;
