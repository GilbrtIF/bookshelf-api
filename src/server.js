import cors from 'cors';
import express from 'express';
import routes from './routes.js';

const app = express();
const port = process.env.PORT || 9000;
const host = 'localhost';

app.use(express.json());
app.use(cors({
  origin: '*'
}));

app.use('/', routes);

app.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
});