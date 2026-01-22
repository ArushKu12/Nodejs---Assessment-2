import express from 'express'
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { adminMiddleware } from '../middlewares/admin.middleware.js';
import { updateUserRoleByAdmin } from '../controllers/admin.controller.js';

const router = express.Router();

router.put("/user/admin/update/:id",
    authMiddleware,
    adminMiddleware,
    updateUserRoleByAdmin
);

export default router