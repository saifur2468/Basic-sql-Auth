import { sql } from "../../db";
import type { NewOrder } from "../../types";
import authService from "./auth.service";

class OrderService {
  async createOrder({ customer_id, food, quantity, price }: NewOrder) {
    const user = await authService.getUserById(String(customer_id));

    if (!user) {
      throw new Error("User not found");
    }
    await sql`
      INSERT INTO orders (customer_id, quantity, food, price)
      VALUES (${customer_id}, ${quantity}, ${food}, ${price})
      RETURNING *
    `;
  }

  async getAllOrders() {
    const orders = await sql`SELECT * FROM orders`;
    return orders;
  }

  async deleteAllOrders() {
    await sql`DELETE FROM orders`;
  }
}

export default new OrderService();
