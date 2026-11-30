// Import Mongoose to create the schema
import mongoose from "mongoose";

// Import bcrypt to hash passwords
import bcrypt from "bcrypt";

// Define User Schema
const userSchema = new mongoose.Schema(
  {
    // Username of the user
    username: {
      type: String,
      required: true,
      trim: true,
    },

    // Email must be unique for every user
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // User password
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
  },
  {
    // Automatically add createdAt and updatedAt
    timestamps: true,
  }
);

// Pre-save hook to hash password before saving
userSchema.pre("save", async function () {
  // Only hash password when it is new or modified
  if (!this.isModified("password")) {
    return;
  }

  // Generate password hash using bcrypt
  this.password = await bcrypt.hash(this.password, 10);
});

// Create User Model
const User = mongoose.model("User", userSchema);

// Export User Model
export default User;