// Usage: node elshot.js <html file> <out dir> <id1,id2,...> [phone]
// Screenshots each element id in light and dark colour schemes at 2x.
// With "phone" it uses the narrow layout and adds -phone to the file names.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [file, outDir, ids, phone] = process.argv.slice(2);
  const browser = await chromium.launch();
  for (const scheme of ['light', 'dark']) {
    const page = await browser.newPage({
      viewport: { width: phone ? 640 : 1300, height: 5000 }, deviceScaleFactor: 2, colorScheme: scheme,
    });
    await page.goto('file://' + path.resolve(file));
    await page.waitForLoadState('networkidle');
    for (const id of ids.split(',')) {
      await page.locator('#' + id).screenshot({
        path: path.join(outDir, `${id}${phone ? '-phone' : ''}-${scheme}.png`), omitBackground: true,
      });
    }
    await page.close();
  }
  await browser.close();
})();
