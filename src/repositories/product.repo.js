import { Op } from "sequelize";
import db from "../models/index.js";

export const getProducts = async({
    search,
    category,
    minPrice,
    maxPrice,
    page =1,
    limit = 10,
}) => {
    const where = {};

    if(search) where.name = {[Op.iLike] : `%${search}%`};

    if(category) where.category = category;

    if(minPrice || maxPrice) {
        where.price = {}
        if(minPrice) where.price[Op.gte] = minPrice;
        if(maxPrice) where.price[Op.lte] = maxPrice;
    }

    const offset = (page -1) * limit;

    const {rows , count} = await db.Product.findAndCountAll({
        where,
        limit,
        offset
    })

    return {
        products: rows,
    total: count,
    page,
    totalPages: Math.ceil(count / limit),
    }
}