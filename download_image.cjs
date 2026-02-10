const https = require('https');
const fs = require('fs');
const path = require('path');

const dir = 'src/assets';
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

const file = fs.createWriteStream(path.join(dir, "auth_side_image.webp"));
https.get("https://picsum.photos/800/1200", function (response) {
    response.pipe(file);
    file.on('finish', () => {
        file.close();
        console.log("Download completed");
    });
}).on('error', (err) => {
    fs.unlink(path.join(dir, "auth_side_image.webp"));
    console.error("Error downloading image:", err.message);
});
