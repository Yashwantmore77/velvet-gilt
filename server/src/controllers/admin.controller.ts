import { Request, Response } from 'express';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

export const getDashboardStats = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [
      totalProducts,
      totalCategories,
      totalOrders,
      totalUsers,
      activeUsers,
      orders,
      categories
    ] = await Promise.all([
      Product.countDocuments({ status: 'active' }),
      Category.countDocuments({}),
      Order.countDocuments({}),
      User.countDocuments({}),
      User.countDocuments({ isActive: true }),
      Order.find({}).sort({ createdAt: -1 }).limit(5).populate('user', 'firstName lastName email'),
      Category.find({}).lean()
    ]);

    // Calculate real revenue from paid orders
    const paidOrders = await Order.find({ isPaid: true });
    const totalRevenue = paidOrders.reduce((acc, order) => acc + order.totalPrice, 0);

    // Mock trend for sparklines (in real app, calculate from daily history)
    const mockTrend = [30, 45, 35, 60, 55, 80, 75];

    res.json({
      kpis: {
        revenue: { value: `₹${totalRevenue.toLocaleString()}`, change: '+0%', trend: mockTrend },
        orders: { value: totalOrders.toString(), change: '+0%', trend: mockTrend },
        products: { value: totalProducts.toString(), change: '+0%', trend: mockTrend },
        categories: { value: totalCategories.toString(), change: '+0%', trend: mockTrend },
      },
      recentOrders: orders.map(o => ({
        id: `#${o._id.toString().slice(-4)}`,
        customer: (o.user as any)?.firstName || 'Guest',
        city: o.shippingAddress.city,
        amount: `₹${o.totalPrice.toLocaleString()}`,
        status: o.status,
        channel: o.paymentMethod === 'COD' ? 'COD' : 'Web'
      })),
      topCategories: categories.slice(0, 4).map((c, i) => ({
        name: c.name,
        count: 0, // In real app, aggregate product counts
        rev: '₹0',
        color: ['#7F77DD', '#1D9E75', '#EF9F27', '#D85A30'][i % 4]
      }))
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard intelligence.' });
  }
};

/**
 * GET /api/admin/users
 * List all users for administration.
 */
export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const { page = '1', limit = '10' } = req.query;
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const skip = (pageNum - 1) * limitNum;

    const [users, total] = await Promise.all([
      User.find({}).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
      User.countDocuments({})
    ]);

    res.json({ 
      users, 
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum)
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve users.' });
  }
};

/**
 * PATCH /api/admin/users/:id/toggle-status
 * Toggle a user's active/inactive status.
 */
export const toggleUserStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found.' });
      return;
    }

    if (user.role === 'admin') {
      res.status(400).json({ message: 'Administrative accounts status cannot be toggled.' });
      return;
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({ 
      message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully.`,
      user 
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update user status.' });
  }
};
