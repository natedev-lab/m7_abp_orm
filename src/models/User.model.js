import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class User extends Model {}

User.init(
    {
        // Model attributes are defined here
        firstName: {
            type: DataTypes.STRING(50),
            allowNull: false,
            validate: {
                notNull: {
                    msg: "firstName no acepta valores nulos.",
                },
                notEmpty: {
                    msg: "firstName no acepta valores vacíos.",
                },
                len: {
                    args: [1, 50],
                    msg: "Campo firstName fuera de rango: [1-50]"
                }
            },
        },
        lastName: {
            type: DataTypes.STRING(50),
            allowNull: false,
            validate: {
                notNull: {
                    msg: "lastName no acepta valores nulos.",
                },
                notEmpty: {
                    msg: "lastName no acepta valores vacíos.",
                },
                len: {
                    args: [1, 50],
                    msg: "Campo lastName fuera de rango: [1-50]"
                }
            },
        },
        rut: {
            type: DataTypes.STRING(13),
            allowNull: false,
            unique: true,
            len: {
                    args: [9, 13],
                    msg: "rut fuera de rango: [9-13]."
            },
        },
        email: {
            type: DataTypes.STRING(150),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: {
                    msg: "El email no cumple con el formato requerido, ejemplo: example@correo.com"
                }
            }
        },
        password: {
            type: DataTypes.STRING(255),
            allowNull: false,
            validate: {
                len: {
                    args: [8, 255],
                    msg: "Password fuera de rango: [8-255]."
                },
            }
        },
    },
    {
        // Other model options go here
        sequelize, // We need to pass the connection instance
        modelName: "user", // We need to choose the model name
        tableName: "Users",
        timestamps: true,
        underscored: true,
    },
);

export default User;
