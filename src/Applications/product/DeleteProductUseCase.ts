import Product from "../../Domains/products/entities/Product";
import ProductRepository from "../../Domains/products/ProductRepository";

interface DeleteProductUseCasePayload {
  productRepository: ProductRepository;
}

export default class DeleteProductUseCase {
  productRepository: ProductRepository;

  constructor(payload: DeleteProductUseCasePayload) {
    this.productRepository = payload.productRepository;
  }

  async execute(id: number) {
    const product = await this.productRepository.getProductById(id);
    await this.productRepository.deleteProduct(product?.id!);
  }
}
