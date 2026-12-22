
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import loginRoutes from "./routes/login_routes.js";
import bookRoutes from "./routes/book_routes.js";

dotenv.config();

const app = express();

// Middleware JSON
app.use(express.json());

// Autoriser la communication entre React et Express
app.use(cors());

// Routes d'authentification
app.use("/", loginRoutes);

// Routes des livres
app.use("/books", bookRoutes);

// Connexion MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/DB_CATALOGUE")
    .then(() => console.log("MongoDB connecté"))
    .catch((error) => console.log("Erreur MongoDB :", error));

// Démarrer le serveur
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
