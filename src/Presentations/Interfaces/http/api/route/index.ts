import { Hono } from "hono";
import productRoutes from "../products/routes";

const router = new Hono();

router.route("/products", productRoutes);

export default router;
