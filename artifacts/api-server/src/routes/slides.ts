import { Router, type IRouter } from "express";
import slidesData from "../config/slides.json";

const router: IRouter = Router();

router.get("/slides", (_req, res) => {
  res.json(slidesData);
});

export default router;
