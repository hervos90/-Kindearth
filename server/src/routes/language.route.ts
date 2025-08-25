import express from "express";
import languages from "../data/languages.json";

const router = express.Router();

router.get("/languages", (req, res) => {
  res.json(languages);
});

export default router;
