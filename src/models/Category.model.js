import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class Category extends Model {}

Category.init(
    {
        // Model attributes are defined here
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        },
    },
    {
        // Other model options go here
        sequelize, // We need to pass the connection instance
        modelName: "category", // We need to choose the model name
        tableName: "Categories",
        timestamps: false,
        underscored: true,
    },
);

export default Category;
