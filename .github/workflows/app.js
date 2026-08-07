const express = require('express');
const app = express();

// Dummy secret key for testing scanner
const AWS_SECRET_KEY = "AKIAIOSFODNN7EXAMPLE";

app.get('/', (req, res) => {
  res.send('DevSecOps Security Gate Active!');
});

app.listen(3000);