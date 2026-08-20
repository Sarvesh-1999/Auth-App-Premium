import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: [true, "Email should be unique"],
    },
    password: {
      type: String,
      required: true,
      minLength: [6, "password should be atleast 6 characters"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true },
);

const UserModel = mongoose.model("user", userSchema);
export default UserModel;
