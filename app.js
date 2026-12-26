
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
res.end('Testing Pull Request Trigger!');});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
