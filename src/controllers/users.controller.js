import User from "../models/User.model.js";
import Profile from "../models/Profile.model.js";

//import { Op } from "sequelize";

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ["password"] },
            include: [
                {
                    model: Profile,
                    attributes: { exclude: ["id"] },
                }
            ]
        });

        res.json({ users });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

export const getUserById = async (req, res) => {
    try {
        let { id } = req.params;

        const user = await User.findByPk(id, {
            attributes: {
                exclude: ["rut", "password"],
            },
        });

        if (!user) {
            return res
                .status(404)
                .json({ message: "No existe ningún usuario con ID: " + id });
        }

        let profile = await user.getProfile();

        let data = {
            user,
            profile
        }

        res.json({ data });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

export const createUser = async (req, res) => {
    try {
        let { firstName, lastName, rut, email, password, username } = req.body;

        if (
            !firstName ||
            !lastName ||
            !rut ||
            !email ||
            !password ||
            !username
        ) {
            return res.status(400).json({
                message:
                    "No se proporcionan todos loa campos obligatorios: [firstName, lastName, rut, email, password, username]",
            });
        }

        let user = await User.create(
            {
                firstName,
                lastName,
                rut,
                email,
                password,
                profile: {
                    username,
                },
            },
            {
                include: [Profile],
            },
        );

        user = user.toJSON();
        delete user.password;
        delete user.profile.id;

        res.status(201).json({ message: "Usuario creado con éxito", user });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

export const updateUser = async (req, res) => {
    try {
        let { id } = req.params;
        const user = await User.findByPk(id);

        if (!user) {
            return res
                .status(404)
                .json({ message: "No existe ningún usuario con ID: " + id });
        }

        await user.update(req.body);

        res.status(201).json({
            message: "Usuario actualizado con éxito",
            user,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        let { id } = req.params;

        const result = await User.destroy({
            where: {
                id,
            },
        });

        console.log(result);

        if (result == 0) {
            return res
                .status(404)
                .json({ message: "No existe ningún usuario con ID: " + id });
        }

        res.status(201).json({
            message: `El usuario ha sido eliminado con éxito.`,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

// export const deleteUser = async (req, res) => {
//     try {
//         let { id } = req.params;

//         const user = await User.findByPk(id);

//         if (!user) {
//             return res
//                 .status(404)
//                 .json({ message: "No existe ningún usuario con ID: " + id });
//         }

//         await user.destroy();

//         res.status(201).json({ message: `El usuario ${user.firstName} ${user.lastName}, ha sido eliminado de la BD.`});
//     } catch (error) {
//         console.log(error);
//         res.status(500).json({ error: error.message });
//     }
// };
