const http = require('http');
const { exec } = require('child_process');

const PORT = 8081;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>نُطق - Speech Therapy</title>
        <style>
          body { margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, sans-serif; }
          #root { width: 100%; height: 100vh; }
        </style>
      </head>
      <body>
        <div id="root"></div>
        <script>
          document.body.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100vh; font-size: 24px; color: #666;"><div style="text-align: center;"><p>Expo app is loading...</p><p style="font-size: 14px; color: #999;">Use Expo Go on your phone or open http://localhost:8081 with the Metro bundler running</p></div></div>';
        </script>
      </body>
    </html>
  `);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Web server running on port ${PORT}`);
});
