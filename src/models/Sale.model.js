import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.model.js";

class Sale extends Model {}

Sale.init(
    {
        userId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: User,
                key: "id",
            },
        },
        date: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW,
            validate: {
                isDate: {
                    msg: "saleDate debe tener un formato de fecha válido.",
                },
            },
        },
        total: {
            type: DataTypes.DECIMAL(13, 2),
            allowNull: false,
            defaultValue: 0.0,
            validate: {
                notNull: {
                    msg: "total no acepta valores nulos.",
                },
                isDecimal: {
                    msg: "total debe ser un número decimal válido.",
                },
                min: {
                    args: [0],
                    msg: "El total debe ser mayor o igual a 0.",
                },
            },
        },
    },
    {
        sequelize,
        modelName: "sale",
        tableName: "Sales",
        timestamps: false,
        underscored: true,
    }
);

export default Sale;