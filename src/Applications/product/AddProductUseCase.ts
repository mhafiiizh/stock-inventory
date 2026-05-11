import Product from "../../Domains/products/entities/Product";
import ProductRepository from "../../Domains/products/ProductRepository";

interface IAddProductUseCasePayload {
  productRepository: ProductRepository;
}

export default class AddProductUseCase {
  productRepository: ProductRepository;

  constructor(payload: IAddProductUseCasePayload) {
    this.productRepository = payload.productRepository;
  }

  async execute(useCasePayload: Pick<Product, "name" | "price">) {
    const payload = new Product(useCasePayload);
    await this.productRepository.createProduct(payload);
  }
}
