import { LineChart } from "@mantine/charts";
import type { Order } from "../../../types/order";
import OrderChartTooltip from "./OrderChartTooltip";
import { ResponsiveContainer } from "recharts";
import useOrderChartData from "../hooks/useOrderChartData";

interface OrderChartProps {
  orders: Order[];
  selectedYear: string;
}

const OrderChart = ({ orders }: OrderChartProps) => {
  const { chartData } = useOrderChartData(orders);

  return (
    <div className="flex-1 p-5 pl-0 pt-8 mb-6 border rounded-[5px] bg-white/10 border-white/10 h-[200px]">
      {orders?.length ? (
        <ResponsiveContainer
          initialDimension={{ height: 150, width: 0 }} // <--- This is sooo weird but necessary to prevent widht/height errors from recharts
        >
          <LineChart
            series={[{ name: "totalAmount", color: "violet.6" }]}
            lineChartProps={{ responsive: true, height: 150 }}
            className="border-0!"
            curveType="linear"
            data={chartData}
            dataKey="month"
            tickLine="y"
            h={150}
            tooltipProps={{
              content: ({ label, payload }) => (
                <OrderChartTooltip
                  payload={payload}
                  label={label}
                  key={label}
                />
              ),
            }}
          />
        </ResponsiveContainer>
      ) : (
        <div className="flex items-center justify-center h-full text-white/50">
          No order data available for the selected year.
        </div>
      )}
    </div>
  );
};

export default OrderChart;
