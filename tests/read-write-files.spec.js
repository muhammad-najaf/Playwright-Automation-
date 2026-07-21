const { test } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test('Read files using fixtures', async () => {
  const testData = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'fixtures', 'test.json'), 'utf-8'));
  const index = Math.floor(Math.random() * testData.length);
  console.log(testData[index].name);
  console.log(testData[index].email);
});

test('Write file demo', async () => {
  const outputPath = path.resolve(__dirname, 'fixtures', 'new-output.json');
  fs.writeFileSync(outputPath, JSON.stringify({ written: true }, null, 2));
});
