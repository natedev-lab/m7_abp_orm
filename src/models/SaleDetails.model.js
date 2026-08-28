import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";
import Sale from "./Sale.model.js";
import Product from "./Product.model.js";

class SaleDetail extends Model {}

SaleDetail.init(
    {
        // Model attributes are defined here
        saleId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            primaryKey: true,
            references: {
                model: Sale,
                key: "id"
            }
        },
        productId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            primaryKey: true,
            references: {
                model: Product,
                key: "id"
            }
        },
        productName: {
            type: DataTypes.STRING(150),
            allowNull: false,
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notNull: {
                    msg: "cantidad no acepta valores nulos.",
                },
                isInt: {
                    msg: "cantidad debe ser un número entero.",
                },
                min: {
                    args: [1],
                    msg: "El campo cantidad debe ser mayor o igual a 1.",
                },
            },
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
        subtotal: {
            type: DataTypes.DECIMAL(13, 2),
            allowNull: false,
            defaultValue: 99999999999.99,
            validate: {
                notNull: {
                    msg: "subtotal no acepta valores nulos.",
                },
                isDecimal: {
                    msg: "subtotal debe ser un número decimal válido.",
                },
                min: {
                    args: [0],
                    msg: "El campo subtotal debe ser mayor o igual a 0.",
                },
            },
        },
    },
    {
        // Other model options go here
        sequelize, // We need to pass the connection instance
        modelName: "saleDetail", // We need to choose the model name
        tableName: "SaleDetails",
        timestamps: false,
        underscored: true,
    },
);

export default SaleDetail;