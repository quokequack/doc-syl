import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {join, resolve} from 'node:path';
import {parseArgs} from 'node:util';
import open from 'open';
import sirv from 'sirv';
import baseUrl from './site-base-url.cjs';

const {values} = parseArgs({
  options: {
    dir: {type: 'string', default: 'build'},
    host: {type: 'string', short: 'h', default: 'localhost'},
    port: {type: 'string', short: 'p', default: '3000'},
    locale: {type: 'string', short: 'l'},
    'no-open': {type: 'boolean', default: false},
  },
});

const {host, locale} = values;
const port = Number(values.port);
if (!/^\d+$/.test(values.port) || port > 65535) {
  throw new Error('Expected a port between 0 and 65535.');
}
if (locale && locale !== 'pt-BR' && locale !== 'en') {
  throw new Error('Expected locale pt-BR or en.');
}

const directory = resolve(values.dir);
const notFound = readFileSync(join(directory, '404.html'));
const englishNotFound = readFileSync(join(directory, 'en', '404.html'));
const serve = sirv(directory, {extensions: ['html']});

const server = createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (!url.pathname.startsWith(baseUrl)) {
    response.writeHead(302, {Location: `${baseUrl}${url.search}`}).end();
    return;
  }

  const path = url.pathname.slice(baseUrl.length);
  request.url = `/${path}${url.search}`;
  serve(request, response, () => {
    const missingPage = path === 'en' || path.startsWith('en/') ? englishNotFound : notFound;
    response.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'}).end(missingPage);
  });
});

server.listen(port, host, async () => {
  const address = host.includes(':') ? `[${host}]` : host;
  const startPath = `${baseUrl}${locale === 'en' ? 'en/' : ''}${locale ? '?setLocale=1' : ''}`;
  const url = `http://${address}:${server.address().port}${startPath}`;
  console.log(`Serving both locales at ${url}`);
  if (!values['no-open'] && !process.env.CI) {
    try {
      await open(url);
    } catch {
      console.log(`Open ${url} in your browser.`);
    }
  }
});
