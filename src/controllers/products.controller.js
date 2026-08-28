import Category from "../models/Category.model.js";
import Product from "../models/Product.model.js";

// Obtener todos los productos
export const getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll();

        res.json({ products });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

// Obtener un producto por ID
export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByPk(id, {
            include: [
                {
                    model: Category,
                    attributes: ["name"]
                }
            ]
        });

        if (!product) {
            return res
                .status(404)
                .json({ message: "No existe ningún producto con ID: " + id });
        }

        res.json({ product });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

// Crear un nuevo producto
export const createProduct = async (req, res) => {
    try {
        const { name, description, price, stock, categoryId } = req.body;

        // Validación de campos obligatorios requeridos desde el cliente
        if (!name) {
            return res.status(400).json({
                message:
                    "No se proporcionan todos los campos obligatorios: [name]",
            });
        }

        const category = await Category.findByPk(categoryId);

        if(!category){
            return res.status(404).json({
                message:
                    "No existe ninguna categoría con id: "+ categoryId,
            });
        }

        const product = await Product.create(req.body);

        res.status(201).json({
            message: "Producto creado con éxito",
            product,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

// Actualizar un producto existente
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByPk(id);

        if (!product) {
            return res
                .status(404)
                .json({ message: "No existe ningún producto con ID: " + id });
        }

        await product.update(req.body);

        res.status(200).json({
            message: "Producto actualizado con éxito",
            product,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

// Eliminar un producto por ID
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await Product.destroy({
            where: {
                id,
            },
        });

        if (result === 0) {
            return res
                .status(404)
                .json({ message: "No existe ningún producto con ID: " + id });
        }

        res.status(200).json({
            message: "El producto ha sido eliminado con éxito.",
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};