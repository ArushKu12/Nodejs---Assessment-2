export const updateUserRoleByAdmin = async (req , res) => {
    try {
        const user = await findUserById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await updateUserRole(id, role);

    return res.json({
      message: "User role updated successfully",
    });
    } catch (error) {
        return res.status(500).json({
      message: "Failed to update user role",
    });
    }
}