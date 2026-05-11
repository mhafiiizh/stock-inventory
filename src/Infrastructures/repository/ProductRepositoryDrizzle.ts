import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import ProductRepository from "../../Domains/products/ProductRepository";
import Product from "../../Domains/products/entities/Product";
import { products } from "../db/schema";
import { eq } from "drizzle-orm";
import NotFoundError from "../../Commons/Exceptions/NotFoundError";

export default class ProductRepositoryDrizzle extends ProductRepository {
  drizzle: NodePgDatabase;

  constructor(drizzle: NodePgDatabase) {
    super();
    this.drizzle = drizzle;
  }

  async getProductById(id: number): Promise<Product> {
    const product = await this.drizzle
      .select()
      .from(products)
      .where(eq(products.id, id))
      .then((rows) => rows[0]);

    if (!product) throw new NotFoundError("Produk tidak ditemukan");

    return new Product({
      id: product?.id,
      name: product?.name!,
      price: product?.price!,
      createdAt: product?.createdAt,
      updatedAt: product?.updatedAt,
    });
  }

  async getAllProducts(): Promise<Product[]> {
    const productsData = await this.drizzle.select().from(products);
    return productsData.map((product) => {
      return new Product({
        id: product.id,
        name: product.name,
        price: product.price,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
      });
    });
  }

  async createProduct(payload: Product): Promise<void> {
    await this.drizzle
      .insert(products)
      .values({
        name: payload.name,
        price: payload.price,
      })
      .returning();
  }

  async updateProduct(payload: Product, id: number): Promise<void> {
    await this.drizzle
      .update(products)
      .set({
        name: payload.name,
        price: payload.price,
      })
      .where(eq(products.id, id))
      .returning();
  }

  async deleteProduct(id: number): Promise<void> {
    await this.drizzle.delete(products).where(eq(products.id, id)).returning();
  }
}
