const fs = require('fs');
const path = require('path');

// Your routes
const routes = [
    '/',
    '/*',
    '/interio/howitworks',
    '/modular/howitworks',
    '/edufurn/howitworks',
    '/medifurn/howitworks',
    '/shopfit/howitworks',
    '/designideas/*',
    '/interio',
    '/magazine',
    '/modular',
    '/commercial',
    '/edufurn',
    '/medifurn',
    '/shopfit',
    '/designideas/lshapekitchen',
    '/magazine/*',
    '/about',
    '/privacypolicy',
    '/executive/works',
    '/showroom',
    '/contact',
    '/associatewith',
    '/designideasblogs/blog/*',
    '/error404',
];

// Get the current date in YYYY-MM-DD format
const getCurrentDate = () => {
  const date = new Date();
  return date.toISOString().split('T')[0];
};

// Generate sitemap XML
const generateSitemap = (routes) => {
  const baseUrl = 'https://royalfurn.in'; 
  const lastMod = getCurrentDate();

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  routes.forEach((route) => {
    xml += '  <url>\n';
    xml += `    <loc>${baseUrl}${route}</loc>\n`;
    xml += `    <lastmod>${lastMod}</lastmod>\n`;
    xml += '    <changefreq>monthly</changefreq>\n';
    xml += '    <priority>0.8</priority>\n';
    xml += '  </url>\n';
  });

  xml += '</urlset>';

  return xml;
};

// Write sitemap to file
const writeSitemapToFile = (xml) => {
  const filePath = path.join(__dirname, 'sitemap.xml');
  fs.writeFileSync(filePath, xml, 'utf8');
  console.log('Sitemap generated successfully!');
};

const sitemapXml = generateSitemap(routes);
writeSitemapToFile(sitemapXml);