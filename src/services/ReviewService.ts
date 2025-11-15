import { ObjectId } from 'mongodb';
import { ReviewRepository } from '../repositories/ReviewRepository';
import { ProductRepository } from '../repositories/ProductRepository';
import { CustomerRepository } from '../repositories/CustomerRepository';
import { CreateReviewData } from '../types';

export class ReviewService {
    private reviewRepository: ReviewRepository;
    private productRepository: ProductRepository;
    private customerRepository: CustomerRepository;

    constructor() {
        this.reviewRepository = new ReviewRepository();
        this.productRepository = new ProductRepository();
        this.customerRepository = new CustomerRepository();
    }
    
    async addReview(reviewData: CreateReviewData) {
    const [product, customer] = await Promise.all([
        this.productRepository.findById(reviewData.productId),
        this.customerRepository.findById(reviewData.customerId)
    ]);

    if (!product) {
        throw new Error('Product not found');
    }

    if (!customer) {
        throw new Error('Customer not found');
    }

    const hasExistingReview = await this.reviewRepository.checkUserReview(
        reviewData.productId,
        reviewData.customerId
    );

    if (hasExistingReview) {
        throw new Error('Customer has already reviewed this product');
    }

    return this.reviewRepository.createReview(reviewData);
}

async getProductReviews(productId: ObjectId) {
    return this.reviewRepository.findByProductId(productId);
}

async getProductRating(productId: ObjectId) {
    const rating = await this.reviewRepository.getAverageRating(productId);
    return Number(rating.toFixed(2));
}
}