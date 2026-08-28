import app from "./src/app.js";
import sequelize from "./src/config/db.js";
import "./src/models/index.js";

const PORT = process.env.PORT || 3000;

const main = async () => {
    try {
        await sequelize.sync({ force: false });
        console.log("Conectado a la base de datos...");
        app.listen(PORT, () => {
           console.log(`Servidor escuchando en el puerto ${PORT}`);
        });
    } catch (error) {
        console.log(error);
    }
};

main();
