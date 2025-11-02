import {
  InputWrapper,
  LoadingOverlay,
  MantineProvider,
  Modal,
  createTheme,
} from "@mantine/core";

import { Button } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import type { ReactNode } from "react";
import buttonClasses from "./styles/modules/Button.module.css";
import inputWrapperClasses from "./styles/modules/InputWrapper.module.css";

const theme = createTheme({
  components: {
    Button: Button.extend({
      classNames: buttonClasses,
    }),
    InputWrapper: InputWrapper.extend({
      classNames: inputWrapperClasses,
    }),
    LoadingOverlay: LoadingOverlay.extend({
      defaultProps: {
        loaderProps: { type: "dots" },
        overlayProps: { color: "#111315" },
      },
    }),
    Modal: Modal.extend({
      defaultProps: {
        centered: true,
        radius: "md",
        padding: 24,
        overlayProps: { backgroundOpacity: 0.8 },
      },
    }),
  },
});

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
