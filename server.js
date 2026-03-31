const express = require('express');
const app = express();
const port = 3000;

// Array of posts
const posts = [
  {
    title: 'Primo Post',
    content: 'Questo è il contenuto del primo post del blog.',
    image: '/images/post1.jpg',
    tags: ['introduzione', 'blog']
  },
  {
    title: 'Secondo Post',
    content: 'Contenuto del secondo post, parliamo di tecnologia.',
    image: '/images/post2.jpg',
    tags: ['tecnologia', 'sviluppo']
  },
  {
    title: 'Terzo Post',
    content: 'Un post sulla vita quotidiana.',
    image: '/images/post3.jpg',
    tags: ['vita', 'quotidiana']
  },
  {
    title: 'Quarto Post',
    content: 'Esplorando il mondo del design.',
    image: '/images/post4.jpg',
    tags: ['design', 'creatività']
  },
  {
    title: 'Quinto Post',
    content: 'Riflessioni sulla programmazione.',
    image: '/images/post5.jpg',
    tags: ['programmazione', 'coding']
  }
];

// Serve static files from 'public' directory
app.use(express.static('public'));

// Route for root
app.get('/', (req, res) => {
  res.send('Server del mio blog');
});

// Route for /bacheca
app.get('/bacheca', (req, res) => {
  res.json(posts);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});