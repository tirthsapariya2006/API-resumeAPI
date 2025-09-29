const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const resumeRouter = require('./router/resumeModel');

app.use(bodyParser.json());

app.use('/resume', resumeRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
