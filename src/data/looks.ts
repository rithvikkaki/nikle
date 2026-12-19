import type { Department, Look, Plan, PlanId } from '../types'

export const plans: [Plan, ...Plan[]] = [
  { id: 'date-night', label: 'a date night', colour: '#ff7f93' },
  { id: 'house-party', label: 'a house party', colour: '#b7e45c' },
  { id: 'brunch', label: 'brunch', colour: '#ffb15c' },
  { id: 'office-party', label: 'an office party', colour: '#8cc6ff' },
  { id: 'concert', label: 'a concert', colour: '#c8a8ff' },
  { id: 'birthday', label: 'a birthday party', colour: '#86d0ff' },
  { id: 'movie', label: 'a movie', colour: '#f5a884' },
  { id: 'family-dinner', label: 'a family dinner', colour: '#e9a3e0' },
  { id: 'weekend-trip', label: 'a weekend trip', colour: '#6bd3cc' },
  { id: 'picnic', label: 'a school picnic', colour: '#a9dd6a' },
]

/** Outfits put together by hand: main piece first, then shoes, then two extras. */
export const looks: Look[] = [
  { id: 'date-w1', plan: 'date-night', department: 'Women', productIds: ['black-gown', 'gold-heels', 'green-drops', 'black-bag'] },
  { id: 'date-w2', plan: 'date-night', department: 'Women', productIds: ['floral-gown', 'black-pumps', 'gold-watch', 'navy-bag'] },
  { id: 'date-m1', plan: 'date-night', department: 'Men', productIds: ['blue-check-shirt', 'white-sneakers', 'brown-watch', 'dark-sunglasses'] },
  { id: 'date-m2', plan: 'date-night', department: 'Men', productIds: ['teal-check-shirt', 'white-sneakers', 'steel-watch', 'aviators'] },

  { id: 'party-w1', plan: 'house-party', department: 'Women', productIds: ['bow-dress', 'coral-heels', 'check-hoops', 'black-bag'] },
  { id: 'party-w2', plan: 'house-party', department: 'Women', productIds: ['red-gown', 'gold-heels', 'gold-watch', 'black-bag'] },
  { id: 'party-m1', plan: 'house-party', department: 'Men', productIds: ['floral-shirt', 'white-sneakers', 'brown-watch', 'aviators'] },
  { id: 'party-m2', plan: 'house-party', department: 'Men', productIds: ['red-check-shirt', 'colour-runners', 'steel-watch', 'dark-sunglasses'] },

  { id: 'brunch-w1', plan: 'brunch', department: 'Women', productIds: ['button-dress', 'coral-heels', 'aviators', 'tan-bag'] },
  { id: 'brunch-w2', plan: 'brunch', department: 'Women', productIds: ['polka-dress', 'black-sandals', 'green-aviators', 'white-backpack'] },
  { id: 'brunch-m1', plan: 'brunch', department: 'Men', productIds: ['teal-check-shirt', 'colour-runners', 'brown-watch', 'green-aviators'] },
  { id: 'brunch-m2', plan: 'brunch', department: 'Men', productIds: ['floral-shirt', 'colour-runners', 'steel-watch', 'dark-sunglasses'] },

  { id: 'office-w1', plan: 'office-party', department: 'Women', productIds: ['colourblock-dress', 'black-pumps', 'steel-watch', 'black-bag'] },
  { id: 'office-w2', plan: 'office-party', department: 'Women', productIds: ['floral-gown', 'gold-heels', 'gold-watch', 'black-bag'] },
  { id: 'office-m1', plan: 'office-party', department: 'Men', productIds: ['blue-check-shirt', 'white-sneakers', 'steel-watch', 'dark-sunglasses'] },
  { id: 'office-m2', plan: 'office-party', department: 'Men', productIds: ['red-check-shirt', 'white-sneakers', 'brown-watch', 'aviators'] },

  { id: 'concert-w1', plan: 'concert', department: 'Women', productIds: ['palm-dress', 'black-sandals', 'leaf-earrings', 'white-backpack'] },
  { id: 'concert-w2', plan: 'concert', department: 'Women', productIds: ['polka-dress', 'black-sandals', 'dark-sunglasses', 'white-backpack'] },
  { id: 'concert-m1', plan: 'concert', department: 'Men', productIds: ['red-check-shirt', 'colour-runners', 'steel-watch', 'green-aviators'] },
  { id: 'concert-m2', plan: 'concert', department: 'Men', productIds: ['floral-shirt', 'white-sneakers', 'steel-watch', 'dark-sunglasses'] },

  { id: 'movie-w1', plan: 'movie', department: 'Women', productIds: ['button-dress', 'black-sandals', 'leaf-earrings', 'white-backpack'] },
  { id: 'movie-w2', plan: 'movie', department: 'Women', productIds: ['bow-dress', 'black-pumps', 'green-drops', 'navy-bag'] },
  { id: 'movie-m1', plan: 'movie', department: 'Men', productIds: ['teal-check-shirt', 'white-sneakers', 'brown-watch', 'dark-sunglasses'] },
  { id: 'movie-m2', plan: 'movie', department: 'Men', productIds: ['floral-shirt', 'colour-runners', 'brown-watch', 'green-aviators'] },
  { id: 'movie-g1', plan: 'movie', department: 'Girls', productIds: ['rose-tartan-dress', 'pink-sneakers', 'pink-hoops', 'pink-backpack'] },
  { id: 'movie-g2', plan: 'movie', department: 'Girls', productIds: ['dot-frock', 'pink-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'movie-b1', plan: 'movie', department: 'Boys', productIds: ['autumn-check-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'movie-b2', plan: 'movie', department: 'Boys', productIds: ['blue-buffalo-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },

  { id: 'dinner-w1', plan: 'family-dinner', department: 'Women', productIds: ['floral-gown', 'gold-heels', 'green-drops', 'tan-bag'] },
  { id: 'dinner-w2', plan: 'family-dinner', department: 'Women', productIds: ['colourblock-dress', 'black-pumps', 'gold-watch', 'navy-bag'] },
  { id: 'dinner-m1', plan: 'family-dinner', department: 'Men', productIds: ['blue-check-shirt', 'white-sneakers', 'brown-watch', 'aviators'] },
  { id: 'dinner-m2', plan: 'family-dinner', department: 'Men', productIds: ['teal-check-shirt', 'white-sneakers', 'steel-watch', 'dark-sunglasses'] },
  { id: 'dinner-g1', plan: 'family-dinner', department: 'Girls', productIds: ['tartan-dress', 'pink-sneakers', 'pink-hoops', 'pink-backpack'] },
  { id: 'dinner-g2', plan: 'family-dinner', department: 'Girls', productIds: ['rose-tartan-dress', 'candy-runners', 'pink-hoops', 'pink-backpack'] },
  { id: 'dinner-b1', plan: 'family-dinner', department: 'Boys', productIds: ['autumn-check-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'dinner-b2', plan: 'family-dinner', department: 'Boys', productIds: ['blue-buffalo-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },

  { id: 'trip-w1', plan: 'weekend-trip', department: 'Women', productIds: ['palm-dress', 'black-sandals', 'green-aviators', 'tan-bag'] },
  { id: 'trip-w2', plan: 'weekend-trip', department: 'Women', productIds: ['polka-dress', 'coral-heels', 'aviators', 'white-backpack'] },
  { id: 'trip-m1', plan: 'weekend-trip', department: 'Men', productIds: ['floral-shirt', 'colour-runners', 'steel-watch', 'aviators'] },
  { id: 'trip-m2', plan: 'weekend-trip', department: 'Men', productIds: ['red-check-shirt', 'white-sneakers', 'brown-watch', 'green-aviators'] },
  { id: 'trip-g1', plan: 'weekend-trip', department: 'Girls', productIds: ['dot-frock', 'candy-runners', 'blue-aviators', 'pink-backpack'] },
  { id: 'trip-g2', plan: 'weekend-trip', department: 'Girls', productIds: ['rose-tartan-dress', 'pink-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'trip-b1', plan: 'weekend-trip', department: 'Boys', productIds: ['orange-leaf-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'trip-b2', plan: 'weekend-trip', department: 'Boys', productIds: ['green-leaf-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },

  { id: 'birthday-g1', plan: 'birthday', department: 'Girls', productIds: ['pink-dot-frock', 'pink-sneakers', 'pink-hoops', 'pink-backpack'] },
  { id: 'birthday-g2', plan: 'birthday', department: 'Girls', productIds: ['tartan-dress', 'candy-runners', 'pink-hoops', 'blue-backpack'] },
  { id: 'birthday-b1', plan: 'birthday', department: 'Boys', productIds: ['blue-buffalo-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
  { id: 'birthday-b2', plan: 'birthday', department: 'Boys', productIds: ['orange-leaf-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },

  { id: 'picnic-g1', plan: 'picnic', department: 'Girls', productIds: ['dot-frock', 'candy-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'picnic-g2', plan: 'picnic', department: 'Girls', productIds: ['pink-dot-frock', 'candy-runners', 'blue-aviators', 'pink-backpack'] },
  { id: 'picnic-b1', plan: 'picnic', department: 'Boys', productIds: ['green-leaf-shirt', 'orange-runners', 'blue-aviators', 'blue-backpack'] },
  { id: 'picnic-b2', plan: 'picnic', department: 'Boys', productIds: ['autumn-check-shirt', 'blue-sneakers', 'blue-aviators', 'blue-backpack'] },
]

export const findPlan = (id: PlanId) => plans.find((plan) => plan.id === id) ?? plans[0]

export const looksFor = (plan: PlanId, department: Department) =>
  looks.filter((look) => look.plan === plan && look.department === department)

/** Nobody takes a six-year-old to an office party, so each department gets its own plans. */
export const plansFor = (department: Department) => plans.filter((plan) => looksFor(plan.id, department).length > 0)
