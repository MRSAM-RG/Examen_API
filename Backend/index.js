import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import empleadoRouter from "./src/modules/empleado/empleado.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', empleadoRouter);

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('API funcionando');
});

const PORT = process.env.PORT || 4100;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
