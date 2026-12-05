'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {Generations} = require('./vendor/smogon-calc/dist/data');

const champions = Generations.get(0);
const catalog = {};
for (const group of ['species', 'moves', 'items', 'abilities', 'natures']) {
  catalog[group] = [...champions[group]];
}
fs.writeFileSync(path.join(__dirname, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n');
