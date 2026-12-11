const image = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

export const images = {
  hero: image('photo-1529139574466-a303027c1d8b', 1800),
  about: image('photo-1552374196-c4e7ffc6e126', 1200),
  collections: [
    image('photo-1523398002811-999ca8dec234'),
    image('photo-1515886657613-9f3515b0c78f'),
    image('photo-1521572163474-6864f9cf17ab'),
    image('photo-1483985988355-763728e1935b'),
    image('photo-1490481651871-ab68de25d43d'),
    image('photo-1506630448388-4e683c67ddb0'),
  ],
  products: [
    'photo-1521572163474-6864f9cf17ab',
    'photo-1539109136881-3be0616acf4b',
    'photo-1523398002811-999ca8dec234',
    'photo-1554568218-0f1715e72254',
    'photo-1562157873-818bc0726f68',
    'photo-1576566588028-4147f3842f27',
    'photo-1506629082955-511b1aa562c8',
    'photo-1627225924765-552d49cf47ad',
    'photo-1618354691373-d851c5c3a990',
    'photo-1506630448388-4e683c67ddb0',
    'photo-1556821840-3a63f95609a7',
    'photo-1542272604-787c3835535d',
  ].map((id) => image(id, 700)),
  gallery: [
    'photo-1515886657613-9f3515b0c78f',
    'photo-1529139574466-a303027c1d8b',
    'photo-1539109136881-3be0616acf4b',
    'photo-1483985988355-763728e1935b',
    'photo-1506629082955-511b1aa562c8',
    'photo-1490481651871-ab68de25d43d',
  ].map((id) => image(id, 900)),
}
