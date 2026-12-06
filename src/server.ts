import express from "express";
import cors from "cors";
import "dotenv/config";
import { conectarBanco } from "./config/database";
import ordemRoutes from "./routes/ordemRoutes";

const app = express();
const porta = Number(process.env.PORT || 3000);

app.get("/", (req, res) => {
    res.send("API Assistência funcionando!");
});

app.use(cors());
app.use(express.json());

app.use("/ordens", ordemRoutes);

async function iniciarServidor() {
    await conectarBanco();

    app.listen(porta, () => {
        console.log("Servidor rodando na porta " + porta);
    });
}

iniciarServidor();