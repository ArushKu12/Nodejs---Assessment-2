import { placeOrder } from "../repositories/order.repo.js";

export const createOrder = async (req, res) => {
  try {
    const order = await placeOrder(req.user.id, req.body.items);
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
