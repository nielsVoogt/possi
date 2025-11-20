import { Paper, Text } from "@mantine/core";

import { formatPrice } from "../../../utils/formatPrice";

interface OrderChartTooltipProps {
  label: React.ReactNode;
  payload: readonly { month: string; value: number }[];
}

function OrderChartTooltip({ label, payload }: OrderChartTooltipProps) {
  if (!payload) return null;

  return (
    <Paper px="md" py="sm" withBorder shadow="md" radius="md">
      <Text fw={500} mb={5}>
        {label}
      </Text>
      {payload.map((item) => (
        <div key={item.month} className="text-sm">
          Revenue: {formatPrice(item.value)}
        </div>
      ))}
    </Paper>
  );
}

export default OrderChartTooltip;
