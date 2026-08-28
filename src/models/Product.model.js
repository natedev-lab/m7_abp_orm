import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class Product extends Model {}

Product.init(
    {
        name: {
            type: DataTypes.STRING(150),
            allowNull: false,
            validate: {
                notNull: {
                    msg: "name no acepta valores nulos.",
                },
                notEmpty: {
                    msg: "name no acepta valores vacíos.",
                },
                len: {
                    args: [3, 150],
                    msg: "Campo name fuera de rango: [3-150].",
                },
            },
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        price: {
            type: DataTypes.DECIMAL(13, 2),
            allowNull: false,
            defaultValue: 99999999999.99,
            validate: {
                notNull: {
                    msg: "price no acepta valores nulos.",
                },
                isDecimal: {
                    msg: "price debe ser un número decimal válido.",
                },
                min: {
                    args: [0],
                    msg: "El campo price debe ser mayor o igual a 0.",
                },
            },
        },
        stock: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
            validate: {
                notNull: {
                    msg: "stock no acepta valores nulos.",
                },
                isInt: {
                    msg: "stock debe ser un número entero.",
                },
                min: {
                    args: [0],
                    msg: "El campo stock debe ser mayor o igual a 0.",
                },
            },
        },
    },
    {
        sequelize,
        modelName: "product",
        tableName: "Products", // Nombre exacto de tu tabla en PostgreSQL
        timestamps: true,
        underscored: true,
    }
);

export default Product;