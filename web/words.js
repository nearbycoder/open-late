// Every word in the game that isn't on a tool's ticket: places, pictures, requests, and
// what comes out of the radio. tools/voices.mjs records the spoken lines from this file.

export const shapes = ['Fish', 'Moon', 'Star', 'Bowl', 'Heart', 'Wave', 'Bird', 'Shoe', 'Cup', 'Cat', 'Flower', 'Umbrella', 'Key', 'Bolt', 'Spiral', 'Crown', 'House', 'Note', 'Arrow', 'Boat', 'Glass', 'Eye', 'Butterfly', 'Ring']
export const gases = [
  { name: 'Neon', says: 'hungry', color: '#ff3d74' },
  { name: 'Gold', says: 'dancing', color: '#ffb02e' },
  { name: 'Argon', says: 'calm', color: '#4aa8ff' },
  { name: 'Rose', says: 'hungry or calm', color: '#ff62b4' },
  { name: 'Ember', says: 'hungry or dancing', color: '#ff7a33' },
  { name: 'Tide', says: 'dancing or calm', color: '#3fe6a8' },
  { name: 'Violet', says: 'everyone, for nothing', color: '#a274ff' }
]
export const trades = ['Dark', 'Noodle bar', 'Dance hall', 'Tea room', 'Supper club', 'Cook-out', 'Bathhouse', 'Lookout']
export const levels = ['shut', 'just open', 'busy', 'two storeys', 'roof garden']

export const places = [
  { name: 'Harrow Street', rule: 'People walk towards light they like. Hang it where you want them to go.' },
  { name: 'Lantern Arcade', rule: 'Rain cuts how far a sign is seen. Under the arcade roof it stays dry.' },
  { name: 'Theatre Mile', rule: 'Shows let out all at once. A crowd that size needs somewhere to go.' },
  { name: 'Tramway Cross', rule: 'Trams carry people between stops. Light the far end of the line.' },
  { name: 'The Docks', rule: 'Open the bridges and the ferry can land. Close them and people can cross.' },
  { name: 'Paragon Square', rule: 'Halcyon’s white boards hold people still. Two bright signs close by will break one.' },
  { name: 'Cinder Row', rule: 'The grid sags every few minutes. Watch what happens when the street is full.' },
  { name: 'The Whole City', rule: 'One sign across every roof. It lights where people are standing.' }
]

// What a step of the campaign asks for: `n` is the amount, `tool` a ticket's name.
export const asks = {
  1: () => 'Bend a sign and light it',
  2: n => `Wake ${n} shops`,
  3: n => n === 1 ? 'Give someone a full night: food, dancing, a rest' : `Give ${n} people a full night: food, dancing, a rest`,
  4: n => `Get one person to make ${n} stops in a walk`,
  5: (n, tool) => `Buy ${tool}`,
  6: n => `Join ${n} signs into a chase`,
  7: n => n === 1 ? 'Break a white board’s grip' : `Break ${n} white boards`,
  8: n => n === 1 ? 'Keep the street lit through a brownout' : `Come through ${n} brownouts`,
  9: n => n === 1 ? 'Land a ferry' : `Land ${n} ferries`,
  10: n => `Light ${n} lengths of the great sign`,
  11: n => `Get ${n} shops busy enough to grow upstairs`,
  12: n => n === 1 ? 'Bend what a shopkeeper asks for' : `Answer ${n} shopkeepers`,
  13: n => `Carry ${n} people by tram`,
  14: n => `Have ${n} people stop to hear the busker`,
  15: n => `Fit out ${n} shops as counters or lounges`,
  16: n => `March ${n} people through a parade`,
  17: n => `Give ${n} people a full night in the fog`,
  18: n => `Go ${n} seconds without losing a corner to Halcyon`,
  19: n => `Give ${n} people a full night during a brownout`,
  20: n => `Get ${n} shops to build a second storey`
}
// One line under the goal, for how to go about it.
export const hints = {
  1: 'Drag along the chalk in one go. Wobbly is fine.',
  2: 'Three people at the door will roll a shutter up.',
  3: 'Neon, then gold, then blue, along the way people walk.',
  4: 'Nobody gets tired running along a chase. Make it long, or make two.',
  5: 'It’s on the tool board.',
  6: 'Pick a sign, choose Join, then pick the next one.',
  7: 'Hang two signs within five tiles of the board.',
  8: 'People make power by walking. Fill the street.',
  9: 'Raise the bridge when the ferry is waiting.',
  10: 'Bring a crowd to each support and hold it there.',
  11: 'Shops grow with every customer. Steady trade beats a rush.',
  12: 'The shop with the chalk picture over it is asking.',
  13: 'Hang a sign by the stop you want them to get off at.',
  14: 'Choose a sign on a busy corner, then Busker here. Move them as often as you like.',
  15: 'Choose a busy shop. A counter is quick and cheap. A lounge is slow, and pays.',
  16: 'Choose a sign in a chase of three or more, then Parade.',
  17: 'Fog hides every colour but gold. Hang gold at the far end of each street.',
  18: 'Halcyon rents any corner nobody has stopped at. Move the quiet signs, or feed them.',
  19: 'Choose which colour keeps its fuse, under the power bar. Give it enough signs to last.',
  20: 'Steady custom does it. Crowded shops with bright signs grow fastest.'
}

