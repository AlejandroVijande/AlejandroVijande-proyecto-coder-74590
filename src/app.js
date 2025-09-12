import express from 'express';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import { swaggerUiExpress, specs } from './docs/swagger.js';
import 'dotenv/config';

import usersRouter from './routes/users.router.js';
import petsRouter from './routes/pets.router.js';
import adoptionsRouter from './routes/adoption.router.js';
import sessionsRouter from './routes/sessions.router.js';
import mocksRouter from './routes/mocks.router.js';

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter);
app.use('/api/adoptions', adoptionsRouter);
app.use('/api/sessions', sessionsRouter);
app.use('/api/mocks', mocksRouter);
app.use('/api-docs', swaggerUiExpress.serve, swaggerUiExpress.setup(specs));

mongoose.connect(process.env.MONGO_URL)
  .then(() => {
        app.listen(process.env.PORT || 8080, () => {
      console.log(`Servidor escuchando en puerto ${process.env.PORT || 8080}`);
    });
  })
  .catch((err) => {
    console.error('Error conectando a MongoDB:', err.message);
  });

export default app;
