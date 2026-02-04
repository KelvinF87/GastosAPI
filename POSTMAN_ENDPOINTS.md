# Endpoints para Postman

## Base URL
```
http://localhost:3001/api
```

| Método | Ruta | Descripción | Body (JSON) ejemplo |
|--------|------|-------------|----------------------|
| **POST** | `/users` | Crear nuevo usuario | ```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "123456"
}
``` |
| **GET** | `/users` | Obtener todos los usuarios | _ninguno_ |
| **GET** | `/users/:id` | Obtener usuario por ID | _ninguno_ |
| **PUT** | `/users/:id` | Actualizar usuario | ```json
{
  "name": "Juan Pérez Updated",
  "email": "juan.updated@example.com"
}
``` |
| **DELETE** | `/users/:id` | Eliminar usuario | _ninguno_ |
| **POST** | `/types` | Crear nuevo tipo (categoría) | ```json
{
  "name": "Alimentación",
  "description": "Gastos de comida"
}
``` |
| **GET** | `/types` | Obtener todos los tipos | _ninguno_ |
| **GET** | `/types/:id` | Obtener tipo por ID | _ninguno_ |
| **PUT** | `/types/:id` | Actualizar tipo | ```json
{
  "name": "Transporte",
  "description": "Gastos de movilidad"
}
``` |
| **DELETE** | `/types/:id` | Eliminar tipo | _ninguno_ |
| **POST** | `/records` | Crear registro de ingreso/gasto | ```json
{
  "userId": "<USER_ID>",
  "typeId": "<TYPE_ID>",
  "amount": 1500,
  "description": "Salario mensual",
  "date": "2025-12-01",
  "isIncome": true
}
``` |
| **GET** | `/records` | Obtener todos los registros (opcional `?userId=`) | _ninguno_ |
| **GET** | `/records/:id` | Obtener registro por ID | _ninguno_ |
| **PUT** | `/records/:id` | Actualizar registro | ```json
{
  "amount": 2000,
  "description": "Salario actualizado"
}
``` |
| **DELETE** | `/records/:id` | Eliminar registro | _ninguno_ |

> **Nota:** Reemplaza `<USER_ID>` y `<TYPE_ID>` con los IDs reales obtenidos de las rutas `/users` y `/types`.

## Autenticación (JWT)

| Método | Ruta | Descripción | Body (JSON) ejemplo |
|--------|------|-------------|----------------------|
| **POST** | `/auth/login` | Iniciar sesión y obtener token JWT | ```json
{
  "email": "juan@example.com",
  "password": "123456"
}
``` |

## Paso a paso para crear esta API

1. **Inicializar proyecto**
   ```bash
   npm init -y
   ```

2. **Instalar dependencias**
   ```bash
   npm install express mongoose cors dotenv
   npm install --save-dev nodemon
   ```

3. **Crear archivo `.env`** con la cadena de conexión y puerto (ya creado).

4. **Crear la estructura de carpetas y archivos**
   - `server.js` (entrada)
   - `models/user.js`, `models/type.js`, `models/record.js`
   - `routes/users.js`, `routes/types.js`, `routes/records.js`
   - `POSTMAN_ENDPOINTS.md` (este archivo)

5. **Añadir scripts al `package.json`**
   ```json
   "scripts": {
     "start": "node server.js",
     "dev": "nodemon server.js"
   }
   ```

6. **Ejecutar la API**
   ```bash
   npm run dev
   ```

7. **Probar con Postman** usando los endpoints listados arriba.

**Librerías usadas**

| Librería | Uso |
|----------|-----|
| `express` | Servidor HTTP y routing |
| `mongoose` | ODM para MongoDB |
| `cors` | Habilitar CORS |
| `dotenv` | Cargar variables de entorno |
| `nodemon` (dev) | Recarga automática en desarrollo |
