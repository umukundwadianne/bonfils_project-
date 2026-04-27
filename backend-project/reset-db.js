const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const resetDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB...');
        
        await mongoose.connection.db.dropDatabase();
        console.log('Database "sims" has been successfully reset.');
        
        process.exit(0);
    } catch (error) {
        console.error('Error resetting database:', error);
        process.exit(1);
    }
};

resetDB();
