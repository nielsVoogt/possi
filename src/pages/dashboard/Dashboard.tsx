import { HandCoins, Trophy } from "lucide-react";
import { LoadingOverlay, Select } from "@mantine/core";
import {
  getMostPopularDish,
  getMostProfitableDish,
  getSalesByMealCourse,
  getTotalRevenue,
} from "./utils/orderAnalytics";

import MEAL_COURSES from "../../constants/mealCourses";
import MealCourseStatistic from "./components/MealCourseStatistic";
import OrderChart from "./components/OrderChart";
import PageHeader from "../../components/pageHeader/PageHeader";
import { formatPrice } from "../../utils/formatPrice";
import { useMemo } from "react";
import useOrders from "../../hooks/useOrders";

const Dashboard = () => {
  const { orders, isLoading, selectedYear, setSelectedYear } = useOrders();

  const analytics = useMemo(() => {
    return {
      totalRevenue: getTotalRevenue(orders ?? []),
      mostPopular: getMostPopularDish(orders ?? []),
      mostProfitable: getMostProfitableDish(orders ?? []),
      salesByCourse: getSalesByMealCourse(orders ?? []),
    };
  }, [orders]);

  if (isLoading || !orders) return <p>Loading…</p>;

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Your restaurant statistics"
      ></PageHeader>

      <div className="flex-col flex-1 p-5 ">
        <LoadingOverlay visible={isLoading} />
        <div className="grid gap-5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-start">
              <small className="leading-snug opacity-50">Total revenue:</small>
              <div className="text-3xl font-medium">
                {formatPrice(analytics.totalRevenue)}
              </div>
            </div>
            <Select
              size="sm"
              value={selectedYear}
              checkIconPosition="right"
              onChange={(year) => year && setSelectedYear(year)}
              data={["2025", "2026"]}
            />
          </div>

          <div className="grid grid-cols-4 gap-5">
            <MealCourseStatistic
              mealCourse={MEAL_COURSES.STARTER}
              revenue={analytics.salesByCourse[MEAL_COURSES.STARTER]}
            />
            <MealCourseStatistic
              mealCourse={MEAL_COURSES.MAIN}
              revenue={analytics.salesByCourse[MEAL_COURSES.MAIN]}
            />
            <MealCourseStatistic
              mealCourse={MEAL_COURSES.DESSERT}
              revenue={analytics.salesByCourse[MEAL_COURSES.DESSERT]}
            />
            <MealCourseStatistic
              mealCourse={MEAL_COURSES.DRINKS}
              revenue={analytics.salesByCourse[MEAL_COURSES.DRINKS]}
            />
          </div>

          <div className="flex-1 p-5 pl-0 pt-8 border rounded-[5px] bg-white/10 border-white/10 h-[200px]">
            <OrderChart orders={orders ?? []} selectedYear={selectedYear} />
          </div>

          <h1 className="text-lg font-medium">Populairity</h1>
          <div className="grid grid-cols-2 gap-5">
            <section className="relative flex flex-col w-full p-4 leading-snug transition-colors border rounded-sm bg-white/10 border-white/10">
              <div className="flex items-center gap-5">
                <div className="flex items-center justify-center h-full rounded-sm bg-white/10 aspect-square">
                  <Trophy size={32} />
                </div>
                <div>
                  <h1 className="text-sm">Most popular dish:</h1>
                  <h2 className="text-xl font-medium">
                    {analytics.mostPopular.name ?? "N/A"}
                  </h2>
                  <p className="text-sm opacity-50">
                    {analytics.mostPopular.quantity
                      ? `${analytics.mostPopular.quantity} sold`
                      : "N/A"}
                  </p>
                </div>
              </div>
            </section>

            <section className="relative flex flex-col w-full p-4 leading-snug transition-colors border rounded-sm bg-white/10 border-white/10">
              <div className="flex items-center gap-5">
                <div className="flex items-center justify-center h-full rounded-sm bg-white/10 aspect-square">
                  <HandCoins size={32} />
                </div>
                <div>
                  <h1 className="text-sm">Most profitable dish:</h1>
                  <h2 className="text-xl font-medium">
                    {analytics.mostProfitable.name ?? "N/A"}
                  </h2>
                  <p className="text-sm opacity-50">
                    {formatPrice(analytics.mostProfitable.revenue ?? 0)}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
