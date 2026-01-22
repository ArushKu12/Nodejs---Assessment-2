import db from "../models/index.js";

export const deleteReview = async (reviewId, userId) => {
  const review = await db.Review.findOne({
    where: { id: reviewId, userId },
  });

  if (!review) return null;

  const productId = review.productId;
  await review.destroy();

  // Recalculate rating
  const stats = await db.Review.findAll({
    where: { productId },
    attributes: [
      [db.Sequelize.fn("AVG", db.Sequelize.col("rating")), "avgRating"],
    ],
    raw: true,
  });

  const avgRating = stats[0].avgRating || 0;

  await db.Product.update(
    { rating: avgRating },
    { where: { id: productId } }
  );

  return true;
};
