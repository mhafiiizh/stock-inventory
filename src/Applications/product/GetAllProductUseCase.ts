import Product from "../../Domains/products/entities/Product";
import ProductRepository from "../../Domains/products/ProductRepository";

interface IGetAllProductUseCasePayload {
  productRepository: ProductRepository;
}

export default class GetAllProductUseCase {
  productRepository: ProductRepository;

  constructor(payload: IGetAllProductUseCasePayload) {
    this.productRepository = payload.productRepository;
  }

  async execute() {
    const products = await this.productRepository.getAllProducts();

    return products;
  }
}
