const express = require('express');
const app = express();

// Real-pattern Hardcoded AWS Access Key to trigger Gitleaks block
const AWS_SECRET_KEY = "AKIAIOSFODNN7EXAMPLE1234567890ABCDEF";

app.get('/', (req, res) => {
  res.send('DevSecOps Security Gate Active!');
});

app.listen(3000);