import { createContainer } from "instances-container";
import db from "./db";
import ProductRepository from "../Domains/products/ProductRepository";
import ProductRepositoryDrizzle from "./repository/ProductRepositoryDrizzle";
import AddProductUseCase from "../Applications/product/AddProductUseCase";
import UpdateProductUseCase from "../Applications/product/UpdateProductUseCase";
import GetProductByIDUseCase from "../Applications/product/GetProductByIDUseCase";
import DeleteProductUseCase from "../Applications/product/DeleteProductUseCase";
import GetAllProductUseCase from "../Applications/product/GetAllProductUseCase";

const container = createContainer();

container.register([
  {
    key: ProductRepository.name,
    Class: ProductRepositoryDrizzle,
    parameter: {
      dependencies: [
        {
          concrete: db,
        },
      ],
    },
  },
]);

container.register([
  {
    key: AddProductUseCase.name,
    Class: AddProductUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "productRepository",
          internal: ProductRepository.name,
        },
      ],
    },
  },
  {
    key: UpdateProductUseCase.name,
    Class: UpdateProductUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "productRepository",
          internal: ProductRepository.name,
        },
      ],
    },
  },
  {
    key: GetProductByIDUseCase.name,
    Class: GetProductByIDUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "productRepository",
          internal: ProductRepository.name,
        },
      ],
    },
  },
  {
    key: DeleteProductUseCase.name,
    Class: DeleteProductUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "productRepository",
          internal: ProductRepository.name,
        },
      ],
    },
  },
  {
    key: GetAllProductUseCase.name,
    Class: GetAllProductUseCase,
    parameter: {
      injectType: "destructuring",
      dependencies: [
        {
          name: "productRepository",
          internal: ProductRepository.name,
        },
      ],
    },
  },
]);

export default container;
