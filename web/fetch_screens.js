const fs = require('fs');
const https = require('https');

const raw = fs.readFileSync('C:/Users/Lenovo/.gemini/antigravity/brain/f0008793-b0c8-48cd-ae14-3fcae2548732/.system_generated/steps/29/output.txt', 'utf8');
const data = JSON.parse(raw);

const targets = [
  "Shop Catalog",
  "Product Detail",
  "Hamper Builder",
  "Shopping Cart",
  "Secure Checkout",
  "Order Confirmed"
];

if (!fs.existsSync('stitch-screens')) {
  fs.mkdirSync('stitch-screens');
}

data.screens.forEach(screen => {
  if (targets.includes(screen.title) && screen.htmlCode && screen.htmlCode.downloadUrl) {
    const safeTitle = screen.title.toLowerCase().replace(/[^a-z0-9]/g, '_') + '.html';
    const url = screen.htmlCode.downloadUrl;
    console.log(`Downloading ${screen.title} to stitch-screens/${safeTitle}`);
    
    https.get(url, (res) => {
      let htmlData = '';
      res.on('data', chunk => htmlData += chunk);
      res.on('end', () => {
        fs.writeFileSync(`stitch-screens/${safeTitle}`, htmlData);
        console.log(`Finished ${safeTitle}`);
      });
    }).on('error', (err) => {
      console.log("Error: " + err.message);
    });
  }
});
