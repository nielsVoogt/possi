import { Hamburger, IceCream, Martini, Soup } from "lucide-react";

import MEAL_COURSES from "../../../constants/mealCourses";
import type { MealCourse } from "../../../types/mealCourse";
import { formatPrice } from "../../../utils/formatPrice";

const MealCourseStatistic = ({
  mealCourse,
  revenue,
}: {
  mealCourse: MealCourse;
  revenue: number;
}) => {
  const icon = (() => {
    switch (mealCourse) {
      case MEAL_COURSES.STARTER:
        return <Soup size={32} />;
      case MEAL_COURSES.MAIN:
        return <Hamburger size={32} />;
      case MEAL_COURSES.DESSERT:
        return <IceCream size={32} />;
      case MEAL_COURSES.DRINKS:
        return <Martini size={32} />;
    }
  })();

  return (
    <section className="relative flex flex-col w-full p-4 leading-snug transition-colors border rounded-sm bg-white/10 border-white/10">
      <div className="flex items-center gap-5">
        <div className="flex items-center justify-center h-full rounded-sm bg-white/10 aspect-square text-primary">
          {icon}
        </div>
        <div>
          <h1 className="text-sm leading-tight">{mealCourse}</h1>
          <h2 className="text-xl font-medium leading-tight">
            {formatPrice(revenue ?? 0)}
          </h2>
        </div>
      </div>
    </section>
  );
};

export default MealCourseStatistic;
