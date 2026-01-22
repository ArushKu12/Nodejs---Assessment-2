import db from "../models/index.js";

export const placeOrder = async (userId, items) => {
  const t = await db.sequelize.transaction();

  try {
    let total = 0;

    const order = await db.Order.create(
      { userId },
      { transaction: t }
    );

    for (const item of items) {
      const product = await db.Product.findByPk(item.productId);

      if (!product || product.stock < item.quantity) {
        throw new Error("Product unavailable");
      }

      total += product.price * item.quantity;

      await db.OrderProduct.create(
        {
          orderId: order.id,
          productId: product.id,
          quantity: item.quantity,
          priceAtPurchase: product.price,
        },
        { transaction: t }
      );

      product.stock -= item.quantity;
      await product.save({ transaction: t });
    }

    order.totalAmount = total;
    await order.save({ transaction: t });

    await t.commit();
    return order;
  } catch (error) {
    await t.rollback();
    throw error;
  }
};
