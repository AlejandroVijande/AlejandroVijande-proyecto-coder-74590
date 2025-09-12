import mongoose from 'mongoose';
import { createHash } from '../utils/index.js';

const randomItem = arr => arr[Math.floor(Math.random() * arr.length)];
const randomName = () => {
  const first = ['Juan','María','Pedro','Lucía','Sofía','Carlos','Ana','Miguel','Valentina','Diego','Martina','Lautaro','Camila','Julián','Mora'];
  const last = ['García','Rodríguez','López','Martínez','Gómez','Fernández','Díaz','Pérez','Romero','Sosa','Torres','Flores','Acosta','Castro','Ramos'];
  return { first: randomItem(first), last: randomItem(last) };
};

const randomEmail = (first,last) => {
  const domains = ['mail.com','gmail.com','yahoo.com','hotmail.com'];
  const num = Math.floor(Math.random()*10000);
  const base = `${first}.${last}`.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
  return `${base}${num}@${randomItem(domains)}`;
};

const randomSpecie = () => randomItem(['dog','cat','rabbit','parrot','hamster']);
const randomBirthDate = () => {
  const start = new Date(2014,0,1).getTime();
  const end = new Date(2024,11,31).getTime();
  return new Date(start + Math.random()*(end-start));
};

export const buildMockUserDoc = async (hashedPassword) => {
  const { first, last } = randomName();
  const pass = hashedPassword || await createHash('coder123');
  return {
    _id: new mongoose.Types.ObjectId(),
    first_name: first,
    last_name: last,
    email: randomEmail(first,last),
    password: pass,
    role: Math.random() < 0.15 ? 'admin' : 'user',
    pets: [],
    __v: 0
  };
};

export const buildMockPetDoc = () => ({
  _id: new mongoose.Types.ObjectId(),
  name: randomItem(['Copo','Luna','Rocky','Milo','Olivia','Simba','Toby','Lola','Greta','Chispita']),
  specie: randomSpecie(),
  birthDate: randomBirthDate(),
  adopted: false,
  owner: undefined,
  image: '',
  __v: 0
});

export const generateUsers = async (count, hashedPassword) => {
  const out = [];
  for (let i=0; i<count; i++) out.push(await buildMockUserDoc(hashedPassword));
  return out;
};
export const generatePets = (count) => Array.from({length: count}, () => buildMockPetDoc());