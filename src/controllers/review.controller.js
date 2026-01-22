import { deleteReview } from "../repositories/review.repo.js";

export const removeReview = async (req, res) => {
  const success = await deleteReview(req.params.id, req.user.id);

  if (!success) {
    return res.status(403).json({
      message: "You can delete only your own review",
    });
  }

  res.json({ message: "Review deleted successfully" });
};
