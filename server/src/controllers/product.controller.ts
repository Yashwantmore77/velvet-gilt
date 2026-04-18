import { Request, Response } from 'express';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { z, ZodError } from 'zod';

// ─── Validation ───────────────────────────────────────────────────────

const createProductSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  longDescription: z.string().optional(),
  price: z.number().min(0, 'Price cannot be negative'),
  imageUrl: z.string().url('Invalid image URL'),
  gallery: z.array(z.string().url()).optional(),
  tags: z.array(z.string()).optional(),
  badge: z.string().optional(),
  category: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Category ID'),
  contents: z
    .array(z.object({ name: z.string(), description: z.string(), icon: z.string() }))
    .optional(),
  stock: z.number().min(0).optional(),
  slug: z.string().optional(),
  status: z.enum(['active', 'draft', 'archived']).optional(),
});

// ─── Controllers ──────────────────────────────────────────────────────

/**
 * GET /api/products
 * List products with pagination, search, filtering, and sorting.
 * (Frontend: only 'active' products)
 */
export const getProducts = async (req: Request, res: Response): Promise<void> => {
  const {
    page = '1',
    limit = '12',
    search,
    category, // This can be a slug or ID
    tags,
    sortBy = 'createdAt',
    order = 'desc',
    minPrice,
    maxPrice,
  } = req.query;

  const pageNum = Math.max(1, parseInt(page as string, 10));
  const limitNum = Math.min(50, Math.max(1, parseInt(limit as string, 10)));
  const skip = (pageNum - 1) * limitNum;

  // Build filter - only active products for public API
  const filter: any = { status: 'active' };

  if (search) {
    filter.$text = { $search: search as string };
  }

  if (category) {
    // Check if category is a slug or ID
    if (category.toString().match(/^[0-9a-fA-F]{24}$/)) {
      filter.category = category;
    } else {
      const catObj = await Category.findOne({ slug: category as string });
      if (catObj) filter.category = catObj._id;
    }
  }

  if (tags) {
    const tagList = (tags as string).split(',').map((t) => t.trim().toUpperCase());
    filter.tags = { $in: tagList };
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = parseFloat(minPrice as string);
    if (maxPrice) filter.price.$lte = parseFloat(maxPrice as string);
  }

  // Build sort
  const sortField = ['price', 'createdAt', 'averageRating', 'title'].includes(sortBy as string)
    ? (sortBy as string)
    : 'createdAt';
  const sortOrder = order === 'asc' ? 1 : -1;

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category')
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Product.countDocuments(filter),
  ]);

  res.json({
    products,
    total,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.ceil(total / limitNum),
  });
};

/**
 * GET /api/products/admin
 * Admin-only view with ALL products (Active, Draft, Archived)
 */
export const getAdminProducts = async (req: Request, res: Response): Promise<void> => {
  const {
    page = '1',
    limit = '50',
    search,
    status,
    category
  } = req.query;

  const pageNum = parseInt(page as string, 10);
  const limitNum = parseInt(limit as string, 10);
  const skip = (pageNum - 1) * limitNum;

  const filter: any = {};
  if (search) filter.title = { $regex: search, $options: 'i' };
  if (status) filter.status = status;
  if (category) filter.category = category;

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Product.countDocuments(filter),
  ]);

  res.json({
    products,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum)
  });
};

/**
 * GET /api/products/categories
 * Get all categories from the Category collection.
 */
export const getCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const { page = '1', limit = '10', search } = req.query;
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const skip = (pageNum - 1) * limitNum;

    const filter: any = {};
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    const [categories, total] = await Promise.all([
      Category.find(filter)
        .sort({ name: 1 })
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Category.countDocuments(filter)
    ]);

    res.json({ 
      categories,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum)
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch categories.' });
  }
};

/**
 * GET /api/products/:slug
 * Get a single product by slug.
 */
export const getProductBySlug = async (req: Request, res: Response): Promise<void> => {
  const product = await Product.findOne({ slug: req.params.slug, status: 'active' })
    .populate('category')
    .lean();

  if (!product) {
    res.status(404).json({ message: 'Product not found.' });
    return;
  }

  res.json({ product });
};

/**
 * POST /api/products
 * Create a new product. (Admin only)
 */
export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = createProductSchema.parse(req.body);
    const product = await Product.create(data);
    res.status(201).json({ message: 'Product created.', product });
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({ message: error.issues.map((e) => e.message).join(', ') });
      return;
    }
    throw error;
  }
};

/**
 * PUT /api/products/:id
 * Update a product. (Admin only)
 */
export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = createProductSchema.partial().parse(req.body);
    const product = await Product.findByIdAndUpdate(req.params.id, data, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }

    res.json({ message: 'Product updated.', product });
  } catch (error: unknown) {
    if (error instanceof ZodError) {
      res.status(400).json({ message: error.issues.map((e) => e.message).join(', ') });
      return;
    }
    throw error;
  }
};

/**
 * DELETE /api/products/:id
 * Archive a product instead of hard-deleting. (Admin only)
 */
export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { status: 'archived' },
    { new: true }
  );

  if (!product) {
    res.status(404).json({ message: 'Product not found.' });
    return;
  }

  res.json({ message: 'Product archived successfully.' });
};

