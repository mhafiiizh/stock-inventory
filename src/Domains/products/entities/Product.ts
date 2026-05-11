interface IProductPayload {
  id?: number | undefined;
  name: string;
  price: number;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;
}

export default class Product {
  id?: number | undefined;
  name: string;
  price: number;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;

  constructor(payload: IProductPayload) {
    this.id = payload.id;
    this.name = payload.name;
    this.price = payload.price;
    this.createdAt = payload.createdAt;
    this.updatedAt = payload.updatedAt;
  }
}
