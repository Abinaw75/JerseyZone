import express from "express";

import {
  registerUser,
  loginUser,
} from "../controllers/userAuthController.js";

import {
  getUserProfile,
  updateUserProfile,
} from "../controllers/userProfileController.js";

import protectUser from "../middleware/protectUser.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/profile", protectUser, getUserProfile);
router.put("/profile", protectUser, updateUserProfile);

router.get("/profile-test", protectUser, (req, res) => {
  res.json({
    message: "Customer authentication successful!",
    user: req.user,
  });
});

export default router;