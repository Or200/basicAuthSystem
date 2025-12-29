import {
  gelAllUsers,
  validUsername,
  getProducts,
} from "../services/supabase.js";
import express from "express";

const router = express();

router.get("/", async (req, res) => {
  const data = await gelAllUsers();
  console.log(data);
  res.send(data);
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const checkUser = await validUsername(username, password);
  res.json(checkUser);
});

router.get("/products", async (req, res) => {
  const username = req.headers["x-username"];
  const password = req.headers["x-password"];
  if (!username || !password) {
    return res.status(401).json({ error: "Unauthorized: Missing credentials" });
  }
  const checkUser = await validUsername(username, password);
  if (checkUser === "Login successful") {
    const products = await getProducts();
    res.status(200).json({ msg: products });
  } else {
    res.status(200).json({ msg: checkUser });
  }
});

export default router;
