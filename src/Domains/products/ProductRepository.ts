import Product from "./entities/Product";

export default abstract class ProductRepository {
  async getAllProducts(): Promise<Product[]> {
    throw new Error("PRODUCT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async getProductById(id: number): Promise<Product | null> {
    throw new Error("PRODUCT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async createProduct(product: Product): Promise<void> {
    throw new Error("PRODUCT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async updateProduct(product: Product, id: number): Promise<void> {
    throw new Error("PRODUCT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }

  async deleteProduct(id: number): Promise<void> {
    throw new Error("PRODUCT_REPOSITORY.METHOD_NOT_IMPLEMENTED");
  }
}
