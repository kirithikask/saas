import { Schema, model, Document } from 'mongoose';

export interface IOrganization extends Document {
  name: string;
  webhookSecret: string;
  createdAt: Date;
}

const orgSchema = new Schema<IOrganization>(
  {
    name: { type: String, required: true, unique: true },
    // each org gets its own secret for verifying inbound webhooks
    webhookSecret: { type: String, required: true },
  },
  { timestamps: true }
);

export const Organization = model<IOrganization>('Organization', orgSchema);
