import {
  Button,
  Input,
  InputWrapper,
  LoadingOverlay,
  MantineProvider,
  Modal,
  SegmentedControl,
  createTheme,
} from "@mantine/core";

import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import buttonClasses from "./styles/modules/Button.module.css";
import inputClasses from "./styles/modules/Input.module.css";
import inputWrapperClasses from "./styles/modules/InputWrapper.module.css";
import segmentedControlClasses from "./styles/modules/SegmentedControl.module.css";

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
    SegmentedControl: SegmentedControl.extend({
      classNames: segmentedControlClasses,
    }),
    Input: Input.extend({
      classNames: inputClasses,
    }),
    Modal: Modal.extend({
      defaultProps: {
        centered: true,
        radius: "md",
        overlayProps: { backgroundOpacity: 0.8 },
        classNames: {
          header: "p-6 ",
          title: "font-medium text-xl",
          body: "p-6 pt-0",
        },
        withOverlay: true,
      },
    }),
  },
});

const Mantine = ({ children }: { children: React.ReactNode }) => {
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
