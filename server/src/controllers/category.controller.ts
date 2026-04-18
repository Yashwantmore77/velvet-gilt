import { Request, Response } from 'express';
import Category from '../models/Category.js';
import { z, ZodError } from 'zod';

const categorySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  slug: z.string().min(1, 'Slug is required'),
  description: z.string().optional(),
  icon: z.string().optional(),
  type: z.enum(['system', 'custom']).default('custom'),
});

export const getCategories = async (_req: Request, res: Response): Promise<void> => {
  const categories = await Category.find({}).sort({ name: 1 }).lean();
  res.json({ categories });
};

export const createCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = categorySchema.parse(req.body);
    const category = await Category.create(data);
    res.status(201).json({ message: 'Category created.', category });
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({ message: error.issues.map(e => e.message).join(', ') });
      return;
    }
    res.status(500).json({ message: 'Failed to create category.' });
  }
};

export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = categorySchema.partial().parse(req.body);
    const category = await Category.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!category) {
      res.status(404).json({ message: 'Category not found.' });
      return;
    }
    res.json({ message: 'Category updated.', category });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update category.' });
  }
};

export const deleteCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      res.status(404).json({ message: 'Category not found.' });
      return;
    }

    if (category.type === 'system') {
      res.status(403).json({ message: 'System categories cannot be deleted.' });
      return;
    }

    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Category deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete category.' });
  }
};
