import type { MEAL_COURSES } from "../constants/mealCourses";

export type MealCourse = (typeof MEAL_COURSES)[keyof typeof MEAL_COURSES];
