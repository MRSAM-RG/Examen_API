import * as empleadoModule from "./empleado.modules.js";

export async function getEmpleado(req, res) {
    try{
        const empleado = await empleadoModule.getEmpleados();

        res.status(200).send({
            status: "ok",
            data: empleado
        });
    }
    catch (error) {
        console.error("Error en getEmpleado:", error);
        res.status(500).json({ error: "Error en el servidor" });
    }
}

export async function getEmpleadoByNombre(req, res) {
    try{
        const nombre = req.params.nombre;

        const empleado = await empleadoModule.getEmpleadoByNombreDb(nombre);
        /* console.log('Empleado encontrado:', nombre, empleado); */

        if (!empleado) 
        {
            console.log('Empleado no encontrado:', nombre);
            return res.status(404).json({error: 'Empleado no encontrado'});
        }
        res.status(200).send({
            status: "ok",
            data: empleado,
        });
    }
    catch (error) {
        console.error("Error en getEmpleadoByNombre:", error);
        res.status(500).json({ error: "Error en el servidor" });
    }
}

export async function createEmpleado(req, res) {
    try{
        const empleado = await empleadoModule.createEmpleado(req.body);
        console.log("Empleado creado:", empleado);

        res.status(200).send({
            status: "ok",
            data: empleado
        });
    }
    catch (error) {
        console.error("Error en createEmpleado:", error);
        res.status(500).json({ error: "Error en el servidor" });
    }
}

export async function updateEmpleado(req, res) {
    try{
        const empleado = await empleadoModule.updateEmpleado(req.params.codigo, req.body);
        console.log("Empleado actualizado:", empleado);

        res.status(200).send({
            status: "ok",
            data: empleado
        });
    }
    catch (error) {
        console.error("Error en updateEmpleado:", error);
        res.status(500).json({ error: "Error en el servidor" });
    }
}

export async function deleteEmpleado(req, res) {
    try{
        await empleadoModule.deleteEmpleado(req.params.codigo);
        console.log("Empelado eliminado con ID:", req.params.codigo);

        res.status(200).send({
            status: "ok",
            data: {codigo: req.params.codigo}
        });
    }
    catch (error) {
        console.error("Error en deleteEmpleado:", error);
        res.status(500).json({ error: "Error en el servidor" });
    }
}