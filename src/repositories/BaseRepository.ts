/*import { Db, Collection, ObjectId, Filter, OptionalUnlessRequiredId } from 'mongodb';
import { getDatabase } from '../utils/Database';

export abstract class BaseRepository<T extends Document> {
  protected collectionName: string;
  protected db: Db;

  constructor(collectionName: string) {
    this.collectionName = collectionName;
    this.db = getDatabase();
  }

  protected getCollection(): Collection<T> {
    return this.db.collection<T>(this.collectionName);
  }

  async create(item: Omit<T, '_id'>): Promise<T> {
    const collection = this.getCollection();
    const result = await collection.insertOne(item as OptionalUnlessRequiredId<T>);
    return { ...item, _id: result.insertedId } as unknown as T;
  }

  async findById(id: ObjectId): Promise<T | null> {
    const collection = this.getCollection();
    return collection.findOne({ _id: id } as Filter<T>);
  }

  async findAll(filter: Filter<T> = {}): Promise<T[]> {
    const collection = this.getCollection();
    return collection.find(filter).toArray();
  }

  async update(id: ObjectId, updates: Partial<T>): Promise<T | null> {
    const collection = this.getCollection();
    const result = await collection.findOneAndUpdate(
      { _id: id } as Filter<T>,
      { $set: updates },
      { returnDocument: 'after' }
    );
    return result;
  }

  async delete(id: ObjectId): Promise<boolean> {
    const collection = this.getCollection();
    const result = await collection.deleteOne({ _id: id } as Filter<T>);
    return result.deletedCount === 1;
  }
}
*/

import { Db, Collection, ObjectId, Filter, OptionalUnlessRequiredId } from 'mongodb';
import { getDatabase } from '../utils/Database';

export abstract class BaseRepository<T extends Document> {
  protected collectionName: string;
  protected db: Db;

  constructor(collectionName: string) {
    this.collectionName = collectionName;
    this.db = getDatabase();
  }

  protected getCollection(): Collection<T> {
    return this.db.collection<T>(this.collectionName);
  }

  async create(item: Omit<T, '_id'>): Promise<T> {
    const collection = this.getCollection();
    const result = await collection.insertOne(item as OptionalUnlessRequiredId<T>);
    return { ...item, _id: result.insertedId } as unknown as T;
  }

  async findById(id: ObjectId): Promise<T | null> {
    const collection = this.getCollection();
    const result = await collection.findOne({ _id: id } as Filter<T>);
    return result as unknown as T | null;
  }

  async findAll(filter: Filter<T> = {}): Promise<T[]> {
    const collection = this.getCollection();
    const result = await collection.find(filter).toArray();
    return result as unknown as T[];
  }

  async update(id: ObjectId, updates: Partial<T>): Promise<T | null> {
    const collection = this.getCollection();
    const result = await collection.findOneAndUpdate(
      { _id: id } as Filter<T>,
      { $set: updates },
      { returnDocument: 'after' }
    );
    return result as unknown as T | null;
  }

  async delete(id: ObjectId): Promise<boolean> {
    const collection = this.getCollection();
    const result = await collection.deleteOne({ _id: id } as Filter<T>);
    return result.deletedCount === 1;
  }
}
