const viewport = { width: 1280, height: 720 }
await page.setViewportSize(viewport)

const pageState = await page.evaluate(() => ({
  visibility: document.visibilityState,
  title: document.title,
}))
if (pageState.visibility !== 'visible') {
  throw new Error('The browser page must be visible to record the showcase.')
}

const expectedCounts = [
  ['.collection-card', 6],
  ['.product-card', 12],
  ['.testimonial', 6],
  ['.instagram-grid a', 8],
]
for (const [selector, expected] of expectedCounts) {
  const actual = await page.locator(selector).count()
  if (actual !== expected) {
    throw new Error(`Expected ${expected} items for ${selector}; found ${actual}.`)
  }
}

const imageReport = await page.evaluate(async () => {
  const images = [...document.images]
  images.forEach((image) => { image.loading = 'eager' })
  await Promise.all(images.map((image) => Promise.race([
    image.decode().catch(() => undefined),
    new Promise((resolve) => setTimeout(resolve, 10000)),
  ])))
  return {
    total: images.length,
    broken: images.filter((image) => image.complete && image.naturalWidth === 0).length,
  }
})
if (imageReport.broken) {
  throw new Error(`${imageReport.broken} of ${imageReport.total} images failed to load.`)
}

await page.evaluate(() => window.scrollTo(0, 0))
const scrollTo = async (selector) => {
  await page.evaluate((target) => {
    const element = document.querySelector(target)
    if (!element) throw new Error(`Missing showcase section: ${target}`)
    window.scrollTo({
      top: element.getBoundingClientRect().top + window.scrollY - 24,
      behavior: 'smooth',
    })
  }, selector)
  await page.waitForTimeout(1100)
}

const even = (value) => Math.max(2, Math.floor(value / 2) * 2)
let recordingStarted = false
try {
  await page.screencast.start({
    path: 'C:/Sahil/MyProject/Reckkless_Website/reckkless-website-showcase.webm',
    size: { width: even(viewport.width), height: even(viewport.height) },
  })
  recordingStarted = true
  await page.screencast.showActions()

  await page.screencast.showChapter('Reckkless Clothing')
  await page.waitForTimeout(1800)

  await scrollTo('#collections')
  await page.screencast.showChapter('The collection')
  await page.waitForTimeout(1700)

  await scrollTo('#products')
  await page.screencast.showChapter('Trending pieces')
  await page.waitForTimeout(1900)
  await page.evaluate(() => window.scrollBy({ top: 560, behavior: 'smooth' }))
  await page.waitForTimeout(1300)

  await scrollTo('#about')
  await page.screencast.showChapter('Our story')
  await page.waitForTimeout(1800)

  await scrollTo('.gallery')
  await page.screencast.showChapter('Seen on the streets')
  await page.waitForTimeout(1700)

  await scrollTo('.testimonials')
  await page.screencast.showChapter('Loved locally')
  await page.waitForTimeout(1700)

  await scrollTo('.instagram')
  await page.screencast.showChapter('Follow the journey')
  await page.waitForTimeout(1600)

  await scrollTo('#contact')
  await page.screencast.showChapter('Get in touch')
  await page.waitForTimeout(1900)

  await scrollTo('.store')
  await page.screencast.showChapter('Visit us in Serampore')
  await page.waitForTimeout(1900)
} finally {
  if (recordingStarted) {
    await page.screencast.stop()
  }
}

return {
  recorded: true,
  title: pageState.title,
  imageReport,
  sections: 9,
  viewport,
}
