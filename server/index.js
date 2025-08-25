// // index.js
// const express = require('express');
// const app = express();
// const port = 3000;

// // Middleware de base
// app.use(express.json());

// // Route GET
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// async function main() {
//   const users = await prisma.User.findMany();
//   console.log(users);
// }

// main()
//   .catch(console.error)
//   .finally(() => prisma.$disconnect());