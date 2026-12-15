export const photos = {
  'living-room': 'Living room with a teal sofa and an open view into the kitchen',
  'living-room-window': 'Window console and wood coffee table',
  'living-room-tv': 'TV wall between the kitchen and hall',
  kitchen: 'Kitchen looking out toward the back door',
  'kitchen-counter': 'White cabinets and a black tile backsplash above the sink',
  dining: 'Wood dining table with four chairs by the window',
  'bedroom-one-quilt': 'First bedroom with a gold and gray quilt',
  'bedroom-one': 'First bedroom with two windows and a desk',
  workspace: 'White desk with an adjustable lamp and a rolling chair',
  'bedroom-two': 'Second bedroom with a cream coverlet and horse print',
  'bedroom-two-bed': 'Black bedside tables and white reading lamps',
  'bedroom-two-window': 'Second bedroom with a ceiling fan and window blinds',
  bathroom: 'Bathroom with a glass shower and patterned floor',
  'bathroom-vanity': 'Round lighted mirror above the sink',
  'bathroom-shower': 'Glass shower with gray and white tile',
  laundry: 'Stacked washer and dryer behind a louvered door',
  patio: 'Rear patio with a slatted wood screen',
  'patio-bench': 'Bench and patterned outdoor rug by the back door',
  'front-door': 'Wood front door and welcome mat',
}
export type Photo = keyof typeof photos
export const gallery = Object.keys(photos) as Photo[]
export const photoURL = (photo: Photo) => '/photos/' + photo + '.webp'

type Place = {
  name: string
  note: string
  photos: Photo[]
  // X and Z in model space. Yaw and elevation in degrees, then view width.
  view: [number, number, number, number, number]
  // Eye position in the model, heading clockwise from -Z, downward pitch,
  // vertical field of view and the reference image's width / height.
  lens?: [x: number, y: number, z: number, heading: number, pitch: number, fov: number, aspect: number]
  pin: [number, number]
  plan: [number, number, number, number]
  outside?: boolean
}

export const places: Place[] = [
  {
    name: 'Front entrance',
    note: 'Look for the wood door and welcome mat under the covered porch.',
    photos: ['front-door'],
    view: [-1.6, 4.45, 9, 22, 11.6],
    lens: [-3.75, 1.22, 6.74, 3, 5, 87, 798 / 1800],
    pin: [-3.65, 5.55],
    plan: [-4.6, 4.8, 4, 1.6],
    outside: true,
  },
  {
    name: 'Living room',
    note: 'The teal sofa faces the TV. The wide opening beside it leads straight to the dining table.',
    photos: ['living-room', 'living-room-window', 'living-room-tv'],
    view: [-1.8, 3.08, -154, 36, 6.92],
    lens: [-4.1, 1.26, 4.26, 41, 3, 67, 1800 / 1013],
    pin: [-0.95, 3.3],
    plan: [-4.6, 0.65, 5.65, 4.15],
  },
  {
    name: 'Kitchen',
    note: 'The dining table seats four. Look for the coffee maker beside the fridge, near the door to the patio.',
    photos: ['kitchen', 'kitchen-counter', 'dining'],
    view: [-2.62, -2, -46, 37, 7.1],
    lens: [-2.79, 1.32, 1.02, -3, 2, 62, 1800 / 1013],
    pin: [-3.05, -2.1],
    plan: [-4.6, -4.8, 3.95, 5.45],
  },
  {
    name: 'Bedroom 1',
    note: 'Two windows bring light into the room with the gold quilt. The desk sits beside the bed.',
    photos: ['bedroom-one-quilt', 'bedroom-one'],
    view: [3, -2.55, -22, 46, 5.9],
    lens: [4.48, 1.17, -1.52, -24, -2, 81, 4 / 3],
    pin: [3.62, -2.5],
    plan: [1.05, -4.8, 3.8, 4.8],
  },
  {
    name: 'Workspace',
    note: 'The white desk is in the first bedroom. It has a rolling chair and an adjustable task lamp.',
    photos: ['workspace', 'bedroom-one'],
    view: [1.84, -4, 18, 38, 3.7],
    lens: [2.08, 1.23, -2.12, -1, 7, 87, 4 / 3],
    pin: [1.8, -4.18],
    plan: [1.05, -4.8, 1.65, 1.8],
  },
  {
    name: 'Bedroom 2',
    note: 'A reading lamp sits on each side of the cream bed. The closet is across from the window.',
    photos: ['bedroom-two', 'bedroom-two-bed', 'bedroom-two-window'],
    view: [2.92, 2.53, 114, 45, 5.9],
    lens: [4.41, 1.4, 3.13, -89, 17, 76, 4 / 3],
    pin: [3, 2.75],
    plan: [1.05, 0, 3.8, 4.8],
  },
  {
    name: 'Bathroom',
    note: 'The round mirror lights up above the vanity. A glass screen separates the shower at the far end.',
    photos: ['bathroom', 'bathroom-vanity', 'bathroom-shower'],
    view: [0.18, -3.3, 41, 38, 4.4],
    lens: [.77, 1.51, -1.49, -23, 9, 95, 1013 / 1800],
    pin: [0.15, -3.45],
    plan: [-0.65, -4.8, 1.7, 2.95],
  },
  {
    name: 'Laundry',
    note: 'Slide the louvered door aside to find the stacked washer and dryer.',
    photos: ['laundry'],
    view: [-0.08, -0.77, 96, 21, 3.65],
    lens: [1.21, 1.21, -.115, -72, 0, 99, 1013 / 1800],
    pin: [-0.1, -0.65],
    plan: [-0.65, -1.85, 1.7, 2.5],
  },
  {
    name: 'Backyard',
    note: 'The glass kitchen door opens onto a patio with a bench along the wooden privacy screen.',
    photos: ['patio', 'patio-bench'],
    view: [-2.4, -5.86, 152, 31, 6.8],
    lens: [-2.14, 1.02, -7.77, -157, 1, 72, 1800 / 1013],
    pin: [-2.4, -6.2],
    plan: [-4.6, -7.4, 4, 2.6],
  },
  {
    name: 'Parking',
    note: 'Parking is free on the paved drive. From there, follow the porch to the wood door.',
    photos: ['front-door'],
    view: [-2.1, 6.05, -32, 36, 12],
    pin: [-4.6, 7.45],
    plan: [-4.6, 6.4, 7, 1.9],
    outside: true,
  },
]
