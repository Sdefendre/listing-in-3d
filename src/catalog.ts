import type { Icon } from './ui'

type Summary = {
  slug: string
  title: string
  location: string
  facts: string[]
  description: string
  about: string
  highlights: [Icon, string, string, string?][]
  shots: [string, string, string]
  coverAlt: string
}

export const stays: Summary[] = [
  {
    slug: 'orlando',
    title: 'The Orlando House',
    location: 'Orlando, Florida',
    facts: ['4 guests', '2 bedrooms', '2 beds', '1 bath'],
    description: 'A quiet workspace and a tucked-away patio in a renovated two-bedroom home.',
    about:
      'This renovated home in Orlando has two bedrooms and a shared bathroom. The living room opens into a kitchen with a table for four. Step through the glass door at the end of the kitchen to reach the backyard patio.',
    highlights: [
      ['home', 'Entire home', 'Private entrance'],
      ['desk', 'Dedicated workspace', 'Desk and wifi', 'Workspace'],
      ['car', 'Free parking', 'On the property'],
      ['paw', 'Pet friendly', 'Backyard access'],
    ],
    shots: ['living-room', 'kitchen', 'bedroom-one-quilt'],
    coverAlt: 'Teal sofa facing the open kitchen and wood dining table',
  },
  {
    slug: 'lakeside-villa',
    title: 'Lakeside Villa',
    location: 'Central Florida',
    facts: ['8 guests', '5 bedrooms', '7 beds', '4 baths'],
    description: 'A sunset view across the lake, two themed twin rooms and a poolside lanai.',
    about:
      'Glass doors open from the lounge onto a screened deck. The private pool faces southwest across the lake. Two bedrooms are downstairs. Upstairs, a queen room with Paris prints shares the floor with Mickey and Minnie and Harry Potter twin rooms. The games room has a pool table, air hockey, arcade basketball and a Simpsons cabinet.',
    highlights: [
      ['waves', 'Private pool', 'Lake view'],
      ['games', 'Games room', 'Pool and arcade'],
      ['bed', 'Themed rooms', 'Two sets of twins'],
      ['palm', 'Lanai', 'Outdoor dining'],
    ],
    shots: ['sunset', 'lounge', 'twins'],
    coverAlt: 'Orange sky reflected in the pool as the sun sets across the lake',
  },
  {
    slug: 'blue-pool-house',
    title: 'Blue Pool House',
    location: 'Central Florida',
    facts: ['9 guests', '4 bedrooms', '5 beds', '2.5 baths'],
    description: 'An open loft above the fireplace and a sky-blue patio beside a screened pool.',
    about:
      'A white railing overlooks the living room from the loft. The kitchen has stainless steel appliances and a breakfast bar, with a glass table beside the patio door. Outside, a string of lights hangs over the blue lanai. The games room has table tennis, foosball and air hockey.',
    highlights: [
      ['waves', 'Private pool', 'Screened deck'],
      ['games', 'Games room', 'Three tables'],
      ['tv', 'Bedroom TVs', 'In all four rooms'],
      ['palm', 'Fenced yard', 'Private patio'],
    ],
    shots: ['pool', 'living', 'games'],
    coverAlt: 'Blue pool, white pergola and a shaded patio with outdoor sofas',
  },
]
