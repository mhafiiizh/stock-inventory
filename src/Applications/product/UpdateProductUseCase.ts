import Product from "../../Domains/products/entities/Product";
import ProductRepository from "../../Domains/products/ProductRepository";

interface IUpdateProductUseCasePayload {
  productRepository: ProductRepository;
}

export default class UpdateProductUseCase {
  productRepository: ProductRepository;

  constructor(payload: IUpdateProductUseCasePayload) {
    this.productRepository = payload.productRepository;
  }

  async execute(useCasePayload: Pick<Product, "name" | "price">, id: number) {
    const payload = new Product(useCasePayload);
    const product = await this.productRepository.getProductById(id);

    await this.productRepository.updateProduct(payload, product?.id!);
  }
}
