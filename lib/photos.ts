// Every project photo on the site, labelled. Files live in /public/photos.
// `alt` is what screen readers hear; `note` is for us (what it shows, why it is or isn't used).
// Originals are in the "Dekker Homes" folder (Dekkerhomes_XXXX.heic/.JPEG); the number at the start of
// each note is that original file. Most first came in via the "Add files via upload" commit on origin/main.

export type Photo = { src: string; width: number; height: number; alt: string; note: string };

const p = (file: string, width: number, height: number, alt: string, note: string): Photo => ({
  src: `/photos/${file}.jpg`,
  width,
  height,
  alt,
  note,
});

export const photos = {
  // People
  carpenterOnSite: p('carpenter-on-site', 1500, 2000, 'Nathan Dekker in a work jacket, gloves and tool belt, smiling on a snowy job site', 'Nathan. Sent by Lucas, December 2026. Used: About.'),
  nathanFooter: p('nathan-footer-sky', 1674, 1005, 'Nathan Dekker on a ladder, smiling as he hammers at the corner of a building', 'Nathan. Sent by Lucas, December 2026. Cropped from a tall photo, brightened a little. Its overcast sky is evened out to the `lake` colour, so it only works on bg-lake. Used: Footer.'),

  // Exteriors and additions
  balconyBefore: p('balcony-before', 2000, 1500, 'Two-storey house with the old dark balcony, before the rebuild', '9258. Same house as balconyAfter. Used: Portfolio before/after.'),
  balconyAfter: p('balcony-after', 2000, 1500, 'The same house with a new timber balcony on heavy timber brackets', '0049. Used: Portfolio before/after.'),
  balconyBrackets: p('balcony-timber-brackets', 2000, 1500, 'Close-up of hand-cut timber brackets under a new balcony', '0103. Same balcony. Used: Services, custom carpentry.'),
  additionExterior: p('addition-exterior', 2000, 1500, 'Finished addition with board-and-batten siding, stone skirting and a clerestory window', '3273. Looks like the same job as additionSiteWork and additionFraming. Used: Services, additions; Portfolio addition sequence.'),
  additionExteriorSide: p('addition-exterior-side', 2000, 1500, 'Side of the same addition, where it meets the original house', '3275. Unused: near-duplicate of additionExterior, heat pump in frame.'),
  additionHouseWrap: p('addition-house-wrap', 2000, 1500, 'Two-storey addition in house wrap with new exterior stairs', '1486. Unused: in progress, scaffolding.'),
  additionSiteWork: p('addition-site-work', 2000, 1500, 'Excavator clearing the ground beside a house for a new addition', '1474. Used: Portfolio addition sequence.'),
  additionFraming: p('addition-framing', 2000, 1500, 'Addition framed and sheathed with a steep roof, in winter snow', '1893. Used: Portfolio addition sequence.'),
  additionFootings: p('addition-footings', 2000, 1500, 'Freshly poured footings for an addition', '0160. Unused: in progress.'),
  newCottageBuild: p('new-cottage-build', 2000, 1500, 'New cottage with a timber-frame porch and stone skirting, near completion', '2699. Unused: site debris in foreground.'),
  coveredEntrance: p('covered-front-entrance', 1500, 2000, 'Covered front entrance with exposed timber framing, a craftsman door and two gliders', '3249. Likely the same build as newCottageBuild. Used: Portfolio.'),
  heritageHousePortico: p('heritage-house-portico', 2000, 1500, 'Heritage house with a mansard roof and a new front portico', '3938. Same house as heritageEntrance. House number beside the door painted out. Used: Portfolio.'),
  brickHouseBayWindow: p('brick-house-bay-window', 2000, 1500, 'Brick house with a bay window and front steps with a white railing, in snow', '8253. Used: Portfolio.'),
  cabinEntranceBefore: p('cabin-entrance-before', 2000, 1500, 'Old cabin entrance with a wooden screen door, in snow', '4459. Looks like a before photo. Unused until there is an after.'),
  heritageEntrance: p('heritage-side-entrance', 1500, 2000, 'New side door and portico on a heritage house in winter', '7907. Unused: broom and crates in frame.'),
  customHomeDriveway: p('custom-home-driveway', 824, 620, 'Large custom home seen from the driveway through the trees', '9090. Low-res (Facebook). Used: Portfolio.'),
  customHomeFront: p('custom-home-front', 824, 825, 'Large custom home with a timber gable and covered porch, lumber still on site', '9084. Low-res, construction mess. Unused.'),
  customHomeRear: p('custom-home-rear', 824, 442, 'Rear of the custom home with a large deck and stone chimney', '9085. Unused: Facebook carousel arrow baked into the image.'),
  customHomeHillside: p('custom-home-hillside', 824, 617, 'The custom home on a wooded hillside', '9087. Low-res, dark. Unused.'),

  // Interiors
  sunroom: p('sunroom', 824, 617, 'Sunroom with a vaulted shiplap ceiling and a wall of windows', '9091. Same custom home. Low-res. Used: Portfolio.'),
  primaryBathTub: p('primary-bath-tub', 824, 617, 'Primary bathroom with a vaulted ceiling, round window and freestanding tub', '9093. Same custom home. Dark, low-res. Unused.'),
  glassShowerBathroom: p('glass-shower-bathroom', 824, 1100, 'Bathroom with a glass shower, marble-look tile and a white vanity', '9094. Same custom home. Used: Portfolio.'),
  kitchenBlue: p('kitchen-blue-backsplash', 2000, 1500, 'Kitchen with white shaker cabinets and a blue tile backsplash', '3553. Used: Services, renovations.'),
  kitchenFullHeight: p('kitchen-full-height-cabinets', 2000, 1500, 'Kitchen with full-height white shaker cabinets', '4880. Unused: fridge covered in personal papers and magnets.'),
  laundryBuiltIn: p('laundry-built-in', 1500, 2000, 'Built-in laundry with upper cabinets and a counter over the washer and dryer', '4874. Used: Services, smaller jobs.'),
  finishedBedroom: p('finished-bedroom', 1500, 2000, 'Small bedroom with new flooring, window trim and baseboards', '3251. Unused: plain next to the other interiors.'),
  cedarHallway: p('cedar-ceiling-hallway', 1500, 2000, 'Hallway with a cedar plank ceiling and cedar trim', '3270. Used: Portfolio.'),

  // Stairs
  hardwoodStaircase: p('hardwood-staircase', 2000, 1500, 'Hardwood staircase with a matching handrail and square balusters', '3228. Used: Portfolio.'),
  logHomeWindingStair: p('log-home-winding-stair', 1500, 2000, 'Winding timber staircase with black balusters inside a log home', '4749. Unused: was in About until December 2026.'),
  logHomeStaircase: p('log-home-staircase', 2000, 1500, 'Open timber staircase in a log home, seen from the kitchen', '4746. Same stair as logHomeWindingStair. Unused.'),
  logHomeStaircaseDoor: p('log-home-staircase-door', 2000, 1500, 'The same log home staircase beside the back door', '4747. Unused: same stair again.'),

  // Tile work in progress
  tiledShowerInProgress: p('tiled-shower-in-progress', 1500, 2000, 'Walk-in shower with large-format tile and a half wall, almost finished', '9159. Unused: in progress.'),
  tiledShowerLevelling: p('tiled-shower-levelling', 1500, 2000, 'Shower walls being tiled, with levelling clips still in place', '9787. Unused: in progress.'),
  showerFloorTiling: p('shower-floor-tiling', 2000, 1500, 'Shower floor being tiled', '9750. Unused: in progress, buckets and tools.'),
} satisfies Record<string, Photo>;

// Left out of /public/photos: 3940 (portico close-up, house number in the middle of the frame),
// 3554 and 4878 (kitchens, fridge covered in personal papers), 4770 (phone screenshot of a photo).
// "Dekkerhomes_4770 2.PNG" and "Dekkerhomes_4874 2.HEIC" in the folder are exact duplicates.

// Not a photo: PHOTO-2026-03-15-11-35-44.JPG on origin/main is a screenshot of Rose-Mary's
// Facebook post in "Wiarton Area Tell and Sell". It's the source for the testimonial and isn't shown.
