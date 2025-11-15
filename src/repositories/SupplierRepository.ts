import { ObjectId } from 'mongodb';
import { BaseRepository } from './BaseRepository';
import { Supplier, CreateSupplierData } from '../types';

export class SupplierRepository extends BaseRepository<Supplier> {
  constructor() {
    super('suppliers');
  }

  async createSupplier(data: CreateSupplierData): Promise<Supplier> {
    const supplier: Omit<Supplier, '_id'> = {
      ...data,
      createdAt: new Date()
    };
    return this.create(supplier);
  }

  async findByCompanyName(companyName: string): Promise<Supplier | null> {
    const collection = this.getCollection();
    return collection.findOne({ companyName });
  }

  async findBySupplier(supplierId: ObjectId): Promise<any[]> {
        const collection = this.db.collection('products'); 
        return await collection.find({ supplierId }).toArray();
    }
}