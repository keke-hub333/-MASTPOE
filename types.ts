export type Course = 'Starters' | 'Mains' | 'Dessert';

export type Dish = {
  id?: number;
  name: string;
  description: string;
  course: Course;
  price: number;
  image?: string; // 👈 added image support
};

