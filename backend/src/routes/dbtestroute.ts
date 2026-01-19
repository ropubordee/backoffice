import express from "express";

import { Request, Response } from "express";
import pool from "../config/db";
const router = express.Router();
router.get("/testdb", async (req: Request, res: Response) => {
  try {
    const client = await pool.connect();
    await client.query("SELECT NOW()");
    client.release();

    res.status(200).json({ message: "Database connection suncessfull" });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Database connection failed", error: error });
  }
});

export default router;
