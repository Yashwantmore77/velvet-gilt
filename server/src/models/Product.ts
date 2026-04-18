import mongoose, { Document, Schema } from 'mongoose';

export interface IProductContent {
  name: string;
  description: string;
  icon: string;
}

export interface IProductReview {
  author: string;
  rating: number;
  comment: string;
  date?: string;
}

export interface IProduct extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  price: number;
  imageUrl: string;
  gallery: string[];
  tags: string[];
  badge?: string;
  category: mongoose.Types.ObjectId;
  contents: IProductContent[];
  stock: number;
  status: 'active' | 'draft' | 'archived';
  averageRating: number;
  numReviews: number;
  reviews: IProductReview[];
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    title: { type: String, required: [true, 'Product title is required'], trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: [true, 'Description is required'] },
    longDescription: { type: String },
    price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
    imageUrl: { type: String, required: [true, 'Image URL is required'] },
    gallery: [{ type: String }],
    tags: [{ type: String }],
    badge: { type: String },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category reference is required'],
    },
    contents: [
      {
        name: { type: String, required: true },
        description: { type: String, required: true },
        icon: { type: String, required: true },
        _id: false,
      },
    ],
    reviews: [
      {
        author: { type: String, required: true },
        rating: { type: Number, required: true },
        comment: { type: String, required: true },
        date: { type: String },
        _id: false,
      },
    ],
    stock: { type: Number, default: 50, min: 0 },
    status: {
      type: String,
      enum: ['active', 'draft', 'archived'],
      default: 'active',
    },
    averageRating: { type: Number, default: 0, min: 0, max: 5 },
    numReviews: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Generate slug from title before validation
productSchema.pre('validate', function () {
  if (this.isModified('title') && !this.isModified('slug')) {
    (this as any).slug = (this as any).title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
});

// Indexes for efficient queries
productSchema.index({ category: 1, price: 1 });
productSchema.index({ tags: 1 });
productSchema.index({ title: 'text', description: 'text' });

const Product = mongoose.model<IProduct>('Product', productSchema);
export default Product;