// What a street has learnt to do since the last one, for the line under the power bar.
export const wants = ['Food', 'Dancing', 'Rest']
export const fits = [
  { name: 'Counter', says: 'Quick. People pay a little less each.' },
  { name: 'Lounge', says: 'Slow. People pay half as much again, and leave rested.' }
]
export const refusals = { 2: 'A parade needs a chase of three signs or more.', 3: 'The drummer is getting their breath back.', 4: 'There’s nobody near enough to fall in.' }
export const people = { owl: 'The Night Owl', dot: 'Dot', mum: 'Mum’s tape', abel: 'Abel, noodles', ines: 'Inés, dance hall', maud: 'Maud, tea room', rep: 'Halcyon Outdoor', skip: 'The ferry' }

export const credits = [
  ['On the air', ['The Night Owl', 'Dot Vasquez', 'Abel, Inés, Maud and the skipper of the ferry', 'Halcyon Outdoor', 'Dot’s mum, on tape']],
  ['Who made it', ['A game by nearbycoder, made with Claude: design, story, code and pictures.', 'The city thinks in Blood and is drawn with three.js.', 'Surfaces and concept paintings came from an image model. Dot was sculpted by a script.', 'Instruments, street sounds and every voice were made with a sound model. The tunes were written note by note, in code.']]
]

