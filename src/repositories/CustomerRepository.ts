import { BaseRepository } from './BaseRepository';
import { Customer, CreateCustomerData } from '../types';

export class CustomerRepository extends BaseRepository<Customer> {
  constructor() {
    super('customers');
  }

  async createCustomer(data: CreateCustomerData): Promise<Customer> {
    const customer: Omit<Customer, '_id'> = {
      ...data,
      createdAt: new Date()
    };
    return this.create(customer);
  }

  async findByEmail(email: string): Promise<Customer | null> {
    const collection = this.getCollection();
    return collection.findOne({ email });
  }
}