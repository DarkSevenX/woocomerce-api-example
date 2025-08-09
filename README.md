# WooCommerce API Example

Un ejemplo práctico de cómo conectarse a la API REST de WooCommerce para obtener pedidos utilizando Node.js, Axios y variables de entorno.

## 🚀 Características

- ✅ Conexión segura a la API REST de WooCommerce v3
- ✅ Autenticación con Consumer Key y Consumer Secret
- ✅ Variables de entorno para credenciales sensibles
- ✅ Manejo de errores HTTP
- ✅ Configuración HTTPS personalizada

## 📋 Prerrequisitos

- **Node.js** v14 o superior
- **npm** o **yarn**
- Una tienda WooCommerce con API habilitada
- Credenciales de la API REST de WooCommerce

## 🛠️ Instalación

1. **Clonar o descargar el proyecto:**
   ```bash
   git clone <url-del-repositorio>
   cd woocomerce-api-example
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   
   Crear un archivo `.env` en la raíz del proyecto:
   ```env
   CONSUMER_KEY=ck_tu_consumer_key_aqui
   CONSUMER_SECRET=cs_tu_consumer_secret_aqui
   BASE_URL=https://tu-tienda.com/wp-json/wc/v3
   ```

## 🔑 Obtener Credenciales de WooCommerce

1. Accede a tu panel de administración de WordPress
2. Ve a **WooCommerce → Ajustes → Avanzado → REST API**
3. Haz clic en **"Agregar clave"**
4. Completa la información:
   - **Descripción**: Nombre descriptivo para la API
   - **Usuario**: Selecciona un usuario administrador
   - **Permisos**: Selecciona "Lectura/Escritura" o "Solo lectura"
5. Copia el `Consumer Key` y `Consumer Secret` generados

## 📁 Estructura del Proyecto

```
woocomerce-api-example/
├── main.js           # Archivo principal de la aplicación
├── package.json      # Dependencias y configuración del proyecto
├── .env             # Variables de entorno (no incluir en git)
├── .gitignore       # Archivos a ignorar en git
└── README.md        # Documentación del proyecto
```

## 🖥️ Uso

**Ejecutar el proyecto:**
```bash
node main.js
```

**Salida esperada:**
```json
[
  {
    "id": 593,
    "parent_id": 0,
    "status": "on-hold",
    "currency": "COP",
    "total": "2054",
    "customer_id": 1,
    "billing": {
      "first_name": "test",
      "last_name": "test@gmail.com",
      "company": "persona para test",
      "address_1": "calle de prueba",
      "city": "montería",
      "state": "CO-COR",
      "email": "vonn.jahid@freedrops.org",
      "phone": "321231231231"
    },
    "payment_method": "bacs",
    "payment_method_title": "Transferencia bancaria directa"
  }
]
```

## 📊 Datos que Obtiene la API

El script obtiene información completa de los pedidos incluyendo:

### Información General
- **ID del pedido** y número de pedido
- **Estado** del pedido (pending, processing, on-hold, completed, etc.)
- **Total** y desglose de impuestos
- **Moneda** y símbolo
- **Fechas** de creación y modificación

### Información del Cliente
- **Datos de facturación**: nombre, dirección, ciudad, teléfono, email
- **Datos de envío**: dirección de entrega (si es diferente)
- **IP del cliente** y user agent

### Información del Pago
- **Método de pago** y título
- **Transaction ID**
- **URL de pago** (si está pendiente)

### Estado del Pedido
- `needs_payment`: Si requiere pago
- `needs_processing`: Si requiere procesamiento
- `is_editable`: Si se puede editar

## 🔧 Configuración Técnica

### Dependencias

- **axios**: Cliente HTTP para realizar peticiones a la API
- **dotenv**: Carga variables de entorno desde archivo .env
- **https**: Módulo nativo de Node.js para configuración HTTPS

### Autenticación

El proyecto utiliza **HTTP Basic Authentication** con:
- Username: Consumer Key
- Password: Consumer Secret

### Configuración HTTPS

```javascript
httpsAgent: new https.Agent({ rejectUnauthorized: false })
```
> ⚠️ **Nota**: `rejectUnauthorized: false` permite certificados SSL no válidos. En producción, considera validar certificados adecuadamente.

## 🛡️ Seguridad

### Variables de Entorno
- ✅ Las credenciales están en archivo `.env`
- ✅ El archivo `.env` debe estar en `.gitignore`
- ✅ Nunca hardcodear credenciales en el código

### Buenas Prácticas
- Usar permisos mínimos necesarios en la API
- Validar certificados SSL en producción
- Rotar credenciales periódicamente
- Monitorear uso de la API

## 🚨 Manejo de Errores

El código incluye manejo de errores para:
- Errores de conexión HTTP
- Respuestas de error de la API
- Credenciales inválidas
- Problemas de red

```javascript
catch (error) {
  console.error("Error al obtener pedidos:", error.response?.data || error.message);
}
```

## 📚 API Endpoints Disponibles

Este ejemplo usa `/orders`, pero WooCommerce API v3 soporta:

- `/products` - Productos
- `/orders` - Pedidos
- `/customers` - Clientes
- `/coupons` - Cupones
- `/categories` - Categorías
- `/taxes` - Impuestos

## 🔄 Personalización

### Filtrar Pedidos
```javascript
const response = await axios.get(`${baseUrl}/orders`, {
  params: {
    status: 'processing',  // Solo pedidos en procesamiento
    per_page: 10,          // Límite de resultados
    page: 1                // Página
  },
  // ... resto de configuración
});
```

### Obtener un Pedido Específico
```javascript
const response = await axios.get(`${baseUrl}/orders/593`, {
  // ... configuración de autenticación
});
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia ISC. Ver el archivo `LICENSE` para más detalles.

## 👤 Autor

**Nelson David Argumedo Ramos**

## 🔗 Enlaces Útiles

- [Documentación WooCommerce REST API](https://woocommerce.github.io/woocommerce-rest-api-docs/)
- [Axios Documentation](https://axios-http.com/)
- [Node.js dotenv](https://www.npmjs.com/package/dotenv)

---

⭐ **¡Si este proyecto te fue útil, no olvides darle una estrella!**
