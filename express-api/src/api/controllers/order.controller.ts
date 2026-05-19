import type { Request, Response } from "express";

import { sendResponse } from "../../utils/sendResponse";
import orderService from "../services/order.service";

export const getAllOrders = async (req: Request, res: Response) => {
  const orders = await orderService.getAllOrders();
  sendResponse(res, {
    message: "Orders retrieved successfully",
    data: orders,
  });
};

export const createOrder = async (req: Request, res: Response) => {
  const { customer_id, quantity, food, price } = req.body;
  const newOrder = await orderService.createOrder({
    customer_id,
    quantity,
    food,
    price,
  });
  sendResponse(res, {
    message: "Order created successfully",
    data: newOrder,
  });
};

export const deleteAllOrders = async (req: Request, res: Response) => {
  await orderService.deleteAllOrders();
  sendResponse(res, {
    message: "All orders deleted successfully",
  });
};
