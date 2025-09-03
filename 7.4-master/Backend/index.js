const express = require('express');
const cors = require('cors')

const app = express();
const PORT = 4000;

app.use(express.json());
app.use(cors());

const TODOS = [{
  id: 1,
  title: "Go to Gym",
  description: "Hit the gym from 7-9"
}, {
  id: 2,
  title: "Go to eat food",
  description: "Eat food from from 9-11"
},]


app.get('/notification', (req, res) => {
  res.json(TODOS);
});

app.listen(PORT, () => console.log('app is running')
);