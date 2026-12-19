import type { Department, Look, Plan, PlanId } from '../types'

export const plans: [Plan, ...Plan[]] = [
  { id: 'date-night', label: 'a date night', colour: '#ff7f93' },
  { id: 'house-party', label: 'a house party', colour: '#b7e45c' },
  { id: 'brunch', label: 'brunch', colour: '#ffb15c' },
  { id: 'office-party', label: 'an office party', colour: '#8cc6ff' },
  { id: 'concert', label: 'a concert', colour: '#c8a8ff' },
]

/** Outfits put together by hand: main piece first, then shoes, then two extras. */
export const looks: Look[] = [
  { id: 'date-w1', plan: 'date-night', department: 'Women', productIds: ['black-gown', 'gold-heels', 'green-drops', 'black-bag'] },
  { id: 'date-w2', plan: 'date-night', department: 'Women', productIds: ['floral-gown', 'black-pumps', 'gold-watch', 'navy-bag'] },
  { id: 'date-m1', plan: 'date-night', department: 'Men', productIds: ['blue-check-shirt', 'white-sneakers', 'brown-watch', 'dark-sunglasses'] },
  { id: 'date-m2', plan: 'date-night', department: 'Men', productIds: ['teal-check-shirt', 'white-sneakers', 'steel-watch', 'aviators'] },

  { id: 'party-w1', plan: 'house-party', department: 'Women', productIds: ['tartan-dress', 'coral-heels', 'check-hoops', 'black-bag'] },
  { id: 'party-w2', plan: 'house-party', department: 'Women', productIds: ['red-gown', 'gold-heels', 'gold-watch', 'black-bag'] },
  { id: 'party-m1', plan: 'house-party', department: 'Men', productIds: ['floral-shirt', 'white-sneakers', 'brown-watch', 'aviators'] },
  { id: 'party-m2', plan: 'house-party', department: 'Men', productIds: ['red-check-shirt', 'colour-runners', 'steel-watch', 'dark-sunglasses'] },

  { id: 'brunch-w1', plan: 'brunch', department: 'Women', productIds: ['bow-dress', 'coral-heels', 'aviators', 'tan-bag'] },
  { id: 'brunch-w2', plan: 'brunch', department: 'Women', productIds: ['polka-dress', 'black-sandals', 'green-aviators', 'white-backpack'] },
  { id: 'brunch-m1', plan: 'brunch', department: 'Men', productIds: ['teal-check-shirt', 'colour-runners', 'brown-watch', 'green-aviators'] },
  { id: 'brunch-m2', plan: 'brunch', department: 'Men', productIds: ['floral-shirt', 'colour-runners', 'steel-watch', 'dark-sunglasses'] },

  { id: 'office-w1', plan: 'office-party', department: 'Women', productIds: ['colourblock-dress', 'black-pumps', 'steel-watch', 'black-bag'] },
  { id: 'office-w2', plan: 'office-party', department: 'Women', productIds: ['button-dress', 'gold-heels', 'gold-watch', 'tan-bag'] },
  { id: 'office-m1', plan: 'office-party', department: 'Men', productIds: ['blue-check-shirt', 'white-sneakers', 'steel-watch', 'dark-sunglasses'] },
  { id: 'office-m2', plan: 'office-party', department: 'Men', productIds: ['red-check-shirt', 'white-sneakers', 'brown-watch', 'aviators'] },

  { id: 'concert-w1', plan: 'concert', department: 'Women', productIds: ['palm-dress', 'black-sandals', 'leaf-earrings', 'white-backpack'] },
  { id: 'concert-w2', plan: 'concert', department: 'Women', productIds: ['tartan-dress', 'black-sandals', 'dark-sunglasses', 'white-backpack'] },
  { id: 'concert-m1', plan: 'concert', department: 'Men', productIds: ['red-check-shirt', 'colour-runners', 'steel-watch', 'green-aviators'] },
  { id: 'concert-m2', plan: 'concert', department: 'Men', productIds: ['floral-shirt', 'white-sneakers', 'steel-watch', 'dark-sunglasses'] },
]

export const findPlan = (id: PlanId) => plans.find((plan) => plan.id === id) ?? plans[0]

export const looksFor = (plan: PlanId, department: Department) =>
  looks.filter((look) => look.plan === plan && look.department === department)
