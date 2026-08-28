import Category from "../models/Category.model.js";
import Product from "../models/Product.model.js";

// Obtener todas las categorías
export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.findAll();

        res.json({ categories });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

// Obtener una categoría por ID
export const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await Category.findByPk(id, {
            include: [
                {
                    model: Product,
                    attributes: { exclude: ["createdAt", "updatedAt", "categoryId"] },
                }
            ]
        });


        if (!category) {
            return res
                .status(404)
                .json({ message: "No existe ninguna categoría con ID: " + id });
        }


        res.json({ category });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

// Crear una nueva categoría
export const createCategory = async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "No se proporcionan todos los campos obligatorios: [name]",
            });
        }

        const category = await Category.create({ name });

        res.status(201).json({
            message: "Categoría creada con éxito",
            category,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};