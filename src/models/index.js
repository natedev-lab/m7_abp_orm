import Profile from "./Profile.model.js";
import User from "../models/User.model.js";
import Product from "./Product.model.js";
import Category from "./Category.model.js";
import Sale from "./Sale.model.js";
import SaleDetail from "./SaleDetails.model.js";


//AQUÍ CREAMOS LAS RELACIONES ENTRE LOS MODELOS


//RELACIÓN 1 A 1 ENTRE USER Y PROFILE
User.hasOne(Profile, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    foreignKey: "id",

});
Profile.belongsTo(User, {
    foreignKey: "id"
});

//RELACIÓN 1 A MUCHOS PRODUCT Y CATEGORY
Category.hasMany(Product, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
    foreignKey: "categoryId"
});
Product.belongsTo(Category, {
    foreignKey: "categoryId"
});

//RELACIÓN 1 A MUCHOS ENTRE USER Y SALE
User.hasMany(Sale, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
    foreignKey: "userId",
    as: "order"
});
Sale.belongsTo(User, {
    foreignKey: "userId",
    as: "customer"
});


//RELACIÓN N:M (la rompemos y generamos la tabla pivote)
// Sale.belongsToMany(Product, { through: "SaleDetails"});
// Product.belongsToMany(Sale, { through: "SaleDetails"});

//RELACIÓN 1 A MUCHOS ENTRE SALE Y SALEDETAIL
Sale.hasMany(SaleDetail, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
    foreignKey: "saleId",
    as: "products"
});
SaleDetail.belongsTo(Sale, {
    foreignKey: "saleId",
});

//RELACIÓN 1 A MUCHOS ENTRE PRODUCT Y SALEDETAIL
Product.hasMany(SaleDetail, {
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
    foreignKey: "productId"
});
SaleDetail.belongsTo(Product, {
    foreignKey: "productId"
});


export default {
    User,
    Profile,
    Product,
    Category,
    Sale, 
    SaleDetail
}