var http = require('http');
var fs = require('fs');
var path = require('path');

var root = '/Users/todddignan/Documents/Claude Code/focus-timer';
var port = 8743;

var mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css'
};

http.createServer(function (req, res) {
  var reqPath = req.url === '/' ? '/index.html' : req.url;
  var filePath = path.join(root, reqPath);

  fs.readFile(filePath, function (err, data) {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    var ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, function () {
  console.log('Serving on port ' + port);
});
