import { ObjectId } from 'mongodb';

export interface Supplier {
    _id?: ObjectId;
    companyName: string;
    contactName: string;
    phone: string;
    createdAt: Date;
}

export interface Product {
    _id?: ObjectId;
    name: string;
    description: string;
    price: number;
    category: string;
    supplierId: ObjectId;
    inStock: boolean;
    createdAt: Date;
}

export interface Customer {
    _id?: ObjectId;
    firstName: string;
    lastName: string;
    email: string;
    createdAt: Date;
}

export interface Review {
    _id?: ObjectId;
    productId: ObjectId;
    customerId: ObjectId;
    rating: number;
    comment?: string;
    createdAt: Date;
}

export interface CreateSupplierData {
    companyName: string;
    contactName: string;
    phone: string;
}

export interface CreateProductData {
    name: string;
    description: string;
    price: number;
    category: string;
    supplierId: ObjectId;
    inStock?: boolean;
}

export interface CreateCustomerData {
    firstName: string;
    lastName: string;
    email: string;
}

export interface CreateReviewData {
    productId: ObjectId;
    customerId: ObjectId;
    rating: number;
    comment?: string;
}

export interface ProductFilter {
    name?: string;
    category?: string;
    inStock?: boolean;
    minPrice?: number;
    maxPrice?: number;
}

export interface ProductWithRelations extends Product {
    supplier?: Supplier;
    reviews?: Review[];
    averageRating?: number;
}