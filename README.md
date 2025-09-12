# Proyecto Final - Backend III - CoderHouse

Este es el proyecto final del curso **Backend III** de CoderHouse. Consiste en una API RESTful para gestionar **adopciones de mascotas y usuarios**, desarrollada en **Node.js con Express**. El proyecto está **documentado con Swagger**, cuenta con **tests funcionales** desarrollados con Mocha, Chai y Supertest, y está **dockerizado completamente** para facilitar el despliegue.

---

## 🚀 Tecnologías Utilizadas

- **Node.js** y **Express**
- **MongoDB** (base de datos)
- **Swagger (OpenAPI 3.0)** para documentación
- **Mocha**, **Chai** y **Supertest** para testing funcional
- **Docker** para contenerización
- **dotenv** para configuración de entorno

---

## 📁 Estructura del Proyecto

```
├── src
│   ├── controllers
│   ├── dao
│   ├── dto
│   ├── mocks
│   ├── public
│   ├── repository
│   ├── routes
│   ├── services
│   ├── utils
│   ├── app.js
│   └── server.js
├── test
│   └── adoption.router.test.js
├── docs
│   └── swagger.yaml
├── .env
├── .gitignore
├── .dockerignore
├── Dockerfile
├── package.json
└── README.md
```

---

## ⚙️ Instalación y Ejecución Local

1. Clonar el repositorio:

```bash
git clone https://github.com/AlejandroVijande/AlejandroVijande-proyecto-coder-74590.git
cd AlejandroVijande-proyecto-coder-74590
```

2. Instalar dependencias:

```bash
npm install
```

3. Crear un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```
MONGO_URL=<tu_mongo_url>
PORT=8080
```

4. Ejecutar el servidor:

```bash
npm run dev
```

La API estará disponible en `http://localhost:8080`.

---

## 🔗 Endpoints Principales

### 🐾 Rutas de Adopciones (`/api/adoptions`)

- `GET /api/adoptions` — Obtener todas las adopciones.
- `GET /api/adoptions/:aid` — Obtener una adopción por ID.
- `POST /api/adoptions/:uid/:pid` — Crear una adopción con ID de usuario y mascota.

> El módulo de usuarios está implementado pero **no incluido en la documentación Swagger**, en cumplimiento con la consigna.

---

## 🧪 Pruebas Funcionales

Se han desarrollado **tests funcionales** para los tres endpoints de adopciones mencionados anteriormente. Las pruebas cubren tanto **casos de éxito** como **errores esperados** (por ejemplo, IDs inexistentes o mascotas ya adoptadas).

### Ejecutar pruebas:

```bash
npm test
```

---

## 📄 Documentación Swagger

Disponible en:  
📍 `http://localhost:8080/api-docs`

La documentación Swagger incluye:

- Descripciones detalladas
- Parámetros de ruta
- Respuestas esperadas (`200`, `201`, `400`, `404`)
- Componentes definidos (`schemas`)

---

## 🐳 Docker

### 🏗 Construir imagen localmente

```bash
docker build -t alevijande/proyecto-coder-74590 .
```

### ▶ Ejecutar contenedor

```bash
docker run -d -p 8080:8080 --env-file .env alevijande/proyecto-coder-74590
```

### 🔗 Imagen publicada en DockerHub

📍 [https://hub.docker.com/r/alevijande/proyecto-coder-74590](https://hub.docker.com/r/alevijande/proyecto-coder-74590)

### 📥 Descargar y ejecutar desde DockerHub

```bash
docker pull alevijande/proyecto-coder-74590
docker run -d -p 8080:8080 --env-file .env alevijande/proyecto-coder-74590
```

---

## 💡 Recomendaciones de Uso

- Asegurarse de tener una instancia de MongoDB activa (local o en la nube).
- Configurar correctamente las variables de entorno en `.env`.
- Usar Postman o Swagger para explorar los endpoints.

---

## 👤 Autor

**Alejandro Vijande**  
Proyecto Final - Comisión 74590  
Curso Backend III – [CoderHouse](https://www.coderhouse.com/)  
GitHub: [@AlejandroVijande](https://github.com/AlejandroVijande)