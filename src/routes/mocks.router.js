import { Router } from 'express';
import { usersService, petsService } from '../services/index.js';
import { createHash } from '../utils/index.js';
import PetDTO from '../dto/Pet.dto.js';
import { generateUsers, generatePets } from '../mocks/mocking.js';

const router = Router();

router.get('/mockingpets', async (req,res) => {
  try {
    const count = Number(req.query.count) || 100;
    const pets = generatePets(count);
    res.send({ status: 'success', payload: pets });
  } catch (err) {
    console.error(err);
    res.status(500).send({ status: 'error', error: 'Internal error generating pets' });
  }
});

router.get('/mockingusers', async (req,res) => {
  try {
    const count = Number(req.query.count) || 50;
    const hashed = await createHash('coder123');
    const users = await generateUsers(count, hashed);
    res.send({ status: 'success', payload: users });
  } catch (err) {
    console.error(err);
    res.status(500).send({ status: 'error', error: 'Internal error generating users' });
  }
});

router.post('/generateData', async (req,res) => {
  try {
    const usersCount = Number(req.body.users) || 0;
    const petsCount = Number(req.body.pets) || 0;

    const hashed = usersCount > 0 ? await createHash('coder123') : null;

    const userDocs = await generateUsers(usersCount, hashed);
    const petDocs = generatePets(petsCount);

    const createdUsers = [];
    for (const u of userDocs) {
      const { _id, __v, ...data } = u;
      const created = await usersService.create(data);
      createdUsers.push(created);
    }

    const userIds = createdUsers.map(u => u._id);
    const createdPets = [];
    for (const p of petDocs) {
      const { _id, __v, ...data } = p;
      if (userIds.length && Math.random() < 0.3) {
        data.owner = userIds[Math.floor(Math.random()*userIds.length)];
      }
      const petInput = PetDTO.getPetInputFrom(data);
      const created = await petsService.create(petInput);
      createdPets.push(created);
    }

    res.send({
      status: 'success',
      message: 'Data generated and inserted',
      inserted: { users: createdUsers.length, pets: createdPets.length }
    });

  } catch (err) {
    console.error(err);
    res.status(500).send({ status: 'error', error: 'Internal error inserting data' });
  }
});

export default router;