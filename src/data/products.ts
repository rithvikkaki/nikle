import type { Category, Department, Product } from '../types'

const CLOTHES = ['XS', 'S', 'M', 'L', 'XL']
const SHIRTS = ['S', 'M', 'L', 'XL', 'XXL']
const WOMENS_SHOES = ['36', '37', '38', '39', '40']
const MENS_SHOES = ['7', '8', '9', '10', '11']
const ONE_SIZE = ['One size']

const women: Department[] = ['Women']
const men: Department[] = ['Men']
const both: Department[] = ['Women', 'Men']

/** Photos are DummyJSON sample images. Brands and prices are made up. */
export const products: Product[] = [
  { id: 'black-gown', name: 'Black corset gown', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Strapless black gown with a laced corset top', price: 2499, mrp: 3999, sizes: CLOTHES },
  { id: 'floral-shirt', name: 'Blue floral shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'Short-sleeved blue shirt printed with white flowers', price: 899, mrp: 1599, sizes: SHIRTS },
  { id: 'gold-heels', name: 'Gold heels', brand: 'Tip Tap', category: 'Shoes', departments: women, alt: 'Pair of pointed metallic gold heels', price: 1299, mrp: 2199, sizes: WOMENS_SHOES },
  { id: 'bow-dress', name: 'Teal bow dress', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Short strapless teal dress tied with a bow', price: 1799, mrp: 2799, sizes: CLOTHES },
  { id: 'green-drops', name: 'Green drop earrings', brand: 'Chhoti Baat', category: 'Jewellery', departments: women, alt: 'Gold earring with a long green crystal', price: 499, mrp: 899, sizes: ONE_SIZE },
  { id: 'white-sneakers', name: 'White and red sneakers', brand: 'Tip Tap', category: 'Shoes', departments: men, alt: 'White sneakers with red soles', price: 1799, mrp: 2999, sizes: MENS_SHOES },
  { id: 'tan-bag', name: 'Tan slouch bag', brand: 'Jhola & Co', category: 'Bags', departments: women, alt: 'Tan leather-look handbag with a zip pocket', price: 1399, mrp: 2299, sizes: ONE_SIZE },
  { id: 'red-check-shirt', name: 'Red check shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'Red and black checked shirt with long sleeves', price: 999, mrp: 1799, sizes: SHIRTS },
  { id: 'red-gown', name: 'Red corset gown', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Strapless red gown with a fitted top', price: 2699, mrp: 4499, sizes: CLOTHES },
  { id: 'aviators', name: 'Gold-rim aviators', brand: 'Chhoti Baat', category: 'Sunglasses', departments: both, alt: 'Aviator sunglasses with thin gold rims', price: 599, mrp: 999, sizes: ONE_SIZE },
  { id: 'polka-dress', name: 'White polka dress', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Strapless white dress with small dots and a side bow', price: 1599, mrp: 2499, sizes: CLOTHES },
  { id: 'black-pumps', name: 'Black pointed pumps', brand: 'Tip Tap', category: 'Shoes', departments: women, alt: 'Pair of glossy black pointed heels', price: 1199, mrp: 1999, sizes: WOMENS_SHOES },
  { id: 'brown-watch', name: 'Brown strap watch', brand: 'Paanch Baje', category: 'Watches', departments: men, alt: 'Round gold watch with a brown leather strap', price: 1499, mrp: 2499, sizes: ONE_SIZE },
  { id: 'tartan-dress', name: 'Tartan bow dress', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Black and white tartan dress with a wide black bow', price: 1499, mrp: 2399, sizes: CLOTHES },
  { id: 'black-bag', name: 'Black top-handle bag', brand: 'Jhola & Co', category: 'Bags', departments: women, alt: 'Structured black handbag with a top handle', price: 1499, mrp: 2499, sizes: ONE_SIZE },
  { id: 'teal-check-shirt', name: 'Teal check shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'Teal, white and brown checked shirt', price: 949, mrp: 1699, sizes: SHIRTS },
  { id: 'check-hoops', name: 'Chequered hoops', brand: 'Chhoti Baat', category: 'Jewellery', departments: women, alt: 'Large round earring with a green and white check', price: 299, mrp: 599, sizes: ONE_SIZE },
  { id: 'coral-heels', name: 'Coral heels', brand: 'Tip Tap', category: 'Shoes', departments: women, alt: 'Pair of glossy coral red heels', price: 1249, mrp: 1999, sizes: WOMENS_SHOES },
  { id: 'floral-gown', name: 'Midnight floral gown', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Long black off-shoulder gown printed with flowers', price: 2899, mrp: 4799, sizes: CLOTHES },
  { id: 'colour-runners', name: 'Colour-pop runners', brand: 'Tip Tap', category: 'Shoes', departments: men, alt: 'White running shoes with blue, yellow and red panels', price: 1999, mrp: 3299, sizes: MENS_SHOES },
  { id: 'gold-watch', name: 'Blue dial gold watch', brand: 'Paanch Baje', category: 'Watches', departments: women, alt: 'Gold bracelet watch with a dark blue face', price: 1699, mrp: 2799, sizes: ONE_SIZE },
  { id: 'dark-sunglasses', name: 'Tortoise sunglasses', brand: 'Chhoti Baat', category: 'Sunglasses', departments: both, alt: 'Sunglasses with dark brown half rims', price: 649, mrp: 1099, sizes: ONE_SIZE },
  { id: 'button-dress', name: 'Button-down midi', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Sleeveless grey-beige midi dress with buttons down the front', price: 1399, mrp: 2199, sizes: CLOTHES },
  { id: 'white-backpack', name: 'White mini backpack', brand: 'Jhola & Co', category: 'Bags', departments: women, alt: 'Small white backpack with a flap', price: 1099, mrp: 1899, sizes: ONE_SIZE },
  { id: 'blue-check-shirt', name: 'Blue check shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'White shirt with fine blue and black checks', price: 899, mrp: 1499, sizes: SHIRTS },
  { id: 'black-sandals', name: 'Black strap sandals', brand: 'Tip Tap', category: 'Shoes', departments: women, alt: 'Black open-toe heels with a wide ankle strap', price: 1349, mrp: 2199, sizes: WOMENS_SHOES },
  { id: 'steel-watch', name: 'Steel bracelet watch', brand: 'Paanch Baje', category: 'Watches', departments: both, alt: 'Silver bracelet watch with a black face', price: 1299, mrp: 2199, sizes: ONE_SIZE },
  { id: 'colourblock-dress', name: 'Wine colourblock dress', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Long wine dress with one pink and one white sleeve', price: 2199, mrp: 3499, sizes: CLOTHES },
  { id: 'navy-bag', name: 'Navy tote', brand: 'Jhola & Co', category: 'Bags', departments: women, alt: 'Navy blue tote bag with two handles', price: 1299, mrp: 2099, sizes: ONE_SIZE },
  { id: 'green-aviators', name: 'Green aviators', brand: 'Chhoti Baat', category: 'Sunglasses', departments: both, alt: 'Black aviator frames with green lenses', price: 549, mrp: 949, sizes: ONE_SIZE },
  { id: 'palm-dress', name: 'Palm print maxi', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Long white off-shoulder dress with black palm leaves', price: 1899, mrp: 2999, sizes: CLOTHES },
  { id: 'leaf-earrings', name: 'Mustard leaf earrings', brand: 'Chhoti Baat', category: 'Jewellery', departments: women, alt: 'Mustard earring shaped like a palm leaf', price: 249, mrp: 499, sizes: ONE_SIZE },
]

export const categories: Category[] = ['Dresses', 'Shirts', 'Shoes', 'Bags', 'Jewellery', 'Watches', 'Sunglasses']

const byId = new Map(products.map((product) => [product.id, product]))
export const findProduct = (id: string) => byId.get(id)

export const photo = (id: string, angle: 1 | 2 = 1) => `/products/${id}${angle === 2 ? '-2' : ''}.webp`

/** The middle size: the likeliest fit until the shopper picks their own. */
export const defaultSize = (product: Product) => product.sizes[Math.floor(product.sizes.length / 2)]!
