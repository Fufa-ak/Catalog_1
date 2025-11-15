import { MongoClient, Db } from 'mongodb';
import * as dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/product-catalog';

let client: MongoClient;
let database: Db;

export async function connectToDatabase(): Promise<Db> {
    if (database) {
        return database;
}

try {
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    database = client.db();
    console.log('✅ Connected to MongoDB');
    return database;
} catch (error) {
    console.error('❌ Failed to connect to MongoDB:', error);
    throw error;
    }
}

export async function closeDatabaseConnection(): Promise<void> {
    if (client) {
        await client.close();
    console.log('📊 MongoDB connection closed');
    }
}

export function getDatabase(): Db {
    if (!database) {
        throw new Error('Database not connected. Call connectToDatabase first.');
    }
    return database;
}