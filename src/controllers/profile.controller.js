import db from "../models/index.js"; // Importas tu "Hub" de modelos
const { Profile } = db;

export const updateProfile = async (req, res) => {
    try {
        const { id } = req.params; // El ID que viene en la URL
        const { username } = req.body; // El username que viene en el JSON de Postman

        // 1. Buscamos el perfil por su ID
        const profile = await Profile.findByPk(id);

        if (!profile) {
            return res.status(404).json({ message: "Perfil no encontrado" });
        }

        // 2. Actualizamos los datos
        await profile.update({ username });

        // 3. Respondemos con éxito (status 200, no 304)
        return res.status(200).json({ 
            message: "¡Username actualizado con éxito!", 
            profile 
        });

    } catch (error) {
        // Si no cumple el Regex que pusiste en el modelo, caerá aquí
        console.error(error);
        return res.status(400).json({ 
            message: "Error al actualizar el perfil", 
            error: error.message 
        });
    }
};

export const getProfileById = async (req, res) => {
    try {
        const { id } = req.params;

        // Versión simplificada: buscamos solo el perfil, sin hacer JOIN con User
        const profile = await Profile.findByPk(id);

        if (!profile) {
            return res.status(404).json({ message: "Perfil no encontrado" });
        }

        return res.status(200).json(profile);
        
    } catch (error) {
        console.error(error);
        return res.status(500).json({ 
            message: "Error al obtener el perfil", 
            error: error.message 
        });
    }
};

// 2. VERIFICAR SI UN USERNAME YA EXISTE
export const checkUsernameExist = async (req, res) => {
    try {
        const { username } = req.params;

        // Buscamos en la tabla Profiles si existe alguna coincidencia exact
        const profile = await Profile.findOne({ 
            where: { username } 
        });

        // Si existe, avisamos que ya está tomado
        if (profile) {
            return res.status(200).json({ 
                exists: true, 
                message: "El username ya se encuentra registrado",
                profile
            });
        }

        // Si no existe, avisamos que está libre para usarse
        return res.status(200).json({ 
            exists: false, 
            message: "El username está disponible" 
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ 
            message: "Error al verificar el username", 
            error: error.message 
        });
    }
};