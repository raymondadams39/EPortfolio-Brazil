// Lists everything in /media so the gallery can show it. Netlify runs this on every push.
const fs = require('fs');
const image = /\.(jpe?g|png|gif|webp|avif)$/i, video = /\.(mp4|webm)$/i;
const items = [];
for (const name of fs.readdirSync('media').sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) {
  if (name.startsWith('.')) continue;
  if (!image.test(name) && !video.test(name)) { console.warn('Skipped (unsupported type):', name); continue; }
  const caption = name.replace(/\.\w+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ');
  items.push({ src: 'media/' + encodeURIComponent(name), video: video.test(name),
    caption: caption.charAt(0).toUpperCase() + caption.slice(1) });
}
fs.writeFileSync('gallery.json', JSON.stringify(items, null, 2));
console.log(items.length + ' gallery items');
