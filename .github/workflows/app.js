const express = require('express');
const app = express();

// Dangerous eval call to force Semgrep SAST trigger
app.get('/danger', (req, res) => {
  const userInput = req.query.code;
  eval(userInput); // SAST scanner will definitely detect this critical flaw
});

app.listen(3000);