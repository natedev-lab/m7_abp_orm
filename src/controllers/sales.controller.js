import Product from "../models/Product.model.js";
import User from "../models/User.model.js";
import SaleDetail from "../models/SaleDetails.model.js";
import Sale from "../models/Sale.model.js";
import sequelize from "../config/db.js";
import { Op, QueryTypes } from "sequelize";

// Obtener todas las categorías
export const getAllSales = async (req, res) => {
    try {
        const sales = await Sale.findAll({
            attributes: { exclude: "userId"},
            include: [
                {
                    model: User,
                    attributes: ["id", "firstName", "lastName", "rut"],
                    as: "customer"
                }
            ]
        });

        res.json({ sales });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

// Obtener una categoría por ID
export const getSaleById = async (req, res) => {
    try {
        const { id } = req.params;

        const sale = await Sale.findByPk(id, {
            include: [
                {
                    model: User,
                    attributes: ["id", "firstName", "lastName", "rut"],
                    as: "customer"
                },
                {
                    model: SaleDetail,
                    attributes: {exclude: "saleId"},
                    as: "products"
                }
            ],
        });

        if (!sale) {
            return res
                .status(404)
                .json({ message: "No existe ninguna venta con ID: " + id });
        }

        res.json({ sale });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
};

// Crear una nueva venta

/*
export const createSale = async (req, res) => {
    const t = await sequelize.transaction();

    try {
        let { userId, cart } = req.body;

        if (!userId || !cart || !Array.isArray(cart) || cart.length == 0) {
            await t.rollback();
            return res
                .status(400)
                .json("Uno o más campos no cumplen con el formato.");
        }

        let total = 0;
        let details = [];
        //1. CONSULTAR PRODUCTOS Y VER STOCKS

        for (const item of cart) {
            let { productId, quantity } = item;

            const product = await Product.findByPk(productId);

            if (!product) {
                await t.rollback();
                return res
                    .status(400)
                    .json(`El producto con ID: ${productId} no existe en la BD.`);
            }

            if (product.stock < quantity) {
                await t.rollback();
                return res
                    .status(400)
                    .json({
                        message: `El producto ${product.name}, no tiene stock suficiente, cantidad disponible: ${product.stock}, cantidad solicitada: ${quantity}.`,
                    });
            }

            await product.decrement({ stock: quantity }, { transaction: t });

            let subtotal = product.price * quantity;
            total += subtotal;

            let detail = {
                saleId: null,
                productId,
                productName: product.name,
                quantity,
                price: product.price,
                subtotal
            }
            details.push(detail);

        }

        //2. CREAR VENTA

        const sale = await Sale.create({userId, total}, {transaction: t});

        details = details.map(detail => {
            detail.saleId = sale.id;
            return detail
        });

        //3. CREAR DETALLES DE VENTA

        await SaleDetail.bulkCreate(details, { transaction: t});

        await t.commit();
        res.status(201).json({
            message: "Venta creada con éxito con ID: " + sale.id,
        });
    } catch (error) {
        console.log(error);
        await t.rollback();
        res.status(500).json({ error: error.message });
    }
};

*/

export const createSale = async (req, res) => {
    const t = await sequelize.transaction();

    try {
        const { userId, cart } = req.body;

        if (!userId || !Array.isArray(cart) || cart.length === 0) {
            await t.rollback();
            return res
                .status(400)
                .json({ message: "Uno o más campos no cumplen con el formato requerido." });
        }

        // 1. Extraer los IDs únicos
        const productIds = cart.map((item) => item.productId);

        // 2. Consulta de lectura parametrizada automáticamente por Sequelize
        const products = await Product.findAll({
            where: { id: { [Op.in]: productIds } },
            transaction: t,
            lock: t.LOCK.UPDATE,
        });

        const productsMap = new Map(products.map((p) => [p.id, p]));

        let total = 0;
        const detailsData = [];
        const caseClauses = [];
        const replacements = { ids: productIds };

        // 3. Validar inventario y construir placeholders parametrizados
        for (let i = 0; i < cart.length; i++) {
            const { productId, quantity } = cart[i];
            const product = productsMap.get(productId);

            if (!product) {
                await t.rollback();
                return res.status(400).json({
                    message: `El producto con ID: ${productId} no existe en la BD.`,
                });
            }

            if (product.stock < quantity) {
                await t.rollback();
                return res.status(400).json({
                    message: `El producto "${product.name}" no tiene stock suficiente. Disponible: ${product.stock}, solicitado: ${quantity}.`,
                });
            }

            // Asignar parámetros con nombre seguro (:id_0, :qty_0)
            const idKey = `id_${i}`;
            const qtyKey = `qty_${i}`;

            replacements[idKey] = productId;
            replacements[qtyKey] = quantity;

            caseClauses.push(`WHEN id = :${idKey} THEN stock - :${qtyKey}`);

            const unitPrice = parseFloat(product.price);
            const subtotal = Number((unitPrice * quantity).toFixed(2));
            total += subtotal;

            detailsData.push({
                productId,
                productName: product.name,
                quantity,
                price: unitPrice,
                subtotal,
            });
        }

        // 4. UPDATE masivo 100% parametrizado contra SQL Injection
        const updateQuery = `
            UPDATE "Products"
            SET stock = CASE 
                ${caseClauses.join("\n ")}
                ELSE stock
            END
            WHERE id IN (:ids)
        `;

        await sequelize.query(updateQuery, {
            replacements,
            type: QueryTypes.UPDATE,
            transaction: t,
        });

        // 5. Insertar venta principal
        const sale = await Sale.create(
            {
                userId,
                total: total.toFixed(2),
            },
            { transaction: t }
        );

        // 6. Asignar saleId a cada detalle
        const detailsWithSaleId = detailsData.map((detail) => ({
            ...detail,
            saleId: sale.id,
        }));

        // 7. Insertar detalles masivamente
        await SaleDetail.bulkCreate(detailsWithSaleId, { transaction: t });

        await t.commit();

        return res.status(201).json({
            message: `Venta creada con éxito con ID: ${sale.id}`,
            saleId: sale.id,
            total,
        });
    } catch (error) {
        await t.rollback();
        console.error("Error al crear la venta:", error);
        return res.status(500).json({ error: error.message });
    }
};