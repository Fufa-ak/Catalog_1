import { ObjectId } from 'mongodb';
import { ProductRepository } from '../repositories/ProductRepository';
import { ReviewRepository } from '../repositories/ReviewRepository';
import { SupplierRepository } from '../repositories/SupplierRepository';
import { CreateProductData, ProductFilter, ProductWithRelations } from '../types';

export class ProductService {
    private productRepository: ProductRepository;
    private reviewRepository: ReviewRepository;
    private supplierRepository: SupplierRepository;
    
    constructor() {
    this.productRepository = new ProductRepository();
    this.reviewRepository = new ReviewRepository();
    this.supplierRepository = new SupplierRepository();
}

async createProduct(productData: CreateProductData) {
    return this.productRepository.createProduct(productData);
}

async getProductWithDetails(id: ObjectId): Promise<ProductWithRelations | null> {
    const product = await this.productRepository.findById(id);
    if (!product) return null;

    const [supplier, reviews, averageRating] = await Promise.all([
        this.supplierRepository.findById(product.supplierId),
        this.reviewRepository.findByProductId(id),
        this.reviewRepository.getAverageRating(id)
    ]);

    return {
        ...product,
        supplier: supplier ?? undefined,
        reviews,
        averageRating: Number(averageRating.toFixed(2))
    };
}

async searchProducts(filter: ProductFilter) {
    return this.productRepository.searchProducts(filter);
}

async getProductsBySupplier(supplierId: ObjectId) {
    return this.productRepository.findBySupplier(supplierId);
}

async getOutOfStockProducts() {
    return this.productRepository.findOutOfStock();
}

async updateStockStatus(productId: ObjectId, inStock: boolean) {
    return this.productRepository.updateStockStatus(productId, inStock);
}

async getAllProducts() {
    return this.productRepository.findAll();
}
}