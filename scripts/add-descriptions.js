const fs = require('fs');

const path = 'src/data/projects.js';
let content = fs.readFileSync(path, 'utf8');

const descriptions = {
  "vd-38-interior-2024": 'Design interior premium cu o abordare minimalistă, care pune accent pe linii curate, finisaje fine, materiale sustenabile și o tranziție subtilă între spații pentru a oferi o atmosferă relaxantă.',
  "vd-38-exterior-2024": 'Viziune arhitecturală de exterior cu integrare perfectă în mediul natural din zonă, fațade rafinate și spații de relaxare organizate geometric pentru a maximiza lumina naturală.',
  "monochrome-interior-2024": 'Un spațiu urban sofisticat definit printr-o paletă cromatică tip monocrom, folosind inteligent tonurile de gri și contrastul mat/lucios pentru un aer contemporan.',
  "ap-1243-2023": 'Reamenajare tip apartament contemporan spațios, cu organizare eficientă a mobilierului, dressing-uri invizibile și corpuri de iluminat arhitecturale perfect integrate.',
  "prisacary-2024": 'Proiect de design rafinat axat pe texturi lemnoase calde și elemente de decor customizate, o adevărată oază de echilibru și confort termic și vizual.',
  "riviera-apartment-nice-2025": 'Un retreat luxos pe superba Coastă de Azur, cu un design ce captează spiritul mediteranean: spații deschise, briză marină, un peisaj fabulos și nuanțe calde specifice zonei.',
  "ds-moscow": 'O fuziune captivantă de stiluri luxuriante și eleganță brutalistă, incluzând panouri generoase și o geometrie îndrăzneață cu materiale exclusiviste potrivite mediului rece.',
  "sg-exterior-2023": 'Amenajare exterioară modernă, o terasă generoasă care fluidizează trecerea de la spațiul locativ la ecosistemul exterior, utilizând piatră naturală și o cromatică relaxată.'
};

for (const [slug, desc] of Object.entries(descriptions)) {
  const targetRegex = new RegExp(`(slug:\\s*["']${slug}["'],)`, 'g');
  const replacement = `$1\n      description: "${desc}",`;
  content = content.replace(targetRegex, replacement);
}

fs.writeFileSync(path, content, 'utf8');
console.log('Descriptions added successfully.');
