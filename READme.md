# Sistema de Gestión de Ventas - Artículos del Hogar

Un sistema integral de gestión de ventas desarrollado en Node.js para empresas de artículos del hogar. Permite administrar usuarios, categorías de productos, inventario y registrar ventas de manera eficiente.

## Características Principales

- **Gestión de Usuarios**: Crear, actualizar y gestionar perfiles de usuarios
- **Catálogo de Productos**: Organización de artículos por categorías
- **Control de Categorías**: Administración de categorías de productos
- **Registro de Ventas**: Seguimiento detallado de todas las transacciones
- **Detalles de Ventas**: Registro completo de artículos por venta
- **Perfiles de Usuario**: Información extendida del usuario
- **API REST**: Endpoints bien estructurados para integraciones
- **Base de Datos Relacional**: Uso de PostgreSQL con Sequelize ORM
- **Interfaz Web**: Vistas con Handlebars para visualización de datos

## Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd m7_abp_orm
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crear un archivo `.env` en la raíz del proyecto para asegurar tu información.

4. **Configurar la base de datos**

Ejecutar el script SQL en PostgreSQL:
```bash
psql -U usuario -d nombre_base_datos -f data/tablas.sql
```

5. **Ejecutar la aplicación**

Modo desarrollo (con reinicio automático):
```bash
npm run dev
```

Modo producción:
```bash
npm start
```

## API Endpoints

### Usuarios
- `POST /api/users` - Creación de usuario
- `GET /api/users` - Obtener todos los usuarios
- `GET /api/users/:id` - Obtener usuario por ID
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario

### Productos
- `POST /api/products` - Crear nuevo producto
- `GET /api/products` - Obtener todos los productos
- `GET /api/products/:id` - Obtener producto por ID
- `PUT /api/products/:id` - Actualizar producto
- `DELETE /api/products/:id` - Eliminar producto

### Categorías
- `POST /api/categories` - Crear nueva categoría
- `GET /api/categories` - Obtener todas las categorías
- `GET /api/categories/:id` - Obtener categoría por ID
- `PUT /api/categories/:id` - Actualizar categoría
- `DELETE /api/categories/:id` - Eliminar categoría

### Ventas
- `POST /api/sales` - Registrar nueva venta
- `GET /api/sales` - Obtener todas las ventas
- `GET /api/sales/:id` - Obtener venta por ID
- `PUT /api/sales/:id` - Actualizar venta
- `DELETE /api/sales/:id` - Eliminar venta

### Perfiles
- `POST /api/profiles` - Crear nuevo perfil
- `GET /api/profiles` - Obtener todos los perfiles
- `GET /api/profiles/:id` - Obtener perfil por ID
- `PUT /api/profiles/:id` - Actualizar perfil
- `DELETE /api/profiles/:id` - Eliminar perfil

### Web
- `GET /` - Página de inicio

## Modelos de Datos

### Usuario (User)
- Relación: Uno a Uno con Perfil

### Categoría (Category)
- Relación: Uno a Muchos con Producto

### Producto (Product)
- `id` - Identificador único
- `name` - Nombre del producto
- `description` - Descripción
- `price` - Precio
- `stock` - Cantidad en inventario
- `categoryId` - Referencia a Categoría

### Venta (Sale)
- Relación: Uno a Muchos con Detalles de Venta

### Detalles de Venta (SaleDetails)
- `id` - Identificador único
- `quantity` - Cantidad vendida
- `unitPrice` - Precio unitario
- `subtotal` - Subtotal
- `saleId` - Referencia a Venta
- `productId` - Referencia a Producto

## Dependencias

| Paquete | Versión | Descripción |
|---------|---------|-------------|
| express | ^5.2.1 | Framework web |
| express-handlebars | ^9.0.1 | Motor de plantillas |
| sequelize | ^6.37.8 | ORM para bases de datos |
| pg | ^8.23.0 | Driver PostgreSQL |
| morgan | ^1.11.0 | Logger HTTP |
| dotenv | ^17.4.2 | Gestión de variables de entorno |
| pg-hstore | ^2.3.4 | Serialización JSON en PostgreSQL |

## Testeo y pruebas.

Para probar los endpoints de la API, se incluye una colección de Postman.

Importar la colección en Postman para tener todos los endpoints preconfigurados.

## Desarrollo

- **Hot Reload**: El proyecto está configurado con `node --watch` para reinicio automático en cambios
- **Logging**: Morgan registra todas las peticiones HTTP en modo desarrollo
- **Validación**: Middleware customizado para validar los datos de entrada.

## Notas Importantes

- Asegúrate de tener PostgreSQL corriendo antes de iniciar la aplicación
- Las credenciales de la base de datos deben estar configuradas en el archivo `.env`
- El ORM Sequelize sincroniza automáticamente los modelos con la base de datos al iniciar


## Sobre el Autor
- Nombre Autor: Nate Castro
- URL Repositorio: https://github.com/natedev-lab/m7_abp_orm.git
