import bd from '../../config/BDconection.js';

export async function getEmpleados() {
    try{
        const [rows] = await bd.query("SELECT * FROM empleado WHERE estado = 1 ORDER BY direccion DESC");
        return rows;
    }
    catch (error) {
        console.error("Error en getEmpleados:", error);
        throw error;
    }
};

export async function getEmpleadoByNombreDb(nombre) {
    try{
        const [rows] = await bd.query("SELECT * FROM empleado WHERE nombre_completo LIKE ?", [`%${nombre}%`]);
       /*  const [rows] = await bd.query("SELECT * FROM empleado WHERE nombre_completo LIKE '%?%'", [nombre]); */
        return rows;
    }
    catch (error) {
        console.error("Error en getEmpleadoByNombre:", error);
        throw error;
    }
};

export async function createEmpleado(empleado) {
    try{
        const [result] = await bd.query("INSERT INTO empleado SET ?", [empleado]);
        return { codigo: result.insertcodigo, ...empleado };
    }
    catch (error) {
        console.error("Error en createEmpleado:", error);
        throw error;
    }
};

export async function updateEmpleado(codigo, empleado) {
    try{
        await bd.query("UPDATE empleado SET ? WHERE codigo= ?", [empleado, codigo]);
        return { codigo, ...empleado };
    }
    catch (error) {
        console.error("Error en updateEmpleado:", error);
        throw error;
    }
    
};

export async function deleteEmpleado(codigo) {
    try{
        await bd.query("DELETE FROM empleado WHERE codigo = ?", [codigo]);
        return { codigo};
    }
    catch (error) {
        console.error("Error en deleteEmpleado:", error);
        throw error;
    }
};