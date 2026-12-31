import type { Bill } from "@/types/recurringBills";

export const bills: Bill[] = [
  {
    _id: "1",
    name: "Spark Electric",
    avatar: "./spark.jpg",
    amount: 100,
    day: 2,
    status: "paid",
  },
  {
    _id: "2",
    name: "Aqua Flow",
    avatar: "./aqua.jpg",
    amount: 9.99,
    day: 28,
    status: "upcoming",
  },
  {
    _id: "3",
    name: "Pixel Playground",
    avatar: "./pixel.jpg",
    amount: 50,
    day: 11,
    status: "dueSoon",
  },
];
