const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.write('Welcome to the contact page');
    res.end();
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.write('This is my error page');
    res.end();
  }
});

server.listen(8000, () => {
  console.log('Server is running on http://localhost:8000');
});