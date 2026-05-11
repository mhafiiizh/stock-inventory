import type { Context } from "hono";
import GetAllProductUseCase from "../../../../../Applications/product/GetAllProductUseCase";
import container from "../../../../../Infrastructures/container";
import GetProductByIDUseCase from "../../../../../Applications/product/GetProductByIDUseCase";
import AddProductUseCase from "../../../../../Applications/product/AddProductUseCase";
import UpdateProductUseCase from "../../../../../Applications/product/UpdateProductUseCase";
import DeleteProductUseCase from "../../../../../Applications/product/DeleteProductUseCase";
import type { ProductInput } from "./validation";

export const getAllProducts = async (c: Context) => {
  const getAllUseCase: GetAllProductUseCase = container.getInstance(
    GetAllProductUseCase.name,
  );

  const products = await getAllUseCase.execute();
  return c.json(
    {
      status: "success",
      message: "All product retrieved successfully",
      data: products,
    },
    200,
  );
};

export const getProductById = async (c: Context) => {
  const id = c.req.param("id");
  const useCase: GetProductByIDUseCase = container.getInstance(
    GetProductByIDUseCase.name,
  );
  const product = await useCase.execute(Number(id));

  return c.json(
    {
      status: "success",
      message: "Product retrieved successfully",
      data: product,
    },
    200,
  );
};

export const addProduct = async (c: Context) => {
  const addProductUseCase: AddProductUseCase = container.getInstance(
    AddProductUseCase.name,
  );
  const form = c.get("form");
  const input: ProductInput = form;

  await addProductUseCase.execute({
    name: input.name,
    price: input.price,
  });

  return c.json(
    {
      status: "success",
      message: "Product created successfully",
    },
    201,
  );
};

export const updateProduct = async (c: Context) => {
  const id = c.req.param("id");
  const form = c.get("form");
  const input: ProductInput = form;
  const updateProductUseCase: UpdateProductUseCase = container.getInstance(
    UpdateProductUseCase.name,
  );
  await updateProductUseCase.execute(
    {
      name: input.name,
      price: input.price,
    },
    Number(id),
  );
  return c.json(
    {
      status: "success",
      message: "Product updated successfully",
    },
    200,
  );
};

export const deleteProduct = async (c: Context) => {
  const id = c.req.param("id");
  const deleteProductUseCase: DeleteProductUseCase = container.getInstance(
    DeleteProductUseCase.name,
  );
  await deleteProductUseCase.execute(Number(id));
  return c.json(
    {
      status: "success",
      message: "Product deleted successfully",
    },
    200,
  );
};
