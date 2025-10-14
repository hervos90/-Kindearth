import express from 'express';
import path from 'path';
import passport from "./config/passport";
import postCategoryRoutes from './routes/post-category.routes';
import countriesRoutes from './routes/country.route'
import languagesRoutes from './routes/language.route'
import usersRoutes from './routes/user.route'
import friendsRoutes from './routes/friend.route'
import postsRoutes from './routes/post.route'
import messagesRoutes from './routes/message.route'
import dailyMessagesRoutes from './routes/daily-message.route'
import shareRoutes from './routes/share.route'
import postViewRoutes from './routes/post-view.route'
import notificationRoutes from './routes/notification.route'
import commentRoutes from './routes/comment.route'
import likeRoutes from './routes/like.route'
import mediaRoutes from './routes/media.route'
import otpRequired from './routes/auth.route';
import login from './routes/auth.route';
import register from './routes/auth.route';
import cors from "cors";

const app = express();



// Sert les fichiers uploadés localement
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
// Route d'upload (multipart) SANS express.json()

app.use(cors());
app.use('/api', postsRoutes); // Route d'upload (multipart) SANS express.json()
app.use(express.json()); // Parsing JSON pour les autres routes
app.use(passport.initialize());

app.use('/api', postCategoryRoutes); // /api/users
app.use('/api', countriesRoutes); 
app.use('/api', languagesRoutes); 
app.use('/api', usersRoutes);
app.use('/api', friendsRoutes);

app.use('/api', messagesRoutes);
app.use('/api', dailyMessagesRoutes);
app.use('/api', shareRoutes);
app.use('/api', postViewRoutes);
app.use('/api', notificationRoutes);
app.use('/api', commentRoutes);
app.use('/api', likeRoutes);
app.use('/api', mediaRoutes);

//-------les routes auth------------
app.use('/api', login);
app.use('/api', otpRequired);
app.use('/api', register);



app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

export default app;