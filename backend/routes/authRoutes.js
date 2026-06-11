
import express from "express";

import {
registerUser,
loginUser,
getUsers,
updateUser,
deleteUser
}
from "../controllers/authcontroller.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/users", getUsers);

// NEW ROUTES
router.patch("/users/:id", updateUser);

router.delete("/users/:id", deleteUser);

export default router;