import { Paper } from "@mantine/core";
import { formatPrice } from "../../../utils/formatPrice";

interface OrderChartTooltipProps {
  label: React.ReactNode;
  payload: readonly { month: string; value: number }[];
}

function OrderChartTooltip({ label, payload }: OrderChartTooltipProps) {
  if (!payload) return null;

  return (
    <Paper px="md" py="sm" withBorder shadow="md" radius="md">
      <p className="font-semibold">{label}</p>
      {payload.map((item, index) => (
        <div key={item.month + index} className="text-sm">
          Revenue: {formatPrice(item.value)}
        </div>
      ))}
    </Paper>
  );
}

export default OrderChartTooltip;
