import { getProducts } from "../repositories/product.repo.js"

export const listProducts = async (req ,res) => {
    try {
        const data = await getProducts(req.query);
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch products" });
    }
}