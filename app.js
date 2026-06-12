const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('<h1>Day 11 — CI/CD Pipeline</h1><p>Deployed via CodePipeline</p>');
});
server.listen(3000, () => console.log('Running on port 3000'));
