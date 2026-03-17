export type Condition = "Excellent" | "Good" | "Fair";

export type Bag = {
  id: string;
  brand: string;
  name: string;
  condition: Condition;
  price: number;
  imageUrl: string;
  description: string;
};

