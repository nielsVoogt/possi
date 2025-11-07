import { LoadingOverlay, ScrollArea } from "@mantine/core";

import type { ReactNode } from "react";
import clsx from "clsx";

interface ScrollableContainerProps {
  children: ReactNode;
  loading: boolean;
  className?: string;
}

const ScrollableContainer = ({
  children,
  loading,
  className,
}: ScrollableContainerProps) => {
  return (
    <div className={clsx("relative flex-1", className)}>
      <ScrollArea
        className="absolute top-0 bottom-0 left-0 right-0"
        type="always"
        h="100%"
      >
        <LoadingOverlay visible={loading} />
        <div className="p-4">{children}</div>
      </ScrollArea>
    </div>
  );
};

export default ScrollableContainer;
