import type { Department, Look, Plan, PlanId } from '../types'

export const plans: [Plan, ...Plan[]] = [
  { id: 'date-night', label: 'a date night' },
  { id: 'house-party', label: 'a house party' },
  { id: 'brunch', label: 'brunch' },
  { id: 'office-party', label: 'an office party' },
  { id: 'concert', label: 'a concert' },
  { id: 'birthday', label: 'a birthday party' },
  { id: 'movie', label: 'a movie' },
  { id: 'family-dinner', label: 'a family dinner' },
  { id: 'weekend-trip', label: 'a weekend trip' },
  { id: 'picnic', label: 'a school picnic' },
]

/** Each department has its own family of colours: pinks, blues, violets and greens. The plan picks the shade. */
const colours: Record<Department, Partial<Record<PlanId, string>>> = {
  Women: {
    'date-night': '#ff7f93',
    'house-party': '#ff9a8b',
    brunch: '#ffb08f',
    'office-party': '#ff9fbd',
    concert: '#f98fc0',
    movie: '#ff8f7a',
    'family-dinner': '#f7a1b5',
    'weekend-trip': '#ffa5a0',
  },
  Men: {
    'date-night': '#86c5ff',
    'house-party': '#6fd3e0',
    brunch: '#8fdcd2',
    'office-party': '#9cc0ff',
    concert: '#a3b4ff',
    movie: '#74c7ef',
    'family-dinner': '#93b8f5',
    'weekend-trip': '#69d6c6',
  },
  Girls: {
    birthday: '#d3a4ff',
    movie: '#e6a0f2',
    'family-dinner': '#c4a9ff',
    'weekend-trip': '#f0a8e4',
    picnic: '#dcb3ff',
  },
  Boys: {
    birthday: '#b7e45c',
    movie: '#9fdc7c',
    'family-dinner': '#8fd98f',
    'weekend-trip': '#a9e08a',
    picnic: '#c6e36a',
  },
}

export const colourFor = (department: Department, plan: PlanId) => colours[department][plan] ?? '#ff7f93'

