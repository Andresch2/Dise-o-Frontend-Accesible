import path from 'node:path'
import { chromium } from 'playwright-core'

const root = process.cwd()
const htmlPath = path.join(root, 'docs', 'informe-tecnico.html')
const pdfPath = path.join(root, 'docs', 'Informe-Tecnico-A11Y.pdf')

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

try {
  const page = await browser.newPage()
  await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, {
    waitUntil: 'networkidle',
  })
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: false,
    margin: {
      top: '18mm',
      right: '18mm',
      bottom: '18mm',
      left: '18mm',
    },
  })
  console.log(pdfPath)
} finally {
  await browser.close()
}
