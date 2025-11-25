import mongoose from "mongoose";


export const dbConnect = () => {
  const URI = process.env.MONGODB_URI;
  mongoose
    .connect(URI)
    .then(() => console.log("MongoDB connected!"))
    .catch((error) => console.log("MongoDB Error!", error.message));
};
