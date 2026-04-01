# 🏴‍☠️ Bounty-API
👨‍💻 **Alumno:** Rodrigo Martinez I. 
📅 **Fecha:** Marzo 2026  

API REST construida con **NestJS + Mongoose** para registrar piratas y sus carteles de búsqueda.

---

## 📖 Descripción

Bounty-API es una API REST que permite gestionar piratas y sus recompensas,
inspirada en el universo de One Piece.

Permite:
- Registrar piratas
- Asignar recompensas (bounties)
- Marcar piratas como capturados
- Consultar carteles activos
---

## 🧠 Arquitectura

La API sigue una arquitectura modular basada en NestJS:

- Controllers: manejo de requests HTTP
- Services: lógica de negocio
- Schemas: definición de modelos MongoDB
- DTOs: validación y tipado de datos
- Pipes: validaciones personalizadas

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Descripción |
|---|---|---|
| [Node.js](https://nodejs.org/) | ^22.x | Entorno de ejecución |
| [NestJS](https://nestjs.com/) | ^11.x | Framework backend modular |
| [MongoDB Atlas](https://www.mongodb.com/atlas) | - | Base de datos en la nube |
| [Mongoose](https://mongoosejs.com/) | ^9.x | ODM para MongoDB |
| [@nestjs/mongoose](https://docs.nestjs.com/techniques/mongodb) | ^11.x | Integración NestJS + Mongoose |
| [@nestjs/config](https://docs.nestjs.com/techniques/configuration) | ^3.x | Gestión de variables de entorno |
| [class-validator](https://github.com/typestack/class-validator) | ^0.14.x | Validación de DTOs |
| [class-transformer](https://github.com/typestack/class-transformer) | ^0.5.x | Transformación de payloads |
| [Jest](https://jestjs.io/) | ^29.x | Framework de testing |
| [TypeScript](https://www.typescriptlang.org/) | ^5.7.x | Tipado estático |

---

## 🗂️ Estructura del Proyecto

```
bounty-api/
├── src/
│   ├── common/
│   │   ├── enums/
│   │   │   └── bounty-status.enum.ts     # Enum: 'Wanted' | 'Captured'
│   │   └── pipes/
│   │       └── parse-mongo-id.pipe.ts    # Validación de formato ObjectId
│   ├── pirates/
│   │   ├── dto/
│   │   │   ├── create-pirate.dto.ts
│   │   │   └── update-pirate.dto.ts      # PartialType de CreatePirateDto
│   │   ├── schemas/
│   │   │   └── pirate.schema.ts          # @Schema Mongoose
│   │   ├── pirates.controller.ts
│   │   ├── pirates.service.ts
│   │   ├── pirates.service.spec.ts       # Unit tests
│   │   └── pirates.module.ts
│   ├── bounties/
│   │   ├── dto/
│   │   │   ├── create-bounty.dto.ts
│   │   │   └── update-bounty.dto.ts      # PartialType de CreateBountyDto
│   │   ├── schemas/
│   │   │   └── bounty.schema.ts          # @Schema con ref a Pirate
│   │   ├── bounties.controller.ts
│   │   ├── bounties.service.ts
│   │   ├── bounties.service.spec.ts      # Unit tests (mock sin DB)
│   │   └── bounties.module.ts
│   ├── app.module.ts                     # ConfigModule + MongooseModule
│   └── main.ts                           # ValidationPipe global
├── .env.example
├── nest-cli.json
├── package.json
└── tsconfig.json
```

---

## 🚀 Instalación y Configuración

### Requisitos previos
- Node.js v22 o superior
- Cuenta en [MongoDB Atlas](https://www.mongodb.com/atlas) con un cluster creado
- npm v10 o superior

### 1. Clonar el repositorio e instalar dependencias

```bash
npm install --legacy-peer-deps
```

> ⚠️ Es necesario usar `--legacy-peer-deps` debido a conflictos de peer dependencies entre versiones del ecosistema NestJS 11.

### 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de MongoDB Atlas:

```env
MONGODB_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/bounty-db?
PORT=3000
```

Tu URI la encuentras en MongoDB Atlas en **Database → Connect → Drivers**.

### 3. Verificar configuración en MongoDB Atlas

Antes de iniciar asegúrate de:
- **Database Access**: tu usuario debe tener rol `readWriteAnyDatabase` o `Atlas admin`
- **Network Access**: tu IP debe estar en la lista de acceso (o usar `0.0.0.0/0` para acceso universal)

### 4. Iniciar en modo desarrollo

```bash
npm run start:dev
```

Deberías ver en consola:
```
🏴‍☠️  Bounty-API zarpando en el puerto 3000
```

---

## 🧪 Testing

Las pruebas unitarias **no se conectan a MongoDB**. Utilizan mocks con `useValue` para simular el modelo de Mongoose.

### Ejecutar todas las pruebas

```bash
npm run test
```
![npm run test](./docs/assets/npm_run_test.jpg)

### Ejecutar con detalle (recomendado para revisión)

```bash
npm run test -- --verbose
```
![npm run test](./docs/assets/npm_run_test_verbose.jpg)

## 📡 Endpoints

📬 Colección de Postman:

👉 [Descargar colección](./docs/Bounty-API-RM.postman_collection.json)

### Pirates

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/pirates` | Registra un nuevo pirata |
| GET | `/pirates` | Lista todos los piratas |
| GET | `/pirates/:id` | Obtiene un pirata por ID |
| PATCH | `/pirates/:id` | Actualiza parcialmente un pirata |
| DELETE | `/pirates/:id` | Elimina un pirata |

### Bounties

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/bounties` | Crea un cartel de recompensa |
| GET | `/bounties` | Lista todos los carteles (con pirata populado) |
| GET | `/bounties/active` | Lista solo carteles con estado `'Wanted'` |
| GET | `/bounties/:id` | Obtiene un cartel por ID |
| PATCH | `/bounties/:id` | Actualiza parcialmente un cartel |
| DELETE | `/bounties/:id` | Elimina un cartel |

---

## 📦 Ejemplos de Payload

### POST /pirates
```json
{
  "nombre": "Monkey D. Luffy",
  "tripulacion": "Sombrero de Paja",
  "tieneFrutaDelDiablo": true
}
```

### POST /bounties
```json
{
  "cantidadBellys": 3000000000,
  "estado": "Wanted",
  "pirata": "<ObjectId_del_pirata>"
}
```

### PATCH /bounties/:id — capturar un pirata
```json
{
  "estado": "Captured"
}
```

---

## 🛡️ Validaciones Activas

- `whitelist: true` — elimina propiedades no declaradas en el DTO
- `forbidNonWhitelisted: true` — retorna `400` si llegan campos extra
- `@IsPositive()` + `@Min(0)` en `cantidadBellys`
- `@IsEnum(BountyStatus)` en `estado`
- `@IsNotEmpty()` en todos los campos de texto requeridos
- `@IsMongoId()` en la referencia al pirata

---

## ⚠️ Errores Manejados

| Situación | Respuesta HTTP |
|-----------|----------------|
| ID con formato inválido | `400 Bad Request` via `ParseMongoIdPipe` |
| Campos inválidos o faltantes | `400 Bad Request` via `ValidationPipe` |
| Propiedades no declaradas en el DTO | `400 Bad Request` (forbidNonWhitelisted) |
| ID con formato válido pero inexistente en DB | `404 Not Found` via `NotFoundException` |
