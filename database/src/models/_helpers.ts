import { Schema, model, models, Model } from "mongoose";

// Registers a model only once (safe with hot-reload / multiple imports)
export const m = (name: string, schema: Schema): Model<any> =>
  (models[name] as Model<any>) || model<any>(name, schema);

// createdAt / updatedAt on every collection
export const T = { timestamps: true };