// The radio. Keys are the names of the voice files.
export const lines = {
  start: ['owl', 'Twenty past nine on Harrow Street. This is the Night Owl, talking to nobody. Same as every night for eleven years.'],
  lit: ['owl', 'Hold on. Is that a light?'],
  under: ['owl', 'There’s somebody under it. There’s somebody out.'],
  open: ['abel', 'I only came down to see what the noise was. Suppose I could put some water on.'],
  h1: ['dot', 'It was Mum’s shop. I’m only here to empty it. I’ll just use up the glass first.'],
  gold: ['ines', 'Gold? Oh, I know what gold’s for. Mind the floor. It hasn’t been danced on since I was thirty.'],
  h2: ['owl', 'They’re fed, and they’re dancing. Would somebody give those poor people somewhere to sit down?'],
  calm: ['maud', 'I’ve had the same kettle on for eleven years, dear. It’s about ready.'],
  h3: ['owl', 'That’s one whole side of the street. There’s enough light in this booth to see my hands.'],
  h4: ['owl', 'A full night. Supper, a dance, and a sit down. I’d forgotten people did all three.'],
  h5: ['owl', 'Harrow Street is open. I’d like to say that again. Harrow Street is open.'],
  tape1: ['mum', 'Dot. If you’re hearing this, you’ve found the good torch. The glass goes where your hand goes. So mind where your hand goes.'],
  a1: ['owl', 'It’s raining on Lantern Arcade. I only mention it because there’s somebody there to get wet.'],
  a2: ['dot', 'I put a note in the window saying I was closed. They can read it now. That’s the trouble.'],
  a3: ['abel', 'My nephew’s taking the corner unit. He can’t cook. You’d better hang him something good.'],
  a4: ['owl', 'You can hear them from up here. Eleven years I’ve been playing records to cover the quiet.'],
  a5: ['dot', 'There’s a dark bit two streets over. Just that bit. Then I’ll pack.'],
  b1: ['owl', 'Somebody’s turned up with a fiddle. Eleven years in the case. Find them a corner, would you?'],
  b2: ['maud', 'I came out for milk, dear. I’ve been standing here an hour. I’d forgotten the second verse.'],
  tape2: ['mum', 'Never bend for the building, love. Bend for whoever is walking past it with their head down.'],
  t1: ['owl', 'Theatre Mile. The last show here was called off for lack of a second person.'],
  t2: ['ines', 'Give them one light to follow, and they’ll follow it. Give them five in a row, and they’ll run.'],
  t3: ['owl', 'I watched one lad make seven stops tonight. Seven. I had to have a lie down.'],
  t4: ['dot', 'The meter’s wrong. I’ve hung twice as many signs, and it says there’s more left than when I started.'],
  t5: ['owl', 'Curtain’s up. House is full. Somebody’s selling oranges.'],
  f1: ['maud', 'Do you want them in and out, dear, or do you want them to stay? You can’t have both in one room.'],
  f2: ['abel', 'No chairs. In, soup, out. My mother would have had something to say about it. Mostly how much money it makes.'],
  tape3: ['mum', 'Thirty years I’ve been up a ladder on these streets. Folk think I put the lights up. I only ever pointed them out.'],
  c1: ['owl', 'The trams are running. Nobody’s paid them in eleven years. They say they were just waiting for a fare.'],
  c2: ['maud', 'That’s my sister, getting off at the cross. She lives four streets away. I haven’t seen her since the lights went.'],
  c3: ['dot', 'I told the buyer I needed another week.'],
  c4: ['owl', 'It’s quarter to two in the morning and there’s a queue. I’ve missed queues.'],
  c5: ['dot', 'I told the buyer no.'],
  g1: ['ines', 'They’re walking in a line already. All it wants is somebody at the front. Let me.'],
  g2: ['owl', 'A parade. Right past my window. I waved. Somebody waved back.'],
  tape4: ['mum', 'The first one you ever bent is over my bed. It’s terrible. I say goodnight to it.'],
  d1: ['skip', 'Harrow side, this is the ferry. We saw a light. We’d stopped looking, to be honest with you.'],
  d2: ['owl', 'That’s the far shore, on the radio. They’ve a radio. All this time, they’ve had a radio.'],
  d3: ['skip', 'Forty aboard, and they’ve all got their good coats on. Where do you want them?'],
  d4: ['dot', 'Every boat that lands, there’s more in the grid. That isn’t how a grid works.'],
  d5: ['owl', 'The Docks are open. It smells of fish and somebody’s perfume. Best night of my life, and I’m stuck in a box.'],
  k1: ['skip', 'Fog’s down. We can see the yellow ones from out here. The rest might as well be off.'],
  k2: ['dot', 'Mum had one gold sign on every corner. I thought she just liked gold.'],
  tape5: ['mum', 'Your gran used to say a street’s like a stove. You don’t ask who lit it. You just keep putting something on.'],
  p1: ['rep', 'Halcyon Outdoor is delighted to be lighting your community. Please remain where you are.'],
  p2: ['owl', 'It is very bright, that billboard. But nobody under it is talking.'],
  p3: ['rep', 'We have noticed a decline in dwell time. Kindly stop giving people somewhere else to go.'],
  p4: ['abel', 'I stood in front of that white thing for an hour. Couldn’t tell you what it was selling. Then I smelled my own soup.'],
  p5: ['rep', 'Halcyon Outdoor is withdrawing from this area. Our boards have no power left. We do not know where it went.'],
  l1: ['rep', 'Halcyon Outdoor will be pleased to rent any corner that nobody is using. Our staff will be watching the quiet ones.'],
  l2: ['maud', 'The billboard people wanted my window. I told them it was taken, dear. All six tables.'],
  tape6: ['mum', 'They’ll tell you the lights went out and the people went home. I was there, Dot. I was up the ladder. It was the other way about.'],
  r1: ['owl', 'This is Cinder Row, where the old grid comes up out of the ground. Mind the lamps.'],
  r2: ['owl', 'I’ve got the old meter book here. The needle didn’t drop the night the power failed. It dropped the winter everyone stayed in.'],
  r3: ['dot', 'So we’re not using it up.'],
  r4: ['owl', 'They’re making it, Dot. With their feet. They always were. Nothing broke. We just stopped going out.'],
  r5: ['dot', 'Then I know how big to build the next one.'],
  s1: ['owl', 'There’s a fuse board behind the machine hall. Three circuits, and only ever enough for one. Choose, and they’ll follow it.'],
  s2: ['ines', 'The whole street went dark except the gold. So we danced. What else would you do?'],
  tape7: ['mum', 'You’ll want to stop when it’s good enough. Don’t. Stop when it’s light out.'],
  w1: ['dot', 'It’s the first thing I bent. The one from the first night. I’m going to put it over the whole city.'],
  w2: ['skip', 'We can see the frame from here. The whole shore’s out on the wall with blankets.'],
  w3: ['ines', 'You need them standing under it? Give me a drum and ten minutes.'],
  w4: ['owl', 'I would like somebody to come and fetch me. I haven’t been outside in eleven years. I’d like to see it.'],
  w5: ['dot', 'That’s all of it. Everybody’s out. Somebody get the Owl a coat.'],
  sky: ['owl', 'Oh. Oh, look at that. It’s got a wobble in it. It’s perfect.'],
  boats: ['skip', 'Far shore, to anyone listening. We’re coming over. All of us.'],
  dawn: ['owl', 'That’s the sun. And they’re all still here.'],
  off: ['dot', 'Go on, then. We don’t need it now.'],
  end: ['owl', 'This was the Night Owl. I’m going out.'],
  n1: ['owl', 'There’s always another dark street. Pick a number.'],
  n2: ['owl', 'That’s that one lit. They’ll be talking about it all morning.'],
  storm: ['owl', 'Bit of weather coming in. Wipe your signs.'],
  sag: ['owl', 'The grid’s going down. Keep them walking.'],
  away: ['owl', 'You’re back. I kept an eye on things. I’ve had practice.']
}
// Which line follows each step of each district, and which play on arrival.
export const story = [
  { arrive: [], steps: ['h1', 'h2', null, 'h3', 'h5'] },
  { arrive: ['tape1', 'a1'], steps: [['a2', 'a3'], null, 'a4', 'b1', 'b2', null, 'a5'] },
  { arrive: ['tape2', 't1'], steps: ['t2', null, 't3', ['t4', 'f1'], 'f2', null, 't5'] },
  { arrive: ['tape3', 'c1'], steps: ['c2', 'c3', 'c4', 'g1', 'g2', null, 'c5'] },
  { arrive: ['tape4', 'd1'], steps: [['d2', 'd3'], 'd4', null, 'k1', 'k2', null, 'd5'] },
  { arrive: ['tape5', 'p1'], steps: ['p2', 'p3', 'p4', 'l1', 'l2', null, 'p5'] },
  { arrive: ['tape6', 'r1'], steps: ['r2', ['r3', 'r4'], null, 's1', 's2', null, 'r5'] },
  { arrive: ['tape7', 'w1'], steps: ['w2', null, 'w3', null, 'w4', null, 'w5'] }
]
export const nights = [
  { name: 'No Grid', rule: 'Twelve watts. The rest comes from people’s feet.' },
  { name: 'Six Signs', rule: 'You may hang six signs, and no more.' },
  { name: 'Downpour', rule: 'It doesn’t stop raining.' },
  { name: 'White Nights', rule: 'Every third hook is a Halcyon board.' },
  { name: 'Rush Hour', rule: 'Twice the crowd, half the patience, and a grid that sags.' },
  { name: 'Eleven Years', rule: 'No grid, no let-up in the rain, and a theatre to fill.' }
]

