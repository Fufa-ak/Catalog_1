import { ObjectId, Filter } from 'mongodb';
import { BaseRepository } from './BaseRepository';
import { Product, CreateProductData, ProductFilter } from '../types';

export class ProductRepository extends BaseRepository<Product> {
  constructor() {
    super('products');
  }

  async createProduct(data: CreateProductData): Promise<Product> {
    const product: Omit<Product, '_id'> = {
      ...data,
      inStock: data.inStock ?? true,
      createdAt: new Date()
    };
    return this.create(product);
  }

  async findBySupplier(supplierId: ObjectId): Promise<Product[]> {
    return this.findAll({ supplierId } as Filter<Product>);
  }

  async findOutOfStock(): Promise<Product[]> {
    return this.findAll({ inStock: false } as Filter<Product>);
  }

  async searchProducts(filter: ProductFilter): Promise<Product[]> {
    const query: Filter<Product> = {};

    if (filter.name) {
      query.name = { $regex: filter.name, $options: 'i' };
    }

    if (filter.category) {
      query.category = filter.category;
    }

    if (filter.inStock !== undefined) {
      query.inStock = filter.inStock;
    }

    if (filter.minPrice !== undefined || filter.maxPrice !== undefined) {
      query.price = {};
      if (filter.minPrice !== undefined) query.price.$gte = filter.minPrice;
      if (filter.maxPrice !== undefined) query.price.$lte = filter.maxPrice;
    }

    return this.findAll(query);
  }

  async updateStockStatus(productId: ObjectId, inStock: boolean): Promise<Product | null> {
    return this.update(productId, { inStock } as Partial<Product>);
  }
}