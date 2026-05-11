import { Hono } from "hono";
import {
  addProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from "./controller";
import validator from "../middlewares/validator";
import { productSchema } from "./validation";

const productRoutes = new Hono();

productRoutes.get("/", getAllProducts);
productRoutes.post("/", validator(productSchema), addProduct);
productRoutes.get("/:id", getProductById);
productRoutes.put("/:id", validator(productSchema), updateProduct);
productRoutes.delete("/:id", deleteProduct);

export default productRoutes;
