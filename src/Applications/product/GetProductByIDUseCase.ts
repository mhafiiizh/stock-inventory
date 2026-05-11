import Product from "../../Domains/products/entities/Product";
import ProductRepository from "../../Domains/products/ProductRepository";

interface IGetProductByIDUseCasePayload {
  productRepository: ProductRepository;
}

export default class GetProductByIDUseCase {
  productRepository: ProductRepository;

  constructor(payload: IGetProductByIDUseCasePayload) {
    this.productRepository = payload.productRepository;
  }

  async execute(id: number) {
    const product = await this.productRepository.getProductById(id);

    return product;
  }
}
