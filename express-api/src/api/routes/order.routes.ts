import { Router } from "express";

import { auth, authorizeRoles } from "../../middleware/auth";
import { createOrder, deleteAllOrders, getAllOrders } from "../controllers/order.controller";

const router = Router();

router.get("/all", auth, authorizeRoles("admin"), getAllOrders);
router.post("/", auth, authorizeRoles("admin"), createOrder);

router.delete("/delete-all", auth, authorizeRoles("super_admin"), deleteAllOrders);

export default router;