/** Outfits put together by hand: main piece first, then shoes, then two extras. */
export const looks: Look[] = [
  { id: 'date-w1', plan: 'date-night', department: 'Women', productIds: ['black-gown', 'gold-heels', 'green-drops', 'black-bag'] },
  { id: 'date-w2', plan: 'date-night', department: 'Women', productIds: ['floral-gown', 'black-pumps', 'gold-watch', 'navy-bag'] },
  { id: 'date-w3', plan: 'date-night', department: 'Women', productIds: ['emerald-gown', 'silver-heels', 'green-drops', 'black-bag'] },
  { id: 'date-w4', plan: 'date-night', department: 'Women', productIds: ['wine-bow-dress', 'black-pumps', 'gold-watch', 'wine-bag'] },
  { id: 'date-m1', plan: 'date-night', department: 'Men', productIds: ['blue-check-shirt', 'white-sneakers', 'brown-watch', 'dark-sunglasses'] },
  { id: 'date-m2', plan: 'date-night', department: 'Men', productIds: ['teal-check-shirt', 'white-sneakers', 'steel-watch', 'aviators'] },
  { id: 'date-m3', plan: 'date-night', department: 'Men', productIds: ['maroon-check-shirt', 'white-sneakers', 'brown-watch', 'dark-sunglasses'] },
  { id: 'date-m4', plan: 'date-night', department: 'Men', productIds: ['purple-buffalo-shirt', 'white-green-sneakers', 'steel-watch', 'aviators'] },

  { id: 'party-w1', plan: 'house-party', department: 'Women', productIds: ['bow-dress', 'coral-heels', 'check-hoops', 'black-bag'] },
  { id: 'party-w2', plan: 'house-party', department: 'Women', productIds: ['red-gown', 'gold-heels', 'gold-watch', 'black-bag'] },
  { id: 'party-w3', plan: 'house-party', department: 'Women', productIds: ['mustard-bow-dress', 'black-sandals', 'check-hoops', 'tan-bag'] },
  { id: 'party-w4', plan: 'house-party', department: 'Women', productIds: ['cobalt-gown', 'silver-heels', 'gold-watch', 'navy-bag'] },
  { id: 'party-m1', plan: 'house-party', department: 'Men', productIds: ['floral-shirt', 'white-sneakers', 'brown-watch', 'aviators'] },
  { id: 'party-m2', plan: 'house-party', department: 'Men', productIds: ['red-check-shirt', 'colour-runners', 'steel-watch', 'dark-sunglasses'] },
  { id: 'party-m3', plan: 'house-party', department: 'Men', productIds: ['wine-floral-shirt', 'sunset-runners', 'steel-watch', 'dark-sunglasses'] },
  { id: 'party-m4', plan: 'house-party', department: 'Men', productIds: ['purple-buffalo-shirt', 'white-sneakers', 'brown-watch', 'green-aviators'] },

  { id: 'brunch-w1', plan: 'brunch', department: 'Women', productIds: ['button-dress', 'coral-heels', 'aviators', 'tan-bag'] },
  { id: 'brunch-w2', plan: 'brunch', department: 'Women', productIds: ['polka-dress', 'black-sandals', 'green-aviators', 'white-backpack'] },
  { id: 'brunch-w3', plan: 'brunch', department: 'Women', productIds: ['lemon-polka-dress', 'coral-heels', 'leaf-earrings', 'tan-bag'] },
  { id: 'brunch-w4', plan: 'brunch', department: 'Women', productIds: ['sage-button-dress', 'black-sandals', 'green-aviators', 'green-tote'] },
  { id: 'brunch-m1', plan: 'brunch', department: 'Men', productIds: ['teal-check-shirt', 'colour-runners', 'brown-watch', 'green-aviators'] },
  { id: 'brunch-m2', plan: 'brunch', department: 'Men', productIds: ['floral-shirt', 'colour-runners', 'steel-watch', 'dark-sunglasses'] },
  { id: 'brunch-m3', plan: 'brunch', department: 'Men', productIds: ['green-check-shirt', 'white-green-sneakers', 'brown-watch', 'aviators'] },
  { id: 'brunch-m4', plan: 'brunch', department: 'Men', productIds: ['teal-floral-shirt', 'white-green-sneakers', 'steel-watch', 'green-aviators'] },

  { id: 'office-w1', plan: 'office-party', department: 'Women', productIds: ['colourblock-dress', 'black-pumps', 'steel-watch', 'black-bag'] },
  { id: 'office-w2', plan: 'office-party', department: 'Women', productIds: ['floral-gown', 'gold-heels', 'gold-watch', 'black-bag'] },
  { id: 'office-w3', plan: 'office-party', department: 'Women', productIds: ['navy-colourblock-dress', 'black-pumps', 'steel-watch', 'navy-bag'] },
  { id: 'office-w4', plan: 'office-party', department: 'Women', productIds: ['plum-gown', 'silver-heels', 'green-drops', 'black-bag'] },
  { id: 'office-m1', plan: 'office-party', department: 'Men', productIds: ['blue-check-shirt', 'white-sneakers', 'steel-watch', 'dark-sunglasses'] },
  { id: 'office-m2', plan: 'office-party', department: 'Men', productIds: ['red-check-shirt', 'white-sneakers', 'brown-watch', 'aviators'] },
  { id: 'office-m3', plan: 'office-party', department: 'Men', productIds: ['maroon-check-shirt', 'white-sneakers', 'steel-watch', 'aviators'] },
  { id: 'office-m4', plan: 'office-party', department: 'Men', productIds: ['plum-check-shirt', 'white-green-sneakers', 'brown-watch', 'dark-sunglasses'] },

  { id: 'concert-w1', plan: 'concert', department: 'Women', productIds: ['palm-dress', 'black-sandals', 'leaf-earrings', 'white-backpack'] },
  { id: 'concert-w2', plan: 'concert', department: 'Women', productIds: ['polka-dress', 'black-sandals', 'dark-sunglasses', 'white-backpack'] },
  { id: 'concert-w3', plan: 'concert', department: 'Women', productIds: ['blush-palm-dress', 'black-sandals', 'check-hoops', 'white-backpack'] },
  { id: 'concert-w4', plan: 'concert', department: 'Women', productIds: ['lilac-bow-dress', 'cobalt-heels', 'dark-sunglasses', 'white-backpack'] },
  { id: 'concert-m1', plan: 'concert', department: 'Men', productIds: ['red-check-shirt', 'colour-runners', 'steel-watch', 'green-aviators'] },
  { id: 'concert-m2', plan: 'concert', department: 'Men', productIds: ['floral-shirt', 'white-sneakers', 'steel-watch', 'dark-sunglasses'] },
  { id: 'concert-m3', plan: 'concert', department: 'Men', productIds: ['green-buffalo-shirt', 'sunset-runners', 'steel-watch', 'dark-sunglasses'] },
  { id: 'concert-m4', plan: 'concert', department: 'Men', productIds: ['wine-floral-shirt', 'white-sneakers', 'steel-watch', 'green-aviators'] },

  { id: 'movie-w1', plan: 'movie', department: 'Women', productIds: ['button-dress', 'black-sandals', 'leaf-earrings', 'white-backpack'] },
  { id: 'movie-w2', plan: 'movie', department: 'Women', productIds: ['bow-dress', 'black-pumps', 'green-drops', 'navy-bag'] },
  { id: 'movie-w3', plan: 'movie', department: 'Women', productIds: ['rust-button-dress', 'black-sandals', 'gold-watch', 'tan-bag'] },
  { id: 'movie-w4', plan: 'movie', department: 'Women', productIds: ['rose-polka-dress', 'coral-heels', 'check-hoops', 'red-tote'] },
  { id: 'movie-m1', plan: 'movie', department: 'Men', productIds: ['teal-check-shirt', 'white-sneakers', 'brown-watch', 'dark-sunglasses'] },
  { id: 'movie-m2', plan: 'movie', department: 'Men', productIds: ['floral-shirt', 'colour-runners', 'brown-watch', 'green-aviators'] },
  { id: 'movie-m3', plan: 'movie', department: 'Men', productIds: ['plum-check-shirt', 'white-sneakers', 'steel-watch', 'aviators'] },
  { id: 'movie-m4', plan: 'movie', department: 'Men', productIds: ['green-buffalo-shirt', 'white-green-sneakers', 'brown-watch', 'dark-sunglasses'] },
  { id: 'movie-g1', plan: 'movie', department: 'Girls', productIds: ['rose-tartan-dress', 'pink-sneakers', 'pink-hoops', 'pink-backpack'] },
  { id: 'movie-g2', plan: 'movie', department: 'Girls', productIds: ['dot-frock', 'pink-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'movie-g3', plan: 'movie', department: 'Girls', productIds: ['sunny-tartan-dress', 'candy-runners', 'blue-aviators', 'pink-backpack'] },
  { id: 'movie-b1', plan: 'movie', department: 'Boys', productIds: ['autumn-check-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'movie-b2', plan: 'movie', department: 'Boys', productIds: ['blue-buffalo-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'movie-b3', plan: 'movie', department: 'Boys', productIds: ['red-check-kids', 'orange-runners', 'blue-aviators', 'blue-backpack'] },

  { id: 'dinner-w1', plan: 'family-dinner', department: 'Women', productIds: ['floral-gown', 'gold-heels', 'green-drops', 'tan-bag'] },
  { id: 'dinner-w2', plan: 'family-dinner', department: 'Women', productIds: ['colourblock-dress', 'black-pumps', 'gold-watch', 'navy-bag'] },
  { id: 'dinner-w3', plan: 'family-dinner', department: 'Women', productIds: ['emerald-gown', 'gold-heels', 'gold-watch', 'green-tote'] },
  { id: 'dinner-w4', plan: 'family-dinner', department: 'Women', productIds: ['navy-colourblock-dress', 'silver-heels', 'green-drops', 'black-bag'] },
  { id: 'dinner-m1', plan: 'family-dinner', department: 'Men', productIds: ['blue-check-shirt', 'white-sneakers', 'brown-watch', 'aviators'] },
  { id: 'dinner-m2', plan: 'family-dinner', department: 'Men', productIds: ['teal-check-shirt', 'white-sneakers', 'steel-watch', 'dark-sunglasses'] },
  { id: 'dinner-m3', plan: 'family-dinner', department: 'Men', productIds: ['green-check-shirt', 'white-sneakers', 'steel-watch', 'aviators'] },
  { id: 'dinner-m4', plan: 'family-dinner', department: 'Men', productIds: ['maroon-check-shirt', 'white-green-sneakers', 'brown-watch', 'dark-sunglasses'] },
  { id: 'dinner-g1', plan: 'family-dinner', department: 'Girls', productIds: ['tartan-dress', 'pink-sneakers', 'pink-hoops', 'pink-backpack'] },
  { id: 'dinner-g2', plan: 'family-dinner', department: 'Girls', productIds: ['rose-tartan-dress', 'candy-runners', 'pink-hoops', 'pink-backpack'] },
  { id: 'dinner-g3', plan: 'family-dinner', department: 'Girls', productIds: ['mint-tartan-dress', 'pink-sneakers', 'pink-hoops', 'blue-backpack'] },
  { id: 'dinner-b1', plan: 'family-dinner', department: 'Boys', productIds: ['autumn-check-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'dinner-b2', plan: 'family-dinner', department: 'Boys', productIds: ['blue-buffalo-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'dinner-b3', plan: 'family-dinner', department: 'Boys', productIds: ['blue-check-junior', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },

  { id: 'trip-w1', plan: 'weekend-trip', department: 'Women', productIds: ['palm-dress', 'black-sandals', 'green-aviators', 'tan-bag'] },
  { id: 'trip-w2', plan: 'weekend-trip', department: 'Women', productIds: ['polka-dress', 'coral-heels', 'aviators', 'white-backpack'] },
  { id: 'trip-w3', plan: 'weekend-trip', department: 'Women', productIds: ['sky-palm-dress', 'cobalt-heels', 'aviators', 'white-backpack'] },
  { id: 'trip-w4', plan: 'weekend-trip', department: 'Women', productIds: ['lemon-polka-dress', 'black-sandals', 'dark-sunglasses', 'tan-bag'] },
  { id: 'trip-m1', plan: 'weekend-trip', department: 'Men', productIds: ['floral-shirt', 'colour-runners', 'steel-watch', 'aviators'] },
  { id: 'trip-m2', plan: 'weekend-trip', department: 'Men', productIds: ['red-check-shirt', 'white-sneakers', 'brown-watch', 'green-aviators'] },
  { id: 'trip-m3', plan: 'weekend-trip', department: 'Men', productIds: ['teal-floral-shirt', 'sunset-runners', 'brown-watch', 'aviators'] },
  { id: 'trip-m4', plan: 'weekend-trip', department: 'Men', productIds: ['green-buffalo-shirt', 'colour-runners', 'steel-watch', 'green-aviators'] },
  { id: 'trip-g1', plan: 'weekend-trip', department: 'Girls', productIds: ['dot-frock', 'candy-runners', 'blue-aviators', 'pink-backpack'] },
  { id: 'trip-g2', plan: 'weekend-trip', department: 'Girls', productIds: ['rose-tartan-dress', 'pink-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'trip-g3', plan: 'weekend-trip', department: 'Girls', productIds: ['green-dot-frock', 'candy-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'trip-b1', plan: 'weekend-trip', department: 'Boys', productIds: ['orange-leaf-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'trip-b2', plan: 'weekend-trip', department: 'Boys', productIds: ['green-leaf-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'trip-b3', plan: 'weekend-trip', department: 'Boys', productIds: ['purple-leaf-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },

  { id: 'birthday-g1', plan: 'birthday', department: 'Girls', productIds: ['pink-dot-frock', 'pink-sneakers', 'pink-hoops', 'pink-backpack'] },
  { id: 'birthday-g2', plan: 'birthday', department: 'Girls', productIds: ['tartan-dress', 'candy-runners', 'pink-hoops', 'blue-backpack'] },
  { id: 'birthday-g3', plan: 'birthday', department: 'Girls', productIds: ['orange-dot-frock', 'candy-runners', 'pink-hoops', 'pink-backpack'] },
  { id: 'birthday-g4', plan: 'birthday', department: 'Girls', productIds: ['sunny-tartan-dress', 'pink-sneakers', 'pink-hoops', 'blue-backpack'] },
  { id: 'birthday-b1', plan: 'birthday', department: 'Boys', productIds: ['blue-buffalo-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'birthday-b2', plan: 'birthday', department: 'Boys', productIds: ['orange-leaf-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'birthday-b3', plan: 'birthday', department: 'Boys', productIds: ['red-check-kids', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'birthday-b4', plan: 'birthday', department: 'Boys', productIds: ['purple-leaf-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },

  { id: 'picnic-g1', plan: 'picnic', department: 'Girls', productIds: ['dot-frock', 'candy-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'picnic-g2', plan: 'picnic', department: 'Girls', productIds: ['pink-dot-frock', 'candy-runners', 'blue-aviators', 'pink-backpack'] },
  { id: 'picnic-g3', plan: 'picnic', department: 'Girls', productIds: ['green-dot-frock', 'pink-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'picnic-g4', plan: 'picnic', department: 'Girls', productIds: ['orange-dot-frock', 'pink-sneakers', 'blue-aviators', 'pink-backpack'] },
  { id: 'picnic-b1', plan: 'picnic', department: 'Boys', productIds: ['green-leaf-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'picnic-b2', plan: 'picnic', department: 'Boys', productIds: ['autumn-check-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'picnic-b3', plan: 'picnic', department: 'Boys', productIds: ['blue-check-junior', 'orange-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'picnic-b4', plan: 'picnic', department: 'Boys', productIds: ['purple-leaf-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
]

export const findPlan = (id: PlanId) => plans.find((plan) => plan.id === id) ?? plans[0]

export const looksFor = (plan: PlanId, department: Department) =>
  looks.filter((look) => look.plan === plan && look.department === department)

/** Nobody takes a six-year-old to an office party, so each department gets its own plans. */
export const plansFor = (department: Department) => plans.filter((plan) => looksFor(plan.id, department).length > 0)
