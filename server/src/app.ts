import express from 'express';
import passport from "./config/passport";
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
import verify2Factor from './routes/auth.route';
import login from './routes/auth.route';
import register from './routes/auth.route';
import cors from "cors";

const app = express();


app.use(cors());

app.use(express.json()); // pour lire le body JSON
app.use(passport.initialize());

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

//-------les routes auth------------
app.use('/api', login);
app.use('/api', verify2Factor);
app.use('/api', register);



app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

export default app;