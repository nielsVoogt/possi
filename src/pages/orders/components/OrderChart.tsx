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
      {orders?.length && (
        <ResponsiveContainer
          initialDimension={{ height: 150, width: 0 }} // <--- This is sooo weird but necessary to prevent widht/height errors from recharts
        >
          <LineChart
            className="border-0!"
            h={150}
            lineChartProps={{ responsive: true, height: 150 }}
            data={chartData}
            dataKey="month"
            tickLine="y"
            series={[{ name: "totalAmount", color: "violet.6" }]}
            curveType="linear"
            tooltipProps={{
              content: ({ label, payload }) => (
                <OrderChartTooltip
                  label={label}
                  payload={payload}
                  key={label}
                />
              ),
            }}
          />
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default OrderChart;
