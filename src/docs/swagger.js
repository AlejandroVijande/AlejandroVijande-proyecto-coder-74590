import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUiExpress from 'swagger-ui-express';

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Adopciones',
      version: '1.0.0',
      description: 'Documentación de la API de adopciones para Coderhouse',
    },
  },
  apis: ['./src/routes/*.js'],
};

const specs = swaggerJSDoc(swaggerOptions);

export { swaggerUiExpress, specs };
