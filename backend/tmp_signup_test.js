const http = require('http');
const data = JSON.stringify({full_name:'Test User', email:'testuser@example.com', password:'Password123!', role:'staff'});
const options = {hostname:'localhost', port:5000, path:'/api/auth/signup', method:'POST', headers:{'Content-Type':'application/json', 'Content-Length':Buffer.byteLength(data)}};
const req = http.request(options, res => {
  console.log('status', res.statusCode);
  let body = '';
  res.on('data', c => body += c);
  res.on('end', () => { console.log(body); });
});
req.on('error', e => { console.error('request error', e); });
req.write(data);
req.end();
