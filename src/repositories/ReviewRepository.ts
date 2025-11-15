import { ObjectId } from 'mongodb';
import { BaseRepository } from './BaseRepository';
import { Review, CreateReviewData } from '../types';

export class ReviewRepository extends BaseRepository<Review> {
  constructor() {
    super('reviews');
  }

  async createReview(data: CreateReviewData): Promise<Review> {
    if (data.rating < 1 || data.rating > 5) {
      throw new Error('Rating must be between 1 and 5');
    }

    const review: Omit<Review, '_id'> = {
      ...data,
      createdAt: new Date()
    };
    return this.create(review);
  }

  async findByProductId(productId: ObjectId): Promise<Review[]> {
    const collection = this.getCollection();
    return collection
      .aggregate<Review>([
        { $match: { productId } },
        {
          $lookup: {
            from: 'customers',
            localField: 'customerId',
            foreignField: '_id',
            as: 'customer'
          }
        },
        { $unwind: '$customer' }
      ])
      .toArray();
  }

  async getAverageRating(productId: ObjectId): Promise<number> {
    const collection = this.getCollection();
    const result = await collection
      .aggregate<{ averageRating: number }>([
        { $match: { productId } },
        {
          $group: {
            _id: '$productId',
            averageRating: { $avg: '$rating' }
          }
        }
      ])
      .toArray();

    return result[0]?.averageRating || 0;
  }

  async checkUserReview(productId: ObjectId, customerId: ObjectId): Promise<boolean> {
    const collection = this.getCollection();
    const existingReview = await collection.findOne({
      productId,
      customerId
    });
    return !!existingReview;
  }
}