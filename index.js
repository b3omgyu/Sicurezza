const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

app.get('/', (req, res) => {
  res.send('Hello DevSecOps from Jenkins + Docker + Snyk!');
});

app.listen(port, () => {
  console.log(`App running on http://localhost:${port}`);
});
