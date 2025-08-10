import mongoose from "mongoose";

const connectDb = async() => {
    try {
        const URI = process.env.MONGODB_URI

        await mongoose.connect(URI)
        console.log('Database Connected');
    } catch (error) {
        console.log('Database Connection failed !!');
    }
}

export default connectDb;