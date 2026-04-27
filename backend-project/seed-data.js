const mongoose = require('mongoose');
const dotenv = require('dotenv');
const SparePart = require('./models/SparePart');
const StockIn = require('./models/StockIn');

dotenv.config();

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB for Big Seed...');

        // Clear existing data
        await SparePart.deleteMany({});
        await StockIn.deleteMany({});

        const parts = [
            { name: 'Toyota Hilux Oil Filter', category: 'Engine (Moteur)', quantity: 25, unitPrice: 12000, totalPrice: 300000 },
            { name: 'Pneu Frontal (195/65R15)', category: 'Suspension', quantity: 12, unitPrice: 65000, totalPrice: 780000 },
            { name: 'Plaquette de Frein (Toyota)', category: 'Brakes (Freinage)', quantity: 18, unitPrice: 28000, totalPrice: 504000 },
            { name: 'Batterie Bosch 12V (N70)', category: 'Electrical (Electricité)', quantity: 6, unitPrice: 145000, totalPrice: 870000 },
            { name: 'Total Quartz 9000 (5L)', category: 'Maintenance', quantity: 15, unitPrice: 52000, totalPrice: 780000 },
            { name: 'Bougies NGK (Set of 4)', category: 'Engine (Moteur)', quantity: 30, unitPrice: 15000, totalPrice: 450000 },
            { name: 'Amortisseur AR (Toyota)', category: 'Suspension', quantity: 4, unitPrice: 85000, totalPrice: 340000 },
            { name: 'Alternateur Kia Sportage', category: 'Electrical (Electricité)', quantity: 3, unitPrice: 220000, totalPrice: 660000 },
            { name: 'Kit d\'Embrayage (Clutch)', category: 'Transmission', quantity: 2, unitPrice: 185000, totalPrice: 370000 },
            { name: 'Filtre à Carburant (Petrol)', category: 'Maintenance', quantity: 20, unitPrice: 9500, totalPrice: 190000 }
        ];

        const createdParts = await SparePart.insertMany(parts);
        
        const stockIns = createdParts.map(part => ({
            sparePart: part._id,
            stockInQuantity: part.quantity,
            stockInDate: new Date(Date.now() - Math.floor(Math.random() * 1000000000)) // Random dates in past
        }));

        await StockIn.insertMany(stockIns);
        console.log(`✅ Successfully seeded ${createdParts.length} Rwandan parts and stock entries.`);
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
