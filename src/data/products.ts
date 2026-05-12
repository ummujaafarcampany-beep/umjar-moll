export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: string
  badge?: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Oud Noir Eau de Parfum',
    image: '/placeholder.png',
    category: 'Fragrance',
    badge: 'Bestseller',
    shortDescription: 'An opulent blend of rare oud wood, Damascene rose, and amber. A signature scent for those who command presence.',
    description: 'UMJAR MOLL\'s Oud Noir is a masterwork of perfumery — a rare oud wood accord from the forests of Assam, layered with the intoxicating depth of Damascene rose and a warm embrace of amber and musk. Each bottle is hand-filled and sealed with 24-karat gold leaf, making it as beautiful to behold as it is to wear. A 50ml concentration of pure extrait de parfum that lasts 24 hours on skin.',
    price: 580,
  },
  {
    id: 2,
    name: 'Aureum Chronograph Watch',
    image: '/placeholder.png',
    category: 'Timepieces',
    badge: 'Limited Edition',
    shortDescription: 'Swiss-made movement housed in an 18K gold case. Precision meets artistry in this heirloom timepiece.',
    description: 'The Aureum Chronograph is a testament to horological excellence. Crafted in Geneva by master watchmakers, the movement — a 37-jewel automatic caliber — beats at 28,800 vibrations per hour with a 72-hour power reserve. The 42mm case is fashioned from solid 18K yellow gold, paired with a hand-stitched Louisiana alligator strap. Water resistant to 50 meters. Each watch arrives in a bespoke ebony presentation box with a numbered certificate of authenticity.',
    price: 24500,
  },
  {
    id: 3,
    name: 'Grand Soir Leather Tote',
    image: '/placeholder.png',
    category: 'Accessories',
    shortDescription: 'Full-grain Saffiano leather in midnight black, hand-stitched with 24K gold thread. Timeless elegance, daily luxury.',
    description: 'The Grand Soir Tote is constructed from a single piece of full-grain Saffiano leather sourced from the finest Italian tanneries. Every stitch is placed by hand using thread spun from 24-karat gold, ensuring both beauty and longevity. The interior features hand-painted silk lining with the UMJAR MOLL monogram, complemented by custom gold-plated hardware. Dimensions: 38cm × 28cm × 14cm. Includes a dust bag and two detachable pouches.',
    price: 3200,
  },
  {
    id: 4,
    name: 'Diamond Pavé Cufflinks',
    image: '/placeholder.png',
    category: 'Jewellery',
    badge: 'New Arrival',
    shortDescription: 'VVS1 diamonds set in 18K white gold. Each pair handcrafted to perfection for the distinguished gentleman.',
    description: 'These extraordinary cufflinks feature 2.4 carats of round brilliant VVS1 diamonds, meticulously set in a pavé configuration across an 18K white gold face. The reverse is crafted from solid gold with a T-bar closure finished in brushed platinum. Each gemstone is individually selected for its colour (D-E), clarity, and cut by our master gemologist in Antwerp. Presented in a hand-stitched leather case with a certificate of authenticity.',
    price: 8750,
  },
  {
    id: 5,
    name: 'Soie Royale Silk Scarf',
    image: '/placeholder.png',
    category: 'Accessories',
    shortDescription: 'Hand-printed Lyonnais silk in an exclusive arabesque pattern. A wearable work of art from our master atelier.',
    description: 'The Soie Royale scarf is woven from the finest 12mm Lyonnais silk, sourced from a family-run mill in Lyon operating since 1847. The arabesque design — an exclusive UMJAR MOLL original — is hand-screen-printed using 18 separate colour passes, including two in 24-karat gold. Each 90cm × 90cm piece requires 14 hours of skilled artisan labour to produce. Arrives in our signature gold-foil gift box with a hand-written provenance card.',
    price: 1100,
  },
  {
    id: 6,
    name: 'Cristal Noir Decanter Set',
    image: '/placeholder.png',
    category: 'Home',
    shortDescription: 'Hand-blown lead crystal with 24K gold inlay. A centrepiece for the most distinguished homes and cellars.',
    description: 'The Cristal Noir Decanter Set is a collaboration with a Bohemian crystal atelier whose lineage dates to 1724. Each decanter is individually hand-blown by a master glassblower, then hand-engraved and inlaid with 24-karat gold in an intricate botanical motif. The set includes a 750ml decanter and six matching tumblers, each requiring over 40 hours of craftsmanship. The clarity and weight of the crystal is unmatched. Presented in a custom-made ebonised oak case lined with black velvet.',
    price: 4200,
  },
]

export default products
