import { ObjectId } from 'mongodb';
import { SupplierRepository } from '../repositories/SupplierRepository';
import { CreateSupplierData } from '../types';

export class SupplierService {
private supplierRepository: SupplierRepository;

constructor() {
    this.supplierRepository = new SupplierRepository();
}

async createSupplier(data: CreateSupplierData) {
    return this.supplierRepository.createSupplier(data);
}

async getSupplierWithProducts(supplierId: ObjectId) {
    const [supplier, products] = await Promise.all([
        this.supplierRepository.findById(supplierId),
        this.supplierRepository.findBySupplier(supplierId)
    ]);

    return {
        supplier,
        products
    };
}

async getAllSuppliers() {
    return this.supplierRepository.findAll();
    }
}