import express from "express";
import {
    getEmpleado,
    getEmpleadoByNombre,
    createEmpleado,
    updateEmpleado,
    deleteEmpleado
} from "./empleado.controller.js";

const router = express.Router();

router.get("/empleado", getEmpleado);
router.get("/empleado/nombre/:nombre", getEmpleadoByNombre);
router.post("/empleado", createEmpleado);
router.put("/empleado/:codigo", updateEmpleado);
router.delete("/empleado/:codigo", deleteEmpleado);

export default router;