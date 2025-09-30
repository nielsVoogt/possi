import "./style.css";
import "@mantine/core/styles.css";

import { MantineProvider, createTheme } from "@mantine/core";

import App from "./App.tsx";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const theme = createTheme({});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider theme={theme}>
      <App />
    </MantineProvider>
  </StrictMode>
);
