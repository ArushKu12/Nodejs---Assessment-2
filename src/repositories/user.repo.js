import db from "../models/index.js";

export const findUserByEmail = (email) => {
    return db.User.findOne({where: {email}})
}

export const findUserById = (id) => {
    return db.User.findByPk(id);
}

export const createUser = (data) => {
    return db.User.create(data)
}

export const updateuserRole = async(userId , role) => {
    try {
        await db.User.update(
            {role},
            {
                where : {
                     userId
                }
            }
        )
    } catch (error) {
        
    }
}