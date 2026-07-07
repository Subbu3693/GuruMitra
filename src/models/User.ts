import mongoose, { Document, Model, Schema } from "mongoose";

export type UserRole = "parent" | "mentor" | "admin";
export type VerificationStatus = 
  | "Pending Verification" 
  | "Waiting for Verification"
  | "Verified" 
  | "Finding Mentor" 
  | "Mentor Assigned" 
  | "Completed" 
  | "Rejected";

export interface IUser extends Document {
  phone: string;
  passwordHash: string;
  role: UserRole;
  status: VerificationStatus;
  profileData: any; // Using Mixed for flexible MVP profile data (parent vs mentor details)
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    phone: { 
      type: String, 
      required: true, 
      unique: true, 
      trim: true 
    },
    passwordHash: { 
      type: String, 
      required: true 
    },
    role: { 
      type: String, 
      enum: ["parent", "mentor", "admin"], 
      required: true 
    },
    status: { 
      type: String, 
      enum: [
        "Pending Verification", 
        "Waiting for Verification",
        "Verified", 
        "Finding Mentor", 
        "Mentor Assigned", 
        "Completed", 
        "Rejected"
      ], 
      default: "Pending Verification" 
    },
    profileData: { 
      type: Schema.Types.Mixed, 
      default: {} 
    }
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt
  }
);

// Prevent mongoose from recompiling the model upon hot-reloads
const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export default User;
