const express = require('express');
const app = express();

// 1. Trigger Gitleaks (Hardcoded Secret Key)
const GITLEAKS_TRIGGER_KEY = "-----BEGIN RSA PRIVATE KEY-----\nMIIEowIBAAKCAQEA0Z3\n-----END RSA PRIVATE KEY-----";

// 2. Trigger Semgrep SAST (Eval Injection)
app.get('/danger', (req, res) => {
  const userInput = req.query.code;
  eval(userInput);
});

app.listen(3000);