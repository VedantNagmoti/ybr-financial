import mongoose, { Schema, Document } from "mongoose";

export interface IContactLog extends Document {
  clientName: string;
  contactNumber: string;
  preferredTime: string;
  portfolioContext: string;
  status: "Pending" | "Processed" | "Archived";
  createdAt: Date;
}

const ContactLogSchema: Schema = new Schema({
  clientName: { type: String, required: true },
  contactNumber: { type: String, required: true },
  preferredTime: { type: String, required: true },
  portfolioContext: { type: String, required: true },
  status: { type: String, enum: ["Pending", "Processed", "Archived"], default: "Pending" },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.ContactLog || mongoose.model<IContactLog>("ContactLog", ContactLogSchema);