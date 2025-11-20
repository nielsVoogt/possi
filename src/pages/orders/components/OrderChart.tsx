import { LineChart } from "@mantine/charts";
import type { Order } from "../../../types/order";
import OrderChartTooltip from "./OrderChartTooltip";
import { ResponsiveContainer } from "recharts";
import useOrderChartData from "../hooks/useOrderChartData";

interface OrderChartProps {
  orders: Order[];
  selectedYear: string;
}

const OrderChart = ({ orders, selectedYear }: OrderChartProps) => {
  const { chartData } = useOrderChartData(orders);

  return (
    <div className="flex-1 p-6 pt-8 pl-0 m-6 mb-0 border rounded-md bg-white/10 border-white/10 h-[200px]">
      {orders?.length && (
        <ResponsiveContainer
          initialDimension={{ height: 150, width: 0 }} // <--- This is sooo weird but necessary to prevent widht/height errors from recharts
        >
          <LineChart
            className="border-0!"
            h={150}
            lineChartProps={{ responsive: true, height: 150 }}
            data={chartData.filter((data) => data.year === selectedYear)}
            dataKey="month"
            tickLine="y"
            series={[{ name: "totalAmount", color: "violet.6" }]}
            curveType="linear"
            tooltipProps={{
              content: ({ label, payload }) => (
                <OrderChartTooltip label={label} payload={payload} />
              ),
            }}
          />
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default OrderChart;
