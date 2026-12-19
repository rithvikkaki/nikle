# nikle?

**"Nikle?" is what you text when it's time to leave. This shop finds you a full outfit that arrives before you do.**

Built for the Quickeee engineering assignment by Rithvik Kaki.

**Live: https://nikle.vercel.app**

You tell it where you are going and when you leave. It puts a complete outfit together and shows, on a timeline, whether a 60-minute delivery gets to your door with time left to dress.

| Shop | Bag | Coupons | Checkout | Success |
| --- | --- | --- | --- | --- |
| ![Shop on a phone](docs/mobile-1-shop.webp) | ![Bag on a phone](docs/mobile-2-bag.webp) | ![Coupons on a phone](docs/mobile-3-coupons.webp) | ![Checkout on a phone](docs/mobile-4-checkout.webp) | ![Success on a phone](docs/mobile-5-success.webp) |

<details>
<summary>Desktop screenshots, the product list and the kids' section</summary>

![Shop](docs/desktop-1-shop.webp)
![Product list](docs/desktop-1-shop-list.webp)
![Men](docs/desktop-1-shop-men.webp)
![Girls](docs/desktop-1-shop-kids.webp)
![Boys](docs/desktop-1-shop-boys.webp)
![Bag](docs/desktop-2-bag.webp)
![Coupons](docs/desktop-3-coupons.webp)
![Checkout](docs/desktop-4-checkout.webp)
![Success](docs/desktop-5-success.webp)

</details>

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev
npm test
```

## Things to try

- Leave sooner than the delivery can arrive. The shop says so before you pay, and offers a time that works.
- Pick your size once. Every piece in the same size range follows, and it is remembered.
- Switch to Kids. The plans change too, because nobody takes a six-year-old to an office party.
- Apply `FULLFIT15`, then remove pieces until the bag no longer qualifies. The coupon goes on hold and comes back when it can.
- Try the code `DIWALI25` (expired) or `NOPE` (doesn't exist).
- Pay with the UPI ID `fail@upi` to see a failed payment. The bag is kept and you can retry.

## How I thought about it

**Where the idea came from.** I started with Quickeee itself. In the [launch announcement](https://aninews.in/news/business/quickeee-brings-apparel-footwear-and-accessories-to-your-doorstep-in-just-60-minutes20260902165949/), the company names three problems: people scroll for 45 minutes without picturing a full outfit, sizes differ between brands, and it hurts when the thing you ordered doesn't work out. Someone who needs clothes in 60 minutes is usually going somewhere. So this shop starts from the plan, not from a category.

**What I chose**

- **Full outfits first, product list below.** The list still has search, categories, sorting and a wishlist for people who know what they want.
- **A loud shop and a quiet checkout.** Men, Women, Girls and Boys each have their own colour family, the plan picks the shade, and it carries into the bag. Checkout drops the colour because paying should feel calm.
- **One source for prices.** The bag stores only product ids, sizes and quantities. Every total on every screen comes from `getTotals()` in `src/lib/pricing.ts`, so two screens can't disagree.
- **Coupons wait instead of vanishing.** If the bag drops below the minimum, the coupon shows as on hold with the reason.

**What I assumed**

- Delivery takes 60 minutes and nobody dresses in under 15.
- "Free above ₹999" means ₹1,000 and up. "COD under ₹5,000" means up to ₹4,999. Both use the price after product discounts; free delivery is checked before the coupon and COD after it.
- Prices already include tax.

**What I left out.** There is no login, product page or order tracking. The brief said a polished core beats an unfinished everything.

**What I would improve with more time**

- Real photos. Many products are one sample photo in several colours, and the boys' shirts come from adult shirts. A real shop needs its own.
- A shorter page on phones. The outfit comes first, so the product list starts about two screens down. There is a link to jump to it, but I would test showing both sooner.
- More than one opinion. I chose the outfits by hand. I would let shoppers swap a single piece and learn from what they keep.

## Stack, and why

| | |
| --- | --- |
| React 19 + TypeScript | Types catch mistakes in money and bag code before a browser does |
| Vite | There is no backend, so a fast static build is enough |
| `useReducer` + Context | The bag has about ten possible changes. They fit in one file, so a state library would add more than it saves |
| React Router | Five screens with real links that survive a refresh |
| Plain CSS | One small file per area, with the plan colour as a CSS variable |
| Vitest | Tests for prices, coupons, timing, payments and the bag |

```
src/
  data/        products, outfits, plans and coupons
  lib/         rules with no React in them: prices, timing, coupons, validation (tested)
  state/       the bag, the trip, toasts and addresses
  components/  shared pieces of screens
  screens/     one file per screen
  styles/      base, shop, bag, checkout
```

Card numbers and CVVs are checked in the browser and never saved. Only the last four digits reach the receipt.

## What I would bring to Quickeee

I looked at the app's public pages, the website and the reviews. These are ideas from outside, so you may already have some of them in progress.

| What I noticed | What I would do | In this demo? |
| --- | --- | --- |
| "What's the plan" groups products by occasion, but the shopper still builds the outfit | Show the complete outfit with one button to add it. It answers the "full outfit" problem and should raise the value of each order | Yes |
| The site promises delivery in 60 minutes but doesn't say if that is soon enough for you | Ask when they leave, then show the arrival time before they pay | Yes |
| Every product asks for a size again | Remember it. Next step: with Try & Buy, let people ask for two sizes and pay only for the one they keep | Remembered size, yes. Two sizes, no |
| A public Play Store review describes a Diwali order stuck on "Ready for pickup" for over an hour, with no way to reach anyone | When an order runs late, tell the shopper first: the new time, and a choice to wait or cancel | No |
| The launch coverage mentions men and women only, and plans to grow the catalogue | Kids' outfits by occasion. Children outgrow clothes quickly, and birthday invites come late | A sample, yes |

**One feature I would add to a shopping app:** "I'm leaving at…", as a filter. **One I would delete forever:** the location pop-up that appears before you have seen a single product. Ask when the answer helps the shopper.

I have no data to prove these would work. I would test the outfit button first, by comparing order value and returns with and without it.

## Credits

- I built this with **Claude Code**, an AI coding tool, for research, code and testing.
- Product photos are sample images from [DummyJSON](https://dummyjson.com). I recoloured many of them to fill out the shop, including most of the kids' range.
- Brands, prices, coupons and the saved address are made up. No payment is real.
- The typeface is [Anek Latin](https://fonts.google.com/specimen/Anek+Latin) by Ek Type.
- This is an assignment and not an official Quickeee product.
