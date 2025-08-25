import express from 'express';
import postCategoryRoutes from './routes/post-category.routes';
import postTypeRoutes from './routes/post-type.route';
import countriesRoutes from './routes/country.route'
import languagesRoutes from './routes/language.route'
import usersRoutes from './routes/user.route'
import friendsRoutes from './routes/friend.route'
import postsRoutes from './routes/post.route'
import messagesRoutes from './routes/message.route'
import shareRoutes from './routes/share.route'
import postViewRoutes from './routes/post-view.route'
import notificationRoutes from './routes/notification.route'
import commentRoutes from './routes/comment.route'
import likeRoutes from './routes/like.route'
import mediaRoutes from './routes/media.route'

const app = express();
app.use(express.json()); // pour lire le body JSON

app.use('/api', postCategoryRoutes); // /api/users
app.use('/api', postTypeRoutes); 
app.use('/api', countriesRoutes); 
app.use('/api', languagesRoutes); 
app.use('/api', usersRoutes);
app.use('/api', friendsRoutes);
app.use('/api', postsRoutes);
app.use('/api', messagesRoutes);
app.use('/api', shareRoutes);
app.use('/api', postViewRoutes);
app.use('/api', notificationRoutes);
app.use('/api', commentRoutes);
app.use('/api', likeRoutes);
app.use('/api', mediaRoutes);


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

export default app;