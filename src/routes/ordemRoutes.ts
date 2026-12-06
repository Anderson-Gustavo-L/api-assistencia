import { Router } from "express";
import * as ordemController from "../controllers/ordemController";

const router = Router();

router.get("/", ordemController.recuperarTodas);

router.post("/", ordemController.cadastrar);

router.get("/:id", ordemController.recuperarPorId);

router.put("/:id", ordemController.atualizarPorId);

router.delete("/:id", ordemController.removerPorId);

export default router;
