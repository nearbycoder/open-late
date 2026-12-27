var _n={Sign:[["on","u64",0,0],["gas","u64",0,8],["bright","u64",0,16],["link","u64",0,24],["owner","u64",0,32],["shape","u64",0,40],["stamp","u64",0,48],["visits","u64",0,56],["clean","f64",0,64],["length","f64",0,72],["turns","f64",0,80],["age","f64",0,88],["wear","f64",0,96],["lit","f64",0,104],["lure","f64",0,112],["reach","f64",0,120],["watts","f64",0,128],["crowd","f64",0,136],["idle","f64",0,144]],Hook:[["kind","u64",0,0],["tile","u64",0,8],["house","u64",0,16],["face","u64",0,24],["level","u64",0,32],["patrons","u64",0,40],["inside","u64",0,48],["waiting","u64",0,56],["open","f64",0,64],["trade","u64",0,72],["takings","f64",0,80],["x","f64",0,88],["z","f64",0,96],["y","f64",0,104],["grip","f64",0,112],["show","f64",0,120],["fit","u64",0,128]],Signal:[["kind","u64",0,0],["x","f64",0,8],["z","f64",0,16],["value","f64",0,24],["which","u64",0,32]],City:[["version","u64",0,0],["seed","u64",0,8],["clock","f64",0,16],["mode","u64",0,24],["district","u64",0,32],["furthest","u64",0,40],["won","u64",0,48],["rules","u64",0,56],["night","u64",0,64],["plan_number","u64",0,72],["medals","u64",0,80],["coins","f64",0,88],["earned","f64",0,96],["lifetime","f64",0,104],["regulars","u64",0,112],["regulars_ever","u64",0,120],["income","f64",0,128],["tools","u64",96,136],["charter","u64",24,904],["build","u64",0,1096],["ranks","u64",5,1104],["shapes","u64",24,1144],["step","u64",0,1336],["mark","u64",0,1344],["ready","u64",0,1352],["nights","u64",0,1360],["nights_ever","u64",0,1368],["visits","u64",0,1376],["opened","u64",0,1384],["best_walk","u64",0,1392],["bends","u64",0,1400],["glass","u64",0,1408],["buzz","f64",0,1416],["supply","f64",0,1424],["demand","f64",0,1432],["footfall","f64",0,1440],["share","f64",0,1448],["truth","u64",0,1456],["rain","f64",0,1464],["storm","f64",0,1472],["sag","f64",0,1480],["sag_clock","f64",0,1488],["arm","f64",0,1496],["arm_on","u64",0,1504],["arm_stamp","u64",0,1512],["crew","f64",0,1520],["crew_on","u64",0,1528],["crew_hook","u64",0,1536],["keeper","f64",0,1544],["want_hook","u64",0,1552],["want_shape","u64",0,1560],["want_gas","u64",0,1568],["want_clock","f64",0,1576],["wants_done","u64",0,1584],["tram","f64",2,1592],["tram_wait","f64",2,1608],["tram_load","u64",2,1624],["rides","u64",0,1640],["stops","u64",8,1648],["stop_count","u64",0,1712],["bridge_up","u64",0,1720],["bridge_lift","f64",0,1728],["ferry","f64",0,1736],["ferry_load","u64",0,1744],["bus","f64",0,1752],["busker","u64",0,1760],["listening","u64",0,1768],["listened","u64",0,1776],["parade_rest","f64",0,1784],["parade_at","u64",0,1792],["paraded","u64",0,1800],["fog","f64",0,1808],["fog_clock","f64",0,1816],["fog_nights","u64",0,1824],["lease_rest","f64",0,1832],["held","f64",0,1840],["fuse","u64",0,1848],["fuse_nights","u64",0,1856],["pylons","u64",12,1864],["pylon_charge","f64",12,1960],["pylon_count","u64",0,2056],["pylon_lit","u64",0,2064],["dawn","f64",0,2072],["bending","u64",0,2080],["tip_x","f64",0,2088],["tip_y","f64",0,2096],["aim_x","f64",0,2104],["aim_y","f64",0,2112],["heat","f64",0,2120],["dots","u64",0,2128],["run","f64",0,2136],["strain","f64",0,2144],["kinks","u64",0,2152],["ghost","u64",0,2160],["wide","u64",0,2168],["tall","u64",0,2176],["hook_count","u64",0,2184],["gate_count","u64",0,2192],["folk_count","u64",0,2200],["pulse","f64",0,2208],["serial","u64",0,2216],["made","f64",0,2224],["made_clock","f64",0,2232],["signs","Sign",48,2240],["rack","Sign",8,9536],["stamps","Sign",8,10752],["hooks","Hook",48,11968],["gates","u64",10,18496],["gate_clock","f64",10,18576],["gate_pull","f64",10,18656],["signals","Signal",64,18736],["strokes","f32",8192,21296],["raw_x","f32",512,54064],["raw_y","f32",512,56112],["raw_heat","f32",512,58160],["raw_strain","f32",512,60208],["px","f32",640,62256],["pz","f32",640,64816],["vx","f32",640,67376],["vz","f32",640,69936],["stride","f32",640,72496],["timer","f32",640,75056],["lane","f32",640,77616],["state","u32",640,80176],["want","u32",640,82736],["goal","u32",640,85296],["next","u32",640,87856],["walk","u32",640,90416],["streak","u32",640,92976],["tastes","u32",640,95536],["look","u32",640,98096],["hop","u32",640,100656],["chased","u32",640,103216],["extra","u32",640,105776],["seen","u64",640,108336],["head","u32",416,113456],["after","u32",640,115120],["tiles","u8",416,117680],["steps","u8",24128,118096]]},Si={Sign:152,Hook:136,Signal:40,City:142224},U={W:26,H:16,TILES:416,HOOKS:48,FOLK:640,GATES:10,RACK:8,STAMPS:8,TOOLS:96,CHARTER:24,RANKS:5,DOTS:64,SHAPES:24,DISTRICTS:8,PYLONS:12,FAR:255,CAP:1e18,NEON:0,GOLD:1,ARGON:2,ROSE:3,EMBER:4,TIDE:5,VIOLET:6,WALL:0,STREET:1,ARCADE:2,WATER:3,BRIDGE:4,STOP:5,GATE:6,FERRY:7,SHOP:8,HOUSE:9,VENUE:1,POST:2,THEATRE:3,BOARD:4,RAIN:1,SHOWS:2,TRAMS:4,DRAWBRIDGE:8,RIVAL:16,BROWNOUT:32,SKYLINE:64,NO_GRID:128,FEW_SIGNS:256,HARD_RAIN:512,RUSH:1024,BUSKERS:2048,FITTINGS:4096,PARADES:8192,FOG:16384,LEASES:32768,FUSEBOARD:65536,EV_VISIT:1,EV_OPEN:2,EV_LEVEL:3,EV_NIGHT:4,EV_HANG:5,EV_BUY:6,EV_ARRIVE:7,EV_WANT:8,EV_THANKS:9,EV_SHOW:10,EV_STORM:11,EV_SAG:12,EV_TRAM:13,EV_BRIDGE:14,EV_FERRY:15,EV_BUS:16,EV_BOARD:17,EV_STEP:18,EV_READY:19,EV_ARM:20,EV_CREW:21,EV_KEEPER:22,EV_KINK:23,EV_PYLON:24,EV_SKYLINE:25,EV_DAWN:26,EV_END:27,EV_SHAPE:28,EV_JACKPOT:29,EV_MEDAL:30,EV_FIZZ:31,EV_BUSKER:32,EV_FIT:33,EV_PARADE:34,EV_FOG:35,EV_LEASE:36,WALKING:1,STANDING:2,HOMEWARD:3,QUEUEING:4,ABOARD:5,STARING:6,INDOORS:7,PAIRED:256,DOG:512,FERRIED:1024,EDGE_X:1.7,EDGE_Y:1.1,BENDS:8,LISTENING:8,HEARD:2048,MARCHING:4096,HABIT_STEP:4,COUNTER:1,LOUNGE:2,PARADE_LENGTH:3,PARADE_REST:75,TRAM_ROOM:60,FERRY_PASS:7,ASK_SIGNS:1,ASK_SHOPS:2,ASK_NIGHTS:3,ASK_WALK:4,ASK_TOOL:5,ASK_CHASE:6,ASK_BOARDS:7,ASK_SAGS:8,ASK_FERRIES:9,ASK_PYLONS:10,ASK_GROWN:11,ASK_WISHES:12,ASK_RIDES:13,ASK_LISTENED:14,ASK_FITTED:15,ASK_PARADED:16,ASK_FOGGED:17,ASK_HELD:18,ASK_FUSED:19,ASK_TALL:20,STEPS:7,PYLON_FILL:45,DAWN_LENGTH:75,MEDALS:6,RIBBON:0,STEADY:1,LONG:2,DOUBLE:3,PUMP:4,PATTERN:5,ANNEAL:6,COBALT:7,TWIN_TORCH:8,TRIPLE:9,STAMP:10,HANDS:11,GOLD_GAS:12,ARGON_GAS:13,MANIFOLD:14,RICH_NEON:15,RICH_GOLD:16,RICH_ARGON:17,ROSE_MIX:18,EMBER_MIX:19,TIDE_MIX:20,VIOLET_MIX:21,PHOSPHOR:22,AFTERGLOW:23,WORD:24,FRIEND:25,SHOES:26,HANDBILLS:27,UMBRELLAS:28,BUS:29,SONG:30,COUPLES:31,DOGS:32,DANCERS:33,LETTERS:34,FAMILIES:35,OIL:36,TABLES:37,TIPS:38,STOREY:39,WINDOWS:40,KITCHENS:41,BANDS:42,ROOFS:43,LOYALTY:44,MARKET:45,SPECIAL:46,ROAD:47,ARM:48,LADDER:49,CAM:50,CHART:51,POLISH:52,TRACING:53,KEEPERS:54,FOREMAN:55,VAN:56,GANG:57,SECOND_ARM:58,BOARD_OP:59,FUSES:60,ELECTRODES:61,TAP:62,COPPER:63,RELAY:64,QUICK:65,LONG_RELAY:66,CAPACITORS:67,PLATES:68,DYNAMO:69,BRAKES:70,CIRCUIT:71,HOODS:72,PUDDLES:73,LANTERNS:74,STAGE:75,BILL:76,TRAM_TWO:77,CONDUCTOR:78,BRIDGEKEEPER:79,FERRY_LAMPS:80,SHOULDER:81,HECKLER:82,FAR_SHORE:83,HAT:84,FIDDLE:85,HATCH:86,CHAIRS:87,DRUM:88,STREAMERS:89,FOG_LAMPS:90,FOGHORN:91,TENANTS:92,SIT_IN:93,SPARE_FUSE:94,CANDLES:95,M_BIG:0,M_GRAVITY:1,M_ROOM:2,M_BEACON:3,M_ENCORE:4,M_LANDMARK:5,M_SPECTACLE:6,M_MONUMENT:7,C_RUNNING:0,C_MOMENTUM:1,C_SLIPSTREAM:2,C_FUSE:3,C_ROUND:4,C_DYNAMO:5,C_AFTERIMAGE:6,C_LAST:7,N_COMPANY:0,N_SMALL:1,N_FENCE:2,N_POTLUCK:3,N_PARTY:4,N_USUAL:5,N_STRING:6,N_KNOWS:7,R_PULL:0,R_PAY:1,R_POWER:2,R_CROWD:3,R_REACH:4,NONE:255},zi=[{key:"RIBBON",name:"Ribbon Burner",note:"A wider flame. Tight curves stay clean at twice the speed."},{key:"STEADY",name:"Steady Rest",note:"A leather pad for your wrist. The wobble goes out of every stroke."},{key:"LONG",name:"Long Glass",note:"Tubes half as long again, and signs seen two streets further away."},{key:"DOUBLE",name:"Double Outline",note:"A second tube around every sign. Pull up 60%."},{key:"PUMP",name:"Quick Pump",note:"New signs burst alight: double pull for their first minute."},{key:"PATTERN",name:"Pattern Light",note:"The right picture in the right gas pulls twice as hard."},{key:"ANNEAL",name:"Annealing Oven",note:"Signs settle in. Pull grows as they stay up, to +60%."},{key:"COBALT",name:"Cobalt Goggles",note:"Bends over 90% clean are masterpieces. People pay double beneath them."},{key:"TWIN_TORCH",name:"Second Torch",note:"Every bend makes two signs."},{key:"TRIPLE",name:"Triple Outline",note:"A third tube. Pull up another 60%."},{key:"STAMP",name:"Signature Stamp",note:"Each copy of a signature makes the others pull 8% harder, to +80%."},{key:"HANDS",name:"Mother's Hands",note:"No sign on the street is less than 90% clean, whoever bent it."},{key:"GOLD_GAS",name:"Gold Gas",note:"Gold makes people dance. Opens dance halls."},{key:"ARGON_GAS",name:"Argon Gas",note:"Blue calms people down. Opens tea rooms, and finishes a full night."},{key:"MANIFOLD",name:"Gas Manifold",note:"Change the gas in a hanging sign for nothing, and the shop keeps its trade."},{key:"RICH_NEON",name:"Rich Neon",note:"Hungry people order twice. Food pays double."},{key:"RICH_GOLD",name:"Rich Gold",note:"Dancing spills outdoors and draws a crowd: gold pulls 50% harder."},{key:"RICH_ARGON",name:"Rich Argon",note:"A rested person forgets where they've been and starts the night again."},{key:"ROSE_MIX",name:"Rose Mix",note:"A gas that feeds and calms at once."},{key:"EMBER_MIX",name:"Ember Mix",note:"A gas that feeds and dances at once."},{key:"TIDE_MIX",name:"Tide Mix",note:"A gas that dances and calms at once, and holds twice the crowd."},{key:"VIOLET_MIX",name:"Violet Mix",note:"Seen from anywhere on the block. Nobody spends a thing under it."},{key:"PHOSPHOR",name:"Phosphor Coat",note:"Tubes store light. Signs hold most of their glow when the grid sags."},{key:"AFTERGLOW",name:"Afterglow",note:"People carry the colour with them. Every stop in tune adds 45%, not 25%."},{key:"WORD",name:"Word of Mouth",note:"Half as many people again turn up."},{key:"FRIEND",name:"Bring a Friend",note:"One in three arrives with somebody."},{key:"SHOES",name:"Good Shoes",note:"Everybody makes two more stops before bed."},{key:"HANDBILLS",name:"Handbills",note:"People at the edge of the block notice signs three tiles further in."},{key:"UMBRELLAS",name:"Umbrella Stand",note:"Nobody goes home because of the rain."},{key:"BUS",name:"Night Bus",note:"A bus drops ten people at a corner every half minute."},{key:"SONG",name:"Walking Song",note:"The whole street hums it. People walk 35% faster."},{key:"COUPLES",name:"Table for Two",note:"People who came together pay 60% more."},{key:"DOGS",name:"Dog Walkers",note:"One in eight has a dog, and a dog never wants to go home."},{key:"DANCERS",name:"Street Dancers",note:"Three stops in tune and they dance as they walk, paying as they go."},{key:"LETTERS",name:"Letters Home",note:"Every full night is worth half a regular more."},{key:"FAMILIES",name:"Whole Families",note:"They come in fours."},{key:"OIL",name:"Shutter Oil",note:"One person at the door is enough to roll it up, not three."},{key:"TABLES",name:"Pavement Tables",note:"Six more seats outside every shop."},{key:"TIPS",name:"Tip Jar",note:"Stops in tune pay half as much again."},{key:"STOREY",name:"Second Storey",note:"Shops can grow to a third level, with the lights on upstairs."},{key:"WINDOWS",name:"Warm Windows",note:"An open shop glows. Its sign is seen two tiles further."},{key:"KITCHENS",name:"Shared Kitchens",note:"Next door to a different trade, a shop takes 35% more."},{key:"BANDS",name:"House Bands",note:"Dance halls hire musicians at level two and pull 60% harder."},{key:"ROOFS",name:"Roof Gardens",note:"A fourth level, with twice the seats and trees on top."},{key:"LOYALTY",name:"Loyalty Card",note:"Three stops elsewhere and people are ready to come back."},{key:"MARKET",name:"Night Market",note:"Every signpost becomes a stall that takes money."},{key:"SPECIAL",name:"House Special",note:"Each level of a shop adds 40% to what it takes."},{key:"ROAD",name:"One for the Road",note:"Everyone stops once more on the way home."},{key:"ARM",name:"Burner Arm",note:"A machine that repeats your favourite bend."},{key:"LADDER",name:"Ladder Crew",note:"Two people and a ladder hang whatever is on the rack."},{key:"CAM",name:"Sharper Cam",note:"The arm bends twice as fast."},{key:"CHART",name:"Colour Chart",note:"The crew hangs whichever gas that corner is missing."},{key:"POLISH",name:"Polishers",note:"They wipe the rain off so you don't have to. Signs stop fizzing."},{key:"TRACING",name:"Tracing Paper",note:"The arm copies your bend perfectly instead of three-quarters as well."},{key:"KEEPERS",name:"Keepers' Ladder",note:"Shopkeepers of level two hang signs on the empty hooks near them."},{key:"FOREMAN",name:"Night Foreman",note:"The crew takes down the weakest sign when it has a better one."},{key:"VAN",name:"Bigger Van",note:"Room for eight signs on the rack, not four."},{key:"GANG",name:"Cable Gang",note:"The crew joins signs into chases by itself."},{key:"SECOND_ARM",name:"Second Arm",note:"Two bends at a time, alternating your signatures."},{key:"BOARD_OP",name:"Switchboard",note:"Dims signs nobody is near and brightens the busy ones."},{key:"FUSES",name:"New Fuses",note:"Forty more watts from the old grid."},{key:"ELECTRODES",name:"Cold Electrodes",note:"Every sign draws a quarter less."},{key:"TAP",name:"Bright Tap",note:"Turn any sign up: three more tiles of reach and 60% more pull for double the watts."},{key:"COPPER",name:"Copper Main",note:"The grid carries 60% more."},{key:"RELAY",name:"Chase Relay",note:"Join signs so they fire in turn and carry a crowd down the line."},{key:"QUICK",name:"Quick Relay",note:"A crowd on a chase moves at twice the pace."},{key:"LONG_RELAY",name:"Long Relay",note:"Every link along a chase pays 12% more than the last."},{key:"CAPACITORS",name:"Capacitor Bank",note:"Brownouts bite half as deep."},{key:"PLATES",name:"Pavement Plates",note:"Every footstep makes twice the power."},{key:"DYNAMO",name:"Dance Floor Dynamo",note:"Dancers make six times what walkers do."},{key:"BRAKES",name:"Tram Brakes",note:"Every tram that stops puts sixty watts back for a while."},{key:"CIRCUIT",name:"Open Circuit",note:"Power you don't use turns into pull, up to double."},{key:"HOODS",name:"Rain Hoods",note:"Rain no longer cuts how far a sign is seen."},{key:"PUDDLES",name:"Puddle Light",note:"Rain makes signs reach four tiles further. Let it pour."},{key:"LANTERNS",name:"Storm Lanterns",note:"Storms bring people out: arrivals up by half while it rains."},{key:"STAGE",name:"Stage Door",note:"Shows let out twice the crowd, already in tune."},{key:"BILL",name:"Double Bill",note:"Shows run twice as often."},{key:"TRAM_TWO",name:"Second Tram",note:"Another car on the line."},{key:"CONDUCTOR",name:"Conductor's Bell",note:"Riders step off in tune with whatever comes next."},{key:"BRIDGEKEEPER",name:"Bridge Keeper",note:"The bridges open for the ferry and close behind it by themselves."},{key:"FERRY_LAMPS",name:"Ferry Lamps",note:"The ferry brings twice as many."},{key:"SHOULDER",name:"Warm Shoulder",note:"People who tire of a white board look for one of your signs, not a bed."},{key:"HECKLER",name:"Heckler's Corner",note:"White boards lose their grip twice as fast."},{key:"FAR_SHORE",name:"Letters to the Far Shore",note:"Ferries come twice as often, and everyone aboard pays double."},{key:"HAT",name:"Bigger Hat",note:"People who stop for the busker tip three times as much."},{key:"FIDDLE",name:"Second Fiddle",note:"The busker plays to twice the crowd, and is heard two tiles away."},{key:"HATCH",name:"Hatch and Bell",note:"A counter serves people in half the time again."},{key:"CHAIRS",name:"Deep Armchairs",note:"A lounge sends people out with two more stops in them, not one."},{key:"DRUM",name:"Big Drum",note:"A parade gathers people from twice as far away."},{key:"STREAMERS",name:"Paper Streamers",note:"Everybody who finishes a parade pays double for it."},{key:"FOG_LAMPS",name:"Fog Lamps",note:"Fog takes a fifth off how far a cool colour is seen, not half."},{key:"FOGHORN",name:"Foghorn",note:"In fog the ferry finds its way twice as fast."},{key:"TENANTS",name:"Tenants' Club",note:"Halcyon has to wait twice as long before it can rent a quiet corner."},{key:"SIT_IN",name:"Sit-In",note:"A corner won back from Halcyon opens again already busy."},{key:"SPARE_FUSE",name:"Spare Fuse",note:"Two colours stay lit through a brownout, not one."},{key:"CANDLES",name:"Candlelight",note:"During a brownout everything costs double, and nobody minds."}],Yh=[{key:"M_BIG",name:"Big Glass",note:"Signs are twice the size and pull three times as hard for twice the watts. Only eight can hang, but each wakes the dark shops beside it."},{key:"M_GRAVITY",name:"Gravity",note:"Each person under a sign makes it pull 6% harder."},{key:"M_ROOM",name:"Standing Room",note:"Shops hold two and a half times as many."},{key:"M_BEACON",name:"Beacon",note:"Every sign is seen five tiles further."},{key:"M_ENCORE",name:"Encore",note:"A packed house pays: 5% more for each person at the stop."},{key:"M_LANDMARK",name:"Landmark",note:"A sign with sixty visits never gets old. People come back to it."},{key:"M_SPECTACLE",name:"Spectacle",note:"Your cleanest sign is seen from every way in."},{key:"M_MONUMENT",name:"Monument",note:"The most visited sign on the block takes double."},{key:"C_RUNNING",name:"Running Light",note:"On a chase every stop is just what they were after, whatever the gas."},{key:"C_MOMENTUM",name:"Momentum",note:"Each link pays 20% more than the one before."},{key:"C_SLIPSTREAM",name:"Slipstream",note:"A chased crowd sweeps up everyone it passes."},{key:"C_FUSE",name:"Long Fuse",note:"A link holds however far apart the signs are."},{key:"C_ROUND",name:"Round and Round",note:"A chase can join its own tail, and people will do a second lap."},{key:"C_DYNAMO",name:"Dynamo",note:"People on a chase make double power."},{key:"C_AFTERIMAGE",name:"Afterimage",note:"Signs on a chase pull 80% harder."},{key:"C_LAST",name:"Last Dance",note:"Reach the end of a chase of six or more and the whole walk pays again."},{key:"N_COMPANY",name:"Good Company",note:"Every lit sign within four tiles adds 12% pull and pay."},{key:"N_SMALL",name:"Small Glass",note:"Signs cost half as much and draw a third less."},{key:"N_FENCE",name:"Over the Fence",note:"Shopkeepers hang signs twice as often, and need no level to start."},{key:"N_POTLUCK",name:"Potluck",note:"A shutter going up brings its neighbours halfway to theirs."},{key:"N_PARTY",name:"Block Party",note:"Every full night pays each open shop."},{key:"N_USUAL",name:"The Usual",note:"Two stops elsewhere and people come back."},{key:"N_STRING",name:"String Lights",note:"Neighbouring signs share power: 5% less each, to 40%."},{key:"N_KNOWS",name:"Everybody Knows",note:"Each open shop adds 4% to every other."}],Kh=[{key:"R_PULL",name:"Purer Gas",note:"Pull up 20%, for 12% more watts."},{key:"R_PAY",name:"Fair Prices",note:"Takings up 25%."},{key:"R_POWER",name:"More Copper",note:"Supply up by 15% of what the grid gives."},{key:"R_CROWD",name:"Wider Pavements",note:"Arrivals up 15% and room for more."},{key:"R_REACH",name:"Taller Frames",note:"Reach up half a tile."}],ys=[{name:"Torch",line:"What your hands can do"},{name:"Gas",line:"What a colour does to people"},{name:"People",line:"Who comes, and how long they stay"},{name:"Shops",line:"What a woken block turns into"},{name:"Crew",line:"Hands that aren't yours"},{name:"Grid",line:"Power and what to do with it"},{name:"City",line:"Weather, trams, water and white light"},{name:"Street",line:"What happens between the signs"}],Zh=[{name:"Magnet",line:"Few signs, enormous"},{name:"Current",line:"Chases, and crowds that never stand still"},{name:"Neighbourhood",line:"Many small signs that raise each other"}];var Jh={f64:[Float64Array,8],u64:[BigUint64Array,8],f32:[Float32Array,4],u32:[Uint32Array,4],u8:[Uint8Array,1]};function jh(s,t,e){let i={};for(let[n,r,a,o]of _n[t]){if(a)continue;let l=(e+o)/8;r==="f64"?Object.defineProperty(i,n,{get:()=>s.f64[l],set:c=>{s.f64[l]=c},enumerable:!0}):Object.defineProperty(i,n,{get:()=>Number(s.u64[l]),set:c=>{s.u64[l]=BigInt(c)},enumerable:!0})}return i}var sa=class s{static async load(t){let{instance:e}=t instanceof ArrayBuffer||ArrayBuffer.isView(t)?await WebAssembly.instantiate(t,{}):await WebAssembly.instantiateStreaming(t,{}).catch(async()=>WebAssembly.instantiate(await(await t).clone().arrayBuffer(),{}));return new s(e.exports)}constructor(t){this.wasm=t,t.__wasm_call_ctors?.(),this.at=t.blood_alloc(Si.City,16)>>>0,this.spare=t.blood_alloc(Si.City,16)>>>0,this.scratch=t.blood_alloc(1024,16)>>>0,this.views(),new Uint8Array(t.memory.buffer,this.at,Si.City).fill(0),Object.defineProperties(this,Object.getOwnPropertyDescriptors(jh(this,"City",this.at)));for(let[e,i,n,r]of _n.City)n&&Si[i]&&(this[e]=Array.from({length:n},(a,o)=>jh(this,i,this.at+r+o*Si[i])));this.outlines=new Map}views(){let t=this.wasm.memory.buffer;if(this.buffer!==t){this.buffer=t,this.f64=new Float64Array(t),this.u64=new BigUint64Array(t);for(let[e,i,n,r]of _n.City)n&&Jh[i]&&(this[e]=new Jh[i][0](t,this.at+r,n))}}call(t,...e){let i=zf[t]??"",n=this.wasm["game_"+t](this.at,...e.map((r,a)=>i[a]==="f"?r:BigInt(r)));return this.views(),typeof n=="bigint"?Number(n):n}pure(t,...e){let i=this.wasm["game_"+t](...e.map(n=>BigInt(n)));return typeof i=="number"?i:Number(i)}tick(t){this.wasm.game_step(this.at,t),this.views()}has(t){return this.tools[t]===1n}outline(t){return this.outlines.has(t)||(this.wasm.game_outline(BigInt(t),this.scratch,128),this.views(),this.outlines.set(t,new Float32Array(this.buffer,this.scratch,128).slice())),this.outlines.get(t)}stroke(t){return this.strokes.subarray(t*128,t*128+128)}figures(t,e){new Uint8Array(this.buffer).copyWithin(this.spare,this.at,this.at+Si.City);let n=a=>t.map(o=>this.wasm.game_figure(a,BigInt(o)));this.wasm.game_rewire(this.spare);let r=n(this.spare);return e(this.spare,new BigUint64Array(this.buffer,this.spare,Si.City/8)),t.map((a,o)=>({id:a,before:r[o],after:n(this.spare)[o]}))}offset(t){return _n.City.find(e=>e[0]===t)[3]}save(){let t={game:"open-late",version:1};for(let[e,i,n]of _n.City)Qh.has(e)||(Si[i]?t[e]=this[e].map(r=>Object.values(r)):e==="strokes"?t[e]=Hf(this.strokes):t[e]=n?Array.from(this[e],Number):this[e]);return t}restore(t){if(!t||t.game!=="open-late"||t.version!==1)return!1;let e=new Uint8Array(this.buffer,this.at,Si.City).slice(),i=()=>(new Uint8Array(this.wasm.memory.buffer,this.at,Si.City).set(e),this.views(),!1);new Uint8Array(this.buffer,this.at,Si.City).fill(0);try{for(let[n,r,a]of _n.City){if(Qh.has(n)||!(n in t))continue;let o=t[n];if(Si[r]){let l=_n[r].map(c=>c[0]);if(!Array.isArray(o)||o.length!==a)return i();o.forEach((c,h)=>{if(c.length!==l.length)throw Error("row");l.forEach((u,d)=>{this[n][h][u]=na(c[d],_n[r][d][1])})})}else if(n==="strokes")Gf(o,this.strokes);else if(a){if(!Array.isArray(o)||o.length!==a)return i();let l=r==="u64";o.forEach((c,h)=>{this[n][h]=l?BigInt(na(c,r)):na(c,r)})}else this[n]=na(o,r)}}catch{return i()}return this.call("restore")===1||i()}},na=(s,t)=>{if(typeof s!="number"||!Number.isFinite(s)||t!=="f64"&&t!=="f32"&&(!Number.isSafeInteger(s)||s<0))throw Error("number");return s};function Hf(s){let t="";for(let e=0;e<s.length;e+=2){let i=Math.round((s[e]+1)*2047)<<12|Math.round((s[e+1]+1)*2047);t+=String.fromCharCode(i>>16&255,i>>8&255,i&255)}return btoa(t)}function Gf(s,t){let e=atob(s);if(e.length!==t.length/2*3)throw Error("strokes");for(let i=0;i<t.length/2;i++){let n=e.charCodeAt(i*3)<<16|e.charCodeAt(i*3+1)<<8|e.charCodeAt(i*3+2);t[i*2]=(n>>12)/2047-1,t[i*2+1]=(n&4095)/2047-1}}var Qh=new Set(["signals","raw_x","raw_y","raw_heat","raw_strain","px","pz","vx","vz","stride","timer","lane","state","want","goal","next","walk","streak","tastes","look","hop","chased","seen","head","after","tiles","steps","gates","stops","pylons","gate_clock","gate_pull","folk_count","bending","dots","serial","tram_load"]),zf={bend_start:"ff",bend_aim:"ff",bend_step:"f",guide_aim:"uff",step:"f",offline:"f"};var Nu=0,Rc=1,Du=2;var kr=1,Uu=2,Xs=3,hn=0,fi=1,Te=2,fs=0,Ys=1,un=2,Cc=3,Br=4,Ks=5;var Rn=100,Fu=101,Ou=102,ku=103,Bu=104,Hu=200,Wn=201,Gu=202,zu=203,Pc=204,Ic=205,Vu=206,Wu=207,qu=208,$u=209,Xu=210,Yu=211,Ku=212,Zu=213,Ju=214,Na=0,Da=1,Ua=2,Us=3,Fa=4,Oa=5,ka=6,Ba=7,Lc=0,ju=1,Qu=2,Fi=0,Nc=1,Dc=2,Uc=3,Fc=4,Oc=5,kc=6,Bc=7;var Hc=300,Cn=301,qn=302,Hr=303,Gr=304,Fs=1e3,sn=1001,Ha=1002,ge=1003,mo=1004;var Gc=1005;var pe=1006,td=1007;var Yi=1008;var Ne=1009,zc=1010,Vc=1011,Zs=1012,go=1013,yi=1014,Xe=1015,pi=1016,vo=1017,xo=1018,ps=1020,Wc=35902,qc=35899,$c=1021,Xc=1022,Ce=1023,an=1026,dn=1027,Js=1028,yo=1029,fn=1030,_o=1031;var Mo=1033,zr=33776,Vr=33777,Wr=33778,qr=33779,bo=35840,So=35841,wo=35842,Eo=35843,To=36196,Ao=37492,Ro=37496,Co=37488,Po=37489,$r=37490,Io=37491,Lo=37808,No=37809,Do=37810,Uo=37811,Fo=37812,Oo=37813,ko=37814,Bo=37815,Ho=37816,Go=37817,zo=37818,Vo=37819,Wo=37820,qo=37821,$o=36492,Xo=36494,Yo=36495,Ko=36283,Zo=36284,Xr=36285,Jo=36286;var xr=2300,Ga=2301,Ia=2302,Mc=2303,bc=2400,Sc=2401,wc=2402;var ed=3200;var Yc=0,id=1,Ki="",hi="srgb",ls="srgb-linear",yr="linear",he="srgb";var La=7680;var nd=519,sd=512,rd=513,ad=514,Kc=515,od=516,ld=517,Zc=518,Jc=519,jc=35044,Zi=35048;var ie="300 es",Ni=2e3,_r=2001;function Vf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Wf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wf.Float16Array=Float16Array);function qf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cd(){let s=Mr("canvas");return s.style.display="block",s}var tu={},Os=null;function br(...s){let t="THREE."+s.shift();Os?Os("log",t,...s):console.log(t,...s)}function hd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=hd(s);let t="THREE."+s.shift();if(Os)Os("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Nt(...s){s=hd(s);let t="THREE."+s.shift();if(Os)Os("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function rn(...s){let t=s.join(" ");t in tu||(tu[t]=!0,Dt(...s))}function ud(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dd={[Na]:Na,[Ua]:ka,[Fa]:Fa,[Us]:Oa,[Da]:Da,[ka]:Ua,[Ba]:Ba,[Oa]:Us},on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,pr=Math.PI/180,ks=180/Math.PI;function $n(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[s&255]+ei[s>>8&255]+ei[s>>16&255]+ei[s>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function Qc(s,t){return(s%t+t)%t}function $f(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Xf(s,t,e){return s!==t?(e-s)/(t-s):0}function mr(s,t,e){return(1-e)*s+e*t}function Yf(s,t,e,i){return mr(s,t,1-Math.exp(-e*i))}function Kf(s,t=1){return t-Math.abs(Qc(s,t*2)-t)}function Zf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Jf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function jf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Qf(s,t){return s+Math.random()*(t-s)}function tp(s){return s*(.5-Math.random())}function ep(s){s!==void 0&&(eu=s);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ip(s){return s*pr}function np(s){return s*ks}function sp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function rp(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Yr(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ap(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),f=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*h,o*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function jo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function th(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function eh(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ze={DEG2RAD:pr,RAD2DEG:ks,generateUUID:$n,clamp:Kt,euclideanModulo:Qc,mapLinear:$f,inverseLerp:Xf,lerp:mr,damp:Yf,pingpong:Kf,smoothstep:Zf,smootherstep:Jf,randInt:jf,randFloat:Qf,randFloatSpread:tp,seededRandom:ep,degToRad:ip,radToDeg:np,isPowerOfTwo:sp,ceilPowerOfTwo:rp,floorPowerOfTwo:Yr,setQuaternionFromProperEuler:ap,normalize:eh,denormalize:th},Mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*x;m<0&&(d=-d,p=-p,f=-f,x=-x,m=-m);let v=1-o;if(m<.9995){let b=Math.acos(m),M=Math.sin(b);v=Math.sin(v*b)/M,o=Math.sin(o*b)/M,l=l*v+d*o,c=c*v+p*o,h=h*v+f*o,u=u*v+x*o}else{l=l*v+d*o,c=c*v+p*o,h=h*v+f*o,u=u*v+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-o*p,t[e+2]=c*f+h*p+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),p=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jl.copy(this).projectOnVector(t),this.sub(Jl)}reflect(t){return this.sub(Jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new P,iu=new ui,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],x=n[0],m=n[3],v=n[6],b=n[1],M=n[4],_=n[7],A=n[2],S=n[5],y=n[8];return r[0]=a*x+o*b+l*A,r[3]=a*m+o*M+l*S,r[6]=a*v+o*_+l*y,r[1]=c*x+h*b+u*A,r[4]=c*m+h*M+u*S,r[7]=c*v+h*_+u*y,r[2]=d*x+p*b+f*A,r[5]=d*m+p*M+f*S,r[8]=d*v+p*_+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jl=new Gt,nu=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function op(){let s={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(n.r=Tn(n.r),n.g=Tn(n.g),n.b=Tn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(n.r=Ds(n.r),n.g=Ds(n.g),n.b=Ds(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ki?yr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ls]:{primaries:t,whitePoint:i,transfer:yr,toXYZ:nu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:he,toXYZ:nu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),s}var ee=op();function Tn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_s===void 0&&(_s=Mr("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=_s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Tn(e[i]/255)*255):e[i]=Tn(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lp=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ql(n[a].image)):r.push(Ql(n[a]))}else r=Ql(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ql(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var cp=0,tc=new P,vi=class s extends on{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=sn,n=sn,r=pe,a=Yi,o=Ce,l=Ne,c=s.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=$n(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=Hc;vi.DEFAULT_ANISOTROPY=1;var re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(p+1)/2,A=(v+1)/2,S=(h+d)/4,y=(u+x)/4,T=(f+m)/4;return M>_&&M>A?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=S/i,r=y/i):_>A?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=S/n,r=T/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=y/r,n=T/r),this.set(i,n,r,e),this}let b=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-f)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends on{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new vi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},we=class extends Va{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},cs=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ge,this.minFilter=ge,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ge,this.minFilter=ge,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,p,f,x,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,p,f,x,m){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=n,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=x,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hp,t,up)}lookAt(t,e,i){let n=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Nn.crossVectors(i,wi),Nn.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Nn.crossVectors(i,wi)),Nn.normalize(),ra.crossVectors(wi,Nn),n[0]=Nn.x,n[4]=ra.x,n[8]=wi.x,n[1]=Nn.y,n[5]=ra.y,n[9]=wi.y,n[2]=Nn.z,n[6]=ra.z,n[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],x=i[6],m=i[10],v=i[14],b=i[3],M=i[7],_=i[11],A=i[15],S=n[0],y=n[4],T=n[8],L=n[12],C=n[1],O=n[5],k=n[9],D=n[13],B=n[2],W=n[6],J=n[10],z=n[14],et=n[3],X=n[7],tt=n[11],_t=n[15];return r[0]=a*S+o*C+l*B+c*et,r[4]=a*y+o*O+l*W+c*X,r[8]=a*T+o*k+l*J+c*tt,r[12]=a*L+o*D+l*z+c*_t,r[1]=h*S+u*C+d*B+p*et,r[5]=h*y+u*O+d*W+p*X,r[9]=h*T+u*k+d*J+p*tt,r[13]=h*L+u*D+d*z+p*_t,r[2]=f*S+x*C+m*B+v*et,r[6]=f*y+x*O+m*W+v*X,r[10]=f*T+x*k+m*J+v*tt,r[14]=f*L+x*D+m*z+v*_t,r[3]=b*S+M*C+_*B+A*et,r[7]=b*y+M*O+_*W+A*X,r[11]=b*T+M*k+_*J+A*tt,r[15]=b*L+M*D+_*z+A*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],m=t[11],v=t[15],b=l*p-c*d,M=o*p-c*u,_=o*d-l*u,A=a*p-c*h,S=a*d-l*h,y=a*u-o*h;return e*(x*b-m*M+v*_)-i*(f*b-m*A+v*S)+n*(f*M-x*A+v*y)-r*(f*_-x*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],m=t[14],v=t[15],b=e*o-i*a,M=e*l-n*a,_=e*c-r*a,A=i*l-n*o,S=i*c-r*o,y=n*c-r*l,T=h*x-u*f,L=h*m-d*f,C=h*v-p*f,O=u*m-d*x,k=u*v-p*x,D=d*v-p*m,B=b*D-M*k+_*O+A*C-S*L+y*T;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return t[0]=(o*D-l*k+c*O)*W,t[1]=(n*k-i*D-r*O)*W,t[2]=(x*y-m*S+v*A)*W,t[3]=(d*S-u*y-p*A)*W,t[4]=(l*C-a*D-c*L)*W,t[5]=(e*D-n*C+r*L)*W,t[6]=(m*_-f*y-v*M)*W,t[7]=(h*y-d*_+p*M)*W,t[8]=(a*k-o*C+c*T)*W,t[9]=(i*C-e*k-r*T)*W,t[10]=(f*S-x*_+v*b)*W,t[11]=(u*_-h*S-p*b)*W,t[12]=(o*L-a*O-l*T)*W,t[13]=(e*O-i*L+n*T)*W,t[14]=(x*M-f*A-m*b)*W,t[15]=(h*A-u*M+d*b)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,x=a*h,m=a*u,v=o*u,b=l*c,M=l*h,_=l*u,A=i.x,S=i.y,y=i.z;return n[0]=(1-(x+v))*A,n[1]=(p+_)*A,n[2]=(f-M)*A,n[3]=0,n[4]=(p-_)*S,n[5]=(1-(d+v))*S,n[6]=(m+b)*S,n[7]=0,n[8]=(f+M)*y,n[9]=(m-b)*y,n[10]=(1-(d+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ms.set(n[0],n[1],n[2]).length(),o=Ms.set(n[4],n[5],n[6]).length(),l=Ms.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Vi.copy(this);let c=1/a,h=1/o,u=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,e.setFromRotationMatrix(Vi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ni,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===Ni)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_r)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ni,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===Ni)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===_r)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ms=new P,Vi=new $t,hp=new P(0,0,0),up=new P(1,1,1),Nn=new P,ra=new P,wi=new P,ru=new $t,au=new ui,On=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dp=0,ou=new P,bs=new ui,Mn=new $t,aa=new P,lr=new P,fp=new P,pp=new ui,lu=new P(1,0,0),cu=new P(0,1,0),hu=new P(0,0,1),uu={type:"added"},mp={type:"removed"},Ss={type:"childadded",child:null},ec={type:"childremoved",child:null},ic=!0,nc=!0,ln=class s extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new On,i=new ui,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $t},normalMatrix:{value:new Gt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?aa.copy(t):aa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(lr,aa,this.up):Mn.lookAt(aa,lr,this.up),this.quaternion.setFromRotationMatrix(Mn),n&&(Mn.extractRotation(n.matrixWorld),bs.setFromRotationMatrix(Mn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mp),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=t}};ln.DEFAULT_UP=new P(0,1,0);var le=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),v=this._getHandJoint(c,x);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},ns={h:0,s:0,l:0};function sc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=Qc(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=sc(a,r,t+1/3),this.g=sc(a,r,t),this.b=sc(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=fd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return ee.workingToColorSpace(ii.copy(this),t),Math.round(Kt(ii.r*255,0,255))*65536+Math.round(Kt(ii.g*255,0,255))*256+Math.round(Kt(ii.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(ii.copy(this),e);let i=ii.r,n=ii.g,r=ii.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=hi){ee.workingToColorSpace(ii.copy(this),t);let e=ii.r,i=ii.g,n=ii.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(ns),Wi.s===0&&(Wi.h=ns.h),ns.s===0&&(ns.h=Wi.h);let i=mr(Wi.h,ns.h,e),n=mr(Wi.s,ns.s,e),r=mr(Wi.l,ns.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Ht;Ht.NAMES=fd;var kn=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new P,bn=new P,rc=new P,Sn=new P,ws=new P,Es=new P,du=new P,ac=new P,oc=new P,lc=new P,cc=new re,hc=new re,uc=new re,Sr=class s{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),qi.subVectors(t,e),n.cross(qi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){qi.subVectors(n,e),bn.subVectors(i,e),rc.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(bn),l=qi.dot(rc),c=bn.dot(bn),h=bn.dot(rc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,i),uc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(cc,r.x),a.addScaledVector(hc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(t,e,i,n){return qi.subVectors(i,e),bn.subVectors(t,e),qi.cross(bn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),qi.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ws.subVectors(n,i),Es.subVectors(r,i),ac.subVectors(t,i);let l=ws.dot(ac),c=Es.dot(ac);if(l<=0&&c<=0)return e.copy(i);oc.subVectors(t,n);let h=ws.dot(oc),u=Es.dot(oc);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ws,a);lc.subVectors(t,r);let p=ws.dot(lc),f=Es.dot(lc);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Es,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return du.subVectors(r,n),o=(u-h)/(u-h+(p-f)),e.copy(n).addScaledVector(du,o);let v=1/(m+x+d);return a=x*v,o=d*v,e.copy(i).addScaledVector(ws,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$i):$i.fromBufferAttribute(r,a),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(cr),la.subVectors(this.max,cr),Ts.subVectors(t.a,cr),As.subVectors(t.b,cr),Rs.subVectors(t.c,cr),!dc(vp,Ts,As,Rs,la)))return!1;Dn.subVectors(As,Ts),Un.subVectors(Rs,As),ss.subVectors(Ts,Rs);let e=[0,-Dn.z,Dn.y,0,-Un.z,Un.y,0,-ss.z,ss.y,Dn.z,0,-Dn.x,Un.z,0,-Un.x,ss.z,0,-ss.x,-Dn.y,Dn.x,0,-Un.y,Un.x,0,-ss.y,ss.x,0];return dc(e,Ts,As,Rs,la)?(ca.crossVectors(Dn,Un),e=[ca.x,ca.y,ca.z],dc(e,Ts,As,Rs,la)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wn=[new P,new P,new P,new P,new P,new P,new P,new P],$i=new P,oa=new cn,Ts=new P,As=new P,Rs=new P,Dn=new P,Un=new P,ss=new P,cr=new P,la=new P,ca=new P,rs=new P,vp=[1,0,0,0,1,0,0,0,1];function dc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){rs.fromArray(s,r);let o=n.x*Math.abs(rs.x)+n.y*Math.abs(rs.y)+n.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new P,ha=new Mt,xp=0,It=class extends on{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jc,this.updateRanges=[],this.gpuType=Xe,this.version=0,this._normalizationScale=t!==void 0?jo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):th(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eh(t,this.array)}};var wr=class extends It{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Er=class extends It{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Le=class extends It{constructor(t,e,i){super(new Float32Array(t),e,i)}},yp=new cn,hr=new P,fc=new P,Bn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(hr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(fc)),this.expandByPoint(hr.copy(t.center).sub(fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_p=0,Li=new $t,pc=new ln,Cs=new P,Ei=new cn,ur=new cn,en=new P,ua=new P,da=new P,Ee=class s extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vf(t)?Er:wr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(ua.addVectors(this.boundingBox.min,Ei.min),da.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(ua),this.boundingBox.expandByPoint(da)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(ua.addVectors(Ei.min,ur.min),da.addVectors(Ei.max,ur.max),Ei.expandByPoint(ua),Ei.expandByPoint(da)):(Ei.expandByPoint(ur.min),Ei.expandByPoint(ur.max))}Ei.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(t,c),en.add(Cs)),n=Math.max(n,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new It(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new P,l[L]=new P;let h=new P,u=new P,d=new P,p=new Mt,f=new Mt,x=new Mt,m=new P,v=new P;function b(L,C,O){c[L]=c[C]=c[O]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,O),p.fromBufferAttribute(r,L),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,O),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let k=1/(f.x*x.y-x.x*f.y);isFinite(k)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(k),v.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(k),o[L].add(m),o[C].add(m),o[O].add(m),l[L].add(v),l[C].add(v),l[O].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,C=M.length;L<C;++L){let O=M[L],k=O.start,D=O.count;for(let B=k,W=Math.min(t.count,k+D);B<W;B+=3)b(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new P,A=new P,S=new P,y=new P;function T(L){S.fromBufferAttribute(n,L),y.copy(S);let C=o[L];_.copy(C),_.sub(S.multiplyScalar(S.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),A.crossVectors(y,C);let k=A.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,k)}for(let L=0,C=i.count;L<C;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new It(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let v=0;v<h;v++)d[f++]=c[p++]}return new It(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function fu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$n()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ci=new P,zs=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?jo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyMatrix4(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.applyNormalMatrix(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ci.fromBufferAttribute(this,e),ci.transformDirection(t),this.setXYZ(e,ci.x,ci.y,ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new It(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):th(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eh(t,this.data.array)}},mc=new P,Mp=new P,bp=new Gt,Xi=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=mc.subVectors(i,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(mc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bp.getNormalMatrix(t),n=this.coplanarPoint(mc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sp=0,hs=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Ys,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var En=new P,gc=new P,fa=new P,pa=new P,Tr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){gc.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(gc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fa),o=pa.dot(this.direction),l=-pa.dot(fa),c=pa.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(gc).addScaledVector(fa,d),p}intersectSphere(t,e){if(t.radius<0)return null;En.subVectors(t.center,this.origin);let i=En.dot(this.direction),n=En.dot(En)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,x=e.y-a.y,m=e.z-a.z,v=i.x-a.x,b=i.y-a.y,M=i.z-a.z,_=Math.abs(l),A=Math.abs(c),S=Math.abs(h),y,T,L,C,O,k,D,B,W,J,z,et;if(_>=A&&_>=S?(L=l,k=u,W=f,et=v,l>=0?(y=c,T=h,C=d,O=p,D=x,B=m,J=b,z=M):(y=h,T=c,C=p,O=d,D=m,B=x,J=M,z=b)):A>=S?(L=c,k=d,W=x,et=b,c>=0?(y=h,T=l,C=p,O=u,D=m,B=f,J=M,z=v):(y=l,T=h,C=u,O=p,D=f,B=m,J=v,z=M)):(L=h,k=p,W=m,et=M,h>=0?(y=l,T=c,C=u,O=d,D=f,B=x,J=v,z=b):(y=c,T=l,C=d,O=u,D=x,B=f,J=b,z=v)),L===0)return null;let X=y/L,tt=T/L,_t=1/L,bt=C-X*k,Jt=O-tt*k,j=D-X*W,vt=B-tt*W,wt=J-X*et,Lt=z-tt*et,xt=wt*vt-Lt*j,Vt=bt*Lt-Jt*wt,Fe=j*Jt-vt*bt;if(n){if(xt<0||Vt<0||Fe<0)return null}else if((xt<0||Vt<0||Fe<0)&&(xt>0||Vt>0||Fe>0))return null;let Ut=xt+Vt+Fe;if(Ut===0)return null;let de=_t*(xt*k+Vt*W+Fe*et);return(Ut>0?de<0:de>0)?null:this.at(de/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$a=class extends hs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new $t,as=new Tr,ma=new Bn,mu=new P,ga=new P,va=new P,xa=new P,gu=new P,vu=new P,xu=new P,ya=new Mt,_a=new Mt,Ma=new Mt,vc=new re,ba=new re,yu=new P,Sa=new P,kt=class extends ln{constructor(t=new Ee,e=new $a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ba.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(vc.fromBufferAttribute(a[c],e),o?ba.addScaledVector(vc,u):ba.addScaledVector(vc.sub(i),u))}i.add(ba)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(ma.containsPoint(as.origin)===!1&&(as.intersectSphere(ma,mu)===null||as.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),as.copy(t.ray).applyMatrix4(pu),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],v=a[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,A=M;_<A;_+=3){let S=o.getX(_),y=o.getX(_+1),T=o.getX(_+2);n=wa(this,v,t,i,c,h,u,S,y,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,v=x;m<v;m+=3){let b=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);n=wa(this,a,t,i,c,h,u,b,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],v=a[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,A=M;_<A;_+=3){let S=_,y=_+1,T=_+2;n=wa(this,v,t,i,c,h,u,S,y,T),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,v=x;m<v;m+=3){let b=m,M=m+1,_=m+2;n=wa(this,a,t,i,c,h,u,b,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function wp(s,t,e,i,n,r,a,o){let l;if(t.side===fi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===hn,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:s}}function wa(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,ga),s.getVertexAttribute("position",l,va),s.getVertexAttribute("position",c,xa);let h=wp(s,t,e,i,ga,va,xa,yu);if(h){let u=new P;Sr.getBarycoord(yu,ga,va,xa,u),n&&(s.getVertexAttribute("uv",o,ya),s.getVertexAttribute("uv",l,_a),s.getVertexAttribute("uv",c,Ma),h.uv=new Mt().addScaledVector(ya,u.x).addScaledVector(_a,u.y).addScaledVector(Ma,u.z)),r&&(s.getVertexAttribute("uv1",o,ya),s.getVertexAttribute("uv1",l,_a),s.getVertexAttribute("uv1",c,Ma),h.uv1=new Mt().addScaledVector(ya,u.x).addScaledVector(_a,u.y).addScaledVector(Ma,u.z)),a&&(s.getVertexAttribute("normal",o,gu),s.getVertexAttribute("normal",l,vu),s.getVertexAttribute("normal",c,xu),h.normal=new P().addScaledVector(gu,u.x).addScaledVector(vu,u.y).addScaledVector(xu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Sr.getNormal(ga,va,xa,d.normal),h.face=d,h.barycoord=u}return h}var xi=class extends vi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ge,h=ge,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class extends It{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ps=new $t,_u=new $t,Ea=[],Mu=new cn,Ep=new $t,dr=new kt,fr=new Bn,si=class extends kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $e(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),Mu.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ps),fr.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(i),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ps),_u.multiplyMatrices(i,Ps),dr.matrixWorld=_u,dr.raycast(t,Ea);for(let a=0,o=Ea.length;a<o;a++){let l=Ea[a];l.instanceId=r,l.object=this,e.push(l)}Ea.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $e(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(n*this.count),n,this.count,Js,Xe));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new Bn,Tp=new Mt(.5,.5),Ta=new P,us=class{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,r=new Xi,a=new Xi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],x=r[9],m=r[10],v=r[11],b=r[12],M=r[13],_=r[14],A=r[15];if(n[0].setComponents(c-a,p-h,v-f,A-b).normalize(),n[1].setComponents(c+a,p+h,v+f,A+b).normalize(),n[2].setComponents(c+o,p+u,v+x,A+M).normalize(),n[3].setComponents(c-o,p-u,v-x,A-M).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(c-l,p-d,v-m,A-_).normalize();else if(n[4].setComponents(c-l,p-d,v-m,A-_).normalize(),e===Ni)n[5].setComponents(c+l,p+d,v+m,A+_).normalize();else if(e===_r)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Tp.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ta.x=n.normal.x>0?t.max.x:t.min.x,Ta.y=n.normal.y>0?t.max.y:t.min.y,Ta.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new $t,Xa=class s{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new us),i[n].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new us),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ar=class extends vi{constructor(t=[],e=Cn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Di=class extends vi{constructor(t,e,i=yi,n,r,a,o=ge,l=ge,c,h=an,u=1){if(h!==an&&h!==dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends Di{constructor(t,e=yi,i=Cn,n,r,a=ge,o=ge,l,c=an){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cr=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vs=class s extends Ee{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2));function f(x,m,v,b,M,_,A,S,y,T,L){let C=_/y,O=A/T,k=_/2,D=A/2,B=S/2,W=y+1,J=T+1,z=0,et=0,X=new P;for(let tt=0;tt<J;tt++){let _t=tt*O-D;for(let bt=0;bt<W;bt++){let Jt=bt*C-k;X[x]=Jt*b,X[m]=_t*M,X[v]=B,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[v]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(bt/y),u.push(1-tt/T),z+=1}}for(let tt=0;tt<T;tt++)for(let _t=0;_t<y;_t++){let bt=d+_t+W*tt,Jt=d+_t+W*(tt+1),j=d+(_t+1)+W*(tt+1),vt=d+(_t+1)+W*tt;l.push(bt,Jt,vt),l.push(Jt,j,vt),et+=6}o.addGroup(p,et,L),p+=et,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Pr=class s extends Ee{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],m=i/2,v=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(p,2));function b(){let _=new P,A=new P,S=0,y=(e-t)/i;for(let T=0;T<=r;T++){let L=[],C=T/r,O=C*(e-t)+t;for(let k=0;k<=n;k++){let D=k/n,B=D*l+o,W=Math.sin(B),J=Math.cos(B);A.x=O*W,A.y=-C*i+m,A.z=O*J,u.push(A.x,A.y,A.z),_.set(W,y,J).normalize(),d.push(_.x,_.y,_.z),p.push(D,1-C),L.push(f++)}x.push(L)}for(let T=0;T<n;T++)for(let L=0;L<r;L++){let C=x[L][T],O=x[L+1][T],k=x[L+1][T+1],D=x[L][T+1];(t>0||L!==0)&&(h.push(C,O,D),S+=3),(e>0||L!==r-1)&&(h.push(O,k,D),S+=3)}c.addGroup(v,S,0),v+=S}function M(_){let A=f,S=new Mt,y=new P,T=0,L=_===!0?t:e,C=_===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,m*C,0),d.push(0,C,0),p.push(.5,.5),f++;let O=f;for(let k=0;k<=n;k++){let B=k/n*l+o,W=Math.cos(B),J=Math.sin(B);y.x=L*J,y.y=m*C,y.z=L*W,u.push(y.x,y.y,y.z),d.push(0,C,0),S.x=W*.5+.5,S.y=J*.5*C+.5,p.push(S.x,S.y),f++}for(let k=0;k<n;k++){let D=A+k,B=O+k;_===!0?h.push(B,B+1,D):h.push(B+1,B,D),T+=3}c.addGroup(v,T,_===!0?1:2),v+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,p=(a-h)/d;return(n+p)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,n=[],r=[],a=[],o=new P,l=new $t;for(let p=0;p<=t;p++){let f=p/t;n[p]=this.getTangentAt(f,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Kt(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos(Kt(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends Ui{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ya=class extends Ir{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Su=new P,wu=new P,xc=new ih,yc=new ih,_c=new ih,Ws=class extends Ui{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new P){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(wu.subVectors(n[0],n[1]).add(n[0]),c=wu);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Su.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),xc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,x,m),yc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,x,m),_c.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_c.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(xc.calc(l),yc.calc(l),_c.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eu(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Ap(s,t){let e=1-s;return e*e*t}function Rp(s,t){return 2*(1-s)*s*t}function Cp(s,t){return s*s*t}function gr(s,t,e,i){return Ap(s,t)+Rp(s,e)+Cp(s,i)}function Pp(s,t){let e=1-s;return e*e*e*t}function Ip(s,t){let e=1-s;return 3*e*e*s*t}function Lp(s,t){return 3*(1-s)*s*s*t}function Np(s,t){return s*s*s*t}function vr(s,t,e,i,n){return Pp(s,t)+Ip(s,e)+Lp(s,i)+Np(s,n)}var Ka=class extends Ui{constructor(t=new Mt,e=new Mt,i=new Mt,n=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Mt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vr(t,n.x,r.x,a.x,o.x),vr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends Ui{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vr(t,n.x,r.x,a.x,o.x),vr(t,n.y,r.y,a.y,o.y),vr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ja=class extends Ui{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Ui{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Ui{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(gr(t,n.x,r.x,a.x),gr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends Ui{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(gr(t,n.x,r.x,a.x),gr(t,n.y,r.y,a.y),gr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Eu(o,l.x,c.x,h.x,u.x),Eu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Mt().fromArray(n))}return this}},Dp=Object.freeze({__proto__:null,ArcCurve:Ya,CatmullRomCurve3:Ws,CubicBezierCurve:Ka,CubicBezierCurve3:Za,EllipseCurve:Ir,LineCurve:Ja,LineCurve3:ja,QuadraticBezierCurve:Qa,QuadraticBezierCurve3:Lr,SplineCurve:to});var ds=class s extends Ee{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,p=[],f=[],x=[],m=[];for(let v=0;v<h;v++){let b=v*d-a;for(let M=0;M<c;M++){let _=M*u-r;f.push(_,-b,0),x.push(0,0,1),m.push(M/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let b=0;b<o;b++){let M=b+c*v,_=b+c*(v+1),A=b+1+c*(v+1),S=b+1+c*v;p.push(M,_,S),p.push(_,A,S)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Nr=class s extends Ee{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,p=[],f=[],x=[],m=[];for(let v=0;v<=i;v++){let b=[],M=v/i,_=a+M*o,A=t*Math.cos(_),S=Math.sqrt(t*t-A*A),y=0;v===0&&a===0?y=.5/e:v===i&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let L=T/e,C=n+L*r;u.x=-S*Math.cos(C),u.y=A,u.z=S*Math.sin(C),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(L+y,1-M),b.push(c++)}h.push(b)}for(let v=0;v<i;v++)for(let b=0;b<e;b++){let M=h[v][b+1],_=h[v][b],A=h[v+1][b],S=h[v+1][b+1];(v!==0||a>0)&&p.push(M,_,S),(v!==i-1||l<Math.PI)&&p.push(_,A,S)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(x,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class s extends Ee{constructor(t=new Lr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new Mt,h=new P,u=[],d=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(p,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),v()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],A=a.binormals[M];for(let S=0;S<=n;S++){let y=S/n*Math.PI*2,T=Math.sin(y),L=-Math.cos(y);l.x=L*_.x+T*A.x,l.y=L*_.y+T*A.y,l.z=L*_.z+T*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function v(){for(let M=1;M<=e;M++)for(let _=1;_<=n;_++){let A=(n+1)*(M-1)+(_-1),S=(n+1)*M+(_-1),y=(n+1)*M+_,T=(n+1)*(M-1)+_;f.push(A,S,T),f.push(S,y,T)}}function b(){for(let M=0;M<=e;M++)for(let _=0;_<=n;_++)c.x=M/e,c.y=_/n,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Dp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ms(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Tu(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Tu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ri(s){let t={};for(let e=0;e<s.length;e++){let i=ms(s[e]);for(let n in i)t[n]=i[n]}return t}function Tu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Up(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var pd={clone:ms,merge:ri},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends hs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(n.value);break;case"v2":this.uniforms[i].value=new Mt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new P().fromArray(n.value);break;case"v4":this.uniforms[i].value=new re().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hn=class extends Xt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var eo=class extends hs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},io=class extends hs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Aa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Gn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},no=class extends Gn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sc:r=t,o=2*e-i;break;case wc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:a=t,l=2*i-e;break;case wc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),x=f*f,m=x*f,v=-d*m+2*d*x-d*f,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,M=(-1-p)*m+(1.5+p)*x+.5*f,_=p*m-p*x;for(let A=0;A!==o;++A)r[A]=v*a[h+A]+b*a[c+A]+M*a[l+A]+_*a[u+A];return r}},so=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ro=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ao=class extends Gn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(n-e),x=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*f;return r}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let x=a[c+f],m=a[l+f],v=p*d+f*2,b=u[v],M=u[v+1],_=t*d+f*2,A=h[_],S=h[_+1],y=Bp(i,e,b,A,n);r[f]=md(y,x,M,S,m)}return r}};function md(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function kp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Bp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=md(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=kp(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Aa(t.settings)&&(i.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ao(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break;case Mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Ia;case this.InterpolantFactoryMethodBezier:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Aa(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Aa(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&qf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ia,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Aa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Au(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Ru(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Ga;var zn=class extends Ti{constructor(t,e,i){super(t,e,i)}};zn.prototype.ValueTypeName="bool";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=xr;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};oo.prototype.ValueTypeName="color";var lo=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};lo.prototype.ValueTypeName="number";var co=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ur=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Vn=class extends Ti{constructor(t,e,i){super(t,e,i)}};Vn.prototype.ValueTypeName="string";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=xr;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};ho.prototype.ValueTypeName="vector";var uo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new uo,fo=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ra=new P,Ca=new ui,nn=new P,An=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Ca,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ra,Ca,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,nn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Fn=new P,Cu=new Mt,Pu=new Mt,ni=class extends An{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Pu),e.subVectors(Pu,Cu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qs=class extends An{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var di=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Fr=class extends qa{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ls=-90,Ns=1,$s=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ni(Ls,Ns,t,e);n.layers=this.layers,this.add(n);let r=new ni(Ls,Ns,t,e);r.layers=this.layers,this.add(r);let a=new ni(Ls,Ns,t,e);a.layers=this.layers,this.add(a);let o=new ni(Ls,Ns,t,e);o.layers=this.layers,this.add(o);let l=new ni(Ls,Ns,t,e);l.layers=this.layers,this.add(l);let c=new ni(Ls,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},po=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sh="\\[\\]\\.:\\/",Hp=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Gp="[^"+sh.replace("\\.","")+"]",zp=/((?:WC+[\/:])*)/.source.replace("WC",rh),Vp=/(WCOD+)?/.source.replace("WCOD",Gp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),$p=new RegExp("^"+zp+Vp+Wp+qp+"$"),Xp=["material","materials","bones","map"],Pa=["__proto__","constructor","prototype"],Ec=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hp,"")}static parseTrackName(t){let e=$p.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Xp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pa.includes(i)||Pa.includes(e.objectIndex)||Pa.includes(n)||Pa.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Ec;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var Iu=new $t,Or=class{constructor(t,e,i=0,n=1/0){this.ray=new Tr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Nt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Iu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Iu),this}intersectObject(t,e=!0,i=[]){return Tc(t,this,i,e),i.sort(Lu),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Tc(t[n],this,i,e);return i.sort(Lu),i}};function Lu(s,t){return s.distance-t.distance}function Tc(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Tc(r[a],t,e,!0)}}var Ac=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function ah(s,t,e,i){let n=Yp(i);switch(e){case $c:return s*t;case Js:return s*t/n.components*n.byteLength;case yo:return s*t/n.components*n.byteLength;case fn:return s*t*2/n.components*n.byteLength;case _o:return s*t*2/n.components*n.byteLength;case Xc:return s*t*3/n.components*n.byteLength;case Ce:return s*t*4/n.components*n.byteLength;case Mo:return s*t*4/n.components*n.byteLength;case zr:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case So:case Eo:return Math.max(s,16)*Math.max(t,8)/4;case bo:case wo:return Math.max(s,8)*Math.max(t,8)/2;case To:case Ao:case Co:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ro:case $r:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Do:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Wo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $o:case Xo:case Yo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ko:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xr:case Jo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yp(s){switch(s){case Ne:case zc:return{byteLength:1,components:1};case Zs:case Vc:case pi:return{byteLength:2,components:1};case vo:case xo:return{byteLength:2,components:4};case yi:case go:case Xe:return{byteLength:4,components:1};case Wc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Zp(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let p=0;for(let f=1;f<d.length;f++){let x=d[p],m=d[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,x=d.length;f<x;f++){let m=d[f];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,um=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Mm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,zm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ym=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Km=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,a0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,U0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,q0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ng=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,rg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Mg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Eg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Jp,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:tm,alphatest_fragment:em,alphatest_pars_fragment:im,aomap_fragment:nm,aomap_pars_fragment:sm,batching_pars_vertex:rm,batching_vertex:am,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:dm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:vm,color_pars_vertex:xm,color_vertex:ym,common:_m,defaultnormal_vertex:Mm,displacementmap_pars_vertex:bm,displacementmap_vertex:Sm,emissivemap_fragment:wm,emissivemap_pars_fragment:Em,colorspace_fragment:Tm,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Pm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:zm,envmap_vertex:Lm,fog_vertex:Nm,fog_pars_vertex:Dm,fog_fragment:Um,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:km,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Gm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Wm,lights_phong_fragment:qm,lights_phong_pars_fragment:$m,lights_physical_fragment:Xm,lights_physical_pars_fragment:Ym,lights_fragment_begin:Km,lights_fragment_maps:Zm,lights_fragment_end:Jm,lightprobes_pars_fragment:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:i0,map_fragment:n0,map_pars_fragment:s0,map_particle_fragment:r0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:d0,morphtarget_vertex:f0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:v0,normal_vertex:x0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:S0,opaque_fragment:w0,packing:E0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:N0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:k0,skinnormal_vertex:B0,specularmap_fragment:H0,specularmap_pars_fragment:G0,tonemapping_fragment:z0,tonemapping_pars_fragment:V0,transmission_fragment:W0,transmission_pars_fragment:q0,uv_pars_fragment:$0,uv_pars_vertex:X0,uv_vertex:Y0,worldpos_vertex:K0,background_vert:Z0,background_frag:J0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:tg,cube_frag:eg,depth_vert:ig,depth_frag:ng,distance_vert:sg,distance_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:dg,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:vg,meshphong_vert:xg,meshphong_frag:yg,meshphysical_vert:_g,meshphysical_frag:Mg,meshtoon_vert:bg,meshtoon_frag:Sg,points_vert:wg,points_frag:Eg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Rg,sprite_frag:Cg},Jr=class extends we{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ar(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Vs(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fi,blending:fs});r.uniforms.tEquirect.value=e;let a=new kt(n,r),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=pe),new $s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},el=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $s(1,10,null),this._boxMesh=new kt(new Vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Cn||t.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=xd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function il(s,t,e){return new Jr(s,{minFilter:Yi,generateMipmaps:t,type:pi,colorSpace:ls,depthBuffer:e})}function Qs(s,t,e){return new Xt({name:s,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:fi,blending:fs,depthTest:!1,depthWrite:!1})}function vd(s){return Qs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function xd(s){return Qs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pg=256,yd=256,Ig=512,ch=class{constructor(t){this._cubeMapGenerator=new el(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Yr(6/r),16),Pg),o=Math.min(2*a,yd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=il(a,!1,!1),i.texture.minFilter=pe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Lg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Cn||t.mapping===qn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yr(n),yd),Ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Lg(){return Qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var gt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},mn={basic:{uniforms:ri([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ri([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ri([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ri([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ri([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ri([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ri([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ri([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ri([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ri([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ri([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:ri([gt.common,gt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:ri([gt.lights,gt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};mn.physical={uniforms:ri([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Qo={r:0,b:0,g:0},Ng=new $t,Bd=new Gt;Bd.set(-1,0,0,0,1,0,0,0,1);function Dg(s,t,e,i,n,r){let a=new Ht(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let y=S.mapping;(y===Cn||y===qn||y===Hr||y===Gr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,y=p.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(A,y));let T=A.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==T){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;f===null&&(f=new ch(s)),y.renderTarget=f.fromTexture(S,T,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=T}return y.renderTarget.texture}function v(A){let S=!1,y=x(A);y===null?M(a,o):y&&y.isColor&&(M(y,1),S=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(A,S){let y=x(S);y&&y.isCubeTexture?(c===void 0&&(c=new kt(new Vs(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ms(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bd),c.material.toneMapped=ee.getTransfer(y.colorSpace)!==he,(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new kt(new ds(2,2),new Xt({name:"BackgroundMaterial",uniforms:ms(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ee.getTransfer(y.colorSpace)!==he,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,S){A.getRGB(Qo,nh(s)),e.buffers.color.setClear(Qo.r,Qo.g,Qo.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:v,addToRenderList:b,dispose:_}}function Ug(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(O,k,D,B,W){let J=!1,z=u(O,B,D,k);r!==z&&(r=z,c(r.object)),J=p(O,B,D,W),J&&f(O,B,D,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(O,k,D,B),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(O){return s.bindVertexArray(O)}function h(O){return s.deleteVertexArray(O)}function u(O,k,D,B){let W=B.wireframe===!0,J=i[k.id];J===void 0&&(J={},i[k.id]=J);let z=O.isInstancedMesh===!0?O.id:0,et=J[z];et===void 0&&(et={},J[z]=et);let X=et[D.id];X===void 0&&(X={},et[D.id]=X);let tt=X[W];return tt===void 0&&(tt=d(l()),X[W]=tt),tt}function d(O){let k=[],D=[],B=[];for(let W=0;W<e;W++)k[W]=0,D[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:B,object:O,attributes:{},index:null}}function p(O,k,D,B){let W=r.attributes,J=k.attributes,z=0,et=D.getAttributes();for(let X in et)if(et[X].location>=0){let _t=W[X],bt=J[X];if(bt===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(bt=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(bt=O.instanceColor)),_t===void 0||_t.attribute!==bt||bt&&_t.data!==bt.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function f(O,k,D,B){let W={},J=k.attributes,z=0,et=D.getAttributes();for(let X in et)if(et[X].location>=0){let _t=J[X];_t===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(_t=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(_t=O.instanceColor));let bt={};bt.attribute=_t,_t&&_t.data&&(bt.data=_t.data),W[X]=bt,z++}r.attributes=W,r.attributesNum=z,r.index=B}function x(){let O=r.newAttributes;for(let k=0,D=O.length;k<D;k++)O[k]=0}function m(O){v(O,0)}function v(O,k){let D=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;D[O]=1,B[O]===0&&(s.enableVertexAttribArray(O),B[O]=1),W[O]!==k&&(s.vertexAttribDivisor(O,k),W[O]=k)}function b(){let O=r.newAttributes,k=r.enabledAttributes;for(let D=0,B=k.length;D<B;D++)k[D]!==O[D]&&(s.disableVertexAttribArray(D),k[D]=0)}function M(O,k,D,B,W,J,z){z===!0?s.vertexAttribIPointer(O,k,D,W,J):s.vertexAttribPointer(O,k,D,B,W,J)}function _(O,k,D,B){x();let W=B.attributes,J=D.getAttributes(),z=k.defaultAttributeValues;for(let et in J){let X=J[et];if(X.location>=0){let tt=W[et];if(tt===void 0&&(et==="instanceMatrix"&&O.instanceMatrix&&(tt=O.instanceMatrix),et==="instanceColor"&&O.instanceColor&&(tt=O.instanceColor)),tt!==void 0){let _t=tt.normalized,bt=tt.itemSize,Jt=t.get(tt);if(Jt===void 0)continue;let j=Jt.buffer,vt=Jt.type,wt=Jt.bytesPerElement,Lt=vt===s.INT||vt===s.UNSIGNED_INT||tt.gpuType===go;if(tt.isInterleavedBufferAttribute){let xt=tt.data,Vt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Fe=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ut=0;Ut<X.locationSize;Ut++)v(X.location+Ut,xt.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)m(X.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Ut=0;Ut<X.locationSize;Ut++)M(X.location+Ut,bt/X.locationSize,vt,_t,Vt*wt,(Fe+bt/X.locationSize*Ut)*wt,Lt)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)v(X.location+xt,tt.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let xt=0;xt<X.locationSize;xt++)M(X.location+xt,bt/X.locationSize,vt,_t,bt*wt,bt/X.locationSize*xt*wt,Lt)}}else if(z!==void 0){let _t=z[et];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(X.location,_t);break;case 3:s.vertexAttrib3fv(X.location,_t);break;case 4:s.vertexAttrib4fv(X.location,_t);break;default:s.vertexAttrib1fv(X.location,_t)}}}}b()}function A(){L();for(let O in i){let k=i[O];for(let D in k){let B=k[D];for(let W in B){let J=B[W];for(let z in J)h(J[z].object),delete J[z];delete B[W]}}delete i[O]}}function S(O){if(i[O.id]===void 0)return;let k=i[O.id];for(let D in k){let B=k[D];for(let W in B){let J=B[W];for(let z in J)h(J[z].object),delete J[z];delete B[W]}}delete i[O.id]}function y(O){for(let k in i){let D=i[k];for(let B in D){let W=D[B];if(W[O.id]===void 0)continue;let J=W[O.id];for(let z in J)h(J[z].object),delete J[z];delete W[O.id]}}}function T(O){for(let k in i){let D=i[k],B=O.isInstancedMesh===!0?O.id:0,W=D[B];if(W!==void 0){for(let J in W){let z=W[J];for(let et in z)h(z[et].object),delete z[et];delete W[J]}delete D[B],Object.keys(D).length===0&&delete i[k]}}}function L(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Fg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Og(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Ce&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Ne&&y!==Xe&&!T&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,maxSamples:A,samples:S}}function kg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Xi,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,v=s.get(u);if(!n||f===null||f.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,M=b*4,_=v.clippingState||null;l.value=_,_=h(f,d,M,p);for(let A=0;A!==M;++A)_[A]=e[A];v.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let v=p+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<v)&&(m=new Float32Array(v));for(let M=0,_=p;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var _d=256,Bg=3,Hg=20,Hd=256,Gd=16,Gg=3,zg=new P,Vg=new Ht,nl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new el(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=zg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Vg));let m=new $s(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_d,Yr(t))}_fromTexture(t,e){t.mapping===Cn||t.mapping===qn?this._setSize(t.image.length===0?_d:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=il(t,!1,!1),i=Math.log2(t)-Bg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=il(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wg(),this._integrationMaterial=qg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Gg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$g());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Wg(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qg(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $g(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Xg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Hr||p===Gr)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Jr(f.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Hr||p===Gr,x=p===Cn||p===qn;if(f||x){let m=e.get(d),v=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new nl(s)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return f&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new nl(s)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Hr?d.mapping=Cn:p===Gr&&(d.mapping=qn),d}function l(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Yg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&rn("WebGLRenderer: "+i+" extension not supported."),n}}}function Kg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(f){let x=f.index,m=f.attributes.position,v=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,M=m.count>=65535?Er:wr,_=new M(Math.ceil(b/3)*6,1),A=_.array;if(x!==null){let y=x.array;v=x.version;for(let T=0,L=0;T<b;T+=3){let C=y[T+0],O=y[T+1],k=y[T+2];A[L++]=C,A[L++]=O,A[L++]=O,A[L++]=k,A[L++]=k,A[L++]=C}}else{v=m.version;for(let y=0,T=0;y<b;y+=3){let L=y+0,C=y+1,O=y+2;A[T++]=L,A[T++]=C,A[T++]=C,A[T++]=O,A[T++]=O,A[T++]=L}}_.version=v;let S=r.get(f);S&&t.remove(S),r.set(f,_)}function d(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in n){let x=n[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Zg(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function jg(s,t,e){let i=new WeakMap,n=new re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;p===!0&&(M=1),f===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*A*4*u),y=new cs(S,_,A,u);y.type=Xe,y.needsUpdate=!0;let T=M*4;for(let C=0;C<u;C++){let O=m[C],k=v[C],D=b[C],B=_*A*4*C;for(let W=0;W<O.count;W++){let J=W*T;p===!0&&(n.fromBufferAttribute(O,W),S[B+J+0]=n.x,S[B+J+1]=n.y,S[B+J+2]=n.z,S[B+J+3]=0),f===!0&&(n.fromBufferAttribute(k,W),S[B+J+4]=n.x,S[B+J+5]=n.y,S[B+J+6]=n.z,S[B+J+7]=0),x===!0&&(n.fromBufferAttribute(D,W),S[B+J+8]=n.x,S[B+J+9]=n.y,S[B+J+10]=n.z,S[B+J+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new Mt(_,A)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Qg(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var t1={[Nc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function e1(s,t,e,i,n,r){let a=new we(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let u=new Hn({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new kt(h,u),p=new qs(-1,1,1,-1,0,1),f=null,x=null,m=!1,v,b=null,M=[],_=!1,A=performance.now();this.setSize=function(S,y){a.setSize(S,y),o!==null&&o.setSize(S,y),l!==null&&l.setSize(S,y);for(let T=0;T<M.length;T++){let L=M[T];L.setSize&&L.setSize(S,y)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let y=a.width,T=a.height;M.length>0&&o===null&&(o=new we(y,T,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new we(y,T,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let L=n===!0&&M.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Di(y,T),r===!0&&(c.format=dn,c.type=ps)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<M.length;C++){let O=M[C];O.setSize&&O.setSize(y,T),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===Fi&&M.length===0)return!1;if(b=y,y!==null){let T=y.width,L=y.height;(a.width!==T||a.height!==L)&&this.setSize(T,L)}return _===!1&&S.setRenderTarget(a),v=S.toneMapping,S.toneMapping=Fi,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=v,m=!0;let y=performance.now(),T=(y-A)/1e3;A=y;let L=a,C=o;for(let O=0;O<M.length;O++){let k=M[O];k.enabled!==!1&&(k.render(S,C,L,T),k.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(f!==S.outputColorSpace||x!==S.toneMapping){f=S.outputColorSpace,x=S.toneMapping,u.defines={},ee.getTransfer(f)===he&&(u.defines.SRGB_TRANSFER="");let O=t1[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(b),S.render(d,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var zd=new vi,Vd=new Di(1,1),Wd=new Rr(1),qd=new cs,$d=new Wa,Xd=new Ar,Md=[],bd=[],Sd=new Float32Array(16),wd=new Float32Array(9),Ed=new Float32Array(4);function tr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Md[n];if(r===void 0&&(r=new Float32Array(n),Md[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function rl(s,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function i1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function n1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function s1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function r1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function a1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Ed.set(i),s.uniformMatrix2fv(this.addr,!1,Ed),We(e,i)}}function o1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;wd.set(i),s.uniformMatrix3fv(this.addr,!1,wd),We(e,i)}}function l1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Sd.set(i),s.uniformMatrix4fv(this.addr,!1,Sd),We(e,i)}}function c1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function h1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function u1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function d1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function f1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function p1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function m1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function g1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function al(s){return s.version===0&&(s.compareFunction=Jc,s.needsUpdate=!0),s}function v1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=al(Vd):r=zd,e.setTexture2D(t||r,n)}function x1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||$d,n)}function y1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=al(Wd):r=Xd,e.setTextureCube(t||r,n)}function _1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||qd,n)}function M1(s){switch(s){case 5126:return i1;case 35664:return n1;case 35665:return s1;case 35666:return r1;case 35674:return a1;case 35675:return o1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return d1;case 5125:return f1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return _1}}function b1(s,t){s.uniform1fv(this.addr,t)}function S1(s,t){let e=tr(t,this.size,2);s.uniform2fv(this.addr,e)}function w1(s,t){let e=tr(t,this.size,3);s.uniform3fv(this.addr,e)}function E1(s,t){let e=tr(t,this.size,4);s.uniform4fv(this.addr,e)}function T1(s,t){let e=tr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function A1(s,t){let e=tr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function R1(s,t){let e=tr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function C1(s,t){s.uniform1iv(this.addr,t)}function P1(s,t){s.uniform2iv(this.addr,t)}function I1(s,t){s.uniform3iv(this.addr,t)}function L1(s,t){s.uniform4iv(this.addr,t)}function N1(s,t){s.uniform1uiv(this.addr,t)}function D1(s,t){s.uniform2uiv(this.addr,t)}function U1(s,t){s.uniform3uiv(this.addr,t)}function F1(s,t){s.uniform4uiv(this.addr,t)}function O1(s,t,e){let i=this.cache,n=t.length,r=rl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=al(Vd):a=zd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function k1(s,t,e){let i=this.cache,n=t.length,r=rl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||$d,r[a])}function B1(s,t,e){let i=this.cache,n=t.length,r=rl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=al(Wd):a=Xd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function H1(s,t,e){let i=this.cache,n=t.length,r=rl(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||qd,r[a])}function G1(s){switch(s){case 5126:return b1;case 35664:return S1;case 35665:return w1;case 35666:return E1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return P1;case 35668:case 35672:return I1;case 35669:case 35673:return L1;case 5125:return N1;case 36294:return D1;case 36295:return U1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return H1}}var hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=M1(e.type)}},uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G1(e.type)}},dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Td(s,t){s.seq.push(t),s.map[t.id]=t}function z1(s,t,e){let i=s.name,n=i.length;for(oh.lastIndex=0;;){let r=oh.exec(i),a=oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Td(e,c===void 0?new hh(o,s,t):new uh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new dh(o),Td(e,u)),e=u}}}var js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);z1(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Ad(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var V1=37297,W1=0;function q1(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Rd=new Gt;function $1(s){ee._getMatrix(Rd,ee.workingColorSpace,s);let t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case yr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Cd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+q1(s.getShaderSource(t),o)}else return r}function X1(s,t){let e=$1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y1={[Nc]:"Linear",[Dc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[kc]:"AgX",[Bc]:"Neutral",[Oc]:"Custom"};function K1(s,t){let e=Y1[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tl=new P;function Z1(){ee.getLuminanceCoefficients(tl);let s=tl.x.toFixed(4),t=tl.y.toFixed(4),e=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function j1(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Q1(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Zr(s){return s!==""}function Pd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Id(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(s){return s.replace(tv,ev)}function ev(s,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fh(e)}var iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(s){return s.replace(iv,nv)}function nv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Nd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var sv={[kr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function rv(s){return sv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var av={[qn]:"ENVMAP_MODE_REFRACTION"};function ov(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":av[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lv={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[ju]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function cv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":lv[s.combine]||"ENVMAP_BLENDING_NONE"}function hv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ov(e),u=cv(e),d=J1(e),p=j1(r),f=n.createProgram(),x,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Zr).join(`
`),m.length>0&&(m+=`
`)):(x=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),m=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?K1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,X1("linearToOutputTexel",e.outputColorSpace),Z1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zr).join(`
`)),a=fh(a),a=Pd(a,e),a=Id(a,e),o=fh(o),o=Pd(o,e),o=Id(o,e),a=Ld(a),o=Ld(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ie?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ie?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+x+a,M=v+m+o,_=Ad(n,n.VERTEX_SHADER,b),A=Ad(n,n.FRAGMENT_SHADER,M);n.attachShader(f,_),n.attachShader(f,A),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function S(C){if(s.debug.checkShaderErrors){let O=n.getProgramInfoLog(f)||"",k=n.getShaderInfoLog(_)||"",D=n.getShaderInfoLog(A)||"",B=O.trim(),W=k.trim(),J=D.trim(),z=!0,et=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,_,A);else{let X=Cd(n,_,"vertex"),tt=Cd(n,A,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+X+`
`+tt)}else B!==""?Dt("WebGLProgram: Program Info Log:",B):(W===""||J==="")&&(et=!1);et&&(C.diagnostics={runnable:z,programLog:B,vertexShader:{log:W,prefix:x},fragmentShader:{log:J,prefix:m}})}n.deleteShader(_),n.deleteShader(A),y=new js(n,f),T=Q1(n,f)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(f,V1)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W1++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=A,this}var uv=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mh(t),e.set(t,i)),i}},mh=class{constructor(t){this.id=uv++,this.code=t,this.usedTimes=0}};function dv(s){return s===fn||s===$r||s===Xr}function fv(s,t,e,i,n,r){let a=new Hs,o=new ph,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,T,L,C,O,k){let D=C.fog,B=O.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=t.get(y.envMap||W,J),et=d[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&Dt("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_t=tt!==void 0?tt.length:0,bt=0;B.morphAttributes.position!==void 0&&(bt=1),B.morphAttributes.normal!==void 0&&(bt=2),B.morphAttributes.color!==void 0&&(bt=3);let Jt,j,vt,wt;if(et){let mt=mn[et];Jt=mt.vertexShader,j=mt.fragmentShader}else{Jt=y.vertexShader,j=y.fragmentShader;let mt=o.getVertexShaderStage(y),qt=o.getFragmentShaderStage(y);o.update(y,mt,qt),vt=mt.id,wt=qt.id}let Lt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Vt=O.isInstancedMesh===!0,Fe=O.isBatchedMesh===!0,Ut=!!y.map,de=!!y.matcap,_e=!!z,Qt=_e&&z.isPMREMTexture===!0,Ke=!!y.aoMap,Ae=!!y.lightMap,Ri=!!y.bumpMap&&y.wireframe===!1,Me=!!y.normalMap,Bi=!!y.displacementMap,Ze=!!y.emissiveMap,bi=!!y.metalnessMap,Ci=!!y.roughnessMap,Pi=y.anisotropy>0,F=y.clearcoat>0,Ii=y.diffuseRoughness>0,be=y.dispersion>0,Se=y.retroreflectivity>0,ct=y.iridescence>0,He=y.sheen>0,Ft=y.transmission>0,zt=Pi&&!!y.anisotropyMap,R=F&&!!y.clearcoatMap,w=F&&!!y.clearcoatNormalMap,H=F&&!!y.clearcoatRoughnessMap,it=Ii&&!!y.diffuseRoughnessMap,Q=ct&&!!y.iridescenceMap,ot=ct&&!!y.iridescenceThicknessMap,ht=He&&!!y.sheenColorMap,K=He&&!!y.sheenRoughnessMap,Z=!!y.specularMap,lt=!!y.specularColorMap,St=!!y.specularIntensityMap,I=Ft&&!!y.transmissionMap,Y=Ft&&!!y.thicknessMap,nt=!!y.gradientMap,rt=!!y.alphaMap,ft=y.alphaTest>0,pt=!!y.alphaHash,Ot=!!y.extensions,st=Fi;y.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(st=s.toneMapping);let Wt=Qt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ct={shaderID:et,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:j,defines:y.defines,customVertexShaderID:vt,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Fe,batchingColor:Fe&&O._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&O.instanceColor!==null,instancingMorph:Vt&&O.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ut,matcap:de,envMap:_e,envMapMode:_e&&z.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Wt.length-1:null,envMapSize:Qt?Wt[0].width:null,aoMap:Ke,lightMap:Ae,bumpMap:Ri,normalMap:Me,displacementMap:Bi,emissiveMap:Ze,normalMapObjectSpace:Me&&y.normalMapType===id,normalMapTangentSpace:Me&&y.normalMapType===Yc,packedNormalMap:Me&&y.normalMapType===Yc&&dv(y.normalMap.format),metalnessMap:bi,roughnessMap:Ci,anisotropy:Pi,anisotropyMap:zt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:Ii,diffuseRoughnessMap:it,dispersion:be,retroreflection:Se,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:He,sheenColorMap:ht,sheenRoughnessMap:K,specularMap:Z,specularColorMap:lt,specularIntensityMap:St,transmission:Ft,transmissionMap:I,thicknessMap:Y,gradientMap:nt,opaque:y.transparent===!1&&y.blending===Ys&&y.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:pt,combine:y.combine,mapUv:Ut&&p(y.map.channel),aoMapUv:Ke&&p(y.aoMap.channel),lightMapUv:Ae&&p(y.lightMap.channel),bumpMapUv:Ri&&p(y.bumpMap.channel),normalMapUv:Me&&p(y.normalMap.channel),displacementMapUv:Bi&&p(y.displacementMap.channel),emissiveMapUv:Ze&&p(y.emissiveMap.channel),metalnessMapUv:bi&&p(y.metalnessMap.channel),roughnessMapUv:Ci&&p(y.roughnessMap.channel),anisotropyMapUv:zt&&p(y.anisotropyMap.channel),clearcoatMapUv:R&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(y.sheenRoughnessMap.channel),specularMapUv:Z&&p(y.specularMap.channel),specularColorMapUv:lt&&p(y.specularColorMap.channel),specularIntensityMapUv:St&&p(y.specularIntensityMap.channel),transmissionMapUv:I&&p(y.transmissionMap.channel),thicknessMapUv:Y&&p(y.thicknessMap.channel),alphaMapUv:rt&&p(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Me||Pi),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(Ut||rt),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&Me===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:bt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:Ut&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:Ze&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Te,flipSided:y.side===fi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ot&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&y.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)T.push(L),T.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(T,y),v(T,y)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function v(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let T=d[y.type],L;if(T){let C=mn[T];L=pd.clone(C.uniforms)}else L=y.uniforms;return L}function M(y,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new hv(s,T,y,n),c.push(L),h.set(T,L)),L}function _(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:b,acquireProgram:M,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:S}}function pv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function mv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Dd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ud(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,x,m,v){let b=s[t];return b===void 0?(b={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:v},s[t]=b):(b.id=d.id,b.object=d,b.geometry=p,b.material=f,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=m,b.group=v),t++,b}function l(d,p,f,x,m,v,b){b.reversedDepth===!0&&(m=-m);let M=o(d,p,f,x,m,v);f.transmission>0?i.push(M):f.transparent===!0?n.push(M):e.push(M)}function c(d,p,f,x,m,v){let b=o(d,p,f,x,m,v);f.transmission>0?i.unshift(b):f.transparent===!0?n.unshift(b):e.unshift(b)}function h(d,p){e.length>1&&e.sort(d||mv),i.length>1&&i.sort(p||Dd),n.length>1&&n.sort(p||Dd)}function u(){for(let d=t,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function gv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Ud,s.set(i,[a])):n>=r.length?(a=new Ud,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function vv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Ht};break;case"SpotLight":e={position:new P,direction:new P,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function xv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var yv=0;function _v(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Mv(s){let t=new vv,e=xv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new P,r=new $t,a=new $t;function o(c){let h=0,u=0,d=0,p=0,f=0,x=0,m=0,v=0,b=0,M=0,_=0,A=0,S=0,y=0,T=0,L=0;c.sort(_v);for(let O=0,k=c.length;O<k;O++){let D=c[O],B=D.color,W=D.intensity,J=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fn?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*W,u+=B.g*W,d+=B.b*W;else if(D.isSunLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[f]=tt,i.sunShadowMap[f]=z;let _t=X.getViewportCount();for(let bt=0;bt<_t;bt++)i.sunShadowMatrix[x+bt]=X.getMatrix(bt),i.sunShadowCascade[x+bt]=X._cascadeData[bt];x+=_t,f++}i.sun[p]=et,p++}else if(D.isDirectionalLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=D.shadow.matrix,A++}i.directional[m]=et,m++}else if(D.isSpotLight){let et=t.get(D);et.position.setFromMatrixPosition(D.matrixWorld),et.color.copy(B).multiplyScalar(W),et.distance=J,et.coneCos=Math.cos(D.angle),et.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),et.decay=D.decay,i.spot[b]=et;let X=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,X.updateMatrices(D),D.castShadow&&L++),i.spotLightMatrix[b]=X.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.spotShadow[b]=tt,i.spotShadowMap[b]=z,y++}b++}else if(D.isRectAreaLight){let et=t.get(D);et.color.copy(B).multiplyScalar(W),et.halfWidth.set(D.width*.5,0,0),et.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=et,M++}else if(D.isPointLight){let et=t.get(D);if(et.color.copy(D.color).multiplyScalar(D.intensity),et.distance=D.distance,et.decay=D.decay,D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,i.pointShadow[v]=tt,i.pointShadowMap[v]=z,i.pointShadowMatrix[v]=D.shadow.matrix,S++}i.point[v]=et,v++}else if(D.isHemisphereLight){let et=t.get(D);et.skyColor.copy(D.color).multiplyScalar(W),et.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[_]=et,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==v||C.spotLength!==b||C.rectAreaLength!==M||C.hemiLength!==_||C.numSunShadows!==f||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==y||C.numSpotMaps!==T)&&(i.sun.length=p,i.directional.length=m,i.spot.length=b,i.rectArea.length=M,i.point.length=v,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,C.sunLength=p,C.directionalLength=m,C.pointLength=v,C.spotLength=b,C.rectAreaLength=M,C.hemiLength=_,C.numSunShadows=f,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=y,C.numSpotMaps=T,i.version=yv++)}function l(c,h){let u=0,d=0,p=0,f=0,x=0,m=0,v=h.matrixWorldInverse;for(let b=0,M=c.length;b<M;b++){let _=c[b];if(_.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(v),u++}else if(_.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(v),d++}else if(_.isSpotLight){let A=i.spot[f];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(v),A.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(v),f++}else if(_.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(v),a.identity(),r.copy(_.matrixWorld),r.premultiply(v),a.extractRotation(r),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(v),p++}else if(_.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(v),m++}}}return{setup:o,setupView:l,state:i}}function Fd(s){let t=new Mv(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Fd(s),t.set(n,[o])):r>=a.length?(o=new Fd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ev=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Tv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Od=new $t,Kr=new P,lh=new P;function Av(s,t,e){let i=new us,n=new Mt,r=new Mt,a=new re,o=new eo,l=new io,c={},h=e.maxTextureSize,u={[hn]:fi,[fi]:hn,[Te]:Te},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Sv,fragmentShader:wv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ee;f.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let v=this.type;this.render=function(S,y,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Uu&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let L=s.getRenderTarget(),C=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),k=s.state;k.setBlending(fs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=v!==this.type;D&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=S.length;B<W;B++){let J=S[B],z=J.shadow;if(z===void 0){Dt("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let et=z.getFrameExtents();n.multiply(et),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/et.x),n.x=r.x*et.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/et.y),n.y=r.y*et.y,z.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Xs){if(J.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new we(n.x,n.y,{format:fn,type:pi,minFilter:pe,magFilter:pe,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new Di(n.x,n.y,Xe),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=an,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ge,z.map.depthTexture.magFilter=ge}else J.isPointLight?(z.map=new Jr(n.x),z.map.depthTexture=new Rr(n.x,yi)):(z.map=new we(n.x,n.y),z.map.depthTexture=new Di(n.x,n.y,yi)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=an,this.type===kr?(z.map.depthTexture.compareFunction=X?Zc:Kc,z.map.depthTexture.minFilter=pe,z.map.depthTexture.magFilter=pe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ge,z.map.depthTexture.magFilter=ge);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,T);let _t=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let bt=0;bt<tt;bt++){let Jt=z.getCamera(bt);if(J.isPointLight){let j=z.camera,vt=z.matrix,wt=J.distance||j.far;wt!==j.far&&(j.far=wt,j.updateProjectionMatrix()),Kr.setFromMatrixPosition(J.matrixWorld),j.position.copy(Kr),lh.copy(j.position),lh.add(Ev[bt]),j.up.copy(Tv[bt]),j.lookAt(lh),j.updateMatrixWorld(),vt.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Od.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Od,j.coordinateSystem,j.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(z.map),s.clear());let j=z.getViewport(bt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(a)}i=z.getFrustum(bt),_(y,T,Jt,J,_t,this.type)}z.isPointLightShadow!==!0&&this.type===Xs&&b(z,T),z.needsUpdate=!1}v=this.type,m.needsUpdate=!1,s.setRenderTarget(L,C,O)};function b(S,y){let T=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new we(n.x,n.y,{format:fn,type:pi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,T,d,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,T,p,x,null)}function M(S,y,T,L){let C=null,O=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(O!==void 0)C=O;else if(C=T.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=C.uuid,D=y.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let W=B[D];W===void 0&&(W=C.clone(),B[D]=W,y.addEventListener("dispose",A)),C=W}if(C.visible=y.visible,C.wireframe=y.wireframe,L===Xs?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=s.properties.get(C);k.light=T}return C}function _(S,y,T,L,C,O){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===Xs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let B=t.update(S),W=S.material;if(Array.isArray(W)){let J=B.groups;for(let z=0,et=J.length;z<et;z++){let X=J[z],tt=W[X.materialIndex];if(tt&&tt.visible){let _t=M(S,tt,L,O);S.onBeforeShadow(s,S,y,T,B,_t,X),s.renderBufferDirect(T,null,B,_t,S,X),S.onAfterShadow(s,S,y,T,B,_t,X)}}}else if(W.visible){let J=M(S,W,L,O);S.onBeforeShadow(s,S,y,T,B,J,null),s.renderBufferDirect(T,null,B,J,S,null),S.onAfterShadow(s,S,y,T,B,J,null)}}let D=S.children;for(let B=0,W=D.length;B<W;B++)_(D[B],y,T,L,C,O)}function A(S){S.target.removeEventListener("dispose",A);for(let T in c){let L=c[T],C=S.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Rv(s,t){function e(){let I=!1,Y=new re,nt=null,rt=new re(0,0,0,0);return{setMask:function(ft){nt!==ft&&!I&&(s.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){I=ft},setClear:function(ft,pt,Ot,st,Wt){Wt===!0&&(ft*=st,pt*=st,Ot*=st),Y.set(ft,pt,Ot,st),rt.equals(Y)===!1&&(s.clearColor(ft,pt,Ot,st),rt.copy(Y))},reset:function(){I=!1,nt=null,rt.set(-1,0,0,0)}}}function i(){let I=!1,Y=!1,nt=null,rt=null,ft=null;return{setReversed:function(pt){if(Y!==pt){let Ot=t.get("EXT_clip_control");pt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),Y=pt;let st=ft;ft=null,this.setClear(st)}},getReversed:function(){return Y},setTest:function(pt){pt?xt(s.DEPTH_TEST):Vt(s.DEPTH_TEST)},setMask:function(pt){nt!==pt&&!I&&(s.depthMask(pt),nt=pt)},setFunc:function(pt){if(Y&&(pt=dd[pt]),rt!==pt){switch(pt){case Na:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case Ua:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case Fa:s.depthFunc(s.EQUAL);break;case Oa:s.depthFunc(s.GEQUAL);break;case ka:s.depthFunc(s.GREATER);break;case Ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=pt}},setLocked:function(pt){I=pt},setClear:function(pt){ft!==pt&&(ft=pt,Y&&(pt=1-pt),s.clearDepth(pt))},reset:function(){I=!1,nt=null,rt=null,ft=null,Y=!1}}}function n(){let I=!1,Y=null,nt=null,rt=null,ft=null,pt=null,Ot=null,st=null,Wt=null;return{setTest:function(Ct){I||(Ct?xt(s.STENCIL_TEST):Vt(s.STENCIL_TEST))},setMask:function(Ct){Y!==Ct&&!I&&(s.stencilMask(Ct),Y=Ct)},setFunc:function(Ct,mt,qt){(nt!==Ct||rt!==mt||ft!==qt)&&(s.stencilFunc(Ct,mt,qt),nt=Ct,rt=mt,ft=qt)},setOp:function(Ct,mt,qt){(pt!==Ct||Ot!==mt||st!==qt)&&(s.stencilOp(Ct,mt,qt),pt=Ct,Ot=mt,st=qt)},setLocked:function(Ct){I=Ct},setClear:function(Ct){Wt!==Ct&&(s.clearStencil(Ct),Wt=Ct)},reset:function(){I=!1,Y=null,nt=null,rt=null,ft=null,pt=null,Ot=null,st=null,Wt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],x=null,m=!1,v=null,b=null,M=null,_=null,A=null,S=null,y=null,T=new Ht(0,0,0),L=0,C=!1,O=null,k=null,D=null,B=null,W=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,et=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=et>=2);let tt=null,_t={},bt=s.getParameter(s.SCISSOR_BOX),Jt=s.getParameter(s.VIEWPORT),j=new re().fromArray(bt),vt=new re().fromArray(Jt);function wt(I,Y,nt,rt){let ft=new Uint8Array(4),pt=s.createTexture();s.bindTexture(I,pt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<nt;Ot++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(Y+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return pt}let Lt={};Lt[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(Us),Me(!1),Bi(Rc),xt(s.CULL_FACE),Ae(fs);function xt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Vt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Fe(I,Y){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Y&&d[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),d[s.DRAW_FRAMEBUFFER]=Y,d[s.READ_FRAMEBUFFER]=Y,!0):d[I]===Y?!1:(s.bindFramebuffer(I,Y),d[I]=Y,!0)}function Ut(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function de(I,Y){let nt=f,rt=!1;if(I){nt=p.get(Y),nt===void 0&&(nt=[],p.set(Y,nt));let ft=I.textures;if(nt.length!==ft.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Ot=ft.length;pt<Ot;pt++)nt[pt]=s.COLOR_ATTACHMENT0+pt;nt.length=ft.length,rt=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,rt=!0);rt&&s.drawBuffers(nt)}function _e(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let Qt={[Rn]:s.FUNC_ADD,[Fu]:s.FUNC_SUBTRACT,[Ou]:s.FUNC_REVERSE_SUBTRACT};Qt[ku]=s.MIN,Qt[Bu]=s.MAX;let Ke={[Hu]:s.ZERO,[Wn]:s.ONE,[Gu]:s.SRC_COLOR,[Pc]:s.SRC_ALPHA,[Xu]:s.SRC_ALPHA_SATURATE,[qu]:s.DST_COLOR,[Vu]:s.DST_ALPHA,[zu]:s.ONE_MINUS_SRC_COLOR,[Ic]:s.ONE_MINUS_SRC_ALPHA,[$u]:s.ONE_MINUS_DST_COLOR,[Wu]:s.ONE_MINUS_DST_ALPHA,[Yu]:s.CONSTANT_COLOR,[Ku]:s.ONE_MINUS_CONSTANT_COLOR,[Zu]:s.CONSTANT_ALPHA,[Ju]:s.ONE_MINUS_CONSTANT_ALPHA};function Ae(I,Y,nt,rt,ft,pt,Ot,st,Wt,Ct){if(I===fs){m===!0&&(Vt(s.BLEND),m=!1);return}if(m===!1&&(xt(s.BLEND),m=!0),I!==Ks){if(I!==v||Ct!==C){if((b!==Rn||A!==Rn)&&(s.blendEquation(s.FUNC_ADD),b=Rn,A=Rn),Ct)switch(I){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case un:s.blendFunc(s.ONE,s.ONE);break;case Cc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Br:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case un:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Cc:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Br:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",I);break}M=null,_=null,S=null,y=null,T.set(0,0,0),L=0,v=I,C=Ct}return}ft=ft||Y,pt=pt||nt,Ot=Ot||rt,(Y!==b||ft!==A)&&(s.blendEquationSeparate(Qt[Y],Qt[ft]),b=Y,A=ft),(nt!==M||rt!==_||pt!==S||Ot!==y)&&(s.blendFuncSeparate(Ke[nt],Ke[rt],Ke[pt],Ke[Ot]),M=nt,_=rt,S=pt,y=Ot),(st.equals(T)===!1||Wt!==L)&&(s.blendColor(st.r,st.g,st.b,Wt),T.copy(st),L=Wt),v=I,C=!1}function Ri(I,Y){I.side===Te?Vt(s.CULL_FACE):xt(s.CULL_FACE);let nt=I.side===fi;Y&&(nt=!nt),Me(nt),I.blending===Ys&&I.transparent===!1?Ae(fs):Ae(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;o.setTest(rt),rt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),bi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Me(I){O!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),O=I)}function Bi(I){I!==Nu?(xt(s.CULL_FACE),I!==k&&(I===Rc?s.cullFace(s.BACK):I===Du?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Vt(s.CULL_FACE),k=I}function Ze(I){I!==D&&(z&&s.lineWidth(I),D=I)}function bi(I,Y,nt){I?(xt(s.POLYGON_OFFSET_FILL),(B!==Y||W!==nt)&&(B=Y,W=nt,a.getReversed()&&(Y=-Y,nt=-nt),s.polygonOffset(Y,nt))):Vt(s.POLYGON_OFFSET_FILL)}function Ci(I){I?xt(s.SCISSOR_TEST):Vt(s.SCISSOR_TEST)}function Pi(I){I===void 0&&(I=s.TEXTURE0+J-1),tt!==I&&(s.activeTexture(I),tt=I)}function F(I,Y,nt){nt===void 0&&(tt===null?nt=s.TEXTURE0+J-1:nt=tt);let rt=_t[nt];rt===void 0&&(rt={type:void 0,texture:void 0},_t[nt]=rt),(rt.type!==I||rt.texture!==Y)&&(tt!==nt&&(s.activeTexture(nt),tt=nt),s.bindTexture(I,Y||Lt[I]),rt.type=I,rt.texture=Y)}function Ii(){let I=_t[tt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function be(){try{s.compressedTexImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function ct(){try{s.texSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function He(){try{s.texSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Ft(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function R(){try{s.texStorage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function w(){try{s.texStorage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function H(){try{s.texImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function it(){try{s.texImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Q(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function ot(I,Y){u[I]!==Y&&(s.pixelStorei(I,Y),u[I]=Y)}function ht(I){j.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function K(I){vt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),vt.copy(I))}function Z(I,Y){let nt=c.get(Y);nt===void 0&&(nt=new WeakMap,c.set(Y,nt));let rt=nt.get(I);rt===void 0&&(rt=s.getUniformBlockIndex(Y,I.name),s.uniformBlockBinding(Y,rt,rt),nt.set(I,rt))}function lt(I,Y,nt){let ft=c.get(Y).get(I);l[ft]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,nt),l[ft]=nt)}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,_t={},d={},l={},p=new WeakMap,f=[],x=null,m=!1,v=null,b=null,M=null,_=null,A=null,S=null,y=null,T=new Ht(0,0,0),L=0,C=!1,O=null,k=null,D=null,B=null,W=null,j.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Vt,bindFramebuffer:Fe,getBoundFramebuffer:Ut,drawBuffers:de,useProgram:_e,setBlending:Ae,setMaterial:Ri,setFlipSided:Me,setCullFace:Bi,setLineWidth:Ze,setPolygonOffset:bi,setScissorTest:Ci,activeTexture:Pi,bindTexture:F,unbindTexture:Ii,compressedTexImage2D:be,compressedTexImage3D:Se,texImage2D:H,texImage3D:it,pixelStorei:ot,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:lt,texStorage2D:R,texStorage3D:w,texSubImage2D:ct,texSubImage3D:He,compressedTexSubImage2D:Ft,compressedTexSubImage3D:zt,scissor:ht,viewport:K,reset:St}}function Cv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(R=>f.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,w){return m?new OffscreenCanvas(R,w):Mr("canvas")}function b(R,w,H){let it=1,Q=zt(R);if((Q.width>H||Q.height>H)&&(it=H/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ot=Math.floor(it*Q.width),ht=Math.floor(it*Q.height);d===void 0&&(d=v(ot,ht));let K=w?v(ot,ht):d;return K.width=ot,K.height=ht,K.getContext("2d").drawImage(R,0,0,ot,ht),Dt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ht+")."),K}else return"data"in R&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function M(R){return R.type===Xe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,w,H,it,Q,ot=!1){if(R!==null){if(s[R]!==void 0)return s[R];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ht;it&&(ht=t.get("EXT_texture_norm16"),ht||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===s.RED&&(H===s.FLOAT&&(K=s.R32F),H===s.HALF_FLOAT&&(K=s.R16F),H===s.UNSIGNED_BYTE&&(K=s.R8),H===s.UNSIGNED_SHORT&&ht&&(K=ht.R16_EXT),H===s.SHORT&&ht&&(K=ht.R16_SNORM_EXT)),w===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.R8UI),H===s.UNSIGNED_SHORT&&(K=s.R16UI),H===s.UNSIGNED_INT&&(K=s.R32UI),H===s.BYTE&&(K=s.R8I),H===s.SHORT&&(K=s.R16I),H===s.INT&&(K=s.R32I)),w===s.RG&&(H===s.FLOAT&&(K=s.RG32F),H===s.HALF_FLOAT&&(K=s.RG16F),H===s.UNSIGNED_BYTE&&(K=s.RG8),H===s.UNSIGNED_SHORT&&ht&&(K=ht.RG16_EXT),H===s.SHORT&&ht&&(K=ht.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RG8UI),H===s.UNSIGNED_SHORT&&(K=s.RG16UI),H===s.UNSIGNED_INT&&(K=s.RG32UI),H===s.BYTE&&(K=s.RG8I),H===s.SHORT&&(K=s.RG16I),H===s.INT&&(K=s.RG32I)),w===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGB8UI),H===s.UNSIGNED_SHORT&&(K=s.RGB16UI),H===s.UNSIGNED_INT&&(K=s.RGB32UI),H===s.BYTE&&(K=s.RGB8I),H===s.SHORT&&(K=s.RGB16I),H===s.INT&&(K=s.RGB32I)),w===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),H===s.UNSIGNED_INT&&(K=s.RGBA32UI),H===s.BYTE&&(K=s.RGBA8I),H===s.SHORT&&(K=s.RGBA16I),H===s.INT&&(K=s.RGBA32I)),w===s.RGB&&(H===s.UNSIGNED_SHORT&&ht&&(K=ht.RGB16_EXT),H===s.SHORT&&ht&&(K=ht.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),w===s.RGBA){let Z=ot?yr:ee.getTransfer(Q);H===s.FLOAT&&(K=s.RGBA32F),H===s.HALF_FLOAT&&(K=s.RGBA16F),H===s.UNSIGNED_BYTE&&(K=Z===he?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ht&&(K=ht.RGBA16_EXT),H===s.SHORT&&ht&&(K=ht.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(R,w){let H;return R?w===null||w===yi||w===ps?H=s.DEPTH24_STENCIL8:w===Xe?H=s.DEPTH32F_STENCIL8:w===Zs&&(H=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===yi||w===ps?H=s.DEPTH_COMPONENT24:w===Xe?H=s.DEPTH_COMPONENT32F:w===Zs&&(H=s.DEPTH_COMPONENT16),H}function T(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==ge&&R.minFilter!==pe?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function L(R){let w=new WeakRef(R);i.get(R).__ref=w,f.add(w),x.register(R,w,w)}function C(R){let w=i.get(R).__ref;w!==void 0&&(f.delete(w),x.unregister(w))}function O(R){D(R.target)}function k(R){B(R.target)}function D(R){R.removeEventListener("dispose",O),C(R),J(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",k),C(R),et(R)}function W(){for(let R of f){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):D(w))}f.clear(),u.clear()}function J(R){let w=i.get(R);if(w.__webglInit===void 0)return;let H=R.source,it=p.get(H);if(it){let Q=it[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(R),Object.keys(it).length===0&&p.delete(H)}i.remove(R)}function z(R){let w=i.get(R);s.deleteTexture(w.__webglTexture);let H=R.source,it=p.get(H);delete it[w.__cacheKey],a.memory.textures--}function et(R){let w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&D(H),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let ot=0;ot<w.__webglFramebuffer[Q].length;ot++)s.deleteFramebuffer(w.__webglFramebuffer[Q][ot]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let it=R.textures;for(let Q=0,ot=it.length;Q<ot;Q++){let ht=i.get(it[Q]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(R)}let X=0;function tt(){X=0}function _t(){return X}function bt(R){X=R}function Jt(){let R=X;return R>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,R}function j(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function vt(R,w){let H=i.get(R);if(R.isVideoTexture&&He(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let it=R.image;if(it===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(H,R,w);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+w)}function wt(R,w){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Ae(H,R,w);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+w)}function Lt(R,w){let H=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Ae(H,R,w);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+w)}function xt(R,w){let H=i.get(R);if(R.version>0&&H.__version!==R.version){Ri(H,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+w)}let Vt={[Fs]:s.REPEAT,[sn]:s.CLAMP_TO_EDGE,[Ha]:s.MIRRORED_REPEAT},Fe={[ge]:s.NEAREST,[mo]:s.NEAREST_MIPMAP_NEAREST,[Gc]:s.NEAREST_MIPMAP_LINEAR,[pe]:s.LINEAR,[td]:s.LINEAR_MIPMAP_NEAREST,[Yi]:s.LINEAR_MIPMAP_LINEAR},Ut={[sd]:s.NEVER,[Jc]:s.ALWAYS,[rd]:s.LESS,[Kc]:s.LEQUAL,[ad]:s.EQUAL,[Zc]:s.GEQUAL,[od]:s.GREATER,[ld]:s.NOTEQUAL};function de(R,w){let H=w.magFilter,it=w.minFilter;if(w.type===Xe&&w.format!==an&&w.format!==dn&&t.has("OES_texture_float_linear")===!1&&((H!==ge||it!==ge&&it!==mo)&&rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ge,it=it!==ge&&it!==pe&&w.mipmaps.length>0?mo:ge),s.texParameteri(R,s.TEXTURE_WRAP_S,Vt[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Vt[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Vt[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Fe[H]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Fe[it]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ge||w.minFilter!==Gc&&w.minFilter!==Yi||w.type===Xe&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function _e(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",O),L(w));let it=w.source,Q=p.get(it);Q===void 0&&(Q={},p.set(it,Q));let ot=j(w);if(ot!==R.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ot].usedTimes++;let ht=Q[R.__cacheKey];ht!==void 0&&(Q[R.__cacheKey].usedTimes--,ht.usedTimes===0&&z(w)),R.__cacheKey=ot,R.__webglTexture=Q[ot].texture}return H}function Qt(R,w,H){return Math.floor(Math.floor(R/H)/w)}function Ke(R,w,H,it){let ot=R.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,H,it,w.data);else{ot.sort((St,I)=>St.start-I.start);let ht=0;for(let St=1;St<ot.length;St++){let I=ot[ht],Y=ot[St],nt=I.start+I.count,rt=Qt(Y.start,w.width,4),ft=Qt(I.start,w.width,4);Y.start<=nt+1&&rt===ft&&Qt(Y.start+Y.count-1,w.width,4)===rt?I.count=Math.max(I.count,Y.start+Y.count-I.start):(++ht,ot[ht]=Y)}ot.length=ht+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let St=0,I=ot.length;St<I;St++){let Y=ot[St],nt=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),ft=nt%w.width,pt=Math.floor(nt/w.width),Ot=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(s.TEXTURE_2D,0,ft,pt,Ot,st,H,it,w.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function Ae(R,w,H){let it=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=s.TEXTURE_3D);let Q=_e(R,w),ot=w.source;e.bindTexture(it,R.__webglTexture,s.TEXTURE0+H);let ht=i.get(ot);if(ot.version!==ht.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let st=ee.getPrimaries(ee.workingColorSpace),Wt=w.colorSpace===Ki?null:ee.getPrimaries(w.colorSpace),Ct=w.colorSpace===Ki||st===Wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=b(w.image,!1,n.maxTextureSize);Z=Ft(w,Z);let lt=r.convert(w.format,w.colorSpace),St=r.convert(w.type),I=S(w.internalFormat,lt,St,w.normalized,w.colorSpace,w.isVideoTexture);de(it,w);let Y,nt=w.mipmaps,rt=w.isVideoTexture!==!0,ft=ht.__version===void 0||Q===!0,pt=ot.dataReady,Ot=T(w,Z);if(w.isDepthTexture)I=y(w.format===dn,w.type),ft&&(rt?e.texStorage2D(s.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,lt,St,null));else if(w.isDataTexture)if(nt.length>0){rt&&ft&&e.texStorage2D(s.TEXTURE_2D,Ot,I,nt[0].width,nt[0].height);for(let st=0,Wt=nt.length;st<Wt;st++)Y=nt[st],rt?pt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Y.width,Y.height,lt,St,Y.data):e.texImage2D(s.TEXTURE_2D,st,I,Y.width,Y.height,0,lt,St,Y.data);w.generateMipmaps=!1}else rt?(ft&&e.texStorage2D(s.TEXTURE_2D,Ot,I,Z.width,Z.height),pt&&Ke(w,Z,lt,St)):e.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,lt,St,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){rt&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ot,I,nt[0].width,nt[0].height,Z.depth);for(let st=0,Wt=nt.length;st<Wt;st++)if(Y=nt[st],w.format!==Ce)if(lt!==null)if(rt){if(pt)if(w.layerUpdates.size>0){let Ct=ah(Y.width,Y.height,w.format,w.type);for(let mt of w.layerUpdates){let qt=Y.data.subarray(mt*Ct/Y.data.BYTES_PER_ELEMENT,(mt+1)*Ct/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,mt,Y.width,Y.height,1,lt,qt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,Z.depth,lt,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,I,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,Z.depth,lt,St,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,I,Y.width,Y.height,Z.depth,0,lt,St,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{rt&&ft&&e.texStorage2D(s.TEXTURE_2D,Ot,I,nt[0].width,nt[0].height);for(let st=0,Wt=nt.length;st<Wt;st++)Y=nt[st],w.format!==Ce?lt!==null?rt?pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,Y.width,Y.height,lt,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,st,I,Y.width,Y.height,0,Y.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?pt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,Y.width,Y.height,lt,St,Y.data):e.texImage2D(s.TEXTURE_2D,st,I,Y.width,Y.height,0,lt,St,Y.data)}else if(w.isDataArrayTexture)if(rt){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ot,I,Z.width,Z.height,Z.depth),pt)if(w.layerUpdates.size>0){let st=ah(Z.width,Z.height,w.format,w.type);for(let Wt of w.layerUpdates){let Ct=Z.data.subarray(Wt*st/Z.data.BYTES_PER_ELEMENT,(Wt+1)*st/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Wt,Z.width,Z.height,1,lt,St,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,St,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,lt,St,Z.data);else if(w.isData3DTexture)rt?(ft&&e.texStorage3D(s.TEXTURE_3D,Ot,I,Z.width,Z.height,Z.depth),pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,St,Z.data)):e.texImage3D(s.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,lt,St,Z.data);else if(w.isFramebufferTexture){if(ft)if(rt)e.texStorage2D(s.TEXTURE_2D,Ot,I,Z.width,Z.height);else{let st=Z.width,Wt=Z.height;for(let Ct=0;Ct<Ot;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,I,st,Wt,0,lt,St,null),st>>=1,Wt>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==st){st.appendChild(Z),u.add(w),st.onpaint=qt=>{let Oe=qt.changedElements;for(let Hi of u)Oe.includes(Hi.image)&&(Hi.needsUpdate=!0)},st.requestPaint();return}let Wt;try{Wt=st.getElementImageDefaultSize(Z)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;st.requestPaint();return}let Ct=Math.ceil(Wt.width),mt=Math.ceil(Wt.height);if(Ct===0||mt===0)return;(ft||R.__width!==Ct||R.__height!==mt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ct,mt,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Ct,R.__height=mt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:Ct,height:mt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&ft){let st=zt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Ot,I,st.width,st.height)}for(let st=0,Wt=nt.length;st<Wt;st++)Y=nt[st],rt?pt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt,St,Y):e.texImage2D(s.TEXTURE_2D,st,I,lt,St,Y);w.generateMipmaps=!1}else if(rt){if(ft){let st=zt(Z);e.texStorage2D(s.TEXTURE_2D,Ot,I,st.width,st.height)}pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,St,Z)}else e.texImage2D(s.TEXTURE_2D,0,I,lt,St,Z);M(w)&&w.mipmapsAutoUpdate===!0&&_(it),ht.__version=ot.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ri(R,w,H){if(w.image.length!==6)return;let it=_e(R,w),Q=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);let ot=i.get(Q);if(Q.version!==ot.__version||it===!0){e.activeTexture(s.TEXTURE0+H);let ht=ee.getPrimaries(ee.workingColorSpace),K=w.colorSpace===Ki?null:ee.getPrimaries(w.colorSpace),Z=w.colorSpace===Ki||ht===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=w.isCompressedTexture||w.image[0].isCompressedTexture,St=w.image[0]&&w.image[0].isDataTexture,I=[];for(let mt=0;mt<6;mt++)!lt&&!St?I[mt]=b(w.image[mt],!0,n.maxCubemapSize):I[mt]=St?w.image[mt].image:w.image[mt],I[mt]=Ft(w,I[mt]);let Y=I[0],nt=r.convert(w.format,w.colorSpace),rt=r.convert(w.type),ft=S(w.internalFormat,nt,rt,w.normalized,w.colorSpace),pt=w.isVideoTexture!==!0,Ot=ot.__version===void 0||it===!0,st=Q.dataReady,Wt=T(w,Y);de(s.TEXTURE_CUBE_MAP,w);let Ct;if(w.isDepthTexture){if(ft=y(w.format===dn,w.type),Ot)if(pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let mt=0;mt<6;mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,Y.width,Y.height,0,nt,rt,null)}else if(lt){pt&&Ot&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,ft,Y.width,Y.height);for(let mt=0;mt<6;mt++){Ct=I[mt].mipmaps;for(let qt=0;qt<Ct.length;qt++){let Oe=Ct[qt];w.format!==Ce?nt!==null?pt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,0,0,Oe.width,Oe.height,nt,Oe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,ft,Oe.width,Oe.height,0,Oe.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,0,0,Oe.width,Oe.height,nt,rt,Oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,ft,Oe.width,Oe.height,0,nt,rt,Oe.data)}}}else{if(Ct=w.mipmaps,pt&&Ot){Ct.length>0&&Wt++;let mt=zt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,ft,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(St){pt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,I[mt].width,I[mt].height,nt,rt,I[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,I[mt].width,I[mt].height,0,nt,rt,I[mt].data);for(let qt=0;qt<Ct.length;qt++){let Hi=Ct[qt].image[mt].image;pt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,0,0,Hi.width,Hi.height,nt,rt,Hi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,ft,Hi.width,Hi.height,0,nt,rt,Hi.data)}}else{pt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,nt,rt,I[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,nt,rt,I[mt]);for(let qt=0;qt<Ct.length;qt++){let Oe=Ct[qt];pt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,0,0,nt,rt,Oe.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,ft,nt,rt,Oe.image[mt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ot.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Me(R,w,H,it,Q,ot){let ht=r.convert(H.format,H.colorSpace),K=r.convert(H.type),Z=S(H.internalFormat,ht,K,H.normalized,H.colorSpace),lt=i.get(w),St=i.get(H);if(St.__renderTarget=w,!lt.__hasExternalTextures){let I=Math.max(1,w.width>>ot),Y=Math.max(1,w.height>>ot);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,Z,I,Y,w.depth,0,ht,K,null):e.texImage2D(Q,ot,Z,I,Y,0,ht,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ct(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,St.__webglTexture,0,Se(w)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,St.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bi(R,w,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let it=w.depthTexture,Q=it&&it.isDepthTexture?it.type:null,ot=y(w.stencilBuffer,Q),ht=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(w),ot,w.width,w.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(w),ot,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ot,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,R)}else{let it=w.textures;for(let Q=0;Q<it.length;Q++){let ot=it[Q],ht=r.convert(ot.format,ot.colorSpace),K=r.convert(ot.type),Z=S(ot.internalFormat,ht,K,ot.normalized,ot.colorSpace);ct(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(w),Z,w.width,w.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(w),Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ze(R,w,H){let it=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(w.depthTexture);Q.__renderTarget=w;let ot=it?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||ot.width!==w.width||ot.height!==w.height)&&(ot.width=w.width,ot.height=w.height,w.depthTexture.needsUpdate=!0),it?xt(w.depthTexture,0):vt(w.depthTexture,0);let ht=Q.__webglTexture,K=Se(w),Z=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,lt=w.depthTexture.format===dn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===an)ct(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ht,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ht,0);else if(w.depthTexture.format===dn)ct(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ht,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bi(R){let w=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=it}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Ze(w.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Ze(w.__webglFramebuffer[0],R,0):Ze(w.__webglFramebuffer,R,0);else if(H){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=s.createRenderbuffer(),Bi(w.__webglDepthbuffer[it],R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Bi(w.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ci(R,w,H){let it=i.get(R);w!==void 0&&Me(it.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&bi(R)}function Pi(R){let w=R.texture,H=i.get(R),it=i.get(w);R.addEventListener("dispose",k),L(R);let Q=R.textures,ot=R.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=w.version,a.memory.textures++),ot){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let Z=0;Z<w.mipmaps.length;Z++)H.__webglFramebuffer[K][Z]=s.createFramebuffer()}else H.__webglFramebuffer[K]=s.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)H.__webglFramebuffer[K]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ht)for(let K=0,Z=Q.length;K<Z;K++){let lt=i.get(Q[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let Z=Q[K];H.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let lt=r.convert(Z.format,Z.colorSpace),St=r.convert(Z.type),I=S(Z.internalFormat,lt,St,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=Se(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,I,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,H.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Bi(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),de(s.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Me(H.__webglFramebuffer[K][Z],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else Me(H.__webglFramebuffer[K],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let K=0,Z=Q.length;K<Z;K++){let lt=Q[K],St=i.get(lt),I=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,St.__webglTexture),de(I,lt),Me(H.__webglFramebuffer,R,lt,s.COLOR_ATTACHMENT0+K,I,0),M(lt)&&_(I)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),de(K,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Me(H.__webglFramebuffer[Z],R,w,s.COLOR_ATTACHMENT0,K,Z);else Me(H.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,K,0);M(w)?_(K):w.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&bi(R)}function F(R){let w=R.textures;for(let H=0,it=w.length;H<it;H++){let Q=w[H];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let ot=A(R),ht=i.get(Q).__webglTexture;e.bindTexture(ot,ht),_(ot),e.unbindTexture()}}}let Ii=[];function be(R){if(R.samples>0){if(ct(R)===!1){let w=R.textures,H=R.width,it=R.height,Q=s.COLOR_BUFFER_BIT,ot=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=i.get(R),K=w.length>1;if(K)for(let lt=0;lt<w.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<w.length;lt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let St=i.get(w[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,St,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,Q,s.NEAREST),l===!0&&(Ii.length=0,Ii.push(s.COLOR_ATTACHMENT0+lt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ii.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ii))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<w.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let St=i.get(w[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,St,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Se(R){return Math.min(n.maxSamples,R.samples)}function ct(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function He(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ft(R,w){let H=R.colorSpace,it=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ls&&H!==Ki&&(ee.getTransfer(H)===he?(it!==Ce||Q!==Ne)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",H)),w}function zt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=tt,this.getTextureUnits=_t,this.setTextureUnits=bt,this.setTexture2D=vt,this.setTexture2DArray=wt,this.setTexture3D=Lt,this.setTextureCube=xt,this.rebindTextures=Ci,this.setupRenderTarget=Pi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=bi,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ct,this.dispose=W}function Pv(s,t){function e(i,n=Ki){let r,a=ee.getTransfer(n);if(i===Ne)return s.UNSIGNED_BYTE;if(i===vo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===xo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Wc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===qc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===zc)return s.BYTE;if(i===Vc)return s.SHORT;if(i===Zs)return s.UNSIGNED_SHORT;if(i===go)return s.INT;if(i===yi)return s.UNSIGNED_INT;if(i===Xe)return s.FLOAT;if(i===pi)return s.HALF_FLOAT;if(i===$c)return s.ALPHA;if(i===Xc)return s.RGB;if(i===Ce)return s.RGBA;if(i===an)return s.DEPTH_COMPONENT;if(i===dn)return s.DEPTH_STENCIL;if(i===Js)return s.RED;if(i===yo)return s.RED_INTEGER;if(i===fn)return s.RG;if(i===_o)return s.RG_INTEGER;if(i===Mo)return s.RGBA_INTEGER;if(i===zr||i===Vr||i===Wr||i===qr)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bo||i===So||i===wo||i===Eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===To||i===Ao||i===Ro||i===Co||i===Po||i===$r||i===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===To||i===Ao)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ro)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Co)return r.COMPRESSED_R11_EAC;if(i===Po)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$r)return r.COMPRESSED_RG11_EAC;if(i===Io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lo||i===No||i===Do||i===Uo||i===Fo||i===Oo||i===ko||i===Bo||i===Ho||i===Go||i===zo||i===Vo||i===Wo||i===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Do)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ko)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Go)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Xo||i===Yo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$o)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ko||i===Zo||i===Xr||i===Jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ps?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xt({vertexShader:Iv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new ds(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends on{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",m=new gh,v={},b=e.getContextAttributes(),M=null,_=null,A=[],S=[],y=new Mt,T=null,L=null,C=new ni;C.viewport=new re;let O=new ni;O.viewport=new re;let k=[C,O],D=new po,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let vt=A[j];return vt===void 0&&(vt=new Gs,A[j]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(j){let vt=A[j];return vt===void 0&&(vt=new Gs,A[j]=vt),vt.getGripSpace()},this.getHand=function(j){let vt=A[j];return vt===void 0&&(vt=new Gs,A[j]=vt),vt.getHandSpace()};function J(j){let vt=S.indexOf(j.inputSource);if(vt===-1)return;let wt=A[vt];wt!==void 0&&(wt.update(j.inputSource,j.frame,c||a),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function z(){n.removeEventListener("select",J),n.removeEventListener("selectstart",J),n.removeEventListener("selectend",J),n.removeEventListener("squeeze",J),n.removeEventListener("squeezestart",J),n.removeEventListener("squeezeend",J),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",et);for(let j=0;j<A.length;j++){let vt=S[j];vt!==null&&(S[j]=null,A[j].disconnect(vt))}B=null,W=null,m.reset();for(let j in v)delete v[j];if(t.setRenderTarget(M),p=null,d=null,u=null,n=null,_=null,Jt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",J),n.addEventListener("selectstart",J),n.addEventListener("selectend",J),n.addEventListener("squeeze",J),n.addEventListener("squeezestart",J),n.addEventListener("squeezeend",J),n.addEventListener("end",z),n.addEventListener("inputsourceschange",et),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,xt=null;b.depth&&(xt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=b.stencil?dn:an,Lt=b.stencil?ps:yi);let Vt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Vt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new we(d.textureWidth,d.textureHeight,{format:Ce,type:Ne,depthTexture:new Di(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new we(p.framebufferWidth,p.framebufferHeight,{format:Ce,type:Ne,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Jt.setContext(n),Jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(j){for(let vt=0;vt<j.removed.length;vt++){let wt=j.removed[vt],Lt=S.indexOf(wt);Lt>=0&&(S[Lt]=null,A[Lt].disconnect(wt))}for(let vt=0;vt<j.added.length;vt++){let wt=j.added[vt],Lt=S.indexOf(wt);if(Lt===-1){for(let Vt=0;Vt<A.length;Vt++)if(Vt>=S.length){S.push(wt),Lt=Vt;break}else if(S[Vt]===null){S[Vt]=wt,Lt=Vt;break}if(Lt===-1)break}let xt=A[Lt];xt&&xt.connect(wt)}}function X(j,vt){vt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(vt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let vt=j.near,wt=j.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),D.near=O.near=C.near=vt,D.far=O.far=C.far=wt,(B!==D.near||W!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,W=D.far),D.layers.mask=j.layers.mask|6,C.layers.mask=D.layers.mask&-5,O.layers.mask=D.layers.mask&-3;let Lt=j.parent,xt=D.cameras;X(D,Lt);for(let Vt=0;Vt<xt.length;Vt++)X(xt[Vt],Lt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),tt(j,D,Lt)};function tt(j,vt,wt){wt===null?j.matrix.copy(vt.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(vt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(vt.projectionMatrix),j.projectionMatrixInverse.copy(vt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ks*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(j){return v[j]};let _t=null;function bt(j,vt){if(h=vt.getViewerPose(c||a),f=vt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Lt=!1;wt.length!==D.cameras.length&&(D.cameras.length=0,Lt=!0);for(let Ut=0;Ut<wt.length;Ut++){let de=wt[Ut],_e=null;if(p!==null)_e=p.getViewport(de);else{let Ke=u.getViewSubImage(d,de);_e=Ke.viewport,Ut===0&&(t.setRenderTargetTextures(_,Ke.colorTexture,Ke.depthStencilTexture),t.setRenderTarget(_))}let Qt=k[Ut];Qt===void 0&&(Qt=new ni,Qt.layers.enable(Ut),Qt.viewport=new re,k[Ut]=Qt),Qt.matrix.fromArray(de.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(de.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(_e.x,_e.y,_e.width,_e.height),Ut===0&&(D.matrix.copy(Qt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Lt===!0&&D.cameras.push(Qt)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ut=u.getDepthInformation(wt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,n.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ut=0;Ut<wt.length;Ut++){let de=wt[Ut].camera;if(de){let _e=v[de];_e||(_e=new Cr,v[de]=_e);let Qt=u.getCameraImage(de);_e.sourceTexture=Qt}}}}for(let wt=0;wt<A.length;wt++){let Lt=S[wt],xt=A[wt];Lt!==null&&xt!==void 0&&xt.update(Lt,vt,c||a)}_t&&_t(j,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),f=null}let Jt=new kd;Jt.setAnimationLoop(bt),this.setAnimationLoop=function(j){_t=j},this.dispose=function(){}}},Nv=new $t,Yd=new Gt;Yd.set(-1,0,0,0,1,0,0,0,1);function Dv(s,t){function e(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function i(m,v){v.color.getRGB(m.fogColor.value,nh(s)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function n(m,v,b,M,_){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(m,v):v.isMeshLambertMaterial?(r(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(m,v),u(m,v)):v.isMeshPhongMaterial?(r(m,v),h(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(m,v),d(m,v),v.isMeshPhysicalMaterial&&p(m,v,_)):v.isMeshMatcapMaterial?(r(m,v),f(m,v)):v.isMeshDepthMaterial?r(m,v):v.isMeshDistanceMaterial?(r(m,v),x(m,v)):v.isMeshNormalMaterial?r(m,v):v.isLineBasicMaterial?(a(m,v),v.isLineDashedMaterial&&o(m,v)):v.isPointsMaterial?l(m,v,b,M):v.isSpriteMaterial?c(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,e(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===fi&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,e(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===fi&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,e(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,e(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let b=t.get(v),M=b.envMap,_=b.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yd),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,m.aoMapTransform))}function a(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform))}function o(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function l(m,v,b,M){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*b,m.scale.value=M*.5,v.map&&(m.map.value=v.map,e(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,e(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,e(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function h(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function u(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function d(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function p(m,v,b){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===fi&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,v){v.matcap&&(m.matcap.value=v.matcap)}function x(m,v){let b=t.get(v).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Uv(s,t,e,i){let n={},r={};function a(b,M){let _=M.program;i.uniformBlockBinding(b,_,n[b.id])}function o(b,M){let _=n[b.id];_===void 0&&(f(b),_=l(b),n[b.id]=_,b.addEventListener("dispose",m));let A=M.program;i.updateUBOMapping(b,A);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let M=s.createBuffer(),_=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(b){let M=n[b.id],_=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let S=0,y=_.length;S<y;S++){let T=_[S];if(Array.isArray(T))for(let L=0,C=T.length;L<C;L++)h(T[L],S,L,A);else h(T,S,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,M,_,A){if(d(b,M,_,A)===!0){let S=b.__offset,y=b.value;if(Array.isArray(y)){let T=0;for(let L=0;L<y.length;L++){let C=y[L],O=x(C,!0);u(C,b.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,b.__data)}}function u(b,M,_){typeof b=="number"||typeof b=="boolean"?M[_]=b:b.isMatrix3?(M[_]=b.elements[0],M[_+1]=b.elements[1],M[_+2]=b.elements[2],M[_+3]=0,M[_+4]=b.elements[3],M[_+5]=b.elements[4],M[_+6]=b.elements[5],M[_+7]=0,M[_+8]=b.elements[6],M[_+9]=b.elements[7],M[_+10]=b.elements[8],M[_+11]=0):ArrayBuffer.isView(b)?M.set(b.subarray(0,M.length-_),_):b.toArray(M,_)}function d(b,M,_,A){let S=b.value,y=M+"_"+_;if(Array.isArray(S)){A[y]===void 0&&(A[y]=[]);let T=A[y],L=!1;for(let C=0;C<S.length;C++)p(S[C],T,C)===!0&&(L=!0);return L}return p(S,A,y)}function p(b,M,_){if(M[_]===void 0)return typeof b=="number"||typeof b=="boolean"?M[_]=b:ArrayBuffer.isView(b)?M[_]=b.slice():M[_]=b.clone(),!0;{let A=M[_];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return M[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function f(b){let M=b.uniforms,_=0,A=16;for(let y=0,T=M.length;y<T;y++){let L=Array.isArray(M[y])?M[y]:[M[y]];for(let C=0,O=L.length;C<O;C++){let k=L[C],D=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(M[y])||Array.isArray(k.value),W=_;for(let z=0,et=D.length;z<et;z++){let X=D[z],tt=x(X,B),_t=_%A,bt=_t%tt.boundary,Jt=_t+bt;_+=bt,Jt!==0&&A-Jt<tt.storage&&(_+=A-Jt),z===0&&(W=_),_+=tt.storage}let J=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new J((_-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let S=_%A;return S>0&&(_+=A-S),b.__size=_,b.__cache={},this}function x(b,M){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",b),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(b){let M=b.target;M.removeEventListener("dispose",m),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function v(){for(let b in n)s.deleteBuffer(n[b]);n={},r={}}return{bind:a,update:o,dispose:v}}var Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pn=null;function Ov(){return pn===null&&(pn=new xi(Fv,16,16,fn,pi),pn.name="DFG_LUT",pn.minFilter=pe,pn.magFilter=pe,pn.wrapS=sn,pn.wrapT=sn,pn.generateMipmaps=!1,pn.needsUpdate=!0),pn}var sl=class{constructor(t={}){let{canvas:e=cd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ne}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=p,m=new Set([Mo,_o,yo]),v=new Set([Ne,yi,Zs,ps,vo,xo]),b=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,y=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,k=null,D=null,B=null,W=null;this._outputColorSpace=hi;let J=0,z=0,et=null,X=-1,tt=null,_t=new re,bt=new re,Jt=null,j=new Ht(0),vt=0,wt=e.width,Lt=e.height,xt=1,Vt=null,Fe=null,Ut=new re(0,0,wt,Lt),de=new re(0,0,wt,Lt),_e=!1,Qt=new us,Ke=new Xa,Ae=!1,Ri=!1,Me=new $t,Bi=new P,Ze=new re,bi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ci=!1;function Pi(){return et===null?xt:1}let F=i;function Ii(E,N){return e.getContext(E,N)}let be,Se,ct,He,Ft,zt,R,w,H,it,Q,ot,ht,K,Z,lt,St,I,Y,nt,rt,ft,pt;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",mt,!1),F===null){let N="webgl2";if(F=Ii(N,E),F===null)throw Ii(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(E){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Nt("WebGLRenderer: "+E.message),E}function Ot(){be=new Yg(F),be.init(),rt=new Pv(F,be),Se=new Og(F,be,t,rt),ct=new Rv(F,be),Se.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),D=F.createFramebuffer(),B=F.createFramebuffer(),W=F.createFramebuffer(),He=new Jg(F),Ft=new pv,zt=new Cv(F,be,ct,Ft,Se,rt,He),R=new Xg(C),w=new Zp(F),ft=new Ug(F,w),H=new Kg(F,w,He,ft),it=new Qg(F,H,w,ft,He),I=new jg(F,Se,zt),Z=new kg(Ft),Q=new fv(C,R,be,Se,ft,Z),ot=new Dv(C,Ft),ht=new gv,K=new bv(be),St=new Dg(C,R,ct,it,f,l),lt=new Av(C,it,Se),pt=new Uv(F,He,Se,ct),Y=new Fg(F,be,He),nt=new Zg(F,be,He),He.programs=Q.programs,C.capabilities=Se,C.extensions=be,C.properties=Ft,C.renderLists=ht,C.shadowMap=lt,C.state=ct,C.info=He}x!==Ne&&(L=new e1(x,e.width,e.height,o,n,r));let st=new vh(C,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(E){E===void 0||E===xt||(xt=E,this.setSize(wt,Lt,!1))},this.getSize=function(E){return E.set(wt,Lt)},this.setSize=function(E,N,$=!0){if(st.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,Lt=N,e.width=Math.floor(E*xt),e.height=Math.floor(N*xt),$===!0&&(e.style.width=E+"px",e.style.height=N+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(wt*xt,Lt*xt).floor()},this.setDrawingBufferSize=function(E,N,$){wt=E,Lt=N,xt=$,e.width=Math.floor(E*$),e.height=Math.floor(N*$),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(x===Ne){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(_t)},this.getViewport=function(E){return E.copy(Ut)},this.setViewport=function(E,N,$,G){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,N,$,G),ct.viewport(_t.copy(Ut).multiplyScalar(Pi()).round())},this.getScissor=function(E){return E.copy(de)},this.setScissor=function(E,N,$,G){E.isVector4?de.set(E.x,E.y,E.z,E.w):de.set(E,N,$,G),ct.scissor(bt.copy(de).multiplyScalar(Pi()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){ct.setScissorTest(_e=E)},this.setOpaqueSort=function(E){Vt=E},this.setTransparentSort=function(E){Fe=E},this.getClearColor=function(E){return E.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,$=!0){let G=0;if(E){let V=!1;if(et!==null){let ut=et.texture.format;V=m.has(ut)}if(V){let ut=et.texture.type,Et=v.has(ut),dt=St.getClearColor(),yt=St.getClearAlpha(),Pt=dt.r,Bt=dt.g,te=dt.b;Et?(b[0]=Pt,b[1]=Bt,b[2]=te,b[3]=yt,F.clearBufferuiv(F.COLOR,0,b)):(M[0]=Pt,M[1]=Bt,M[2]=te,M[3]=yt,F.clearBufferiv(F.COLOR,0,M))}else G|=F.COLOR_BUFFER_BIT}N&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),L!==null&&L.dispose(),St.dispose(),ht.dispose(),K.dispose(),zt.dispose(),Ft.dispose(),R.dispose(),it.dispose(),H.dispose(),ft.dispose(),pt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",kh),st.removeEventListener("sessionend",Bh),ts.stop()};function Wt(E){E.preventDefault(),br("WebGLRenderer: Context Lost."),O=!0}function Ct(){br("WebGLRenderer: Context Restored."),O=!1;let E=He.autoReset,N=lt.enabled,$=lt.autoUpdate,G=lt.needsUpdate,V=lt.type;Ot(),He.autoReset=E,lt.enabled=N,lt.autoUpdate=$,lt.needsUpdate=G,lt.type=V}function mt(E){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qt(E){let N=E.target;N.removeEventListener("dispose",qt),Oe(N)}function Oe(E){Hi(E),Ft.remove(E)}function Hi(E){let N=Ft.get(E).programs;N!==void 0&&(N.forEach(function($){Q.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,$,G,V,ut){N===null&&(N=bi);let Et=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=Of(E,N,$,G,V);ct.setMaterial(G,Et);let yt=$.index,Pt=1;if(G.wireframe===!0){if(yt=H.getWireframeAttribute($),yt===void 0)return;Pt=2}let Bt=$.drawRange,te=$.attributes.position,Rt=Bt.start*Pt,Zt=(Bt.start+Bt.count)*Pt;ut!==null&&(Rt=Math.max(Rt,ut.start*Pt),Zt=Math.min(Zt,(ut.start+ut.count)*Pt)),yt!==null?(Rt=Math.max(Rt,0),Zt=Math.min(Zt,yt.count)):te!=null&&(Rt=Math.max(Rt,0),Zt=Math.min(Zt,te.count));let Re=Zt-Rt;if(Re<0||Re===1/0)return;ft.setup(V,G,dt,$,yt);let me,fe=Y;if(yt!==null&&(me=w.get(yt),fe=nt,fe.setIndex(me)),V.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*Pi()),fe.setMode(F.LINES)):fe.setMode(F.TRIANGLES);else if(V.isLine){let Qe=G.linewidth;Qe===void 0&&(Qe=1),ct.setLineWidth(Qe*Pi()),V.isLineSegments?fe.setMode(F.LINES):V.isLineLoop?fe.setMode(F.LINE_LOOP):fe.setMode(F.LINE_STRIP)}else V.isPoints?fe.setMode(F.POINTS):V.isSprite&&fe.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(be.get("WEBGL_multi_draw"))fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Qe=V._multiDrawStarts,Tt=V._multiDrawCounts,li=V._multiDrawCount,ce=yt?w.get(yt).bytesPerElement:1,es=Ft.get(G).currentProgram.getUniforms();for(let ti=0;ti<li;ti++)es.setValue(F,"_gl_DrawID",ti),fe.render(Qe[ti]/ce,Tt[ti])}else if(V.isInstancedMesh)fe.renderInstances(Rt,Re,V.count);else if($.isInstancedBufferGeometry){let Qe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Tt=Math.min($.instanceCount,Qe);fe.renderInstances(Rt,Re,Tt)}else fe.render(Rt,Re)};function Oh(E,N,$,G){k!==null&&E.isNodeMaterial&&k.setObject(G,E),Ae===!0&&Z.setState(E,$,!1),E.transparent===!0&&E.side===Te&&E.forceSinglePass===!1?(E.side=fi,E.needsUpdate=!0,or(E,N,G),E.side=hn,E.needsUpdate=!0,or(E,N,G),E.side=Te):or(E,N,G)}this.compile=function(E,N,$=null){$===null&&($=E),k!==null&&k.renderStart(E,N,$),S=K.get($),S.init(N),T.push(S),$.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),E!==$&&E.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Ri=this.localClippingEnabled,Ae=Z.init(this.clippingPlanes,Ri),Ae===!0&&Z.setGlobalState(this.clippingPlanes,N),k!==null&&lt.render(S.state.shadowsArray,$,N);let G=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ut=V.material;if(ut)if(Array.isArray(ut))for(let Et=0;Et<ut.length;Et++){let dt=ut[Et];Oh(dt,$,N,V),G.add(dt)}else Oh(ut,$,N,V),G.add(ut)}),S=T.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(E,N,$=null){let G=this.compile(E,N,$);return new Promise(V=>{function ut(){if(G.forEach(function(Et){let yt=Ft.get(Et).currentProgram;(yt===void 0||yt.isReady())&&G.delete(Et)}),G.size===0){V(E);return}setTimeout(ut,10)}be.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Kl=null;function Uf(E){Kl&&Kl(E)}function kh(){ts.stop()}function Bh(){ts.start()}let ts=new kd;ts.setAnimationLoop(Uf),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(E){Kl=E,st.setAnimationLoop(E),E===null?ts.stop():ts.start()},st.addEventListener("sessionstart",kh),st.addEventListener("sessionend",Bh),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;k!==null&&k.renderStart(E,N);let $=st.enabled===!0&&st.isPresenting===!0,G=L!==null&&(et===null||$)&&L.begin(C,et);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,N,et),S=K.get(E,T.length),S.init(N),S.state.textureUnits=zt.getTextureUnits(),T.push(S),Me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ke.setFromArrayCamera(N):Qt.setFromProjectionMatrix(Me,Ni,N.reversedDepth),Ri=this.localClippingEnabled,Ae=Z.init(this.clippingPlanes,Ri),A=ht.get(E,y.length),A.init(),y.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&Zl(Et,N,-1/0,C.sortObjects)}Zl(E,N,0,C.sortObjects),A.finish(),k!==null&&k.updateLights(S.state.lightsArray),C.sortObjects===!0&&A.sort(Vt,Fe),Ci=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ci&&St.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Z.beginShadows();let V=S.state.shadowsArray;if(lt.render(V,E,N),Ae===!0&&Z.endShadows(),(G&&L.hasRenderPass())===!1){let Et=A.opaque,dt=A.transmissive;if(S.setupLights(),N.isArrayCamera){let yt=N.cameras;if(dt.length>0)for(let Pt=0,Bt=yt.length;Pt<Bt;Pt++){let te=yt[Pt];Gh(Et,dt,E,te)}Ci&&St.render(E);for(let Pt=0,Bt=yt.length;Pt<Bt;Pt++){let te=yt[Pt];Hh(A,E,te,te.viewport)}}else dt.length>0&&Gh(Et,dt,E,N),Ci&&St.render(E),Hh(A,E,N)}et!==null&&z===0&&(zt.updateMultisampleRenderTarget(et),zt.updateRenderTargetMipmap(et)),G&&L.end(C),E.isScene===!0&&E.onAfterRender(C,E,N),ft.resetDefaultState(),X=-1,tt=null,T.pop(),T.length>0?(S=T[T.length-1],zt.setTextureUnits(S.state.textureUnits),Ae===!0&&Z.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,k!==null&&k.renderEnd()};function Zl(E,N,$,G){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Et=N.isArrayCamera?Ke:Qt;if(!E.frustumCulled||E.intersectsFrustum(Et)){G&&Ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Me);let dt=it.update(E),yt=E.material;yt.visible&&A.push(E,dt,yt,$,Ze.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let Et=N.isArrayCamera?Ke:Qt;if(!E.frustumCulled||E.intersectsFrustum(Et)){let dt=it.update(E),yt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ze.copy(E.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ze.copy(dt.boundingSphere.center)),Ze.applyMatrix4(E.matrixWorld).applyMatrix4(Me)),Array.isArray(yt)){let Pt=dt.groups;for(let Bt=0,te=Pt.length;Bt<te;Bt++){let Rt=Pt[Bt],Zt=yt[Rt.materialIndex];Zt&&Zt.visible&&A.push(E,dt,Zt,$,Ze.z,Rt,N)}}else yt.visible&&A.push(E,dt,yt,$,Ze.z,null,N)}}}let ut=E.children;for(let Et=0,dt=ut.length;Et<dt;Et++)Zl(ut[Et],N,$,G)}function Hh(E,N,$,G){let{opaque:V,transmissive:ut,transparent:Et}=E;S.setupLightsView($),Ae===!0&&Z.setGlobalState(C.clippingPlanes,$),G&&ct.viewport(_t.copy(G)),V.length>0&&ea(V,N,$),ut.length>0&&ea(ut,N,$),Et.length>0&&ea(Et,N,$),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Gh(E,N,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Rt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new we(1,1,{generateMipmaps:!0,type:Rt?pi:Ne,minFilter:Yi,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ut=S.state.transmissionRenderTarget[G.id],Et=G.viewport||_t;ut.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let dt=C.getRenderTarget(),yt=C.getActiveCubeFace(),Pt=C.getActiveMipmapLevel();C.setRenderTarget(ut),C.getClearColor(j),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),Ci&&St.render($);let Bt=C.toneMapping;C.toneMapping=Fi;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),Ae===!0&&Z.setGlobalState(C.clippingPlanes,G),ea(E,$,G),zt.updateMultisampleRenderTarget(ut),zt.updateRenderTargetMipmap(ut),be.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Zt=0,Re=N.length;Zt<Re;Zt++){let me=N[Zt],{object:fe,geometry:Qe,material:Tt,group:li}=me;if(Tt.side===Te&&fe.layers.test(G.layers)){let ce=Tt.side;Tt.side=fi,Tt.needsUpdate=!0,zh(fe,$,G,Qe,Tt,li),Tt.side=ce,Tt.needsUpdate=!0,Rt=!0}}Rt===!0&&(zt.updateMultisampleRenderTarget(ut),zt.updateRenderTargetMipmap(ut))}C.setRenderTarget(dt,yt,Pt),C.setClearColor(j,vt),te!==void 0&&(G.viewport=te),C.toneMapping=Bt}function ea(E,N,$){let G=N.isScene===!0?N.overrideMaterial:null;for(let V=0,ut=E.length;V<ut;V++){let Et=E[V],{object:dt,geometry:yt,group:Pt}=Et,Bt=Et.material;Bt.allowOverride===!0&&G!==null&&(Bt=G),dt.layers.test($.layers)&&zh(dt,N,$,yt,Bt,Pt)}}function zh(E,N,$,G,V,ut){k!==null&&V.isNodeMaterial&&k.setObject(E,V),E.onBeforeRender(C,N,$,G,V,ut),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(C,N,$,G,E,ut),V.transparent===!0&&V.side===Te&&V.forceSinglePass===!1?(V.side=fi,V.needsUpdate=!0,C.renderBufferDirect($,N,G,V,E,ut),V.side=hn,V.needsUpdate=!0,C.renderBufferDirect($,N,G,V,E,ut),V.side=Te):C.renderBufferDirect($,N,G,V,E,ut),E.onAfterRender(C,N,$,G,V,ut)}function Vh(E){let N=0;for(let $ of E)$.texture!==null&&N++;return N}function or(E,N,$){N.isScene!==!0&&(N=bi);let G=Ft.get(E),V=S.state.lights,ut=S.state.shadowsArray,Et=V.state.version,dt=Q.getParameters(E,V.state,ut,N,$,S.state.lightProbeGridArray),yt=Q.getProgramCacheKey(dt),Pt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Bt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,Bt),G.envMapRotation=G.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",qt),Pt=new Map,G.programs=Pt,G.programVariants=new Map);let te=Pt.get(yt);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===Et)return qh(E,dt),te}else dt.uniforms=Q.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,$,dt),E.onBeforeCompile(dt,C),te=Q.acquireProgram(dt,yt),Pt.set(yt,te),G.uniforms=dt.uniforms;let Rt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Rt.clippingPlanes=Z.uniform),qh(E,dt),G.needsLights=Bf(E),G.lightsStateVersion=Et,G.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.sunLights.value=V.state.sun,Rt.sunLightShadows.value=V.state.sunShadow,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.sunShadowMatrix.value=V.state.sunShadowMatrix,Rt.sunShadowCascade.value=V.state.sunShadowCascade,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Vh(S.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function Ff(E,N,$,G,V){let ut=Ft.get(E),Et=ut.currentProgram.id+","+G+","+V,dt=ut.programVariants.get(Et);return dt===void 0?(dt=or(E,N,$),ut.programVariants.set(Et,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=G,ut.toneMapping=V),dt}function Wh(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=js.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function qh(E,N){let $=Ft.get(E);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function Of(E,N,$,G,V){N.isScene!==!0&&(N=bi),zt.resetTextureUnits();let ut=N.fog,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,dt=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ee.workingColorSpace,yt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pt=R.get(G.envMap||Et,yt),Bt=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,te=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!$.morphAttributes.position,Zt=!!$.morphAttributes.normal,Re=!!$.morphAttributes.color,me=Fi;G.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(me=C.toneMapping);let fe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Qe=fe!==void 0?fe.length:0,Tt=Ft.get(G),li=S.state.lights;if(Ae===!0&&(Ri===!0||E!==tt)){let ve=E===tt&&G.id===X;Z.setState(G,E,ve)}let ce=!1,es=!1;G.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==li.state.version||V.isBatchedMesh&&Tt.batching===!1||!V.isBatchedMesh&&Tt.batching===!0||V.isBatchedMesh&&Tt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Tt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Tt.instancing===!1||!V.isInstancedMesh&&Tt.instancing===!0||V.isSkinnedMesh&&Tt.skinning===!1||!V.isSkinnedMesh&&Tt.skinning===!0||V.isInstancedMesh&&Tt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Tt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Tt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Tt.instancingMorph===!1&&V.morphTexture!==null||Tt.envMap!==Pt||G.fog===!0&&Tt.fog!==ut||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Z.numPlanes||Tt.numIntersection!==Z.numIntersection)||Tt.vertexAlphas!==Bt||Tt.vertexTangents!==te||Tt.morphTargets!==Rt||Tt.morphNormals!==Zt||Tt.morphColors!==Re||Tt.morphTargetsCount!==Qe||Tt.numLightProbeGrids!==Vh(S.state.lightProbeGridArray)?ce=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==me)&&(es=!0):(ce=!0,Tt.__version=G.version);let ti=Tt.currentProgram;(ce===!0||es===!0)&&(ti=es===!0?Ff(G,N,V,dt,me):or(G,N,V),k&&G.isNodeMaterial&&k.onUpdateProgram(G,ti,Tt));let ia=!1,Ln=!1,is=!1,oe=ti.getUniforms(),qe=Tt.uniforms;if(ct.useProgram(ti.program)&&(ia=!0,Ln=!0,is=!0),G.id!==X&&(X=G.id,Ln=!0),ia||tt!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),oe.setValue(F,"projectionMatrix",E.projectionMatrix),oe.setValue(F,"viewMatrix",E.matrixWorldInverse);let Ge=oe.map.cameraPosition;Ge!==void 0&&Ge.setValue(F,Bi.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&oe.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&oe.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,Ln=!0,is=!0)}if(Tt.needsLights&&(li.state.sunShadowMap.length>0&&oe.setValue(F,"sunShadowMap",li.state.sunShadowMap,zt),li.state.directionalShadowMap.length>0&&oe.setValue(F,"directionalShadowMap",li.state.directionalShadowMap,zt),li.state.spotShadowMap.length>0&&oe.setValue(F,"spotShadowMap",li.state.spotShadowMap,zt),li.state.pointShadowMap.length>0&&oe.setValue(F,"pointShadowMap",li.state.pointShadowMap,zt)),V.isSkinnedMesh){oe.setOptional(F,V,"bindMatrix"),oe.setOptional(F,V,"bindMatrixInverse");let ve=V.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),oe.setValue(F,"boneTexture",ve.boneTexture,zt))}V.isBatchedMesh&&(oe.setOptional(F,V,"batchingTexture"),oe.setValue(F,"batchingTexture",V._matricesTexture,zt),oe.setOptional(F,V,"batchingIdTexture"),oe.setValue(F,"batchingIdTexture",V._indirectTexture,zt),oe.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&oe.setValue(F,"batchingColorTexture",V._colorsTexture,zt));let Gi=$.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&I.update(V,$,ti),(Ln||Tt.receiveShadow!==V.receiveShadow)&&(Tt.receiveShadow=V.receiveShadow,oe.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null&&(qe.envMapIntensity.value=N.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Ov()),Ln){if(oe.setValue(F,"toneMappingExposure",C.toneMappingExposure),Tt.needsLights&&kf(qe,is),ut&&G.fog===!0&&ot.refreshFogUniforms(qe,ut),ot.refreshMaterialUniforms(qe,G,xt,Lt,S.state.transmissionRenderTarget[E.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let ve=_,Ge=0;for(let tn of S.state.lightProbeGridArray)tn.texture!==null&&(ve.textures[Ge]=tn.texture,ve.min[Ge]=tn.boundingBox.min,ve.max[Ge]=tn.boundingBox.max,ve.resolution[Ge]=tn.resolution,ve.intensity[Ge]=tn.intensity,Ge++);for(let tn in ve)ve[tn].length=Ge;qe.probesSH.value=ve.textures,qe.probesMin.value=ve.min,qe.probesMax.value=ve.max,qe.probesResolution.value=ve.resolution,qe.probesIntensity.value=ve.intensity}js.upload(F,Wh(Tt),qe,zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(js.upload(F,Wh(Tt),qe,zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&oe.setValue(F,"center",V.center),oe.setValue(F,"modelViewMatrix",V.modelViewMatrix),oe.setValue(F,"normalMatrix",V.normalMatrix),oe.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let ve=G.uniformsGroups;for(let Ge=0,tn=ve.length;Ge<tn;Ge++){let Xh=ve[Ge];pt.update(Xh,ti),pt.bind(Xh,ti)}}return ti}function kf(E,N){E.ambientLightColor.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Bf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(E,N,$){let G=Ft.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ft.get(E.texture).__webglTexture=N,Ft.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:$,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let $=Ft.get(E);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,$=0){et=E,J=N,z=$;let G=null,V=!1,ut=!1;if(E){let dt=Ft.get(E);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(F.FRAMEBUFFER,dt.__webglFramebuffer),_t.copy(E.viewport),bt.copy(E.scissor),Jt=E.scissorTest,ct.viewport(_t),ct.scissor(bt),ct.setScissorTest(Jt),X=-1;return}else if(dt.__webglFramebuffer===void 0)zt.setupRenderTarget(E);else if(dt.__hasExternalTextures)zt.rebindTextures(E,Ft.get(E.texture).__webglTexture,Ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Bt=E.depthTexture;if(dt.__boundDepthTexture!==Bt){if(Bt!==null&&Ft.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(E)}}let yt=E.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ut=!0);let Pt=Ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pt[N])?G=Pt[N][$]:G=Pt[N],V=!0):E.samples>0&&zt.useMultisampledRTT(E)===!1?G=Ft.get(E).__webglMultisampledFramebuffer:Array.isArray(Pt)?G=Pt[$]:G=Pt,_t.copy(E.viewport),bt.copy(E.scissor),Jt=E.scissorTest}else _t.copy(Ut).multiplyScalar(xt).round(),bt.copy(de).multiplyScalar(xt).round(),Jt=_e;if($!==0&&(G=D),ct.bindFramebuffer(F.FRAMEBUFFER,G)&&ct.drawBuffers(E,G),ct.viewport(_t),ct.scissor(bt),ct.setScissorTest(Jt),V){let dt=Ft.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,$)}else if(ut){let dt=N;for(let yt=0;yt<E.textures.length;yt++){let Pt=Ft.get(E.textures[yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+yt,Pt.__webglTexture,$,dt)}}else if(E!==null&&$!==0){let dt=Ft.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,$)}X=-1};function $h(E){let N=Ft.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=Se.textureFormatReadable(E.format),N.__typeReadable=Se.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,$,G,V,ut,Et,dt=0){if(!(E&&E.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt){let Pt=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,yt);try{let Bt=E.textures[dt],te=Bt.format,Rt=Bt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let Zt=$h(Bt);if(Zt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-G&&$>=0&&$<=E.height-V&&F.readPixels(N,$,G,V,rt.convert(te),rt.convert(Rt),ut)}finally{ct.bindFramebuffer(F.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,N,$,G,V,ut,Et,dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et]),Array.isArray(yt)&&(yt=yt[0]),yt)if(N>=0&&N<=E.width-G&&$>=0&&$<=E.height-V){let Pt=ct.getBoundFramebuffer(F.READ_FRAMEBUFFER);ct.bindFramebuffer(F.READ_FRAMEBUFFER,yt);let Bt=E.textures[dt],te=Bt.format,Rt=Bt.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let Zt=$h(Bt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Re),F.bufferData(F.PIXEL_PACK_BUFFER,ut.byteLength,F.STREAM_READ),F.readPixels(N,$,G,V,rt.convert(te),rt.convert(Rt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(F.READ_FRAMEBUFFER,Pt);let me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ud(F,me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Re),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ut),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Re),F.deleteSync(me),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,$=0){let G=Math.pow(2,-$),V=Math.floor(E.image.width*G),ut=Math.floor(E.image.height*G),Et=N!==null?N.x:0,dt=N!==null?N.y:0;zt.setTexture2D(E,0),ct.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Et,dt,V,ut),ct.unbindTexture()},this.copyTextureToTexture=function(E,N,$=null,G=null,V=0,ut=0){let Et,dt,yt,Pt,Bt,te,Rt,Zt,Re,me=E.isCompressedTexture?E.mipmaps[ut]:E.image;if($!==null)Et=$.max.x-$.min.x,dt=$.max.y-$.min.y,yt=$.isBox3?$.max.z-$.min.z:1,Pt=$.min.x,Bt=$.min.y,te=$.isBox3?$.min.z:0;else{let oe=Math.pow(2,-V);Et=Math.floor(E.width*oe),dt=Math.floor(E.height*oe),E.isDataArrayTexture?yt=me.depth:E.isData3DTexture?yt=Math.floor(me.depth*oe):yt=1,Pt=0,Bt=0,te=0}G!==null?(Rt=G.x,Zt=G.y,Re=G.z):(Rt=0,Zt=0,Re=0);let fe=rt.convert(N.format),Qe=rt.convert(N.type),Tt;N.isData3DTexture?(zt.setTexture3D(N,0),Tt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(zt.setTexture2DArray(N,0),Tt=F.TEXTURE_2D_ARRAY):(zt.setTexture2D(N,0),Tt=F.TEXTURE_2D),ct.activeTexture(F.TEXTURE0),ct.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ct.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ct.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let li=ct.getParameter(F.UNPACK_ROW_LENGTH),ce=ct.getParameter(F.UNPACK_IMAGE_HEIGHT),es=ct.getParameter(F.UNPACK_SKIP_PIXELS),ti=ct.getParameter(F.UNPACK_SKIP_ROWS),ia=ct.getParameter(F.UNPACK_SKIP_IMAGES);ct.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,Pt),ct.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,te);let Ln=E.isDataArrayTexture||E.isData3DTexture,is=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let oe=Ft.get(E),qe=Ft.get(N),Gi=Ft.get(oe.__renderTarget),ve=Ft.get(qe.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,Gi.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ge=0;Ge<yt;Ge++)Ln&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(E).__webglTexture,V,te+Ge),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(N).__webglTexture,ut,Re+Ge)),F.blitFramebuffer(Pt,Bt,Pt+Et,Bt+dt,Rt,Zt,Rt+Et,Zt+dt,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Ft.has(E)){let oe=Ft.get(E),qe=Ft.get(N);ct.bindFramebuffer(F.READ_FRAMEBUFFER,B),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Gi=0;Gi<yt;Gi++)Ln?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,oe.__webglTexture,V,te+Gi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,oe.__webglTexture,V),is?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.__webglTexture,ut,Re+Gi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qe.__webglTexture,ut),V!==0?F.blitFramebuffer(Pt,Bt,Pt+Et,Bt+dt,Rt,Zt,Rt+Et,Zt+dt,F.COLOR_BUFFER_BIT,F.NEAREST):is?F.copyTexSubImage3D(Tt,ut,Rt,Zt,Re+Gi,Pt,Bt,Et,dt):F.copyTexSubImage2D(Tt,ut,Rt,Zt,Pt,Bt,Et,dt);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else is?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Tt,ut,Rt,Zt,Re,Et,dt,yt,fe,Qe,me.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Tt,ut,Rt,Zt,Re,me.width,me.height,yt,fe,me.data):F.texSubImage3D(Tt,ut,Rt,Zt,Re,Et,dt,yt,fe,Qe,me):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ut,Rt,Zt,Et,dt,fe,Qe,me.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ut,Rt,Zt,me.width,me.height,fe,me.data):F.texSubImage2D(F.TEXTURE_2D,ut,Rt,Zt,Et,dt,fe,Qe,me);ct.pixelStorei(F.UNPACK_ROW_LENGTH,li),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,es),ct.pixelStorei(F.UNPACK_SKIP_ROWS,ti),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,ia),ut===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Tt),ct.unbindTexture()},this.initRenderTarget=function(E){Ft.get(E).__webglFramebuffer===void 0&&zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?zt.setTextureCube(E,0):E.isData3DTexture?zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?zt.setTexture2DArray(E,0):zt.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){J=0,z=0,et=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Kd=160,kv=`
in vec3 position;
in vec4 aPos;      // xyz, radius
in vec4 aColor;    // rgb, softness
uniform vec4 uField; uniform vec3 uSlices;
out vec3 vWorld; flat out vec4 vPos; flat out vec4 vColor;
void main() {
  // Three copies of each quad, one per slice.
  int slice = gl_InstanceID % 3;
  float y = slice == 0 ? uSlices.x : slice == 1 ? uSlices.y : uSlices.z;
  vec2 xz = aPos.xz + position.xy * aPos.w;
  vWorld = vec3(xz.x, y, xz.y);
  vPos = aPos; vColor = aColor;
  vec2 uv = clamp((xz - uField.xy) * uField.zw, 0., 1.);
  vWorld.xz = uv / uField.zw + uField.xy;
  uv.y = (uv.y + float(slice)) / 3.;
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`,Bv=`
precision highp float;
in vec3 vWorld; flat in vec4 vPos; flat in vec4 vColor;
uniform sampler2D uHeights; uniform vec4 uHeightMap; uniform int uSteps;
layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB;
void main() {
  vec3 l = vPos.xyz - vWorld;
  float d2 = dot(l, l), r = vPos.w;
  float edge = clamp(1. - d2 / (r * r), 0., 1.);
  if (edge <= 0.) discard;
  float seen = 1.;
  for (int i = 1; i <= uSteps; i++) {
    float t = (float(i) - .5) / float(uSteps);
    vec3 p = vWorld + l * t;
    float top = texture(uHeights, (p.xz - uHeightMap.xy) * uHeightMap.zw).r * 20.;
    seen *= 1. - smoothstep(-.4, .5, top - p.y) * .8;
  }
  float fall = edge * edge / (vColor.w + d2);
  vec3 c = vColor.rgb * fall * seen * 1.9;
  oA = vec4(c, 1.);
  oB = vec4(l / sqrt(d2 + .01) * dot(c, vec3(.35, .5, .15)), 1.);
}`,ol=class{constructor(t,e,i){this.renderer=t,this.tile=e,this.uniforms={uFieldA:{value:null},uFieldB:{value:null},uField:{value:new re},uSlices:{value:new P(.9,4.2,9)}},this.data=new Float32Array(Kd*3*8);let n=new di;n.setAttribute("position",new It(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.buffer=new Fr(this.data,8),this.buffer.setUsage(Zi),n.setAttribute("aPos",new zs(this.buffer,4,0)),n.setAttribute("aColor",new zs(this.buffer,4,4)),this.material=new Hn({glslVersion:ie,vertexShader:"precision highp float;"+kv,fragmentShader:Bv,uniforms:{uField:this.uniforms.uField,uSlices:this.uniforms.uSlices,uHeights:{value:null},uHeightMap:{value:new re},uSteps:{value:i.fieldSteps}},blending:Ks,blendSrc:Wn,blendDst:Wn,blendEquation:Rn,depthTest:!1,depthWrite:!1,side:Te,transparent:!0}),this.mesh=new kt(n,this.material),this.mesh.frustumCulled=!1,this.scene=new kn,this.scene.add(this.mesh),this.camera=new An,this.count=0,this.texels=i.fieldTexels}fit({texture:t,x:e,z:i,wide:n,tall:r}){let a=this.tile;this.uniforms.uField.value.set(e,i,1/n,1/r),this.material.uniforms.uHeights.value=t,this.material.uniforms.uHeightMap.value.set(e,i,1/n,1/r),this.target?.dispose(),this.target=new we(Math.round(n/a*this.texels),Math.round(r/a*this.texels)*3,{count:2,type:pi,format:Ce,minFilter:pe,magFilter:pe,depthBuffer:!1}),this.uniforms.uFieldA.value=this.target.textures[0],this.uniforms.uFieldB.value=this.target.textures[1]}begin(){this.count=0}add(t,e,i,n,r,a,o,l=3){if(!(this.count>=Kd||r+a+o<.004)){for(let c=0;c<3;c++){let h=(this.count*3+c)*8,u=this.data;u[h]=t,u[h+1]=e,u[h+2]=i,u[h+3]=n,u[h+4]=r,u[h+5]=a,u[h+6]=o,u[h+7]=l}this.count++}}render(){let t=this.renderer,e=t.getRenderTarget(),i=t.autoClear;this.mesh.geometry.instanceCount=this.count*3,this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*24),this.buffer.needsUpdate=!0,t.setRenderTarget(this.target),t.setClearColor(0,0),t.autoClear=!0,t.render(this.scene,this.camera),t.autoClear=i,t.setRenderTarget(e)}};var De=`
uniform sampler2D uFieldA, uFieldB;
uniform vec4 uField;     // world x, z of the corner, then 1/size
uniform vec3 uSlices;    // heights of the slices
void readField(vec3 p, out vec3 rgb, out vec3 dir) {
  vec2 uv = clamp((p.xz - uField.xy) * uField.zw, 0.004, 0.996);
  float h = p.y < uSlices.y ? clamp((p.y - uSlices.x) / (uSlices.y - uSlices.x), 0., 1.) : 1. + clamp((p.y - uSlices.y) / (uSlices.z - uSlices.y), 0., 1.);
  float lo = min(floor(h), 1.), f = h - lo;
  vec2 a = vec2(uv.x, (uv.y + lo) / 3.), b = vec2(uv.x, (uv.y + lo + 1.) / 3.);
  rgb = mix(texture(uFieldA, a).rgb, texture(uFieldA, b).rgb, f);
  dir = mix(texture(uFieldB, a).xyz, texture(uFieldB, b).xyz, f);
}
`,Pe=`
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float hash31(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + 1.), f.x), f.y);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash31(i), hash31(i + vec3(1, 0, 0)), f.x), mix(hash31(i + vec3(0, 1, 0)), hash31(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash31(i + vec3(0, 0, 1)), hash31(i + vec3(1, 0, 1)), f.x), mix(hash31(i + vec3(0, 1, 1)), hash31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
`,mi=`
uniform vec3 uSunDir, uSunColor, uSkyUp, uSkyDown, uFogColor;
uniform float uTime, uRain, uFogDensity, uFogTop;
uniform highp sampler2D uShadow;
uniform mat4 uShadowMatrix;
uniform float uShadowOn;
float sunlight(vec3 p, vec3 n) {
  if (uShadowOn < .5) return 1.;
  vec4 s = uShadowMatrix * vec4(p + n * .12, 1.);
  vec3 q = s.xyz * .5 + .5;
  if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1. || q.z > 1.) return 1.;
  vec2 px = 1. / vec2(textureSize(uShadow, 0));
  float sum = 0.;
  // A wide, rotated kernel: the light is low and the air is wet, so edges are soft.
  float a = hash21(gl_FragCoord.xy) * 6.283;
  mat2 r = mat2(cos(a), sin(a), -sin(a), cos(a));
  for (int i = 0; i < 8; i++) {
    float t = (float(i) + .5) / 8.; float b = float(i) * 2.4;
    vec2 o = r * vec2(cos(b), sin(b)) * sqrt(t) * 2.6 * px;
    sum += step(q.z - .0016, texture(uShadow, q.xy + o).r);
  }
  return sum / 8.;
}
vec3 fogged(vec3 c, vec3 p) {
  float d = distance(p, cameraPosition);
  float h = exp(-max(p.y, 0.) / uFogTop);
  float f = 1. - exp(-d * uFogDensity * (.35 + .65 * h));
  return mix(c, uFogColor, f);
}
`,Xn=`
float ggx(float nh, float a) { float a2 = a * a; float d = nh * nh * (a2 - 1.) + 1.; return a2 / (3.1416 * d * d + 1e-5); }
vec3 shadeSurface(vec3 p, vec3 n, vec3 ng, vec3 v, vec3 albedo, float rough, float metal, float ao) {
  vec3 rgb, dir;
  readField(p + ng * .7, rgb, dir);
  float lum = dot(rgb, vec3(.35, .5, .15)) + 1e-4;
  float len = length(dir) + 1e-5;
  float focus = clamp(len / lum, 0., 1.);
  vec3 l = dir / len;
  float nl = max(dot(n, l), 0.);
  vec3 f0 = mix(vec3(.045), albedo, metal);
  vec3 h = normalize(l + v);
  float a = max(rough * rough, .02);
  float nh = max(dot(n, h), 0.), vh = max(dot(v, h), 0.), nv = max(dot(n, v), 1e-3);
  vec3 fr = f0 + (1. - f0) * pow(1. - vh, 5.);
  vec3 spec = fr * ggx(nh, a) * (.25 / mix(1., max(nl * nv, .1), .5)) * nl;
  vec3 dif = albedo * (1. - metal);
  vec3 c = rgb * (dif * mix(.42, nl * 1.25 + .08, focus) + min(spec, vec3(6.)) * focus) * ao;
  float s = max(dot(n, uSunDir), 0.);
  if (s > 0.) {
    s *= sunlight(p, ng);
    vec3 hs = normalize(uSunDir + v);
    c += uSunColor * s * (dif + (f0 + (1. - f0) * pow(1. - max(dot(v, hs), 0.), 5.)) * min(ggx(max(dot(n, hs), 0.), a) * .25, 4.));
  }
  vec3 amb = mix(uSkyDown, uSkyUp, n.y * .5 + .5);
  c += amb * ao * (dif + f0 * (1. - rough) * 2. + pow(1. - nv, 4.) * .12 * (1. - rough));
  return c;
}
`,jr=`
uniform mediump sampler2DArray uAlbedo, uNormal;
`;var Ie=6,Zd={low:{name:"low",scale:.8,maxPixels:1e6,msaa:0,mirror:.34,fieldTexels:3,fieldSteps:6,fogSteps:0,bloom:4,rain:500,shadow:1024,ao:!1,folkDetail:0},medium:{name:"medium",scale:1,maxPixels:21e5,msaa:2,mirror:.5,fieldTexels:4,fieldSteps:9,fogSteps:10,bloom:5,rain:1400,shadow:2048,ao:!1,folkDetail:1},high:{name:"high",scale:1.5,maxPixels:46e5,msaa:4,mirror:.6,fieldTexels:5,fieldSteps:12,fogSteps:18,bloom:6,rain:2600,shadow:4096,ao:!0,folkDetail:1}},Hv="in vec3 position; out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",er={type:pi,format:Ce,minFilter:pe,magFilter:pe,depthBuffer:!1},ll=class{constructor(t,e){let i=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!1});if(!i)throw new Error("webgl2");this.renderer=new sl({canvas:t,context:i,antialias:!1}),this.renderer.outputColorSpace=ls,this.renderer.toneMapping=Fi,this.renderer.autoClear=!0,this.renderer.info.autoReset=!1,this.floatTargets=!!i.getExtension("EXT_color_buffer_float")||!!i.getExtension("EXT_color_buffer_half_float"),this.canvas=t,this.scene=new kn,this.scene.matrixWorldAutoUpdate=!0,this.camera=new ni(34,1,.3,420),this.mirrorCamera=new ni,this.shadowCamera=new qs(-60,60,60,-60,1,260),this.tier=e,this.field=new ol(this.renderer,Ie,e),this.shared={...this.field.uniforms,uTime:{value:0},uRain:{value:.25},uWet:{value:1},uSunDir:{value:new P(-.4,.8,.3).normalize()},uSunColor:{value:new Ht(.2,.19,.36)},uAwake:{value:0},uSkyUp:{value:new Ht(.13,.095,.22)},uSkyDown:{value:new Ht(.055,.034,.085)},uFogColor:{value:new Ht(.06,.03,.092)},uFogDensity:{value:.0055},uFogTop:{value:13},uShadow:{value:null},uShadowMatrix:{value:new $t},uShadowOn:{value:0},uMirror:{value:null},uMirrorMatrix:{value:new $t},uScreen:{value:new Mt(1,1)},uAlbedo:{value:null},uNormal:{value:null},uClip:{value:0}},this.mirrorHidden=[],this.shadowDirty=!0,this.exposure=1.5,this.flash=0,this.passScene=new kn,this.passCamera=new An;let n=new Ee;n.setAttribute("position",new It(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.passMesh=new kt(n),this.passMesh.frustumCulled=!1,this.passScene.add(this.passMesh),this.build()}pass(t,e,i={}){return new Hn({glslVersion:ie,vertexShader:"precision highp float;"+Hv,fragmentShader:"precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 o;"+t,uniforms:e,depthTest:!1,depthWrite:!1,...i})}run(t,e){this.passMesh.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.passScene,this.passCamera)}build(){this.down=this.pass(`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      vec3 get(vec2 u) { vec3 c = min(texture(uTex, u).rgb, vec3(24.)); if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.55, 1.7, l); } return c; }
      void main() {
        vec3 c = get(vUv) * 4.;
        c += get(vUv + uPx * vec2(-1, -1)) + get(vUv + uPx * vec2(1, -1)) + get(vUv + uPx * vec2(-1, 1)) + get(vUv + uPx);
        c += (get(vUv + uPx * vec2(-2, 0)) + get(vUv + uPx * vec2(2, 0)) + get(vUv + uPx * vec2(0, 2)) + get(vUv + uPx * vec2(0, -2))) * .5;
        o = vec4(c / 10., 1.);
      }`,{uTex:{value:null},uPx:{value:new Mt},uFirst:{value:0}}),this.up=this.pass(`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uGain;
      void main() {
        vec3 c = texture(uTex, vUv).rgb * 4.;
        c += (texture(uTex, vUv + uPx * vec2(1, 0)).rgb + texture(uTex, vUv - uPx * vec2(1, 0)).rgb + texture(uTex, vUv + uPx * vec2(0, 1)).rgb + texture(uTex, vUv - uPx * vec2(0, 1)).rgb) * 2.;
        c += texture(uTex, vUv + uPx).rgb + texture(uTex, vUv - uPx).rgb + texture(uTex, vUv + uPx * vec2(1, -1)).rgb + texture(uTex, vUv + uPx * vec2(-1, 1)).rgb;
        o = vec4(c / 16. * uGain, 1.);
      }`,{uTex:{value:null},uPx:{value:new Mt},uGain:{value:1}},{blending:Ks,blendSrc:Wn,blendDst:Wn,transparent:!0}),this.fog=this.pass(Pe+De+`
      uniform sampler2D uDepth; uniform mat4 uUnproject; uniform vec3 uEye; uniform float uTime, uThick; uniform int uSteps; uniform vec3 uSkyUp;
      void main() {
        float d = texture(uDepth, vUv).r;
        vec4 w = uUnproject * vec4(vUv * 2. - 1., d * 2. - 1., 1.); w /= w.w;
        vec3 ray = w.xyz - uEye; float len = length(ray); ray /= len;
        // Start where the ray dips below the top of the fog.
        float top = 11., a = 0., b = len;
        if (uEye.y > top) { if (ray.y > -.01) { o = vec4(0, 0, 0, 1); return; } a = (top - uEye.y) / ray.y; }
        b = min(b, a + 90.); if (a >= b) { o = vec4(0, 0, 0, 1); return; }
        float dt = (b - a) / float(uSteps), t = a + dt * fract(hash21(gl_FragCoord.xy) + uTime * .618);
        vec3 sum = vec3(0.); float pass = 1.;
        for (int i = 0; i < uSteps; i++) {
          vec3 p = uEye + ray * t; vec3 rgb, dir; readField(p, rgb, dir);
          float n = vnoise3(p * .16 + vec3(uTime * .12, -uTime * .03, uTime * .05)) * .7 + vnoise3(p * .5 - uTime * .08) * .3;
          float dens = uThick * smoothstep(top, 1., p.y) * (.25 + 1.5 * n * n);
          sum += pass * (rgb * .30 + uSkyUp * .4) * dens * dt; pass *= exp(-dens * dt * .55); t += dt;
        }
        o = vec4(sum, pass);
      }`,{...Gv(this.shared,"uFieldA","uFieldB","uField","uSlices","uTime","uSkyUp"),uDepth:{value:null},uUnproject:{value:new $t},uEye:{value:new P},uThick:{value:.026},uSteps:{value:this.tier.fogSteps}}),this.blurFog=this.pass(`uniform sampler2D uTex; uniform vec2 uPx;
      void main() { vec4 c = vec4(0.); float n = 0.; for (int x = -1; x <= 2; x++) for (int y = -1; y <= 2; y++) { c += texture(uTex, vUv + (vec2(x, y) - .5) * uPx); n++; } o = c / n; }`,{uTex:{value:null},uPx:{value:new Mt}}),this.aoPass=this.pass(Pe+`
      uniform sampler2D uDepth; uniform vec2 uPx; uniform vec2 uClipRange; uniform float uSpread;
      float lin(vec2 u) { float z = texture(uDepth, u).r * 2. - 1.; return 2. * uClipRange.x * uClipRange.y / (uClipRange.y + uClipRange.x - z * (uClipRange.y - uClipRange.x)); }
      void main() {
        float z = lin(vUv), occ = 0.; float a = hash21(gl_FragCoord.xy) * 6.283;
        for (int i = 0; i < 10; i++) {
          float r = (float(i) + .6) / 10.; float t = a + float(i) * 2.4;
          vec2 off = vec2(cos(t), sin(t)) * r * uSpread / z; off.x *= uPx.x / uPx.y;
          float zz = lin(vUv + off), z2 = lin(vUv - off);
          // Compare against the plane through opposite samples, so flat ground stays clean.
          float dz = z - min(zz, z2), lean = z - (zz + z2) * .5;
          occ += smoothstep(.06, .5, lean) * smoothstep(3., .6, dz);
        }
        o = vec4(vec3(1. - occ / 10. * 1.5), 1.);
      }`,{uDepth:{value:null},uPx:{value:new Mt},uClipRange:{value:new Mt},uSpread:{value:1.6}}),this.final=this.pass(Pe+`
      uniform sampler2D uTex, uBloom, uFog, uAo; uniform vec2 uPx; uniform float uExposure, uBloomGain, uTime, uHasFog, uHasAo, uGrain, uVignette, uFade, uWarm; uniform vec3 uLean;
      vec3 aces(vec3 x) {
        x = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777) * x;
        x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081);
        return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * x, 0., 1.);
      }
      void main() {
        vec2 c = vUv - .5;
        vec3 col = texture(uTex, vUv).rgb;
        if (uHasAo > .5) { float l = max(col.r, max(col.g, col.b)); float ao = (texture(uAo, vUv + uPx).r + texture(uAo, vUv - uPx).r + texture(uAo, vUv + uPx * vec2(1, -1)).r + texture(uAo, vUv - uPx * vec2(1, -1)).r) * .25; col *= mix(ao, 1., smoothstep(.25, 1.2, l)); }
        if (uHasFog > .5) { vec4 f = texture(uFog, vUv); col = col * f.a + f.rgb; }
        col += texture(uBloom, vUv).rgb * uBloomGain;
        col *= uExposure * (1. - uVignette * smoothstep(.25, .95, length(c * vec2(1.05, 1.15))));
        col = max(mix(vec3(dot(col, vec3(.3, .5, .2))), col, 1.28), 0.);
        col = aces(col);
        col = pow(col, vec3(1. / 2.2));
        // Shadows lean the way the district's air does; highlights stay clean.
        col = mix(col, col * uLean, (1. - smoothstep(0., .5, dot(col, vec3(.33)))) * (1. - uWarm));
        col += (hash21(gl_FragCoord.xy + fract(uTime) * 91.7) - .5) * uGrain;
        o = vec4(col * (1. - uFade), 1.);
      }`,{uTex:{value:null},uBloom:{value:null},uFog:{value:null},uAo:{value:null},uPx:{value:new Mt},uExposure:{value:1},uBloomGain:{value:.16},uTime:this.shared.uTime,uHasFog:{value:0},uHasAo:{value:0},uGrain:{value:.028},uVignette:{value:.5},uFade:{value:0},uWarm:{value:0},uLean:{value:new P(1.02,.985,1.045)}}),this.depthMaterial=new Xt({glslVersion:ie,vertexShader:"void main() { vec4 p = vec4(position, 1.); gl_Position = projectionMatrix * modelViewMatrix * p; }",fragmentShader:"out vec4 o; void main() { o = vec4(1.); }",side:Te})}haze(t){this.fog.uniforms.uThick.value=.026+t*.03,this.shared.uFogDensity.value=.0055+t*.0045}ease(){this.dynamic=Math.max(.5,(this.dynamic??1)*.84)}resize(t,e,i){let n=this.tier,r=Math.min(i,n.scale),a=t*e*r*r;a>n.maxPixels&&(r*=Math.sqrt(n.maxPixels/a)),r*=this.dynamic??1;let o=Math.max(2,Math.round(t*r)),l=Math.max(2,Math.round(e*r));if(this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),o===this.w&&l===this.h)return;this.w=o,this.h=l,this.renderer.setSize(o,l,!1),this.shared.uScreen.value.set(o,l);for(let u of["main","mirror","fogTarget","fogBlurred","ao"])this[u]?.dispose();this.chain?.forEach(u=>u.dispose()),this.main=new we(o,l,{...er,depthBuffer:!0,samples:n.msaa,depthTexture:new Di(o,l,yi)});let c=Math.max(2,Math.round(o*n.mirror)),h=Math.max(2,Math.round(l*n.mirror));if(this.mirror=new we(c,h,{...er,depthBuffer:!0,generateMipmaps:!0,minFilter:Yi}),this.shared.uMirror.value=this.mirror.texture,n.fogSteps){let u=Math.round(o/4),d=Math.round(l/4);this.fogTarget=new we(u,d,er),this.fogBlurred=new we(u,d,er)}n.ao&&(this.ao=new we(Math.round(o/2),Math.round(l/2),{...er,type:Ne})),this.chain=[];for(let u=0,d=o>>1,p=l>>1;u<n.bloom&&d>4&&p>4;u++,d>>=1,p>>=1)this.chain.push(new we(d,p,er))}castShadow(t,e){this.shadowTarget??=new we(this.tier.shadow,this.tier.shadow,{minFilter:ge,magFilter:ge,depthTexture:new Di(this.tier.shadow,this.tier.shadow,yi)});let i=this.shadowCamera;i.left=i.bottom=-e,i.right=i.top=e,i.position.copy(t).addScaledVector(this.shared.uSunDir.value,120),i.up.set(0,1,0),i.lookAt(t),i.updateProjectionMatrix(),i.updateMatrixWorld();let n=[];this.scene.traverse(r=>{r.isMesh&&!r.userData.caster&&r.visible&&(r.visible=!1,n.push(r))}),this.scene.overrideMaterial=this.depthMaterial,this.renderer.setRenderTarget(this.shadowTarget),this.renderer.setClearColor(16777215,1),this.renderer.render(this.scene,i),this.scene.overrideMaterial=null,n.forEach(r=>{r.visible=!0}),this.shared.uShadow.value=this.shadowTarget.depthTexture,this.shared.uShadowMatrix.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this.shared.uShadowOn.value=1}drawMirror(){let t=this.camera,e=this.mirrorCamera;t.updateMatrixWorld();let i=new $t().makeScale(1,-1,1);e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.matrixWorld.multiplyMatrices(i,t.matrixWorld).multiply(i),e.matrixWorldInverse.copy(e.matrixWorld).invert(),this.shared.uMirrorMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let n=this.mirrorHidden.filter(r=>r.visible);n.forEach(r=>{r.visible=!1}),this.shared.uClip.value=1,this.renderer.setRenderTarget(this.mirror),this.renderer.setClearColor(this.shared.uFogColor.value,1),this.renderer.render(this.scene,e),this.shared.uClip.value=0,n.forEach(r=>{r.visible=!0})}render(){let t=this.renderer,e=this.tier;t.info.reset(),this.field.render(),this.drawMirror(),t.setRenderTarget(this.main),t.setClearColor(this.shared.uFogColor.value,1),t.render(this.scene,this.camera);let i=this.final.uniforms;if(this.fogTarget){let l=this.fog.uniforms;l.uDepth.value=this.main.depthTexture,l.uUnproject.value.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse),l.uEye.value.copy(this.camera.position),this.run(this.fog,this.fogTarget),this.blurFog.uniforms.uTex.value=this.fogTarget.texture,this.blurFog.uniforms.uPx.value.set(1/this.fogTarget.width,1/this.fogTarget.height),this.run(this.blurFog,this.fogBlurred),i.uFog.value=this.fogBlurred.texture}if(i.uHasFog.value=this.fogTarget?1:0,this.ao){let l=this.aoPass.uniforms;l.uDepth.value=this.main.depthTexture,l.uPx.value.set(1/this.w,1/this.h),l.uClipRange.value.set(this.camera.near,this.camera.far),this.run(this.aoPass,this.ao),i.uAo.value=this.ao.texture}i.uHasAo.value=this.ao?1:0;let n=this.main.texture,r=this.w,a=this.h;this.chain.forEach((l,c)=>{this.down.uniforms.uTex.value=n,this.down.uniforms.uPx.value.set(1/r,1/a),this.down.uniforms.uFirst.value=c?0:1,this.run(this.down,l),n=l.texture,r=l.width,a=l.height});let o=t.autoClear;t.autoClear=!1;for(let l=this.chain.length-1;l>0;l--)this.up.uniforms.uTex.value=this.chain[l].texture,this.up.uniforms.uPx.value.set(1/this.chain[l].width,1/this.chain[l].height),this.run(this.up,this.chain[l-1]);t.autoClear=o,i.uTex.value=this.main.texture,i.uBloom.value=this.chain[0].texture,i.uPx.value.set(1/this.w,1/this.h),i.uExposure.value=this.exposure,this.run(this.final,null)}},Gv=(s,...t)=>Object.fromEntries(t.map(e=>[e,s[e]]));var cl=["brick","asphalt","tin","tar","plaster","wood","sidewalk","leather"],q=Object.fromEntries(cl.map((s,t)=>[s,t]));async function zv(s,t){let e=new Image;e.src=s,await e.decode();let i=document.createElement("canvas");i.width=i.height=t;let n=i.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0,t,t),n.getImageData(0,0,t,t).data}async function Jd(s,t,e){let i=async(a,o)=>{let l=new Uint8Array(t*t*4*cl.length);await Promise.all(cl.map(async(h,u)=>l.set(await zv(`${s}${h}${a}.webp`,t),u*t*t*4)));let c=new cs(l,t,t,cl.length);return c.format=Ce,c.type=Ne,c.colorSpace=o?hi:Ki,c.wrapS=c.wrapT=Fs,c.minFilter=Yi,c.magFilter=pe,c.generateMipmaps=!0,c.anisotropy=e,c.needsUpdate=!0,c},[n,r]=await Promise.all([i("",!0),i("-n",!1)]);return{albedo:n,normal:r}}var ue=class{constructor(){this.p=[],this.n=[],this.u=[],this.m=[],this.t=[],this.i=[],this.frame()}frame(t=0,e=0,i=0,n=0,r=1,a=1){return this.w=r,this.d=a,this.o=[t,e,i],this.c=Math.cos(n),this.s=Math.sin(n),this}root(t,e,i,n){return this.r=[t,e,i,n],this.frame()}unroot(){return this.r=null,this.frame()}place(t,e,i){t*=this.w,i*=this.d;let n=this.o[0]+t*this.c+i*this.s,r=this.o[1]+e,a=this.o[2]-t*this.s+i*this.c,o=this.r;return o?[o[0]+n*o[3],o[1]+r*o[3],o[2]+a*o[3]]:[n,r,a]}turn(t,e,i){return[t*this.c+i*this.s,e,-t*this.s+i*this.c]}quad(t,e,i,n,r,a,o,l=[1,1,1,1]){let c=this.p.length/3,h=this.turn(...r),u=a.scale??.4;return[t,e,i,n].forEach((p,f)=>{this.p.push(...this.place(...p)),this.n.push(...h);let x=o?o[f]:Math.abs(r[1])>.7?[p[0],p[2]]:Math.abs(r[0])>.7?[p[2],p[1]]:[p[0],p[1]];this.u.push(x[0]*u+(a.shift??0),x[1]*u+(a.shift??0)*.37),this.m.push(a.layer??0,a.rough??1,a.metal??0,a.glow??0);let m=a.tint??[1,1,1];this.t.push(m[0],m[1],m[2],l[f])}),this.i.push(c,c+1,c+2,c,c+2,c+3),this}box(t,e,i,n,r,a,o,l="fblrt",c=1){let h=c,u=[h,h,1,1];return l.includes("f")&&this.quad([t,e,a],[n,e,a],[n,r,a],[t,r,a],[0,0,1],o,null,u),l.includes("b")&&this.quad([n,e,i],[t,e,i],[t,r,i],[n,r,i],[0,0,-1],o,null,u),l.includes("l")&&this.quad([t,e,i],[t,e,a],[t,r,a],[t,r,i],[-1,0,0],o,null,u),l.includes("r")&&this.quad([n,e,a],[n,e,i],[n,r,i],[n,r,a],[1,0,0],o,null,u),l.includes("t")&&this.quad([t,r,a],[n,r,a],[n,r,i],[t,r,i],[0,1,0],o),l.includes("d")&&this.quad([t,e,i],[n,e,i],[n,e,a],[t,e,a],[0,-1,0],o,null,[.6,.6,.6,.6]),this}tube(t,e,i,n,r,a=8,o=!1){let l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=Math.hypot(...l),h=l.map(x=>x/c),u=Math.abs(h[1])>.9?[1,0,0]:[0,1,0],d=Vv(jd(u,h)),p=jd(h,d),f=(x,m,v)=>{let b=v/a*Math.PI*2,M=Math.sin(b),_=Math.cos(b);return[x[0]+(d[0]*_+p[0]*M)*m,x[1]+(d[1]*_+p[1]*M)*m,x[2]+(d[2]*_+p[2]*M)*m]};for(let x=0;x<a;x++){let m=x/a*Math.PI*2,v=(x+1)/a*Math.PI*2,b=this.p.length/3;for(let[M,_,A,S]of[[t,i,0,m],[t,i,0,v],[e,n,c,v],[e,n,c,m]]){let y=Math.sin(S),T=Math.cos(S),L=[d[0]*T+p[0]*y,d[1]*T+p[1]*y,d[2]*T+p[2]*y];this.p.push(...this.place(M[0]+L[0]*_,M[1]+L[1]*_,M[2]+L[2]*_)),this.n.push(...this.turn(...L)),this.u.push(S/6.283*Math.max(1,Math.round(_*8))*.5,A*(r.scale??.4)),this.m.push(r.layer??0,r.rough??1,r.metal??0,r.glow??0);let C=r.tint??[1,1,1];this.t.push(C[0],C[1],C[2],1)}if(this.i.push(b,b+1,b+2,b,b+2,b+3),o){let M=[h[0],h[1],h[2]];this.quad(f(e,n,x),f(e,n,x+1),e,e,M,r)}}return this}get empty(){return!this.i.length}geometry(){let t=new Ee;return t.setAttribute("position",new It(new Float32Array(this.p),3)),t.setAttribute("normal",new It(new Float32Array(this.n),3)),t.setAttribute("uv",new It(new Float32Array(this.u),2)),t.setAttribute("aMat",new It(new Float32Array(this.m),4)),t.setAttribute("aTint",new It(new Float32Array(this.t),4)),t.setIndex(this.p.length/3>65535?new It(new Uint32Array(this.i),1):new It(new Uint16Array(this.i),1)),t.computeBoundingSphere(),t}},jd=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Vv=s=>{let t=Math.hypot(...s)||1;return s.map(e=>e/t)};var Qd=`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p); vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 a = cross(dp2, n), b = cross(n, dp1);
  vec3 t = a * du1.x + b * du2.x, bt = a * du1.y + b * du2.y;
  float m = inversesqrt(max(max(dot(t, t), dot(bt, bt)), 1e-12));
  return mat3(t * m, bt * m, n);
}`,xh="precision highp float; precision highp sampler2DArray;";function Kn(s,t={}){return new Xt({glslVersion:ie,uniforms:{...s,uGlow:{value:1},uTintAll:{value:new Ht(1,1,1)},uKey:{value:new P},uKeyColor:{value:new Ht(0,0,0)},uFlame:{value:new re},...t.uniforms},defines:t.defines??{},side:t.side??hn,vertexShader:`
      in vec4 aMat; in vec4 aTint;
      out vec3 vP, vN; out vec2 vUv; flat out float vLayer; out vec3 vInfo; out vec4 vTint;
      #ifdef SWAY
      uniform float uTime;
      #endif
      void main() {
        #ifdef USE_INSTANCING
        mat4 m = modelMatrix * instanceMatrix;
        #else
        mat4 m = modelMatrix;
        #endif
        vec4 w = m * vec4(position, 1.);
        #ifdef SWAY
        w.xz += vec2(sin(uTime * 1.3 + w.x), cos(uTime * 1.1 + w.z)) * .025 * smoothstep(0., 2., position.y);
        #endif
        vP = w.xyz; vN = mat3(m) * normal; vUv = uv; vLayer = aMat.x; vInfo = aMat.yzw; vTint = aTint;
        #ifdef USE_INSTANCING_COLOR
        vTint.rgb *= instanceColor;
        #endif
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:xh+Pe+De+mi+jr+Qd+Xn+`
      in vec3 vP, vN; in vec2 vUv; flat in float vLayer; in vec3 vInfo; in vec4 vTint; out vec4 o;
      uniform float uGlow, uClip, uWet, uAwake; uniform vec3 uTintAll;
      #ifdef LAMP
      uniform vec3 uKey, uKeyColor; uniform vec4 uFlame;
      vec3 lamp(vec3 at, vec3 rgb, vec3 p, vec3 n, vec3 v, vec3 albedo, float rough, float metal) {
        vec3 l = at - p; float d2 = dot(l, l); l /= sqrt(d2); vec3 h = normalize(l + v), f0 = mix(vec3(.04), albedo, metal); float a = max(rough * rough, .02);
        vec3 fr = f0 + (1. - f0) * pow(1. - max(dot(v, h), 0.), 5.);
        return rgb / (.35 + d2) * max(dot(n, l), 0.) * (albedo * (1. - metal) + min(fr * ggx(max(dot(n, h), 0.), a) * .25, vec3(4.)));
      }
      #endif
      void main() {
        if (uClip > .5 && vP.y < .02) discard;
        vec3 ng = normalize(vN), v = normalize(cameraPosition - vP);
        vec3 tex = texture(uAlbedo, vec3(vUv, vLayer)).rgb;
        vec3 nr = texture(uNormal, vec3(vUv, vLayer)).rgb;
        vec2 t = nr.xy * 2. - 1.;
        vec3 n = normalize(cotangent(ng, vP, vUv) * vec3(t, sqrt(max(1. - dot(t, t), .05))));
        // Dirt gathers low on walls and streaks down from the top.
        float grime = vnoise(vec2(vP.x + vP.z, vP.y * .35) * 1.7) * .5 + vnoise(vec2(vP.x + vP.z, vP.y * .08) * 5.) * .5;
        vec3 albedo = tex * vTint.rgb * uTintAll * mix(.72, 1.12, grime);
        float rough = clamp(nr.z * vInfo.x, .06, 1.);
        // Rain sits on anything that faces up.
        float up = smoothstep(.6, .95, ng.y) * uWet;
        #ifdef DRY
        up = 0.;
        #endif
        float pool = up * smoothstep(.96, .995, ng.y) * smoothstep(.52, .74, vnoise(vP.xz * .7) + vnoise(vP.xz * 2.3) * .3 - .1);
        rough = mix(rough, .16, up * .45 + pool * .45); albedo *= 1. - .3 * up;
        n = normalize(mix(n, ng, pool * .8));
        float ao = vTint.a * mix(.55, 1., smoothstep(-.1, 1.4, vP.y));
        // Windows come on one at a time as the street wakes: their glow is stored below zero,
        // as how awake it has to be.
        float glow = vInfo.z;
        if (glow < 0.) { glow = smoothstep(-glow, -glow + .03, uAwake); albedo *= mix(.05, .6, glow); rough = .2; glow *= 1.05 + .5 * vnoise(vP.xy * 1.3 + vP.z); }
        vec3 c = shadeSurface(vP, n, ng, v, albedo, rough, vInfo.y, ao);
        // Standing water up on the roofs holds a little of the sky.
        c += uSkyUp * (pool * .22 + up * .12) * (.35 + pow(1. - max(dot(n, v), 0.), 2.) * 2.2);
        c += tex * vTint.rgb * glow * uGlow;
        #ifdef LAMP
        c += lamp(uKey, uKeyColor, vP, n, v, albedo, rough, vInfo.y) * ao + lamp(uFlame.xyz, vec3(1., .5, .22) * uFlame.w, vP, n, v, albedo, rough, vInfo.y);
        #endif
        o = vec4(fogged(c, vP), 1.);
      }`})}function tf(s){return new Xt({glslVersion:ie,uniforms:{...s,uPaths:{value:null},uPathOn:{value:0},uPathTint:{value:new P(1,1,1)},uPathSize:{value:new Mt(26,16)}},vertexShader:`in vec4 aMat; in vec4 aTint; in vec2 aTile; out vec2 vTile; out vec3 vP; out vec3 vN; out vec2 vUv; flat out float vLayer; out float vWater; out vec4 vTint;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vUv = uv; vLayer = aMat.x; vWater = aMat.w; vTint = aTint; vTile = aTile; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:xh+Pe+De+mi+jr+Qd+Xn+`
      in vec3 vP; in vec3 vN; in vec2 vUv; flat in float vLayer; in float vWater; in vec4 vTint; out vec4 o;
      in vec2 vTile; uniform sampler2D uPaths; uniform float uPathOn; uniform vec3 uPathTint; uniform vec2 uPathSize;
      uniform sampler2D uMirror; uniform mat4 uMirrorMatrix; uniform float uClip, uWet;
      // Rings where drops land.
      vec2 rings(vec2 p, float t) {
        vec2 sum = vec2(0.);
        for (int k = 0; k < 2; k++) {
          vec2 q = p * (k == 0 ? 1.6 : 2.3) + float(k) * 7.3, i = floor(q), f = fract(q) - .5;
          float h = hash21(i), a = fract(t * (.8 + h * .5) + h * 9.);
          vec2 c = f - (vec2(hash21(i + 3.1), hash21(i + 8.7)) - .5) * .5;
          float d = length(c), r = a * .42;
          sum += normalize(c + 1e-4) * sin((d - r) * 60.) * exp(-abs(d - r) * 34.) * (1. - a);
        }
        return sum;
      }
      void main() {
        if (uClip > .5) discard;
        vec3 ng = normalize(vN), v = normalize(cameraPosition - vP);
        vec3 tex = texture(uAlbedo, vec3(vUv, vLayer)).rgb, nr = texture(uNormal, vec3(vUv, vLayer)).rgb;
        vec2 t = nr.xy * 2. - 1.;
        vec3 n = normalize(cotangent(ng, vP, vUv) * vec3(t * 1.1, 1.));
        float low = vnoise(vP.xz * .22 + 4.) * .6 + vnoise(vP.xz * .9) * .3 + vnoise(vP.xz * 3.1) * .1;
        float pool = smoothstep(.47, .6, low + (tex.r - .3) * -.22 + uRain * .07) * step(.6, ng.y);
        float rough = mix(.36 + nr.z * .22, .045, pool);
        vec2 ring = uRain > .02 ? rings(vP.xz, uTime) * smoothstep(0., .35, uRain) : vec2(0.);
        if (vWater > .5) {
          pool = 1.; rough = .1; tex = vec3(.02, .03, .045);
          vec2 q = vP.xz; float a = uTime;
          n.xz = vec2(vnoise(q * .9 + a * .5) - vnoise(q * .9 + vec2(.4, 0) + a * .5), vnoise(q * .8 - a * .4) - vnoise(q * .8 + vec2(0, .4) - a * .4)) * .5 + vec2(vnoise(q * 2.6 - a) - .5, vnoise(q * 2.6 + a + 9.) - .5) * .10;
          n.y = 1.; n = normalize(n);
        } else n = normalize(mix(n, vec3(0, 1, 0), pool * .93));
        n = normalize(n + vec3(ring.x, 0., ring.y) * (.05 + pool * .16));
        vec3 albedo = tex * vTint.rgb * mix(1., .5, uWet) * mix(1., .55, pool);
        float ao = vTint.a;
        vec3 c = shadeSurface(vP, n, ng, v, albedo, max(rough, .3), 0., ao);
        // Look up the mirrored city. Roughness picks a blurrier mip, and stretches the lookup
        // along the view the way wet asphalt drags a light out into a stripe.
        vec4 m = uMirrorMatrix * vec4(vP.x, 0., vP.z, 1.);
        vec2 uv = m.xy / m.w * .5 + .5;
        vec2 off = n.xz * (vWater > .5 ? .16 : .05 + .05 * pool) * vec2(1., 1.7);
        float lod = rough * 5., drag = rough * .11 + .003;
        vec3 r = vec3(0.); float total = 0.;
        for (int i = 0; i < 7; i++) {
          float k = float(i) / 3. - 1.; float w = exp(-k * k * 1.6);
          r += textureLod(uMirror, uv + off + vec2(0., k * drag), lod).rgb * w; total += w;
        }
        r /= total;
        float nv = max(dot(n, v), 0.);
        float f = .045 + .955 * pow(1. - nv, 5.);
        f = mix(f * (1. - rough * .55) + .34, f + .66, pool);
        c += min(r, vec3(9.)) * f * (vWater > .5 ? 1.05 : .95) * mix(.8, 1., ao);
        // How far a sign can be seen, as light creeping along the ground towards it. The
        // texture holds steps to go in red and strength in green.
        if (uPathOn > .01 && vWater < .5) {
          vec2 q = texture(uPaths, vTile / uPathSize).rg; float steps = q.r * 32.;
          float band = fract(steps * .8 + uTime * .7), line = smoothstep(.0, .12, band) * smoothstep(.5, .12, band);
          c += uPathTint * q.g * uPathOn * (.05 + .30 * line);
        }
        o = vec4(fogged(c, vP), 1.);
      }`})}function ef(s){return new Xt({glslVersion:ie,uniforms:{...s,uDaylight:{value:0}},vertexShader:`
      in vec4 aShop;   // open, trade, people 0..1, seed
      in vec2 aSize;
      out vec3 vP, vR, vN; out vec2 vL; flat out vec4 vShop; flat out vec2 vSize; out vec3 vEye;
      void main() {
        mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position.xy * vec2(aSize.x, aSize.y), 0., 1.);
        vP = w.xyz; vR = normalize(m[0].xyz); vN = normalize(m[2].xyz);
        vL = position.xy * aSize; vShop = aShop; vSize = aSize;
        vec3 e = vP - cameraPosition; vEye = vec3(dot(e, vR), e.y, -dot(e, vN));
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:xh+Pe+De+mi+Xn+`
      in vec3 vP, vR, vN; in vec2 vL; flat in vec4 vShop; flat in vec2 vSize; in vec3 vEye; out vec4 o; uniform float uDaylight;
      float person(vec2 q, float h) { float hd = length((q - vec2(0., h)) * vec2(1., .9)) - .14; vec2 b = q - vec2(0., h * .42); b.x *= 1. + max(b.y, 0.) * .4; float bd = max(abs(b.x) - .21 + b.y * .06, abs(b.y) - h * .43); return min(hd, bd); }
      void main() {
        vec3 d = normalize(vEye); vec2 p = vL; // p.x from the middle, p.y from the floor
        float W = vSize.x * .5, H = vSize.y, D = 3.4, open = vShop.x, trade = vShop.y, seed = vShop.w;
        vec3 warm = trade < 1.5 ? vec3(1., .50, .20) : trade < 2.5 ? vec3(1., .62, .24) : trade < 3.5 ? vec3(1., .66, .40) : vec3(1., .5, .42);
        vec3 wall = trade < 1.5 ? vec3(.62, .25, .16) : trade < 2.5 ? vec3(.5, .30, .14) : trade < 3.5 ? vec3(.26, .38, .46) : vec3(.5, .24, .3);
        // Ray against the room.
        vec3 ro = vec3(p, 0.); vec3 inv = 1. / (abs(d) + 1e-4) ;
        float tx = (d.x > 0. ? W - ro.x : ro.x + W) * inv.x, ty = (d.y > 0. ? H - ro.y : ro.y) * inv.y, tz = D * inv.z;
        float t = min(tx, min(ty, tz)); vec3 q = ro + d * t;
        vec3 c; float shelf = 0.;
        if (t == tz) {
          c = wall;
          vec2 g = vec2(q.x * 1.1 + seed * 7., q.y * 1.9); vec2 i = floor(g), f = fract(g);
          // Shelves of jars and bottles, or framed pictures in a tea room.
          float item = step(.18, f.x) * step(f.x, .3 + hash21(i) * .5) * step(f.y, .25 + hash21(i + 3.) * .5) * step(1.05, q.y) * step(q.y, H - .5);
          c = mix(c, wall * .35 + vec3(hash21(i + 1.), hash21(i + 5.) * .8, hash21(i + 9.) * .5) * .45, item);
          c *= 1. - .6 * step(f.y, .07) * step(1., q.y) * step(q.y, H - .5);
        } else if (t == ty) c = d.y > 0. ? wall * .4 : mix(vec3(.30, .17, .09), vec3(.18, .1, .06), step(.5, fract(q.x * 2.)));
        else c = wall * .8;
        float lit = 0.; 
        for (int i = 0; i < 3; i++) { vec3 l = vec3((float(i) - 1.) * W * .62, H - .55, 1.4); lit += .5 / (.45 + dot(q - l, q - l)); }
        c *= warm * lit;
        // Things in the room are flat cut-outs at a few depths, nearest first.
        for (int k = 0; k < 3; k++) {
          float z = .7 + float(k) * .95; float tt = z * inv.z; if (tt > t) break;
          vec2 s = ro.xy + d.xy * tt; if (abs(s.x) > W || s.y < 0. || s.y > H) continue;
          float cell = 1.05, id = floor(s.x / cell + float(k) * .37), hs = hash21(vec2(id, float(k) + seed * 13.));
          vec2 r = vec2((fract(s.x / cell + float(k) * .37) - .5) * cell, s.y);
          float sway = trade > 1.5 && trade < 2.5 ? sin(uTime * 3.6 + hs * 6.) * .10 : sin(uTime * .8 + hs * 6.) * .02;
          r.x += sway * s.y * .5 + (hs - .5) * .3;
          if (hs < vShop.z * 1.15) {
            float seated = trade > 1.5 && trade < 2.5 ? 1.5 : 1.12 + hs * .25;
            float e = person(r, seated);
            if (e < 0.) { vec3 coat = vec3(.12, .07, .08) + vec3(hs, fract(hs * 7.), fract(hs * 13.)) * .14; c = coat * warm * (.35 + smoothstep(-.07, 0., e) * .7); break; }
          }
          if (k == 0 && s.y < .82 && (trade < 1.5 || trade > 2.5)) { c = vec3(.34, .18, .09) * warm * (.5 + step(.74, s.y) * 1.2); break; }
        }
        for (int i = 0; i < 3; i++) { // the lamps themselves
          vec3 l = vec3((float(i) - 1.) * W * .62, H - .55, 1.4); float tt = l.z * inv.z; vec2 s = ro.xy + d.xy * tt - l.xy;
          c += warm * (smoothstep(.2, .13, length(s)) * 5. + .05 / (.06 + dot(s, s)) * .35);
        }
        if (trade > 1.5 && trade < 2.5) { float a = uTime * .5; c += .5 * vec3(1., .7, .3) * smoothstep(.4, 1., sin(q.x * 2. + a) * sin(q.y * 2.3 - a * .7) * sin(q.z * 2. + a * 1.3)); }
        c *= mix(1., .35, uDaylight) * open;
        // Glass and its glazing bars.
        vec3 v = normalize(cameraPosition - vP), rgb, dir; readField(vP + vN * .8, rgb, dir);
        float fr = .04 + .96 * pow(1. - max(dot(v, vN), 0.), 5.);
        c += (rgb * .35 + uSkyUp * 2.) * fr;
        vec2 b = abs(fract(vec2(vL.x / (vSize.x / 4.) , vL.y / 1.55)) - .5); float bar = max(smoothstep(.465, .475, b.x), smoothstep(.482, .488, b.y));
        vec3 frame = shadeSurface(vP, vN, vN, v, vec3(.05, .035, .04), .5, .3, 1.);
        c = mix(c, frame, bar);
        o = vec4(fogged(c * 1.15, vP), 1.);
      }`})}var ir=`
vec3 tube(vec3 n, vec3 v, vec3 gas, float lit, vec3 around) {
  float f = max(dot(n, v), 0.);
  float core = smoothstep(.45, 1., f), rim = pow(1. - f, 3.);
  vec3 hot = mix(gas, vec3(dot(gas, vec3(.34))) + gas * .5, .55) + .22;
  vec3 on = gas * (.9 + .8 * f) * 1.5 + hot * pow(core, 6.) * .75;
  vec3 off = vec3(.012, .014, .018) + around * (.05 + .5 * rim) + gas * .012 + vec3(.05, .055, .07) * rim + pow(max(dot(reflect(-v, n), normalize(vec3(.2, .9, .3))), 0.), 40.) * .2;
  return mix(off, on, clamp(lit, 0., 1.)) * (lit > 1. ? .6 + .4 * lit : 1.);
}`;var jt={layer:q.tar,tint:[.42,.4,.46],metal:.7,rough:.62,scale:.6},yh=(s,t,e)=>(t=(t%1+1)%1,t<e?{layer:q.plaster,tint:s,glow:-(.04+t/e*.9),scale:.3}:{layer:q.tin,tint:s.map(i=>.1+i*.05),rough:.25,scale:.08}),ne=(s,t=2.4)=>({layer:q.plaster,tint:s,glow:t,scale:.3}),Ai=(...s)=>({layer:q.brick,tint:s,scale:.36}),Ue=(...s)=>({layer:q.plaster,tint:s,scale:.2}),gn=(...s)=>({layer:q.tin,tint:s,scale:.3,metal:.35}),Oi=(...s)=>({layer:q.wood,tint:s,scale:.4}),gi={layer:q.plaster,tint:[.95,.62,.24],metal:.5,scale:.3},ul=[{name:"terraces",roof:"gable",tiles:[[.62,.46,.56],[.52,.44,.6],[.7,.46,.46]],walls:[Ai(1.1,.74,.66),Ai(1,.66,.72),Ai(1.15,.86,.7)],window:[1,.56,.24],lamp:"post",light:[1,.5,.17],air:[[.066,.03,.086],[.14,.095,.21],[.06,.034,.08]],lean:[1.03,.98,1.05]},{name:"market",roof:"barrel",tiles:[[.22,.62,.56],[.26,.54,.46],[.34,.6,.42]],walls:[Ue(.42,.6,.56),Ue(.66,.52,.4),Oi(.62,.46,.34)],window:[1,.62,.26],lamp:"paper",light:[1,.34,.12],air:[[.018,.056,.07],[.06,.15,.165],[.02,.05,.062]],lean:[.95,1.02,1.03]},{name:"theatres",roof:"mansard",tiles:[[.44,.26,.34],[.34,.3,.42],[.52,.24,.28]],walls:[Ue(1.02,.72,.56),Ue(.94,.5,.46),Ue(1.05,.84,.66)],window:[1,.7,.36],lamp:"globes",light:[1,.74,.42],air:[[.07,.024,.05],[.175,.085,.13],[.074,.032,.054]],lean:[1.04,.98,1]},{name:"railway",roof:"saw",tiles:[[.4,.46,.54],[.46,.48,.5],[.36,.42,.48]],walls:[Ai(.6,.62,.72),Ai(.72,.64,.6),gn(.42,.5,.54)],window:[.74,1,.74],lamp:"arc",light:[.62,1,.7],air:[[.022,.048,.06],[.075,.125,.15],[.03,.046,.058]],lean:[.96,1.02,1]},{name:"wharves",roof:"shed",tiles:[[.78,.3,.24],[.26,.42,.66],[.74,.7,.62],[.24,.5,.5]],walls:[Oi(.8,.36,.28),Oi(.34,.48,.68),Oi(.84,.8,.72),Oi(.36,.56,.54)],window:[1,.72,.38],lamp:"wharf",light:[.62,.86,1],air:[[.028,.046,.08],[.075,.12,.19],[.028,.042,.07]],lean:[.96,1,1.05]},{name:"paragon",roof:"deck",tiles:[[.86,.9,1],[.78,.84,.94]],walls:[Ue(1.1,1.14,1.22),Ue(.92,.98,1.08),Ue(1.2,1.2,1.24)],window:[.7,.88,1.1],lamp:"tube",light:[.78,.92,1.1],air:[[.056,.066,.096],[.155,.18,.24],[.066,.076,.104]],lean:[.98,1,1.05]},{name:"works",roof:"saw",tiles:[[.4,.26,.24],[.46,.3,.24],[.34,.26,.28]],walls:[Ai(.92,.46,.36),Ai(.7,.4,.36),Ai(.82,.52,.4)],window:[1,.38,.1],lamp:"brazier",light:[1,.3,.06],air:[[.074,.028,.024],[.15,.078,.066],[.066,.03,.028]],lean:[1.08,.97,.93]}],Wv=(s,t)=>Math.floor((Math.sin(s*12.9+t*78.2)*43758.5%1+1)%1*7);function vn(s,t,e){return s.mode===3?ul[(s.plan_number+s.step)%7]:s.district<7?ul[s.district]:ul[Wv(Math.floor(t/5),Math.floor(e/4))]}function of(s,t){let e=t.mode!==3&&t.district===7?[[.04,.034,.092],[.105,.105,.215],[.04,.036,.08]]:vn(t,0,0).air,i=(n,r)=>n.value.setRGB(...r);return i(s.uFogColor,e[0]),i(s.uSkyUp,e[1]),i(s.uSkyDown,e[2]),t.district===7?[1,.99,1.05]:vn(t,0,0).lean}function gs(s,t,e,i,n,r,a,o,l,c=0){let h=Math.hypot(r-i,a-n),u=i>r,d=Math.abs(r-i)/h,p=(a-n)/h*(u?1:-1),f=.07;for(let x=0;x<o;x++){let m=x/o,v=(x+1)/o,b=(k,D)=>[i+(r-i)*k+p*D,n+(a-n)*k+d*D],[M,_]=b(m,f),[A,S]=b(v,0),[y,T]=b(m,-.01),L=c*m,C=c*v,O={...l,tint:l.tint.map(k=>k*(.86+x*7%5*.07))};u?(s.quad([t+L,_,M],[e-L,_,M],[e-C,S,A],[t+C,S,A],[0,d,p],O),s.quad([t+L,T,y],[e-L,T,y],[e-L,_,M],[t+L,_,M],[0,0,1],O,null,[.5,.5,1,1])):s.quad([e-L,_,M],[t+L,_,M],[t+C,S,A],[e-C,S,A],[0,d,p],O)}}var qv={gable(s,t,e,i,n,r,a){let o=Math.min(2.3,e*.36),l={layer:q.wood,tint:i,scale:.55,rough:.8};gs(s,-.12,t+.12,e+.3,-.12,e/2,o,6,l),gs(s,-.12,t+.12,-.3,-.12,e/2,o,4,l),s.quad([0,0,0],[0,0,e],[0,o,e/2],[0,o,e/2],[-1,0,0],n),s.quad([t,0,e],[t,0,0],[t,o,e/2],[t,o,e/2],[1,0,0],n),s.box(-.14,o-.03,e/2-.13,t+.14,o+.13,e/2+.13,{...l,tint:i.map(h=>h*.7)},"fblrt");let c=h=>{s.box(h,o-1.1,e/2-.45,h+.85,o+1.15,e/2+.35,Ai(.86,.56,.52)),s.box(h-.08,o+1.1,e/2-.53,h+.93,o+1.27,e/2+.43,{layer:q.sidewalk,tint:[.56,.48,.5]},"fblrtd");for(let u of[.2,.62])s.tube([h+u,o+1.27,e/2-.05],[h+u,o+1.75,e/2-.05],.14,.11,{layer:q.leather,tint:[.86,.42,.28]},7)};c(.35),t>9&&r>.4&&c(t-1.3),r>.35&&nf(s,t*(r>.7?.5:.32)+.2,e*.74,o*.32,1.2,a,r*1.9%1,l,n)},barrel(s,t,e,i,n,r,a){let c={layer:q.tin,tint:i,scale:.5,metal:.25,rough:.7},h=u=>{let d=u/8*Math.PI;return[e/2+Math.cos(d)*(e/2+.1),Math.sin(d)*1.75]};for(let u=0;u<8;u++){let[d,p]=h(u),[f,x]=h(u+1),m=u===3||u===4,v=(u+.5)/8*Math.PI,b=[0,Math.sin(v),Math.cos(v)*.8],M=Math.hypot(b[1],b[2]),_=m?yh(a.window,r*7.7,.45):c;s.quad([0,p,d],[t,p,d],[t,x,f],[0,x,f],b.map(A=>A/M),_);for(let A=0;A<=t+.01;A+=t/Math.round(t/1.5))s.quad([A-.05,p+.05,d+b[2]*.06],[A+.05,p+.05,d+b[2]*.06],[A+.05,x+.05,f+b[2]*.06],[A-.05,x+.05,f+b[2]*.06],b.map(y=>y/M),{...c,tint:i.map(y=>y*(m?.7:1.35))})}for(let[u,d]of[[0,-1],[t,1]])for(let p=0;p<8;p++){let[f,x]=h(d<0?p+1:p),[m,v]=h(d<0?p:p+1);s.quad([u,0,f],[u,0,m],[u,v,m],[u,x,f],[d,0,0],n)}s.box(-.06,-.12,e,t+.06,.1,e+.3,{...c,tint:[.86,.6,.3]},"fblrtd")},mansard(s,t,e,i,n,r,a){let c={layer:q.wood,tint:i,scale:.7,rough:.7};gs(s,0,t,e,0,e-1,1.9,6,c,1),gs(s,0,t,0,0,1,1.9,3,c,1),s.quad([0,0,0],[0,0,e],[1,1.9,e-1],[1,1.9,1],[-.88,.47,0],c),s.quad([t,0,e],[t,0,0],[t-1,1.9,1],[t-1,1.9,e-1],[.88,.47,0],c),s.quad([1,1.9,e-1],[t-1,1.9,e-1],[t-1,1.9,1],[1,1.9,1],[0,1,0],{layer:q.sidewalk,tint:[.4,.32,.38],scale:.2}),s.box(-.12,-.16,e-.1,t+.12,.1,e+.22,gi,"fblrtd"),s.box(1-.05,1.9,e-1-.06,t-1+.05,1.9+.12,e-1+.08,gi,"fblrt");for(let h=1;h<t-1;h+=.55)s.box(h,1.9+.12,e-1-.03,h+.1,1.9+.46,e-1+.03,gi,"fblrt");for(let h=1.6,u=0;h<t-1;h+=2.7,u++)nf(s,h,e-.15,.25,1.05,a,(r*3.7+u*.29)%1,c,gi)},saw(s,t,e,i,n,r,a){let o=Math.max(2,Math.round(e/2.9)),l=e/o,c=1.45,h={layer:q.tin,tint:i,scale:.45,metal:.2,rough:.8};for(let u=0;u<o;u++){let d=e-u*l,p=d-l,f=(r*5.3+u*.37)%1;for(let x=0;x<t-.1;x+=1.5)s.quad([x+.06,.2,d-.02],[x+1.44,.2,d-.02],[x+1.44,c-.08,d-.3],[x+.06,c-.08,d-.3],[0,.2,.98],yh(a.window.map(m=>m*.7),f,.34));s.box(0,0,d-.12,t,.2,d,n,"ft");for(let x=0;x<=t;x+=1.5)s.quad([x-.06,.2,d+0],[x+.06,.2,d+0],[x+.06,c,d-.28],[x-.06,c,d-.28],[0,.2,.98],jt);gs(s,0,t,p+.02,.02,d-.3,c,2,h),s.box(-.04,c-.06,d-.42,t+.04,c+.06,d-.22,{...h,tint:i.map(x=>x*1.3)},"fblrt"),s.quad([0,0,p],[0,0,d],[0,c,d-.3],[0,c,d-.3],[-1,0,0],n),s.quad([t,0,d],[t,0,p],[t,c,d-.3],[t,c,d-.3],[1,0,0],n)}},shed(s,t,e,i,n,r,a,o){let l=Math.max(1,Math.round(t/7)),c=t/l;for(let h=0;h<l;h++){let u=h*c,d=c*.34,p=u+c/2,f={layer:q.tin,tint:i,scale:.5,metal:.15,rough:.75};o(Math.PI/2,u,e),gs(s,-.35,e+.3,c+.2,-.1,c/2,d,5,f),gs(s,-.35,e+.3,-.2,-.1,c/2,d,5,f),o(),s.quad([u,0,e],[u+c,0,e],[p,d,e],[p,d,e],[0,0,1],n),s.box(p-.5,d*.22,e,p+.5,d*.22+.95,e+.05,ne(a.window,-(.1+r*.8)),"f"),s.box(p-.03,d*.22,e,p+.03,d*.22+.95,e+.09,Oi(.4,.3,.3),"flr"),s.box(p-.5,d*.22+.44,e,p+.5,d*.22+.5,e+.09,Oi(.4,.3,.3),"ftd"),s.box(p-.1,d-.45,e,p+.1,d-.25,e+1.2,jt,"fblrtd"),s.tube([p,d-.45,e+1.05],[p,d-1.5,e+1.05],.02,.02,jt,4)}},deck(s,t,e,i,n,r,a){let o={layer:q.sidewalk,tint:i.map(h=>h*.74),scale:.16,rough:1};s.quad([0,.02,e],[t,.02,e],[t,.02,0],[0,.02,0],[0,1,0],o);for(let[h,u,d,p]of[[0,e-.3,t,e],[0,0,t,.3],[0,0,.3,e],[t-.3,0,t,e]])s.box(h,0,u,d,.62,p,{...n,scale:.3},"fblrt");s.box(0,.62,e-.06,t,.68,e+.02,ne(a.window,.55),"ft");let l=Math.floor(t/2.6),c=e>6?2:1;if(r>.25)for(let h=0;h<l;h++)for(let u=0;u<c;u++){let d=(h+.5)*t/l-.8,p=(u+.5)*e/c-.75;s.box(d,.02,p,d+1.6,.34,p+1.4,{...n,scale:.3},"fblr"),s.quad([d+.1,.345,p+1.3],[d+1.5,.345,p+1.3],[d+1.5,.345,p+.1],[d+.1,.345,p+.1],[0,1,0],yh(a.window,r*7+h*.31+u*.17,.42))}}};function nf(s,t,e,i,n,r,a,o,l){s.box(t,i,e-1.4,t+n,i+1.25,e,l,"flr"),s.quad([t+.16,i+.15,e+.015],[t+n-.16,i+.15,e+.015],[t+n-.16,i+1.25-.12,e+.015],[t+.16,i+1.25-.12,e+.015],[0,0,1],a>.82?{layer:q.tin,tint:[.1,.12,.17],rough:.22,scale:.05}:ne(r.window,-(.02+a))),s.box(t+n/2-.03,i+.15,e,t+n/2+.03,i+1.25-.12,e+.05,Oi(.34,.28,.3),"flr"),s.quad([t-.12,i+1.25,e+.16],[t+n/2,i+1.25+.5,e+.16],[t+n/2,i+1.25+.5,e-1.5],[t-.12,i+1.25,e-1.5],[-.64,.77,0],o),s.quad([t+n/2,i+1.25+.5,e+.16],[t+n+.12,i+1.25,e+.16],[t+n+.12,i+1.25,e-1.5],[t+n/2,i+1.25+.5,e-1.5],[.64,.77,0],o),s.quad([t-.1,i+1.25,e+.1],[t+n+.1,i+1.25,e+.1],[t+n/2,i+1.25+.46,e+.1],[t+n/2,i+1.25+.46,e+.1],[0,0,1],l)}function fl(s,t,e,i,n,r,a,o,l){let c=(h=0,u=0,d=0)=>s.frame(e+u,i,n+d,h);c(),qv[t.roof](s,r,a,t.tiles[Math.floor(o*997)%t.tiles.length],l,o,t,c),s.frame()}function lf(s,t,e,i,n,r){let[a,o,l]=t.light,c=(h,u,d,p=0,f=0)=>r.push([e+f,h,i+p,u,a*d,o*d,l*d]);if(t.lamp==="post"&&(s.tube([e,0,i],[e,3.1,i],.07,.045,jt,6),s.box(e-.14,3.05,i-.14,e+.14,3.45,i+.14,ne(t.light,3),"fblr"),s.box(e-.2,3.45,i-.2,e+.2,3.55,i+.2,jt),c(3.2,10,3)),t.lamp==="globes"){s.tube([e,0,i],[e,3.6,i],.11,.06,{...gi,tint:[.5,.34,.22]},8),s.tube([e,0,i],[e,.5,i],.24,.14,gi,8);for(let[h,u]of[[-.5,3.2],[.5,3.2],[0,3.75]])s.tube([e,3,i],[e+h,u-.1,i],.03,.03,gi,5),Zn(s,e+h,u+.12,i,.23,ne([1,.84,.58],3.4));c(3.6,12,4.4)}if(t.lamp==="arc"&&(s.tube([e,0,i],[e,5.6,i],.1,.06,jt,6),s.tube([e,5.5,i],[e,5.9,i+(n?-1.4:1.4)],.045,.04,jt,5),s.tube([e,5.7,i+(n?-1.5:1.5)],[e,5.45,i+(n?-1.5:1.5)],.12,.34,jt,9),s.tube([e,5.4,i+(n?-1.5:1.5)],[e,5.46,i+(n?-1.5:1.5)],.3,.3,ne(t.light,4),9,!0),c(4.8,13,3.8,n?-1.5:1.5)),t.lamp==="wharf"&&(s.tube([e,0,i],[e,2.6,i],.15,.12,Oi(.5,.42,.38),7,!0),s.tube([e,2.5,i],[e,3.1,i+(n?-.6:.6)],.035,.035,jt,5),s.tube([e,2.92,i+(n?-.7:.7)],[e,3.12,i+(n?-.7:.7)],.28,.1,gn(.3,.5,.6),9),Zn(s,e,2.86,i+(n?-.7:.7),.14,ne(t.light,5)),c(2.7,10,3.4,n?-.7:.7)),t.lamp==="tube"&&(s.box(e-.09,0,i-.09,e+.09,4.6,i+.09,Ue(.9,.94,1)),s.box(e-.05,1.2,i+.09,e+.05,4.5,i+.13,ne(t.light,4),"flr"),c(3.2,11,4)),t.lamp==="brazier"){for(let h of[0,2.1,4.2])s.tube([e+Math.cos(h)*.3,0,i+Math.sin(h)*.3],[e+Math.cos(h)*.2,.8,i+Math.sin(h)*.2],.03,.03,jt,4);s.tube([e,.62,i],[e,1.02,i],.22,.36,{...jt,tint:[.5,.22,.14]},9),s.tube([e,.98,i],[e,1.03,i],.32,.32,ne([1,.34,.06],5),9,!0);for(let[h,u]of[[-.12,.3],[.1,.42],[0,.2]])s.tube([e+h,1,i+h*.4],[e+h*.6,1+u,i],.11,.01,ne([1,.5,.1],6),5);c(1.6,10,4.6)}if(t.lamp==="paper"){for(let h of[0]){s.tube([e,0,i],[e,4.4,i],.08,.05,Oi(.6,.3,.22),6),s.box(e-.5,4.2,i-.04,e+.5,4.3,i+.04,Oi(.6,.3,.22),"fblrtd");for(let u of[-.42,.42])cf(s,e+u,3.72,i,.24,.5,t.light)}c(3.6,10,3.4)}}function Zn(s,t,e,i,n,r,a=5){for(let o=0;o<a;o++){let l=-Math.PI/2+o/a*Math.PI,c=-Math.PI/2+(o+1)/a*Math.PI;s.tube([t,e+Math.sin(l)*n,i],[t,e+Math.sin(c)*n,i],Math.cos(l)*n+.001,Math.cos(c)*n+.001,r,10)}}function cf(s,t,e,i,n,r,a){let o=ne(a,2.8);s.tube([t,e-r/2,i],[t,e-r/4,i],n*.5,n,o,9),s.tube([t,e-r/4,i],[t,e+r/4,i],n,n,o,9),s.tube([t,e+r/4,i],[t,e+r/2,i],n,n*.5,o,9),s.tube([t,e+r/2,i],[t,e+r/2+.08,i],n*.4,n*.4,jt,8,!0)}function hf(s,t,e,i,n,r,a,o,l){let h=u=>[e+(n-e)*u,a-Math.sin(u*Math.PI)*1,i+(r-i)*u];for(let u=0;u<9;u++)s.tube(h(u/9),h((u+1)/9),.02,.02,jt,3);if(t.lamp==="paper"){for(let d=1;d<9;d++){let[p,f,x]=h(d/9),m=d%3===0?[1,.78,.34]:d%3===1?[1,.26,.12]:[1,.46,.16];cf(s,p,f-.3,x,.23,.46,m)}let u=h(.5);o.push([u[0],u[1]-.4,u[2],11,3.8,1.5,.5])}else if(t.lamp==="globes"){for(let d=1;d<18;d++){let[p,f,x]=h(d/9/2);s.box(p-.06,f-.16,x-.06,p+.06,f-.03,x+.06,ne([1,.8,.5],3.6),"fblrd")}let u=h(.5);o.push([u[0],u[1],u[2],10,3,2,.9])}}var sf=(s,t,e,i,n,r,a,o=jt,l=2.2)=>{let c=Math.round((n-e)/l),h=d=>{let p=d/c;return[e+(n-e)*p,r+(a-r)*p]},u=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[d,p]of u)s.tube([t+d*r,e,i+p*r],[t+d*a,n,i+p*a],.13,.08,o,5);for(let d=0;d<c;d++){let[p,f]=h(d),[x,m]=h(d+1);u.forEach(([v,b],M)=>{let[_,A]=u[(M+1)%4];s.tube([t+v*f,p,i+b*f],[t+_*m,x,i+A*m],.045,.045,o,4),s.tube([t+v*m,x,i+b*m],[t+_*m,x,i+A*m],.045,.045,o,4)})}},rf=(s,t,e,i,n,r,a,o)=>{for(let h=0;h<7;h++){let u=h/7*Math.PI/2,d=(h+1)/7*Math.PI/2;s.tube([t,e+Math.sin(u)*n*1.05,i],[t,e+Math.sin(d)*n*1.05,i],Math.cos(u)*n,Math.cos(d)*n+.01,o&&h<6?o:r,20);for(let p=0;p<a;p++){let f=p/a*Math.PI*2,x=Math.cos(f),m=Math.sin(f);s.tube([t+x*Math.cos(u)*n*1.02,e+Math.sin(u)*n*1.07,i+m*Math.cos(u)*n*1.02],[t+x*Math.cos(d)*n*1.02,e+Math.sin(d)*n*1.07,i+m*Math.cos(d)*n*1.02],.1,.1,r,4)}}},hl=(s,t,e,i,n,r,a,o,l,c,h=2.4,u=1.5)=>{s.box(t,e,i,n,r,a,o,"fblrt");for(let d=e+1,p=0;d+u<r;d+=h,p++)for(let f=t+.8,x=0;f+1.2<n;f+=h,x++)s.quad([f,d,a+.03],[f+1.2,d,a+.03],[f+1.2,d+u,a+.03],[f,d+u,a+.03],[0,0,1],ne(c,-(.02+(x*37+p*61+l)%97/97*.95)))},uf={mast(s,t,e,i){hl(s,t-6,0,e-4,t+6,10,e+4,Ai(.9,.58,.6),3,[1,.56,.24]),s.box(t-6.3,10,e-4.3,t+6.3,10.4,e+4.3,{layer:q.sidewalk,tint:[.5,.44,.5]},"fblrtd"),s.box(t-2.4,10.4,e-1.5,t+2.4,13.2,e+2.6,Ai(1,.7,.62)),s.box(t-1.9,11.1,e+2.6,t+1.9,12.7,e+2.66,ne([1,.7,.3],3.2),"f");for(let n of[-1.9,-.65,.6,1.85])s.box(t+n-.05,11,e+2.6,t+n+.05,12.8,e+2.74,Oi(.3,.22,.24),"flr");s.tube([t+.15,11.1,e+2.69],[t+.15,11.75,e+2.69],.34,.26,{layer:q.leather,tint:[.05,.03,.05]},8),Zn(s,t+.15,11.98,e+2.69,.2,{layer:q.leather,tint:[.05,.03,.05]}),s.box(t-2.8,13.2,e-1.9,t+2.8,13.5,e+3.1,gn(.5,.4,.5),"fblrtd"),sf(s,t,13.5,e,33,1.7,.25,{...jt,tint:[.78,.3,.3]});for(let[n,r]of[[20,1],[26.5,1],[33.2,1.6]])Zn(s,t,n,e+.3,.3*r,ne([1,.1,.1],6)),i.push([t,n,e+1.5,9,5,.5,.5]);for(let n of[-1,1])s.tube([t,30,e],[t+n*15,8,e-2],.03,.03,jt,3),s.tube([t,24,e],[t+n*9,9,e+2],.03,.03,jt,3);i.push([t,12,e+6,15,9,5,1.8])},hall(s,t,e,i){let n=gn(.24,.56,.48),r=ne([1,.62,.26],1.25);for(let a of[-1,1])hl(s,t+a*12-5.5,0,e-4,t+a*12+5.5,8,e+4,Ue(.44,.6,.54),9,[1,.62,.26]),fl(s,ul[1],t+a*12-5.5,8,e-4,11,8,.3,Ue(.44,.6,.54));s.tube([t,0,e],[t,9.5,e],7.2,7.2,Ue(.52,.66,.58),20);for(let a=0;a<20;a++){let o=a/20*Math.PI*2;s.tube([t+Math.cos(o)*7.3,0,e+Math.sin(o)*7.3],[t+Math.cos(o)*7.3,9.5,e+Math.sin(o)*7.3],.22,.22,n,5)}s.tube([t,5.2,e],[t,8.8,e],7.26,7.26,r,20),s.tube([t,9.5,e],[t,10.1,e],7.7,7.7,gi,20),rf(s,t,10.1,e,7.1,n,16,r),s.tube([t,17.4,e],[t,19.8,e],1.2,1.1,r,10),s.tube([t,19.8,e],[t,21.6,e],1.6,.08,n,10),Zn(s,t,22,e,.45,ne([1,.3,.12],5)),i.push([t,12,e+9,20,13,6.5,2.4],[t,21,e+3,10,6,2,.8])},palace(s,t,e,i,n){let r=Ue(1.15,.88,.68),a=Ue(.62,.16,.22),o=8.2,l=n;s.box(t-o,0,e-9,t+o,l+6.5,e-.6,r,"fblrt"),s.box(t-o-.4,l+6.5,e-9.3,t+o+.4,l+7.1,e-.1,gi,"fblrtd");for(let c=0;c<6;c++){let h=t-o+1+c*(o*2-2)/5;s.tube([h,l+.6,e-.3],[h,l+6.3,e-.3],.42,.36,r,12),s.box(h-.6,l+6.1,e-.8,h+.6,l+6.5,e+.2,gi,"fblrtd"),s.box(h-.6,l+.2,e-.8,h+.6,l+.6,e+.2,gi,"fblrtd")}for(let c=0;c<5;c++){let h=t-o+1+(c+.5)*(o*2-2)/5;s.box(h-.75,l+1,e-.6,h+.75,l+4.4,e-.54,ne([1,.6,.26],1.7),"f");for(let u=0;u<5;u++){let d=u/5*Math.PI,p=(u+1)/5*Math.PI;s.quad([h,l+4.4,e-.54],[h+Math.cos(d)*.75,l+4.4+Math.sin(d)*.75,e-.54],[h+Math.cos(p)*.75,l+4.4+Math.sin(p)*.75,e-.54],[h,l+4.4,e-.54],[0,0,1],ne([1,.6,.26],1.7))}s.box(h-.8,l+1,e-.54,h-.5,l+4.6,e-.46,a,"f"),s.box(h+.5,l+1,e-.54,h+.8,l+4.6,e-.46,a,"f")}s.quad([t-o,l+7.1,e-.2],[t+o,l+7.1,e-.2],[t,l+10.6,e-.2],[t,l+10.6,e-.2],[0,0,1],r);for(let c of[-1,1])s.tube([t+c*o,l+7.2,e-.1],[t,l+10.8,e-.1],.22,.22,gi,6),$v(s,t+c*1.25,l+8.4,e-.05,c);rf(s,t,l+7.1,e-5.4,4.6,{...gi,tint:[.42,.62,.52]},14),s.tube([t,l+12,e-5.4],[t,l+13.8,e-5.4],.9,.8,ne([1,.7,.34],2.6),10),s.tube([t,l+13.8,e-5.4],[t,l+15.6,e-5.4],1.1,.05,gi,10);for(let c of[-1,1]){s.box(t+c*(o+.9)-.55,l-1.4,e-.7,t+c*(o+.9)+.55,l+9.4,e+.2,a);for(let h=0;h<13;h++)s.box(t+c*(o+.9)-.36,l-1+h*.78,e+.2,t+c*(o+.9)+.36,l-.5+h*.78,e+.28,ne(h%2?[1,.74,.34]:[1,.22,.26],3),"f");i.push([t+c*(o+.9),l+4,e+2.2,11,7,2.6,1.6])}for(let c=0;c<=22;c++)s.box(t-o+c*o/11-.08,l+6.72,e-.1,t-o+c*o/11+.08,l+6.9,e+.02,ne([1,.82,.5],4),"f");i.push([t-4,l+3,e+3,14,10,6.2,2.8],[t+4,l+3,e+3,14,10,6.2,2.8],[t,l+9,e+3,12,8,5,2.2])},station(s,t,e,i){let n=Ai(.66,.68,.8),r=t+21;for(let a=0;a<14;a++){let o=a/14*Math.PI*2,l=(a+1)/14*Math.PI*2,c=10,h=[r+Math.cos(o)*c,e-5+Math.sin(o)*c],u=[r+Math.cos(l)*c,e-5+Math.sin(l)*c];s.tube([h[0],0,h[1]],[h[0],19,h[1]],.3,.22,{...jt,tint:[.44,.62,.62]},6);for(let d of[6.4,12.7,19])s.tube([h[0],d,h[1]],[u[0],d,u[1]],.14,.14,{...jt,tint:[.44,.62,.62]},4);for(let d of[6.4,12.7])s.tube([h[0],d,h[1]],[u[0],d+6.3,u[1]],.05,.05,jt,3),s.tube([u[0],d,u[1]],[h[0],d+6.3,h[1]],.05,.05,jt,3);a%2===0&&Zn(s,h[0],19.4,h[1],.22,ne([.5,1,.6],4))}s.tube([r,0,e-5],[r,10,e-5],9.3,9.3,gn(.42,.56,.58),26);for(let a=0;a<4;a++)s.tube([r,10+a*.5,e-5],[r,10.5+a*.5,e-5],9.3*Math.cos(a*.28),9.3*Math.cos((a+1)*.28),gn(.46,.6,.62),26);s.tube([r,11.9,e-5],[r,12,e-5],4.1,.01,gn(.46,.6,.62),26),hl(s,t-3,0,e-3,t+3,18,e+3,n,5,[.74,1,.74],3.1,1.8),s.box(t-3.5,18,e-3.5,t+3.5,18.6,e+3.5,{layer:q.sidewalk,tint:[.7,.74,.76]},"fblrtd"),s.box(t-3,18.6,e-3,t+3,24,e+3,n),af(s,t,21.3,e+3.05,2.3),s.frame(t+3.05,0,e,Math.PI/2),af(s,0,21.3,0,2.3),s.frame(),s.box(t-3.4,24,e-3.4,t+3.4,24.6,e+3.4,{layer:q.sidewalk,tint:[.7,.74,.76]},"fblrtd");for(let[a,o,l,c]of[[[-3.2,3.2],[3.2,3.2],0,1],[[3.2,3.2],[3.2,-3.2],1,0],[[3.2,-3.2],[-3.2,-3.2],0,-1],[[-3.2,-3.2],[-3.2,3.2],-1,0]])s.quad([t+a[0],24.6,e+a[1]],[t+o[0],24.6,e+o[1]],[t,31,e],[t,31,e],[l*.9,.44,c*.9],gn(.34,.52,.52));i.push([t,21,e+6,15,8,11,8],[t+5,21,e+1,11,5,7,5],[r,14,e+7,16,3,5,3.6])},harbour(s,t,e,i){let n=Ue(1.1,1.12,1.16),r=Ue(.86,.2,.16);for(let a=0;a<6;a++)s.tube([t,a*3.4,e],[t,(a+1)*3.4,e],3.1-a*.24,3.1-(a+1)*.24,a%2?r:n,18);s.tube([t,20.4,e],[t,20.8,e],2.5,2.5,jt,16,!0);for(let a=0;a<14;a++){let o=a/14*Math.PI*2;s.tube([t+Math.cos(o)*2.3,20.8,e+Math.sin(o)*2.3],[t+Math.cos(o)*2.3,21.8,e+Math.sin(o)*2.3],.04,.04,jt,4)}s.tube([t,20.8,e],[t,23.2,e],1.35,1.35,ne([.9,.96,1],5),12),s.tube([t,23.2,e],[t,25,e],1.8,.1,r,14),Zn(s,t,25.2,e,.25,jt),i.push([t,22,e+3,18,11,13,16]);for(let[a,o]of[[t-17,1],[t-40,-1]]){sf(s,a,0,e+1,14,2.4,1.3,{...jt,tint:[.86,.56,.16]}),s.box(a-2,14,e-.8,a+2,16.6,e+2.6,gn(.92,.58,.16)),s.box(a-1.4,14.8,e+2.6,a+1.4,16.2,e+2.66,ne([1,.72,.38],1.8),"f");let l=[a+o*15,27,e+3];for(let[c,h]of[[-.7,0],[.7,0],[0,1.1]])s.tube([a+c*.4,16.4+h,e+1+c],[l[0],l[1]+h*.3,l[2]+c*.3],.1,.07,{...jt,tint:[.86,.56,.16]},5);for(let c=0;c<11;c++){let h=c/11,u=(c+1)/11,d=(p,f,x)=>[a+(l[0]-a)*p,16.4+x*(1-p*.7)+(l[1]-16.4)*p,e+1+f*(1-p*.7)+2*p];s.tube(d(h,-.7,0),d(u,0,1.1),.045,.045,jt,3),s.tube(d(u,.7,0),d(h,0,1.1),.045,.045,jt,3)}s.tube(l,[l[0],12,l[2]],.035,.035,jt,4),s.box(l[0]-.35,11.2,l[2]-.35,l[0]+.35,12.1,l[2]+.35,gn(.92,.58,.16)),s.tube([a,16.6,e],[a-o*1.5,22,e],.1,.1,jt,5),s.tube([a-o*1.5,22,e],l,.035,.035,jt,3),Zn(s,l[0],l[1]+.5,l[2],.25,ne([1,.16,.1],6)),i.push([l[0],l[1],l[2]+1,8,5,.8,.6],[a,15.5,e+4.5,11,5,3.4,1.6])}},tower(s,t,e,i){let n=Ue(1,1.06,1.16);s.box(t-6,0,e-4,t+6,33,e+4,n,"fblrt");for(let r=1.4;r<31.5;r+=2.1)s.quad([t-5.6,r,e+4.03],[t+5.6,r,e+4.03],[t+5.6,r+1.35,e+4.03],[t-5.6,r+1.35,e+4.03],[0,0,1],ne([.7,.9,1.15],.95)),s.quad([t+6.03,r,e+3.7],[t+6.03,r,e-3.7],[t+6.03,r+1.35,e-3.7],[t+6.03,r+1.35,e+3.7],[1,0,0],ne([.7,.9,1.15],.7)),s.quad([t-6.03,r,e-3.7],[t-6.03,r,e+3.7],[t-6.03,r+1.35,e+3.7],[t-6.03,r+1.35,e-3.7],[-1,0,0],ne([.7,.9,1.15],.7));for(let r=-5.6;r<=5.7;r+=1.6)s.box(t+r-.09,0,e+4,t+r+.09,33,e+4.16,n,"flr");s.box(t-6.5,33,e-4.5,t+6.5,33.7,e+4.5,n,"fblrtd");for(let r of[-5,5])s.box(t+r-.15,33.7,e+1.8,t+r+.15,35.4,e+2.1,n);s.box(t-6,35,e+1.7,t+6,40,e+2.2,ne([.86,.95,1.1],1.7),"fblrtd");for(let r of[-1,1]){hl(s,t+r*14-7,0,e-4,t+r*14+7,11,e+4,Ue(1.05,1.08,1.14),4,[.7,.88,1.1],2.2,1.2);for(let a=0;a<8;a++)s.tube([t+r*14-6.3+a*1.8,0,e+5],[t+r*14-6.3+a*1.8,9.6,e+5],.42,.36,Ue(1.2,1.2,1.24),12);s.box(t+r*14-7.4,9.6,e+3.9,t+r*14+7.4,11.2,e+5.9,Ue(1.2,1.2,1.24),"fblrtd")}i.push([t,9,e+9,20,10,13,17],[t,30,e+8,18,8,11,15],[t-14,7,e+8,14,5,6.4,8],[t+14,7,e+8,14,5,6.4,8])},power(s,t,e,i,n,r=14.6,a=9){let o=Ai(.98,.46,.34),l=ne([1,.42,.1],2.2);for(let c=0;c<5;c++){let h=t-r+(c+.5)*r*2/5;s.box(h-1.5,1.2,e+a/2+.02,h+1.5,n-2.4,e+a/2+.08,l,"f");for(let u=0;u<6;u++){let d=u/6*Math.PI,p=(u+1)/6*Math.PI;s.quad([h,n-2.4,e+a/2+.08],[h+Math.cos(d)*1.5,n-2.4+Math.sin(d)*1.3,e+a/2+.08],[h+Math.cos(p)*1.5,n-2.4+Math.sin(p)*1.3,e+a/2+.08],[h,n-2.4,e+a/2+.08],[0,0,1],l)}for(let u of[-.75,0,.75])s.box(h+u-.06,1.2,e+a/2+.08,h+u+.06,n-1.3,e+a/2+.16,jt,"flr");for(let u=2.2;u<n-2.4;u+=1.1)s.box(h-1.5,u,e+a/2+.08,h+1.5,u+.08,e+a/2+.15,jt,"ftd");i.push([h,2.4,e+a/2+2.6,12,9,3,.6])}for(let c of[-.72,-.26,.26,.72]){let h=t+c*r,u=25;s.box(h-1.5,n,e-2.4,h+1.5,n+1.6,e+.6,o),s.tube([h,n+1.6,e-.9],[h,u,e-.9],1.25,.86,o,14);for(let d of[u-2.4,u-1.4])s.tube([h,d,e-.9],[h,d+.5,e-.9],.98,.98,Ue(.95,.8,.7),14);s.tube([h,u,e-.9],[h,u+.5,e-.9],1.08,1.02,o,14),s.tube([h,u+.46,e-.9],[h,u+.5,e-.9],.8,.8,ne([1,.36,.08],4),12,!0),i.push([h,u+1.6,e-.2,9,7,2.2,.5])}}};function $v(s,t,e,i,n){let r=gi,a=14;for(let o=0;o<a;o++){let l=o/a*Math.PI*2,c=(o+1)/a*Math.PI*2,h=u=>[t+Math.cos(u)*.92,e+Math.sin(u)*1.05*(Math.sin(u)<0?1.15:1),i];s.quad([t,e,i+.3],h(l),h(c),[t,e,i+.3],[0,0,1],r)}for(let o of[-1,1])s.box(t+o*.36-.17,e+.18,i+.22,t+o*.36+.17,e+.36,i+.32,ne([1,.5,.2],2.4),"f");for(let o=0;o<6;o++){let l=-.5+o/5;s.box(t+l*.9-.1,e-.45+(n>0?1:-1)*(l*l*1.2-.15),i+.2,t+l*.9+.1,e-.28+(n>0?1:-1)*(l*l*1.2-.15),i+.32,ne([1,.5,.2],2.4),"f")}}function af(s,t,e,i,n){let r=ne([.9,1,.84],2),a=24;for(let o=0;o<a;o++){let l=o/a*Math.PI*2,c=(o+1)/a*Math.PI*2;s.quad([t,e,i],[t+Math.cos(l)*n,e+Math.sin(l)*n,i],[t+Math.cos(c)*n,e+Math.sin(c)*n,i],[t,e,i],[0,0,1],r),s.quad([t+Math.cos(l)*n,e+Math.sin(l)*n,i+.1],[t+Math.cos(l)*n*1.12,e+Math.sin(l)*n*1.12,i+.1],[t+Math.cos(c)*n*1.12,e+Math.sin(c)*n*1.12,i+.1],[t+Math.cos(c)*n,e+Math.sin(c)*n,i+.1],[0,0,1],jt)}for(let o=0;o<12;o++){let l=o/12*Math.PI*2,c=Math.sin(l),h=Math.cos(l);s.tube([t+c*n*.8,e+h*n*.8,i+.06],[t+c*n*.94,e+h*n*.94,i+.06],.06,.06,jt,4)}s.tube([t,e,i+.1],[t+Math.sin(.92)*n*.5,e+Math.cos(.92)*n*.5,i+.1],.12,.06,jt,5),s.tube([t,e,i+.12],[t-n*.76,e,i+.12],.09,.05,jt,5)}var dl=class{constructor(t){this.group=new le;let e=new Pr(1,.06,1,20,1,!0);e.translate(0,.5,0),this.material=i=>new Xt({glslVersion:ie,transparent:!0,depthWrite:!1,side:Te,blending:un,uniforms:{uTint:{value:new P(...i)}},vertexShader:"out vec3 vN, vV; out float vA; void main() { vec4 w = modelMatrix * vec4(position, 1.); vA = position.y; vN = normalize(mat3(modelMatrix) * vec3(normal.x, 0., normal.z)); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"in vec3 vN, vV; in float vA; out vec4 o; uniform vec3 uTint; void main() { float k = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); o = vec4(uTint * k * pow(1. - vA, 1.7), 1.); }"}),this.cone=e,this.list=[]}clear(){this.group.clear(),this.list=[]}add(t,e,i,n,r,a,o){let l=new kt(this.cone,this.material(a));l.position.set(t,e,i),l.scale.set(r,n,r),l.frustumCulled=!1,l.userData.caster=!1,this.group.add(l),this.list.push({m:l,move:o})}update(t){for(let{m:e,move:i}of this.list)i(e,t)}};var pl=U.W,at=Ie,Xv=6,Yv=16,_i=(s,t,e=0)=>{let i=Math.imul(s*374761393+t*668265263+e*1274126177|0,1103515245);return i^=i>>>13,i=Math.imul(i,1540483477),((i^i>>>15)>>>0)/4294967296},oi=s=>s===U.STREET||s===U.ARCADE||s===U.STOP||s===U.GATE||s===U.FERRY||s===U.BRIDGE,df=[[1,.075,.2],[1,.5,.045],[.09,.42,1],[1,.16,.62],[1,.26,.04],[.1,.95,.62],[.52,.13,1]],Ye=s=>df[s],ml=class{constructor(t,e){this.shared=t,this.quality=e,this.group=new le,this.solid=Kn(t),this.ground=tf(t),this.inside=ef(t),this.lamps=[],this.beams=new dl(t)}tile(t,e){return t<0||e<0||t>=this.wide||e>=this.tall?-1:this.city.tiles[e*pl+t]}lay(){let t=this.pad=12;this.edges=[0];let e=n=>{if(n<0||n>=this.tall)return 6;let r=0;for(let a=0;a<this.wide;a++)oi(this.tile(a,n))&&r++;return r>this.wide*.4?8.6:this.tile(0,n)===U.WATER?7:n===this.tall-1?6.4:5};for(let n=-t;n<this.tall+t;n++)this.edges.push(this.edges.at(-1)+e(n));let i=this.edges[t];this.edges=this.edges.map(n=>n-i),this.length=this.edges[t+this.tall]}at(t){let e=t+this.pad,i=Math.max(0,Math.min(this.edges.length-2,Math.floor(e)));return this.edges[i]+(this.edges[i+1]-this.edges[i])*(e-i)}tileAt(t){let e=this.edges,i=0;for(;i<e.length-2&&e[i+1]<=t+1e-4;)i++;return i-this.pad+(t-e[i])/(e[i+1]-e[i])}deep(t){return this.edges[t+this.pad+1]-this.edges[t+this.pad]}yard(t,e){if(this.city.district!==3||this.city.mode===3||this.tile(t,e)!==U.WALL||e<1||e>=this.tall-1||t<1||t>=this.wide-1)return!1;for(let i=-1;i<2;i++)for(let n=-1;n<2;n++)if(oi(this.tile(t+i,e+n))||this.tile(t+i,e+n)===U.SHOP)return!1;return!0}tracks(t,e){let i=t*at,n=this.at(e),r=this.deep(e),a=this.walls.frame(),o=_i(t,e,61),l={...At,tint:[.8,.8,.86],rough:.35};this.floor.frame().quad([i,0,n+r],[i+at,0,n+r],[i+at,0,n],[i,0,n],[0,1,0],{layer:q.tar,tint:[.9,.84,.86],scale:.2});for(let c of r>7?[1.6,4.4,7.2]:[1.3,3.8]){for(let h=0;h<7;h++)a.box(i+h*at/7+.1,0,n+c-.85,i+h*at/7+.5,.08,n+c+.85,{layer:q.wood,tint:[.42,.36,.36],scale:.5},"fblrt");for(let h of[-.52,.52])a.box(i,.08,n+c+h-.05,i+at,.2,n+c+h+.05,l,"fbt")}if(o<.34){let c=n+1.3,h={layer:o<.17?q.wood:q.tin,tint:o<.1?[.75,.34,.28]:o<.22?[.42,.5,.5]:[.62,.5,.34],scale:.3};a.box(i+.3,.55,c-.85,i+5.2,2.5,c+.85,h),a.box(i+.2,2.5,c-.95,i+5.3,2.62,c+.95,{layer:q.tin,tint:[.5,.46,.5],metal:.4,scale:.4},"fblrt");for(let u of[1.2,4.3])a.tube([i+u,.4,c-.7],[i+u,.4,c+.7],.3,.3,At,9)}if(o>.62){let c=i+5.3,h=n+r*.52,u=o>.84?[.12,1,.5]:[1,.12,.08];a.tube([c,0,h],[c,3,h],.06,.05,At,5),a.box(c-.2,2.5,h-.12,c+.2,3.3,h+.1,At),a.box(c-.1,2.95,h+.1,c+.1,3.15,h+.16,{layer:q.plaster,tint:u,glow:5},"f"),this.lamps.push([c,2.6,h+.8,7,...u.map(d=>d*1.8)])}if(o>.44&&o<.62){let c=i+3,h=n+r*.5;a.tube([c,0,h],[c,4.4,h],.08,.05,At,6),a.box(c-.7,4.3,h-.1,c+.7,4.4,h+.1,At);for(let u of[-.6,.6])a.box(c+u-.14,4.08,h-.14,c+u+.14,4.3,h+.14,{layer:q.plaster,tint:[.8,.9,1],glow:3},"fblrd");this.lamps.push([c,4,h,11,1.5,1.7,2.1])}}bare(t){return Math.abs((t+.5)*at-this.shopX)<9.1}height(t,e){let i=this.tile(t,e);return oi(i)||i===U.WATER||this.yard(t,e)?0:this.heights.get(t+","+e)??0}build(t){this.city=t,this.wide=t.wide,this.tall=t.tall,this.group.traverse(h=>h.geometry?.dispose()),this.group.clear(),this.lamps=[],this.shops=[],this.beams.clear(),this.group.add(this.beams.group),this.lay();let e=1;for(let h=0;h<this.tall;h++)for(let u=0;u<this.wide;u++)oi(this.tile(u,h))&&(e=Math.max(e,h));this.near=this.at(e+1)+1.2,this.far=this.at(1)-5.5;let i=[];for(let h=0;h<this.wide;h++)this.tile(h,this.tall-1)===U.SHOP&&i.push(h);this.shopX=(i[0]+i.at(-1)+1)/2*at,this.shopZ=this.at(this.tall-1)+2.6,this.roofY=4.2,this.shopHalf=i.length*at/2,this.plan();let n=this.walls=new ue,r=this.floor=new ue;for(let h=0;h<this.tall;h++)for(let u=0;u<this.wide;u++){let d=this.tile(u,h);oi(d)?this.pavement(u,h,d):d===U.WATER?this.canal(u,h):this.yard(u,h)?this.tracks(u,h):this.building(u,h,d)}this.roofs(),this.fronts(),this.landmark(),this.beyond();let a=(h,u,d)=>{if(h.empty)return null;let p=new kt(h.geometry(),u);return p.userData.caster=d,p.matrixAutoUpdate=!1,this.group.add(p),p};a(n,this.solid,!0),this.floorMesh=a(r,this.ground,!1);let o=this.floorMesh.geometry,l=o.attributes.position,c=new Float32Array(l.count*2);for(let h=0;h<l.count;h++)c[h*2]=l.getX(h)/at,c[h*2+1]=this.tileAt(l.getZ(h));return o.setAttribute("aTile",new It(c,2)),this.heightMap()}plan(){this.heights=new Map,this.kinds=new Map;let t=this.city,e=new Map;for(let i=0;i<t.hook_count;i++)t.hooks[i].kind!==U.POST&&e.set(t.hooks[i].house,i);for(let i=0;i<this.tall;i++)for(let n=0;n<this.wide;n++){let r=this.tile(n,i);if(oi(r)||r===U.WATER)continue;let a=oi(this.tile(n,i-1)),o=Math.floor(n/2),l=_i(o,i,1),c=a?2.7+l*.5:5+l*2.4;i===0&&(c=5.6+l*2.6),i>=this.tall-1&&(c=2.4+l*.5),r===U.SHOP&&(c=this.bare(n)?4.2:2.9);let h=e.get(i*pl+n);h!==void 0&&t.hooks[h].face===0&&(c=a?3.9:7.6),h!==void 0&&t.hooks[h].kind===U.THEATRE&&(c=a?5:9.2),t.district===6&&t.mode!==3&&n>7&&n<13&&i>2&&i<6&&(c=7.6),this.heights.set(n+","+i,c)}}heightMap(){let e=Yv,i=Math.ceil((this.wide*at+e*2)/1),n=Math.ceil((this.length+e*2)/1),r=new Uint8Array(i*n),a=-this.pad;for(let l=0;l<n;l++){let c=(l+.5)*1-e;for(;this.edges[a+this.pad+1]<c;)a++;for(let h=0;h<i;h++){let u=Math.floor(((h+.5)*1-e)/at);r[l*i+h]=Math.min(255,(this.tile(u,a)>=0?this.height(u,a):6)/20*255)}}this.heightTexture?.dispose();let o=this.heightTexture=new xi(r,i,n,Js,Ne);return o.unpackAlignment=1,o.magFilter=o.minFilter=pe,o.needsUpdate=!0,{texture:o,x:-e,z:-e,wide:i*1,tall:n*1}}pavement(t,e,i){if(i===U.BRIDGE)return this.canal(t,e,!0);let n=this.floor.frame(),r=t*at,a=this.at(e),o=this.deep(e),l=(y,T)=>{let L=this.tile(t+y,e+T);return L!==-1&&!oi(L)&&L!==U.WATER},c=l(0,-1),h=l(0,1),u=l(-1,0),d=l(1,0),p=(y,T)=>y&&T?.45:y||T?.6:1,f=i===U.ARCADE?{layer:q.sidewalk,tint:[.72,.68,.66],scale:.22}:{layer:q.asphalt,scale:.115};n.quad([r,0,a+o],[r+at,0,a+o],[r+at,0,a],[r,0,a],[0,1,0],f,null,[p(h,u),p(h,d),p(c,d),p(c,u)].map(y=>.4+y*.6));let x=1.15,m=.13,v={layer:q.sidewalk,tint:[.85,.82,.86],scale:.24},b=(y,T,L,C)=>{let O=[.55,.55,.55,.55];n.quad([y,m,C],[L,m,C],[L,m,T],[y,m,T],[0,1,0],v,null,L-y>C-T?T===a?[.95,.95,.5,.5]:[.5,.5,.95,.95]:y===r?[.5,.95,.95,.5]:[.95,.5,.5,.95]),this.walls.frame().box(y,0,T,L,m,C,{layer:q.sidewalk,tint:[.6,.58,.62],scale:.24},"fblr")};c&&b(r,a,r+at,a+x),h&&b(r,a+o-x,r+at,a+o),u&&b(r,a+(c?x:0),r+x,a+o-(h?x:0)),d&&b(r+at-x,a+(c?x:0),r+at,a+o-(h?x:0)),i===U.ARCADE&&this.arcade(r,a,t,o);let M=_i(t,e,5),_=this.walls.frame();M<.3&&i===U.STREET&&_.tube([r+2.2+M*4,0,a+3+M],[r+2.2+M*4,.035,a+3+M],.48,.46,{layer:q.tin,tint:[.35,.34,.36],metal:.8,rough:.8},14,!0),M>.56&&(c||h)&&t%2===0&&lf(_,vn(this.city,t,e),r+.5,c?a+x-.1:a+o-x+.1,!c,this.lamps);let A=vn(this.city,t,e),S=A.lamp==="paper"?2:A.lamp==="globes"?3:0;S&&i===U.STREET&&t%S===1&&e>0&&this.tile(t,e-1)!==-1&&!oi(this.tile(t,e-1))&&!oi(this.tile(t,e+1))&&hf(_,A,r,a+.1,r+1.5,a+o-.1,5.6,this.lamps,M),i===U.STOP&&this.stop(r,a,o),i===U.FERRY&&this.pier(r,a,t,o)}arcade(t,e,i,n){let r=this.walls.frame();for(let a of[0,at/2,at])r.box(t+a-.05,4,e,t+a+.05,4.14,e+n,At,"lrtd");for(let a of[.15,n-.15])r.box(t,4,e+a-.06,t+at,4.18,e+a+.06,At);for(let[a,o]of[[.2,.25],[.2,n-.25]])i%2===0&&r.tube([t+a,0,e+o],[t+a,4,e+o],.09,.07,{...At,tint:[.22,.28,.3]},8);for(let a=0;a<3;a++){let o=t+1+a*2;r.box(o-.12,3.45,e+n/2-.12,o+.12,3.72,e+n/2+.12,{layer:q.plaster,tint:[1,.5,.22],glow:1.6},"fblrd"),r.box(o-.01,3.72,e+n/2-.01,o+.01,4,e+n/2+.01,At)}this.lamps.push([t+at/2,3.5,e+n/2,7,1.5,.7,.3])}stop(t,e,i){let n=this.walls.frame();n.box(t+.4,0,e+.3,t+.55,5.2,e+.45,At),n.box(t+at-.55,0,e+.3,t+at-.4,5.2,e+.45,At),n.box(t,5.1,e+.1,t+at,5.25,e+2.6,{layer:q.tin,tint:[.5,.42,.34],metal:.5,scale:.3}),n.box(t+1.4,.5,e+.5,t+at-1.4,.6,e+1,{layer:q.wood,scale:.5}),n.box(t+1.2,4.86,e+2.4,t+at-1.2,5.06,e+2.5,{layer:q.plaster,tint:[1,.72,.3],glow:1.9},"fd"),this.lamps.push([t+at/2,4.6,e+2.2,9,2.4,1.5,.6])}pier(t,e,i,n){let r=this.walls.frame(),a=i===0?-1:1,o=i===0?t-5:t+at;r.box(o,-.25,e+1,o+5,.02,e+n-1,{layer:q.wood,tint:[.6,.5,.45],scale:.3});for(let l of[.3,2.5,4.7])for(let c of[1.1,n-1.1])r.tube([o+l,-1.6,e+c],[o+l,.7,e+c],.14,.12,{layer:q.wood,tint:[.4,.34,.3],scale:.6},7,!0);this.lamps.push([o+(a<0?.5:4.5),1.6,e+1.2,8,2.2,1.1,.4])}canal(t,e,i){let n=this.floor.frame(),r=t*at,a=this.at(e),o=this.deep(e);n.quad([r,-1.1,a+o],[r+at,-1.1,a+o],[r+at,-1.1,a],[r,-1.1,a],[0,1,0],{layer:q.tar,glow:1});let l=this.walls.frame(),c={layer:q.brick,tint:[.55,.52,.56],scale:.36};this.tile(t,e-1)!==U.WATER&&this.tile(t,e-1)!==U.BRIDGE&&(l.quad([r,-1.6,a],[r+at,-1.6,a],[r+at,0,a],[r,0,a],[0,0,1],c),i||this.railing(r,a-.15,r+at,a-.15)),this.tile(t,e+1)!==U.WATER&&this.tile(t,e+1)!==U.BRIDGE&&(l.quad([r+at,-1.6,a+o],[r,-1.6,a+o],[r,0,a+o],[r+at,0,a+o],[0,0,-1],c),i||this.railing(r,a+o+.15,r+at,a+o+.15))}railing(t,e,i,n){let r=this.walls.frame();for(let a of[.55,1])r.tube([t,a,e],[i,a,n],.04,.04,At,5);for(let a=0;a<=3;a++)r.tube([t+(i-t)*a/3,0,e],[t+(i-t)*a/3,1.05,e],.05,.05,At,5)}building(t,e,i){let n=t*at,r=this.at(e),a=this.deep(e),o=this.height(t,e),l=this.walls.frame(),c=Math.floor(t/2),h=_i(c,e,2),u=_i(t,e,3),d=vn(this.city,t,e),p=this.skin(t,e),f=i===U.SHOP&&this.bare(t),x=[[0,1,0,n,r+a],[0,-1,Math.PI,n+at,r],[1,0,Math.PI/2,n+at,r+a],[-1,0,-Math.PI/2,n,r]];for(let[m,v,b,M,_]of x){let A=this.height(t+m,e+v),S=this.tile(t+m,e+v);if(A>=o)continue;let y=S===-1?0:A;l.frame(M,0,_,b,m?a/at:1),l.quad([0,y,0],[at,y,0],[at,o,0],[0,o,0],[0,0,1],p,null,[.5,.5,1,1]),f&&(l.quad([0,o,0],[at,o,0],[at,o+.55,0],[0,o+.55,0],[0,0,1],p),l.quad([at,o,-.32],[0,o,-.32],[0,o+.55,-.32],[at,o+.55,-.32],[0,0,-1],p,null,[.5,.5,.9,.9]),l.box(-.05,o+.55,-.4,at+.05,o+.55+.14,.1,{layer:q.sidewalk,tint:[.5,.46,.52],scale:.3},"fblrtd")),this.pane=d.window,oi(S)&&i!==U.HOUSE?this.sideWall(l,o,u,v===1):oi(S)&&v!==1?this.sideWall(l,o,u,!1):o-y>2.6&&_i(t,e,m*3+v+9)>.5&&this.windowAt(l,1.4,y+1.1,_i(t,e,31+m)*.98+.01)}l.frame(),f&&l.quad([n,o,r+a],[n+at,o,r+a],[n+at,o,r],[n,o,r],[0,1,0],{layer:q.tar,scale:.16,tint:[.95,.92,1.05],shift:u})}skin(t,e){let i=vn(this.city,t,e).walls,n=Math.floor(t/2);return{...i[Math.floor(_i(n,e,7)*i.length)],shift:_i(n,e,9)*3}}roofs(){let t=this.walls;for(let e=0;e<this.tall;e++)for(let i=0;i<this.wide;){let n=this.height(i,e),r=this.tile(i,e),a=vn(this.city,i,e),o=i+1,l=c=>this.tile(c,e)===U.SHOP&&this.bare(c);if(n>0&&!l(i)){for(;o<this.wide&&o-i<4&&!l(o)&&Math.abs(this.height(o,e)-n)<.001&&vn(this.city,o,e)===a;)o++;fl(t,a,i*at,n,this.at(e),(o-i)*at,this.deep(e),_i(i,e,23),this.skin(i,e))}i=o}}landmark(){let t=this.city,e=this.walls,i=o=>this.at(o);if(t.mode===3)return;let n=(o,l,c,h,u,...d)=>{let p=[];e.root(l,c,h,u),uf[o](e,0,0,p,...d),e.unroot();for(let f of p)this.lamps.push([l+f[0]*u,c+f[1]*u,h+f[2]*u,f[3]*Math.max(.8,u),...f.slice(4).map(x=>x*u)])},r=(o,l,c,h,u,d,p)=>this.beams.add(o,l,c,h,u,d,p),a=this.shops.find(o=>o.theatre&&Math.abs(o.x/at-9.5)<1);if(t.district===0&&n("mast",6.5*at,1,i(1)+1,.64),t.district===1&&n("hall",7.5*at,.3,i(1)-.5,.74),t.district===2&&a){n("palace",a.x,0,a.z,1,a.H);for(let o of[-1,1])r(a.x+o*7,a.H+7,a.z-4,46,5,[.34,.27,.17],(l,c)=>l.rotation.set(-.35+Math.sin(c*.21+o)*.22,0,-o*.28+Math.sin(c*.16+o*2)*.42))}if(t.district===3&&n("station",7.2*at,0,i(1)-.5,.66),t.district===4){let o=17.9*at,l=i(1)-1;n("harbour",o,0,l,.74);for(let c of[0,Math.PI])r(o,16.3,l,74,6,[.2,.27,.34],(h,u)=>{h.rotation.order="YXZ",h.rotation.set(Math.PI/2-.02,u*.32+c,0)})}if(t.district===5&&n("tower",11*at,0,i(1)-2.5,.66),t.district===6){let o=i(3),l=i(6);n("power",10.5*at,0,(o+l)/2,1,7.6,14.6,l-o)}t.district===7&&(n("mast",9.5*at,1,i(1),.6),n("hall",17.5*at,.3,i(1)-.5,.6),n("station",2*at,0,i(1)-1.5,.5))}windowAt(t,e,i,n,r=1.15,a=1.5){let o={layer:q.wood,tint:[.36,.33,.36],scale:.8},l=n?{layer:q.plaster,tint:n>.95?[.42,.62,1]:(this.pane??[1,.56,.24]).map((c,h)=>c*(h?.92+n*.16:1)),glow:-n,scale:.3}:{layer:q.tin,tint:[.1,.12,.17],rough:.22,scale:.05};t.quad([e,i,.015],[e+r,i,.015],[e+r,i+a,.015],[e,i+a,.015],[0,0,1],l),t.box(e-.08,i-.08,0,e,i+a+.08,.09,o),t.box(e+r,i-.08,0,e+r+.08,i+a+.08,.09,o),t.box(e,i+a,0,e+r,i+a+.09,.09,o),t.box(e+r/2-.025,i,0,e+r/2+.025,i+a,.05,o,"flr"),t.box(e,i+a*.55,0,e+r,i+a*.55+.05,.05,o,"ftd"),t.box(e-.16,i-.2,0,e+r+.16,i-.07,.2,{layer:q.sidewalk,tint:[.6,.56,.6],scale:.4})}sideWall(t,e,i,n){let r=a=>{let o=_i(Math.floor(i*997),a,4);return o>.86?0:.02+o*1.1};e>5&&(this.windowAt(t,1,3.5,r(1)),this.windowAt(t,3.7,3.5,r(2))),i<.4?(t.box(1.1,.1,0,3.9,2.7,.05,{layer:q.tin,tint:[.42,.4,.46],metal:.6,scale:.55},"f",.6),t.box(.95,2.7,0,4.05,3,.28,{layer:q.tin,tint:[.3,.28,.33],metal:.5},"fblrtd")):i<.7?(this.windowAt(t,1.1,1,r(3),1.3,1.4),this.windowAt(t,3.6,1,r(4),1.3,1.4)):(t.box(2.2,.1,0,3.4,2.4,.06,{layer:q.wood,tint:[.42,.3,.32],scale:.45},"f",.6),t.box(2.05,.1,0,2.2,2.55,.12,{layer:q.wood,tint:[.3,.26,.3]}),t.box(3.4,.1,0,3.55,2.55,.12,{layer:q.wood,tint:[.3,.26,.3]}),t.box(2.05,2.4,0,3.55,2.55,.14,{layer:q.wood,tint:[.3,.26,.3]})),t.tube([5.55,.1,.12],[5.55,e+.2,.12],.09,.09,{layer:q.tin,tint:[.4,.36,.38],metal:.7},6);for(let a of[1.4,3.4])a<e&&t.box(5.42,a,0,5.68,a+.1,.22,At);n&&i>.5&&(t.box(.3,e-1.2,0,1.2,e-.5,.5,{layer:q.tin,tint:[.6,.6,.62],metal:.5,scale:.8}),t.tube([.75,e-.85,.5],[.75,e-.85,.53],.28,.28,{...At,tint:[.1,.1,.1]},10,!0))}fronts(){let t=this.city,e=this.walls,i=[...Array(t.hook_count).keys()].sort((n,r)=>(t.hooks[n].kind===U.POST)-(t.hooks[r].kind===U.POST));for(let n of i){let r=t.hooks[n],a=r.house%pl,o=Math.floor(r.house/pl);if(r.kind===U.POST){this.post(n,a,o);continue}let l=[0,Math.PI/2,-Math.PI/2][r.face],c=(a+.5)*at+(r.face===1?at/2:r.face===2?-at/2:0),h=r.face===0?this.at(o+1):this.at(o+.5),u=this.height(a,o),d=r.kind===U.THEATRE?4.9:4.2,p=r.kind===U.THEATRE,f={h:n,x:c,z:h,angle:l,H:u,wide:d,tall:p?3.5:3.05,theatre:p,board:!1,face:r.face,house:[(a+.5)*at,this.at(o+(r.face?.5:1))],y:0};e.frame(c,0,h,l);let x=d/2,m={layer:q.wood,tint:[.42,.3,.32],scale:.6},v={layer:q.sidewalk,tint:[.52,.47,.53],scale:.3};e.box(-x-.3,.1,0,-x,f.tall+.3,.3,m),e.box(x,.1,0,x+.3,f.tall+.3,.3,m),e.box(-x-.3,f.tall+.1,0,x+.3,f.tall+.62,.42,m,"fblrtd"),e.box(-x,.1,0,x,.42,.24,v),e.box(-x-.42,f.tall+.62,0,x+.42,f.tall+.74,.52,v,"fblrtd");for(let _ of[-1,1])e.box(_*(x+.15)-.05,2.05,.3,_*(x+.15)+.05,2.12,.62,At),e.box(_*(x+.15)-.02,1.95,.54,_*(x+.15)+.02,2.1,.58,At);let b=p?7:r.face===0?u>6?5.75:u+1.75:4.6,M=r.face>0&&[...Array(t.hook_count).keys()].some(_=>t.hooks[_].face&&t.hooks[_].face!==r.face&&t.hooks[_].kind!==U.POST&&t.hooks[_].house===r.house+(r.face===1?2:-2));if(f.size=M?2.15:void 0,f.sign=r.face===0?[c,b,h+.5]:[c+(r.face===1?1:-1)*(M?1.35:1.85),b+(M&&r.face===2?.9:0),h+.2],r.face===0&&u<=6){for(let _ of[-1.5,1.5])e.box(_-.06,u,.14,_+.06,u+3.5,.26,At),e.tube([_,u+2.6,.2],[_,u+.5,-1.6],.045,.045,At,5);for(let _ of[.35,3.4])e.box(-1.56,u+_,.15,1.56,u+_+.1,.25,At)}else if(r.face===0){for(let _ of[-1,1])for(let A of[-.7,.7])e.tube([_*1.2,b+A,0],[_*1.2,b+A,.42],.035,.035,At,5);e.box(-x-.3,u-.75,0,x+.3,u-.55,.16,v,"fblrtd")}else{let _=r.face===1?1:-1;e.frame(),e.box(Math.min(c,c+_*(M?2.6:3.6)),b+1.62,h+.05,Math.max(c,c+_*(M?2.6:3.6)),b+1.74,h+.17,At,"fblrtd"),e.tube([c,b+2.5,h+.11],[c+_*2.8,b+1.7,h+.11],.03,.03,At,4);for(let A of[.8,2.9])e.tube([c+_*A,b+1.62,h+.11],[c+_*A,b+1.2,h+.13],.02,.02,At,4)}p&&this.marquee(e.frame(c,0,h,l),f),f.hung=f.sign,this.shops.push(f),r.kind===U.BOARD&&this.lease(n,!0)}this.instances()}post(t,e,i){let n=this.walls.frame(),r=this.city.hooks[t],a=this.at(i)+.95,o=(u,d,p)=>[u,d*.74-p*.67],l=u=>{let[d,p]=o(u+.15,3.35,a);return Math.min(...this.shops.map(f=>{let[x,m]=o(...f.sign);return Math.hypot(d-x,(p-m)*1.1)}),9)},c=u=>{let d=Math.floor(u/at);return oi(this.tile(d,i))&&d===Math.floor(r.x)||u%at<.01&&oi(this.tile(d,i))&&oi(this.tile(d-1,i))},h=[0,2.2,-1.6,3,-3].map(u=>r.x*at+u).filter(c).reduce((u,d)=>l(d)>l(u)+.3&&l(u)<3.1?d:u,r.x*at);n.tube([h-1.2,0,a],[h-1.2,4.9,a],.11,.08,At,8),n.tube([h-1.2,0,a],[h-1.2,.5,a],.2,.15,At,8),n.box(h-1.25,4.75,a-.05,h+1.35,4.85,a+.05,At,"fblrtd"),n.tube([h-1.2,3.9,a],[h-.2,4.75,a],.035,.035,At,4);for(let u of[-.6,1])n.tube([h+u,4.75,a],[h+u,4.4,a+.02],.018,.018,At,4);this.shops.push({h:t,x:h,z:a,post:!0,angle:0,H:0,sign:[h+.15,3.35,a+.08]})}marquee(t,e){let i=e.wide/2+.5,n={layer:q.plaster,tint:[.85,.55,.25],metal:.5,scale:.3},r=e.tall+.8;t.box(-i,r,0,i,r+.75,1.9,{layer:q.plaster,tint:[.5,.1,.16],scale:.3},"fblrtd"),t.box(-i-.08,r+.75,0,i+.08,r+.9,2,n,"fblrtd"),t.box(-i-.08,r-.1,0,i+.08,r,2,n,"fblrtd");for(let a=0;a<=11;a++)t.box(-i+a*i/5.5-.06,r+.3,1.9,-i+a*i/5.5+.06,r+.42,2,{layer:q.plaster,tint:[1,.7,.3],glow:2.6},"f");for(let a of[-i+.2,i-.2])t.box(a-.25,.1,.2,a+.25,r,.6,n),t.box(a-.22,r+.9,0,a+.22,e.H+.8,.3,{layer:q.plaster,tint:[.42,.14,.2]}),t.box(a-.06,r+1.1,.3,a+.06,e.H+.5,.36,{layer:q.plaster,tint:[1,.24,.16],glow:1.5},"f");for(let a=0;a<4;a++)t.box(-1.9+a*.45,e.H+a*.42,-.5,1.9-a*.45,e.H+.42+a*.42,.25,a%2?n:{layer:q.plaster,tint:[.46,.3,.36]});this.lamps.push([e.x+Math.sin(e.angle)*2.4,r+.2,e.z+Math.cos(e.angle)*2.4,11,5,2.6,.9])}scaffold(){let t=new ue,e=1.4,i={layer:q.tin,tint:[.7,.72,.78],metal:.7,scale:.4};for(let n of[-2.6,-.9,.9,2.6])t.box(n-.07,0,-.6,n+.07,e+4.1,-.46,i),t.tube([n,e+2.4,-.5],[n,0,-2.2],.05,.05,i,4);t.box(-3,e-.16,-.45,3,e,.12,i,"fblrtd"),t.box(-3,e+3.9,-.45,3,e+4.06,.12,i,"fblrtd");for(let n of[-2,0,2])t.box(n-.25,e+4.1,.5,n+.25,e+4.25,.9,i,"fblrtd");return t.geometry()}lease(t,e){let i=this.shops.find(n=>n.h===t);i&&(i.board=e,i.sign=e?[i.house[0],i.H+3.35,i.house[1]+.05]:i.hung,this.boarded=!0)}instances(){let t=this.shops.filter(M=>!M.post),e=t.length;this.fronted=t;let i=(M,_,A,S)=>new $t().makeRotationY(M.angle).setPosition(M.x+_*Math.cos(M.angle)+S*Math.sin(M.angle),A,M.z-_*Math.sin(M.angle)+S*Math.cos(M.angle)),n=new di;n.setAttribute("position",new It(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.shopData=new $e(new Float32Array(e*4),4),this.shopData.setUsage(Zi),n.setAttribute("aShop",this.shopData),n.setAttribute("aSize",new $e(new Float32Array(t.flatMap(M=>[M.wide,M.tall])),2)),this.rooms=new si(n,this.inside,e);let r=new ue;for(let M=0;M<13;M++){let _=M/13;r.quad([-.5,_,0],[.5,_,0],[.5,_+.058,.035],[-.5,_+.058,.035],[0,-.45,.9],{layer:q.tin,tint:[.62,.6,.7],metal:.55,scale:1.3}),r.quad([-.5,_+.058,.035],[.5,_+.058,.035],[.5,_+1/13,0],[-.5,_+1/13,0],[0,.6,.8],{layer:q.tin,tint:[.5,.48,.58],metal:.55,scale:1.3})}r.box(-.5,-.02,-.01,.5,.03,.06,{...At,tint:[.3,.3,.34]}),this.shutters=new si(r.geometry(),this.solid,e);let a=new ue,o=8;for(let M=0;M<o;M++){let _=-.5+M/o,A=_+1/o,S={layer:q.leather,tint:M%2?[.95,.9,.86]:[1,1,1],scale:.5},y=M%2?.55:1;S.tint=S.tint.map(T=>T*y*1.5),a.quad([_,0,.8],[A,0,.8],[A,.5,0],[_,.5,0],[0,.85,.53],S),a.quad([A,0,.8],[_,0,.8],[_,.5,0],[A,.5,0],[0,-.85,-.53],{...S,tint:S.tint.map(T=>T*.8)},null,[.8,.8,.5,.5]),a.quad([_,-.2,.82],[A,-.2,.82],[A,0,.8],[_,0,.8],[0,0,1],S)}this.awnings=new si(a.geometry(),this.solid,e),this.awnings.instanceColor=new $e(new Float32Array(e*3).fill(.15),3);let l=new ue,c={layer:q.plaster,tint:[1,.66,.34],glow:2.4,scale:.5};l.tube([0,-.26,0],[0,-.1,0],.1,.24,c,10),l.tube([0,-.1,0],[0,.1,0],.24,.24,c,10),l.tube([0,.1,0],[0,.26,0],.24,.1,c,10,!0),this.lanterns=new si(l.geometry(),this.solid,e*2),this.lanterns.instanceColor=new $e(new Float32Array(e*6).fill(.1),3);let h=new ue,u={layer:q.wood,tint:[.8,.6,.5],scale:.8};h.tube([0,.1,0],[0,.78,0],.05,.05,At,6),h.tube([0,.78,0],[0,.84,0],.44,.44,u,14,!0),h.tube([0,.1,0],[0,.14,0],.26,.22,At,10,!0);for(let M of[-1,1])h.tube([M*.78,.1,.1],[M*.78,.52,.1],.04,.04,At,5),h.tube([M*.78,.52,.1],[M*.78,.58,.1],.22,.22,u,10,!0);h.tube([0,.84,0],[0,.98,0],.035,.035,{layer:q.plaster,tint:[1,.7,.35],glow:3},6,!0),this.tables=new si(h.geometry(),this.solid,e*2);let d=new ue,p={layer:q.plaster,tint:[1,.6,.26],glow:1.15,scale:.4};for(let M of[-1.35,0,1.35]){d.quad([M-.42,0,.1],[M+.42,0,.1],[M+.42,1.25,.1],[M-.42,1.25,.1],[0,0,1],p);for(let _ of[-.42,0,.42])d.box(M+_-.03,0,.1,M+_+.03,1.25,.16,{layer:q.wood,tint:[.3,.22,.25]});d.box(M-.5,-.1,0,M+.5,0,.3,{layer:q.sidewalk,tint:[.6,.55,.6]}),d.box(M-.45,-.02,.16,M+.45,.16,.36,{layer:q.wood,tint:[.4,.28,.25]});for(let _=0;_<6;_++)d.box(M-.38+_*.14,.14,.18,M-.3+_*.14,.3+_*37%5*.03,.3,{layer:q.leather,tint:[.35,.95,.4],rough:1})}this.upstairs=new si(d.geometry(),this.solid,e);let f=new ue;for(let[M,_,A]of[[-1.9,-1.4,1],[1.8,-1.2,1.2],[.2,-2.8,.9]]){f.box(M-.4,0,_-.4,M+.4,.5,_+.4,{layer:q.wood,tint:[.5,.36,.3]}),f.tube([M,.5,_],[M,1.3*A,_],.06,.04,{layer:q.wood,tint:[.4,.3,.25]},5);for(let S=0;S<9;S++){let y=S*2.4,T=.34*A;f.tube([M+Math.cos(y)*T,1.1*A+S*.1,_+Math.sin(y)*T],[M+Math.cos(y)*T*.5,1.6*A+S*.1,_+Math.sin(y)*T*.5],.34*A,.08,{layer:q.leather,tint:[.3,.8,.36],rough:1.2},6,!0)}}for(let M=0;M<9;M++){let _=-2.6+M*.65;f.box(_-.07,2.35-Math.sin(M/8*3.14)*.35,-.55,_+.07,2.5-Math.sin(M/8*3.14)*.35,-.42,{layer:q.plaster,tint:[1,.7,.35],glow:2.6},"fblrt")}f.box(-2.7,0,-.55,-2.62,2.6,-.47,At),f.box(2.62,0,-.55,2.7,2.6,-.47,At),this.gardens=new si(f.geometry(),this.solid,e),this.scaffolds=new si(this.scaffold(),this.solid,8),this.boarded=!0;let x=new ue,m={layer:q.tin,tint:[1,.72,.3],metal:.8,rough:.4};x.box(-1.75,.1,1,1.75,1.02,1.3,{layer:q.wood,tint:[.75,.32,.26],scale:.5}),x.box(-1.9,1.02,.9,1.9,1.12,1.5,{layer:q.wood,tint:[.95,.7,.5],scale:.6},"fblrtd"),x.tube([-1.2,1.12,1.2],[-1.2,1.26,1.2],.13,.03,m,10,!0);for(let M of[-.5,.2,.9])x.tube([M,1.12,1.2],[M,1.24,1.2],.13,.18,{layer:q.plaster,tint:[.9,.9,.85]},10),x.tube([M,1.22,1.2],[M,1.25,1.2],.15,.15,{layer:q.plaster,tint:[1,.6,.25],glow:1.2},10,!0);for(let M of[-1.6,1.6])x.tube([M,1.1,1],[M,2.2,1],.035,.035,m,6),x.tube([M,2,1],[M,2.2,1],.2,.06,{layer:q.plaster,tint:[1,.7,.34],glow:3.4},10);this.counters=new si(x.geometry(),this.solid,e);let v=new ue,b={layer:q.leather,tint:[.35,.5,.95],rough:.9,scale:.6};v.box(-1.9,.1,.75,1.9,.15,2.15,{layer:q.leather,tint:[.75,.2,.28],scale:.5},"fblrt"),v.box(-1.75,.15,.9,1.75,.165,2,{layer:q.leather,tint:[.95,.7,.4],scale:.5},"t");for(let M of[-1.15,1.15]){v.box(M-.5,.2,1.05,M+.5,.58,1.85,b,"fblrt"),v.box(M-.5,.58,1,M+.5,1.2,1.22,b,"fblrt");for(let _ of[-.5,.38])v.box(M+_,.55,1.05,M+_+.12,.8,1.8,{...b,tint:[.28,.4,.8]},"fblrt")}v.tube([0,.15,1.15],[0,1.9,1.15],.035,.03,m,6),v.tube([0,.15,1.15],[0,.2,1.15],.2,.18,m,10,!0),v.tube([0,1.75,1.15],[0,2.15,1.15],.36,.2,{layer:q.plaster,tint:[1,.62,.34],glow:2.8},12),this.lounges=new si(v.geometry(),this.solid,e),t.forEach((M,_)=>{this.rooms.setMatrixAt(_,i(M,0,.42,.06)),this.awnings.setMatrixAt(_,i(M,0,M.tall+(M.theatre?-9:.02),.42).scale(new P(M.wide+.5,1,1)));for(let[A,S]of[-1,1].entries())this.lanterns.setMatrixAt(_*2+A,i(M,S*(M.wide/2+.15),1.72,.58));M.matrix=i});for(let M of[this.rooms,this.shutters,this.awnings,this.lanterns,this.tables,this.upstairs,this.gardens,this.counters,this.lounges,this.scaffolds])M.frustumCulled=!1,M.userData.caster=M===this.awnings||M===this.shutters,this.group.add(M);this.last=t.map(()=>""),this.colors=t.map(()=>[.12,.11,.14])}update(t,e,i,n){let r=new $t().makeScale(0,0,0),a=this.shopData.array,o=!1;if(this.fronted.forEach((l,c)=>{let h=t.hooks[l.h],u=t.signs[l.h],d=h.kind===U.BOARD?0:h.open,p=h.trade,f=Math.max(1,t.call("seats",l.h)),x=Math.min(1,h.inside/Math.min(f,14));a[c*4]=d,a[c*4+1]=p,a[c*4+2]+=(x-a[c*4+2])*Math.min(1,e*2),a[c*4+3]=l.h*.618%1;let m=`${d.toFixed(2)} ${p} ${h.level} ${n} ${h.fit}`,v=p>0&&d>0?df[p-1].map(_=>.16+_*.75):[.12,.11,.14],b=this.colors[c];for(let _=0;_<3;_++)b[_]+=(v[_]-b[_])*Math.min(1,e*2);this.awnings.instanceColor.setXYZ(c,...b);let M=Math.max(.06,d);for(let _ of[0,1])this.lanterns.instanceColor.setXYZ(c*2+_,M,M,M);if(m!==this.last[c]){this.last[c]=m,o=!0;let _=1-d*.93;this.shutters.setMatrixAt(c,l.matrix(l,0,.42+l.tall*(1-_),.12).scale(new P(l.wide,l.tall*_,1)));for(let S of[0,1])this.tables.setMatrixAt(c*2+S,d>=1&&!l.theatre&&!h.fit&&(h.level>=2||n&&S===0)?l.matrix(l,S?1.35:-1.35,.04,1.65):r);this.counters.setMatrixAt(c,h.fit===1&&d>.5?l.matrix(l,0,0,0):r),this.lounges.setMatrixAt(c,h.fit===2&&d>.5?l.matrix(l,0,0,.5):r);let A=l.H>6?null:l.H+.2;this.upstairs.setMatrixAt(c,h.level>=3?A===null?l.matrix(l,0,5.9>l.H-1.4?l.H-1.75:5.9,.02).scale(new P(1,.8,1)):l.matrix(l,0,3,.02).scale(new P(1,.45,1)):r),this.gardens.setMatrixAt(c,h.level>=4?l.matrix(l,0,l.H,0):r)}if(d>.02){let _=Math.sin(l.angle),A=Math.cos(l.angle),S=d*(.75+.25*h.level)*5;i.add(l.x+_*1.4,1.5,l.z+A*1.4,9,S,S*.52,S*.2,2.4),h.level>=3&&i.add(l.x+_,l.H-.5,l.z+A,7,2.6,1.4,.55,2)}}),this.boarded){this.boarded=!1;let l=this.shops.filter(c=>c.board).slice(0,8);l.forEach((c,h)=>this.scaffolds.setMatrixAt(h,new $t().setPosition(c.house[0],c.H,c.house[1]))),this.scaffolds.count=l.length,this.scaffolds.instanceMatrix.needsUpdate=!0}if(this.shopData.needsUpdate=!0,this.awnings.instanceColor.needsUpdate=this.lanterns.instanceColor.needsUpdate=!0,o)for(let l of[this.shutters,this.tables,this.upstairs,this.gardens,this.counters,this.lounges])l.instanceMatrix.needsUpdate=!0;for(let l of this.lamps)i.add(...l,2)}sea(t,e){let i=this.length,n={layer:q.brick,tint:[.55,.52,.56],scale:.36},r=-40*at,a=(this.wide+40)*at;for(let o=0;o<12;o++)for(let l=0;l<8;l++){let c=r+(a-r)*o/12,h=r+(a-r)*(o+1)/12,u=i+4+l*40;e.quad([c,-1.1,u+40],[h,-1.1,u+40],[h,-1.1,u],[c,-1.1,u],[0,1,0],{layer:q.tar,glow:1})}t.box(r,-2,i,a,.02,i+4,{layer:q.sidewalk,tint:[.6,.56,.62],scale:.24},"ft");for(let o=-8;o<this.wide+8;o++)if(t.tube([o*at+1,0,i+3.5],[o*at+1,.75,i+3.5],.2,.16,At,8,!0),o%3===0){let l=o*at+4;t.tube([l,0,i+3],[l,3.6,i+3],.08,.05,At,6),t.box(l-.16,3.5,i+2.84,l+.16,3.9,i+3.16,{layer:q.plaster,tint:[1,.55,.2],glow:2.6},"fblr"),o>=0&&o<this.wide&&this.lamps.push([l,3.6,i+3,9,2.4,1.2,.4])}}beyond(){let t=this.walls.frame(),e=Xv,i=this.floor.frame(),n=this.city.pylon_count>0;n&&this.sea(t,i);for(let r=-e-4;r<(n?this.tall:this.tall+3);r++)for(let a=-e-3;a<this.wide+e+3;a++){if(a>=0&&a<this.wide&&r>=0&&r<this.tall)continue;let o=a*at,l=this.at(r),c=this.deep(r),h=r>=0&&r<this.tall?this.tile(a<0?0:this.wide-1,r):-1;if(h===U.WATER||h===U.FERRY){i.quad([o,-1.1,l+c],[o+at,-1.1,l+c],[o+at,-1.1,l],[o,-1.1,l],[0,1,0],{layer:q.tar,glow:1});continue}if(h===U.GATE||a>=-1&&a<=this.wide&&h!==-1&&oi(h)){i.quad([o,0,l+c],[o+at,0,l+c],[o+at,0,l],[o,0,l],[0,1,0],{layer:q.asphalt,scale:.115});continue}let u=r<0?-r:0,d=_i(a>>1,r,41),p=_i(a,r,42);if(p<.12&&u>1)continue;let f=u?5+d*5+Math.min(u,7)*d*2.4:r>=this.tall?1.6+d*1.4:4+d*4;u>3&&d>.8&&(f+=9);let x=Math.max(0,Math.min(this.wide-1,a)),m=Math.max(0,Math.min(this.tall-1,r)),v=vn(this.city,x,m),b=v.walls[Math.floor(d*2.99)],M={...b,tint:b.tint.map(_=>_*.72),shift:d*5};if(t.quad([o,0,l+c],[o+at,0,l+c],[o+at,f,l+c],[o,f,l+c],[0,0,1],M,null,[.35,.35,1,1]),t.quad([o,0,l],[o,0,l+c],[o,f,l+c],[o,f,l],[-1,0,0],M,null,[.35,.35,1,1]),t.quad([o+at,0,l+c],[o+at,0,l],[o+at,f,l],[o+at,f,l+c],[1,0,0],M,null,[.35,.35,1,1]),fl(t,v,o,f,l,at,c,p,M),u)for(let _=1.6;_<f-1.4;_+=2.5)for(let A of[.9,3.6]){let S=_i(a*7+A,r,Math.round(_*3))>.93;t.quad([o+A,_,l+c+.03],[o+A+1.3,_,l+c+.03],[o+A+1.3,_+1.4,l+c+.03],[o+A,_+1.4,l+c+.03],[0,0,1],S?{layer:q.plaster,tint:v.window,glow:.8}:{layer:q.tin,tint:[.09,.1,.15],rough:.3,scale:.05})}}}},At={layer:q.tar,tint:[.42,.4,.46],metal:.7,rough:.62,scale:.6};var _h=96,Pn=8,ff=190,Kv=`
uniform highp sampler2D uStrokes;
vec2 dotAt(float row, float i) { i = clamp(i, 0., 63.); float lo = floor(i); vec2 a = texelFetch(uStrokes, ivec2(int(lo), int(row)), 0).xy, b = texelFetch(uStrokes, ivec2(int(min(lo + 1., 63.)), int(row)), 0).xy; return mix(a, b, i - lo); }
void bendTube(float row, float along, float turn, float radius, float offset, out vec3 p, out vec3 n) {
  float i = along * 63.;
  vec2 a = dotAt(row, i - .8), b = dotAt(row, i + .8), c = dotAt(row, i);
  c = c * .5 + (a + b) * .25;
  vec2 t = normalize(b - a + 1e-6); vec2 s = vec2(-t.y, t.x);
  n = vec3(s * cos(turn), sin(turn));
  // Closed at both ends.
  p = vec3(c + s * offset, 0.) + n * radius * step(.001, along) * step(along, .999);
}`;function Zv(){let s=[],t=[];for(let e=0;e<=_h;e++)for(let i=0;i<Pn;i++)s.push(e/_h,i/Pn*Math.PI*2,0);for(let e=0;e<_h;e++)for(let i=0;i<Pn;i++){let n=e*Pn+i,r=e*Pn+(i+1)%Pn;t.push(n,r,n+Pn,r,r+Pn,n+Pn)}return[new Float32Array(s),t]}var gl=class{constructor(t){this.strokes=new xi(new Float32Array(4224*2),64,66,fn,Xe),this.strokes.needsUpdate=!0;let[e,i]=Zv(),n=this.geometry=new di;n.setAttribute("position",new It(e,3)),n.setIndex(i);let r=(a,o)=>{let l=new $e(new Float32Array(ff*o),o);return l.setUsage(Zi),n.setAttribute(a,l),l};this.where=r("aWhere",4),this.what=r("aWhat",4),this.gas=r("aGas",4),this.material=new Xt({glslVersion:ie,uniforms:{...t,uStrokes:{value:this.strokes}},vertexShader:Kv+`
        in vec4 aWhere, aWhat, aGas; out vec3 vP, vN; flat out vec3 vGas; out float vLit; out float vAlong;
        void main() {
          vec3 p, n; bendTube(aWhat.x, position.x, position.y, aWhat.w / aWhere.w, aWhat.z, p, n);
          // The last stretch at each end is painted black where the electrodes sit.
          float tip = min(position.x, 1. - position.x) * 63.;
          vLit = aWhat.y * smoothstep(.25, .8, tip);
          p *= aWhere.w; float s = sin(aGas.w), c = cos(aGas.w); p.xz = vec2(p.x * c + p.z * s, -p.x * s + p.z * c); n.xz = vec2(n.x * c + n.z * s, -n.x * s + n.z * c);
          vec4 w = modelMatrix * vec4(p + aWhere.xyz, 1.); vP = w.xyz; vN = n; vGas = aGas.rgb; vAlong = position.x;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:"precision highp float;"+Pe+De+mi+ir+`
        in vec3 vP, vN; flat in vec3 vGas; in float vLit; in float vAlong; out vec4 o; uniform float uClip;
        void main() { if (uClip > .5 && vP.y < 0.) discard; vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v, rgb, dir); o = vec4(fogged(tube(n, v, vGas, vLit, rgb), vP), 1.); }`}),this.mesh=new kt(n,this.material),this.mesh.frustumCulled=!1,this.boards=new si(new ds(5.7,3.8),new Xt({glslVersion:ie,uniforms:t,vertexShader:"in vec3 instanceColorX; out vec3 vP; out vec2 vU; flat out float vG; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.); vP = w.xyz; vU = uv; vG = instanceColorX.x; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float;"+Pe+De+mi+"in vec3 vP; in vec2 vU; flat in float vG; out vec4 o; void main() { float bar = .97 + .03 * step(.5, fract(vU.y * 60.)); vec2 e = smoothstep(vec2(0.), vec2(.02), vU) * smoothstep(vec2(0.), vec2(.02), 1. - vU); vec3 c = vec3(.80, .93, 1.12) * 1.9 * vG * bar * (.75 + .25 * vU.y) + vec3(.03, .035, .05); o = vec4(fogged(c * mix(.3, 1., e.x * e.y), vP), 1.); }"}),8),this.grip=new $e(new Float32Array(24),3),this.boards.geometry.setAttribute("instanceColorX",this.grip),this.boards.count=0,this.boards.frustumCulled=!1,this.group=new le,this.group.add(this.mesh,this.boards),this.tubes=0}syncStrokes(t){this.strokes.image.data.set(t.strokes),this.strokes.needsUpdate=!0}begin(){this.tubes=0,this.boardCount=0}put(t,e,i,n,r,a,o,l,c=0,h=1){let u=typeof a=="number"?Ye(a):a;for(let d=0;d<l&&this.tubes<ff;d++){let p=this.tubes++;this.where.setXYZW(p,e,i,n,r),this.what.setXYZW(p,t,o,d*.062*(d===2?-1:1)/(d===2?2:1)*(d===2?2:1),(d?.055:.085)*h),this.gas.setXYZW(p,u[0],u[1],u[2],c)}}update(t,e,i,n){this.begin();let r=n.layers,a=n.big;for(let o of e.shops){let l=t.signs[o.h],c=t.hooks[o.h];if(!l.on||n.hide===o.h)continue;let[h,u,d]=o.sign;if(c.kind===U.BOARD){let M=this.boardCount++,_=l.lit;this.boards.setMatrixAt(M,new $t().setPosition(h,u,d)),this.grip.setXYZ(M,_,_,_),i.add(h,u-.5,d+2,19,22*_,26*_,32*_,6);continue}let p=(o.size??(o.post?2.1:o.theatre?3.4:2.9))*a,f=l.lit*n.wake(o.h,l);n.chase&&(f*=n.chase(o.h,t));let x=a>1?(a-1)*p*.28:0;this.put(o.h,h,u+x,d,p,l.gas,f,o.post?Math.min(r,2):r);let m=Ye(l.gas),v=l.gas===U.GOLD||l.gas===U.EMBER||l.gas===U.TIDE||l.gas===U.VIOLET,b=(v?1:1-t.fog*.45)*f*(o.post?15:21)*(a>1?1.9:1);i.add(h,u+x,d+.9,(o.post?13:16)*(a>1?1.35:1),m[0]*b,m[1]*b,m[2]*b,3)}this.finish()}finish(){this.geometry.instanceCount=this.tubes;for(let t of[this.where,this.what,this.gas,this.grip])t.needsUpdate=!0;this.boards.count=this.boardCount,this.boards.instanceMatrix.needsUpdate=!0}};var bh=[[1,.16,.34],[1,.6,.1],[.16,.5,1]],Jv=[[.62,.52,.4],[.18,.22,.36],[.5,.3,.16],[.36,.16,.24],[.32,.36,.34],[.72,.64,.56],[.14,.13,.18],[.22,.34,.36],[.58,.4,.14],[.42,.38,.5]],jv=[[.86,.62,.48],[.62,.4,.27],[.36,.21,.14],[.95,.73,.6],[.48,.3,.2]],Qv=[[.07,.05,.05],[.24,.12,.06],[.42,.24,.1],[.55,.53,.52],[.3,.08,.05]],pf=0,mf=1,tx=2,ex=3,ix=4,nx=5,sx=6,rx=7,Mh=class{constructor(){this.p=[],this.n=[],this.a=[],this.i=[]}turn(t,e,i,n,r=0,a=0,o=0,l=0){let c=this.p.length/3;t.forEach(([u,d,p=d,f=0],x)=>{let m=t[Math.max(0,x-1)],v=t[Math.min(t.length-1,x+1)],b=(m[1]-v[1])/Math.max(.001,Math.abs(v[0]-m[0]))*Math.sign(v[0]-m[0]||1);for(let M=0;M<=e;M++){let _=M/e*Math.PI*2,A=Math.cos(_),S=Math.sin(_),y=Math.hypot(1,b);this.p.push(o+A*d,u,l+f+S*p),this.n.push(A/y,b/y,S/y),this.a.push(i,n,r,a)}});let h=e+1;for(let u=0;u<t.length-1;u++)for(let d=0;d<e;d++){let p=c+u*h+d;this.i.push(p,p+h,p+1,p+1,p+h,p+h+1)}return this}geometry(){let t=new di;return t.setAttribute("position",new It(new Float32Array(this.p),3)),t.setAttribute("normal",new It(new Float32Array(this.n),3)),t.setAttribute("aPart",new It(new Float32Array(this.a),4)),t.setIndex(this.i),t}};function ax(s){let t=new Mh,e=s?10:6;for(let r of[-1,1])t.turn([[.05,.062,.075],[.42,.075,.08],[.82,.1,.11]],s?7:5,ex,1,.8,r,r*.1),t.turn([[0,.01,.01,.04],[.005,.065,.12,.04],[.07,.06,.11,.035],[.1,.05,.05]],s?7:5,sx,1,.8,r,r*.1),t.turn([[.74,.045],[.98,.055],[1.22,.072],[1.32,.05]],s?7:5,pf,2,1.28,r,r*.235),t.turn([[.66,.02],[.7,.045],[.75,.035]],5,mf,2,1.28,r,r*.235);t.turn([[.5,.27,.24],[.62,.255,.22],[.92,.185,.155],[1.18,.215,.15],[1.31,.17,.12],[1.38,.07,.07]],e,pf,0),t.turn([[1.3,.1,.1],[1.36,.115,.115],[1.42,.085,.085]],e,rx,0),t.turn([[1.38,.05],[1.42,.105,.11],[1.52,.13,.135],[1.62,.115,.12],[1.69,.05]],e,mf,3),t.turn([[1.44,.128,.12,-.03],[1.54,.15,.15,-.025],[1.65,.135,.14,-.02],[1.73,.07,.07,-.015],[1.745,.001,.001,-.015]],e,tx,3);let i=[],n=s?5:3;for(let r=0;r<=n;r++){let a=r/n*1.12;i.push([1.72+Math.cos(a)*.46,Math.sin(a)*.7+.001])}return t.turn(i.reverse(),s?16:8,ix,4),t.turn([[.86,.016],[2.24,.012]],4,nx,4),t.geometry()}var ox=`
in vec4 aPart; in vec4 aSpot; in vec4 aKind; in vec4 aMood;
uniform float uTime;
// aSpot: x, z, facing, phase.  aKind: coat, want, build, seed.  aMood: pace, umbrella, dance, lift
vec3 pose(vec3 p, inout vec3 n) {
  float kind = aPart.y, side = aPart.w, pace = aMood.x, umb = aMood.y, dance = aMood.z;
  float ph = aSpot.w * 6.283 + aKind.w * 6.283;
  float beat = uTime * 5.4 + aKind.w * 1.5;
  float swing = 0.;
  if (kind == 1.) swing = sin(ph + side * 1.5708) * .62 * pace + dance * max(0., sin(beat * .5 + side * 1.57)) * .4;
  if (kind == 2.) swing = -sin(ph + side * 1.5708) * .5 * pace * (umb > .5 && side > 0. ? 0. : 1.) - (umb > .5 && side > 0. ? 1.15 : 0.) - dance * (1.1 + sin(beat + side) * .7);
  if (swing != 0.) { float s = sin(swing), c = cos(swing); p.yz = vec2((p.y - aPart.z) * c + p.z * s + aPart.z, -(p.y - aPart.z) * s + p.z * c); n.yz = vec2(n.y * c + n.z * s, -n.y * s + n.z * c); }
  float wide = mix(.88, 1.16, fract(aKind.z * 7.3)); if (kind < .5) { p.xz *= wide; if (p.y < .7) p.xz *= mix(.72, 1.1, fract(aKind.z * 3.1)); }
  p.y += abs(cos(ph)) * .035 * pace + dance * abs(sin(beat * .5)) * .10;
  float lean = sin(ph) * .035 * pace + dance * sin(beat * .5) * .13;
  p.x += lean * p.y; p.z += p.y * .05 * pace;
  if (kind == 4.) { p *= vec3(umb); p.xz += vec2(.12, .16); p.y += (1. - umb) * 1. + .03 * sin(ph * 2.) * pace; }
  float size = mix(.92, 1.1, aKind.z) * 1.22;
  p *= size; p.y += aMood.w;
  float a = aSpot.z, s = sin(a), c = cos(a);
  p.xz = vec2(p.x * c + p.z * s, -p.x * s + p.z * c); n.xz = vec2(n.x * c + n.z * s, -n.x * s + n.z * c);
  p.xz += aSpot.xy;
  return p;
}`,vl=class{constructor(t,e){this.group=new le;let i=this.geometry=ax(e),n=U.FOLK+80,r=(c,h)=>{let u=new $e(new Float32Array(n*h),h);return u.setUsage(Zi),i.setAttribute(c,u),u};this.spot=r("aSpot",4),this.kind=r("aKind",4),this.mood=r("aMood",4);let a=(c,h)=>`const vec3 ${c}[${h.length}] = vec3[${h.length}](${h.map(u=>`vec3(${u.map(d=>d.toFixed(3)).join(",")})`).join(",")});`;this.uniforms={...t,uShine:{value:1}};let o=new Xt({glslVersion:ie,uniforms:this.uniforms,side:Te,vertexShader:ox+a("COATS",Jv)+a("SKINS",jv)+a("HAIRS",Qv)+a("WANTS",bh)+`
        out vec3 vP, vN, vC, vL; flat out float vSlot; flat out float vWant;
        void main() {
          vec3 n = normal; vec3 p = pose(position, n);
          float slot = aPart.x, h = aKind.w; vec3 c;
          if (slot < .5) c = COATS[int(aKind.x)] * .8; else if (slot < 1.5) c = SKINS[int(h * 4.99)]; else if (slot < 2.5) c = HAIRS[int(fract(h * 7.7) * 4.99)];
          else if (slot < 3.5) c = vec3(.06, .06, .085) + fract(h * 5.) * .06; else if (slot < 4.5) c = WANTS[int(aKind.y)]; else if (slot < 6.5) c = vec3(.05); else c = WANTS[int(aKind.y)] * .8;
          vP = p; vN = n; vC = c; vSlot = slot; vWant = aKind.y; vL = position;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        }`,fragmentShader:"precision highp float;"+Pe+De+mi+Xn+`
        in vec3 vP, vN, vC, vL; flat in float vSlot, vWant; out vec4 o; uniform float uClip, uShine;
        void main() {
          if (uClip > .5 && vP.y < .02) discard;
          vec3 v = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, v) < 0.) n = -n;
          float ao = smoothstep(-.2, 1.5, vP.y) * .6 + .4; vec3 c;
          vec3 rgb, dir; readField(vP + v * .3, rgb, dir);
          float rim = pow(1. - max(dot(n, v), 0.), 2.6);
          if (vSlot > 3.5 && vSlot < 4.5) {
            // Wet cloth, thin enough for a sign behind it to shine through.
            float a = atan(vL.z, vL.x) / 6.2832 * 8., r = length(vL.xz) / .66;
            float panel = mod(floor(a + 8.), 2.), rib = smoothstep(.06, .0, abs(fract(a) - .5) - .44);
            float mark = vWant < .5 ? 1. : vWant < 1.5 ? mix(.28, 1.15, panel) : mix(.28, 1.15, step(.5, fract(r * 1.5 + .12)));
            vec3 cloth = mix(vec3(.62, .58, .66), vC, .88) * mark;
            c = shadeSurface(vP, n, n, v, cloth * .85, .32, 0., 1.) + cloth * (rgb * .20 + .20 * uShine) * mix(1., .55, rib);
            c += (rgb * .6 + uSkyUp) * rim * .8;
          } else {
            c = shadeSurface(vP, n, n, v, vC, .62, 0., ao) + (rgb * .55 + uSkyUp * .8) * rim;
            if (vSlot > 6.5) c += vC * .16 * uShine;
          }
          o = vec4(fogged(c, vP), 1.);
        }`});this.mesh=new kt(i,o),this.mesh.frustumCulled=!1;let l=this.shadows=new di;l.setAttribute("position",new It(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),l.setIndex([0,2,1,0,3,2]),l.setAttribute("aSpot",this.spot),l.setAttribute("aMood",this.mood),this.shade=new kt(l,new Xt({glslVersion:ie,uniforms:t,transparent:!0,depthWrite:!1,blending:Br,premultipliedAlpha:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"precision highp float;"+De+`in vec4 aSpot, aMood; out vec2 vU; out float vK;
        void main() { vec3 rgb, dir; readField(vec3(aSpot.x, 1., aSpot.y), rgb, dir); vec2 l = -dir.xz; float m = length(l); l = m > 1e-4 ? l / m : vec2(0., 1.);
          float far = 1. + 2.2 * clamp(m / (dot(rgb, vec3(.35, .5, .15)) + .02), 0., 1.);
          vec2 q = position.xz * .42; q = l * (q.y * far + (far - 1.) * .36) + vec2(l.y, -l.x) * q.x;
          vU = position.xz; vK = .8; vec4 w = vec4(aSpot.x + q.x, .15 + aMood.w, aSpot.y + q.y, 1.); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"in vec2 vU; in float vK; out vec4 o; void main() { float d = length(vU); o = vec4(vec3(1. - vK * smoothstep(1., .15, d) * mix(1., .45, vU.y * .5 + .5)), 1.); }"})),this.shade.frustumCulled=!1,this.group.add(this.mesh,this.shade),this.angle=new Float32Array(U.FOLK),this.pace=new Float32Array(U.FOLK),this.dancing=new Float32Array(U.FOLK),this.count=0}update(t,e,i,n){let{px:r,pz:a,vx:o,vz:l,stride:c,state:h,want:u,look:d,goal:p}=t,f=this.spot.array,x=this.kind.array,m=this.mood.array,v=1-Math.exp(-i*9),b=0,M=0,_=t.busker?[(t.busker-1)%26+.5,Math.floor((t.busker-1)/26)+.4]:null,A=(S,y,T,L,C,O,k,D,B,W,J)=>{let z=b++*4;f[z]=S,f[z+1]=y,f[z+2]=L,f[z+3]=C,x[z]=O,x[z+1]=k,x[z+2]=D*7.13%1,x[z+3]=D,m[z]=B,m[z+1]=W,m[z+2]=J,m[z+3]=T};for(let S=0;S<U.FOLK&&b<U.FOLK+78;S++){let y=h[S];if(y===0||y===5||y===7)continue;let T=Math.hypot(o[S],l[S]),L=this.angle[S];if(T>.08)L=Math.atan2(o[S],l[S]);else if(p[S]<t.hook_count&&(y===2||y===6)){let tt=t.hooks[p[S]];L=Math.atan2(tt.house%26+.5-r[S],Math.floor(tt.house/26)+.5-a[S])}y===8&&_&&(L=Math.atan2(_[0]-r[S],_[1]-a[S]));let C=(d[S]&4096)!==0,O=L-this.angle[S];O-=Math.round(O/6.2832)*6.2832,this.angle[S]+=O*v,this.pace[S]+=(Math.min(1,T*1.4)-this.pace[S])*v;let k=y===2&&p[S]<t.hook_count?t.signs[p[S]]:null;this.dancing[S]+=((k&&(k.gas===U.GOLD||k.gas===U.VIOLET)&&T<.3?1:C?.55:y===8?.3:0)-this.dancing[S])*v;let D=r[S]*Ie,B=e.at(a[S]),W=d[S],J=(W&255)/256,z=(W&255)%10,et=(W>>3)%10<7&&y!==8?1-this.dancing[S]*.96:0;C&&S%9===0&&M++<10&&n.add(D,2.4,B,7,4.2,2.5,.9,1.5);let X=e.lift?e.lift(r[S],a[S]):.02;if(A(D,B,X,this.angle[S],c[S],z,u[S],J,this.pace[S],et,this.dancing[S]),W&256){let tt=this.angle[S];A(D+Math.cos(tt)*.55,B-Math.sin(tt)*.55,X,tt,c[S]+.5,(z+3)%10,u[S],(J+.37)%1,this.pace[S],0,this.dancing[S])}}this.count=b,this.geometry.instanceCount=this.shadows.instanceCount=b;for(let S of[this.spot,this.kind,this.mood])S.clearUpdateRanges(),S.addUpdateRange(0,b*4),S.needsUpdate=!0}};async function gf(s){let t=await(await fetch(s)).arrayBuffer(),e=new DataView(t).getUint32(0,!0),{parts:i}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),n={};for(let r of i){let a=4+e+r.at,o=new Ee,l=16,c=new Float32Array(r.vertices*3),h=new Int8Array(r.vertices*3),u=new Uint8Array(r.vertices*2),d=new Uint8Array(r.vertices*3),p=new DataView(t,a,r.vertices*l);for(let f=0;f<r.vertices;f++){for(let x=0;x<3;x++)c[f*3+x]=p.getUint16(f*l+x*2,!0)*r.scale+r.low[x],h[f*3+x]=p.getInt8(f*l+8+x),d[f*3+x]=p.getUint8(f*l+12+x);u[f*2]=p.getUint8(f*l+6),u[f*2+1]=p.getUint8(f*l+7)}o.setAttribute("position",new It(c,3)),o.setAttribute("normal",new It(h,3,!0)),o.setAttribute("aRgb",new It(d,3,!0)),o.setAttribute("aStuff",new It(u,2)),o.setIndex(new It(new Uint16Array(t.slice(a+r.vertices*l,a+r.vertices*l+r.indices*2)),1)),n[r.name]=o}return n}function vf(s){return new Xt({glslVersion:ie,uniforms:{...s,uKey:{value:new P},uKeyColor:{value:new Ht(0,0,0)},uRim:{value:new Ht(1,.15,.42)},uBounce:{value:new Ht(0,0,0)},uFlame:{value:new re(0,0,0,0)},uCrease:{value:1}},vertexShader:`in vec3 aRgb; in vec2 aStuff; out vec3 vP, vN, vL, vM, vC; flat out float vStuff; out float vRough;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; vL = position; vM = normal; vC = aRgb * aRgb; vStuff = aStuff.x; vRough = aStuff.y / 255.; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"precision highp float; precision highp sampler2DArray;"+Pe+De+mi+jr+Xn+`
      in vec3 vP, vN, vL, vM, vC; flat in float vStuff; in float vRough; out vec4 o;
      uniform vec3 uKey, uKeyColor, uRim, uBounce; uniform vec4 uFlame; uniform float uClip, uCrease;
      vec3 tri(sampler2DArray t, float layer, float s) { vec3 w = pow(abs(vM), vec3(4.)); w /= w.x + w.y + w.z; return texture(t, vec3(vL.zy * s, layer)).rgb * w.x + texture(t, vec3(vL.xz * s, layer)).rgb * w.y + texture(t, vec3(vL.xy * s, layer)).rgb * w.z; }
      // One lamp close enough to have a position: soft at the edge of the shadow, and warm
      // where it passes through skin.
      vec3 lamp(vec3 p, vec3 n, vec3 v, vec3 at, vec3 rgb, vec3 albedo, float rough, float metal, float soft) {
        vec3 l = at - p; float d2 = dot(l, l); l /= sqrt(d2); float nl = dot(n, l);
        vec3 wrap = mix(vec3(max(nl, 0.)), pow(clamp((nl + vec3(.45, .22, .16)) / (1. + vec3(.45, .22, .16)), 0., 1.), vec3(1.4)), soft);
        vec3 h = normalize(l + v), f0 = mix(vec3(.04), albedo, metal); float a = max(rough * rough, .015);
        vec3 fr = f0 + (1. - f0) * pow(1. - max(dot(v, h), 0.), 5.);
        return rgb / (.35 + d2) * (albedo * (1. - metal) * wrap + min(fr * ggx(max(dot(n, h), 0.), a) * .25, vec3(5.)) * max(nl, 0.));
      }
      float freckle(vec2 p) { vec2 i = floor(p), f = fract(p) - .5; float h = hash21(i); return step(.55, h) * smoothstep(.30, .12, length(f - (vec2(hash21(i + 7.), hash21(i + 13.)) - .5) * .5)); }
      void main() {
        if (uClip > .5 && vP.y < 0.) discard;
        vec3 v = normalize(cameraPosition - vP), n = normalize(vN), c = vC; float rough = vRough, metal = 0., soft = 0., glow = 0.; int m = int(vStuff + .5);
        if (m == 0 || m == 10) { soft = 1.; c *= .95 + .1 * vnoise3(vL * 900.); if (m == 0 && vL.z > .045) c *= 1. - .34 * freckle(vL.xy * 210.) * smoothstep(.034, .012, abs(vL.y + .016)) * smoothstep(.075, .03, abs(vL.x)); n = normalize(n + (vec3(vnoise3(vL * 700.), vnoise3(vL * 700. + 9.), vnoise3(vL * 700. + 19.)) - .5) * .10); }
        else if (m == 1) { // hair: long streaks and a sheen that slides across them
          float s = vnoise3(vL * vec3(260., 40., 260.)) * .6 + vnoise3(vL * vec3(520., 70., 520.)) * .4; c *= .55 + s * .95; rough = .30 + s * .25; soft = .4;
        } else if (m == 2 || m == 7) { // knit, or twill
          float k = m == 2 ? 1500. : 1250.; vec2 q = abs(vM.x) > .7 ? vL.zy : vL.xy; float w = m == 2 ? sin(q.x * k) * sin(q.y * k * 1.2) : sin((q.x + q.y) * k); n = normalize(n + vec3(w * .05, sin(q.y * k) * .04, 0.)); c *= .90 + .05 * w + .16 * vnoise3(vL * 38.);
        } else if (m == 3 || m == 6) { vec3 t = tri(uAlbedo, 7., m == 3 ? 3.2 : 5.); vec3 b = tri(uNormal, 7., m == 3 ? 3.2 : 5.); float g = dot(t, vec3(.33)); c *= m == 3 ? .55 + g * 3.0 : .75 + g * 1.4; n = normalize(n + (vec3(b.xy, b.y) * 2. - 1.) * .55); rough = clamp(b.z * .85, .28, 1.); }
        else if (m == 4) { metal = 1.; rough = .26 + .25 * vnoise3(vL * 160.); c *= .75 + .4 * vnoise3(vL * 90.); }
        else if (m == 5) { // an amber lens, with half-lowered eyes just visible behind it
          vec2 e = vL.xy; float r = length(e) / .0262, arc = .0070 * (1. - pow(abs(e.x) / .0175, 2.));
          float lid = smoothstep(.002, -.001, e.y - arc * .55) * smoothstep(-.0075, -.0045, e.y + .0065 * pow(abs(e.x) / .0175, 2.)) * step(abs(e.x), .0175);
          float lash = smoothstep(.0021, .0006, abs(e.y - arc * .6)) * step(abs(e.x), .0185), iris = smoothstep(.0062, .0048, length(e - vec2(0., .0004))) * lid;
          vec3 g = mix(vec3(1., .36, .035), vec3(.78, .17, .02), smoothstep(.2, 1., r));
          g *= 1. + .35 * lid; g = mix(g, vec3(.20, .035, .01), max(iris * .75, lash * .8)); c = g; rough = .07; glow = .20 + .22 * smoothstep(1., 0., r + e.y * 22.); }
        else if (m == 9) { glow = 1.1; rough = .12; }
        vec3 rgb, dir; readField(vP + n * .5, rgb, dir);
        vec3 r = shadeSurface(vP, n, n, v, c, rough, metal, .9) * vec3(1.);
        r += lamp(vP, n, v, uKey, uKeyColor, c, rough, metal, soft);
        r += lamp(vP, n, v, uFlame.xyz, vec3(1., .55, .25) * uFlame.w, c, rough, metal, soft);
        r += uBounce * c * (.35 + .65 * max(dot(n, vec3(0., -.5, .86)), 0.));
        float f = pow(1. - max(dot(n, v), 0.), 3.2) * smoothstep(-.35, .7, dot(n, normalize(vec3(-.5, .45, -.75))) );
        r += uRim * f * (m == 1 ? 1.5 : .85);
        r += c * glow + (m == 5 ? (rgb * .5 + uRim * .10 + uSkyUp * 3.) * pow(1. - max(dot(n, v), 0.), 2.) : vec3(0.));
        o = vec4(fogged(r, vP), 1.);
      }`})}function lx(s){return[-1,1].map(t=>{let e=new Nr(.0365,28,10,0,Math.PI*2,0,.8);e.rotateX(Math.PI/2),e.translate(0,0,-.0255),e.scale(1,1,.7);let i=e.attributes.position.count;e.setAttribute("aRgb",new It(new Float32Array(i*3).fill(1),3)),e.setAttribute("aStuff",new It(new Float32Array(i*2).map((r,a)=>a%2?23:5),2));let n=new kt(e,s);return n.position.set(t*.0385,.012,.1025),n.rotation.set(4*Math.PI/180,t*16*Math.PI/180,0,"YXZ"),n})}var Mi=new P,Sh=new P,cx=new P,hx=new $t,wh=new ui,Mb=new P(0,-1,0),xl=class{constructor(t,e){let i=n=>{let r=new kt(t[n],e);return r.userData.caster=!1,r};this.material=e,this.root=new le,this.hips=new le,this.hips.position.y=.985,this.waist=new le,this.neck=new le,this.neck.position.set(0,.625,-.014),this.bun=new le,this.bun.position.set(0,.135,-.085),this.root.add(this.hips),this.hips.add(i("legs"),this.waist),this.waist.add(i("torso"),this.neck),this.head=new le,this.head.position.y=.065,this.head.scale.setScalar(1.12),this.neck.add(this.head),this.head.add(i("head"),this.bun,...lx(e)),this.bun.add(i("bun")),this.arms=[-1,1].map(n=>{let r=new le,a=new le,o=new le;r.position.set(n*.158,.428,-.012),a.position.y=-.27,o.position.y=-.25;let l=i("hand");return n>0&&(l.scale.x=-1),r.add(i("upper"),a),a.add(i("fore"),o),o.add(l),this.waist.add(r),{side:n,shoulder:r,elbow:a,wrist:o,target:new P(n*.3,.9,.3),grip:new ui,at:new P(n*.3,.9,.3)}}),this.look=new P(0,1.2,2),this.gaze=this.look.clone(),this.sway=new P,this.swing=new P,this.last=new P,this.lean=0,this.leanTo=0,this.nod=0,this.t=0}update(t){this.t+=t;let e=this.t,i=o=>1-Math.exp(-t*o);this.lean+=(this.leanTo-this.lean)*i(5),this.gaze.lerp(this.look,i(7));let n=Math.sin(e*1.5)*.006;this.waist.rotation.set(this.lean+n,0,Math.sin(e*.7)*.008),this.root.updateMatrixWorld(!0),this.waist.worldToLocal(Mi.copy(this.gaze)),Mi.sub(this.neck.position);let r=Math.atan2(Mi.x,Mi.z),a=Math.atan2(-Mi.y+.06,Math.hypot(Mi.x,Mi.z));this.waist.rotation.y=ze.clamp(r,-1,1)*.22,this.neck.rotation.set(ze.clamp(a,-.5,.75)*.26,ze.clamp(r,-1.1,1.1)*.3,0,"YXZ"),this.head.rotation.set(ze.clamp(a,-.5,.75)*.34+this.nod,ze.clamp(r,-1.1,1.1)*.42,Math.sin(e*.9)*.015+r*-.06,"YXZ"),this.root.updateMatrixWorld(!0),this.bun.getWorldPosition(Mi),this.last.lengthSq()===0&&this.last.copy(Mi),Sh.copy(Mi).sub(this.last).divideScalar(Math.max(t,.004)),this.last.copy(Mi),this.swing.addScaledVector(this.sway,-70*t).addScaledVector(Sh,-t*6).multiplyScalar(Math.exp(-t*6)),this.sway.addScaledVector(this.swing,t).clampLength(0,.35),this.bun.rotation.set(-this.sway.z+Math.sin(e*1.5)*.01,0,this.sway.x);for(let o of this.arms)this.reach(o,i(16));this.root.updateMatrixWorld(!0)}reach(t,e){t.at.lerp(t.target,e);let i=this.root.scale.x,n=.27,r=.25;this.waist.worldToLocal(Mi.copy(t.at)).sub(t.shoulder.position);let a=.088,o=Math.min(Mi.length(),n+r+a-.004),l=r+a*.9,c=ze.clamp(o,Math.abs(n-l)+.01,n+l-.002),h=Mi.normalize(),u=(n*n+c*c-l*l)/(2*n*c),d=Math.acos(ze.clamp(u,-1,1)),p=Sh.set(t.side*.8,this.over?.42:-.75,this.over?.1:-.35).normalize(),f=cx.crossVectors(h,p).normalize(),x=h.clone().applyAxisAngle(f,d),m=x.clone().multiplyScalar(n),v=h.clone().multiplyScalar(c).sub(m).normalize();this.aim(t.shoulder,x,f),wh.copy(t.shoulder.quaternion).invert(),this.aim(t.elbow,v.applyQuaternion(wh),f.clone().applyQuaternion(wh)),t.wrist.quaternion.slerp(t.grip,e)}aim(t,e,i){let n=e.clone().negate(),r=i.clone().addScaledVector(n,-i.dot(n)).normalize(),a=new P().crossVectors(r,n);t.quaternion.setFromRotationMatrix(hx.makeBasis(r,n,a))}};var Ji=.42,_l=48*Math.PI/180,vs=new P(0,Math.sin(_l),-Math.cos(_l)),Jn=new P(0,Math.cos(_l),Math.sin(_l)),yl=new P(0,1.14,0),xf=[0,1,2,0,2,3],Ml=class s{constructor(t,e){this.shared=t,this.group=new le,this.lamp={uKey:{value:new P},uKeyColor:{value:new Ht(2.1,1.38,.8)},uFlame:{value:new re}},this.material=Kn(t,{defines:{LAMP:1,DRY:1},uniforms:this.lamp}),this.skin=vf(t),Object.assign(this.skin.uniforms,this.lamp),this.dot=new xl(e,this.skin),this.dot.root.scale.setScalar(1.2),this.group.add(this.dot.root),this.furniture(),this.torch(),this.soft(),this.chalk(),this.heatNow=0,this.busy=0,this.step=0,this.tip=new P}static async load(t,e){return new s(t,await gf(e))}place(t,e,i){this.group.position.set(t,e,i),this.group.updateMatrixWorld(!0),this.lamp.uKey.value.set(t+.62,e+2.52,i+.12)}local(t,e,i=new P,n=.045){return i.copy(yl).addScaledVector(vs,e*Ji).addScaledVector(Jn,n).setX(t*Ji)}world(t,e,i,n){return this.local(t,e,i,n).add(this.group.position)}pick(t){let e=t.origin.clone().sub(this.group.position).sub(yl),i=(.045-e.dot(Jn))/t.direction.dot(Jn);return e.addScaledVector(t.direction,i),[e.x/Ji,e.dot(vs)/Ji]}furniture(){let t=new ue,e={layer:q.wood,tint:[.66,.6,.56],scale:1.7},i={layer:q.wood,tint:[.36,.33,.34],scale:1.6},n={layer:q.plaster,tint:[.8,.5,.2],metal:.9,rough:.45,scale:.6};for(let f=0;f<30;f++)t.box(-4.5+f*.3,-.02,-2,-4.5+f*.3+.285,.05,2.2,{...i,shift:f*.37,tint:[.36+f%3*.04,.33+f%3*.03,.34]},"ft");let r=(f,x,m)=>[f,yl.y+vs.y*x+Jn.y*m,yl.z+vs.z*x+Jn.z*m],a=f=>[f[0],vs.y*f[1]+Jn.y*f[2],vs.z*f[1]+Jn.z*f[2]],o=(f,x,m,v,b,M,_,A=1)=>{let S=(y,T,L,C,O)=>t.quad(r(...y),r(...T),r(...L),r(...C),a(O),_,[[y[0],y[1]],[T[0],T[1]],[L[0],L[1]],[C[0],C[1]]].map(k=>[k[0]*A,k[1]*A]));S([f,x,M],[v,x,M],[v,b,M],[f,b,M],[0,0,1]),S([f,b,M],[v,b,M],[v,b,m],[f,b,m],[0,1,0]),S([v,x,M],[v,x,m],[v,b,m],[v,b,M],[1,0,0]),S([f,x,m],[f,x,M],[f,b,M],[f,b,m],[-1,0,0]),S([f,x,m],[v,x,m],[v,x,M],[f,x,M],[0,-1,0])},l=.8,c=.54;o(-l,-c,-.03,l,c,0,{layer:q.plaster,tint:[.105,.115,.145],rough:.85,scale:.8}),o(-l-.07,c,-.05,l+.07,c+.075,.035,e),o(-l-.07,-c-.1,-.05,l+.07,-c,.035,e),o(-l-.07,-c,-.05,-l,c,.035,e),o(l,-c,-.05,l+.07,c,.035,e),o(-l-.07,-c-.16,0,l+.07,-c-.1,.14,e);for(let f of[-l-.03,l+.03])for(let x of[-c-.06,c+.03])o(f-.022,x-.022,.035,f+.022,x+.022,.046,n);for(let f of[-1,1])t.tube([f*.74,.05,.52],[f*.7,.92,.12],.035,.035,i,8),t.tube([f*.74,.05,-.42],[f*.7,1.22,-.3],.035,.035,i,8),t.tube([f*.74,.35,.42],[f*.74,.35,-.38],.022,.022,i,6);let h=(f,x=.09)=>r(f,-c-.095,x);{let[f,x,m]=h(.58);t.tube([f-.12,x+.02,m],[f+.1,x+.02,m+.01],.012,.012,n,6,!0),t.tube([f-.06,x+.02,m+.035],[f+.14,x+.02,m+.03],.009,.009,At,6,!0)}t.box(-1.95,.78,-.35,-1.15,.84,.35,e,"fblrt");for(let f of[-1.9,-1.2])for(let x of[-.3,.3])t.box(f-.03,.05,x-.03,f+.03,.78,x+.03,i);t.box(-1.86,.84,-.16,-1.24,1.24,.14,{layer:q.wood,tint:[.62,.44,.34],scale:1.8,rough:.55}),t.box(-1.88,1.24,-.18,-1.22,1.27,.16,{layer:q.wood,tint:[.46,.32,.26],scale:1.8,rough:.55},"fblrt"),t.quad([-1.8,.9,.145],[-1.52,.9,.145],[-1.52,1.18,.145],[-1.8,1.18,.145],[0,0,1],{layer:q.leather,tint:[.9,.66,.42],scale:3});for(let f=0;f<7;f++)t.box(-1.8,.915+f*.037,.145,-1.52,.925+f*.037,.155,i,"ft");t.quad([-1.47,1.04,.145],[-1.29,1.04,.145],[-1.29,1.17,.145],[-1.47,1.17,.145],[0,0,1],{layer:q.plaster,tint:[1,.62,.22],glow:1.5}),t.box(-1.36,1.04,.145,-1.352,1.17,.152,{layer:q.plaster,tint:[.8,.1,.05],glow:.8},"f");for(let f of[-1.43,-1.33])t.tube([f,.96,.14],[f,.96,.19],.028,.024,n,12,!0);t.tube([-1.28,1.27,-.1],[-1.05,1.95,-.3],.006,.004,n,4),t.tube([-1.72,.84,.24],[-1.72,.95,.24],.04,.045,{layer:q.plaster,tint:[.8,.3,.25]},12),t.tube([-1.72,.945,.24],[-1.72,.946,.24],.04,.04,{layer:q.tar,tint:[.3,.15,.1]},12,!0);for(let f of[1.55,2.95])t.box(f-.035,.05,-1.05,f+.035,2.25,-.98,i);for(let f of[1.55,2.95])t.box(f-.035,.05,-.62,f+.035,2.25,-.55,i);for(let f of[.62,1.18,1.74])t.box(1.5,f,-1.08,3,f+.05,-.52,e,"fblrtd");this.bottles=[];for(let f=0;f<7;f++){let x=1.68+f%4*.34,m=f<4?.05:.67,v=-.7,b=Ye(f).map(_=>.1+_*.75),M={layer:q.plaster,tint:b,metal:.35,rough:.7,scale:.8};t.tube([x,m,v],[x,m+.42,v],.085,.085,M,14),t.tube([x,m+.42,v],[x,m+.5,v],.085,.03,M,14),t.tube([x,m+.5,v],[x,m+.56,v],.022,.022,n,8,!0),t.tube([x-.035,m+.535,v],[x+.035,m+.535,v],.009,.009,n,5),t.tube([x,m+.3,v],[x,m+.34,v],.0865,.0865,{layer:q.plaster,tint:[.9,.86,.78]},14)}t.tube([1.35,.05,-.35],[1.35,2.75,-.35],.032,.026,At,8),t.tube([1.35,2.75,-.35],[.95,2.98,-.1],.024,.022,At,7),t.tube([.95,2.98,-.1],[.62,2.86,.12],.022,.018,At,7),t.tube([.62,2.56,.12],[.62,2.74,.12],.25,.07,{layer:q.tin,tint:[.16,.28,.24],metal:.5,rough:.7,scale:.8},20),t.tube([.62,2.74,.12],[.62,2.86,.12],.07,.03,{layer:q.tin,tint:[.16,.28,.24],metal:.5,scale:.8},14),t.tube([.62,2.56,.12],[.62,2.555,.12],.21,.21,{layer:q.plaster,tint:[1,.74,.38],glow:4.5},18,!0);for(let f=0;f<=10;f++)t.tube([-4.5+f*.9,0,-2],[-4.5+f*.9,.98,-2],.025,.025,At,6);for(let f of[.5,.98])t.tube([-4.5,f,-2],[4.5,f,-2],.025,.025,At,6);for(let f of[-3.1,2.5]){t.box(f-.7,.05,-1.9,f+.7,.38,-1.55,e);for(let x=0;x<26;x++){let m=f-.62+x*.05,v=.42+x*37%11*.034;t.tube([m,.36,-1.72+(x%3-1)*.09],[m+(x*13%7-3)*.03,v,-1.72+(x%3-1)*.13],.055,.008,{layer:q.leather,tint:[.24+x%4*.05,.62,.26],rough:1.1},5)}}for(let f of[-4.3,4.3])t.tube([f,0,-1.9],[f,2.9,-1.9],.035,.03,At,6);this.bulbs=[];for(let f=1;f<16;f++){let x=-4.3+f*.5375,m=2.85-Math.sin(f/16*Math.PI)*.42;t.tube([x,m-.05,-1.9],[x,m-.12,-1.9],.012,.034,{layer:q.plaster,tint:[1,.62,.26],glow:2.6},8,!0),this.bulbs.push([x,m])}for(let f=0;f<16;f++){let x=m=>[-4.3+m*.5375,2.85-Math.sin(m/16*Math.PI)*.42,-1.9];t.tube(x(f),x(f+1),.007,.007,At,3)}t.tube([-3.9,2.12,-1.35],[-1.1,2.12,-1.35],.022,.022,n,7);for(let f of[-3.9,-1.1])t.tube([f,.05,-1.35],[f,2.12,-1.35],.028,.024,At,7);let u=new kt(t.geometry(),this.material);u.userData.caster=!0,this.group.add(u);let d=new ue,p={layer:q.plaster,tint:[.6,.8,.85]};for(let f=0;f<9;f++)d.tube([1.66+f*.045,1.24,-.66-f%3*.05],[1.62+f*.05,1.68+f%4*.02,-.74-f%3*.05],.014,.014,p,7,!0);for(let f=0;f<6;f++){let x=.15-f%3*.012,m=1.81+f%3*.04,v=1.85+Math.floor(f/3)*.42;for(let b=0;b<20;b++){let M=b/20*6.2832,_=(b+1)/20*6.2832;d.tube([v+Math.cos(M)*x,m,-.78+Math.sin(M)*x],[v+Math.cos(_)*x,m,-.78+Math.sin(_)*x],.015,.015,p,6)}}for(let f=0;f<5;f++)d.tube([2.45+f*.1,1.24,-.8],[2.45+f*.1,1.42+f%2*.08,-.8],.035,.03,p,10);this.glass=new kt(d.geometry(),this.clear()),this.group.add(this.glass)}clear(){return new Xt({glslVersion:ie,uniforms:{...this.shared,...this.lamp},transparent:!0,depthWrite:!1,vertexShader:"out vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float;"+Pe+De+"in vec3 vP, vN; out vec4 o; uniform vec3 uKey; void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v * .3, rgb, dir); float f = pow(1. - abs(dot(n, v)), 2.); vec3 h = normalize(normalize(uKey - vP) + v); o = vec4((vec3(.5, .75, .85) * .35 + rgb * .5) * f + pow(max(dot(n, h), 0.), 90.) * vec3(1., .8, .5) * 1.6, 1.); o.a = .12 + f * .5; }"})}torch(){let t=new ue,e={layer:q.plaster,tint:[.85,.52,.2],metal:.95,rough:.4,scale:1};t.tube([0,.14,0],[0,-.1,0],.02,.018,{layer:q.leather,tint:[.5,.3,.25],scale:3},10,!0),t.tube([0,-.1,0],[0,-.3,0],.012,.01,e,10),t.tube([0,-.3,0],[0,-.4,0],.016,.013,e,12),t.tube([0,-.085,0],[0,-.115,0],.025,.025,e,12),this.wand=new kt(t.geometry(),this.material),this.group.add(this.wand);let i=new Ee;i.setAttribute("position",new It(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),i.setIndex(xf),this.flame=new kt(i,new Xt({glslVersion:ie,transparent:!0,depthWrite:!1,blending:un,side:Te,uniforms:{...this.shared,uFrom:{value:new P},uTo:{value:new P},uForce:{value:0}},vertexShader:"uniform vec3 uFrom, uTo; out vec2 vU; void main() { vec3 d = uTo - uFrom, s = normalize(cross(d, cameraPosition - uFrom)); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uFrom + d * position.y * 1.55 + s * position.x * .085, 1.); }",fragmentShader:"precision highp float;"+Pe+"in vec2 vU; out vec4 o; uniform float uTime, uForce; void main() { float y = vU.y, n = vnoise(vec2(vU.x * 3., y * 4. - uTime * 11.)) - .5, x = abs(vU.x + n * .5 * y); float w = .34 * (1. - y) + .10 + .18 * smoothstep(.45, .8, y) * (1. - y); float body = smoothstep(w, w * .25, x) * smoothstep(1., .55, y); float core = smoothstep(.15 * (1. - y / .55), 0., x) * step(y, .55); o = vec4((vec3(.10, .30, 1.) * body * 1.5 + vec3(.5, .8, 1.) * core * 1.6 + vec3(1., .42, .10) * body * smoothstep(.45, .9, y) * 2.) * uForce, 1.); }"})),this.flame.frustumCulled=!1,this.group.add(this.flame)}soft(){this.raw=new xi(new Float32Array(512*4),512,1,Ce,Xe);let t=new Ee;t.setAttribute("position",new It(new Float32Array(360*10*3),3));let e=360,i=10,n=t.attributes.position.array,r=[];for(let a=0;a<e;a++)for(let o=0;o<i;o++)n.set([a/(e-1),o/i*6.28318,0],(a*i+o)*3);for(let a=0;a<e-1;a++)for(let o=0;o<i;o++){let l=a*i+o,c=a*i+(o+1)%i;r.push(l,c,l+i,c,c+i,l+i)}t.setIndex(r),this.tube=new kt(t,new Xt({glslVersion:ie,uniforms:{...this.shared,...this.lamp,uRaw:{value:this.raw},uDots:{value:0},uGas:{value:new P(1,.1,.2)},uFill:{value:0},uLit:{value:0},uFade:{value:1}},vertexShader:`uniform highp sampler2D uRaw; uniform float uDots; out vec3 vP, vN; out float vHeat, vA;
        vec4 at(float i) { i = clamp(i, 0., uDots - 1.); float lo = floor(i); return mix(texelFetch(uRaw, ivec2(int(lo), 0), 0), texelFetch(uRaw, ivec2(int(min(lo + 1., uDots - 1.)), 0), 0), i - lo); }
        void main() { float i = position.x * (uDots - 1.); vec4 a = at(i - 1.6), b = at(i + 1.6), m = at(i - .8), n = at(i + .8), c = at(i);
          vec2 q = c.xy * .36 + (m.xy + n.xy) * .22 + (a.xy + b.xy) * .10; vec2 t = normalize(b.xy - a.xy + 1e-6); vec2 s = vec2(-t.y, t.x);
          float r = .055 * (1. + .10 * c.z) * step(.0005, position.x) * step(position.x, .9995);
          vec3 l = vec3(s * cos(position.y), sin(position.y)); vec3 e = vec3(q, 0.) + l * r;
          vHeat = c.z; vA = position.x; vec4 w = modelMatrix * vec4(e, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * l); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"precision highp float;"+Pe+De+mi+ir+`in vec3 vP, vN; in float vHeat, vA; out vec4 o; uniform vec3 uKey, uKeyColor, uGas; uniform float uFill, uLit;
        void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v * .4, rgb, dir);
          float f = max(dot(n, v), 0.), rim = pow(1. - f, 2.2); vec3 h = normalize(normalize(uKey - vP) + v);
          vec3 glass = vec3(.035, .052, .062) + rgb * .05 + (vec3(.30, .46, .54) + rgb * .3) * rim * .7 + pow(max(dot(n, h), 0.), 110.) * vec3(1.6, 1.3, .9) + vec3(.10, .15, .17) * smoothstep(.80, .97, f);
          float t = clamp(vHeat, 0., 1.); vec3 hot = mix(vec3(.9, .08, .005), vec3(1.7, .62, .10), smoothstep(.35, 1., t)) * smoothstep(.02, .75, t) * (.5 + .7 * f);
          vec3 c = glass + hot;
          float in_ = smoothstep(uFill + .015, uFill - .015, vA) * step(.001, uFill);
          c = mix(c, tube(n, v, uGas, uLit, rgb) + glass * (1. - uLit) * .7 + uGas * .10 * (1. - uLit), in_);
          o = vec4(fogged(c, vP), 1.); }`})),this.tube.frustumCulled=!1,this.sheet=new le,this.sheet.matrixAutoUpdate=!1,this.sheet.matrix.makeBasis(new P(Ji,0,0),vs.clone().multiplyScalar(Ji),Jn.clone().multiplyScalar(Ji)).setPosition(this.local(0,0)),this.sheet.add(this.tube),this.group.add(this.sheet)}chalk(){this.line=new xi(new Float32Array(256),64,1,Ce,Xe);let t=256,e=new Float32Array(t*6),i=[];for(let a=0;a<t;a++)if(e.set([a/(t-1),-1,0,a/(t-1),1,0],a*6),a<t-1){let o=a*2;i.push(o,o+1,o+2,o+1,o+3,o+2)}let n=new Ee;n.setAttribute("position",new It(e,3)),n.setIndex(i),this.ghost=new kt(n,new Xt({glslVersion:ie,transparent:!0,depthWrite:!1,side:Te,uniforms:{...this.shared,uLine:{value:this.line},uSize:{value:1.9},uShow:{value:0},uDone:{value:0}},vertexShader:`uniform highp sampler2D uLine; uniform float uSize; out vec2 vU; vec2 at(float i) { i = clamp(i, 0., 63.); float lo = floor(i); return mix(texelFetch(uLine, ivec2(int(lo), 0), 0).xy, texelFetch(uLine, ivec2(int(min(lo + 1., 63.)), 0), 0).xy, i - lo); }
        void main() { float i = position.x * 63.; vec2 a = at(i - .7), b = at(i + .7), t = normalize(b - a + 1e-6); vec2 p = at(i) * uSize + vec2(-t.y, t.x) * position.y * .036; vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, -.085, 1.); }`,fragmentShader:"precision highp float;"+Pe+"in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float grain = vnoise(vec2(vU.x * 460., vU.y * 5.)) * .6 + vnoise(gl_FragCoord.xy * .7) * .4; float dash = smoothstep(.06, .16, abs(fract(vU.x * 26. - uTime * .35) - .5)); float ahead = smoothstep(.16, 0., abs(vU.x - uDone - .07)); float start = smoothstep(.03, .0, vU.x) * step(uDone, .001); float a = smoothstep(1., .55, abs(vU.y)) * smoothstep(.18, .55, grain) * dash; vec3 c = mix(vec3(.80, .78, .72), vec3(1., .85, .5), ahead); o = vec4(c * (.75 + ahead * .8), a * uShow * mix(.62, 1., ahead) * mix(1., .25, step(vU.x, uDone))); }"})),this.ghost.frustumCulled=!1,this.sheet.add(this.ghost);let r=new Ee;r.setAttribute("position",new It(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex(xf),this.dotMark=new kt(r,new Xt({glslVersion:ie,transparent:!0,depthWrite:!1,uniforms:{uTime:this.shared.uTime,uShow:this.ghost.material.uniforms.uShow,uDone:this.ghost.material.uniforms.uDone},vertexShader:"out vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * .20, 0., 1.); }",fragmentShader:"in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float r = length(vU), p = fract(uTime * .55); float a = smoothstep(.05, .0, abs(r - .32)) + smoothstep(.10, 0., abs(r - .32 - p * .6)) * (1. - p) * .7 + smoothstep(.16, .08, r); o = vec4(1., .82, .45, a * uShow * step(uDone, .0005)); }"})),this.sheet.add(this.dotMark)}setGhost(t){let e=this.line.image.data;if(this.outline=t,!!t){for(let i=0;i<64;i++)e[i*4]=t[i*2],e[i*4+1]=t[i*2+1];this.line.needsUpdate=!0,this.dotMark.position.set(t[0]*1.9,t[1]*1.9,-.05)}}readTube(t){let e=this.raw.image.data,i=t.dots;for(let n=0;n<i;n++)e[n*4]=t.raw_x[n],e[n*4+1]=t.raw_y[n],e[n*4+2]=t.raw_heat[n],e[n*4+3]=t.raw_strain[n];this.raw.needsUpdate=!0,this.tube.material.uniforms.uDots.value=i,this.tube.visible=i>1}update(t,e,i,n){let r=t.bending===1,a=this.group.position,o=this.v??=new P,l=this.w??=new P,c=this.dot,h=this.ghost.material.uniforms;h.uShow.value+=((i.ghost?1:0)-h.uShow.value)*Math.min(1,e*6),h.uDone.value=i.done??0,c.over=!0;let u=r?t.tip_x:i.aim?i.aim[0]:.3,d=r?t.tip_y:i.aim?i.aim[1]:-.2;this.local(u,d,o,.05),this.tip.lerp(o,r?1:1-Math.exp(-e*9)),this.heatNow+=((r?.75+.35*t.heat:i.near>.5&&!i.done1?.32:.12)-this.heatNow)*Math.min(1,e*8),this.step+=(ze.clamp(this.tip.x*.8+.1,-.55,.75)-this.step)*(1-Math.exp(-e*4)),c.root.position.set(this.step,0,-.8),c.leanTo=r?.34+(.2-d)*.1:i.pose==="switch"?.1:i.near>.5?.24:.04,i.look?c.look.copy(i.look):c.look.copy(this.tip).add(a);let p=c.arms[0],f=c.arms[1];l.set(this.step-.1,1.8,-.34).sub(this.tip).normalize();let x=o.copy(this.tip).addScaledVector(l,.47);i.pose==="wave"&&x.set(this.step-.45,1.95+Math.sin(c.t*7)*.04,-.45),p.target.copy(x).add(a),p.grip.setFromUnitVectors(ux,fx.copy(l).applyQuaternion(this.q??=new ui)),r&&t.dots>4&&t.raw_x[0]*Ji>this.tip.x+.26?this.local(ze.clamp(t.raw_x[0],this.step/Ji-.3,this.step/Ji+1.4),Math.max(t.raw_y[0],.2),o,.06):this.local((this.step+.34)/Ji,1.36,o,.06),f.target.copy(o).add(a),c.update(e),p.wrist.updateWorldMatrix(!0,!1),o.set(0,-.082,.03).applyMatrix4(p.wrist.matrixWorld).sub(a),this.wand.position.copy(o),l.copy(this.tip).sub(o);let m=l.length();l.normalize(),this.wand.quaternion.setFromUnitVectors(dx,l);let v=this.flame.material.uniforms;v.uFrom.value.copy(o).addScaledVector(l,.4).add(a),v.uTo.value.copy(m>.42?this.tip:o.addScaledVector(l,.52)).add(a),v.uForce.value=this.heatNow;let b=1+Math.sin(c.t*23)*.05+Math.sin(c.t*37)*.04;this.lamp.uFlame.value.set(a.x+this.tip.x,a.y+this.tip.y+.05,a.z+this.tip.z+.16,this.heatNow*.16*b),n.add(a.x+.62,a.y+2.4,a.z+.3,8,1.5,.92,.46,1.5),n.add(a.x+this.tip.x,a.y+this.tip.y+.2,a.z+.3,3.5,.5*this.heatNow,.24*this.heatNow,.15*this.heatNow,.8);for(let M of[-3,0,3])n.add(a.x+M,a.y+2.4,a.z-1.9,6,.8,.44,.2,1.5)}},ux=new P(1,0,0),dx=new P(0,-1,0),fx=new P;var Qr=Math.PI/180,yf=s=>s*s*s*(s*(s*6-15)+10),bl=class{constructor(t){this.camera=t,this.mix=1,this.goal=1,this.pan=new Mt,this.panTo=new Mt,this.zoom=1,this.zoomTo=1,this.shake=0,this.calm=!1,this.eye=new P,this.at=new P,this.a={eye:new P,at:new P},this.b={eye:new P,at:new P},this.pad={left:0,right:0,top:0,bottom:0},this.special=null,this.centre=0}fit(t,e){this.street=t,this.bench=e,this.panTo.set(0,0),this.pan.set(0,0),this.zoom=this.zoomTo=1}frame(){let t=this.street,e=this.camera.fov*Qr/2,i=t.wide*Ie,n=this.camera.aspect,r=t.near-t.far,a=i*.98/(2*Math.tan(e)*n),o=r*.8/(2*Math.tan(e)),l=Math.max(a,o),c=Math.min(a,o)*(n<1?1.06:1);return{far:n<1?Math.min(l,c*1.18):l*.93,whole:l,W:i,tall:r,half:e,aspect:n}}limits(){let t=this.frame(),e=t.far/this.zoomTo,i=e*Math.tan(t.half)*t.aspect,n=e*Math.tan(t.half)/.74;return[Math.max(0,t.W/2-i*.86),Math.max(0,t.tall/2-n*.72)+(this.zoomTo>1.05?6:0)]}move(t,e){let[i,n]=this.limits();this.panTo.set(ze.clamp(this.panTo.x+t,-i,i),ze.clamp(this.panTo.y+e,-n,n))}scale(t){let e=this.frame();this.zoomTo=ze.clamp(this.zoomTo*t,Math.min(1,e.far/(e.whole*1.02)),3.4),this.move(0,0)}focus(t,e,i){i&&(this.zoomTo=i);let n=this.street;this.panTo.set(t-n.wide*Ie/2,e-this.centre),this.move(0,0)}metresPerPixel(t){let e=this.frame();return 2*e.far/this.zoom*Math.tan(e.half)/t}update(t,e,i){let n=this.camera,r=this.street,a=this.bench.group.position,o=1-Math.exp(-t*7),l=this.calm?1.1:.62;this.mix+=ze.clamp(this.goal-this.mix,-t*l,t*l),this.pan.lerp(this.panTo,o),this.zoom+=(this.zoomTo-this.zoom)*o;let c=n.fov*Qr/2,h=n.aspect,u=1-(this.pad.left+this.pad.right)/e,d=1-(this.pad.top+this.pad.bottom)/i,p=Math.max(1.98/(2*Math.tan(c)*h*u),2.02/(2*Math.tan(c)*d)),f=25*Qr;this.a.at.set(a.x,a.y+1.46,a.z-.18),this.a.eye.set(a.x,this.a.at.y+Math.sin(f)*p,this.a.at.z+Math.cos(f)*p);let x=this.frame(),m=42*Qr,v=Math.atan((i/2-this.pad.bottom+(this.pad.bottom-this.pad.top)*.3)/(i/2)*Math.tan(c)),b=r.near-1-Math.cos(m)*x.far+(1.5+Math.sin(m)*x.far)/Math.tan(m+v);this.centre=this.placed===r.length?this.centre+(b-this.centre)*o:b,this.placed=r.length;let M=ze.lerp(42,35,ze.clamp((this.zoom-1)/2,0,1))*Qr,_=x.far/this.zoom;this.b.at.set(r.wide*Ie/2+this.pan.x,1.5,this.centre+this.pan.y),this.b.eye.set(this.b.at.x,this.b.at.y+Math.sin(M)*_,this.b.at.z+Math.cos(M)*_);let A=yf(1-this.mix);if(this.eye.lerpVectors(this.a.eye,this.b.eye,A),this.at.lerpVectors(this.a.at,this.b.at,yf(Math.min(1,(1-this.mix)*1.15))),this.eye.y+=Math.sin(A*Math.PI)*3,this.special&&this.special(this,t),n.position.copy(this.eye),this.shake>.001){this.shake*=Math.exp(-t*7);let y=performance.now()/1e3;n.position.x+=Math.sin(y*51)*this.shake,n.position.y+=Math.sin(y*43)*this.shake}n.up.set(0,1,0),n.lookAt(this.at);let S=this.mix>.5?1:0;this.ox=(this.ox??0)+((this.pad.right-this.pad.left)/2*(S?1:.8)-(this.ox??0))*o,this.oy=(this.oy??0)+((this.pad.bottom-this.pad.top)/2*(S?1:.6)-(this.oy??0))*o,n.setViewOffset(e,i,this.ox,this.oy,e,i)}};var Be=6.7,jn=U.W,ji={layer:q.plaster,tint:[1.15,.95,.7],scale:.4,glow:.34},ta={layer:q.tin,tint:[.16,.62,.5],metal:.2,rough:.6,scale:.25,glow:.3},Sl={layer:q.wood,tint:[.62,.52,.46],scale:.5},ki=(s,t=[1,.68,.32])=>({layer:q.plaster,tint:t,glow:s,scale:.3}),wl=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),El=class{constructor(t){this.shared=t,this.group=new le,this.solid=Kn(t),this.boatParts=this.boat(),this.tramParts=this.tram(),this.busParts=this.bus(),this.cars=[0,1].map(()=>this.part(this.tramParts)),this.ferry=this.part(this.boatParts),this.coach=this.part(this.busParts),this.lift=0,this.busAt=-1,this.sign=null}part(t){let e=new kt(t,this.solid);return e.visible=!1,e.userData.caster=!1,e}build(t,e){this.street=e;for(let n of this.group.children)n.userData.built&&n.geometry.dispose();this.group.clear(),this.group.add(...this.cars,this.ferry,this.coach);for(let n of[...this.cars,this.ferry,this.coach])n.visible=!1;this.leaves=[],this.busAt=-1,this.sign=null,this.rowers=null,this.stops=Array.from({length:t.stop_count},(n,r)=>this.spot(Number(t.stops[r]))),this.stops.length>1&&this.line();let i=[];for(let n=0;n<jn*U.H;n++)t.tiles[n]===U.BRIDGE&&this.bridge(n%jn,Math.floor(n/jn)),t.tiles[n]===U.WATER&&i.push(Math.floor(n/jn));this.canal=i.length?e.at(i[0]+.5):null,e.ferryAt=this.canal===null?null:[1,3.5,this.canal],t.pylon_count&&this.skyline(t)}fixed(t,e=!0){let i=new kt(t.geometry(),this.solid);return i.userData.built=!0,i.userData.caster=e,this.group.add(i),i}spot(t){return[(t%jn+.5)*Ie,this.street.at(Math.floor(t/jn)+.5),t]}line(){let t=new ue,e=this.stops.length,i={...At,tint:[.5,.62,.62],glow:.1};this.bulbs=[],this.stops.forEach(([n,r],a)=>{let[o,l]=this.stops[(a+1)%e],c=Math.hypot(o-n,l-r);if(!(e===2&&a===1)){t.frame(n,0,r,Math.atan2(-(l-r),o-n));for(let h of[-.95,.95])t.box(-.5,Be-.62,h-.09,c+.5,Be-.12,h+.09,i,"fblrtd"),t.box(-.5,Be-.12,h*.72-.05,c+.5,Be,h*.72+.05,{...At,tint:[.8,.8,.85],rough:.4},"fbt");for(let h=0;h<c;h+=.95)t.box(h,Be-.2,-1.15,h+.3,Be-.1,1.15,{...Sl,tint:[.34,.3,.32]},"fblrtd");for(let h=3.2,u=0;h<c-2;h+=7.2,u++){for(let d of[-1,1])t.tube([h,0,d*1.5],[h,Be-.6,d*.95],.15,.12,i,7),t.tube([h,0,d*1.5],[h,.5,d*1.5],.3,.22,i,7);t.tube([h,2.4,-1.3],[h,Be-1.1,1.05],.05,.05,i,4),t.tube([h,2.4,1.3],[h,Be-1.1,-1.05],.05,.05,i,4),t.box(h-.12,Be-.9,-1.2,h+.12,Be-.62,1.2,i,"fblrtd");for(let d of[-1,1])t.tube([h,Be-.15,d*1.12],[h,Be+.5,d*1.12],.03,.03,i,4),t.box(h-.09,Be+.42,d*1.12-.09,h+.09,Be+.62,d*1.12+.09,ki(3.2,[1,.62,.26]),"fblrt");if(u%2===0){let d=h/c;this.bulbs.push([n+(o-n)*d,Be+.2,r+(l-r)*d])}}}});for(let[n,r]of this.stops){t.frame();let a=Be-.15;t.box(n-2.9,a-.2,r-3.3,n+2.9,a,r-1.25,Sl,"fblrtd");for(let o of[-2.6,2.6])t.tube([n+o,0,r-3],[n+o,a,r-3],.12,.12,i,7),t.tube([n+o,a,r-3],[n+o,a+2.7,r-3],.07,.06,i,6);t.quad([n-3.1,a+2.5,r-1.1],[n+3.1,a+2.5,r-1.1],[n+3.1,a+2.95,r-3.5],[n-3.1,a+2.95,r-3.5],[0,.98,.18],ta),t.quad([n+3.1,a+2.46,r-1.1],[n-3.1,a+2.46,r-1.1],[n-3.1,a+2.9,r-3.5],[n+3.1,a+2.9,r-3.5],[0,-.98,-.18],ji),t.box(n-3.1,a+2.3,r-1.16,n+3.1,a+2.55,r-1.04,ji);for(let o of[-1.8,0,1.8])t.box(n+o-.3,a+2.2,r-2.2,n+o+.3,a+2.3,r-2,ki(2.4),"fblrd");for(let o=0;o<11;o++)t.box(n+2.9+o*.34,a-.2-(o+1)*(a/11.6),r-3.2,n+3.3+o*.34,a-(o+1)*(a/11.6),r-2.1,{...At,tint:[.36,.4,.42]},"fblrt")}this.fixed(t)}tram(){let t=new ue,e=3.3,i=1;t.box(-e,.25,-i,e,1.05,i,ta,"fblr"),t.box(-e-.02,1,-i-.03,e+.02,1.1,i+.03,ji),t.box(-e,.62,-i-.02,e,.68,i+.02,{...ji,tint:[1.1,.7,.3]}),t.box(-e,1.1,-i+.04,e,1.92,i-.04,ki(1.5),"fblr");for(let n=0;n<=8;n++)for(let r of[-1,1])t.box(-e+n*e/4-.06,1.1,r>0?i-.06:-i,-e+n*e/4+.06,1.94,r>0?i:-i+.06,ta);t.box(-e-.08,1.92,-i-.06,e+.08,2.08,i+.06,ji,"fblrtd"),t.box(-e+.5,2.08,-i*.62,e-.5,2.34,i*.62,{...ta,tint:[.24,.5,.44]});for(let n of[-1,1])t.box(n*e-(n<0?.3:0),.3,-i*.7,n*e+(n>0?.3:0),1,i*.7,ta,"fblrt"),t.box(n*(e+.3)-.03,.6,-.16,n*(e+.3)+.03,.86,.16,ki(5,[1,.86,.56]),"lr"),t.tube([n*2.1,.2,-i*.8],[n*2.1,.2,i*.8],.22,.22,At,9);return t.tube([0,2.3,0],[-.9,3,0],.03,.03,At,4),t.tube([-.9,3,0],[0,3.6,0],.03,.03,At,4),t.geometry()}bus(){let t=new ue,e=3.2,i=1.05,n={layer:q.tin,tint:[1,.2,.16],metal:.2,rough:.55,scale:.25,glow:.3};t.box(-e,.4,-i,e,1.3,i,n,"fblrt"),t.box(-e,1.3,-i+.03,e-.1,2.15,i-.03,ki(1.3),"fblr"),t.box(-e-.03,1.22,-i-.03,e+.03,1.33,i+.03,ji);for(let r=0;r<=6;r++)for(let a of[-1,1])t.box(-e+r*e/3-.07,1.3,a>0?i-.05:-i,-e+r*e/3+.07,2.18,a>0?i:-i+.05,n);t.box(-e-.04,2.15,-i-.04,e+.04,2.5,i+.04,n,"fblrtd");for(let[r,a]of[[-2,-i],[-2,i],[2,-i],[2,i]])t.tube([r,.42,a-.12],[r,.42,a+.12],.42,.42,{layer:q.tar,tint:[.3,.3,.34]},14,!0);for(let r of[-.7,.7])t.box(e-.01,.62,r-.15,e+.05,.86,r+.15,ki(6,[1,.86,.6]),"r"),t.box(-e-.05,.62,r-.12,-e+.01,.8,r+.12,ki(3,[1,.08,.04]),"l");return t.geometry()}boat(){let t=new ue,e={layer:q.tin,tint:[.14,.34,.62],metal:.1,rough:.6,scale:.3,glow:.3},i=10,n=[],r=[];for(let a=0;a<=i;a++){let o=a/i,l=-3.8+o*8,c=1.45*Math.pow(Math.sin(Math.min(1,.28+o*.72)*Math.PI/1.02*(o>.5,1)),.55)*(o>.86?(1-o)/.14*.86+.06:1);n.push([l,.75+o*o*.5,c]),r.push([l*.92,-.3,c*.7])}for(let a=0;a<i;a++)for(let o of[1,-1]){let l=[r[a][0],r[a][1],r[a][2]*o],c=[r[a+1][0],r[a+1][1],r[a+1][2]*o],h=[n[a+1][0],n[a+1][1],n[a+1][2]*o],u=[n[a][0],n[a][1],n[a][2]*o];o>0?t.quad(l,c,h,u,[0,.3,.95],e):t.quad(c,l,u,h,[0,.3,-.95],e);let d=p=>[p[0],p[1]+.16,p[2]];o>0?t.quad(u,h,d(h),d(u),[0,0,1],ji):t.quad(h,u,d(u),d(h),[0,0,-1],ji)}for(let a=0;a<i;a++)t.quad([n[a][0],n[a][1],n[a][2]],[n[a+1][0],n[a+1][1],n[a+1][2]],[n[a+1][0],n[a+1][1],-n[a+1][2]],[n[a][0],n[a][1],-n[a][2]],[0,1,0],Sl);t.quad([n[0][0],n[0][1],-n[0][2]],[r[0][0],r[0][1],-r[0][2]],[r[0][0],r[0][1],r[0][2]],[n[0][0],n[0][1],n[0][2]],[-1,0,0],e),t.box(-2.6,.8,-.95,1.2,1.2,.95,ji),t.box(-2.55,1.2,-.9,1.15,1.9,.9,ki(1.7),"fblr");for(let a=0;a<=6;a++)for(let o of[-1,1])t.box(-2.6+a*.63-.05,1.2,o*.92-.05,-2.6+a*.63+.05,1.92,o*.92+.05,ji);t.box(-2.75,1.9,-1.08,1.35,2.02,1.08,{...e,tint:[.5,.16,.14]},"fblrtd"),t.box(-.2,2.02,-.6,1,2.75,.6,ji),t.box(.98,2.3,-.5,1.02,2.66,.5,ki(1.5),"lr"),t.box(-.3,2.75,-.7,1.1,2.85,.7,{...e,tint:[.5,.16,.14]},"fblrtd"),t.tube([-1.3,2.02,0],[-1.4,3.2,0],.27,.24,{...e,tint:[.7,.3,.14]},10),t.tube([-1.4,3.2,0],[-1.42,3.4,0],.25,.25,At,10,!0),t.tube([2.4,1.2,0],[2.4,3.6,0],.04,.03,At,5);for(let a=1;a<9;a++){let o=a/9;t.box(2.4-o*5.6-.05,3.5-Math.sin(o*3.14)*.5-.05,-.05,2.4-o*5.6+.05,3.5-Math.sin(o*3.14)*.5+.05,.05,ki(3.5),"fblrtd")}return t.box(3.7,1.45,-.1,3.9,1.65,.1,ki(6,[1,.9,.7]),"fblrt"),t.geometry()}bridge(t,e){let i=(t+.5)*Ie,n=this.street.at(e),r=this.street.deep(e),a=r/2+.06,o=new ue,l={...At,tint:[.42,.5,.52]};for(let u=0;u<9;u++)o.box(-2.2,-.08,u*a/9,2.2,.06,(u+.92)*a/9,{...Sl,tint:[.6+u%3*.06,.5,.44]},"fblrtd");for(let u of[-2.25,2.25]){o.box(u-.1,-.5,0,u+.1,.12,a,l,"fblrtd");for(let d of[.62,1.1])o.tube([u,d,.1],[u,d,a],.05,.05,l,5);for(let d=0;d<4;d++)o.tube([u,.1,.2+d*(a-.3)/3],[u,1.12,.2+d*(a-.3)/3],.05,.05,l,5)}let c=o.geometry();for(let u of[0,1]){let d=new kt(c,this.solid);d.userData.built=!0,d.userData.caster=!1,d.position.set(i,0,u?n+r+.03:n-.03),d.rotation.order="YXZ",d.rotation.y=u?Math.PI:0,this.group.add(d),this.leaves.push(d)}let h=new ue;for(let u of[-2.75,2.75])for(let d of[n-.35,n+r+.35])h.box(i+u-.28,0,d-.28,i+u+.28,2,d+.28,{layer:q.brick,tint:[.7,.6,.66],scale:.4}),h.box(i+u-.36,2,d-.36,i+u+.36,2.16,d+.36,{layer:q.sidewalk,tint:[.6,.56,.6],scale:.4},"fblrtd"),h.box(i+u-.13,2.16,d-.13,i+u+.13,2.5,d+.13,ki(3,[1,.3,.12]),"fblrt");this.fixed(h)}plane(t){return 11+(1-t/this.street.length)*25}skyline(t){let e=this.street,i=t.stroke(U.HOOKS+U.RACK),n=u=>{let d=((i[u*2]+.5)*(t.wide-3)+1.5)*Ie,p=e.at((.5-i[u*2+1])*(t.tall-3)+1.5);return new P(d,this.plane(p),p)},r=new Ws(Array.from({length:64},(u,d)=>n(d))),a=new Dr(r,420,.5,10),o=a.attributes.position.count,l=new Float32Array(o);for(let u=0;u<o;u++)l[u]=a.attributes.uv.getX(u);a.setAttribute("aAlong",new It(l,1)),this.sign=new kt(a,new Xt({glslVersion:ie,uniforms:{...this.shared,uGas:{value:new P(...Ye(t.stamps[0].gas))},uCharge:{value:new Float32Array(12)},uAll:{value:0}},vertexShader:"in float aAlong; out vec3 vP, vN; out float vA; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; vA = aAlong; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:"precision highp float;"+Pe+De+mi+ir+"in vec3 vP, vN; in float vA; out vec4 o; uniform vec3 uGas; uniform float uCharge[12], uAll, uClip; void main() { if (uClip > .5 && vP.y < .02) discard; vec3 n = normalize(vN), v = normalize(cameraPosition - vP), rgb = vec3(.02); float k = vA * 11., f = smoothstep(.96, 1., uCharge[int(k + .5)]); f = max(f, uAll); vec3 c = tube(n, v, uGas, f * mix(.16, 1., uAll), rgb); c *= 1. + uAll * .8; o = vec4(c, 1.); }"})),this.sign.userData.built=!0,this.sign.userData.caster=!1,this.group.add(this.sign);let c=new ue,h={...At,tint:[.36,.4,.46]};this.supports=Array.from({length:t.pylon_count},(u,d)=>{let[p,f]=this.spot(Number(t.pylons[d])),x=n(Math.round(d*63/11)),m=1;c.frame();let v=[x.x,x.y-.7,x.z];for(let[b,M]of[[-m,-m],[m,-m],[m,m],[-m,m]])c.tube([p+b,0,f+M],[v[0]+b*.2,v[1],v[2]+M*.2],.13,.07,h,6);for(let b=1;b<6;b++){let M=(b-1)/5.5,_=b/5.5,A=(S,y,T)=>[p+S*m*(1-T*.8)+(v[0]-p)*T,v[1]*T,f+y*m*(1-T*.8)+(v[2]-f)*T];for(let[S,y]of[[[-1,1],[1,1]],[[1,1],[1,-1]],[[-1,-1],[-1,1]]])c.tube(A(...S,M),A(...y,_),.035,.035,h,4),c.tube(A(...S,_),A(...y,_),.04,.04,h,4)}return{...x,x:x.x,y:x.y,z:x.z}}),this.fixed(c,!1)}update(t,e,i,n){let r=this.street,a=t.wide*Ie,o=this.stops.length>1?t.has(U.TRAM_TWO)?2:1:0,l=this.stops.length;this.cars.forEach((c,h)=>{if(c.visible=h<o,!c.visible)return;let u=t.tram[h],d=Math.min(l-1,Math.floor(u)),p=this.stops[d],f=this.stops[(d+1)%l],x=wl(u-d),m=p[0]+(f[0]-p[0])*x,v=p[1]+(f[1]-p[1])*x,b=Math.atan2(-(f[1]-p[1]),f[0]-p[0]),M=b-c.rotation.y;M-=Math.round(M/Math.PI)*Math.PI,c.rotation.y+=M*(1-Math.exp(-e*3.5)),c.position.set(m,Be-.02+Math.sin(n*9+h)*.008,v),i.add(m,Be+1.2,v,13,5,3.1,1.3,2)});for(let[c,h]of this.stops)i.add(c,Be+1.6,h-1.5,8,3.4,2,.8,1.5);if(this.stops.length>1)for(let[c,h,u]of this.bulbs)i.add(c,h,u,9,1.5,.85,.34,2);if(this.leaves.length){let c=t.bridge_lift;this.lift+=(c-this.lift)*Math.min(1,e*6);for(let h of this.leaves)h.rotation.x=-this.lift*this.lift*(3-2*this.lift)*1.12}if(this.canal!==null&&t.mode!==1){let c=(t.has(U.FAR_SHORE)?20:40)-t.ferry,h=this.ferry,u=null;t.ferry_load&&c<U.FERRY_PASS+1.5?u=-5+wl(c/(U.FERRY_PASS+1.5))*(a+40):t.ferry<9&&(u=-40+wl(1-t.ferry/9)*35),h.visible=u!==null,u!==null&&(h.position.set(u,-.85+Math.sin(n*1.4)*.06,this.canal),h.rotation.set(Math.sin(n*1.1)*.03,0,Math.sin(n*.9)*.012),i.add(u-.5,1.6,this.canal,10,3.2,1.9,.8,1.5),i.add(u+4,1,this.canal,9,2,1.7,1.2,1))}else t.mode===1&&(this.ferry.visible=!1);if(this.busAt>=0){this.busAt+=e;let c=this.busAt,[h,u,d]=this.busGate,p=this.coach,f=1.9;p.visible=c<11;let x,m,v;if(c<3)x=-26+(1-Math.pow(1-c/3,2))*23,m=f,v=0;else if(c<5.4)x=-3,m=f,v=0;else if(c<7.6){let b=wl((c-5.4)/2.2)*Math.PI;x=-3+Math.sin(b)*f*1.4,m=Math.cos(b)*f,v=b}else{let b=(c-7.6)/3.4;x=-3-b*b*26,m=-f,v=Math.PI}p.position.set(h+x*d,0,u+m),p.rotation.y=d>0?v:Math.PI-v,p.visible?i.add(p.position.x+Math.cos(p.rotation.y)*4.5,1,p.position.z-Math.sin(p.rotation.y)*4.5,8,4,3.2,2,1):this.busAt=-1}if(this.sign){let c=this.sign.material.uniforms,h=c.uGas.value;for(let u=0;u<t.pylon_count;u++){let d=c.uCharge.value[u]=t.pylon_charge[u]/U.PYLON_FILL,p=this.supports[u],f=Math.max(d>=1?.1:0,c.uAll.value*1.5);f&&i.add(p.x,Math.min(16,p.y*.5),p.z,26,h.x*6*f,h.y*6*f,h.z*6*f,6)}}}callBus(t,e){let i=Number(e.gates[t]),n=i%jn,r=n<e.wide/2?1:-1;n!==0&&n!==e.wide-1||(this.busGate=[r>0?0:e.wide*Ie,this.street.at(Math.floor(i/jn)+.5),r],this.busAt=0)}};var xs={layer:q.leather,tint:[.3,.46,.34],scale:.6,rough:1},Tl={layer:q.plaster,tint:[.8,.56,.42],scale:.3},Eh={layer:q.wood,tint:[.95,.46,.2],scale:.8,rough:.5},nr={layer:q.leather,tint:[.14,.12,.16],scale:.6},Al=class{constructor(t){this.group=new le,this.group.visible=!1;let e=Kn(t),i=o=>{let l=new kt(o.geometry(),e);return l.userData.caster=!1,this.group.add(l),l},n=new ue;n.box(-.62,0,-.4,.62,.34,.4,{layer:q.wood,tint:[.72,.52,.38],scale:.7}),n.box(-.75,0,.75,.35,.13,1.2,nr),n.box(-.7,.131,.8,.3,.14,1.15,{layer:q.leather,tint:[.75,.12,.22],scale:.6},"t"),n.quad([-.75,.13,.75],[.35,.13,.75],[.35,.52,.6],[-.75,.52,.6],[0,.3,.95],{layer:q.leather,tint:[.6,.1,.18],scale:.6});for(let o=0;o<9;o++){let l=-.6+o*37%80/100,c=.86+o*53%24/100;n.tube([l,.14,c],[l,.155,c],.045,.045,{layer:q.tin,tint:[1,.75,.3],metal:.8,glow:.5},8,!0)}n.tube([1.05,0,.1],[1.05,1.5,.1],.035,.03,At,6),n.box(.93,1.42,-.02,1.17,1.74,.22,{layer:q.plaster,tint:[1,.66,.3],glow:4},"fblr"),n.box(.89,1.74,-.06,1.21,1.8,.26,At,"fblrtd"),i(n);let r=this.body=new ue;for(let o of[-1,1])r.tube([o*.13,.34,0],[o*.12,1.15,0],.1,.13,nr,8),r.box(o*.13-.08,.34,-.08,o*.13+.08,.44,.2,nr);r.tube([0,.92,0],[0,1.3,0],.33,.25,xs,12),r.tube([0,1.3,0],[0,1.8,0],.25,.25,xs,12),r.tube([0,1.8,0],[0,1.93,0],.25,.09,xs,12),r.tube([0,1.9,0],[0,1.98,0],.13,.13,{layer:q.leather,tint:[1,.66,.2],scale:.5},10),r.tube([.03,1.96,.02],[.03,2.08,.02],.1,.16,Tl,12),r.tube([.03,2.08,.02],[.03,2.24,.02],.16,.15,Tl,12),r.tube([.03,2.2,.02],[.03,2.24,.02],.3,.3,nr,14,!0),r.tube([.03,2.24,.02],[.03,2.42,.02],.17,.15,nr,14,!0),r.tube([-.1,1.83,.18],[-.34,1.8,.3],.1,.13,Eh,10,!0),r.tube([-.34,1.8,.3],[-.46,1.79,.36],.13,.1,Eh,10,!0),r.tube([-.44,1.8,.36],[-.84,1.8,.56],.025,.02,nr,6),r.tube([-.24,1.72,.02],[-.52,1.52,.26],.085,.07,xs,7),r.tube([-.52,1.52,.26],[-.76,1.76,.5],.07,.05,xs,7),r.tube([-.76,1.74,.5],[-.78,1.84,.54],.055,.04,Tl,7,!0),this.player=i(r);let a=new ue;a.tube([0,0,0],[.2,-.16,.22],.085,.07,xs,7),a.tube([.2,-.16,.22],[-.02,.02,.42],.07,.05,xs,7),a.tube([-.02,.02,.42],[-.06,.04,.46],.05,.04,Tl,7,!0),a.tube([-.04,.06,.45],[-.72,.12,.34],.012,.01,Eh,5),this.arm=i(a),this.arm.position.set(.25,1.74,.02),this.group.scale.setScalar(1.14),this.time=0}update(t,e,i){if(this.group.visible=t.busker>0&&t.mode!==1&&t.call("habit",U.BUSKERS)===1,!this.group.visible)return;this.time+=i;let n=t.busker-1;if(this.at!==n||this.street!==e.plan){this.at=n,this.street=e.plan;let c=e.street.shops.find(d=>t.hooks[d.h].tile===n),h=(n%U.W+.5)*Ie,u=e.street.at(Math.floor(n/U.W)+.5);c?c.post?this.group.position.set(c.x+1.7,.15,c.z+.1):c.face?this.group.position.set(c.x+(c.face===1?1.2:-1.2),.15,c.z+2.3):this.group.position.set(c.x+2.35,.15,c.z+1.5):this.group.position.set(h,.02,u),this.group.rotation.y=c?.face===1?.5:c?.face===2?-.5:-.12,e.glitter(this.group.position.x,1.6,this.group.position.z,[1,.7,.35],24)}let r=Math.min(1,t.listening/8),a=this.time*(3.6+r);this.arm.rotation.set(0,Math.sin(a)*.34,Math.sin(a*.5)*.08),this.player.rotation.z=Math.sin(a*.5)*.045,this.player.position.y=Math.abs(Math.sin(a*.5))*.03*r;let o=this.group.position,l=1+r*.8;e.engine.field.add(o.x+1.1,1.8,o.z+.5,10,6.5*l,3.9*l,1.5*l,1.6),t.listening&&Math.random()<i*3*r&&e.sparks.add({x:o.x-.4,y:2.3,z:o.z+.4,vx:(Math.random()-.5)*.7,vy:1.1,vz:0,rgb:[2,1.5,.5],size:.05,life:1.3,g:.3})}};var xn=U.W,Dl=()=>{let s=new di;return s.setAttribute("position",new It(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),s},Qn=(s,t,e,i)=>{let n=new $e(new Float32Array(e*i),i);return n.setUsage(Zi),s.setAttribute(t,n),n},Rl=class{constructor(t,e){let i=Dl(),n=new Float32Array(e*4);for(let r=0;r<e*4;r++)n[r]=Math.random();i.setAttribute("aSeed",new $e(n,4)),i.instanceCount=e,this.mesh=new kt(i,new Xt({glslVersion:ie,transparent:!0,depthWrite:!1,blending:un,uniforms:{...t,uCentre:{value:new P},uSpan:{value:40}},vertexShader:"precision highp float;"+De+`in vec4 aSeed; uniform vec3 uCentre; uniform float uSpan, uTime, uRain; out vec2 vU; out vec3 vC;
        void main() { float on = step(aSeed.w, .12 + uRain); vec3 p; p.xz = uCentre.xz + (fract(aSeed.xy + uCentre.xz / uSpan * -1.) - .5) * uSpan; float fall = fract(aSeed.z - uTime * (1.25 + aSeed.w * .4)); p.y = fall * 17.; p.x += p.y * .06;
          vec3 rgb, dir; readField(p, rgb, dir); vC = rgb * .16 + vec3(.040, .042, .065); vec3 side = normalize(cross(vec3(.06, 1., 0.), cameraPosition - p));
          float far = distance(cameraPosition, p); vec3 w = p + side * position.x * (.0035 + far * .00042) + vec3(.06, 1., 0.) * position.y * (.42 + aSeed.w * .3); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); gl_Position.z += (1. - on) * 1e6; }`,fragmentShader:"in vec2 vU; in vec3 vC; out vec4 o; void main() { o = vec4(vC * (1. - abs(vU.y)) * (1. - abs(vU.x)) * 1.5, 1.); }"})),this.mesh.frustumCulled=!1}update(t,e){this.mesh.material.uniforms.uCentre.value.copy(t),this.mesh.material.uniforms.uSpan.value=Math.max(12,Math.min(95,e*1.25))}},Cl=class{constructor(t,e=420){this.max=e,this.list=[];let i=this.g=Dl();this.where=Qn(i,"aWhere",e,4),this.what=Qn(i,"aWhat",e,4),this.go=Qn(i,"aGo",e,4),this.mesh=new kt(i,new Xt({glslVersion:ie,transparent:!0,depthWrite:!1,blending:un,uniforms:t,vertexShader:"in vec4 aWhere, aWhat, aGo; out vec2 vU; out vec4 vC; flat out float vK; void main() { vec3 p = aWhere.xyz; vec3 up = aGo.xyz * aGo.w; vec3 e = normalize(cameraPosition - p); vec3 a = length(up) > .001 ? up : vec3(0., aWhere.w, 0.); vec3 s = normalize(cross(a, e)) * aWhere.w; if (length(up) <= .001) a = normalize(cross(e, s)) * aWhere.w; vU = position.xy; vC = aWhat; vK = length(up); gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.x + a * position.y, 1.); }",fragmentShader:"in vec2 vU; in vec4 vC; flat in float vK; out vec4 o; void main() { float r = length(vU); float a = vC.a > 1.5 ? smoothstep(1., .8, r) * (.55 + .45 * smoothstep(.62, .74, r)) : smoothstep(1., 0., r); o = vec4(vC.rgb * a * a, 1.); }"})),this.mesh.frustumCulled=!1}add(t){this.list.length>=this.max&&this.list.shift(),this.list.push({life:1,age:0,g:-6,drag:.5,size:.03,streak:0,coin:0,...t})}burst(t,e,i,n,r,a=2.4,o={}){for(let l=0;l<n;l++){let c=Math.random()*6.28,h=Math.random()*1.6-.3,u=a*(.4+Math.random());this.add({x:t,y:e,z:i,vx:Math.cos(c)*Math.cos(h)*u,vy:Math.sin(h)*u+a*.4,vz:Math.sin(c)*Math.cos(h)*u,rgb:r,life:.35+Math.random()*.5,streak:.025,...o})}}update(t){let e=0;this.list=this.list.filter(i=>(i.age+=t)<i.life);for(let i of this.list){i.vy+=i.g*t;let n=Math.exp(-t*i.drag);i.vx*=n,i.vy*=n,i.vz*=n,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.y<.05&&i.g<0&&(i.y=.05,i.vy*=-.35);let r=1-i.age/i.life,a=Math.min(1,r*2.2);this.where.setXYZW(e,i.x,i.y,i.z,i.size),this.what.setXYZW(e,i.rgb[0]*a,i.rgb[1]*a,i.rgb[2]*a,i.coin?2:1),this.go.setXYZW(e,i.vx,i.vy,i.vz,i.streak),e++}this.g.instanceCount=e;for(let i of[this.where,this.what,this.go])i.needsUpdate=!0}},Pl=class{constructor(t){let e=this.g=Dl(),i=U.HOOKS+4;this.where=Qn(e,"aWhere",i,4),this.what=Qn(e,"aWhat",i,4),this.mesh=new kt(e,new Xt({glslVersion:ie,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:t.uTime},vertexShader:"in vec4 aWhere, aWhat; out vec2 vU; out vec4 vC; void main() { vU = position.xy; vC = aWhat; vec4 v = viewMatrix * vec4(aWhere.xyz, 1.); v.xy += position.xy * aWhere.w; gl_Position = projectionMatrix * v; }",fragmentShader:`in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime; void main() { float r = length(vU), a = atan(vU.y, vU.x), k = vC.a, w = fwidth(r) * 1.4, ring = 0., fill = 0.;
        if (k < 1.5) { ring = smoothstep(w, 0., abs(r - .62)) * step(.42, abs(fract(a * 1.9098593 + uTime * .08) - .5) + .18); fill = smoothstep(.62, .0, r) * .10; }         // free
        else if (k < 2.5) { float p = fract(uTime * .6); ring = smoothstep(w * 1.6, 0., abs(r - .62)) + smoothstep(w * 2., 0., abs(r - .62 - p * .34)) * (1. - p); fill = smoothstep(.62, 0., r) * .22; } // the best of them
        else { float c = abs(abs(fract(a / 1.5708) - .5) - .0); ring = smoothstep(w * 1.8, 0., abs(r - .78)) * step(.24, c); fill = smoothstep(.12, .0, abs(r - .7)) * .08; }              // chosen
        o = vec4(vC.rgb, clamp(ring + fill, 0., 1.)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20}begin(){this.n=0}put(t,e,i,n,r,a){let o=this.n++;this.where.setXYZW(o,t,e,i,n),this.what.setXYZW(o,...r,a)}end(t){this.g.instanceCount=t>.5?0:this.n,this.where.needsUpdate=this.what.needsUpdate=!0}},Il=class{constructor(t){let i=this.g=new di,n=[],r=[];for(let a=0;a<=28;a++)if(n.push(a/28,-1,0,a/28,1,0),a<28){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}i.setAttribute("position",new It(new Float32Array(n),3)),i.setIndex(r),this.from=Qn(i,"aFrom",U.HOOKS+1,4),this.to=Qn(i,"aTo",U.HOOKS+1,4),this.tint=Qn(i,"aTint",U.HOOKS+1,4),this.mesh=new kt(i,new Xt({glslVersion:ie,transparent:!0,depthWrite:!1,side:Te,uniforms:{uTime:t.uTime,uShow:{value:1}},vertexShader:"in vec4 aFrom, aTo, aTint; out vec2 vU; out vec4 vC; uniform float uShow; vec3 at(float t) { vec3 m = (aFrom.xyz + aTo.xyz) * .5; m.y = min(aFrom.y, aTo.y) - 1.2 + max(aFrom.y, aTo.y) * .25; m.y = max(m.y, 3.4); return mix(mix(aFrom.xyz, m, t), mix(m, aTo.xyz, t), t); } void main() { float t = position.x; vec3 p = at(t), d = at(min(1., t + .02)) - at(max(0., t - .02)); vec3 s = normalize(cross(d, cameraPosition - p)); float w = mix(.035, .10, uShow); vU = position.xy; vC = aTint; gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.y * w, 1.); }",fragmentShader:"in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime, uShow; void main() { float d = abs(vU.y), p = fract(vU.x * 1. - vC.a); float swell = smoothstep(.30, .0, min(p, 1. - p)); float arrow = smoothstep(.2, .0, abs(fract(vU.x * 5. - uTime * .5) - .5 + d * .25)) * uShow; o = vec4(vC.rgb * (.35 + swell * 1.8 + arrow * 1.2), (1. - d * d) * mix(.45, .95, max(uShow, swell))); }"})),this.mesh.frustumCulled=!1}update(t,e,i,n){let r=0,a=!i||i.length>1,o=c=>e.shops.find(h=>h.h===c)?.sign,l=(c,h,u,d)=>{this.from.setXYZW(r,...c,0),this.to.setXYZW(r,...h,0);let p=Ye(u);this.tint.setXYZW(r,...p.map(f=>.15+f),d),r++};for(let c=0;c<t.hook_count;c++){let h=t.signs[c].link;t.signs[c].on&&h&&(!i||i.length<2||i.includes(c))&&l(o(c),o(h-1),t.signs[h-1].gas,t.pulse%1)}n&&l(o(n[0]),o(n[1]),t.signs[n[1]].gas,t.pulse%1),this.g.instanceCount=r,this.mesh.material.uniforms.uShow.value+=((a?1:0)-this.mesh.material.uniforms.uShow.value)*.12;for(let c of[this.from,this.to,this.tint])c.needsUpdate=!0}},Ll=class{constructor(t){this.ground=t.uniforms,this.data=new Uint8Array(xn*U.H*4),this.texture=new xi(this.data,xn,U.H,Ce,Ne),this.texture.magFilter=this.texture.minFilter=pe,this.ground.uPaths.value=this.texture,this.goal=0,this.key=""}show(t,e,i,n){if(e===null){this.goal=0;return}this.goal=1;let r=Ye(n);this.ground.uPathTint.value.set(...r);let a=`${e} ${i.toFixed(1)} ${t.district} ${t.mode}`;if(a===this.key)return;this.key=a;let o=this.data,l=e*xn*U.H,c=t.steps;for(let h=0;h<xn*U.H;h++){let u=c[l+h],d=u<250;o[h*4]=d?Math.min(255,u*8):0,o[h*4+1]=d&&u<=i?255*(.35+.65*(1-u/(i+1))):0}for(let h=0;h<xn*U.H;h++)if(c[l+h]>=250){let u=0,d=0;for(let p of[h-1,h+1,h-xn,h+xn])p>=0&&p<xn*U.H&&c[l+p]<250&&(d+=c[l+p],u++);o[h*4]=u?Math.min(255,d/u*8):0,u&&(o[h*4+1]=Math.max(...[h-1,h+1,h-xn,h+xn].map(p=>c[l+p]<250?o[p*4+1]:0))*.8)}this.texture.needsUpdate=!0}update(t){let e=this.ground.uPathOn;e.value+=(this.goal-e.value)*Math.min(1,t*8)}},Nl=class{constructor(t,e){let i=this.g=Dl();i.setAttribute("aSpot",e.spot),i.setAttribute("aKind",e.kind),i.setAttribute("aMood",e.mood),this.folk=e,this.mesh=new kt(i,new Xt({glslVersion:ie,transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`in vec4 aSpot, aKind, aMood; out vec2 vU; flat out float vW; flat out vec3 vC; const vec3 C[3] = vec3[3](${bh.map(n=>`vec3(${n.join(",")})`)}); void main() { vU = position.xy; vW = aKind.y; vC = C[int(aKind.y)]; vec4 v = viewMatrix * vec4(aSpot.x, 3.45 + aMood.w, aSpot.y, 1.); v.xy += position.xy * .52; gl_Position = projectionMatrix * v; }`,fragmentShader:`in vec2 vU; flat in float vW; flat in vec3 vC; out vec4 o; void main() { vec2 p = vU * 1.25; float d; if (vW < .5) { d = max(length(p - vec2(0., .25)) - .75, p.y - .25); d = min(d, max(abs(p.x + p.y * .3 - .35) - .07, abs(p.y - .5) - .35)); } else if (vW < 1.5) { float a = atan(p.x, p.y), k = 6.2832 / 5.; a = mod(a + k * .5, k) - k * .5; vec2 q = length(p) * vec2(sin(abs(a)), cos(a)); vec2 e = vec2(.18, .25) - vec2(0., .85); d = (e.y * (q.x) - e.x * (q.y - .85)) / length(e); } else { d = max(length(p) - .8, .62 - length(p - vec2(.38, .18))); }
        float w = fwidth(d); float a = smoothstep(w, -w, d - .12); float i = smoothstep(w, -w, d); o = vec4(mix(vec3(.02, .01, .03), vC * 1.3 + .12, i), a * .95); }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}update(){this.g.instanceCount=this.folk.count}};var Fl=class s{static async load(t,e,i,n=()=>{}){let r=new ll(t,Zd[i]),a=await Jd(e+"tex/",i==="low"?512:1024,i==="high"?8:4);n(.6),r.shared.uAlbedo.value=a.albedo,r.shared.uNormal.value=a.normal;let o=await Ml.load(r.shared,e+"dot.bin");return n(.9),new s(r,o)}constructor(t,e){let i=t.shared;this.engine=t,this.bench=e,this.street=new ml(i),this.signs=new gl(i),this.folk=new vl(i,t.tier.folkDetail),this.rain=new Rl(i,t.tier.rain),this.sparks=new Cl(i),this.markers=new Pl(i),this.wires=new Il(i),this.reach=new Ll(this.street.ground),this.wishes=new Nl(i,this.folk),this.camera=new bl(t.camera),this.traffic=new El(i),this.busker=new Al(i),this.time=0,this.kick=new Float32Array(U.HOOKS),this.look={layers:1,big:1,hide:-1,wake:(n,r)=>this.wake(n,r),chase:null},this.steady=!1,t.scene.add(this.traffic.group,this.street.group,this.signs.group,this.folk.group,this.busker.group,e.group,this.rain.mesh,this.sparks.mesh,this.wires.mesh,this.markers.mesh,this.wishes.mesh),t.mirrorHidden.push(this.folk.shade,this.rain.mesh,this.markers.mesh,this.wires.mesh,this.sparks.mesh,this.wishes.mesh,e.group),this.view={near:1,ghost:!0,done:0,aim:null,look:null,pose:""},this.fly=null}build(t){this.engine.field.fit(this.street.build(t)),this.traffic.build(t,this.street),this.engine.mirrorHidden=this.engine.mirrorHidden.filter(e=>e!==this.floor),this.floor=this.street.floorMesh,this.engine.mirrorHidden.push(this.floor),this.bench.place(this.street.shopX,this.street.roofY,this.street.shopZ),this.camera.fit(this.street,this.bench),this.engine.final.uniforms.uLean.value.set(...of(this.engine.shared,t)),this.engine.castShadow(new P(t.wide*Ie/2,0,this.street.length/2),Math.hypot(t.wide*Ie,this.street.length)*.55),this.signs.syncStrokes(t),this.kick.fill(9),this.reach.key="",this.plan=`${t.district} ${t.mode} ${t.plan_number}`}wake(t){let e=this.kick[t];return e>1.5||this.steady?Math.min(1,e*2):e<.28?Math.sin(e/.28*Math.PI)*.55:e<.5?.06:e<.85?.06+Math.sin((e-.5)/.35*Math.PI)*.75:Math.min(1,.15+(e-.85)*1.6)}strike(t){this.kick[t]=0}coin(t,e,i,n){for(let r=0;r<(n?3:1);r++)this.sparks.add({x:t+(Math.random()-.5)*.8,y:e,z:i,vx:(Math.random()-.5)*1.6,vy:3.4+Math.random(),vz:.8,rgb:n?[2.2,1.7,.6]:[1.9,1.1,.4],size:.13,coin:1,life:.85,g:-9})}glitter(t,e,i,n,r){this.sparks.burst(t,e,i,r,n.map(a=>.3+a*2),5,{size:.05,streak:.035,life:.5+Math.random()*.5,g:-7})}star(t,e,i){this.sparks.burst(t,e,i,9,[2,1.6,.7],2.6,{size:.05,streak:.02,g:-2,life:.7})}burst(t,e){let i=this.spot(t);i&&this.glitter(...i.sign,Ye(e),40)}puff(t,e){let i=this.spot(t);i&&this.sparks.burst(...i.sign,24,e,2.6,{size:.04,streak:.03})}lease(t,e){this.street.lease(e,t.hooks[e].kind===U.BOARD)}spot(t){return this.street.shops.find(e=>e.h===t)}carry(t,e,i,n){let r=this.spot(e),a=this.bench.world(0,0),o=new P(...r.sign);this.fly={slot:t,hook:e,gas:i,t:0,a,b:o,scale:r.size??(r.post?2.1:r.theatre?3.4:2.9),done:n},this.look.hide=e}screen(t,e,i){let n=new P(t,e,i).project(this.engine.camera);return[(n.x+1)/2*this.width,(1-n.y)/2*this.height,n.z]}ray(t,e){let i=new Or;return this.engine.camera.updateMatrixWorld(),i.setFromCamera(new Mt(t/this.width*2-1,1-e/this.height*2),this.engine.camera),i.ray}hookAt(t,e,i,n=34){let r=-1,a=1e9;for(let o of this.street.shops){let[l,c,h]=this.screen(...o.sign);if(h>1)continue;let[,u]=this.screen(o.sign[0],o.sign[1]+1.4,o.sign[2]),[d,p]=this.screen(o.x,1.2,o.z+.4),f=Math.max(n,Math.abs(c-u)*1.05),x=Math.min(Math.hypot(t-l,e-c),o.post?1e9:Math.hypot(t-d,e-p)*1.15);x<f&&x<a&&(a=x,r=o.h)}return r}resize(t,e,i){this.width=t,this.height=e,this.engine.resize(t,e,i)}update(t,e){this.time+=e,this.dt=e;let i=this.engine,n=i.field,r=this.camera,a=this.view;i.shared.uTime.value=this.time,i.shared.uRain.value+=(Math.max(.1,t.rain)-i.shared.uRain.value)*Math.min(1,e);for(let u=0;u<U.HOOKS;u++)this.kick[u]+=e;let o=this.street.shops.filter(u=>!u.post).length||1,l=t.mode===1?1:.04+.9*Math.min(1,t.opened/o);i.shared.uAwake.value+=(l-i.shared.uAwake.value)*Math.min(1,e*.8),r.update(e,this.width,this.height),a.near=r.mix,n.begin(),this.look.layers=t.has(Ul.TRIPLE)?3:t.has(Ul.DOUBLE)?2:1,this.look.big=t.build===1&&t.charter[0]===1n?1.7:1,this.look.chase=t.has(Ul.RELAY)?(u,d)=>{if(!d.signs[u].link&&!px(d,u))return 1;let f=this.order(d,u);return this.steady?1:.72+.38*Math.max(0,Math.cos((d.pulse*.8-f*.22)*Math.PI*2))}:null,this.signs.begin(),this.signs.update(t,this.street,n,this.look),this.waiting(t,n),this.extra&&n.add(...this.extra),this.street.update(t,e,n,t.has(Ul.TABLES)),this.traffic.update(t,e,n,this.time),this.street.beams.update(this.time),this.folk.update(t,this.street,e,n),this.busker.update(t,this,e),i.haze(t.mode===1?0:t.fog),this.wishes.update(),(t.bending||t.dots!==this.dots||a.tube)&&this.bench.readTube(t),this.dots=t.dots,this.bench.update(t,e,a,n),this.sparks.update(e),this.reach.update(e);let c=r.at,h=r.eye.distanceTo(r.at);this.rain.update(c,h),i.render()}waiting(t,e){let i=this.bench.group.position;for(let r=0;r<U.RACK;r++){let a=t.rack[r];!a.on||this.fly&&this.fly.slot===r||this.view.slot===r||this.signs.put(U.HOOKS+r,i.x-3.55+r%4*.68,i.y+1.72-Math.floor(r/4)*.72,i.z-1.33,.55,a.gas,0,1,0,.28)}let n=this.fly;if(n){n.t+=this.dt/1.25;let r=Math.min(1,n.t),a=r*r*(3-2*r),o=Math.sin(r*Math.PI)*3.2,l=Ye(n.gas),c=(n.b.x-n.a.x<-1?-1:1)*40*r*(1-r)**3,h=n.a.x+(n.b.x-n.a.x)*a+c,u=n.a.y+(n.b.y-n.a.y)*a+o,d=n.a.z+(n.b.z-n.a.z)*a;this.signs.put(n.row??U.HOOKS+n.slot,h,u,d,.85+(n.scale*this.look.big-.85)*a,n.gas,.35*(1-a),1,Math.sin(r*Math.PI)*-.5,.3+.7*a),e.add(h,u,d,10,l[0]*5,l[1]*5,l[2]*5,2),r>=1&&(this.fly=null,this.look.hide=-1,n.done?.())}this.signs.finish()}order(t,e){return this.chain(t,e).indexOf(e)}chain(t,e){let i=a=>{for(let o=0;o<t.hook_count;o++)if(t.signs[o].on&&t.signs[o].link===a+1)return o;return-1},n=e;for(let a=0;a<U.HOOKS;a++){let o=i(n);if(o<0||o===e)break;n=o}let r=[n];for(let a=t.signs[n].link-1;a>=0&&!r.includes(a)&&t.signs[a].on;a=t.signs[a].link-1)r.push(a);return r}heads(t){let e=[],i=new Set;for(let n=0;n<t.hook_count;n++)if(t.signs[n].on&&t.signs[n].link&&!i.has(n)){let r=this.chain(t,n);r.forEach(a=>i.add(a)),e.some(a=>a.h===r[0])||e.push({h:r[0],n:r.length})}return e}glitterAt(t){let e=this.spot(t);e&&this.glitter(e.x,2.6,e.z+1,[1,.75,.4],40)}},px=(s,t)=>{for(let e=0;e<s.hook_count;e++)if(s.signs[e].on&&s.signs[e].link===t+1)return!0;return!1},Ul=Object.fromEntries(zi.map((s,t)=>[s.key,t]));var Je={RIBBON:"M4 20h16M7 20v-3h10v3M7 14c0-4 2-3 2-7 2 2 1 4 3 4s1-3 2-5c1 3 3 4 3 8",STEADY:"M3 17h18M5 17c0-4 3-5 7-5s7 1 7 5M8 12V8a2 2 0 0 1 4 0V5a2 2 0 0 1 4 0v7",LONG:"M3 19 19 3M5 21 21 5M3 19l2 2M19 3l2 2M9 13l2 2M13 9l2 2",DOUBLE:"M12 20C4 14 3 10 5 7s6-2 7 1c1-3 5-4 7-1s1 7-7 13M12 15.5C8 12.5 7 11 7.8 9.5s3.2-1 4.2 1.5c1-2.5 3.4-3 4.2-1.5s-.2 3-4.2 6",PUMP:"M9 21V9h6v12zM12 9V4M8 4h8M15 13h4v5M10 13h4",PATTERN:"M4 4h16v16H4zM8 12c2-4 6-4 8 0-2 4-6 4-8 0M8 12 6 10v4z",ANNEAL:"M4 20V10a8 7 0 0 1 16 0v10zM8 20v-6a4 4 0 0 1 8 0v6M10 18c0-2 2-2 2-4 2 1 2 3 1.5 4",COBALT:"M3 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M13 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M11 11h2M3 11 2 8M21 11l1-3",TWIN_TORCH:"M6 21v-8h3v8M15 21v-8h3v8M7.5 10c-2-2 0-3 0-6 2 3 2 4 0 6M16.5 10c-2-2 0-3 0-6 2 3 2 4 0 6",TRIPLE:"M12 3a9 9 0 1 0 .01 0M12 6.5a5.5 5.5 0 1 0 .01 0M12 10a2 2 0 1 0 .01 0",STAMP:"M5 20h14M6 17h12v-3c-4 0-4-1-4-4 1-2 1-6-2-6s-3 4-2 6c0 3 0 4-4 4z",HANDS:"M7 21c-3-4-4-7-3-8s2 0 3 2V6a1.5 1.5 0 0 1 3 0V4a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v3a1.5 1.5 0 0 1 3 0c0 6 0 9-3 12zM10 6v6M13 6v6M16 9v3",GOLD_GAS:"M8 21V8l2-2V3h4v3l2 2v13zM8 12h8M12 14v5M10.5 17.5 12 19l1.5-1.5",ARGON_GAS:"M8 21V8l2-2V3h4v3l2 2v13zM8 12h8M9.5 16c1.5-2 3.5 2 5 0",MANIFOLD:"M4 8h16M6 8v8M12 8v8M18 8v8M4.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M10.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M16.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M12 8V4M10 4h4",RICH_NEON:"M3 12h18c0 5-3 8-6 8H9c-3 0-6-3-6-8M8 9c-2-2 1-3 0-5M12 9c-2-2 1-3 0-5M16 9c-2-2 1-3 0-5",RICH_GOLD:"M9 18a2.5 2 0 1 1-.01-.5V6l10-2v11M19 15.5a2.5 2 0 1 1-.01-.5M9 9l10-2",RICH_ARGON:"M19 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 9 10M16 4h4l-4 4h4",ROSE_MIX:"M12 21v-8M12 18c-3 0-5-1-5-3 3 0 5 1 5 3M8 8a4 4 0 0 0 8 0c0-3-2-5-4-5S8 5 8 8M9 6c2 3 4 3 6 0",EMBER_MIX:"M12 21c-5 0-7-3-7-7 0-3 2-4 3-7 1 1 2 2 2 4 2-2 2-5 1-8 4 2 8 6 8 11s-2 7-7 7M12 21c-2-1-3-3-1-6 2 1 4 4 1 6",TIDE_MIX:"M3 9c3-3 5 3 9 0s6 3 9 0M3 14c3-3 5 3 9 0s6 3 9 0M3 19c3-3 5 3 9 0s6 3 9 0",VIOLET_MIX:"M2 12c5-7 15-7 20 0-5 7-15 7-20 0M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M12 2v3M5 4l1.5 2.5M19 4l-1.5 2.5",PHOSPHOR:"M8 21h8M9 18h6M9 18c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9M9 10l3 3 3-3",AFTERGLOW:"M12 7a2 2 0 1 0-.01 0M12 9v6M12 15l-3 6M12 15l3 6M8 12h8M4 6c-1 4-1 8 0 12M20 6c1 4 1 8 0 12",WORD:"M3 5h13v8H9l-4 4v-4H3zM19 9h2v8h-2v3l-3-3h-5",FRIEND:"M8 8a2.5 2.5 0 1 0-.01 0M16 8a2.5 2.5 0 1 0-.01 0M3.5 20c0-7 9-7 9 0M12.5 14c2-4 8-3 8 6",SHOES:"M3 8v9h18c0-4-4-4-6-5l-4-5-3 2zM3 14h5M12 9l-2 1M14 11l-2 1",HANDBILLS:"M6 3h10l3 3v12H6zM6 6H4v15h11v-3M9 8h6M9 11h7M9 14h4",UMBRELLAS:"M3 12a9 8 0 0 1 18 0c-1.5-2-3-2-4.5 0-1.5-2-3-2-4.5 0-1.5-2-3-2-4.5 0C6 10 4.5 10 3 12M12 12v7a2 2 0 0 0 4 0M12 4V2",BUS:"M3 6h16l2 7v5H3zM3 12h18M8 6v6M13 6v6M5 18a2 2 0 1 0 4 0M15 18a2 2 0 1 0 4 0",SONG:"M7 18a2.5 2 0 1 1-.01-.5V7l6-3v4l-6 3M15 21l2-5 3 2M17 16v-4l-2 2",COUPLES:"M3 11h18M12 11v9M8 20h8M6 11V7h3v4M15 11V7h3v4M12 7c-3-2-1-4 0-2.5 1-1.5 3 .5 0 2.5",DOGS:"M4 21v-7l-1-3 3-3 1 2h8l4-5 1 3 2 1-1 2-3 1v9M8 21v-4h6v4",DANCERS:"M9 5a2 2 0 1 0-.01 0M10 8l1 6 5 2M11 14l-4 7M10 9 5 12 4 8M10 9l6-1 3-5",LETTERS:"M3 6h18v13H3zM3 6l9 8 9-8M3 19l6-7M21 19l-6-7",FAMILIES:"M6 7a2 2 0 1 0-.01 0M18 7a2 2 0 1 0-.01 0M12 12a1.5 1.5 0 1 0-.01 0M3 20c0-9 6-9 6-4M21 20c0-9-6-9-6-4M9 20c0-6 6-6 6 0",OIL:"M4 9h10v10H4zM14 12h3l4-5M6 9V6h6v3M20 12c-2 3 0 4 0 4s2-1 0-4",TABLES:"M2 10h20M12 10v10M8 20h8M12 10V3M6 5c3-3 9-3 12 0zM4 20v-6M20 20v-6",TIPS:"M7 8h10l1 13H6zM8 8V5h8v3M12 11v7M14 12.5c-4-1.5-4 2-2 2s2 3-2 2M10 3h4",STOREY:"M4 21V11h16v10zM6 11V4h12v7M8.5 7h2v4M13.5 7h2v4M10 21v-6h4v6",WINDOWS:"M5 21V4h14v17zM5 12h14M12 4v17M2 8 1 7M22 8l1-1M2 16l-1 1M22 16l1 1",KITCHENS:"M4 11h12v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM16 13h5M7 8c-1-2 1-2 0-4M11 8c-1-2 1-2 0-4M4 11 3 10M16 11l1-1",BANDS:"M9 14a4.5 4.5 0 1 0 3 3l2-3-3-2zM12 14l7-9M18 3l3 3M7 18h.01",ROOFS:"M3 21V13h18v8M3 13h18M7 13V9M4 9c0-4 6-4 6 0zM16 13v-3M13 10c0-5 6-5 6 0zM8 21v-4h8v4",LOYALTY:"M3 6h18v12H3zM7 11a1.2 1.2 0 1 0 .01 0M12 11a1.2 1.2 0 1 0 .01 0M17 11a1.2 1.2 0 1 0 .01 0M7 15h10",MARKET:"M3 9h18l-2-5H5zM3 9c0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0M5 12v9M19 12v9M5 16h14",SPECIAL:"M2 17h20M4 17a8 8 0 0 1 16 0M12 9V7M10.5 7h3M5 20h14",ROAD:"M6 3h9l-1 10a3.5 3.5 0 0 1-7 0zM6.5 7h8M10.5 16.5V21M7 21h7M17 15l4 3-4 3M21 18h-4",ARM:"M4 21h8M8 21v-6M8 15l-3-6 8-5 5 4M5 9l1-1M18 8v4M16 12h4l-1 3h-2zM18 15v3",LADDER:"M7 21 9 3M17 21 15 3M8.7 7h6.6M8.2 11h7.6M7.8 15h8.4M7.4 19h9.2",CAM:"M12 4c6 0 9 4 8 9s-7 8-11 5-4-6-1-8 1-6 4-6M12 12a1.5 1.5 0 1 0 .01 0M20 6l2-2M4 6 2 4",CHART:"M4 4h16v16H4zM8.5 8.5a1.5 1.5 0 1 0 .01 0M15.5 8.5a1.5 1.5 0 1 0 .01 0M12 14a1.5 1.5 0 1 0 .01 0M4 12h3M17 12h3",POLISH:"M4 15c2-5 6-3 8-6s6-3 8 0-1 5-3 5 1 4-3 5-10 1-10-4M16 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z",TRACING:"M4 3h12v14H4zM8 7h12v14H8zM11 14c1-4 5-4 6 0s-5 4-6 0",KEEPERS:"M5 21 7 5M12 21 10 5M6.5 9h4M6 13h5.5M5.5 17h6.2M17 8a2 2 0 1 0-.01 0M14 21v-9c0-2 6-2 6 0v9M14 15h6",FOREMAN:"M4 15a8 8 0 0 1 16 0M2 15h20v2H2zM9.5 7.5V12M14.5 7.5V12M12 7V5M9 21h6",VAN:"M2 6h12v11H2zM14 10h5l3 4v3h-8M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0M5 9l5 5M5 13l1 1",GANG:"M3 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 6c6 0 6 4 5 6s0 6 5 6",SECOND_ARM:"M3 21h5M5.5 21v-5l-2-5 5-4M8.5 7v4M16 21h5M18.5 21v-5l2-5-5-4M15.5 7v4M7 13h3M14 13h3",BOARD_OP:"M4 4h16v16H4zM8 8h.01M12 8h.01M16 8h.01M8 12h.01M16 12h.01M8 16h.01M12 16h.01M8 8c4 3 1 5 4 8M16 12c-2 0-3-2-4-4",FUSES:"M4 9h16v6H4zM7 9v6M17 9v6M2 12h2M20 12h2M7 12c3-3 3 3 5 0s2 3 5 0",ELECTRODES:"M12 2v20M4 6l16 12M20 6 4 18M12 5 10 3M12 5l2-2M12 19l-2 2M12 19l2 2",TAP:"M12 12a3 3 0 1 0 .01 0M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M5.6 18.4l2-2M16.4 7.6l2-2",COPPER:"M2 9h20M2 15h20M6 9c-2 2-2 4 0 6M10 9c-2 2-2 4 0 6M14 9c-2 2-2 4 0 6M18 9c-2 2-2 4 0 6",RELAY:"M3 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M5 8c3-4 6-4 7 0M12 8c1-4 4-4 7 0M17.5 7 19 8l.5-2",QUICK:"M3 6l6 6-6 6M9 6l6 6-6 6M15 6l6 6-6 6",LONG_RELAY:"M3 18h3v-2h4v-3h4v-4h4V5h3M18 3l3 2-3 2",CAPACITORS:"M2 12h7M9 5v14M15 5v14M15 12h7M5 9v6M19 9v6",PLATES:"M3 15h18v5H3zM12 15v5M8 4c2 0 2 3 1.5 5S7 11 7 9s-1-5 1-5M16 7c2 0 2 3 1.5 5",DYNAMO:"M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M13 6l-4 7h6l-4 6",BRAKES:"M5 4h14v12H5zM5 10h14M8 16l-2 4M16 16l2 4M4 20h16M8.5 13h.01M15.5 13h.01M12 4V2",CIRCUIT:"M3 12h5M16 12h5M8 12l7-5M8 13.5a1.5 1.5 0 1 0 .01-3M16 13.5a1.5 1.5 0 1 0 .01-3",HOODS:"M3 10 12 4l9 6M5 9v3M19 9v3M9 15c1-3 5-3 6 0s-5 4-6 0M3 14v2M21 14v2M3 19v2M21 19v2",PUDDLES:"M2 17c0-2 4-3 10-3s10 1 10 3-4 3-10 3-10-1-10-3M12 3c-3 4-3 7 0 7s3-3 0-7M7 17h4M14 16h3",LANTERNS:"M8 8h8l2 9H6zM9 8V5h6v3M12 5V2M12 11c-2 2-1 4 0 4s2-2 0-4M8 20h8",STAGE:"M5 21V4h11v17M2 21h20M8 9.5a1 1 0 1 0 .01 0M11 13l1.5-3 1.5 3zM19 8l1 2 2 .5-1.5 1.5.5 2-2-1-2 1",BILL:"M4 3h9v13H4zM11 8h9v13h-9zM7 7h3M7 10h2M14 12h3M14 15h3M14 18h2",TRAM_TWO:"M3 7h8v9H3zM13 7h8v9h-8zM11 12h2M2 19h20M5 7l2-4M3 11h8M13 11h8",CONDUCTOR:"M6 16c0-8 2-11 6-11s6 3 6 11zM4 16h16M10 19a2 2 0 0 0 4 0M12 5V3",BRIDGEKEEPER:"M2 18h4M18 18h4M6 18V8M18 18V8M6 17l5-8M18 17l-5-8M4 21c2-2 4 2 6 0s4 2 6 0 3 1 4 0",FERRY_LAMPS:"M3 14h18l-3 5H6zM7 14V9h8v5M11 9V4M11 4h4M17 11a1 1 0 1 0 .01 0M3 22c3-2 6 1 9 0s6 1 9-1",SHOULDER:"M8 7a2.5 2.5 0 1 0-.01 0M4 21v-8c0-4 8-4 8 0v8M12 13c3-2 6-1 6 1v7M16 9a2 2 0 1 0-.01 0M20 5c-2-2-1-3 0-2 1-1 2 0 0 2",HECKLER:"M3 10v4h4l7 5V5L7 10zM17 9c2 2 2 4 0 6M20 6c3 4 3 8 0 12",FAR_SHORE:"M3 5h12v9H3zM3 5l6 5 6-5M2 19c3-3 5 2 10 0s7 2 10-1M18 7v8M18 7l4 3-4 2",HAT:"M3 17c0 3 18 3 18 0M6 17c0-4 1-11 6-11s6 7 6 11M6.5 14c3 1.5 8 1.5 11 0M10 2.5a1 1 0 1 0 .01 0M15 3.5a1 1 0 1 0 .01 0",FIDDLE:"M5 19c-3-3 0-6 2-6 0-2 3-3 4-1s2 2 1 4c0 2-4 6-7 3zM10 14 19 5M17 4l3 3M7 6l12 13",HATCH:"M4 4h16v7H4zM2 11h20M4 11v9M20 11v9M9 11v-1a3 3 0 0 1 6 0v1M12 7V6",CHAIRS:"M6 11V7c0-3 12-3 12 0v4M4 18v-6a2 2 0 0 1 4 0v2h8v-2a2 2 0 0 1 4 0v6zM6 18v3M18 18v3",DRUM:"M4 10v7c0 4 16 4 16 0v-7M12 6.5c-5 0-8 1.5-8 3.5s3 3.5 8 3.5 8-1.5 8-3.5-3-3.5-8-3.5M5 12l4 7M19 12l-4 7M13 8 20 2",STREAMERS:"M4 4c5 0 1 5 6 5s1 5 6 5 1 6 5 6M12 3c4 0 2 4 6 4M3 12c4 0 2 5 6 5M5 21l2-1M19 12l2-1",FOG_LAMPS:"M9 10a4 4 0 1 0 6 0zM12 3v3M5 6l2 2M19 6l-2 2M2 17c3-2 5 2 8 0s5 2 8 0l3-1M4 21c3-2 5 2 8 0s5 2 7 0",FOGHORN:"M3 10h4l10-5v14L7 14H3zM7 14v5h3v-4M20 9c1.5 2 1.5 4 0 6",TENANTS:"M5 21V6h14v15M3 21h18M9 21v-5h6v5M9 9.5l2 2 4-4M8 3h8",SIT_IN:"M7 6a2 2 0 1 0 .01 0M17 6a2 2 0 1 0 .01 0M4 20c0-4 1-9 3-9s2 5 5 5M20 20c0-4-1-9-3-9s-2 5-5 5M3 20h18",SPARE_FUSE:"M3 6h12v5H3zM6 6v5M12 6v5M9 14h12v5H9zM12 14v5M18 14v5",CANDLES:"M6 21v-9h4v9M14 21v-6h4v6M4 21h16M8 9c-2-2 0-3 0-5 2 2 2 4 0 5M16 12c-2-2 0-3 0-5 2 2 2 4 0 5"},Ol=s=>Je[s],se={bend:"M3 19c4 0 5-3 5-7s1-7 4-7 4 3 4 7-1 7 2 7 3-3 3-5",tools:"M4 4h16v16H4zM8 8v4M8 14a1.5 1.5 0 1 0 .01 0M13 7l4 4M13 11l4-4M13 16h4",menu:"M4 7h16M4 12h16M4 17h16",photo:"M3 8h4l2-3h6l2 3h4v11H3zM8.5 13a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0",close:"M6 6l12 12M18 6 6 18",bolt:"M13 3 6 13h5l-1 8 7-11h-5z",coin:"M12 4a8 8 0 1 0 .01 0M12 8v8M9.5 12h5",move:"M12 3v18M3 12h18M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5",bin:"M5 7h14M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6",link:Je.RELAY,sun:Je.TAP,radio:"M3 9h18v11H3zM7 9l10-6M7 14.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M15.5 13h3M15.5 16h3",regular:"M12 9a3 3 0 1 0-.01 0M5 21c0-9 14-9 14 0z",star:"M12 3l2.6 6 6.4.5-4.9 4.2 1.5 6.3L12 16.6 6.4 20l1.5-6.3L3 9.5 9.4 9z",bridge:Je.BRIDGEKEEPER,sound:"M3 9.5v5h4l6 4.5V5L7 9.5zM16 9c2 2 2 4 0 6",mute:"M3 9.5v5h4l6 4.5V5L7 9.5zM16 10l5 5M21 10l-5 5",street:"M4 21 9 4M20 21 15 4M12 5v2M12 10v3M12 16v4",ranks:"M4 20h4v-5H4zM10 20h4v-9h-4zM16 20h4V6h-4z",charter:"M12 21v-6M12 15c-6 0-7-3-7-6M12 15c6 0 7-3 7-6M12 15V6M12 6a1.5 1.5 0 1 0-.01 0M5 9a1.5 1.5 0 1 0-.01 0M19 9a1.5 1.5 0 1 0-.01 0",drawers:{Torch:Je.RIBBON,Gas:Je.ARGON_GAS,People:Je.FRIEND,Shops:Je.MARKET,Crew:Je.LADDER,Grid:Je.FUSES,City:Je.BRAKES,Street:Je.DRUM},busker:Je.FIDDLE,parade:Je.DRUM,counter:Je.HATCH,lounge:Je.CHAIRS,fuse:Je.FUSES,more:"M6 9l6 6 6-6",wants:["M4 11h16c0 5-3 8-8 8s-8-3-8-8M9 8c-1.5-2 1-3 0-5M14 8c-1.5-2 1-3 0-5","M9 18a2.5 2 0 1 1-.01-.5V6l10-2v11M19 15.5a2.5 2 0 1 1-.01-.5","M15 3a9 9 0 1 0 6 13A8 8 0 0 1 15 3"]},ae=(s,t="")=>`<svg viewBox="0 0 24 24" class="${t}" aria-hidden="true"><path d="${s}"/></svg>`;function sr(s,t=""){let e="";for(let i=0;i<64;i++)e+=(i?"L":"M")+(50+s[i*2]*84).toFixed(1)+" "+(50-s[i*2+1]*84).toFixed(1);return`<svg viewBox="0 0 100 100" class="${t}" aria-hidden="true"><path d="${e}"/></svg>`}var In=["Fish","Moon","Star","Bowl","Heart","Wave","Bird","Shoe","Cup","Cat","Flower","Umbrella","Key","Bolt","Spiral","Crown","House","Note","Arrow","Boat","Glass","Eye","Butterfly","Ring"],je=[{name:"Neon",says:"hungry",color:"#ff3d74"},{name:"Gold",says:"dancing",color:"#ffb02e"},{name:"Argon",says:"calm",color:"#4aa8ff"},{name:"Rose",says:"hungry or calm",color:"#ff62b4"},{name:"Ember",says:"hungry or dancing",color:"#ff7a33"},{name:"Tide",says:"dancing or calm",color:"#3fe6a8"},{name:"Violet",says:"everyone, for nothing",color:"#a274ff"}],_f=["Dark","Noodle bar","Dance hall","Tea room","Supper club","Cook-out","Bathhouse","Lookout"],Mf=["shut","just open","busy","two storeys","roof garden"],Qi=[{name:"Harrow Street",rule:"People walk towards light they like. Hang it where you want them to go."},{name:"Lantern Arcade",rule:"Rain cuts how far a sign is seen. Under the arcade roof it stays dry."},{name:"Theatre Mile",rule:"Shows let out all at once. A crowd that size needs somewhere to go."},{name:"Tramway Cross",rule:"Trams carry people between stops. Light the far end of the line."},{name:"The Docks",rule:"Open the bridges and the ferry can land. Close them and people can cross."},{name:"Paragon Square",rule:"Halcyon\u2019s white boards hold people still. Two bright signs close by will break one."},{name:"Cinder Row",rule:"The grid sags every few minutes. Watch what happens when the street is full."},{name:"The Whole City",rule:"One sign across every roof. It lights where people are standing."}],bf={1:()=>"Bend a sign and light it",2:s=>`Wake ${s} shops`,3:s=>s===1?"Give someone a full night: food, dancing, a rest":`Give ${s} people a full night: food, dancing, a rest`,4:s=>`Get one person to make ${s} stops in a walk`,5:(s,t)=>`Buy ${t}`,6:s=>`Join ${s} signs into a chase`,7:s=>s===1?"Break a white board\u2019s grip":`Break ${s} white boards`,8:s=>s===1?"Keep the street lit through a brownout":`Come through ${s} brownouts`,9:s=>s===1?"Land a ferry":`Land ${s} ferries`,10:s=>`Light ${s} lengths of the great sign`,11:s=>`Get ${s} shops busy enough to grow upstairs`,12:s=>s===1?"Bend what a shopkeeper asks for":`Answer ${s} shopkeepers`,13:s=>`Carry ${s} people by tram`,14:s=>`Have ${s} people stop to hear the busker`,15:s=>`Fit out ${s} shops as counters or lounges`,16:s=>`March ${s} people through a parade`,17:s=>`Give ${s} people a full night in the fog`,18:s=>`Go ${s} seconds without losing a corner to Halcyon`,19:s=>`Give ${s} people a full night during a brownout`,20:s=>`Get ${s} shops to build a second storey`},kl={1:"Drag along the chalk in one go. Wobbly is fine.",2:"Three people at the door will roll a shutter up.",3:"Neon, then gold, then blue, along the way people walk.",4:"Nobody gets tired running along a chase. Make it long, or make two.",5:"It\u2019s on the tool board.",6:"Pick a sign, choose Join, then pick the next one.",7:"Hang two signs within five tiles of the board.",8:"People make power by walking. Fill the street.",9:"Raise the bridge when the ferry is waiting.",10:"Bring a crowd to each support and hold it there.",11:"Shops grow with every customer. Steady trade beats a rush.",12:"The shop with the chalk picture over it is asking.",13:"Hang a sign by the stop you want them to get off at.",14:"Tap a sign on a busy corner, then Busker here. Move them as often as you like.",15:"Tap a busy shop. A counter is quick and cheap. A lounge is slow, and pays.",16:"Tap a sign in a chase of three or more, then Parade.",17:"Fog hides every colour but gold. Hang gold at the far end of each street.",18:"Halcyon rents any corner nobody has stopped at. Move the quiet signs, or feed them.",19:"Choose which colour keeps its fuse, under the power bar. Give it enough signs to last.",20:"Steady custom does it. Crowded shops with bright signs grow fastest."},Th=["Food","Dancing","Rest"],Ah=[{name:"Counter",says:"Quick. People pay a little less each."},{name:"Lounge",says:"Slow. People pay half as much again, and leave rested."}],Rh={2:"A parade needs a chase of three signs or more.",3:"The drummer is getting their breath back.",4:"There\u2019s nobody near enough to fall in."},Bl={owl:"The Night Owl",dot:"Dot",mum:"Mum\u2019s tape",abel:"Abel, noodles",ines:"In\xE9s, dance hall",maud:"Maud, tea room",rep:"Halcyon Outdoor",skip:"The ferry"},rr={start:["owl","Twenty past nine on Harrow Street. This is the Night Owl, talking to nobody. Same as every night for eleven years."],lit:["owl","Hold on. Is that a light?"],under:["owl","There\u2019s somebody under it. There\u2019s somebody out."],open:["abel","I only came down to see what the noise was. Suppose I could put some water on."],h1:["dot","It was Mum\u2019s shop. I\u2019m only here to empty it. I\u2019ll just use up the glass first."],gold:["ines","Gold? Oh, I know what gold\u2019s for. Mind the floor. It hasn\u2019t been danced on since I was thirty."],h2:["owl","They\u2019re fed, and they\u2019re dancing. Would somebody give those poor people somewhere to sit down?"],calm:["maud","I\u2019ve had the same kettle on for eleven years, dear. It\u2019s about ready."],h3:["owl","That\u2019s one whole side of the street. There\u2019s enough light in this booth to see my hands."],h4:["owl","A full night. Supper, a dance, and a sit down. I\u2019d forgotten people did all three."],h5:["owl","Harrow Street is open. I\u2019d like to say that again. Harrow Street is open."],tape1:["mum","Dot. If you\u2019re hearing this, you\u2019ve found the good torch. The glass goes where your hand goes. So mind where your hand goes."],a1:["owl","It\u2019s raining on Lantern Arcade. I only mention it because there\u2019s somebody there to get wet."],a2:["dot","I put a note in the window saying I was closed. They can read it now. That\u2019s the trouble."],a3:["abel","My nephew\u2019s taking the corner unit. He can\u2019t cook. You\u2019d better hang him something good."],a4:["owl","You can hear them from up here. Eleven years I\u2019ve been playing records to cover the quiet."],a5:["dot","There\u2019s a dark bit two streets over. Just that bit. Then I\u2019ll pack."],b1:["owl","Somebody\u2019s turned up with a fiddle. Eleven years in the case. Find them a corner, would you?"],b2:["maud","I came out for milk, dear. I\u2019ve been standing here an hour. I\u2019d forgotten the second verse."],tape2:["mum","Never bend for the building, love. Bend for whoever is walking past it with their head down."],t1:["owl","Theatre Mile. The last show here was called off for lack of a second person."],t2:["ines","Give them one light to follow, and they\u2019ll follow it. Give them five in a row, and they\u2019ll run."],t3:["owl","I watched one lad make seven stops tonight. Seven. I had to have a lie down."],t4:["dot","The meter\u2019s wrong. I\u2019ve hung twice as many signs, and it says there\u2019s more left than when I started."],t5:["owl","Curtain\u2019s up. House is full. Somebody\u2019s selling oranges."],f1:["maud","Do you want them in and out, dear, or do you want them to stay? You can\u2019t have both in one room."],f2:["abel","No chairs. In, soup, out. My mother would have had something to say about it. Mostly how much money it makes."],tape3:["mum","Thirty years I\u2019ve been up a ladder on these streets. Folk think I put the lights up. I only ever pointed them out."],c1:["owl","The trams are running. Nobody\u2019s paid them in eleven years. They say they were just waiting for a fare."],c2:["maud","That\u2019s my sister, getting off at the cross. She lives four streets away. I haven\u2019t seen her since the lights went."],c3:["dot","I told the buyer I needed another week."],c4:["owl","It\u2019s quarter to two in the morning and there\u2019s a queue. I\u2019ve missed queues."],c5:["dot","I told the buyer no."],g1:["ines","They\u2019re walking in a line already. All it wants is somebody at the front. Let me."],g2:["owl","A parade. Right past my window. I waved. Somebody waved back."],tape4:["mum","The first one you ever bent is over my bed. It\u2019s terrible. I say goodnight to it."],d1:["skip","Harrow side, this is the ferry. We saw a light. We\u2019d stopped looking, to be honest with you."],d2:["owl","That\u2019s the far shore, on the radio. They\u2019ve a radio. All this time, they\u2019ve had a radio."],d3:["skip","Forty aboard, and they\u2019ve all got their good coats on. Where do you want them?"],d4:["dot","Every boat that lands, there\u2019s more in the grid. That isn\u2019t how a grid works."],d5:["owl","The Docks are open. It smells of fish and somebody\u2019s perfume. Best night of my life, and I\u2019m stuck in a box."],k1:["skip","Fog\u2019s down. We can see the yellow ones from out here. The rest might as well be off."],k2:["dot","Mum had one gold sign on every corner. I thought she just liked gold."],tape5:["mum","Your gran used to say a street\u2019s like a stove. You don\u2019t ask who lit it. You just keep putting something on."],p1:["rep","Halcyon Outdoor is delighted to be lighting your community. Please remain where you are."],p2:["owl","It is very bright, that billboard. But nobody under it is talking."],p3:["rep","We have noticed a decline in dwell time. Kindly stop giving people somewhere else to go."],p4:["abel","I stood in front of that white thing for an hour. Couldn\u2019t tell you what it was selling. Then I smelled my own soup."],p5:["rep","Halcyon Outdoor is withdrawing from this area. Our boards have no power left. We do not know where it went."],l1:["rep","Halcyon Outdoor will be pleased to rent any corner that nobody is using. Our staff will be watching the quiet ones."],l2:["maud","The billboard people wanted my window. I told them it was taken, dear. All six tables."],tape6:["mum","They\u2019ll tell you the lights went out and the people went home. I was there, Dot. I was up the ladder. It was the other way about."],r1:["owl","This is Cinder Row, where the old grid comes up out of the ground. Mind the lamps."],r2:["owl","I\u2019ve got the old meter book here. The needle didn\u2019t drop the night the power failed. It dropped the winter everyone stayed in."],r3:["dot","So we\u2019re not using it up."],r4:["owl","They\u2019re making it, Dot. With their feet. They always were. Nothing broke. We just stopped going out."],r5:["dot","Then I know how big to build the next one."],s1:["owl","There\u2019s a fuse board behind the machine hall. Three circuits, and only ever enough for one. Choose, and they\u2019ll follow it."],s2:["ines","The whole street went dark except the gold. So we danced. What else would you do?"],tape7:["mum","You\u2019ll want to stop when it\u2019s good enough. Don\u2019t. Stop when it\u2019s light out."],w1:["dot","It\u2019s the first thing I bent. The one from the first night. I\u2019m going to put it over the whole city."],w2:["skip","We can see the frame from here. The whole shore\u2019s out on the wall with blankets."],w3:["ines","You need them standing under it? Give me a drum and ten minutes."],w4:["owl","I would like somebody to come and fetch me. I haven\u2019t been outside in eleven years. I\u2019d like to see it."],w5:["dot","That\u2019s all of it. Everybody\u2019s out. Somebody get the Owl a coat."],sky:["owl","Oh. Oh, look at that. It\u2019s got a wobble in it. It\u2019s perfect."],boats:["skip","Far shore, to anyone listening. We\u2019re coming over. All of us."],dawn:["owl","That\u2019s the sun. And they\u2019re all still here."],off:["dot","Go on, then. We don\u2019t need it now."],end:["owl","This was the Night Owl. I\u2019m going out."],n1:["owl","There\u2019s always another dark street. Pick a number."],n2:["owl","That\u2019s that one lit. They\u2019ll be talking about it all morning."],storm:["owl","Bit of weather coming in. Wipe your signs."],sag:["owl","The grid\u2019s going down. Keep them walking."],away:["owl","You\u2019re back. I kept an eye on things. I\u2019ve had practice."]},Ch=[{arrive:[],steps:["h1","h2",null,"h3","h5"]},{arrive:["tape1","a1"],steps:[["a2","a3"],null,"a4","b1","b2",null,"a5"]},{arrive:["tape2","t1"],steps:["t2",null,"t3",["t4","f1"],"f2",null,"t5"]},{arrive:["tape3","c1"],steps:["c2","c3","c4","g1","g2",null,"c5"]},{arrive:["tape4","d1"],steps:[["d2","d3"],"d4",null,"k1","k2",null,"d5"]},{arrive:["tape5","p1"],steps:["p2","p3","p4","l1","l2",null,"p5"]},{arrive:["tape6","r1"],steps:["r2",["r3","r4"],null,"s1","s2",null,"r5"]},{arrive:["tape7","w1"],steps:["w2",null,"w3",null,"w4",null,"w5"]}],Ph=[{name:"No Grid",rule:"Twelve watts. The rest comes from people\u2019s feet."},{name:"Six Signs",rule:"You may hang six signs, and no more."},{name:"Downpour",rule:"It doesn\u2019t stop raining."},{name:"White Nights",rule:"Every third hook is a Halcyon board."},{name:"Rush Hour",rule:"Twice the crowd, half the patience, and a grid that sags."},{name:"Eleven Years",rule:"No grid, no let-up in the rain, and a theatre to fill."}],mx=[""," thousand"," million"," billion"," trillion"," quadrillion"],gx=["","k","m","bn","tn","qd"];function ye(s,t){if(!Number.isFinite(s))return"0";if(s<100)return s<10&&s%1>.05?s.toFixed(1):String(Math.floor(s));if(s<1e4)return Math.floor(s).toLocaleString("en-GB");let e=0;for(;s>=1e3&&e<5;)s/=1e3,e++;return(s<10?s.toFixed(2):s<100?s.toFixed(1):s.toFixed(0))+(t?mx:gx)[e]}var Sf=s=>s<90?`${Math.max(1,Math.round(s))} s`:s<5400?`${Math.round(s/60)} min`:`${(s/3600).toFixed(1)} h`,wf=[["Pull",s=>s.toFixed(1)],["Seen from",s=>`${s.toFixed(1)} tiles`],["Power drawn",s=>`${s.toFixed(0)} W`],["Power made",s=>`${s.toFixed(0)} W`],["Arrivals",s=>`${s.toFixed(0)} a minute`],["Stops each",s=>s.toFixed(0)],["Seats",s=>s.toFixed(0)],["Walking pace",s=>`${Math.round(s*100)}%`],["Arm bends every",s=>`${s.toFixed(0)} s`],["Next glass",s=>ye(s)],["Room on the street",s=>s.toFixed(0)],["Regulars when you move",s=>s.toFixed(0)],["Tube length",s=>s.toFixed(1)],["Pay per stop",s=>ye(s)]];var Ef=4,vx=[0,3,8,4,2,1,5,17,16,9,6,11],Hl=class{constructor(t){this.game=t,this.state="idle",this.shape=0,this.gas=0,this.target=-1,this.slot=-1,this.how="",this.t=0,this.along=0,this.miss=0,this.beat=0,this.eyes=new P}get city(){return this.game.city}enter(t=-1){let e=this.city;if(this.reset(),this.target=t,t>=0&&e.want_hook===t+1&&e.call("can_fill",e.want_gas))this.gas=e.want_gas,this.choose(e.want_shape);else{if(t>=0){let i=e.call("missing_gas",t);e.call("can_fill",i)&&(this.gas=i)}this.choose(this.suggest(this.gas))}}patterns(){return[...Array(U.SHAPES).keys()].filter(t=>this.fits(t))}fits(t){return this.city.has(U.LONG)||![10,22].includes(t)}suggest(t){let e=this.city,i=[1,2,4,5,3,6,7][t],n=a=>{let o=e.pure("shape_kind",a);return o===3||i&1<<o},r=[...vx,...this.patterns()].filter(a=>this.fits(a)&&n(a));return r.find(a=>!e.shapes[a])??r[e.bends%r.length]}choose(t){this.state==="idle"&&(this.shape=t,this.game.world.bench.setGhost(t<0?null:this.city.outline(t)),this.path=t<0?null:this.city.outline(t),this.game.hud.stale=!0)}fill(t){this.city.call("can_fill",t)&&(this.gas=t,this.state==="sealed"?(this.city.call("fill",this.slot,t),this.fade=.3,this.game.sound.play("gas",{rate:1+t*.05})):this.game.sound.play("tick"),this.game.hud.stale=!0)}reset(){this.city.bending&&(this.city.bending=0),this.city.dots=0,this.state="idle",this.how="",this.slot=-1,this.along=0,this.t=0;let t=this.game.world;t.view.done=0,t.view.tube=null,t.view.slot=-1,t.view.pose="",t.bench.readTube(this.city),this.game.sound.torch(0,0),this.game.hud.stale=!0}ready(){if(this.state!=="idle")return!1;let t=this.city;for(let e=0;e<t.call("rack_room");e++)if(!t.rack[e].on)return!0;return this.game.hud.toast("The rack is full. Hang one of these first."),this.game.go("street"),!1}begin(t,e,i){this.ready()&&(this.how=t,this.state="bending",this.t=0,this.along=0,this.miss=0,this.beat=0,this.near=0,this.hits=0,t==="guide"?this.city.call("guide_aim",this.shape,0,0):this.city.call("bend_start",e,i),this.aim=[e??0,i??0],this.game.sound.play("ignite"),this.game.hud.stale=!0)}down(t,e,i){if(this.state==="sealed")return this.throw();if(this.state==="bending"){this.how==="follow"?this.finish():this.how==="guide"&&this.press();return}if(!(this.state!=="idle"||Math.abs(t)>1.95||Math.abs(e)>1.4)){if(this.game.settings.bend==="guide"&&this.shape>=0)return this.begin("guide");this.touch=i,this.begin("hand",t,e),this.at=performance.now()}}move(t,e){this.state==="bending"&&(this.how==="hand"||this.how==="follow")&&(this.aim=[t,e],this.city.call("bend_aim",t,e))}up(){if(!(this.state!=="bending"||this.how!=="hand")){if(performance.now()-this.at<260&&this.city.run<.3){if(!this.touch){this.how="follow",this.game.hud.stale=!0;return}if(this.shape>=0){this.reset(),this.begin("guide");return}}this.finish()}}press(){if(this.state==="idle")this.shape<0?this.begin("steer",this.cursor?.[0]??-1,this.cursor?.[1]??0):this.begin("guide");else if(this.state==="bending"&&this.how==="guide"){let t=(Math.round(this.along*U.BENDS-.5)+.5)/U.BENDS,e=Math.abs(this.along-t)*Ef,i=Math.round(t*U.BENDS-.5);if(i<this.beat||i>=U.BENDS)return;this.beat=i+1,this.miss=this.game.settings.easy?0:Math.min(1,Math.max(0,(e-.1)/.15)),this.miss<.4&&this.hits++,this.game.sound.play(this.miss<.4?"bend":"creak",{rate:[1,1.122,1.26,1.498,1.682,2,2.245,2.52][i]}),this.game.hud.beatHit(this.miss<.4)}else this.state==="bending"?this.finish():this.state==="sealed"&&this.throw()}steer(t,e){return this.state!=="bending"||this.how!=="steer"?!1:(this.aim=[Math.max(-1.7,Math.min(1.7,this.aim[0]+t)),Math.max(-1.1,Math.min(1.1,this.aim[1]+e))],this.city.call("bend_aim",...this.aim),!0)}finish(){if(this.state!=="bending")return;let t=this.city,e=t.call("bend_clean"),i=t.bends===0,n=t.call("seal",this.gas),r=this.game;if(r.sound.torch(0,0),n===0){this.reset(),r.sound.play("creak"),r.hud.toast("Too short to hold gas. Keep going round.");return}if(n===99)return this.reset(),r.hud.toast("The rack is full. Hang one of these first."),r.go("street");this.slot=n-1,this.state="sealed",this.t=0,this.fade=0,this.first=i,this.clean=e,r.world.signs.syncStrokes(t),r.world.view.slot=this.slot,r.sound.play("seal");let a=t.rack[this.slot];r.hud.verdict(a.shape?In[a.shape-1]:"Your own",e),r.hud.stale=!0}throw(){this.state!=="sealed"||this.t<.25||(this.state="lit",this.t=0,this.game.sound.play("switch"),this.game.sound.play("strike",{wait:.08,gas:this.gas}),this.game.world.view.pose="switch",this.game.hud.stale=!0)}update(t){let e=this.city,i=this.game.world,n=i.view;if(this.t+=t,n.ghost=this.game.where==="bench"&&this.shape>=0&&(this.state==="idle"||this.state==="bending"),this.state==="bending"){this.how==="guide"&&(this.along+=t/Ef,Math.floor(this.along*U.BENDS+.28)>this.beat&&this.along*U.BENDS-.5>this.beat+.45&&(this.beat++,this.miss=this.game.settings.easy?0:.75,this.miss&&this.game.hud.beatHit(!1)),e.call("guide_aim",this.shape,Math.min(1,this.along),this.miss));let a=e.call("bend_step",Math.min(.05,t));if(this.game.sound.torch(1,e.heat),this.path&&this.trace(),n.done=this.how==="guide"?Math.min(1,this.along):this.near/63,e.kinks>(this.kinks??0)&&this.game.sound.play("crack",{gain:.5}),this.kinks=e.kinks,Math.random()<t*22*e.heat){let o=i.bench.world(e.tip_x,e.tip_y);i.sparks.burst(o.x,o.y,o.z,1,[1.6,.8,.3],.8,{size:.006,streak:.02,life:.3})}(!a||this.along>1.06)&&this.finish()}else if(this.state==="sealed"){let a=i.bench.tube.material.uniforms,o=Ye(this.gas);this.fade=Math.min(1,this.t/.7),a.uFill.value=this.fade,a.uGas.value.set(...o),a.uLit.value=0,n.tube=!0,this.wasT<.1&&this.t>=.1&&this.game.sound.play("gas",{rate:1+this.gas*.05})}else if(this.state==="lit"){let a=i.bench.tube.material.uniforms,o=this.t,l=this.game.settings.steady;a.uFill.value=1;let c=a.uLit.value=l?Math.min(1,o*2.5):o<.22?Math.sin(o/.22*Math.PI)*.5:o<.4?.05:o<.66?.05+Math.sin((o-.4)/.26*Math.PI)*.7:Math.min(1,.2+(o-.66)*3),h=Ye(this.gas),u=i.bench.group.position;i.extra=[u.x,u.y+1.6,u.z+.5,9,...h.map(d=>d*5*c),1.2],o>1.35&&this.leave()}if(this.wasT=this.t,this.state==="idle"){let a=i.bench.tube.material.uniforms;a.uFill.value=0,a.uLit.value=0}this.state!=="lit"&&(i.extra=null);let r=i.bench.group.position;n.look=this.state!=="lit"?null:this.t<.75?this.eyes.set(r.x+.15,r.y+2.25,r.z+.7):this.eyes.set(r.x+.1,r.y+2,r.z+4),n.aim=this.state==="sealed"||this.state==="lit"?[-1.62,.98]:null}trace(){let t=this.path,e=this.city,i=this.near,n=1e9;for(let r=this.near;r<Math.min(64,this.near+7);r++){let a=Math.hypot(t[r*2]*1.9-e.tip_x,t[r*2+1]*1.9-e.tip_y);a<n&&(n=a,i=r)}n<.28&&(this.near=i)}leave(){let t=this.game,e=this.slot,i=this.first,n=this.target;i&&(n=t.outside.best(),t.watch(n)),this.reset(),n>=0&&t.city.coins>=t.city.call("glass_cost")?(t.go("street"),t.outside.hang(e,n)):(t.go("street"),t.outside.take(e)),this.target=-1}},ar=s=>je[s].color;var Gl=s=>{let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstChild},xx=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),yx="https://buymeacoffee.com/nearbycoder",_x="https://github.com/nearbycoder/open-late",zl=s=>Math.floor(s/12),Vl=class{constructor(t,e){this.game=t,this.root=e,this.panel=null,this.tab=0,this.chosen=-1,this.page="settings",this.pickHook=-1,this.stale=!0,this.clock=0,this.shown={},this.pool=[],this.pins=new Map,e.innerHTML=`
      <div class="pins" aria-hidden="true"></div><div class="floats" aria-hidden="true"></div>
      <header>
        <button class="till" data-do="more" aria-expanded="false">
          <span class="coins">${ae(se.coin)}<b data-k="coins">0</b><em data-k="income"></em>${ae(se.more,"chevron")}</span>
          <span class="power" data-k="powerbox">${ae(se.bolt)}<span class="bar"><i data-k="draw"></i></span><span data-k="watts"></span></span>
          <span class="aim"><span data-k="ask"></span><span class="bar"><i data-k="askbar"></i></span></span>
        </button>
        <p class="hint" data-k="hint"></p>
        <section class="more" data-k="more" aria-label="More about the street" hidden></section>
        <div class="fuse" role="group" aria-label="Which colour keeps its light in a brownout" data-k="fusebox" hidden>${ae(se.fuse)}${je.slice(0,3).map((i,n)=>`<button data-do="fuse" data-n="${n}" style="--c:${i.color}" aria-label="${Th[n]}">${ae(se.wants[n])}</button>`).join("")}</div>
        <p class="weather" data-k="weather" hidden></p>
        <button class="go" data-do="move" data-k="movebtn" hidden></button>
      </header>
      <p class="unseen" data-k="told" aria-live="polite"></p>
      <nav class="corner" aria-label="Game">
        <button data-do="photo" aria-label="Photo mode">${ae(se.photo)}</button><button data-do="mute" aria-label="Sound" data-k="mutebtn">${ae(se.sound)}</button><button data-do="menu" aria-label="Menu">${ae(se.menu)}</button>
      </nav>
      <p class="radio" role="status" aria-live="polite" hidden>${ae(se.radio)}<span><b></b><q></q></span></p>
      <p class="verdict" aria-live="polite" hidden></p>
      <div class="beat" hidden aria-hidden="true"><i></i></div>
      <div class="toasts" role="status" aria-live="polite"></div>
      <div class="dock"></div>
      <aside class="card" aria-label="Sign" hidden></aside>
      <aside class="panel tools" role="dialog" aria-label="Tool board" hidden></aside>
      <aside class="panel menu" role="dialog" aria-label="Menu" hidden></aside>
      <div class="curtain" aria-live="assertive"><h1></h1><p></p></div>`,this.el={};for(let i of e.querySelectorAll("[data-k]"))this.el[i.dataset.k]=i;for(let i of["radio","verdict","beat","toasts","dock","card","tools","menu","curtain","pins","floats","corner","till"])this[i+"El"]=e.querySelector("."+i);e.addEventListener("click",i=>{let n=i.target.closest("[data-do]");n&&!n.disabled&&(this.game.sound.unlock(),this.act(n.dataset.do,n.dataset.n===void 0?void 0:Number(n.dataset.n),n))}),e.addEventListener("input",i=>{let n=i.target.dataset.set;n&&this.game.set(n,i.target.type==="checkbox"?i.target.checked:i.target.type==="range"?Number(i.target.value):i.target.value)}),e.addEventListener("pointerover",i=>{let n=i.target.closest?.("[data-peek]");n&&i.pointerType==="mouse"&&(this.game.outside.over=Number(n.dataset.peek))})}text(t,e){this.shown[t]!==e&&(this.shown[t]=e,this.el[t].textContent=e)}html(t,e){this.shown[t]!==e&&(this.shown[t]=e,this.el[t].innerHTML=e)}width(t,e){let i=Math.round(Math.max(0,Math.min(1,e))*200)/2;this.shown[t]!==i&&(this.shown[t]=i,this.el[t].style.width=i+"%")}hide(t,e){t.hidden!==e&&(t.hidden=e)}act(t,e,i){let n=this.game,r=n.city,a=n.outside;({more:()=>{this.opened=!this.opened,n.sound.play("tick"),this.stale=!0},fuse:()=>{r.call("fuse",e)&&(n.sound.play("switch",{gain:.7}),this.stale=!0)},busker:()=>this.busker(e),parade:()=>this.parade(e),fit:()=>this.fit(this.pickHook,e),photo:()=>this.photo(!n.photo),mute:()=>this.mute(),menu:()=>this.toggle("menu"),tools:()=>this.toggle("tools"),close:()=>this.close(),bench:()=>n.toggleBench(),street:()=>n.go("street"),rack:()=>this.rack(e),scrap:()=>{r.call("scrap",e),a.clear(),n.sound.play("crack",{gain:.5}),this.stale=!0},shape:()=>{n.bending.choose(e),n.sound.play("tick")},gas:()=>n.bending.fill(e),press:()=>n.bending.press(),redo:()=>{let l=n.bending.slot;n.bending.reset(),l>=0&&r.call("scrap",l),n.sound.play("crack",{gain:.4})},bridge:()=>n.bridge(),move:()=>r.district===7?n.skyline():n.moveOn(),off:()=>n.lightsOut(),done:()=>{a.clear(),this.stale=!0},tab:()=>{this.tab=e,this.chosen=-1,n.sound.play("tick"),this.draw(!0)},tool:()=>this.pick(e,i),buy:()=>this.buy(e),swap:()=>this.swap(e),rank:()=>{r.call("buy_rank",e)?(n.sound.play("buy"),this.draw(!0)):n.sound.play("no")},plan:()=>{r.call("build",e)&&(n.sound.play("buy"),n.world.signs.syncStrokes(r),this.draw(!0))},node:()=>{r.call("buy_node",e)?(n.sound.play("buy"),n.world.signs.syncStrokes(r),this.draw(!0)):n.sound.play("no")},page:()=>{this.page=i.dataset.p,this.draw(!0)},play:()=>{n.radio.hush(),n.radio.say(i.dataset.p,{again:!0})},night:()=>n.startNight(e,Number(this.menuEl.querySelector("[name=number]")?.value)||1),visit:()=>n.revisit(e),export:()=>this.exportSave(),import:()=>this.importSave(),reset:()=>{this.sure?n.reset():(this.sure=!0,i.textContent="Tap again to clear everything")},copy:()=>this.exportSave(!0),cmove:()=>a.start("move",e),clink:()=>a.start("link",e),cdrop:()=>{r.call("drop",e)&&(n.sound.play("crack",{gain:.5}),n.world.puff(e,[.8,.8,1]),a.clear())},cbend:()=>n.bendFor(e),chang:()=>a.hang(Number(i.dataset.s),e),cgas:()=>this.regas(this.pickHook,e),cbright:()=>{r.call("bright",this.pickHook,e),n.sound.play("tick"),this.card(this.pickHook)},cstamp:()=>{r.call("keep",e,Number(i.dataset.s))&&(this.toast("Kept as a signature."),n.world.signs.syncStrokes(r),this.stale=!0)},arm:()=>{r.arm_on=r.arm_on?0:1,this.draw(!0)},crew:()=>{r.crew_on=r.crew_on?0:1,this.draw(!0)},press_stamp:()=>this.press(e)})[t]?.()}update(t){this.clock-=t;let e=this.game,i=e.city;if(this.floatsTick(t),this.pinsTick(),this.verdictFor>0&&(this.verdictFor-=t)<=0&&this.hide(this.verdictEl,!0),this.beatTick(),this.clock>0&&!this.stale)return;this.clock=.1,this.text("coins",ye(i.coins)),this.text("income",i.income>.05?`+${ye(i.income*60)} a minute`:"");let n=i.demand>i.supply*1.005;this.width("draw",i.demand/Math.max(1,i.supply)),this.text("watts",n?`needs ${Math.round(i.demand)}, has ${Math.round(i.supply)} W`:`${Math.round(i.demand)} of ${Math.round(i.supply)} W used`),this.el.powerbox.classList.toggle("low",n),this.el.powerbox.classList.toggle("near",!n&&i.demand>i.supply*.85),this.el.powerbox.classList.toggle("sag",i.sag>.2);let r=i.mode!==1&&i.call("habit",U.FUSEBOARD);this.hide(this.el.fusebox,!r),r&&this.shown.fuse!==i.fuse&&(this.shown.fuse=i.fuse,this.el.fusebox.querySelectorAll("button").forEach((l,c)=>{l.classList.toggle("on",c===i.fuse),l.setAttribute("aria-pressed",c===i.fuse)}));let a=i.mode===1?"":i.sag>.3?r?`Brownout. ${Th[i.fuse]} keeps its light.`:"Brownout. Every sign is dimmer.":i.fog>=.4?"Fog. Only gold carries.":"";this.hide(this.el.weather,!a),this.text("weather",a),this.goal();let o=this.key();(o!==this.lastKey||this.stale)&&(this.lastKey=o,this.dock(),this.panel&&this.draw(),this.pickHook>=0&&this.card(this.pickHook)),this.stale=!1,document.body.dataset.where=e.where}key(){let t=this.game.city,e=this.game.bending,i=`${this.game.where}${e.state}${e.how}${e.shape}${e.gas}${this.game.outside.hand}${this.game.outside.doing?.what}${this.game.outside.doing?.from}|${t.district}${t.mode}${t.ready}${t.build}${t.regulars}${t.bridge_up}${t.want_hook}|`;for(let r=0;r<U.RACK;r++)i+=t.rack[r].on?t.rack[r].gas:"-";if(i+=t.coins>=t.call("glass_cost")?"y":"n",this.pickHook>=0){let r=t.hooks[this.pickHook],a=t.signs[this.pickHook];i+=`${r.level}${r.inside}${a.on}${a.gas}${a.bright}${a.visits}${r.trade}${r.fit}${a.link}${t.busker}${Math.ceil(t.parade_rest/5)}${t.call("habit",U.FITTINGS)&&t.coins>=t.call("fit_cost")}${r.level>1}`}let n=0;for(let r=0;r<U.TOOLS;r++){let a=t.call("tool_state",r);a===0&&n++,this.panel==="tools"&&(i+=a)}if(this.readyCount=n,this.panel==="tools")for(let r=0;r<5;r++)i+=t.coins>=t.call("rank_price",r)?1:0;return i+n}goal(){let t=this.game,e=t.city,i=Qi[e.district],n=this.el.movebtn,r=i.name,a="",o=0,l="",c="",h=(p,f)=>{n.dataset.do=p,c=f};if(e.mode===3){let p=Ph[e.step],f=e.pure("night_goal",e.step);r=`${p.name}, night ${e.plan_number}`,a=e.ready?"Lit. Stay as long as you like.":`${e.nights} of ${f} full nights`,o=e.nights/f,l=p.rule}else if(e.mode===1){r="The Whole City";let p=e.dawn>=U.DAWN_LENGTH;a=p?"The sun is up, and everybody is still outside.":"It\u2019s lit.",o=e.dawn/U.DAWN_LENGTH,p&&h("off","Switch it off")}else if(e.mode===2)a="Open late.",o=1,l="Any district, or a new night, from the menu.";else if(e.ready)o=1,e.district===7?(a="Every length is lit. They\u2019re all watching.",h("move","Throw the big switch")):(a=`${i.name} is open.`,l=`${e.call("regulars_due")} regulars will come with you. ${e.call("regulars_next").toLocaleString("en-GB")} more full nights would make it ${e.call("regulars_due")+1}.`,h("move",`Take the bench to ${Qi[e.district+1].name}`));else{let p=e.call("ask_kind",e.step),f=e.call("ask_count",e.step),x=p===5?e.has(f)?1:0:e.call("progress",e.step),m=p===5?1:f;a=bf[p](f.toLocaleString("en-GB"),zi[f]?.name)+(m>1?` \xB7 ${Math.min(x,m).toLocaleString("en-GB")}`:""),o=p===5&&!x?e.coins/e.pure("tool_price",f):x/m,l=p===1&&t.device==="keys"?"Press Enter, then again on each beat.":p===1&&t.device==="pad"?"Press the lower button, then again on each beat.":p===5?`It\u2019s in ${ys[zl(f)].name} on the tool board: ${ye(e.pure("tool_price",f))}.`:this.advice(p)}let u=`${e.mode} ${e.district} ${e.step} ${e.ready}`;u!==this.step&&(this.step=u,this.fresh=14,this.text("told",`${r}. ${a} ${l}`)),this.fresh-=.1,this.text("ask",a),this.width("askbar",o);let d=this.opened||e.mode===0&&e.district===0&&e.step<2||this.fresh>0||e.share<.9||e.ready&&e.mode===0;this.text("hint",l),this.hide(this.el.hint,!d||!l),this.hide(n,!c),c&&this.html("movebtn",c),this.hide(this.el.more,!this.opened),this.shown.opened!==this.opened&&(this.shown.opened=this.opened,this.tillEl.setAttribute("aria-expanded",!!this.opened)),this.opened&&this.html("more",this.about(r))}about(t){let e=this.game.city,i=Math.min(e.footfall*(1+.15*Number(e.ranks[2])),e.supply),n=e.pure("steps_in",e.district),r=e.truth?`${Math.round(i)} W of the power comes from people walking.`:i>14?`That\u2019s ${Math.round(i)} W more than the grid gives. Odd.`:"The grid gives what it gives.";return`<h2>${t}</h2>${e.mode===0&&!e.ready?`<p>${e.step+1} of ${n} things to do here. ${Qi[e.district].rule}</p>`:""}<p>${r}${e.share<.98?` Every sign is at ${Math.round(e.share*100)}%.`:""}</p><p>${e.folk_count} people out, ${e.nights.toLocaleString("en-GB")} full nights${e.regulars_ever?`, ${e.regulars} regulars`:""}.</p>`}advice(t){let e=this.game.city,i=0,n=0;for(let r=0;r<e.hook_count;r++)e.signs[r].on&&e.hooks[r].kind!==U.BOARD?i++:e.hooks[r].kind===U.VENUE&&n++;return t===1?kl[1]:t===2&&e.coins>=e.call("glass_cost")&&n&&e.share>.97?i<2&&(this.game.world.fly||e.opened===0&&e.visits<1)?"People walk towards light they like. Watch.":i<2?"You have glass for another sign. Tap an empty bracket.":kl[2]:e.share<.9?"The grid is stretched. Dim a sign, take one down, or buy power.":kl[t]}dock(){let t=this.game,e=t.city,i=t.bending;if(document.body.dataset.bench=i.state,t.photo){this.dockEl.innerHTML="";return}let n=document.activeElement?.closest?.(".dock")&&document.activeElement.dataset.f,r="";if(t.where==="bench"){let a=je.map((o,l)=>e.call("can_fill",l)?`<button data-do="gas" data-n="${l}" data-f="g${l}" class="gas${i.gas===l?" on":""}" style="--c:${o.color}" aria-pressed="${i.gas===l}"><i></i><b>${o.name}</b><small>${o.says}</small></button>`:"").join("");if(i.state==="sealed"||i.state==="lit")r=`<div class="bar bench"><div class="gases">${a}</div><button class="switch${i.state==="lit"?" thrown":""}" data-do="press" data-f="sw"><i></i><b>Throw the switch</b></button><button class="plain" data-do="redo" data-f="rd">Start again</button></div>`;else{let o=[-1,...i.patterns()].map(c=>c<0?`<button data-do="shape" data-n="-1" data-f="p-1" class="pat${i.shape<0?" on":""}" aria-pressed="${i.shape<0}" aria-label="Your own shape">${ae(se.bend)}</button>`:`<button data-do="shape" data-n="${c}" data-f="p${c}" class="pat${i.shape===c?" on":""}${e.shapes[c]?" made":""}" aria-pressed="${i.shape===c}" aria-label="${In[c]}">${sr(e.outline(c))}</button>`).join("");r=`<p class="say">${i.state==="bending"?{hand:"All in one go. Let go to seal it.",follow:"Follow the chalk. Click to seal it.",guide:"Press as each ring closes.",steer:"Steer the flame. Press again to seal it."}[i.how]:i.shape<0?"Draw anything. One line, no lifting.":{touch:"Drag along the chalk, or tap to be guided.",mouse:"Drag along the chalk in one go.",keys:"Enter to start, then press on each beat. Arrows choose.",pad:"Press to start, then press on each beat."}[t.device]}</p><div class="bar bench"><div class="gases">${a}</div><div class="pats" ${i.state==="bending"?"inert":""}>${o}</div>${e.bends?`<button class="plain" data-do="street" data-f="st">${ae(se.street)}<b>Street</b></button>`:""}</div>`}}else if(e.mode===1)r="";else{let a=e.call("rack_room"),o=t.outside,l=e.call("glass_cost"),c=this.piles(),h=c.find(f=>f.all.includes(o.hand)),u=c.reduce((f,x)=>f+x.all.length,0),d=c.map(({i:f,all:x})=>{let m=e.rack[f],v=`${m.shape?In[m.shape-1]:"Your own shape"} in ${je[m.gas].name}`;return`<button data-do="rack" data-n="${f}" data-f="r${f}" class="slot${h?.i===f?" on":""}" style="--c:${ar(m.gas)}" aria-pressed="${h?.i===f}" aria-label="${v}${x.length>1?`, ${x.length} of them`:""}">${sr(e.stroke(U.HOOKS+f))}${x.length>1?`<i>\xD7${x.length}</i>`:""}</button>`}).join("")+(u<a?`<span class="slot free" aria-hidden="true">${a-u}<small>free</small></span>`:""),p=o.doing?o.doing.what==="move"?"Move it where?":"Join it to which sign? Keep going for a longer chase.":o.hand>=0?l>e.coins?`Glass costs ${ye(l)}. Nearly.`:`Hang it where?${l?` ${ye(l)}`:""}`:"";r=`${p?`<p class="say">${p} <button class="link" data-do="done" data-f="dn">Never mind</button></p>`:""}<div class="bar"><div class="rack" aria-label="Rack">${d}</div><button class="main" data-do="bench" data-f="bn">${ae(se.bend)}<b>Bend</b><small>${l?`glass ${ye(l)}`:"glass is free"}</small></button>${e.rules&U.DRAWBRIDGE&&!e.has(U.BRIDGEKEEPER)?`<button class="plain" data-do="bridge" data-f="br">${ae(se.bridge)}<b>${e.bridge_up?"Lower":"Raise"}</b></button>`:""}<button class="plain toolbtn${this.readyCount?" hot":""}" data-do="tools" data-f="tl" aria-expanded="${this.panel==="tools"}">${ae(se.tools)}<b>Tools</b>${this.readyCount?`<i>${this.readyCount}</i>`:""}</button></div>`}this.dockEl.innerHTML=r,n&&this.dockEl.querySelector(`[data-f="${n}"]`)?.focus(),this.dockEl.querySelector(".pat.on")?.scrollIntoView({block:"nearest",inline:"center"}),this.pads()}pads(){let t=this.game.world.camera.pad,e=innerWidth,i=innerHeight,n=i>e,r=this.dockEl.getBoundingClientRect().height;t.bottom=Math.min(i*.45,r+8),t.top=n?Math.min(i*.25,this.tillEl.getBoundingClientRect().bottom):20,t.left=0,t.right=this.panel==="tools"&&!n&&e>900?400:0,this.panel==="tools"&&n&&(t.bottom=i*.5)}piles(){let t=this.game.city,e=new Map;for(let i=0;i<U.RACK;i++){let n=t.rack[i];if(!n.on)continue;let r=`${n.gas} ${n.shape||[...t.stroke(U.HOOKS+i).slice(0,24)].map(a=>a.toFixed(2))}`;e.has(r)?e.get(r).push(i):e.set(r,[i])}return[...e.values()].map(i=>({all:i,i:i.reduce((n,r)=>t.rack[r].clean>t.rack[n].clean?r:n)}))}nextPattern(t){let e=this.game.bending,i=[-1,...e.patterns()];e.choose(i[(i.indexOf(e.shape)+t+i.length)%i.length]),this.game.sound.play("tick")}nextGas(t){let e=this.game.bending,i=je.map((n,r)=>r).filter(n=>this.game.city.call("can_fill",n));i.length>1&&e.fill(i[(i.indexOf(e.gas)+t+i.length)%i.length])}rack(t){let e=this.game.outside;this.game.city.rack[t]?.on&&(e.hand===t?e.clear():e.take(t),this.game.sound.play("tick"),this.stale=!0)}card(t){let e=this.game.city,i=this.cardEl;if(this.pickHook=t,this.hide(i,t<0),t<0){i.innerHTML="",this.cardKey="";return}let n=e.hooks[t],r=e.signs[t],a=document.activeElement?.closest?.(".card")&&document.activeElement.dataset.f,o="",l=n.kind===U.POST?"Signpost":n.kind===U.THEATRE?"Theatre":n.kind===U.BOARD?"Halcyon board":n.level?`${_f[n.trade]??"Shop"}, ${Mf[n.level]}`:"Shut for eleven years",c=n.kind===U.VENUE&&n.level?`<p>${n.inside} of ${e.call("seats",t)} seats taken${n.waiting?`, ${n.waiting} at the door`:""}</p>`:n.kind===U.VENUE?`<p>${e.has(U.OIL)?"One person":"Three people"} at the door will open it.</p>`:n.kind===U.THEATRE?"<p>A full house comes out all at once. Have something close by.</p>":"";if(n.kind===U.BOARD&&n.grip>0)o=`<h3>${l}</h3><p>It holds people still, and they spend nothing. ${Math.round(n.grip*100)}% grip.</p><p>Two bright signs within five tiles wear it down. Then the bracket is yours.</p>`;else if(r.on){let h=r.shape?In[r.shape-1]:"Your own shape",u=je.map((b,M)=>e.call("can_fill",M)?`<button class="dot${r.gas===M?" on":""}" style="--c:${b.color}" data-do="cgas" data-n="${M}" data-f="cg${M}" aria-label="${b.name}: ${b.says}" aria-pressed="${r.gas===M}"></button>`:"").join(""),d=e.call("refill_cost"),p=g.world.chain(e,t),f=p.indexOf(t),x=r.link?r.link-1:-1,m=p.length>1?`<p>${["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth"][f]??`Number ${f+1}`} of ${p.length} in a chase.${x>=0?` It sends people on to the ${this.nameOf(x)}.`:" People stop running here."}</p>`:"",v=e.call("habit",U.FITTINGS)&&n.kind===U.VENUE&&n.level>=2?`<div class="row" role="group" aria-label="Fit it out as"><span>Fit out</span>${Ah.map((b,M)=>`<button class="step${n.fit===M+1?" on":""}" data-do="fit" data-n="${M+1}" data-f="ft${M}" aria-pressed="${n.fit===M+1}" ${n.fit!==M+1&&e.coins<e.call("fit_cost")?'aria-disabled="true"':""}>${ae(M?se.lounge:se.counter)}${b.name}</button>`).join("")}</div><p class="small">${n.fit?Ah[n.fit-1].says:`A counter is quick and cheap. A lounge is slow, and pays. ${ye(e.call("fit_cost"))} either way.`}</p>`:"";o=`<h3 style="--c:${ar(r.gas)}">${sr(e.stroke(t))}<span>${h} in ${je[r.gas].name}<small>${l}</small></span></h3>${c}
        <p>${Math.round(r.clean*100)}% clean \xB7 pull ${r.lure.toFixed(0)} \xB7 seen from ${r.reach.toFixed(0)} tiles \xB7 ${Math.round(r.watts)} W</p>${m}
        <div class="row" role="group" aria-label="Gas"><span>Gas${d?` \xB7 ${ye(d)}`:""}</span>${u}</div>
        <div class="row" role="group" aria-label="Brightness"><span>Bright</span>${[0,1,2].map(b=>b<2||e.has(U.TAP)?`<button class="step${r.bright===b?" on":""}" data-do="cbright" data-n="${b}" data-f="cb${b}" aria-pressed="${r.bright===b}">${["Dim","Normal","Bright"][b]}</button>`:"").join("")}</div>${v}
        <div class="acts"><button data-do="cmove" data-n="${t}" data-f="cm">${ae(se.move)}Move</button>${e.has(U.RELAY)?`<button data-do="clink" data-n="${t}" data-f="cl">${ae(se.link)}${r.link?"Joined":"Join"}</button>`:""}<button data-do="cbend" data-n="${t}" data-f="cn">${ae(se.bend)}Replace</button><button data-do="cdrop" data-n="${t}" data-f="cd">${ae(se.bin)}Take down</button>${this.verbs(t,p.length)}</div>`}else{let h=this.piles().map(({i:p})=>`<button class="slot" style="--c:${ar(e.rack[p].gas)}" data-do="chang" data-n="${t}" data-s="${p}" data-f="ch${p}" aria-label="Hang ${e.rack[p].shape?In[e.rack[p].shape-1]:"your own shape"} here">${sr(e.stroke(U.HOOKS+p))}</button>`).join(""),u=e.call("missing_gas",t),d=e.want_hook===t+1;o=`<h3><span>Empty bracket<small>${l}</small></span></h3>${d?`<p>They\u2019re asking for a ${In[e.want_shape].toLowerCase()} in ${je[e.want_gas].name.toLowerCase()}.</p>`:`<p>People passing here want <b style="color:${ar(u)}">${je[u].name.toLowerCase()}</b>: ${je[u].says}.</p>`}${h?`<div class="row"><span>Hang</span>${h}</div>`:""}<div class="acts"><button data-do="cbend" data-n="${t}" data-f="cn">${ae(se.bend)}Bend one for here</button>${this.verbs(t,0)}</div>`}o+=`<button class="x" data-do="done" data-f="cx" aria-label="Close">${ae(se.close)}</button>`,o!==this.cardKey&&(this.cardKey=o,i.innerHTML=o,a?i.querySelector(`[data-f="${a}"]`)?.focus():["keys","pad"].includes(this.game.device)&&i.querySelector("button")?.focus())}nameOf(t){let e=this.game.city.signs[t];return`${e.shape?In[e.shape-1].toLowerCase():"sign you drew"} in ${je[e.gas].name.toLowerCase()}`}verbs(t,e){let i=this.game.city,n=i.busker===i.hooks[t].tile+1,r=i.call("habit",U.BUSKERS)?`<button data-do="busker" data-n="${t}" data-f="vb" ${n?"disabled":""}>${ae(se.busker)}${n?"Busker\u2019s here":"Busker here"}</button>`:"";return e>1&&i.call("habit",U.PARADES)&&(r+=`<button data-do="parade" data-n="${t}" data-f="vp" ${i.parade_rest>0||e<3?'aria-disabled="true"':""}>${ae(se.parade)}${i.parade_rest>0?`Parade in ${Math.ceil(i.parade_rest/5)*5} s`:"Parade"}</button>`),r}busker(t){let e=this.game;e.city.call("busker",t)&&(e.sound.play("fiddle",{hook:t}),e.outside.clear()),this.stale=!0}parade(t){let e=this.game,i=e.city.call("parade",t);i===1?e.outside.clear():(e.sound.play("no"),Rh[i]&&this.toast(Rh[i])),this.stale=!0}fit(t,e){let i=this.game,n=i.city.call("fit",t,e);n===2?(i.sound.play("no"),this.toast(`Fitting out a shop costs ${ye(i.city.call("fit_cost"))}.`)):n===1&&(i.sound.play("fit",{hook:t}),i.world.glitterAt(t)),this.stale=!0}regas(t,e){let i=this.game,n=i.city.call("refill",t,e);n===1?(i.sound.play("gas"),i.world.strike(t),i.sound.play("strike",{hook:t,gas:e,gain:.5})):n===2&&(i.sound.play("no"),this.toast(`Refilling costs ${ye(i.city.call("refill_cost"))}.`)),this.card(t)}modal(){return this.panel==="menu"||innerWidth<900}toggle(t){this.panel===t?this.close():this.open(t)}open(t){let e=this.game;if(e.photo||t==="tools"&&e.city.mode===1)return;if(e.where==="bench"&&t==="tools"){if(e.bending.state!=="idle")return;e.go("street")}e.bending.state==="bending"&&e.bending.reset(),e.outside.clear(),this.panel=t,this.sure=!1,document.body.dataset.panel=t,this.hide(this.toolsEl,t!=="tools"),this.hide(this.menuEl,t!=="menu"),this.back=document.activeElement,t==="tools"&&this.chosen<0&&this.suggest(),e.sound.play("drawer"),this.draw(!0),this.stale=!0,this.pads();let i=t==="tools"?this.toolsEl:this.menuEl;(e.device==="keys"||e.device==="pad")&&(i.querySelector(".peg.on, .on, button")??i).focus()}close(){this.panel&&(this.panel=null,document.body.dataset.panel="",this.hide(this.toolsEl,!0),this.hide(this.menuEl,!0),this.game.sound.play("drawer",{rate:.85}),this.stale=!0,this.pads(),(this.game.device==="keys"||this.game.device==="pad")&&document.activeElement?.blur?.())}suggest(){let t=this.game.city,e=[...Array(U.TOOLS).keys()].map(r=>({i:r,s:t.call("tool_state",r),p:t.pure("tool_price",r)})).filter(r=>r.s===0||r.s===2).sort((r,a)=>r.p-a.p),i=t.mode===0&&!t.ready&&t.call("ask_kind",t.step)===5?t.call("ask_count",t.step):-1,n=e.find(r=>r.i===i)??e[0];n&&(this.tab=zl(n.i),this.chosen=n.i)}turn(t){if(this.panel==="tools"){let e=this.tabs().length;this.tab=(this.tab+t+e)%e,this.chosen=-1,this.draw(!0),this.toolsEl.querySelector(".peg, .rank, .plan")?.focus()}else if(this.panel==="menu"){let e=this.pages().map(i=>i[0]);this.page=e[(e.indexOf(this.page)+t+e.length)%e.length],this.draw(!0),this.menuEl.querySelector(".tabs .on")?.focus()}else if(this.game.where==="bench")this.nextGas(t);else{let e=this.piles().map(i=>i.i);e.length&&this.rack(e[(e.indexOf(this.game.outside.hand)+t+e.length)%e.length])}}tabs(){let t=ys.map(e=>({name:e.name,icon:se.drawers[e.name]}));return this.game.city.furthest>0&&t.push({name:"Stock",icon:se.ranks},{name:"Regulars",icon:se.charter}),t}draw(t){let e=this.panel==="tools"?this.toolsEl:this.menuEl,i=document.activeElement&&e.contains(document.activeElement)?document.activeElement.dataset.f:null,n=e.querySelector(".scroll")?.scrollTop??0,r=this.panel==="tools"?this.drawTools():this.drawMenu();if(!t&&r===this.lastHtml||!t&&this.panel==="menu")return;this.lastHtml=r,e.innerHTML=r;let a=e.querySelector(".scroll");a&&(a.scrollTop=n),i&&(e.querySelector(`[data-f="${i}"]:not([disabled])`)??e.querySelector(".peg.on")??e.querySelector("button"))?.focus({preventScroll:!0})}drawTools(){let t=this.game.city,e=this.tabs(),i=e.map(()=>!1);for(let r=0;r<U.TOOLS;r++)t.call("tool_state",r)===0&&(i[zl(r)]=!0);let n=`<div class="tabs" role="tablist">${e.map((r,a)=>`<button role="tab" aria-selected="${a===this.tab}" class="${a===this.tab?"on":""}${i[a]?" hot":""}" data-do="tab" data-n="${a}" data-f="t${a}">${ae(r.icon)}<b>${r.name}</b></button>`).join("")}</div><button class="x" data-do="close" data-f="x" aria-label="Close">${ae(se.close)}</button>`;if(this.tab<ys.length){n+=`<p class="line">${ys[this.tab].line}</p><div class="scroll board">`;let r=o=>{let l=t.call("tool_state",o),c=zi[o],h=l===5;return`<button class="peg s${l}${this.chosen===o?" on":""}" data-do="tool" data-n="${o}" data-f="k${o}">${ae(Ol(c.key))}<b>${h?"?":c.name}</b><small>${l===1?"Yours":h?Qi[t.pure("tool_opens",o)].name:l===3?"Not yet":l===4?"Swap, free":ye(t.pure("tool_price",o))}</small></button>`},a=new Set;for(let o=this.tab*12;o<this.tab*12+12;o++){let l=t.pure("tool_peg",o);if(!l){n+=r(o);continue}if(a.has(l))continue;a.add(l);let c=this.rivals(o);n+=`<div class="either n${c.length}" role="group" aria-label="One of these, swapped for free">${c.map(r).join("<i>or</i>")}</div>`}n+="</div>"+this.ticket()}else this.tab===ys.length?n+=`<p class="line">Bought again and again</p><div class="scroll list">${Kh.map((r,a)=>{let o=t.call("rank_price",a),l=this.changes(c=>{c.ranks[a]++});return`<button class="rank${t.coins>=o?" can":""}" data-do="rank" data-n="${a}" data-f="rk${a}"><b>${r.name}</b> <em>\xD7${t.ranks[a]}</em><span>${r.note}</span>${l}<i>${ye(o)}</i></button>`}).join("")}</div>`:n+=this.plans();return n}changes(t){let e=this.game.city,i=[0,1,2,3,4,5,6,7,8,9,10,11,12,13],n=e.figures(i,(r,a)=>{let o=l=>{let c=e.offset(l)/8;return new Proxy({},{get:(h,u)=>Number(a[c+Number(u)]),set:(h,u,d)=>(a[c+Number(u)]=BigInt(d),!0)})};t({tools:o("tools"),ranks:o("ranks"),charter:o("charter")}),e.wasm.game_rewire(r)}).filter(r=>Math.abs(r.after-r.before)>Math.max(.004,Math.abs(r.before)*.006)).slice(0,3);return n.length?`<span class="fig">${n.map(r=>{let[a,o]=wf[r.id],l=o(r.before),c=o(r.after);return l===c?"":`<span>${a} <s>${l}</s> \u2192 <strong>${c}</strong></span>`}).join("")}</span>`:""}ticket(){let t=this.game.city,e=this.chosen;if(e<0||zl(e)!==this.tab)return'<div class="ticket none"><p>Pick something off the board to see what it does.</p></div>';let i=zi[e],n=t.call("tool_state",e),r=t.pure("tool_price",e),a=t.pure("tool_needs",e),o=t.call("peg_rival",e),l=this.rivals(e).filter(u=>u!==e);if(n===5)return`<div class="ticket"><h3>Later</h3><p>This one goes on sale in ${Qi[t.pure("tool_opens",e)].name}.</p></div>`;let c=n===2&&t.income>0?(r-t.coins)/t.income:0,h=n===0?`<button class="buy" data-do="buy" data-n="${e}" data-f="buy">Buy<b>${ye(r)}</b></button>`:n===2?`<button class="buy" disabled data-f="buy">${ye(r)}<b>${c?`about ${Sf(c)}`:"not yet"}</b></button>`:n===3?`<p class="need">Needs ${zi[a].name} first.</p>`:n===4?`<button class="buy" data-do="swap" data-n="${e}" data-f="buy">Hang it instead of ${zi[o].name}<b>free</b></button>`:this.owned(e);return`<div class="ticket s${n}">${ae(Ol(i.key))}<h3>${i.name}</h3><p>${i.note}${l.length&&n!==1&&n!==4?` <em>Shares a peg with ${l.map(u=>zi[u].name).join(" and ")}. Swap whenever you like.</em>`:""}</p>${n===0||n===2||n===4?this.changes(u=>{u.tools[e]=1,n===4&&(u.tools[o]=0)}):""}${h}</div>`}rivals(t){let e=this.game.city,i=e.pure("tool_peg",t);return i?zi.map((n,r)=>r).filter(n=>e.pure("tool_peg",n)===i):[t]}owned(t){let e=this.game.city;if(t===U.ARM)return`<p class="need"><button data-do="arm" data-f="buy" class="step on">${e.arm_on?"Running. Rest it":"Resting. Start it"}</button></p>`;if(t===U.LADDER)return`<p class="need"><button data-do="crew" data-f="buy" class="step on">${e.crew_on?"Working. Send them for tea":"At tea. Call them back"}</button></p>`;let i=this.rivals(t).filter(n=>n!==t);return`<p class="need">On the wall, and working.${i.length?` ${i.map(n=>zi[n].name).join(" or ")} can have the peg for nothing.`:""}</p>`}plans(){let t=this.game.city,e=`<p class="line">${t.regulars} regulars know your name. ${t.build?"Changing your mind is free.":"What kind of street will it be?"}</p><div class="scroll plans"><div class="picks">${Zh.map((i,n)=>`<button class="plan${t.build===n+1?" on":""}" data-do="plan" data-n="${n+1}" data-f="b${n}" aria-pressed="${t.build===n+1}"><b>${i.name}</b><span>${i.line}</span></button>`).join("")}</div>`;if(t.build)for(let i=0;i<8;i++){let n=(t.build-1)*8+i,r=t.call("node_state",t.build,i),a=Yh[n];e+=`<button class="node s${r}" data-do="node" data-n="${i}" data-f="n${i}" ${r===0?"":'aria-disabled="true"'}><b>${a.name}</b><span>${a.note}</span><i>${r===1?"Yours":`${t.pure("node_price",i)} regulars`}</i></button>`}return e+"</div>"}pick(t,e){let i=this.game.city;if(this.chosen===t&&i.call("tool_state",t)===0)return this.buy(t);this.chosen=t,this.game.sound.play("tick"),this.draw(!0),(this.game.device==="keys"||this.game.device==="pad")&&i.call("tool_state",t)===0&&this.toolsEl.querySelector(".buy")?.focus()}buy(t){let e=this.game;if(e.city.call("buy",t)!==1){e.sound.play("no");return}e.sound.play("buy"),this.flash=t,e.bought(t),this.draw(!0),this.stale=!0;let n=this.toolsEl.querySelector(`[data-f="k${t}"]`);n?.classList.add("new"),(e.device==="keys"||e.device==="pad")&&n?.focus(),(innerWidth<700||innerHeight<500)&&setTimeout(()=>{this.panel==="tools"&&this.chosen===t&&this.close()},650)}swap(t){let e=this.game;if(e.city.call("swap",t)!==1){e.sound.play("no");return}e.sound.play("buy"),e.bought(t),this.draw(!0),this.stale=!0,this.toolsEl.querySelector(`[data-f="k${t}"]`)?.classList.add("new")}pages(){let t=[["settings","Settings"],["help","How to"],["radio","Radio"],["save","Save"],["about","About"]];return this.game.city.won&&t.unshift(["nights","Nights"]),t}drawMenu(){let t=this.game,e=t.city,i=t.settings,n=(l,c)=>`<label class="set"><span>${c}</span><input type="range" min="0" max="1" step=".05" value="${i[l]}" data-set="${l}" data-f="s-${l}"></label>`,r=(l,c,h="")=>`<label class="set"><span>${c}${h?`<small>${h}</small>`:""}</span><input type="checkbox" ${i[l]?"checked":""} data-set="${l}" data-f="s-${l}"></label>`,a=(l,c,h)=>`<label class="set"><span>${c}</span><select data-set="${l}" data-f="s-${l}">${h.map(([u,d])=>`<option value="${u}" ${i[l]===u?"selected":""}>${d}</option>`).join("")}</select></label>`,o=`<h2>Open Late</h2><button class="x" data-do="close" data-f="x" aria-label="Close">${ae(se.close)}</button><div class="tabs words" role="tablist">${this.pages().map(([l,c])=>`<button role="tab" aria-selected="${this.page===l}" class="${this.page===l?"on":""}" data-do="page" data-p="${l}" data-f="pg-${l}">${c}</button>`).join("")}</div><div class="scroll">`;return this.page==="settings"&&(o+=n("music","Music")+n("effects","Effects")+n("voice","Voices")+r("muted","Mute everything")+r("captions","Captions")+a("bend","Bending",[["hand","By hand"],["guide","Guided: press on the beat"]])+r("easy","Easy bends","A guided bend is clean even if you miss the beat.")+r("wants","Pictures over heads","A bowl, a star or a moon for what each person wants.")+r("motion","Camera and screen motion")+r("steady","Steady lights","Signs fade up instead of flickering, and chases hold still.")+r("contrast","High contrast panels")+r("big","Larger text")+a("quality","Picture",[["auto",`Automatic (${t.tier})`],["low","Low"],["medium","Medium"],["high","High"]])),this.page==="help"&&(o+=`<h3>What to do</h3><p>Bend a tube, throw the switch, hang it. People walk towards light they like, spend when they get there, and look for the next thing.</p><ul class="wants"><li style="--c:${je[0].color}">Neon feeds the hungry</li><li style="--c:${je[1].color}">Gold gets them dancing</li><li style="--c:${je[2].color}">Argon gives them a rest</li></ul><p>All three in one walk is a full night. Those people come back with you to the next street.</p><p>Every sign draws power. Watch the bar at the top.</p>
      <h3>Keys</h3><dl><dt>Arrows, WASD</dt><dd>choose</dd><dt>Enter, Space</dt><dd>do it, bend on the beat</dd><dt>Esc</dt><dd>back</dd><dt>B</dt><dd>bench or street</dd><dt>T</dt><dd>tool board</dd><dt>Q, E</dt><dd>next tab, gas or sign</dd><dt>1 to 7</dt><dd>gas at the bench, rack in the street</dd><dt>+ and \u2212</dt><dd>zoom</dd><dt>R</dt><dd>bridge</dd><dt>F</dt><dd>choose the fuse</dd><dt>P</dt><dd>photo</dd><dt>M</dt><dd>mute</dd></dl>
      <h3>Controller</h3><dl><dt>Stick, D-pad</dt><dd>choose</dd><dt>Bottom button</dt><dd>do it, bend on the beat</dd><dt>Right button</dt><dd>back</dd><dt>Left button</dt><dd>bench or street</dd><dt>Top button</dt><dd>tool board</dd><dt>Bumpers</dt><dd>next tab, gas or sign</dd><dt>Triggers</dt><dd>zoom</dd><dt>Right stick</dt><dd>look around, press for the bridge</dd><dt>Left stick, pressed</dt><dd>choose the fuse</dd><dt>Start</dt><dd>menu</dd></dl>`),this.page==="radio"&&(o+=t.radio.log.length?`<ol class="log">${[...t.radio.log].reverse().map(l=>`<li><button data-do="play" data-p="${l}" data-f="l-${l}" aria-label="Play again">${ae(se.radio)}</button><p><b>${Bl[rr[l][0]]}</b>${rr[l][1]}</p></li>`).join("")}</ol>`:"<p>Nothing yet.</p>"),this.page==="save"&&(o+=`<p>The street is saved in this browser every few seconds.${t.saves.broken?" <strong>This browser won\u2019t let it be, so copy your save before you close the tab.</strong>":""}</p><div class="acts"><button data-do="export" data-f="ex">Download save</button><button data-do="copy" data-f="cp">Copy as text</button></div><label class="paste">Bring one back<textarea rows="3" spellcheck="false" aria-label="Paste a save here"></textarea></label><div class="acts"><button data-do="import" data-f="im">Load pasted save</button></div><hr><div class="acts"><button data-do="reset" data-f="rs">Start from nothing</button></div>`),this.page==="about"&&(o+=`<p><b>Open Late</b> is free, with no adverts, no sign-in and nothing watching you.</p><p>The city is simulated in <a href="https://blood-lang.org" target="_blank" rel="noopener">Blood</a>, compiled to WebAssembly.</p><p>Pictures, music, voices and much of the code were made with AI tools. The credits say which.</p><div class="acts"><a href="${_x}" target="_blank" rel="noopener" data-f="a1">Source</a><a href="../" data-f="a2">Home page</a><a href="${yx}" target="_blank" rel="noopener" data-f="a3">Buy me a coffee</a></div>`),this.page==="nights"&&(o+=`<p>${e.regulars_ever} regulars so far. ${Mx(e.medals)} of 6 nights lit.</p><label class="set"><span>Night number<small>Same number, same street, for anyone.</small></span><input name="number" type="number" min="1" max="9999" value="${this.number??=1+new Date().getDate()*31%997}" data-f="num"></label>${Ph.map((l,c)=>`<button class="node s${e.medals&1<<c?1:0}" data-do="night" data-n="${c}" data-f="ni${c}"><b>${l.name}</b><span>${l.rule}</span><i>${e.medals&1<<c?"Lit":`${e.pure("night_goal",c)} full nights`}</i></button>`).join("")}<h3>Go back to</h3><div class="acts">${Qi.map((l,c)=>`<button data-do="visit" data-n="${c}" data-f="vi${c}">${l.name}</button>`).join("")}</div>`),o+"</div>"}exportSave(t){let e=this.game.saves.export();if(t){navigator.clipboard?.writeText(e).then(()=>this.toast("Copied."),()=>{this.menuEl.querySelector("textarea").value=e,this.toast("Copy it from the box.")});return}let i=Gl('<a download="open-late-save.txt"></a>');i.href=URL.createObjectURL(new Blob([e],{type:"text/plain"})),i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}importSave(){let t=this.game,e=this.menuEl.querySelector("textarea").value;if(!e.trim())return this.toast("Paste a save first.");t.saves.import(e)?(t.arrive(!0),t.saves.keep(),this.close(),this.toast("That\u2019s your street.")):(t.sound.play("no"),this.toast("That isn\u2019t a whole save. Nothing has changed."))}focused(){let t=document.activeElement;return t&&t!==document.body&&this.root.contains(t)&&!t.closest(".dock")||t?.closest?.(".dock")&&this.game.device!=="mouse"&&this.game.device!=="touch"}focus(t,e){let i=this.panel?this.panel==="tools"?this.toolsEl:this.menuEl:this.pickHook>=0?this.cardEl:this.root,n=[...i.querySelectorAll("button:not([disabled]), a[href], input, select, textarea")].filter(u=>u.offsetParent),r=document.activeElement;if(!i.contains(r)||!n.includes(r))return n[0]?.focus();let a=r.getBoundingClientRect(),o=a.left+a.width/2,l=a.top+a.height/2,c=null,h=1e9;for(let u of n){if(u===r)continue;let d=u.getBoundingClientRect(),p=Math.max(d.left,Math.min(o,d.right)),f=d.left+d.width/2,x=d.top+d.height/2,m=t?(f-o)*t:(x-l)*e,v=t?Math.max(0,Math.abs(x-l)-d.height/2):Math.abs(p-o);if(m<3)continue;let b=m+v*3;b<h&&(h=b,c=u)}c?(c.focus({preventScroll:!0}),c.scrollIntoView({block:"nearest",inline:"nearest"}),this.game.sound.play("tick",{gain:.5})):!this.panel&&this.pickHook<0&&r.blur()}wait(){return!1}caption(t){let e=this.radioEl;this.hide(e,!t||!this.game.settings.captions),t&&(e.dataset.who=t.who,e.querySelector("b").textContent=t.name,e.querySelector("q").textContent=t.text)}toast(t){let e=Gl(`<p>${xx(t)}</p>`);for(this.toastsEl.append(e);this.toastsEl.children.length>2;)this.toastsEl.firstChild.remove();setTimeout(()=>e.remove(),4200)}verdict(t,e){this.verdictEl.innerHTML=`<b>${t}</b> ${Math.round(e*100)}% clean<small>${e>=.9?"Not a wobble in it.":e>=.8?"Good, steady hand.":e>=.62?"It\u2019ll light. That\u2019s what counts.":"Wonky. People will love it."}</small>`,this.hide(this.verdictEl,!1),this.verdictFor=3}spend(t){this.float2=t}mute(){this.game.set("muted",!this.game.settings.muted)}setMuted(t){this.el.mutebtn.innerHTML=ae(t?se.mute:se.sound),this.el.mutebtn.setAttribute("aria-pressed",t)}photo(t){let e=this.game;t&&e.where==="bench"&&e.bending.state!=="idle"||(t&&(this.close(),e.outside.clear(),e.go("street")),e.photo=t,document.body.classList.toggle("photo",t),this.stale=!0,t&&this.toast(e.device==="touch"?"Drag and pinch. Tap to come back.":"Look around and zoom. Any click or Esc comes back."))}curtain(t,e="",i=""){let n=this.curtainEl;t&&(n.querySelector("h1").textContent=e,n.querySelector("p").textContent=i),n.classList.toggle("down",t)}beatTick(){let t=this.game,e=t.bending,i=this.beatEl,n=e.state==="bending"&&e.how==="guide"&&e.beat<U.BENDS;if(this.hide(i,!n),!n)return;let r=(e.beat+.5)/U.BENDS,a=e.path,o=Math.min(62,Math.floor(r*63)),l=r*63-o,c=t.world.bench.world((a[o*2]*(1-l)+a[o*2+2]*l)*1.9,(a[o*2+1]*(1-l)+a[o*2+3]*l)*1.9),[h,u]=t.world.screen(c.x,c.y,c.z);i.style.transform=`translate(${h.toFixed(1)}px,${u.toFixed(1)}px)`,i.firstChild.style.transform=`scale(${(1+Math.max(0,r-e.along)*14).toFixed(3)})`}beatHit(t){let e=this.beatEl;e.classList.remove("hit","miss"),e.offsetWidth,e.classList.add(t?"hit":"miss")}float(t,e,i,n,r){if(this.pool.length>14||this.game.where!=="street"||this.game.photo)return;let[a,o]=this.game.world.screen(t,e,i);if(this.covered(a,o,20)||this.pool.some(c=>c.t<.8&&Math.abs(c.sx-a)<62&&Math.abs(c.sy-o)<34))return;let l=Gl(`<b class="float" style="color:${r}">${n}</b>`);this.floatsEl.append(l),this.pool.push({e:l,x:t,y:e,z:i,sx:a,sy:o,t:0})}floatsTick(t){this.pool=this.pool.filter(e=>{if(e.t+=t,e.t>1.1||this.game.where==="bench")return e.e.remove(),!1;let[i,n]=this.game.world.screen(e.x,e.y+e.t*1.5,e.z);return e.e.style.transform=`translate(${i.toFixed(1)}px,${n.toFixed(1)}px) translate(-50%,-50%)`,e.e.style.opacity=Math.min(1,(1.1-e.t)*2.5),!0})}covered(t,e,i=0){(!this.box||this.boxAge--<=0)&&(this.box=this.root.querySelector("header").getBoundingClientRect(),this.boxAge=90);let n=this.box;return t<n.right+i&&e<n.bottom+i}pinsTick(){let t=this.game,e=t.city,i=new Map;if(t.where==="street"&&!t.photo&&e.mode!==1&&t.world.camera.mix<.3){if(e.want_hook){let a=t.world.spot(e.want_hook-1);a&&i.set("want",{p:[a.x,a.H+1.6,a.z],html:sr(e.outline(e.want_shape)),color:ar(e.want_gas),fill:(e.want_clock>0,1),cls:"ask"})}for(let a of t.world.street.shops){let o=e.hooks[a.h];o.kind===U.THEATRE&&o.show<60&&i.set("t"+a.h,{p:[a.x,a.H+1.5,a.z],html:String(Math.ceil(o.show)),color:"#ffcf7a",fill:1-Math.min(1,o.show/40),cls:"clock"}),o.kind===U.BOARD&&o.grip>0&&o.grip<.98&&i.set("b"+a.h,{p:[a.x,a.H+1.5,a.z],html:`${Math.round(o.grip*100)}%`,color:"#e8f4ff",fill:o.grip,cls:"clock"})}for(let a=0;a<e.pylon_count;a++){let o=Number(e.pylons[a]),l=e.pylon_charge[a]/U.PYLON_FILL;l<1&&i.set("p"+a,{p:[(o%U.W+.5)*6,5.5,t.world.street.at(Math.floor(o/U.W)+.5)],html:l>=1?ae(se.star):`${Math.round(l*100)}`,color:l>=1?"#ffcf7a":"#ff9ac0",fill:l,cls:l>=1?"clock full":"clock"})}if(e.call("habit",U.LEASES)){let a=e.call("lease_wait");for(let o of t.world.street.shops){let l=e.signs[o.h];l.on&&e.hooks[o.h].kind===U.VENUE&&l.idle>a*.5&&i.set("q"+o.h,{p:[o.x,o.H+2,o.z],html:String(Math.max(0,Math.ceil(a-l.idle))),color:"#e8f4ff",fill:1-l.idle/a,cls:"clock quiet"})}}(this.drums=(this.drums??0)-1)<0&&(this.drums=30,this.ready=e.parade_rest>0||!e.call("habit",U.PARADES)?[]:t.world.heads(e).filter(a=>a.n>=3).map(a=>({h:a.h,crowd:e.call("parade_crowd",a.h)})).filter(a=>a.crowd>=6));for(let a of this.ready??[]){let o=t.world.spot(a.h);o&&i.set("d"+a.h,{p:[o.x,o.post?4.6:o.sign[1]+2.1,o.z],html:`${ae(se.parade)}<b>${a.crowd}</b>`,color:"#ffcf7a",fill:1,cls:"ask drum",act:()=>this.parade(a.h)})}let r=t.outside.looking;if(r>=0){let a=t.world.chain(e,r);a.length>1&&a.forEach((o,l)=>{let c=t.world.spot(o);c&&i.set("n"+o,{p:c.sign,html:String(l+1),color:o===r?"#fff":"#ffcf7a",fill:1,cls:"order"})})}e.rules&U.DRAWBRIDGE&&e.ferry<=0&&!e.bridge_up&&t.world.street.ferryAt&&i.set("ferry",{p:t.world.street.ferryAt,html:ae(Ol("FERRY_LAMPS")),color:"#8fd0ff",fill:1,cls:"ask"})}for(let[r,a]of this.pins)i.has(r)||(a.remove(),this.pins.delete(r));for(let[r,a]of i){let o=this.pins.get(r);o||(o=Gl(a.act?'<button class="pin" tabindex="-1"><i></i></button>':'<span class="pin"><i></i></span>'),a.act&&o.addEventListener("click",a.act),this.pinsEl.append(o),this.pins.set(r,o)),o.html_!==a.html&&(o.html_=a.html,o.firstChild.innerHTML=a.html,o.className="pin "+a.cls,o.style.setProperty("--c",a.color)),o.style.setProperty("--f",a.fill.toFixed(2));let[l,c]=t.world.screen(...a.p);o.style.transform=`translate(${l.toFixed(1)}px,${c.toFixed(1)}px)`,o.style.visibility=this.covered(l,c,26)?"hidden":""}}},Mx=s=>{let t=0;for(;s;s>>=1)t+=s&1;return t};var Wl=class{constructor(t){this.game=t,this.queue=[],this.now=null,this.heard=new Set,this.log=[],this.rest=0}say(t,{again:e=!1,remark:i=!1,wait:n=0,cut:r=!1}={}){!rr[t]||!e&&this.heard.has(t)||i&&(this.now||this.queue.length||this.rest>0)||(this.heard.add(t),r&&(this.hush(),this.rest=0),this.queue.push({key:t,wait:n}))}hush(){this.queue=[],this.stop()}stop(){this.now&&this.game.sound.hushVoice(),this.now=null,this.game.hud.caption(null)}update(t){if(this.rest=Math.max(0,this.rest-t),this.now){this.now.left-=t,this.now.left<=0&&(this.now=null,this.rest=1,this.game.hud.caption(null));return}let e=this.queue[0];if(!e||(e.wait-=t)>0||this.rest>.4)return;this.queue.shift();let[i,n]=rr[e.key],r=1.6+n.length*.058,a=this.game.sound.voice(e.key);this.now={...e,left:Math.max(a?a+.5:0,a?0:r)||r},this.log.at(-1)!==e.key&&this.log.push(e.key),this.game.hud.caption({who:i,name:Bl[i],text:n,length:this.now.left})}};var ql=class{constructor(t){this.game=t,this.hand=-1,this.pick=-1,this.doing=null,this.over=-1,this.cursor=-1,this.asked=0,this.looking=-1}get city(){return this.game.city}spot(t){return this.game.world.spot(t)}empty(t){let e=this.city;return t<e.hook_count&&!e.signs[t].on&&!(e.hooks[t].kind===U.BOARD&&e.hooks[t].grip>0)}best(){let t=this.city,e=-1,i=0;for(let n=0;n<t.hook_count;n++){if(!this.empty(n))continue;let r=t.call("hook_worth",n);r>i&&(i=r,e=n)}return e}firstOnRack(){return this.game.hud.piles()[0]?.i??-1}take(t){this.clear(),this.hand=this.city.rack[t]?.on?t:-1,this.game.hud.stale=!0}clear(){this.hand=this.pick=-1,this.doing=null,this.game.hud.card(-1)}choose(t){let e=this.city,i=this.game;if(t<0)return this.back();if(this.cursor=t,this.doing)return this.finish(t);let n=e.hooks[t].kind===U.BOARD&&e.hooks[t].grip>0;if(this.hand>=0&&!n)return this.hang(this.hand,t);if(e.signs[t].on&&!n&&e.signs[t].wear>.3){e.call("wipe",t),i.sound.play("wipe"),i.world.puff(t,[.5,.7,1]);return}if(this.empty(t)&&(this.pick===t||this.firstOnRack()<0))return i.bendFor(t);this.pick=t,i.sound.play("tick"),i.hud.card(t)}hang(t,e){let i=this.city,n=this.game,r=i.rack[t].gas,a=i.call("glass_cost"),o=i.call("hang",t,e);return o===1?(this.clear(),this.cursor=e,n.seen.hung=(n.seen.hung??0)+1,n.world.signs.syncStrokes(i),n.sound.play("whoosh"),n.world.carry(t,e,r,()=>{n.world.strike(e),n.sound.play("strike",{hook:e,gas:r}),n.world.burst(e,r)}),a&&n.hud.spend(a),!0):(n.sound.play("no"),n.hud.toast(o===2?`Glass for the next sign costs ${ye(a)}. It can wait on the rack.`:o===3?`Only ${i.call("hang_limit")} signs can hang here. Tap one to swap it.`:"It won\u2019t hang there."),!1)}start(t,e){this.doing={what:t,from:e},this.pick=-1,this.game.hud.card(-1),this.game.hud.stale=!0}finish(t){let e=this.city,i=this.game,{what:n,from:r}=this.doing;if(t===r)return this.back();if(n==="move"){e.call("move",r,t)===1?(i.world.signs.syncStrokes(e),i.world.strike(t),i.sound.play("strike",{hook:t,gas:e.signs[t].gas}),this.doing=null,this.cursor=t,i.hud.stale=!0):i.sound.play("no");return}let a=e.call("link",r,t);a===1?(i.sound.play("link",{rate:1+Math.min(12,this.asked++)*.06}),this.doing.from=t,i.hud.stale=!0,e.signs[r].link||(this.doing=null)):(i.sound.play("no"),i.hud.toast(a===2?`Too far. A crowd can be thrown ${e.call("link_range")} tiles.`:a===3?"That would close the loop.":"There has to be a sign at both ends."))}back(){return this.doing||this.hand>=0||this.pick>=0?(this.clear(),this.game.hud.stale=!0,!0):!1}step(t,e){let i=this.game.world,n=i.street.shops.map(h=>({h:h.h,p:i.screen(...h.sign)})),r=n.find(h=>h.h===this.cursor)?.p??[i.width/2,i.height/2],a=-1,o=1e9;for(let{h,p:u}of n){if(h===this.cursor)continue;let d=u[0]-r[0],p=u[1]-r[1],f=d*t+p*e,x=Math.abs(d*e-p*t);if(f<8)continue;let m=f+x*2.2;m<o&&(o=m,a=h)}if(a<0)return;this.cursor=this.over=a,this.game.sound.play("tick"),this.pick>=0&&(this.pick=a,this.game.hud.card(this.empty(a)&&this.firstOnRack()<0?-1:a));let[l,c]=i.screen(...this.spot(a).sign);(l<i.width*.16||l>i.width*.84||c<i.height*.2||c>i.height*.8)&&i.camera.focus(this.spot(a).x,this.spot(a).z)}update(){let t=this.city,e=this.game.world,i=e.markers,n=["keys","pad"].includes(this.game.device);this.hand>=0&&!t.rack[this.hand].on&&(this.hand=-1),i.begin();let r=this.game.where==="street"&&t.mode!==1&&!this.game.photo,a=this.over>=0?this.over:this.pick>=0?this.pick:n?this.cursor:-1;if(this.looking=r&&a>=0&&t.signs[a].on?a:-1,r){let o=this.hand>=0||this.doing?.what==="move",l=o||t.coins>=t.call("glass_cost")?this.best():-1;for(let c of e.street.shops){let h=c.h,[u,d,p]=c.sign,f=c.post?.9:1.25;this.doing?.what==="link"?t.signs[h].on&&t.hooks[h].kind!==U.BOARD&&i.put(u,d,p,f*1.5,h===this.doing.from?[1,.85,.4]:[.7,.75,1],h===this.doing.from?3:1):this.empty(h)?i.put(u,d,p,h===l?f*1.35:f,h===l?[1,.82,.42]:o?[1,.92,.74]:[.62,.56,.6],h===l?2:1):o&&t.hooks[h].kind!==U.BOARD&&i.put(u,d,p,f*1.5,[.62,.56,.6],1),(h===this.pick||n&&h===this.cursor||h===this.doing?.from)&&i.put(u,d,p,f*1.7,[1,.88,.55],3)}}i.end(e.view.near),e.wires.update(t,e.street,this.doing?.what==="link"?null:this.looking>=0?e.chain(t,this.looking):[],this.doing?.what==="link"&&this.over>=0&&this.over!==this.doing.from&&t.signs[this.over]?.on?[this.doing.from,this.over]:null),!r||a<0?e.reach.show(t,null):this.hand>=0&&!(t.hooks[a].kind===U.BOARD&&t.hooks[a].grip>0)?e.reach.show(t,a,t.call("sign_reach",this.hand),t.rack[this.hand].gas):this.doing?.what==="move"?e.reach.show(t,a,t.signs[this.doing.from].reach,t.signs[this.doing.from].gas):t.signs[a].on?e.reach.show(t,a,t.signs[a].reach,t.signs[a].gas):e.reach.show(t,null)}};var $l=class{constructor(t,e){this.game=t,this.canvas=e,this.touches=new Map,this.keys=new Set,this.pad={was:[],idle:0},e.addEventListener("pointerdown",i=>this.down(i)),e.addEventListener("pointermove",i=>this.move(i));for(let i of["pointerup","pointercancel"])e.addEventListener(i,n=>this.up(n,i==="pointercancel"));e.addEventListener("pointerleave",()=>{t.outside.over=-1}),e.addEventListener("contextmenu",i=>i.preventDefault()),e.addEventListener("wheel",i=>{i.preventDefault(),t.where==="street"&&t.world.camera.scale(Math.exp(-i.deltaY*(i.ctrlKey?.008:.0016)))},{passive:!1}),addEventListener("keydown",i=>this.key(i)),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear()),addEventListener("pointerdown",i=>t.setDevice(i.pointerType==="touch"?"touch":"mouse"),!0),addEventListener("gamepadconnected",()=>t.setDevice("pad")),addEventListener("gamepaddisconnected",()=>{t.device==="pad"&&(t.setDevice("mouse"),t.hud.open("menu"),t.hud.toast("The controller has gone. The street will wait."))})}bench(t){let e=this.game.world.ray(t.clientX,t.clientY);return this.game.world.bench.pick(e)}down(t){let e=this.game;if(!(t.button>0)){if(this.canvas.setPointerCapture?.(t.pointerId),e.sound.unlock(),e.hud.panel&&e.hud.modal())return e.hud.close();this.touches.set(t.pointerId,{x:t.clientX,y:t.clientY,sx:t.clientX,sy:t.clientY,t:performance.now(),moved:!1}),!e.photo&&(e.where==="bench"&&this.touches.size===1&&e.bending.down(...this.bench(t),t.pointerType==="touch"),this.touches.size===2&&(this.spread=this.gap()))}}gap(){let[t,e]=[...this.touches.values()];return{d:Math.hypot(t.x-e.x,t.y-e.y),x:(t.x+e.x)/2,y:(t.y+e.y)/2}}move(t){let e=this.game,i=this.touches.get(t.pointerId);if(t.pointerType==="mouse"&&e.device!=="mouse"&&Math.abs(t.movementX)+Math.abs(t.movementY)>2&&e.setDevice("mouse"),e.where==="bench"&&!e.photo){if(this.touches.size<2)for(let l of t.getCoalescedEvents?.().slice(-6)??[t])e.bending.move(...this.bench(l));return}if(!i){t.pointerType==="mouse"&&(e.outside.over=e.world.hookAt(t.clientX,t.clientY,e.city));return}let n=t.clientX-i.x,r=t.clientY-i.y;i.x=t.clientX,i.y=t.clientY,Math.hypot(i.x-i.sx,i.y-i.sy)>(t.pointerType==="touch"?10:5)&&(i.moved=!0);let a=e.world.camera,o=a.metresPerPixel(e.world.height);if(this.touches.size===2){let l=this.gap(),c=this.spread;a.scale(l.d/Math.max(20,c.d)),a.move((c.x-l.x)*o,(c.y-l.y)*o/.75),this.spread=l;for(let h of this.touches.values())h.moved=!0}else i.moved&&(a.move(-n*o,-r*o/.75),e.outside.over=-1)}up(t,e){let i=this.game,n=this.touches.get(t.pointerId);if(this.touches.delete(t.pointerId),!!n){if(i.photo){!n.moved&&!e&&i.hud.photo(!1);return}if(i.where==="bench")return i.bending.up();!n.moved&&!e&&i.outside.choose(i.world.hookAt(t.clientX,t.clientY,i.city,t.pointerType==="touch"?44:30)),t.pointerType==="touch"&&(i.outside.over=-1)}}key(t){let e=this.game,i=/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName),n=document.activeElement?.type==="range";if(t.ctrlKey||t.metaKey||t.altKey||i&&!n&&document.activeElement.type!=="checkbox"&&t.code!=="Escape")return;e.setDevice("keys"),e.sound.unlock();let r={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]}[t.code];if(this.keys.add(t.code),r){if(n&&r[0])return;if(e.bending.how==="steer"&&e.bending.state==="bending"){t.preventDefault();return}t.preventDefault(),(!t.repeat||e.hud.panel)&&this.go(...r);return}if(t.repeat)return;if(t.code==="Enter"||t.code==="Space")return document.activeElement&&document.activeElement!==document.body&&document.activeElement!==this.canvas?void 0:(t.preventDefault(),this.confirm());let a={Escape:()=>this.cancel(),KeyB:()=>e.toggleBench(),KeyT:()=>e.hud.toggle("tools"),KeyP:()=>e.hud.photo(!e.photo),KeyM:()=>e.hud.mute(),KeyR:()=>e.bridge(),KeyF:()=>e.nextFuse(),KeyO:()=>e.hud.toggle("menu"),KeyQ:()=>e.hud.turn(-1),KeyE:()=>e.hud.turn(1),Equal:()=>e.world.camera.scale(1.25),Minus:()=>e.world.camera.scale(.8)}[t.code];a&&(t.preventDefault(),a());let o=/^Digit([1-7])$/.exec(t.code);if(o&&e.where==="bench")e.bending.fill(Number(o[1])-1);else if(o&&e.where==="street"){let l=e.hud.piles()[Number(o[1])-1];l&&e.hud.rack(l.i)}}go(t,e){let i=this.game;if(i.photo)return i.world.camera.move(t*3,e*3);if(i.hud.panel||i.hud.focused())return i.hud.focus(t,e);i.where==="bench"?e?i.hud.nextGas(e):i.hud.nextPattern(t):i.outside.step(t,e)}confirm(){let t=this.game;if(t.photo)return t.hud.photo(!1);if(document.activeElement?.click&&document.activeElement!==document.body&&document.activeElement!==this.canvas)return document.activeElement.click();t.hud.wait()||(t.where==="bench"?t.bending.press():t.outside.cursor>=0?t.outside.choose(t.outside.cursor):t.outside.step(1,0))}cancel(){let t=this.game;if(t.photo)return t.hud.photo(!1);if(t.hud.panel)return t.hud.close();if(t.hud.focused())return document.activeElement.blur();if(t.where==="bench"){t.bending.state==="bending"?t.bending.reset():t.bending.state==="idle"&&t.go("street");return}t.outside.back()||t.hud.open("menu")}update(t){let e=this.game,i=[0,0],n=a=>this.keys.has(a)?1:0;i[0]+=n("ArrowRight")+n("KeyD")-n("ArrowLeft")-n("KeyA"),i[1]+=n("ArrowUp")+n("KeyW")-n("ArrowDown")-n("KeyS");let r=[...navigator.getGamepads?.()??[]].find(a=>a?.connected&&a.mapping==="standard");if(r){let a=r.buttons.map(v=>v.pressed),o=this.pad.was,l=v=>a[v]&&!o[v],c=v=>Math.abs(v)<.22?0:v,[h,u,d,p]=r.axes.map(c);(a.some(Boolean)||h||u||d||p)&&(e.setDevice("pad"),a.some(Boolean)&&e.sound.unlock());let f=e.bending.state==="bending"&&e.bending.how==="steer";l(0)&&this.confirm(),l(1)&&this.cancel(),l(2)&&e.toggleBench(),l(3)&&e.hud.toggle("tools"),l(9)&&e.hud.toggle("menu"),l(8)&&e.hud.photo(!e.photo),l(4)&&e.hud.turn(-1),l(5)&&e.hud.turn(1),l(11)&&e.bridge(),l(10)&&e.nextFuse();let x=(a[15]?1:0)-(a[14]?1:0),m=(a[13]?1:0)-(a[12]?1:0);if(!f&&!x&&!m&&Math.hypot(h,u)>.55&&(Math.abs(h)>Math.abs(u)?x=Math.sign(h):m=Math.sign(u)),x||m){this.pad.idle-=t;let v=this.pad.dir===`${x}${m}`;(!v||this.pad.idle<=0)&&(this.go(x,m),this.pad.idle=v?.13:.36,this.pad.dir=`${x}${m}`)}else this.pad.dir="";if(i[0]+=h,i[1]-=u,e.where==="street"&&!e.hud.panel){(d||p)&&e.world.camera.move(d*t*34,p*t*40);let v=r.buttons[7].value-r.buttons[6].value;Math.abs(v)>.1&&e.world.camera.scale(Math.exp(v*t*1.8))}this.pad.was=a}(i[0]||i[1])&&e.bending.steer(i[0]*t*1.9,i[1]*t*1.9)}};var Ih=["open-late:save","open-late:save-b"],Xl=class{constructor(t){this.game=t,this.turn=0,this.broken=!1}pack(){let t=this.game;return JSON.stringify({at:Date.now(),city:t.city.save(),heard:[...t.radio.heard],log:t.radio.log.slice(-80),seen:t.seen})}keep(){if(this.off)return!1;try{return localStorage.setItem(Ih[this.turn],this.pack()),this.turn^=1,this.last=Date.now(),this.broken=!1,!0}catch{return this.broken=!0,!1}}load(){let t=[];for(let[e,i]of Ih.entries())try{let n=JSON.parse(localStorage.getItem(i));n?.city&&t.push({...n,slot:e})}catch{}t.sort((e,i)=>(i.at||0)-(e.at||0));for(let e of t)if(this.apply(e))return this.turn=e.slot^1,Math.max(0,(Date.now()-e.at)/1e3)||0;return-1}apply(t){return!t||typeof t!="object"||!this.game.city.restore(t.city)?!1:(this.game.radio.heard=new Set(Array.isArray(t.heard)?t.heard.filter(e=>typeof e=="string"):[]),this.game.radio.log=Array.isArray(t.log)?t.log.filter(e=>typeof e=="string"):[],this.game.seen=t.seen&&typeof t.seen=="object"?{...t.seen}:{},!0)}export(){let t=btoa(unescape(encodeURIComponent(this.pack())));return`OPENLATE1.${Tf(t)}.${t}`}import(t){let[e,i,n]=String(t).trim().split(".");if(e!=="OPENLATE1"||!n||Tf(n)!==i)return!1;try{return this.apply(JSON.parse(decodeURIComponent(escape(atob(n)))))}catch{return!1}}wipe(){this.off=!0;for(let t of Ih)try{localStorage.removeItem(t)}catch{}}},Tf=s=>{let t=2166136261;for(let e=0;e<s.length;e++)t=Math.imul(t^s.charCodeAt(e),16777619);return(t>>>0).toString(36)};var Af=["bass","vibes","drums","piano","clarinet","guitar","trumpet","accordion","hands"],Lh={late:["vibes","trumpet","clarinet"],house:["trumpet","vibes","clarinet"],shore:["accordion","clarinet","vibes"],meter:["trumpet","vibes","clarinet"]},bx={bass:0,drums:.12,vibes:-.32,piano:.3,clarinet:-.14,guitar:.42,trumpet:.18,accordion:-.42,hands:-.05},Rf=["late","late","house","house","shore","shore","meter","meter"],Sx={barF3:53,barC4:60,barG4:67,barD5:74},Cf=26,yn=(s,t,e)=>Math.min(e,Math.max(t,s)),Yl=class{constructor(t,e){this.game=t,this.base=e,this.levels={music:.7,effects:.8,voice:.9,muted:!1},this.loops={},this.live=0,this.seconds={},this.took=[],this.tune=null,this.cycle=0,this.away=!1,this.ready=fetch(e+"desk.json").then(i=>i.json()).then(i=>{this.desk=i,this.seconds=i.voice}).catch(()=>{})}unlock(){this.ctx||this.build(),this.ctx.state!=="running"&&!this.away&&this.ctx.resume().catch(()=>{})}build(){let t=window.AudioContext??window.webkitAudioContext,e=this.ctx=new t({latencyHint:"interactive"}),i=(o,l=1)=>{let c=e.createGain();return c.gain.value=l,c.connect(o),c},n=(o,l,c,h=.7)=>{let u=e.createBiquadFilter();return u.type=l,u.frequency.value=c,u.Q.value=h,u.connect(o),u},r=e.createDynamicsCompressor();r.threshold.value=-9,r.knee.value=8,r.ratio.value=9,r.attack.value=.004,r.release.value=.18,r.connect(e.destination),this.master=i(r,0),this.music=i(this.master,0),this.duck=i(this.music),this.open=i(this.duck,0),this.small=i(this.duck,1);let a=n(this.small,"peaking",1500,.9);a.gain.value=5,this.band=e.createGain(),this.band.connect(this.open),this.band.connect(n(n(a,"lowpass",3400),"highpass",290)),this.effects=i(this.master,0),this.street=n(this.effects,"lowpass",18e3),this.voices=i(this.master,0),this.volume(this.levels),e.onstatechange=()=>{e.state==="running"&&this.volume(this.levels)},this.ready.then(async()=>{if(this.desk){this.hits=await this.load("hits");for(let[o,l]of this.waiting??[])this.play(o,l);this.waiting=null;for(let o of["torch","rain","crowd1","crowd2","hum"])this.loop(o)}})}async load(t){let e=await fetch(`${this.base}${t}.mp3`);if(!e.ok)throw new Error(t);let i=await e.arrayBuffer(),n=this.game.tier!=="high"&&window.OfflineAudioContext;try{return await(n?new OfflineAudioContext(1,1,32e3):this.ctx).decodeAudioData(i.slice(0))}catch{return this.ctx.decodeAudioData(i)}}volume(t){if(this.levels={music:t.music,effects:t.effects,voice:t.voice,muted:t.muted},!this.ctx)return;let e=this.ctx.currentTime,i=(r,a)=>{r.gain.cancelScheduledValues(e),r.gain.setTargetAtTime(a,e,.04)},n=r=>r*r;i(this.master,t.muted?0:1),i(this.music,n(t.music)*1.75),i(this.effects,n(t.effects)*1.5),i(this.voices,n(t.voice)*1.35)}sleep(t){this.away=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))}get on(){return this.ctx?.state==="running"&&!!this.hits}place(t){let e=this.game.world,i=e?.spot?.(t),n=e?.camera;if(!i)return[0,1];let r=Math.hypot(i.x-n.at.x,i.z-n.at.z),a=Math.max(8,n.eye.y);return[yn((i.x-n.at.x)/(a*.9),-.85,.85),yn(1.15-r/(a*2.2),.22,1)]}play(t,{gain:e=1,rate:i=1,wait:n=0,hook:r=-1,gas:a=0,quiet:o=!1}={}){if(this.ctx&&!this.hits){["strike","switch","seal"].includes(t)&&(this.waiting??=[]).push([t,{gain:e,rate:i,hook:r,gas:a}]);return}let l=this.desk?.hits[t];if(!l||!this.on||this.live>Cf)return;let c=this.ctx,h=c.currentTime+n;if(this.took[t]>h-.035)return;this.took[t]=h;let u=0,d=1;r>=0&&([u,d]=this.place(r)),a&&(i*=[1,1.06,.9,1.12,.84,.95,1.18,1.02][a%8]),o&&(e*=.5),this.fire(l,h,i*(1+(Math.random()-.5)*.03),e*d,u,r>=0?this.street:this.effects)}fire([t,e],i,n,r,a,o){let l=this.ctx,c=l.createBufferSource(),h=l.createGain(),u=l.createStereoPanner?.();c.buffer=this.hits,c.playbackRate.value=n,h.gain.value=r,c.connect(h),u?(u.pan.value=a,h.connect(u).connect(o)):h.connect(o),this.live++,c.onended=()=>{this.live--,h.disconnect(),u?.disconnect()},c.start(i,t,e)}coin(t,e){if(!this.on||this.live>Cf-6)return;let n=this.ctx.currentTime+.01,r=[2,5,9,0],a=Math.floor(n*5);if(this.tune){let{bpm:p,swing:f,length:x,chords:m}=this.tune,v=60/p,b=((n-this.began)%x+x)%x,M=Math.floor(b/v),_=b/v-M,A=_<f*.92?M+f:M+1;n+=Math.max(0,A*v-b),a=Math.round((n-this.began)/v*2);let S=(_<f?M+.5:M+1)%(x/v);r=m.findLast(y=>y[0]<=S+.01)?.[1]??r}this.slot!==a&&(this.slot=a,this.inSlot=new Set);let o=r[t%r.length],l=60+(o+12-60%12)%12+12*((t>>2)%2)+(e?12:0);if(this.inSlot.size>2||this.inSlot.has(l))return;this.inSlot.add(l);let[c,h]=Object.entries(Sx).reduce((p,f)=>Math.abs(p[1]-l)<=Math.abs(f[1]-l)?p:f),[u,d]=this.place(t);this.fire(this.desk.hits[c],n,2**((l-h)/12),(e?.62:.4)*d*(.8+Math.random()*.3)/Math.sqrt(this.inSlot.size),u,this.street)}async loop(t){if(this.loops[t])return this.loops[t];let e=this.ctx.createGain();e.gain.value=0,e.connect(["torch"].includes(t)?this.effects:this.street);let i=this.loops[t]={gain:e,to:0};try{let n=this.ctx.createBufferSource();n.buffer=await this.load(t),n.loop=!0,n.loopStart=this.desk.roll,n.loopEnd=this.desk.roll+this.desk.loops[t],n.connect(e),n.start(0,this.desk.roll+Math.random()*2),i.source=n}catch{delete this.loops[t]}return i}level(t,e,i=.5){let n=this.loops[t];if(!n){e>.02&&this.desk?.loops[t]&&this.loop(t);return}Math.abs(n.to-e)<.008&&e||n.to!==e&&(n.to=e,n.gain.gain.setTargetAtTime(e,this.ctx.currentTime,i))}torch(t,e=0){if(!this.on)return;this.level("torch",t?.55+e*.45:0,t?.05:.12);let i=this.loops.torch?.source;i&&t&&i.playbackRate.setTargetAtTime(.92+e*.16,this.ctx.currentTime,.1)}voice(t){let e=this.seconds[t];if(!e||!this.on||this.levels.muted||!this.levels.voice)return 0;this.hushVoice();let i=this.speaking={key:t};return this.duck.gain.setTargetAtTime(.34,this.ctx.currentTime,.12),this.load("voice/"+t).then(n=>{if(this.speaking!==i)return;let r=i.source=this.ctx.createBufferSource();r.buffer=n,r.connect(this.voices),r.start(),r.onended=()=>{this.speaking===i&&this.hushVoice()}}).catch(()=>{this.speaking===i&&this.hushVoice()}),e}hushVoice(){if(this.speaking){try{this.speaking.source?.stop()}catch{}this.speaking=null,this.duck.gain.setTargetAtTime(1,this.ctx.currentTime,.5)}}choose(t){if(t.mode===1)return"meter";if(t.mode===2)return["late","house","shore","meter"][(t.night+this.turn)%4];let e=Rf[yn(t.district,0,7)],i=[...new Set(Rf.slice(0,t.district+1))];return this.turn%3===2&&i.length>1?i[(this.turn+t.district)%i.length]:e}async start(t){if(!this.loading){this.loading=!0;try{let e=this.desk.tunes[t],i=this.ctx;if(this.parts?.name!==t){let r=await Promise.all(e.players.map(async a=>[a,await this.load(`${t}-${a}`)]));this.parts={name:t,buffers:Object.fromEntries(r)}}this.stop(1.2);let n=i.currentTime+(this.tune?1.6:.15);this.players={};for(let[r,a]of Object.entries(this.parts.buffers)){let o=i.createBufferSource(),l=i.createGain(),c=i.createStereoPanner?.();o.buffer=a,o.loop=!0,o.loopStart=e.roll,o.loopEnd=e.roll+e.length,l.gain.value=0,o.connect(l),c?(c.pan.value=bx[r],l.connect(c).connect(this.band)):l.connect(this.band),o.start(n,e.roll),this.players[r]={source:o,gain:l,to:0}}this.tune={...e,name:t},this.began=n,this.cycle=0,this.seat()}catch{this.failed=performance.now()}finally{this.loading=!1}}}stop(t){if(!this.players)return;let e=this.ctx.currentTime;for(let{source:i,gain:n}of Object.values(this.players))n.gain.setTargetAtTime(0,e,t/4),i.stop(e+t+.3);this.players=null}seat(){let t=this.size,e=this.tune.name,i=Lh[e].filter(l=>Af.indexOf(l)<Math.max(t,2)||l===Lh[e][0]),n=this.players,r=i[this.cycle%i.length],a=t>5&&this.cycle%2?i[(this.cycle+1)%i.length]:null,o=t>5?["guitar","accordion","piano",null][this.cycle%4]:null;Af.forEach((l,c)=>{if(!n[l])return;let h=Lh[e].includes(l),d=(this.finale==="dawn"?["piano","clarinet","vibes"].includes(l):h?l===r||l===a||this.finale&&t>7:c<t&&l!==o)&&t?h&&l!==r?.72:1:0;n[l].to!==d&&(n[l].to=d,n[l].gain.gain.setTargetAtTime(d,this.ctx.currentTime,d?.5:.9))})}update(t,e){if(!this.on||!this.desk)return;let i=this.game.world.camera,n=this.ctx.currentTime,r=yn(i.mix,0,1),a=yn((i.zoom-.9)/1.6,0,1);if((this.tock=(this.tock??0)+e)<.1)return;this.tock=0,this.open.gain.setTargetAtTime((1-r)*.95,n,.12),this.small.gain.setTargetAtTime(r*.8,n,.12),this.street.frequency.setTargetAtTime(r>.5?850:18e3,n,.2);let o=0,l=0;for(let b=0;b<t.hook_count;b++)t.signs[b].on&&t.hooks[b].kind!==U.BOARD&&(o++,t.hooks[b].open>.5&&l++);let c=t.folk_count,h=yn(c/260,0,1),u=t.mode===1?t.dawn:0;this.level("crowd1",yn(c/40,0,1)*(.5+a*.5)*(1-h*.4)),this.level("crowd2",h*(.6+a*.5)),this.level("rain",t.rain*(r>.5?1:.8)),this.level("downpour",t.rain>.75&&t.storm>40?(t.rain-.6)*1.6:0),this.level("hum",o?r>.5?.5:a*.8:0),this.level("water",t.rules&U.DRAWBRIDGE||t.pylon_count?.7:0),this.level("kitchen",l?a*yn(l/6,.3,1):0),this.level("dawn",u>.35?yn((u-.35)*1.8,0,1):0,2);let d=t.mode===2?9:Math.min(9,4+t.district),p=o/Math.max(1,t.hook_count),f=o===0?this.tune?1:0:yn(2+Math.floor(p*9),2,d),x=t.mode!==1?"":t.won&&u>.8||t.dawn>=1?"dawn":"all";if((f!==this.size||x!==this.finale)&&(this.size=x?9:f,this.finale=x,this.players&&this.seat()),!this.levels.music)return;if(!this.tune){this.turn=this.turn??0,o&&!this.loading&&!(performance.now()-this.failed<15e3)&&this.start(this.choose(t));return}let m=Math.floor((n-this.began)/this.tune.length);if(m>this.cycle&&this.players){if(this.cycle=m,m%4===0){this.turn++;let b=this.choose(t);if(b!==this.tune.name)return void this.start(b)}this.seat()}let v=t.mode*100+t.district+t.night*1e3;if(this.where!==void 0&&this.where!==v&&!this.loading){this.turn=0;let b=this.choose(t);this.where=v,b!==this.tune.name&&this.start(b)}this.where??=v}};var If="open-late:settings",Pf=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,wx=typeof matchMedia=="function"&&matchMedia("(prefers-contrast: more)").matches,Nh={quality:"auto",music:.7,effects:.8,voice:.9,muted:!1,captions:!0,motion:!Pf,steady:Pf,contrast:wx,wants:!1,bend:"hand",easy:!1,big:!1,nosteal:!1};function Lf(){let s={...Nh};try{let t=JSON.parse(localStorage.getItem(If)??"{}");for(let e in Nh)typeof t[e]==typeof Nh[e]&&(s[e]=t[e])}catch{}for(let t of["music","effects","voice"])s[t]=Math.min(1,Math.max(0,Number(s[t])||0));return s}function Nf(s){try{localStorage.setItem(If,JSON.stringify(s))}catch{}}function Dh(s){let t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency??4,i=s?.getExtension("WEBGL_debug_renderer_info"),n=i?String(s.getParameter(i.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software/i.test(n)?"low":t?e>=6?"medium":"low":/apple m\d|apple gpu|nvidia|radeon rx|geforce|arc\(/i.test(n)?"high":e>=8?"medium":"low"}var Uh=new URL("./",document.baseURI).href,Fh=class{async start(t,e,i){this.canvas=t,this.settings=Lf(),this.query=new URLSearchParams(location.search);let n=document.createElement("canvas").getContext("webgl2");this.tier=this.query.get("tier")??(this.settings.quality==="auto"?Dh(n):this.settings.quality),n?.getExtension("WEBGL_lose_context")?.loseContext(),i(.1),this.sound=new Yl(this,Uh+"sound/");let[r,a]=await Promise.all([sa.load(fetch(Uh+"game.wasm")),Fl.load(t,Uh,this.tier,i)]);this.city=r,this.world=a,this.seen={},this.where="bench",this.photo=!1,this.device=matchMedia("(pointer: coarse)").matches?"touch":"mouse",this.outside=new ql(this),this.bending=new Hl(this),this.hud=new Vl(this,e),this.radio=new Wl(this),this.saves=new Xl(this),this.input=new $l(this,t),this.paused=!1;let o=this.saves.load();o<0&&(r.call("new",1+Math.floor(Math.random()*2e9)),this.radio.say("start",{wait:1.2}));for(let l in this.settings)this.apply(l);this.resize(),addEventListener("resize",()=>this.resize());for(let l of["pointerdown","pointerup","touchend","keydown","click"])addEventListener(l,()=>this.sound.unlock(),{capture:!0,passive:!0});this.arrive(!0),o>60&&this.welcome(r.call("offline",o)),addEventListener("visibilitychange",()=>this.shown()),addEventListener("pagehide",()=>this.saves.keep()),this.last=performance.now(),this.loop=l=>{this.frame(l),requestAnimationFrame(this.loop)},this.query.has("hold")||requestAnimationFrame(this.loop)}go(t){if(this.where===t)return;this.where=t;let e=this.world.camera;e.goal=t==="bench"?1:0,t==="bench"&&(this.outside.clear(),this.bending.enter()),this.sound.play("whoosh",{gain:.35,rate:t==="bench"?1.15:.9}),this.hud.stale=!0}toggleBench(){this.photo||this.city.mode===1||(this.where==="bench"?this.bending.state==="idle"&&this.city.bends&&this.go("street"):(this.hud.close(),this.bending.ready()&&this.go("bench")))}watch(t,e=2.3,i=17){let n=this.world.spot(t),r=this.world.camera;r.focus(n.x+2,n.z-2.5,e),this.watching=i,this.home=r.zoomTo}unwatch(t){if(!this.watching)return;let e=this.world.camera;e.zoomTo!==this.home?this.watching=0:(this.watching-=t)<=0&&(this.watching=0,e.zoomTo=1,e.panTo.set(0,0))}bendFor(t){this.hud.close(),this.outside.clear(),this.where="",this.go("bench"),this.bending.enter(t)}arrive(t){let e=this.city;this.world.build(e),this.serial=e.serial,this.outside.clear(),this.outside.cursor=this.outside.over=-1;let i=!this.hung();return this.where="",this.go(t&&e.mode===0&&e.bends===0?"bench":"street"),this.world.camera.mix=this.where==="bench"?1:0,this.bending.enter(e.mode===0&&e.bends===0?this.outside.best():-1),this.hud.stale=!0,i}hung(){let t=0;for(let e=0;e<this.city.hook_count;e++)this.city.signs[e].on&&this.city.hooks[e].kind!==U.BOARD&&t++;return t}travel(t,e,i,n){this.travelling||(this.travelling=!0,this.radio.hush(),this.hud.close(),this.outside.clear(),this.sound.play("van"),this.hud.curtain(!0,e,i),setTimeout(()=>{t()===1?(this.arrive(!1),n?.()):this.sound.play("no"),this.saves.keep(),setTimeout(()=>{this.hud.curtain(!1),this.travelling=!1},1500)},1100))}moveOn(){let t=this.city.district+1;this.travel(()=>this.city.call("move_bench"),Qi[t].name,Qi[t].rule,()=>{for(let e of Ch[t].arrive)this.radio.say(e,{wait:1.5})})}startNight(t,e){this.travel(()=>this.city.call("start_night",t,Math.max(1,Math.min(9999,Math.floor(e)))),`Night ${e}`,"A street nobody has lit before.",()=>this.radio.say("n1",{again:!0,wait:1.5}))}revisit(t){this.travel(()=>this.city.call("revisit",t),Qi[t].name,"Dark again, for the fun of it.")}skyline(){this.city.call("skyline")&&(this.radio.hush(),this.go("street"),this.hud.stale=!0)}lightsOut(){this.city.call("lights_out")&&(this.hud.stale=!0)}bridge(){let t=this.city;t.rules&U.DRAWBRIDGE&&t.call("bridge",t.bridge_up?0:1)&&(this.hud.stale=!0)}nextFuse(){let t=this.city;t.mode!==1&&t.call("habit",U.FUSEBOARD)&&t.call("fuse",(t.fuse+1)%3)&&(this.sound.play("switch",{gain:.7}),this.hud.stale=!0)}bought(t){(t===U.GOLD_GAS||t===U.ARGON_GAS)&&(this.bending.gas=t===U.GOLD_GAS?1:2),this.world.signs.syncStrokes(this.city)}welcome(t){this.radio.say("away",{again:!0,wait:.8}),t>0&&this.hud.toast(`${ye(t)} taken while you were out.`)}reset(){this.saves.wipe(),location.reload()}set(t,e){this.settings[t]=e,Nf(this.settings),this.apply(t),t==="quality"&&(e==="auto"?Dh(this.world.engine.renderer.getContext()):e)!==this.tier&&this.hud.toast("The picture will change next time you load the street.")}apply(t){let e=this.settings[t],i=document.body.classList;["music","effects","voice","muted"].includes(t)&&this.sound.volume(this.settings),t==="muted"&&this.hud.setMuted(e),t==="motion"&&(this.world.camera.calm=!e,i.toggle("still",!e)),t==="steady"&&(this.world.steady=e),t==="contrast"&&i.toggle("contrast",e),t==="big"&&i.toggle("big",e),t==="wants"&&(this.world.wishes.mesh.visible=e),t==="captions"&&!e&&this.hud.caption(null),this.hud.stale=!0}setDevice(t){this.device!==t&&(this.device=t,document.body.dataset.device=t,this.hud.stale=!0)}resize(){this.world.resize(innerWidth,innerHeight,devicePixelRatio||1),this.hud.pads()}shown(){if(document.hidden)this.leftAt=Date.now(),this.saves.keep(),this.sound.sleep(!0);else{this.sound.sleep(!1);let t=(Date.now()-(this.leftAt??Date.now()))/1e3;this.last=performance.now(),t>60&&this.welcome(this.city.call("offline",t))}}frame(t){let e=Math.min(.1,Math.max(0,(t-this.last)/1e3));this.last=t,this.step(e,!0),this.pace(e)}step(t,e){let i=this.city;if(this.input.update(t),!(this.hud.panel==="menu"||this.travelling))for(let r=t;r>1e-6;r-=1/30)i.tick(Math.min(r,1/30));this.hear(),this.unwatch(t),this.bending.update(t),this.outside.update(),this.radio.update(t),this.sound.update(i,t),e&&this.world.update(i,t),this.hud.update(t),Date.now()-(this.saves.last??0)>8e3&&this.saves.keep()}pace(t){this.settings.quality!=="auto"||document.hidden||this.query.has("tier")||(this.slow=(this.slow??0)+(t>1/36?t:-t*.7),this.slow<0&&(this.slow=0),this.slow>3.5&&(this.slow=0,this.world.engine.ease(),this.resize()))}hear(){let t=this.city,e=this.world,i=this.sound;for(t.serial-this.serial>64&&(this.serial=t.serial-64);this.serial<t.serial;this.serial++){let n=t.signals[this.serial%64],r=n.which,a=n.value;switch(n.kind){case U.EV_VISIT:{let o=r>=100&&r<200,l=r%100,c=r<200&&l<t.hook_count?e.spot(l):null,h=c?c.x:n.x*6,u=c?c.z+.6:e.street.at(n.z),d=c?3:2.2,p=o?"#fff0b8":"#ffc98a";e.coin(h,d,u,o),i.coin(l,o),a>0&&this.hud.float(h,d+1,u,`+${ye(a)}`,p),r===251&&e.glitter(h,3,u,[1,.6,.8],6),this.seen.visit||(this.seen.visit=1,this.radio.say("under"));break}case U.EV_OPEN:{let o=e.spot(r);i.play("shutter",{hook:r}),o&&e.glitter(o.x,2.2,o.z+1,Ye(a),46),this.radio.say(a===1?"gold":a===2?"calm":"open"),this.watching&&(this.watching=Math.min(this.watching,3.5)),this.settings.motion&&(e.camera.shake=.05);break}case U.EV_LEVEL:{let o=e.spot(r);i.play("level",{hook:r}),o&&e.glitter(o.x,o.H,o.z,[1,.75,.4],30);break}case U.EV_NIGHT:{this.radio.say("h4",{wait:1});let o=n.x*6,l=e.street.at(n.z);i.play("night",{quiet:!0}),e.star(o,2.6,l),this.hud.float(o,3.8,l,`full night +${ye(a)}`,"#ffe9a8");break}case U.EV_JACKPOT:{i.play("level"),this.hud.float(n.x*6,4,e.street.at(n.z),`last dance +${ye(a)}`,"#ffd23e");break}case U.EV_HANG:e.signs.syncStrokes(t),a>0&&(e.strike(r),i.play("hammer",{hook:r}),i.play("strike",{hook:r,gas:t.signs[r].gas,gain:.5})),this.seen.lit||(this.seen.lit=1,this.radio.say("lit",{wait:1.6,cut:!0})),this.hud.stale=!0;break;case U.EV_ARM:e.signs.syncStrokes(t),i.play("seal",{gain:.35}),this.hud.stale=!0;break;case U.EV_CREW:case U.EV_KEEPER:e.signs.syncStrokes(t),e.strike(r),i.play("hammer",{hook:r});break;case U.EV_KINK:this.where==="bench"&&i.play("crack",{gain:.3});break;case U.EV_WANT:i.play("ask",{hook:r});break;case U.EV_THANKS:{let o=e.spot(r);i.play("level",{hook:r}),o&&(this.hud.float(o.x,o.H+1,o.z,`just what they wanted +${ye(a)}`,"#ffe9a8"),e.glitter(o.x,o.H,o.z,[1,.5,.7],60));break}case U.EV_SHOW:i.play("applause",{hook:r});break;case U.EV_STORM:a&&(i.play("thunder"),this.radio.say("storm",{remark:!0,again:!this.seen.storm}),this.seen.storm=1);break;case U.EV_SAG:a?(i.play("sag"),this.radio.say("sag",{remark:!0,again:!this.seen.sag}),this.seen.sag=1):i.play("strike",{gain:.5});break;case U.EV_TRAM:i.play("tram",{gain:.6});break;case U.EV_BRIDGE:i.play("bridge");break;case U.EV_FERRY:i.play("ferry");break;case U.EV_BUS:i.play("bus"),e.traffic.callBus(r,t);break;case U.EV_BOARD:{e.lease(t,r);let o=e.spot(r);i.play("crack"),i.play("level"),o&&e.glitter(o.x,5,o.z+1,[.8,.9,1],120),this.hud.toast("The white board\u2019s gone out. The bracket is yours.");break}case U.EV_SHAPE:break;case U.EV_BUSKER:this.hud.stale=!0;break;case U.EV_FIT:break;case U.EV_PARADE:{i.play("parade",{hook:r});let o=e.spot(r);o&&e.glitter(o.sign[0],o.sign[1],o.sign[2]+.5,[1,.75,.35],60),this.hud.toast(`${a} people fall in behind the drum.`),this.hud.stale=!0;break}case U.EV_FOG:a&&i.play("foghorn",{gain:.8});break;case U.EV_LEASE:{e.lease(t,r),i.play("sag",{hook:r,gain:.7}),this.hud.toast("Halcyon has rented a corner nobody was using. Two bright signs close by will win it back."),this.hud.stale=!0;break}case U.EV_FIZZ:i.play("fizz",{hook:r});break;case U.EV_STEP:{i.play("goal");for(let o of[Ch[t.district].steps[r-1]??[]].flat())this.radio.say(o,{wait:.8});this.hud.stale=!0;break}case U.EV_READY:i.play("ready"),this.hud.stale=!0;break;case U.EV_PYLON:i.play("strike"),i.play("level");break;case U.EV_SKYLINE:i.play("switch");for(let[o,l]of[["sky",7],["boats",6],["dawn",26]])this.radio.say(o,{again:!0,wait:l});break;case U.EV_DAWN:this.radio.say("off",{again:!0,wait:.5});break;case U.EV_END:i.play("switch",{rate:.8}),this.radio.say("end",{again:!0,wait:1.5});break;case U.EV_MEDAL:i.play("ready"),this.radio.say("n2",{again:!0,wait:1});break}}}},Df=new Fh,Ex=document.querySelector(".loading i"),Tx=s=>{console.error(s);let t=document.querySelector(".loading");t.innerHTML=s.message==="webgl2"?"<h1>Open Late</h1><p>This browser can\u2019t draw the street: it needs WebGL 2. A current Chrome, Firefox, Edge or Safari will.</p>":'<h1>Open Late</h1><p>The street didn\u2019t load. Check your connection and try again.</p><p><button onclick="location.reload()">Try again</button></p>',t.classList.remove("gone")};Df.start(document.querySelector("canvas"),document.querySelector("#hud"),s=>{Ex.style.transform=`scaleX(${s})`}).then(()=>{document.querySelector(".loading").classList.add("gone"),window.openLate=Df},Tx);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
