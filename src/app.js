import express from "express";
import morgan from "morgan";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { engine } from "express-handlebars";
import usersRoutes from "./routes/users.routes.js";
import profileRoutes from './routes/profile.routes.js';
import productsRoutes from "./routes/products.routes.js";
import categoriesRoutes from "./routes/categories.routes.js";
import salesRoutes from "./routes/sales.routes.js";
import webRoutes from "./routes/web.routes.js";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

//MIDDLEWARES GLOBALES
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.engine(
    "handlebars",
    engine({
        defaultLayout: "main",
    }),
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "../public")));

//ENDPOINTS
app.use("/api/users", usersRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/sales", salesRoutes);
app.use("/api/profiles", profileRoutes);
app.use("/", webRoutes);

export default app;