import { connectToDatabase, closeDatabaseConnection } from '../utils/Database';
import { SupplierRepository } from '../repositories/SupplierRepository';
import { ProductRepository } from '../repositories/ProductRepository';
import { CustomerRepository } from '../repositories/CustomerRepository';

async function seed() {
    try {
    await connectToDatabase();

    const supplierRepo = new SupplierRepository();
    const productRepo = new ProductRepository();
    const customerRepo = new CustomerRepository();

    const db = await connectToDatabase();
    await db.collection('suppliers').deleteMany({});
    await db.collection('products').deleteMany({});
    await db.collection('customers').deleteMany({});
    await db.collection('reviews').deleteMany({});

    console.log('🌱 Seeding database...');

    const supplier1 = await supplierRepo.createSupplier({
        companyName: "ElectroTech Ltd.",
        contactName: "Mike Johnson",
        phone: "+1987654321"
    });

    const supplier2 = await supplierRepo.createSupplier({
        companyName: "Home Appliances Co.",
        contactName: "Sarah Wilson",
        phone: "+1122334455"
    });

    const products = await Promise.all([
        productRepo.createProduct({
        name: "Smartphone X",
        description: "Latest smartphone model",
        price: 699.99,
        category: "Electronics",
        supplierId: supplier1._id!,
        inStock: true
    }),
    
    productRepo.createProduct({
        name: "Bluetooth Headphones",
        description: "Noise-cancelling headphones",
        price: 149.99,
        category: "Audio",
        supplierId: supplier1._id!,
        inStock: true
    }),
    productRepo.createProduct({
        name: "Coffee Maker",
        description: "Automatic coffee machine",
        price: 89.99,
        category: "Kitchen",
        supplierId: supplier2._id!,
        inStock: false
    }),
    productRepo.createProduct({
        name: "Laptop Pro",
        description: "High-performance laptop",
        price: 1299.99,
        category: "Electronics",
        supplierId: supplier1._id!,
        inStock: true
    })
    ]);

    const customers = await Promise.all([
        customerRepo.createCustomer({
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com"
    }),
    
    customerRepo.createCustomer({
        firstName: "Jane",
        lastName: "Smith",
        email: "jane.smith@example.com"
    })
    ]);

    console.log('✅ Database seeded successfully!');
    console.log(`   - ${(await supplierRepo.findAll()).length} suppliers`);
    console.log(`   - ${(await productRepo.findAll()).length} products`);
    console.log(`   - ${(await customerRepo.findAll()).length} customers`);

} catch (error) {
    console.error('❌ Seeding error:', error);
} finally {
    await closeDatabaseConnection();
}}

seed();