const units = ['', ' thousand', ' million', ' billion', ' trillion', ' quadrillion'], short = ['', 'k', 'm', 'bn', 'tn', 'qd']
export function money(v, long) {
  if (!Number.isFinite(v)) return '0'
  if (v < 100) return v < 10 && v % 1 > .05 ? v.toFixed(1) : String(Math.floor(v))
  if (v < 10000) return Math.floor(v).toLocaleString('en-GB')
  let k = 0
  while (v >= 1000 && k < 5) { v /= 1000; k++ }
  return (v < 10 ? v.toFixed(2) : v < 100 ? v.toFixed(1) : v.toFixed(0)) + (long ? units : short)[k]
}
export const time = s => s < 90 ? `${Math.max(1, Math.round(s))} s` : s < 5400 ? `${Math.round(s / 60)} min` : `${(s / 3600).toFixed(1)} h`

// The headline figures, for showing what a purchase would change. Order matches figure() in shop.blood.
export const figures = [
  ['Pull', v => v.toFixed(1)], ['Seen from', v => `${v.toFixed(1)} tiles`], ['Power drawn', v => `${v.toFixed(0)} W`], ['Power made', v => `${v.toFixed(0)} W`],
  ['Arrivals', v => `${v.toFixed(0)} a minute`], ['Stops each', v => v.toFixed(0)], ['Seats', v => v.toFixed(0)], ['Walking pace', v => `${Math.round(v * 100)}%`],
  ['Arm bends every', v => `${v.toFixed(0)} s`], ['Next glass', v => money(v)], ['Room on the street', v => v.toFixed(0)], ['Regulars when you move', v => v.toFixed(0)],
  ['Tube length', v => v.toFixed(1)], ['Pay per stop', v => money(v)]
]
