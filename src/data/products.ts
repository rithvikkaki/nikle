import type { Category, Department, Product } from '../types'

const CLOTHES = ['XS', 'S', 'M', 'L', 'XL']
const SHIRTS = ['S', 'M', 'L', 'XL', 'XXL']
const WOMENS_SHOES = ['36', '37', '38', '39', '40']
const MENS_SHOES = ['7', '8', '9', '10', '11']
const KIDS_CLOTHES = ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y']
const KIDS_SHOES = ['26', '28', '30', '32', '34']
const ONE_SIZE = ['One size']

const women: Department[] = ['Women']
const men: Department[] = ['Men']
const both: Department[] = ['Women', 'Men']
const girls: Department[] = ['Girls']
const boys: Department[] = ['Boys']
const kids: Department[] = ['Girls', 'Boys']

/** Photos are DummyJSON sample images, some recoloured. Brands and prices are made up. */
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
  { id: 'dot-frock', name: 'Blue dot frock', brand: 'Chhota Packet', category: 'Dresses', departments: girls, alt: 'White frock with big and small blue dots', price: 899, mrp: 1499, sizes: KIDS_CLOTHES },
  { id: 'green-leaf-shirt', name: 'Green leaf shirt', brand: 'Chhota Packet', category: 'Shirts', departments: boys, alt: 'Short-sleeved green shirt printed with leaves and flowers', price: 599, mrp: 999, sizes: KIDS_CLOTHES },
  { id: 'tartan-dress', name: 'Tartan bow frock', brand: 'Chhota Packet', category: 'Dresses', departments: girls, alt: 'Black and white tartan frock with a wide black bow', price: 1099, mrp: 1799, sizes: KIDS_CLOTHES },
  { id: 'blue-buffalo-shirt', name: 'Blue check shirt', brand: 'Chhota Packet', category: 'Shirts', departments: boys, alt: 'Bright blue and black checked shirt with long sleeves', price: 649, mrp: 1099, sizes: KIDS_CLOTHES },
  { id: 'pink-sneakers', name: 'White and pink sneakers', brand: 'Tip Tap', category: 'Shoes', departments: girls, alt: 'White sneakers with pink soles', price: 999, mrp: 1699, sizes: KIDS_SHOES },
  { id: 'blue-sneakers', name: 'White and blue sneakers', brand: 'Tip Tap', category: 'Shoes', departments: boys, alt: 'White sneakers with blue soles', price: 999, mrp: 1699, sizes: KIDS_SHOES },
  { id: 'pink-dot-frock', name: 'Pink dot frock', brand: 'Chhota Packet', category: 'Dresses', departments: girls, alt: 'White frock with big and small pink dots', price: 899, mrp: 1499, sizes: KIDS_CLOTHES },
  { id: 'orange-leaf-shirt', name: 'Orange leaf shirt', brand: 'Chhota Packet', category: 'Shirts', departments: boys, alt: 'Short-sleeved orange and brown shirt printed with flowers', price: 599, mrp: 999, sizes: KIDS_CLOTHES },
  { id: 'candy-runners', name: 'Candy runners', brand: 'Tip Tap', category: 'Shoes', departments: girls, alt: 'Running shoes with pink and mint panels', price: 1099, mrp: 1899, sizes: KIDS_SHOES },
  { id: 'orange-runners', name: 'Orange and teal runners', brand: 'Tip Tap', category: 'Shoes', departments: boys, alt: 'Running shoes with orange and teal panels', price: 1099, mrp: 1899, sizes: KIDS_SHOES },
  { id: 'pink-backpack', name: 'Pink mini backpack', brand: 'Jhola & Co', category: 'Bags', departments: girls, alt: 'Small pink backpack with a flap', price: 699, mrp: 1199, sizes: ONE_SIZE },
  { id: 'blue-backpack', name: 'Blue mini backpack', brand: 'Jhola & Co', category: 'Bags', departments: kids, alt: 'Small blue backpack with a flap', price: 699, mrp: 1199, sizes: ONE_SIZE },
  { id: 'rose-tartan-dress', name: 'Rose tartan frock', brand: 'Chhota Packet', category: 'Dresses', departments: girls, alt: 'Pink and black tartan frock with a wide black bow', price: 1099, mrp: 1799, sizes: KIDS_CLOTHES },
  { id: 'autumn-check-shirt', name: 'Autumn check shirt', brand: 'Chhota Packet', category: 'Shirts', departments: boys, alt: 'Brown, orange and white checked shirt', price: 649, mrp: 1099, sizes: KIDS_CLOTHES },
  { id: 'blue-aviators', name: 'Blue lens sunglasses', brand: 'Chhoti Baat', category: 'Sunglasses', departments: kids, alt: 'Black aviator frames with blue lenses', price: 349, mrp: 599, sizes: ONE_SIZE },
  { id: 'pink-hoops', name: 'Pink check hoops', brand: 'Chhoti Baat', category: 'Jewellery', departments: girls, alt: 'Round earring with a pink and white check', price: 199, mrp: 399, sizes: ONE_SIZE },
  { id: 'emerald-gown', name: 'Emerald corset gown', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Strapless emerald green gown with a fitted top', price: 2699, mrp: 4499, sizes: CLOTHES },
  { id: 'green-buffalo-shirt', name: 'Green check shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'Dark green and black checked shirt with long sleeves', price: 999, mrp: 1799, sizes: SHIRTS },
  { id: 'mustard-bow-dress', name: 'Olive bow dress', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Short strapless olive dress tied with a bow', price: 1799, mrp: 2799, sizes: CLOTHES },
  { id: 'cobalt-gown', name: 'Cobalt corset gown', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Strapless bright blue gown with a fitted top', price: 2699, mrp: 4499, sizes: CLOTHES },
  { id: 'wine-floral-shirt', name: 'Magenta floral shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'Short-sleeved magenta shirt printed with pale flowers', price: 899, mrp: 1599, sizes: SHIRTS },
  { id: 'rust-button-dress', name: 'Rust button-down midi', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Sleeveless rust midi dress with buttons down the front', price: 1399, mrp: 2199, sizes: CLOTHES },
  { id: 'blush-palm-dress', name: 'Blush palm maxi', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Long pale pink off-shoulder dress with black palm leaves', price: 1899, mrp: 2999, sizes: CLOTHES },
  { id: 'silver-heels', name: 'Silver heels', brand: 'Tip Tap', category: 'Shoes', departments: women, alt: 'Pair of pointed metallic silver heels', price: 1299, mrp: 2199, sizes: WOMENS_SHOES },
  { id: 'lilac-bow-dress', name: 'Lilac bow dress', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Short strapless lilac dress tied with a bow', price: 1799, mrp: 2799, sizes: CLOTHES },
  { id: 'maroon-check-shirt', name: 'Red grid shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'White shirt with fine red and black checks', price: 899, mrp: 1499, sizes: SHIRTS },
  { id: 'rose-polka-dress', name: 'Rose polka dress', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Strapless pink dress with small dots and a side bow', price: 1599, mrp: 2499, sizes: CLOTHES },
  { id: 'red-tote', name: 'Brick tote', brand: 'Jhola & Co', category: 'Bags', departments: women, alt: 'Brick red tote bag with two handles', price: 1299, mrp: 2099, sizes: ONE_SIZE },
  { id: 'plum-gown', name: 'Plum corset gown', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Strapless dark plum gown with a fitted top', price: 2699, mrp: 4499, sizes: CLOTHES },
  { id: 'teal-floral-shirt', name: 'Teal floral shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'Short-sleeved teal shirt printed with white flowers', price: 899, mrp: 1599, sizes: SHIRTS },
  { id: 'sage-button-dress', name: 'Sage button-down midi', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Sleeveless soft green midi dress with buttons down the front', price: 1399, mrp: 2199, sizes: CLOTHES },
  { id: 'sky-palm-dress', name: 'Sky palm maxi', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Long pale blue off-shoulder dress with black palm leaves', price: 1899, mrp: 2999, sizes: CLOTHES },
  { id: 'cobalt-heels', name: 'Cobalt heels', brand: 'Tip Tap', category: 'Shoes', departments: women, alt: 'Pair of glossy bright blue heels', price: 1249, mrp: 1999, sizes: WOMENS_SHOES },
  { id: 'navy-colourblock-dress', name: 'Navy colourblock dress', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Long navy dress with sleeves in two different colours', price: 2199, mrp: 3499, sizes: CLOTHES },
  { id: 'wine-bow-dress', name: 'Cocoa bow dress', brand: 'Saanjh', category: 'Dresses', departments: women, alt: 'Short strapless cocoa brown dress tied with a bow', price: 1799, mrp: 2799, sizes: CLOTHES },
  { id: 'purple-buffalo-shirt', name: 'Purple check shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'Purple and black checked shirt with long sleeves', price: 999, mrp: 1799, sizes: SHIRTS },
  { id: 'lemon-polka-dress', name: 'Lemon polka dress', brand: 'Meetha', category: 'Dresses', departments: women, alt: 'Strapless pale yellow dress with small dots and a side bow', price: 1599, mrp: 2499, sizes: CLOTHES },
  { id: 'emerald-heels', name: 'Emerald heels', brand: 'Tip Tap', category: 'Shoes', departments: women, alt: 'Pair of glossy emerald green heels', price: 1249, mrp: 1999, sizes: WOMENS_SHOES },
  { id: 'green-check-shirt', name: 'Mint check shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'White shirt with fine green and black checks', price: 899, mrp: 1499, sizes: SHIRTS },
  { id: 'plum-check-shirt', name: 'Plum check shirt', brand: 'Local Train', category: 'Shirts', departments: men, alt: 'Plum, white and brown checked shirt', price: 949, mrp: 1699, sizes: SHIRTS },
  { id: 'white-green-sneakers', name: 'Grey and green sneakers', brand: 'Tip Tap', category: 'Shoes', departments: men, alt: 'Grey sneakers with green soles', price: 1799, mrp: 2999, sizes: MENS_SHOES },
  { id: 'sunset-runners', name: 'Violet runners', brand: 'Tip Tap', category: 'Shoes', departments: men, alt: 'White, violet and olive running shoes', price: 1999, mrp: 3299, sizes: MENS_SHOES },
  { id: 'green-tote', name: 'Green tote', brand: 'Jhola & Co', category: 'Bags', departments: women, alt: 'Green tote bag with two handles', price: 1299, mrp: 2099, sizes: ONE_SIZE },
  { id: 'wine-bag', name: 'Cherry slouch bag', brand: 'Jhola & Co', category: 'Bags', departments: women, alt: 'Cherry red leather-look handbag with a zip pocket', price: 1399, mrp: 2299, sizes: ONE_SIZE },
  { id: 'orange-dot-frock', name: 'Caramel dot frock', brand: 'Chhota Packet', category: 'Dresses', departments: girls, alt: 'White frock with big and small caramel and peach dots', price: 899, mrp: 1499, sizes: KIDS_CLOTHES },
  { id: 'red-check-kids', name: 'Red check shirt', brand: 'Chhota Packet', category: 'Shirts', departments: boys, alt: 'Red and black checked shirt with long sleeves', price: 649, mrp: 1099, sizes: KIDS_CLOTHES },
  { id: 'mint-tartan-dress', name: 'Mint tartan frock', brand: 'Chhota Packet', category: 'Dresses', departments: girls, alt: 'Mint and black tartan frock with a wide black bow', price: 1099, mrp: 1799, sizes: KIDS_CLOTHES },
  { id: 'purple-leaf-shirt', name: 'Purple leaf shirt', brand: 'Chhota Packet', category: 'Shirts', departments: boys, alt: 'Short-sleeved purple shirt printed with leaves and flowers', price: 599, mrp: 999, sizes: KIDS_CLOTHES },
  { id: 'green-dot-frock', name: 'Green dot frock', brand: 'Chhota Packet', category: 'Dresses', departments: girls, alt: 'White frock with big and small green dots', price: 899, mrp: 1499, sizes: KIDS_CLOTHES },
  { id: 'blue-check-junior', name: 'Ocean check shirt', brand: 'Chhota Packet', category: 'Shirts', departments: boys, alt: 'Blue, white and brown checked shirt', price: 649, mrp: 1099, sizes: KIDS_CLOTHES },
  { id: 'sunny-tartan-dress', name: 'Sunny tartan frock', brand: 'Chhota Packet', category: 'Dresses', departments: girls, alt: 'Yellow and black tartan frock with a wide black bow', price: 1099, mrp: 1799, sizes: KIDS_CLOTHES },
]

export const categories: Category[] = ['Dresses', 'Shirts', 'Shoes', 'Bags', 'Jewellery', 'Watches', 'Sunglasses']

const byId = new Map(products.map((product) => [product.id, product]))
export const findProduct = (id: string) => byId.get(id)

export const photo = (id: string, angle: 1 | 2 = 1) => `/products/${id}${angle === 2 ? '-2' : ''}.webp`

/** The shopper's own sizes, one for each size range they have used. */
export type MySizes = Record<string, string>

/** Products that share a size range, such as all women's shoes, share one remembered size. */
export const sizeRange = (product: Product) => product.sizes.join()

/** The size the shopper picked before, or the middle one until they pick. */
export function sizeFor(product: Product, mySizes: MySizes) {
  const mine = mySizes[sizeRange(product)]
  return mine && product.sizes.includes(mine) ? mine : product.sizes[Math.floor(product.sizes.length / 2)]!
}
