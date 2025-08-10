import express from 'express';
import postCategoryRoutes from './routes/post-category.routes';

const app = express();
app.use(express.json()); // pour lire le body JSON

app.use('/api', postCategoryRoutes); // /api/users

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

export default app;