# 🛍️ Hondumarket - Marketplace para Honduras

Un marketplace completo estilo eBay/Amazon desarrollado específicamente para el mercado hondureño, donde los usuarios pueden comprar, vender y participar en subastas de forma segura.

## 🎯 Sobre el Proyecto

Hondumarket es una plataforma educativa y comercial que busca facilitar el comercio electrónico en Honduras, ofreciendo una experiencia moderna y segura para transacciones locales.

### 🚀 Características Principales

- **🛒 Compras y Ventas**: Publica productos y realiza compras de forma segura
- **🏆 Sistema de Subastas**: Participa en subastas en tiempo real
- **⭐ Sistema de Reseñas**: Valora productos y vendedores
- **💬 Mensajería Interna**: Comunícate directamente con vendedores
- **🔐 Autenticación Segura**: Sistema de registro y login completo
- **📱 Diseño Responsive**: Funciona perfectamente en móviles, tablets y desktop
- **🎨 Interfaz Moderna**: Diseño intuitivo con shadcn/ui y Tailwind CSS

## 🛠️ Stack Tecnológico

### Frontend
- **⚡ Next.js 15** - Framework React con App Router
- **📘 TypeScript 5** - Tipado estático para mayor seguridad
- **🎨 Tailwind CSS 4** - Framework de CSS utility-first
- **🧩 shadcn/ui** - Componentes UI de alta calidad
- **🎯 Lucide React** - Biblioteca de iconos moderna

### Backend
- **🗄️ Prisma ORM** - Base de datos SQLite con tipado
- **🔐 NextAuth.js** - Sistema de autenticación completo
- **🌐 API REST** - Endpoints bien documentados
- **📊 Validaciones** - Zod para validación de datos

### Base de Datos
- **💾 SQLite** - Base de datos local para desarrollo
- **🔄 Migraciones** - Control de versiones del esquema

## 📁 Estructura del Proyecto

```
hondumarket/
├── 📁 src/
│   ├── 📁 app/                    # Páginas Next.js App Router
│   │   ├── 📁 api/               # Endpoints de la API
│   │   │   ├── 📁 products/      # API de productos
│   │   │   ├── 📁 auctions/      # API de subastas
│   │   │   └── 📁 categories/    # API de categorías
│   │   ├── layout.tsx            # Layout principal
│   │   └── page.tsx              # Página principal
│   ├── 📁 components/            # Componentes React
│   │   ├── 📁 layout/           # Componentes de layout
│   │   ├── 📁 products/         # Componentes de productos
│   │   └── 📁 ui/               # Componentes shadcn/ui
│   ├── 📁 hooks/                 # Hooks personalizados
│   └── 📁 lib/                   # Utilidades y configuración
├── 📁 prisma/                    # Esquema de base de datos
├── 📁 public/                    # Archivos estáticos
└── 📄 package.json              # Dependencias y scripts
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- Bun (recomendado) o npm/yarn

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd hondumarket
```

2. **Instalar dependencias**
```bash
bun install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con tus configuraciones
```

4. **Inicializar base de datos**
```bash
bun run db:push
```

5. **Iniciar servidor de desarrollo**
```bash
bun run dev
```

6. **Abrir en navegador**
```
http://localhost:3000
```

## 📚 Documentación de la API

### Productos

#### GET /api/products
Obtener lista de productos con filtros y paginación

**Parámetros:**
- `page` (number): Número de página (default: 1)
- `limit` (number): Items por página (default: 12)
- `category` (string): Filtrar por categoría
- `search` (string): Buscar por título/descripción
- `condition` (string): Filtrar por condición (nuevo/usado/reacondicionado)
- `minPrice` (number): Precio mínimo
- `maxPrice` (number): Precio máximo
- `sortBy` (string): Campo de ordenamiento
- `sortOrder` (string): Orden (asc/desc)

**Respuesta:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 100,
    "pages": 9
  }
}
```

#### POST /api/products
Crear un nuevo producto

**Body:**
```json
{
  "title": "iPhone 13 Pro Max",
  "description": "Descripción del producto",
  "price": 18500,
  "category": "Electrónica",
  "condition": "usado",
  "stock": 1,
  "images": [
    {
      "url": "https://...",
      "alt": "Imagen del producto"
    }
  ]
}
```

#### GET /api/products/[id]
Obtener detalles de un producto específico

### Subastas

#### GET /api/auctions
Obtener subastas activas

#### POST /api/auctions
Crear nueva subasta

#### POST /api/auctions/[auctionId]/bids
Realizar una puja

### Categorías

#### GET /api/categories
Obtener lista de categorías

## 🗄️ Esquema de Base de Datos

### Modelos Principales

#### User
- Información de usuarios (compradores/vendedores)
- Roles y permisos
- Estadísticas de vendedor

#### Product
- Datos del producto
- Relación con vendedor
- Estado y condición

#### Auction
- Configuración de subastas
- Pujas y ganadores
- Tiempos y precios

#### Order
- Pedidos de compra
- Items y estados
- Direcciones de envío

#### Review
- Reseñas de productos
- Valoraciones 1-5 estrellas
- Comentarios verificados

## 🎨 Guía de Estilos

### Colores
- **Primario**: Azul #0066CC (confianza, profesionalismo)
- **Éxito**: Verde #28A745 (confirmaciones)
- **Atención**: Rojo #DC3545 (alertas)
- **Acento**: Naranja #FD7E14 (acciones destacadas)

### Tipografía
- **Principal**: Inter, sans-serif
- **Secundaria**: Roboto, sans-serif
- **Tamaños**: Sistema modular (0.75rem - 1.5rem)

### Componentes
- **Cards**: Consistentes con padding p-4/p-6
- **Formularios**: Validación visual clara
- **Botones**: Estados hover y focus definidos
- **Notificaciones**: Sistema toast integrado

## 🔒 Seguridad

### Medidas Implementadas
- Contraseñas hasheadas con bcrypt
- Validación estricta de inputs
- Sanitización de datos
- Protección contra XSS
- CORS configurado

### Buenas Prácticas
- JWT con expiración corta
- Rate limiting en endpoints críticos
- Validación de stock antes de compras
- Historial de cambios importantes

## 📱 Características Responsive

### Mobile-First
- Diseño optimizado para móviles
- Touch targets mínimos de 44px
- Navegación adaptativa
- Menú hamburguesa

### Breakpoints
- `sm:` 640px (tablets pequeñas)
- `md:` 768px (tablets)
- `lg:` 1024px (desktop)
- `xl:` 1280px (desktop grandes)

## 🚀 Despliegue

### Producción
```bash
# Construir para producción
bun run build

# Iniciar servidor de producción
bun start
```

### Variables de Entorno
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="tu-secreto-aqui"
NEXTAUTH_URL="http://localhost:3000"
```

## 🧪 Testing

### Linting
```bash
bun run lint
```

### Type Checking
```bash
bun run type-check
```

## 🤝 Contribución

1. Fork del proyecto
2. Crear feature branch (`git checkout -b feature/amazing-feature`)
3. Commit cambios (`git commit -m 'Add amazing feature'`)
4. Push al branch (`git push origin feature/amazing-feature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- **Next.js** - Framework React increíble
- **shadcn/ui** - Componentes UI de alta calidad
- **Prisma** - ORM moderno y type-safe
- **Tailwind CSS** - Framework CSS productivo

## 📞 Contacto

- **Email**: contacto@hondumarket.hn
- **Teléfono**: +504 1234-5678
- **Ubicación**: Tegucigalpa, Honduras

---

🛍️ **Hondumarket** - El marketplace que impulsa el comercio local en Honduras 🇭🇳