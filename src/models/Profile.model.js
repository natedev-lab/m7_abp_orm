import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class Profile extends Model {}

Profile.init(
    {
        // Model attributes are defined here
        username: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: true,
            validate: {
                is: {
                    args: /^[a-z0-9._-]{4,50}$/i,
                    msg: "Username no cumple con el formato, ejemplos de formato: [user.name user-name, user_name, User22]"
                }
            },
        },
    },
    {
        // Other model options go here
        sequelize, // We need to pass the connection instance
        modelName: "profile", // We need to choose the model name
        tableName: "Profiles",
        timestamps: false,
        underscored: true,
    },
);

export default Profile;
