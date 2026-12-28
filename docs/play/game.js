var bn={Sign:[["on","u64",0,0],["gas","u64",0,8],["bright","u64",0,16],["link","u64",0,24],["owner","u64",0,32],["shape","u64",0,40],["stamp","u64",0,48],["visits","u64",0,56],["clean","f64",0,64],["length","f64",0,72],["turns","f64",0,80],["age","f64",0,88],["wear","f64",0,96],["lit","f64",0,104],["lure","f64",0,112],["reach","f64",0,120],["watts","f64",0,128],["crowd","f64",0,136],["idle","f64",0,144]],Hook:[["kind","u64",0,0],["tile","u64",0,8],["house","u64",0,16],["face","u64",0,24],["level","u64",0,32],["patrons","u64",0,40],["inside","u64",0,48],["waiting","u64",0,56],["open","f64",0,64],["trade","u64",0,72],["takings","f64",0,80],["x","f64",0,88],["z","f64",0,96],["y","f64",0,104],["grip","f64",0,112],["show","f64",0,120],["fit","u64",0,128]],Signal:[["kind","u64",0,0],["x","f64",0,8],["z","f64",0,16],["value","f64",0,24],["which","u64",0,32]],City:[["version","u64",0,0],["seed","u64",0,8],["clock","f64",0,16],["mode","u64",0,24],["district","u64",0,32],["furthest","u64",0,40],["won","u64",0,48],["rules","u64",0,56],["night","u64",0,64],["plan_number","u64",0,72],["medals","u64",0,80],["coins","f64",0,88],["earned","f64",0,96],["lifetime","f64",0,104],["regulars","u64",0,112],["regulars_ever","u64",0,120],["income","f64",0,128],["tools","u64",96,136],["charter","u64",24,904],["build","u64",0,1096],["ranks","u64",5,1104],["shapes","u64",24,1144],["step","u64",0,1336],["mark","u64",0,1344],["ready","u64",0,1352],["nights","u64",0,1360],["nights_ever","u64",0,1368],["visits","u64",0,1376],["opened","u64",0,1384],["best_walk","u64",0,1392],["bends","u64",0,1400],["glass","u64",0,1408],["buzz","f64",0,1416],["supply","f64",0,1424],["demand","f64",0,1432],["footfall","f64",0,1440],["share","f64",0,1448],["truth","u64",0,1456],["rain","f64",0,1464],["storm","f64",0,1472],["sag","f64",0,1480],["sag_clock","f64",0,1488],["arm","f64",0,1496],["arm_on","u64",0,1504],["arm_stamp","u64",0,1512],["crew","f64",0,1520],["crew_on","u64",0,1528],["crew_hook","u64",0,1536],["keeper","f64",0,1544],["want_hook","u64",0,1552],["want_shape","u64",0,1560],["want_gas","u64",0,1568],["want_clock","f64",0,1576],["wants_done","u64",0,1584],["tram","f64",2,1592],["tram_wait","f64",2,1608],["tram_load","u64",2,1624],["rides","u64",0,1640],["stops","u64",8,1648],["stop_count","u64",0,1712],["bridge_up","u64",0,1720],["bridge_lift","f64",0,1728],["ferry","f64",0,1736],["ferry_load","u64",0,1744],["bus","f64",0,1752],["busker","u64",0,1760],["listening","u64",0,1768],["listened","u64",0,1776],["parade_rest","f64",0,1784],["parade_at","u64",0,1792],["paraded","u64",0,1800],["fog","f64",0,1808],["fog_clock","f64",0,1816],["fog_nights","u64",0,1824],["lease_rest","f64",0,1832],["held","f64",0,1840],["fuse","u64",0,1848],["fuse_nights","u64",0,1856],["pylons","u64",12,1864],["pylon_charge","f64",12,1960],["pylon_count","u64",0,2056],["pylon_lit","u64",0,2064],["dawn","f64",0,2072],["bending","u64",0,2080],["tip_x","f64",0,2088],["tip_y","f64",0,2096],["aim_x","f64",0,2104],["aim_y","f64",0,2112],["heat","f64",0,2120],["dots","u64",0,2128],["run","f64",0,2136],["strain","f64",0,2144],["kinks","u64",0,2152],["in_hand","u64",0,2160],["wide","u64",0,2168],["tall","u64",0,2176],["hook_count","u64",0,2184],["gate_count","u64",0,2192],["folk_count","u64",0,2200],["pulse","f64",0,2208],["serial","u64",0,2216],["made","f64",0,2224],["made_clock","f64",0,2232],["signs","Sign",48,2240],["rack","Sign",8,9536],["stamps","Sign",8,10752],["hooks","Hook",48,11968],["gates","u64",10,18496],["gate_clock","f64",10,18576],["gate_pull","f64",10,18656],["signals","Signal",64,18736],["strokes","f32",8192,21296],["raw_x","f32",512,54064],["raw_y","f32",512,56112],["raw_heat","f32",512,58160],["raw_strain","f32",512,60208],["px","f32",640,62256],["pz","f32",640,64816],["vx","f32",640,67376],["vz","f32",640,69936],["stride","f32",640,72496],["timer","f32",640,75056],["lane","f32",640,77616],["state","u32",640,80176],["want","u32",640,82736],["goal","u32",640,85296],["next","u32",640,87856],["walk","u32",640,90416],["streak","u32",640,92976],["tastes","u32",640,95536],["look","u32",640,98096],["hop","u32",640,100656],["chased","u32",640,103216],["extra","u32",640,105776],["seen","u64",640,108336],["head","u32",416,113456],["after","u32",640,115120],["tiles","u8",416,117680],["steps","u8",24128,118096]]},Si={Sign:152,Hook:136,Signal:40,City:142224},L={W:26,H:16,TILES:416,HOOKS:48,FOLK:640,GATES:10,RACK:8,STAMPS:8,TOOLS:96,CHARTER:24,RANKS:5,DOTS:64,SHAPES:24,DISTRICTS:8,PYLONS:12,FAR:255,CAP:1e18,NEON:0,GOLD:1,ARGON:2,ROSE:3,EMBER:4,TIDE:5,VIOLET:6,WALL:0,STREET:1,ARCADE:2,WATER:3,BRIDGE:4,STOP:5,GATE:6,FERRY:7,SHOP:8,HOUSE:9,VENUE:1,POST:2,THEATRE:3,BOARD:4,RAIN:1,SHOWS:2,TRAMS:4,DRAWBRIDGE:8,RIVAL:16,BROWNOUT:32,SKYLINE:64,NO_GRID:128,FEW_SIGNS:256,HARD_RAIN:512,RUSH:1024,BUSKERS:2048,FITTINGS:4096,PARADES:8192,FOG:16384,LEASES:32768,FUSEBOARD:65536,EV_VISIT:1,EV_OPEN:2,EV_LEVEL:3,EV_NIGHT:4,EV_HANG:5,EV_BUY:6,EV_ARRIVE:7,EV_WANT:8,EV_THANKS:9,EV_SHOW:10,EV_STORM:11,EV_SAG:12,EV_TRAM:13,EV_BRIDGE:14,EV_FERRY:15,EV_BUS:16,EV_BOARD:17,EV_STEP:18,EV_READY:19,EV_ARM:20,EV_CREW:21,EV_KEEPER:22,EV_KINK:23,EV_PYLON:24,EV_SKYLINE:25,EV_DAWN:26,EV_END:27,EV_SHAPE:28,EV_JACKPOT:29,EV_MEDAL:30,EV_FIZZ:31,EV_BUSKER:32,EV_FIT:33,EV_PARADE:34,EV_FOG:35,EV_LEASE:36,WALKING:1,STANDING:2,HOMEWARD:3,QUEUEING:4,ABOARD:5,STARING:6,INDOORS:7,PAIRED:256,DOG:512,FERRIED:1024,EDGE_X:1.7,EDGE_Y:1.1,BENDS:8,LISTENING:8,HEARD:2048,MARCHING:4096,HABIT_STEP:4,COUNTER:1,LOUNGE:2,PARADE_LENGTH:3,PARADE_REST:75,TRAM_ROOM:60,FERRY_PASS:7,ASK_SIGNS:1,ASK_SHOPS:2,ASK_NIGHTS:3,ASK_WALK:4,ASK_TOOL:5,ASK_CHASE:6,ASK_BOARDS:7,ASK_SAGS:8,ASK_FERRIES:9,ASK_PYLONS:10,ASK_GROWN:11,ASK_WISHES:12,ASK_RIDES:13,ASK_LISTENED:14,ASK_FITTED:15,ASK_PARADED:16,ASK_FOGGED:17,ASK_HELD:18,ASK_FUSED:19,ASK_TALL:20,STEPS:7,PYLON_FILL:45,DAWN_LENGTH:75,MEDALS:6,RIBBON:0,STEADY:1,LONG:2,DOUBLE:3,PUMP:4,PATTERN:5,ANNEAL:6,COBALT:7,TWIN_TORCH:8,TRIPLE:9,STAMP:10,HANDS:11,GOLD_GAS:12,ARGON_GAS:13,MANIFOLD:14,RICH_NEON:15,RICH_GOLD:16,RICH_ARGON:17,ROSE_MIX:18,EMBER_MIX:19,TIDE_MIX:20,VIOLET_MIX:21,PHOSPHOR:22,AFTERGLOW:23,WORD:24,FRIEND:25,SHOES:26,HANDBILLS:27,UMBRELLAS:28,BUS:29,SONG:30,COUPLES:31,DOGS:32,DANCERS:33,LETTERS:34,FAMILIES:35,OIL:36,TABLES:37,TIPS:38,STOREY:39,WINDOWS:40,KITCHENS:41,BANDS:42,ROOFS:43,LOYALTY:44,MARKET:45,SPECIAL:46,ROAD:47,ARM:48,LADDER:49,CAM:50,CHART:51,POLISH:52,TRACING:53,KEEPERS:54,FOREMAN:55,VAN:56,GANG:57,SECOND_ARM:58,BOARD_OP:59,FUSES:60,ELECTRODES:61,TAP:62,COPPER:63,RELAY:64,QUICK:65,LONG_RELAY:66,CAPACITORS:67,PLATES:68,DYNAMO:69,BRAKES:70,CIRCUIT:71,HOODS:72,PUDDLES:73,LANTERNS:74,STAGE:75,BILL:76,TRAM_TWO:77,CONDUCTOR:78,BRIDGEKEEPER:79,FERRY_LAMPS:80,SHOULDER:81,HECKLER:82,FAR_SHORE:83,HAT:84,FIDDLE:85,HATCH:86,CHAIRS:87,DRUM:88,STREAMERS:89,FOG_LAMPS:90,FOGHORN:91,TENANTS:92,SIT_IN:93,SPARE_FUSE:94,CANDLES:95,M_BIG:0,M_GRAVITY:1,M_ROOM:2,M_BEACON:3,M_ENCORE:4,M_LANDMARK:5,M_SPECTACLE:6,M_MONUMENT:7,C_RUNNING:0,C_MOMENTUM:1,C_SLIPSTREAM:2,C_FUSE:3,C_ROUND:4,C_DYNAMO:5,C_AFTERIMAGE:6,C_LAST:7,N_COMPANY:0,N_SMALL:1,N_FENCE:2,N_POTLUCK:3,N_PARTY:4,N_USUAL:5,N_STRING:6,N_KNOWS:7,R_PULL:0,R_PAY:1,R_POWER:2,R_CROWD:3,R_REACH:4,NONE:255},zi=[{key:"RIBBON",name:"Ribbon Burner",note:"A wider flame. Tight curves stay clean at twice the speed."},{key:"STEADY",name:"Steady Rest",note:"A leather pad for your wrist. The wobble goes out of every stroke."},{key:"LONG",name:"Long Glass",note:"Tubes half as long again, and signs seen two streets further away."},{key:"DOUBLE",name:"Double Outline",note:"A second tube around every sign. Pull up 60%."},{key:"PUMP",name:"Quick Pump",note:"New signs burst alight: double pull for their first minute."},{key:"PATTERN",name:"Pattern Light",note:"The right picture in the right gas pulls twice as hard."},{key:"ANNEAL",name:"Annealing Oven",note:"Signs settle in. Pull grows as they stay up, to +60%."},{key:"COBALT",name:"Cobalt Goggles",note:"Bends over 90% clean are masterpieces. People pay double beneath them."},{key:"TWIN_TORCH",name:"Second Torch",note:"Every bend makes two signs."},{key:"TRIPLE",name:"Triple Outline",note:"A third tube. Pull up another 60%."},{key:"STAMP",name:"Signature Stamp",note:"Each copy of a signature makes the others pull 8% harder, to +80%."},{key:"HANDS",name:"Mother's Hands",note:"No sign on the street is less than 90% clean, whoever bent it."},{key:"GOLD_GAS",name:"Gold Gas",note:"Gold makes people dance. Opens dance halls."},{key:"ARGON_GAS",name:"Argon Gas",note:"Blue calms people down. Opens tea rooms, and finishes a full night."},{key:"MANIFOLD",name:"Gas Manifold",note:"Change the gas in a hanging sign for nothing, and the shop keeps its trade."},{key:"RICH_NEON",name:"Rich Neon",note:"Hungry people order twice. Food pays double."},{key:"RICH_GOLD",name:"Rich Gold",note:"Dancing spills outdoors and draws a crowd: gold pulls 50% harder."},{key:"RICH_ARGON",name:"Rich Argon",note:"A rested person forgets where they've been and starts the night again."},{key:"ROSE_MIX",name:"Rose Mix",note:"A gas that feeds and calms at once."},{key:"EMBER_MIX",name:"Ember Mix",note:"A gas that feeds and dances at once."},{key:"TIDE_MIX",name:"Tide Mix",note:"A gas that dances and calms at once, and holds twice the crowd."},{key:"VIOLET_MIX",name:"Violet Mix",note:"Seen from anywhere on the block. Nobody spends a thing under it."},{key:"PHOSPHOR",name:"Phosphor Coat",note:"Tubes store light. Signs hold most of their glow when the grid sags."},{key:"AFTERGLOW",name:"Afterglow",note:"People carry the colour with them. Every stop in tune adds 45%, not 25%."},{key:"WORD",name:"Word of Mouth",note:"Half as many people again turn up."},{key:"FRIEND",name:"Bring a Friend",note:"One in three arrives with somebody."},{key:"SHOES",name:"Good Shoes",note:"Everybody makes two more stops before bed."},{key:"HANDBILLS",name:"Handbills",note:"People at the edge of the block notice signs three tiles further in."},{key:"UMBRELLAS",name:"Umbrella Stand",note:"Nobody goes home because of the rain."},{key:"BUS",name:"Night Bus",note:"A bus drops ten people at a corner every half minute."},{key:"SONG",name:"Walking Song",note:"The whole street hums it. People walk 35% faster."},{key:"COUPLES",name:"Table for Two",note:"People who came together pay 60% more."},{key:"DOGS",name:"Dog Walkers",note:"One in eight has a dog, and a dog never wants to go home."},{key:"DANCERS",name:"Street Dancers",note:"Three stops in tune and they dance as they walk, paying as they go."},{key:"LETTERS",name:"Letters Home",note:"Every full night is worth half a regular more."},{key:"FAMILIES",name:"Whole Families",note:"They come in fours."},{key:"OIL",name:"Shutter Oil",note:"One person at the door is enough to roll it up, not three."},{key:"TABLES",name:"Pavement Tables",note:"Six more seats outside every shop."},{key:"TIPS",name:"Tip Jar",note:"Stops in tune pay half as much again."},{key:"STOREY",name:"Second Storey",note:"Shops can grow to a third level, with the lights on upstairs."},{key:"WINDOWS",name:"Warm Windows",note:"An open shop glows. Its sign is seen two tiles further."},{key:"KITCHENS",name:"Shared Kitchens",note:"Next door to a different trade, a shop takes 35% more."},{key:"BANDS",name:"House Bands",note:"Dance halls hire musicians at level two and pull 60% harder."},{key:"ROOFS",name:"Roof Gardens",note:"A fourth level, with twice the seats and trees on top."},{key:"LOYALTY",name:"Loyalty Card",note:"Three stops elsewhere and people are ready to come back."},{key:"MARKET",name:"Night Market",note:"Every signpost becomes a stall that takes money."},{key:"SPECIAL",name:"House Special",note:"Each level of a shop adds 40% to what it takes."},{key:"ROAD",name:"One for the Road",note:"Everyone stops once more on the way home."},{key:"ARM",name:"Burner Arm",note:"A machine that repeats your favourite bend."},{key:"LADDER",name:"Ladder Crew",note:"Two people and a ladder hang whatever is on the rack."},{key:"CAM",name:"Sharper Cam",note:"The arm bends twice as fast."},{key:"CHART",name:"Colour Chart",note:"The crew hangs whichever gas that corner is missing."},{key:"POLISH",name:"Polishers",note:"They wipe the rain off so you don't have to. Signs stop fizzing."},{key:"TRACING",name:"Tracing Paper",note:"The arm copies your bend perfectly instead of three-quarters as well."},{key:"KEEPERS",name:"Keepers' Ladder",note:"Shopkeepers of level two hang signs on the empty hooks near them."},{key:"FOREMAN",name:"Night Foreman",note:"The crew takes down the weakest sign when it has a better one."},{key:"VAN",name:"Bigger Van",note:"Room for eight signs on the rack, not four."},{key:"GANG",name:"Cable Gang",note:"The crew joins signs into chases by itself."},{key:"SECOND_ARM",name:"Second Arm",note:"Two bends at a time, alternating your signatures."},{key:"BOARD_OP",name:"Switchboard",note:"Dims signs nobody is near and brightens the busy ones."},{key:"FUSES",name:"New Fuses",note:"Forty more watts from the old grid."},{key:"ELECTRODES",name:"Cold Electrodes",note:"Every sign draws a quarter less."},{key:"TAP",name:"Bright Tap",note:"Turn any sign up: three more tiles of reach and 60% more pull for double the watts."},{key:"COPPER",name:"Copper Main",note:"The grid carries 60% more."},{key:"RELAY",name:"Chase Relay",note:"Join signs so they fire in turn and carry a crowd down the line."},{key:"QUICK",name:"Quick Relay",note:"A crowd on a chase moves at twice the pace."},{key:"LONG_RELAY",name:"Long Relay",note:"Every link along a chase pays 12% more than the last."},{key:"CAPACITORS",name:"Capacitor Bank",note:"Brownouts bite half as deep."},{key:"PLATES",name:"Pavement Plates",note:"Every footstep makes twice the power."},{key:"DYNAMO",name:"Dance Floor Dynamo",note:"Dancers make six times what walkers do."},{key:"BRAKES",name:"Tram Brakes",note:"Every tram that stops puts sixty watts back for a while."},{key:"CIRCUIT",name:"Open Circuit",note:"Power you don't use turns into pull, up to double."},{key:"HOODS",name:"Rain Hoods",note:"Rain no longer cuts how far a sign is seen."},{key:"PUDDLES",name:"Puddle Light",note:"Rain makes signs reach four tiles further. Let it pour."},{key:"LANTERNS",name:"Storm Lanterns",note:"Storms bring people out: arrivals up by half while it rains."},{key:"STAGE",name:"Stage Door",note:"Shows let out twice the crowd, already in tune."},{key:"BILL",name:"Double Bill",note:"Shows run twice as often."},{key:"TRAM_TWO",name:"Second Tram",note:"Another car on the line."},{key:"CONDUCTOR",name:"Conductor's Bell",note:"Riders step off in tune with whatever comes next."},{key:"BRIDGEKEEPER",name:"Bridge Keeper",note:"The bridges open for the ferry and close behind it by themselves."},{key:"FERRY_LAMPS",name:"Ferry Lamps",note:"The ferry brings twice as many."},{key:"SHOULDER",name:"Warm Shoulder",note:"People who tire of a white board look for one of your signs, not a bed."},{key:"HECKLER",name:"Heckler's Corner",note:"White boards lose their grip twice as fast."},{key:"FAR_SHORE",name:"Letters to the Far Shore",note:"Ferries come twice as often, and everyone aboard pays double."},{key:"HAT",name:"Bigger Hat",note:"People who stop for the busker tip three times as much."},{key:"FIDDLE",name:"Second Fiddle",note:"The busker plays to twice the crowd, and is heard two tiles away."},{key:"HATCH",name:"Hatch and Bell",note:"A counter serves people in half the time again."},{key:"CHAIRS",name:"Deep Armchairs",note:"A lounge sends people out with two more stops in them, not one."},{key:"DRUM",name:"Big Drum",note:"A parade gathers people from twice as far away."},{key:"STREAMERS",name:"Paper Streamers",note:"Everybody who finishes a parade pays double for it."},{key:"FOG_LAMPS",name:"Fog Lamps",note:"Fog takes a fifth off how far a cool colour is seen, not half."},{key:"FOGHORN",name:"Foghorn",note:"In fog the ferry finds its way twice as fast."},{key:"TENANTS",name:"Tenants' Club",note:"Halcyon has to wait twice as long before it can rent a quiet corner."},{key:"SIT_IN",name:"Sit-In",note:"A corner won back from Halcyon opens again already busy."},{key:"SPARE_FUSE",name:"Spare Fuse",note:"Two colours stay lit through a brownout, not one."},{key:"CANDLES",name:"Candlelight",note:"During a brownout everything costs double, and nobody minds."}],iu=[{key:"M_BIG",name:"Big Glass",note:"Signs are twice the size and pull three times as hard for twice the watts. Only eight can hang, but each wakes the dark shops beside it."},{key:"M_GRAVITY",name:"Gravity",note:"Each person under a sign makes it pull 6% harder."},{key:"M_ROOM",name:"Standing Room",note:"Shops hold two and a half times as many."},{key:"M_BEACON",name:"Beacon",note:"Every sign is seen five tiles further."},{key:"M_ENCORE",name:"Encore",note:"A packed house pays: 5% more for each person at the stop."},{key:"M_LANDMARK",name:"Landmark",note:"A sign with sixty visits never gets old. People come back to it."},{key:"M_SPECTACLE",name:"Spectacle",note:"Your cleanest sign is seen from every way in."},{key:"M_MONUMENT",name:"Monument",note:"The most visited sign on the block takes double."},{key:"C_RUNNING",name:"Running Light",note:"On a chase every stop is just what they were after, whatever the gas."},{key:"C_MOMENTUM",name:"Momentum",note:"Each link pays 20% more than the one before."},{key:"C_SLIPSTREAM",name:"Slipstream",note:"A chased crowd sweeps up everyone it passes."},{key:"C_FUSE",name:"Long Fuse",note:"A link holds however far apart the signs are."},{key:"C_ROUND",name:"Round and Round",note:"A chase can join its own tail, and people will do a second lap."},{key:"C_DYNAMO",name:"Dynamo",note:"People on a chase make double power."},{key:"C_AFTERIMAGE",name:"Afterimage",note:"Signs on a chase pull 80% harder."},{key:"C_LAST",name:"Last Dance",note:"Reach the end of a chase of six or more and the whole walk pays again."},{key:"N_COMPANY",name:"Good Company",note:"Every lit sign within four tiles adds 12% pull and pay."},{key:"N_SMALL",name:"Small Glass",note:"Signs cost half as much and draw a third less."},{key:"N_FENCE",name:"Over the Fence",note:"Shopkeepers hang signs twice as often, and need no level to start."},{key:"N_POTLUCK",name:"Potluck",note:"A shutter going up brings its neighbours halfway to theirs."},{key:"N_PARTY",name:"Block Party",note:"Every full night pays each open shop."},{key:"N_USUAL",name:"The Usual",note:"Two stops elsewhere and people come back."},{key:"N_STRING",name:"String Lights",note:"Neighbouring signs share power: 5% less each, to 40%."},{key:"N_KNOWS",name:"Everybody Knows",note:"Each open shop adds 4% to every other."}],nu=[{key:"R_PULL",name:"Purer Gas",note:"Pull up 20%, for 12% more watts."},{key:"R_PAY",name:"Fair Prices",note:"Takings up 25%."},{key:"R_POWER",name:"More Copper",note:"Supply up by 15% of what the grid gives."},{key:"R_CROWD",name:"Wider Pavements",note:"Arrivals up 15% and room for more."},{key:"R_REACH",name:"Taller Frames",note:"Reach up half a tile."}],ws=[{name:"Torch",line:"What your hands can do"},{name:"Gas",line:"What a colour does to people"},{name:"People",line:"Who comes, and how long they stay"},{name:"Shops",line:"What a woken block turns into"},{name:"Crew",line:"Hands that aren't yours"},{name:"Grid",line:"Power and what to do with it"},{name:"City",line:"Weather, trams, water and white light"},{name:"Street",line:"What happens between the signs"}],su=[{name:"Magnet",line:"Few signs, enormous"},{name:"Current",line:"Chases, and crowds that never stand still"},{name:"Neighbourhood",line:"Many small signs that raise each other"}];var ru={f64:[Float64Array,8],u64:[BigUint64Array,8],f32:[Float32Array,4],u32:[Uint32Array,4],u8:[Uint8Array,1]};function au(r,t,e){let i={};for(let[n,s,a,o]of bn[t]){if(a)continue;let l=(e+o)/8;s==="f64"?Object.defineProperty(i,n,{get:()=>r.f64[l],set:h=>{r.f64[l]=h},enumerable:!0}):Object.defineProperty(i,n,{get:()=>Number(r.u64[l]),set:h=>{r.u64[l]=BigInt(h)},enumerable:!0})}return i}var oa=class r{static async load(t){let{instance:e}=t instanceof ArrayBuffer||ArrayBuffer.isView(t)?await WebAssembly.instantiate(t,{}):await WebAssembly.instantiateStreaming(t,{}).catch(async()=>WebAssembly.instantiate(await(await t).clone().arrayBuffer(),{}));return new r(e.exports)}constructor(t){this.wasm=t,t.__wasm_call_ctors?.(),this.at=t.blood_alloc(Si.City,16)>>>0,this.spare=t.blood_alloc(Si.City,16)>>>0,this.scratch=t.blood_alloc(1024,16)>>>0,this.views(),new Uint8Array(t.memory.buffer,this.at,Si.City).fill(0),Object.defineProperties(this,Object.getOwnPropertyDescriptors(au(this,"City",this.at)));for(let[e,i,n,s]of bn.City)n&&Si[i]&&(this[e]=Array.from({length:n},(a,o)=>au(this,i,this.at+s+o*Si[i])));this.outlines=new Map}views(){let t=this.wasm.memory.buffer;if(this.buffer!==t){this.buffer=t,this.f64=new Float64Array(t),this.u64=new BigUint64Array(t);for(let[e,i,n,s]of bn.City)n&&ru[i]&&(this[e]=new ru[i][0](t,this.at+s,n))}}call(t,...e){let i=rp[t]??"",n=this.wasm["game_"+t](this.at,...e.map((s,a)=>i[a]==="f"?s:BigInt(s)));return this.views(),typeof n=="bigint"?Number(n):n}pure(t,...e){let i=this.wasm["game_"+t](...e.map(n=>BigInt(n)));return typeof i=="number"?i:Number(i)}tick(t){this.wasm.game_step(this.at,t),this.views()}has(t){return this.tools[t]===1n}outline(t){return this.outlines.has(t)||(this.wasm.game_outline(BigInt(t),this.scratch,128),this.views(),this.outlines.set(t,new Float32Array(this.buffer,this.scratch,128).slice())),this.outlines.get(t)}stroke(t){return this.strokes.subarray(t*128,t*128+128)}figures(t,e){new Uint8Array(this.buffer).copyWithin(this.spare,this.at,this.at+Si.City);let n=a=>t.map(o=>this.wasm.game_figure(a,BigInt(o)));this.wasm.game_rewire(this.spare);let s=n(this.spare);return e(this.spare,new BigUint64Array(this.buffer,this.spare,Si.City/8)),t.map((a,o)=>({id:a,before:s[o],after:n(this.spare)[o]}))}offset(t){return bn.City.find(e=>e[0]===t)[3]}save(){let t={game:"open-late",version:1};for(let[e,i,n]of bn.City)ou.has(e)||(Si[i]?t[e]=this[e].map(s=>Object.values(s)):e==="strokes"?t[e]=np(this.strokes):t[e]=n?Array.from(this[e],Number):this[e]);return t}restore(t){if(!t||t.game!=="open-late"||t.version!==1)return!1;let e=new Uint8Array(this.buffer,this.at,Si.City).slice(),i=()=>(new Uint8Array(this.wasm.memory.buffer,this.at,Si.City).set(e),this.views(),!1);new Uint8Array(this.buffer,this.at,Si.City).fill(0);try{for(let[n,s,a]of bn.City){if(ou.has(n)||!(n in t))continue;let o=t[n];if(Si[s]){let l=bn[s].map(h=>h[0]);if(!Array.isArray(o)||o.length!==a)return i();o.forEach((h,c)=>{if(h.length!==l.length)throw Error("row");l.forEach((u,d)=>{this[n][c][u]=aa(h[d],bn[s][d][1])})})}else if(n==="strokes")sp(o,this.strokes);else if(a){if(!Array.isArray(o)||o.length!==a)return i();let l=s==="u64";o.forEach((h,c)=>{this[n][c]=l?BigInt(aa(h,s)):aa(h,s)})}else this[n]=aa(o,s)}}catch{return i()}return this.call("restore")===1||i()}},aa=(r,t)=>{if(typeof r!="number"||!Number.isFinite(r)||t!=="f64"&&t!=="f32"&&(!Number.isSafeInteger(r)||r<0))throw Error("number");return r};function np(r){let t="";for(let e=0;e<r.length;e+=2){let i=Math.round((r[e]+1)*2047)<<12|Math.round((r[e+1]+1)*2047);t+=String.fromCharCode(i>>16&255,i>>8&255,i&255)}return btoa(t)}function sp(r,t){let e=atob(r);if(e.length!==t.length/2*3)throw Error("strokes");for(let i=0;i<t.length/2;i++){let n=e.charCodeAt(i*3)<<16|e.charCodeAt(i*3+1)<<8|e.charCodeAt(i*3+2);t[i*2]=(n>>12)/2047-1,t[i*2+1]=(n&4095)/2047-1}}var ou=new Set(["signals","raw_x","raw_y","raw_heat","raw_strain","px","pz","vx","vz","stride","timer","lane","state","want","goal","next","walk","streak","tastes","look","hop","chased","seen","head","after","tiles","steps","gates","stops","pylons","gate_clock","gate_pull","folk_count","bending","dots","serial","tram_load"]),rp={bend_start:"ff",bend_aim:"ff",bend_step:"f",guide_aim:"uff",step:"f",offline:"f"};var Gu=0,Dh=1,zu=2;var Gr=1,Vu=2,js=3,dn=0,je=1,Re=2,vs=0,Qs=1,fn=2,Uh=3,zr=4,tr=5;var Pn=100,Wu=101,qu=102,$u=103,Xu=104,Yu=200,Xn=201,Ku=202,Zu=203,Fh=204,kh=205,Ju=206,ju=207,Qu=208,td=209,ed=210,id=211,nd=212,sd=213,rd=214,Fa=0,ka=1,Oa=2,Hs=3,Ba=4,Ha=5,Ga=6,za=7,Oh=0,ad=1,od=2,Fi=0,Bh=1,Hh=2,Gh=3,zh=4,Vh=5,Wh=6,qh=7;var $h=300,In=301,Yn=302,Vr=303,Wr=304,Gs=1e3,an=1001,Va=1002,ge=1003,xo=1004;var Xh=1005;var pe=1006,ld=1007;var Yi=1008;var Ne=1009,Yh=1010,Kh=1011,er=1012,yo=1013,yi=1014,Ke=1015,mi=1016,_o=1017,Mo=1018,xs=1020,Zh=35902,Jh=35899,jh=1021,Qh=1022,Ie=1023,ln=1026,pn=1027,ir=1028,bo=1029,mn=1030,So=1031;var wo=1033,qr=33776,$r=33777,Xr=33778,Yr=33779,Eo=35840,To=35841,Ao=35842,Ro=35843,Co=36196,Po=37492,Io=37496,Lo=37488,No=37489,Kr=37490,Do=37491,Uo=37808,Fo=37809,ko=37810,Oo=37811,Bo=37812,Ho=37813,Go=37814,zo=37815,Vo=37816,Wo=37817,qo=37818,$o=37819,Xo=37820,Yo=37821,Ko=36492,Zo=36494,Jo=36495,jo=36283,Qo=36284,Zr=36285,tl=36286;var br=2300,Wa=2301,Da=2302,Ah=2303,Rh=2400,Ch=2401,Ph=2402;var hd=3200;var tc=0,cd=1,Ki="",di="srgb",us="srgb-linear",Sr="linear",ue="srgb";var Ua=7680;var ud=519,dd=512,fd=513,pd=514,ec=515,md=516,gd=517,ic=518,nc=519,sc=35044,Zi=35048;var Jt="300 es",Ni=2e3,wr=2001;function ap(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(op.Float16Array=Float16Array);function lp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Er(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function vd(){let r=Er("canvas");return r.style.display="block",r}var lu={},zs=null;function Tr(...r){let t="THREE."+r.shift();zs?zs("log",t,...r):console.log(t,...r)}function xd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ut(...r){r=xd(r);let t="THREE."+r.shift();if(zs)zs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Dt(...r){r=xd(r);let t="THREE."+r.shift();if(zs)zs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function on(...r){let t=r.join(" ");t in lu||(lu[t]=!0,Ut(...r))}function yd(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var _d={[Fa]:Fa,[Oa]:Ga,[Ba]:Ba,[Hs]:Ha,[ka]:ka,[Ga]:Oa,[za]:za,[Ha]:Hs},hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=1234567,xr=Math.PI/180,Vs=180/Math.PI;function Kn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[r&255]+si[r>>8&255]+si[r>>16&255]+si[r>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function Kt(r,t,e){return Math.max(t,Math.min(e,r))}function rc(r,t){return(r%t+t)%t}function hp(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function cp(r,t,e){return r!==t?(e-r)/(t-r):0}function yr(r,t,e){return(1-e)*r+e*t}function up(r,t,e,i){return yr(r,t,1-Math.exp(-e*i))}function dp(r,t=1){return t-Math.abs(rc(r,t*2)-t)}function fp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function pp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function mp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function gp(r,t){return r+Math.random()*(t-r)}function vp(r){return r*(.5-Math.random())}function xp(r){r!==void 0&&(hu=r);let t=hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yp(r){return r*xr}function _p(r){return r*Vs}function Mp(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function bp(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Jr(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Sp(r,t,e,i,n){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),h=s((t+i)/2),c=a((t+i)/2),u=s((t-i)/2),d=a((t-i)/2),p=s((i-t)/2),f=a((i-t)/2);switch(n){case"XYX":r.set(o*c,l*u,l*d,o*h);break;case"YZY":r.set(l*d,o*c,l*u,o*h);break;case"ZXZ":r.set(l*u,l*d,o*c,o*h);break;case"XZX":r.set(o*c,l*f,l*p,o*h);break;case"YXY":r.set(l*p,o*c,l*f,o*h);break;case"ZYZ":r.set(l*f,l*p,o*c,o*h);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function el(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ac(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=el(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function oc(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=el(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var ze={DEG2RAD:xr,RAD2DEG:Vs,generateUUID:Kn,clamp:Kt,euclideanModulo:rc,mapLinear:hp,inverseLerp:cp,lerp:yr,damp:up,pingpong:dp,smoothstep:fp,smootherstep:pp,randInt:mp,randFloat:gp,randFloatSpread:vp,seededRandom:xp,degToRad:yp,radToDeg:_p,isPowerOfTwo:Mp,ceilPowerOfTwo:bp,floorPowerOfTwo:Jr,setQuaternionFromProperEuler:Sp,normalize:oc,denormalize:ac},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(u!==v||l!==d||h!==p||c!==f){let m=l*d+h*p+c*f+u*v;m<0&&(d=-d,p=-p,f=-f,v=-v,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),y=Math.sin(M);g=Math.sin(g*M)/y,o=Math.sin(o*M)/y,l=l*g+d*o,h=h*g+p*o,c=c*g+f*o,u=u*g+v*o}else{l=l*g+d*o,h=h*g+p*o,c=c*g+f*o,u=u*g+v*o;let M=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=M,h*=M,c*=M,u*=M}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return t[e]=o*f+c*u+l*p-h*d,t[e+1]=l*f+c*d+h*u-o*p,t[e+2]=h*f+c*p+o*d-l*u,t[e+3]=c*f-o*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),f=l(s/2);switch(a){case"XYZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"YXZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"ZXY":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"ZYX":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"YZX":this._x=d*c*u+h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u-d*p*f;break;case"XZY":this._x=d*c*u-h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u+d*p*f;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-h)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-h)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-s*l,this._y=n*c+a*l+s*o-i*h,this._z=s*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-s*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-s*u,this.z=n+l*u+s*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nh.copy(this).projectOnVector(t),this.sub(nh)}reflect(t){return this.sub(nh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new C,cu=new fi,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,s,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h)}set(t,e,i,n,s,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],f=i[8],v=n[0],m=n[3],g=n[6],M=n[1],y=n[4],_=n[7],T=n[2],b=n[5],x=n[8];return s[0]=a*v+o*M+l*T,s[3]=a*m+o*y+l*b,s[6]=a*g+o*_+l*x,s[1]=h*v+c*M+u*T,s[4]=h*m+c*y+u*b,s[7]=h*g+c*_+u*x,s[2]=d*v+p*M+f*T,s[5]=d*m+p*y+f*b,s[8]=d*g+p*_+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*s*c+i*o*l+n*s*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*s,p=h*s-a*l,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=u*v,t[1]=(n*h-c*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(c*e-n*l)*v,t[5]=(n*s-o*e)*v,t[6]=p*v,t[7]=(i*l-h*e)*v,t[8]=(a*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return on("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sh.makeScale(t,e)),this}rotate(t){return on("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sh.makeRotation(-t)),this}translate(t,e){return on("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sh=new Gt,uu=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let r={enabled:!0,workingColorSpace:us,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ue&&(n.r=Rn(n.r),n.g=Rn(n.g),n.b=Rn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(n.r=Bs(n.r),n.g=Bs(n.g),n.b=Bs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ki?Sr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[us]:{primaries:t,whitePoint:i,transfer:Sr,toXYZ:uu,fromXYZ:du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:uu,fromXYZ:du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),r}var ie=wp();function Rn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Bs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Es,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Es===void 0&&(Es=Er("canvas")),Es.width=t.width,Es.height=t.height;let n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Es}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Rn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Rn(e[i]/255)*255):e[i]=Rn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(rh(n[a].image)):s.push(rh(n[a]))}else s=rh(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function rh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Tp=0,ah=new C,vi=class r extends hn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=an,n=an,s=pe,a=Yi,o=Ie,l=Ne,h=r.DEFAULT_ANISOTROPY,c=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Kn(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=$h;vi.DEFAULT_ANISOTROPY=1;var oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(h+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,_=(p+1)/2,T=(g+1)/2,b=(c+d)/4,x=(u+v)/4,E=(f+m)/4;return y>_&&y>T?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=b/i,s=x/i):_>T?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=b/n,s=E/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=x/s,n=E/s),this.set(i,n,s,e),this}let M=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(M)<.001&&(M=1),this.x=(m-f)/M,this.y=(u-v)/M,this.z=(d-c)/M,this.w=Math.acos((h+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new vi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Te=class extends $a{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ds=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ge,this.minFilter=ge,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ge,this.minFilter=ge,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xt=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,s,a,o,l,h,c,u,d,p,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,h,c,u,d,p,f,v,m)}set(t,e,i,n,s,a,o,l,h,c,u,d,p,f,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ts.setFromMatrixColumn(t,0).length(),s=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*c,p=a*u,f=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+f*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=f+p*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,p=l*u,f=h*c,v=h*u;e[0]=d+v*o,e[4]=f*o-p,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-f,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,p=l*u,f=h*c,v=h*u;e[0]=d-v*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*c,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,p=a*u,f=o*c,v=o*u;e[0]=l*c,e[4]=f*h-p,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=p*h-f,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,f=o*l,v=o*h;e[0]=l*c,e[4]=v-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*u+f,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*h,f=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=a*c,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ap,t,Rp)}lookAt(t,e,i){let n=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Fn.crossVectors(i,wi),Fn.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Fn.crossVectors(i,wi)),Fn.normalize(),la.crossVectors(wi,Fn),n[0]=Fn.x,n[4]=la.x,n[8]=wi.x,n[1]=Fn.y,n[5]=la.y,n[9]=wi.y,n[2]=Fn.z,n[6]=la.z,n[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],f=i[2],v=i[6],m=i[10],g=i[14],M=i[3],y=i[7],_=i[11],T=i[15],b=n[0],x=n[4],E=n[8],P=n[12],R=n[1],U=n[5],k=n[9],D=n[13],O=n[2],W=n[6],Z=n[10],G=n[14],tt=n[3],$=n[7],Q=n[11],yt=n[15];return s[0]=a*b+o*R+l*O+h*tt,s[4]=a*x+o*U+l*W+h*$,s[8]=a*E+o*k+l*Z+h*Q,s[12]=a*P+o*D+l*G+h*yt,s[1]=c*b+u*R+d*O+p*tt,s[5]=c*x+u*U+d*W+p*$,s[9]=c*E+u*k+d*Z+p*Q,s[13]=c*P+u*D+d*G+p*yt,s[2]=f*b+v*R+m*O+g*tt,s[6]=f*x+v*U+m*W+g*$,s[10]=f*E+v*k+m*Z+g*Q,s[14]=f*P+v*D+m*G+g*yt,s[3]=M*b+y*R+_*O+T*tt,s[7]=M*x+y*U+_*W+T*$,s[11]=M*E+y*k+_*Z+T*Q,s[15]=M*P+y*D+_*G+T*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],f=t[3],v=t[7],m=t[11],g=t[15],M=l*p-h*d,y=o*p-h*u,_=o*d-l*u,T=a*p-h*c,b=a*d-l*c,x=a*u-o*c;return e*(v*M-m*y+g*_)-i*(f*M-m*T+g*b)+n*(f*y-v*T+g*x)-s*(f*_-v*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-i*(s*c-o*l)+n*(s*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],f=t[12],v=t[13],m=t[14],g=t[15],M=e*o-i*a,y=e*l-n*a,_=e*h-s*a,T=i*l-n*o,b=i*h-s*o,x=n*h-s*l,E=c*v-u*f,P=c*m-d*f,R=c*g-p*f,U=u*m-d*v,k=u*g-p*v,D=d*g-p*m,O=M*D-y*k+_*U+T*R-b*P+x*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/O;return t[0]=(o*D-l*k+h*U)*W,t[1]=(n*k-i*D-s*U)*W,t[2]=(v*x-m*b+g*T)*W,t[3]=(d*b-u*x-p*T)*W,t[4]=(l*R-a*D-h*P)*W,t[5]=(e*D-n*R+s*P)*W,t[6]=(m*_-f*x-g*y)*W,t[7]=(c*x-d*_+p*y)*W,t[8]=(a*k-o*R+h*E)*W,t[9]=(i*R-e*k-s*E)*W,t[10]=(f*b-v*_+g*M)*W,t[11]=(u*_-c*b-p*M)*W,t[12]=(o*P-a*U-l*E)*W,t[13]=(e*U-i*P+n*E)*W,t[14]=(v*y-f*T-m*M)*W,t[15]=(c*T-u*y+d*M)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,h=s*a,c=s*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,h=s+s,c=a+a,u=o+o,d=s*h,p=s*c,f=s*u,v=a*c,m=a*u,g=o*u,M=l*h,y=l*c,_=l*u,T=i.x,b=i.y,x=i.z;return n[0]=(1-(v+g))*T,n[1]=(p+_)*T,n[2]=(f-y)*T,n[3]=0,n[4]=(p-_)*b,n[5]=(1-(d+g))*b,n[6]=(m+M)*b,n[7]=0,n[8]=(f+y)*x,n[9]=(m-M)*x,n[10]=(1-(d+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=Ts.set(n[0],n[1],n[2]).length(),o=Ts.set(n[4],n[5],n[6]).length(),l=Ts.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Vi.copy(this);let h=1/a,c=1/o,u=1/l;return Vi.elements[0]*=h,Vi.elements[1]*=h,Vi.elements[2]*=h,Vi.elements[4]*=c,Vi.elements[5]*=c,Vi.elements[6]*=c,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,e.setFromRotationMatrix(Vi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=Ni,l=!1){let h=this.elements,c=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,v;if(l)f=s/(a-s),v=a*s/(a-s);else if(o===Ni)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===wr)f=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Ni,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,v;if(l)f=1/(a-s),v=a/(a-s);else if(o===Ni)f=-2/(a-s),v=-(a+s)/(a-s);else if(o===wr)f=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ts=new C,Vi=new Xt,Ap=new C(0,0,0),Rp=new C(1,1,1),Fn=new C,la=new C,wi=new C,fu=new Xt,pu=new fi,Hn=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cp=0,mu=new C,As=new fi,Sn=new Xt,ha=new C,dr=new C,Pp=new C,Ip=new fi,gu=new C(1,0,0),vu=new C(0,1,0),xu=new C(0,0,1),yu={type:"added"},Lp={type:"removed"},Rs={type:"childadded",child:null},oh={type:"childremoved",child:null},lh=!0,hh=!0,cn=class r extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new C,e=new Hn,i=new fi,n=new C(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Gt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=lh,this.matrixWorldAutoUpdate=hh,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ha.copy(t):ha.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(dr,ha,this.up):Sn.lookAt(ha,dr,this.up),this.quaternion.setFromRotationMatrix(Sn),n&&(Sn.extractRotation(n.matrixWorld),As.setFromRotationMatrix(Sn),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),oh.child=t,this.dispatchEvent(oh),oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hh=t}};cn.DEFAULT_UP=new C(0,1,0);var ae=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,f=.005;h.inputState.pinching&&d>p+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},as={h:0,s:0,l:0};function ch(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ie.workingColorSpace){if(t=rc(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=ch(a,s,t+1/3),this.g=ch(a,s,t),this.b=ch(a,s,t-1/3)}return ie.colorSpaceToWorking(this,n),this}setStyle(t,e=di){function i(s){s!==void 0&&parseFloat(s)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=di){let i=Md[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return ie.workingToColorSpace(ri.copy(this),t),Math.round(Kt(ri.r*255,0,255))*65536+Math.round(Kt(ri.g*255,0,255))*256+Math.round(Kt(ri.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(ri.copy(this),e);let i=ri.r,n=ri.g,s=ri.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=di){ie.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,n=ri.b;return t!==di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(as),Wi.s===0&&(Wi.h=as.h),as.s===0&&(as.h=Wi.h);let i=yr(Wi.h,as.h,e),n=yr(Wi.s,as.s,e),s=yr(Wi.l,as.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new Ft;Ft.NAMES=Md;var Gn=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qi=new C,wn=new C,uh=new C,En=new C,Cs=new C,Ps=new C,_u=new C,dh=new C,fh=new C,ph=new C,mh=new oe,gh=new oe,vh=new oe,Ar=class r{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),qi.subVectors(t,e),n.cross(qi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){qi.subVectors(n,e),wn.subVectors(i,e),uh.subVectors(t,e);let a=qi.dot(qi),o=qi.dot(wn),l=qi.dot(uh),h=wn.dot(wn),c=wn.dot(uh),u=a*h-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,f=(a*c-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return mh.setScalar(0),gh.setScalar(0),vh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,i),vh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(mh,s.x),a.addScaledVector(gh,s.y),a.addScaledVector(vh,s.z),a}static isFrontFacing(t,e,i,n){return qi.subVectors(i,e),wn.subVectors(t,e),qi.cross(wn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),qi.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Cs.subVectors(n,i),Ps.subVectors(s,i),dh.subVectors(t,i);let l=Cs.dot(dh),h=Ps.dot(dh);if(l<=0&&h<=0)return e.copy(i);fh.subVectors(t,n);let c=Cs.dot(fh),u=Ps.dot(fh);if(c>=0&&u<=c)return e.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(i).addScaledVector(Cs,a);ph.subVectors(t,s);let p=Cs.dot(ph),f=Ps.dot(ph);if(f>=0&&p<=f)return e.copy(s);let v=p*h-l*f;if(v<=0&&h>=0&&f<=0)return o=h/(h-f),e.copy(i).addScaledVector(Ps,o);let m=c*f-p*u;if(m<=0&&u-c>=0&&p-f>=0)return _u.subVectors(s,n),o=(u-c)/(u-c+(p-f)),e.copy(n).addScaledVector(_u,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(i).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$i):$i.fromBufferAttribute(s,a),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fr),ua.subVectors(this.max,fr),Is.subVectors(t.a,fr),Ls.subVectors(t.b,fr),Ns.subVectors(t.c,fr),!xh(Dp,Is,Ls,Ns,ua)))return!1;kn.subVectors(Ls,Is),On.subVectors(Ns,Ls),os.subVectors(Is,Ns);let e=[0,-kn.z,kn.y,0,-On.z,On.y,0,-os.z,os.y,kn.z,0,-kn.x,On.z,0,-On.x,os.z,0,-os.x,-kn.y,kn.x,0,-On.y,On.x,0,-os.y,os.x,0];return xh(e,Is,Ls,Ns,ua)?(da.crossVectors(kn,On),e=[da.x,da.y,da.z],xh(e,Is,Ls,Ns,ua)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tn=[new C,new C,new C,new C,new C,new C,new C,new C],$i=new C,ca=new un,Is=new C,Ls=new C,Ns=new C,kn=new C,On=new C,os=new C,fr=new C,ua=new C,da=new C,ls=new C,Dp=[1,0,0,0,1,0,0,0,1];function xh(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){ls.fromArray(r,s);let o=n.x*Math.abs(ls.x)+n.y*Math.abs(ls.y)+n.z*Math.abs(ls.z),l=t.dot(ls),h=e.dot(ls),c=i.dot(ls);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Oe=new C,fa=new _t,Up=0,Lt=class extends hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sc,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?el(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ac(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):oc(t,this.array)}};var Rr=class extends Lt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Cr=class extends Lt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Le=class extends Lt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fp=new un,pr=new C,yh=new C,zn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(pr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(yh)),this.expandByPoint(pr.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kp=0,Li=new Xt,_h=new cn,Ds=new C,Ei=new un,mr=new un,sn=new C,pa=new C,ma=new C,Ae=class r extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?Cr:Rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Gt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ei.setFromBufferAttribute(s),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,Ei.min),ma.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(pa.addVectors(Ei.min,mr.min),ma.addVectors(Ei.max,mr.max),Ei.expandByPoint(pa),Ei.expandByPoint(ma)):(Ei.expandByPoint(mr.min),Ei.expandByPoint(mr.max))}Ei.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)sn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(sn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)sn.fromBufferAttribute(o,h),l&&(Ds.fromBufferAttribute(t,h),sn.add(Ds)),n=Math.max(n,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Lt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new C,l[P]=new C;let c=new C,u=new C,d=new C,p=new _t,f=new _t,v=new _t,m=new C,g=new C;function M(P,R,U){h[P]=h[R]=h[U]=1,c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,U),p.fromBufferAttribute(s,P),f.fromBufferAttribute(s,R),v.fromBufferAttribute(s,U),u.sub(c),d.sub(c),f.sub(p),v.sub(p);let k=1/(f.x*v.y-v.x*f.y);isFinite(k)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(k),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(k),o[P].add(m),o[R].add(m),o[U].add(m),l[P].add(g),l[R].add(g),l[U].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,R=y.length;P<R;++P){let U=y[P],k=U.start,D=U.count;for(let O=k,W=Math.min(t.count,k+D);O<W;O+=3)M(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new C,T=new C,b=new C,x=new C;function E(P){b.fromBufferAttribute(n,P),x.copy(b);let R=o[P];_.copy(R),_.sub(b.multiplyScalar(b.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),T.crossVectors(x,R);let k=T.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,k)}for(let P=0,R=i.count;P<R;++P)h[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Lt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new C,s=new C,a=new C,o=new C,l=new C,h=new C,c=new C,u=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,f),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,s),u.subVectors(n,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,f=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let g=0;g<c;g++)d[f++]=h[p++]}return new Lt(d,c,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(n[l]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let s=t.morphAttributes;for(let h in s){let c=[],u=s[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Mu(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Kn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var ui=new C,Xs=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?el(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Tr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Lt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Tr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ac(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):oc(t,this.data.array)}},Mh=new C,Op=new C,Bp=new Gt,Xi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Mh.subVectors(i,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Mh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bp.getNormalMatrix(t),n=this.coplanarPoint(Mh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hp=0,fs=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Qs,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=kh,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var An=new C,bh=new C,ga=new C,va=new C,Pr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){bh.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),va.copy(this.origin).sub(bh);let s=t.distanceTo(e)*.5,a=-this.direction.dot(ga),o=va.dot(this.direction),l=-va.dot(ga),h=va.lengthSq(),c=Math.abs(1-a*a),u,d,p,f;if(c>0)if(u=a*l-o,d=a*o-l,f=s*c,u>=0)if(d>=-f)if(d<=f){let v=1/c;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+h):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(bh).addScaledVector(ga,d),p}intersectSphere(t,e){if(t.radius<0)return null;An.subVectors(t.center,this.origin);let i=An.dot(this.direction),n=An.dot(An)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(s=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,M=i.y-a.y,y=i.z-a.z,_=Math.abs(l),T=Math.abs(h),b=Math.abs(c),x,E,P,R,U,k,D,O,W,Z,G,tt;if(_>=T&&_>=b?(P=l,k=u,W=f,tt=g,l>=0?(x=h,E=c,R=d,U=p,D=v,O=m,Z=M,G=y):(x=c,E=h,R=p,U=d,D=m,O=v,Z=y,G=M)):T>=b?(P=h,k=d,W=v,tt=M,h>=0?(x=c,E=l,R=p,U=u,D=m,O=f,Z=y,G=g):(x=l,E=c,R=u,U=p,D=f,O=m,Z=g,G=y)):(P=c,k=p,W=m,tt=y,c>=0?(x=l,E=h,R=u,U=d,D=f,O=v,Z=g,G=M):(x=h,E=l,R=d,U=u,D=v,O=f,Z=M,G=g)),P===0)return null;let $=x/P,Q=E/P,yt=1/P,Mt=R-$*k,jt=U-Q*k,J=D-$*W,gt=O-Q*W,St=Z-$*tt,Nt=G-Q*tt,vt=St*gt-Nt*J,Vt=Mt*Nt-jt*St,Fe=J*jt-gt*Mt;if(n){if(vt<0||Vt<0||Fe<0)return null}else if((vt<0||Vt<0||Fe<0)&&(vt>0||Vt>0||Fe>0))return null;let kt=vt+Vt+Fe;if(kt===0)return null;let de=yt*(vt*k+Vt*W+Fe*tt);return(kt>0?de<0:de>0)?null:this.at(de/kt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ka=class extends fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new Xt,hs=new Pr,xa=new zn,Su=new C,ya=new C,_a=new C,Ma=new C,wu=new C,Eu=new C,Tu=new C,ba=new _t,Sa=new _t,wa=new _t,Sh=new oe,Ea=new oe,Au=new C,Ta=new C,It=class extends cn{constructor(t=new Ae,e=new Ka){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){Ea.setScalar(0);for(let h=0,c=a.length;h<c;h++){let u=l[h];u!==0&&(Sh.fromBufferAttribute(a[h],e),o?Ea.addScaledVector(Sh,u):Ea.addScaledVector(Sh.sub(i),u))}i.add(Ea)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),hs.copy(t.ray).recast(t.near),!(xa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(xa,Su)===null||hs.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(bu.copy(s).invert(),hs.copy(t.ray).applyMatrix4(bu),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,T=y;_<T;_+=3){let b=o.getX(_),x=o.getX(_+1),E=o.getX(_+2);n=Aa(this,g,t,i,h,c,u,b,x,E),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let M=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);n=Aa(this,a,t,i,h,c,u,M,y,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex],M=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,T=y;_<T;_+=3){let b=_,x=_+1,E=_+2;n=Aa(this,g,t,i,h,c,u,b,x,E),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let M=m,y=m+1,_=m+2;n=Aa(this,a,t,i,h,c,u,M,y,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Gp(r,t,e,i,n,s,a,o){let l;if(t.side===je?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===dn,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(r.matrixWorld);let h=e.ray.origin.distanceTo(Ta);return h<e.near||h>e.far?null:{distance:h,point:Ta.clone(),object:r}}function Aa(r,t,e,i,n,s,a,o,l,h){r.getVertexAttribute("position",o,ya),r.getVertexAttribute("position",l,_a),r.getVertexAttribute("position",h,Ma);let c=Gp(r,t,e,i,ya,_a,Ma,Au);if(c){let u=new C;Ar.getBarycoord(Au,ya,_a,Ma,u),n&&(r.getVertexAttribute("uv",o,ba),r.getVertexAttribute("uv",l,Sa),r.getVertexAttribute("uv",h,wa),c.uv=new _t().addScaledVector(ba,u.x).addScaledVector(Sa,u.y).addScaledVector(wa,u.z)),s&&(r.getVertexAttribute("uv1",o,ba),r.getVertexAttribute("uv1",l,Sa),r.getVertexAttribute("uv1",h,wa),c.uv1=new _t().addScaledVector(ba,u.x).addScaledVector(Sa,u.y).addScaledVector(wa,u.z)),a&&(r.getVertexAttribute("normal",o,wu),r.getVertexAttribute("normal",l,Eu),r.getVertexAttribute("normal",h,Tu),c.normal=new C().addScaledVector(wu,u.x).addScaledVector(Eu,u.y).addScaledVector(Tu,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new C,materialIndex:0};Ar.getNormal(ya,_a,Ma,d.normal),c.face=d,c.barycoord=u}return c}var xi=class extends vi{constructor(t=null,e=1,i=1,n,s,a,o,l,h=ge,c=ge,u,d){super(null,a,o,l,h,c,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class extends Lt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new Xt,Ru=new Xt,Ra=[],Cu=new un,zp=new Xt,gr=new It,vr=new zn,oi=class extends It{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ye(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),Cu.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),vr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(i),t.ray.intersectsSphere(vr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Us),Ru.multiplyMatrices(i,Us),gr.matrixWorld=Ru,gr.raycast(t,Ra);for(let a=0,o=Ra.length;a<o;a++){let l=Ra[a];l.instanceId=s,l.object=this,e.push(l)}Ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ye(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(n*this.count),n,this.count,ir,Ke));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new zn,Vp=new _t(.5,.5),Ca=new C,ps=class{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,s=new Xi,a=new Xi){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],h=s[3],c=s[4],u=s[5],d=s[6],p=s[7],f=s[8],v=s[9],m=s[10],g=s[11],M=s[12],y=s[13],_=s[14],T=s[15];if(n[0].setComponents(h-a,p-c,g-f,T-M).normalize(),n[1].setComponents(h+a,p+c,g+f,T+M).normalize(),n[2].setComponents(h+o,p+u,g+v,T+y).normalize(),n[3].setComponents(h-o,p-u,g-v,T-y).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(h-l,p-d,g-m,T-_).normalize();else if(n[4].setComponents(h-l,p-d,g-m,T-_).normalize(),e===Ni)n[5].setComponents(h+l,p+d,g+m,T+_).normalize();else if(e===wr)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=Vp.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ca.x=n.normal.x>0?t.max.x:t.min.x,Ca.y=n.normal.y>0?t.max.y:t.min.y,Ca.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new Xt,Za=class r{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Pu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new ps),i[n].setFromProjectionMatrix(Pu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ps),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Ir=class extends vi{constructor(t=[],e=In,i,n,s,a,o,l,h,c){super(t,e,i,n,s,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Di=class extends vi{constructor(t,e,i=yi,n,s,a,o=ge,l=ge,h,c=ln,u=1){if(c!==ln&&c!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Lr=class extends Di{constructor(t,e=yi,i=In,n,s,a=ge,o=ge,l,h=ln){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,s,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Nr=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ys=class r extends Ae{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,e,t,a,s,0),f("z","y","x",1,-1,i,e,-t,a,s,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,s,4),f("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Le(h,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(u,2));function f(v,m,g,M,y,_,T,b,x,E,P){let R=_/x,U=T/E,k=_/2,D=T/2,O=b/2,W=x+1,Z=E+1,G=0,tt=0,$=new C;for(let Q=0;Q<Z;Q++){let yt=Q*U-D;for(let Mt=0;Mt<W;Mt++){let jt=Mt*R-k;$[v]=jt*M,$[m]=yt*y,$[g]=O,h.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=b>0?1:-1,c.push($.x,$.y,$.z),u.push(Mt/x),u.push(1-Q/E),G+=1}}for(let Q=0;Q<E;Q++)for(let yt=0;yt<x;yt++){let Mt=d+yt+W*Q,jt=d+yt+W*(Q+1),J=d+(yt+1)+W*(Q+1),gt=d+(yt+1)+W*Q;l.push(Mt,jt,gt),l.push(jt,J,gt),tt+=6}o.addGroup(p,tt,P),p+=tt,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Dr=class r extends Ae{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),s=Math.floor(s);let c=[],u=[],d=[],p=[],f=0,v=[],m=i/2,g=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(p,2));function M(){let _=new C,T=new C,b=0,x=(e-t)/i;for(let E=0;E<=s;E++){let P=[],R=E/s,U=R*(e-t)+t;for(let k=0;k<=n;k++){let D=k/n,O=D*l+o,W=Math.sin(O),Z=Math.cos(O);T.x=U*W,T.y=-R*i+m,T.z=U*Z,u.push(T.x,T.y,T.z),_.set(W,x,Z).normalize(),d.push(_.x,_.y,_.z),p.push(D,1-R),P.push(f++)}v.push(P)}for(let E=0;E<n;E++)for(let P=0;P<s;P++){let R=v[P][E],U=v[P+1][E],k=v[P+1][E+1],D=v[P][E+1];(t>0||P!==0)&&(c.push(R,U,D),b+=3),(e>0||P!==s-1)&&(c.push(U,k,D),b+=3)}h.addGroup(g,b,0),g+=b}function y(_){let T=f,b=new _t,x=new C,E=0,P=_===!0?t:e,R=_===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),f++;let U=f;for(let k=0;k<=n;k++){let O=k/n*l+o,W=Math.cos(O),Z=Math.sin(O);x.x=P*Z,x.y=m*R,x.z=P*W,u.push(x.x,x.y,x.z),d.push(0,R,0),b.x=W*.5+.5,b.y=Z*.5*R+.5,p.push(b.x,b.y),f++}for(let k=0;k<n;k++){let D=T+k,O=U+k;_===!0?c.push(O,O+1,D):c.push(O+1,O,D),E+=3}h.addGroup(g,E,_===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-a,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);let c=i[n],d=i[n+1]-c,p=(a-c)/d;return(n+p)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new _t:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new C,n=[],s=[],a=[],o=new C,l=new Xt;for(let p=0;p<=t;p++){let f=p/t;n[p]=this.getTangentAt(f,new C)}s[0]=new C,a[0]=new C;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Kt(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(n[p],s[p])}if(e===!0){let p=Math.acos(Kt(s[0].dot(s[t]),-1,1));p/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let f=1;f<=t;f++)s[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ur=class extends Ui{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*c-p*u+this.aX,h=d*u+p*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ja=class extends Ur{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lc(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,h){n(a,o,h*(o-s),h*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,h,c,u){let d=(a-s)/h-(o-s)/(h+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,p*=c,n(a,o,d,p)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+i*o}}}var Iu=new C,Lu=new C,wh=new lc,Eh=new lc,Th=new lc,Ks=class extends Ui{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){let i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,c;this.closed||o>0?h=n[(o-1)%s]:(Lu.subVectors(n[0],n[1]).add(n[0]),h=Lu);let u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?c=n[(o+2)%s]:(Iu.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),wh.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,f,v,m),Eh.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,f,v,m),Th.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,f,v,m)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Eh.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Th.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(wh.calc(l),Eh.calc(l),Th.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nu(r,t,e,i,n){let s=(i-t)*.5,a=(n-e)*.5,o=r*r,l=r*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*r+e}function Wp(r,t){let e=1-r;return e*e*t}function qp(r,t){return 2*(1-r)*r*t}function $p(r,t){return r*r*t}function _r(r,t,e,i){return Wp(r,t)+qp(r,e)+$p(r,i)}function Xp(r,t){let e=1-r;return e*e*e*t}function Yp(r,t){let e=1-r;return 3*e*e*r*t}function Kp(r,t){return 3*(1-r)*r*r*t}function Zp(r,t){return r*r*r*t}function Mr(r,t,e,i,n){return Xp(r,t)+Yp(r,e)+Kp(r,i)+Zp(r,n)}var ja=class extends Ui{constructor(t=new _t,e=new _t,i=new _t,n=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new _t){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Mr(t,n.x,s.x,a.x,o.x),Mr(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends Ui{constructor(t=new C,e=new C,i=new C,n=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new C){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Mr(t,n.x,s.x,a.x,o.x),Mr(t,n.y,s.y,a.y,o.y),Mr(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends Ui{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Ui{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Ui{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(_r(t,n.x,s.x,a.x),_r(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fr=class extends Ui{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(_r(t,n.x,s.x,a.x),_r(t,n.y,s.y,a.y),_r(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Nu(o,l.x,h.x,c.x,u.x),Nu(o,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new _t().fromArray(n))}return this}},Jp=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Ks,CubicBezierCurve:ja,CubicBezierCurve3:Qa,EllipseCurve:Ur,LineCurve:to,LineCurve3:eo,QuadraticBezierCurve:io,QuadraticBezierCurve3:Fr,SplineCurve:no});var ms=class r extends Ae{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,d=e/l,p=[],f=[],v=[],m=[];for(let g=0;g<c;g++){let M=g*d-a;for(let y=0;y<h;y++){let _=y*u-s;f.push(_,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let y=M+h*g,_=M+h*(g+1),T=M+1+h*(g+1),b=M+1+h*g;p.push(y,_,b),p.push(_,T,b)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var gs=class r extends Ae{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new C,d=new C,p=[],f=[],v=[],m=[];for(let g=0;g<=i;g++){let M=[],y=g/i,_=a+y*o,T=t*Math.cos(_),b=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let P=E/e,R=n+P*s;u.x=-b*Math.cos(R),u.y=T,u.z=b*Math.sin(R),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(P+x,1-y),M.push(h++)}c.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){let y=c[g][M+1],_=c[g][M],T=c[g+1][M],b=c[g+1][M+1];(g!==0||a>0)&&p.push(y,_,b),(g!==i-1||l<Math.PI)&&p.push(_,T,b)}this.setIndex(p),this.setAttribute("position",new Le(f,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kr=class r extends Ae{constructor(t=new Fr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,h=new _t,c=new C,u=[],d=[],p=[],f=[];v(),this.setIndex(f),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(p,2));function v(){for(let y=0;y<e;y++)m(y);m(s===!1?e:0),M(),g()}function m(y){c=t.getPointAt(y/e,c);let _=a.normals[y],T=a.binormals[y];for(let b=0;b<=n;b++){let x=b/n*Math.PI*2,E=Math.sin(x),P=-Math.cos(x);l.x=P*_.x+E*T.x,l.y=P*_.y+E*T.y,l.z=P*_.z+E*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let _=1;_<=n;_++){let T=(n+1)*(y-1)+(_-1),b=(n+1)*y+(_-1),x=(n+1)*y+_,E=(n+1)*(y-1)+_;f.push(T,b,E),f.push(b,x,E)}}function M(){for(let y=0;y<=e;y++)for(let _=0;_<=n;_++)h.x=y/e,h.y=_/n,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Jp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ys(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Du(n))n.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Du(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function li(r){let t={};for(let e=0;e<r.length;e++){let i=ys(r[e]);for(let n in i)t[n]=i[n]}return t}function Du(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function jp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function hc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var bd={clone:ys,merge:li},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(n.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Xt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vn=class extends Wt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var so=class extends fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Pa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Wn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends Wn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:s=t,o=2*e-i;break;case Ph:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:a=t,l=2*i-e;break;case Ph:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*v+.5*f,_=p*m-p*v;for(let T=0;T!==o;++T)s[T]=g*a[c+T]+M*a[h+T]+y*a[l+T]+_*a[u+T];return s}},oo=class extends Wn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)s[d]=a[h+d]*u+a[l+d]*c;return s}},lo=class extends Wn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ho=class extends Wn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let f=(i-e)/(n-e),v=1-f;for(let m=0;m!==o;++m)s[m]=a[h+m]*v+a[l+m]*f;return s}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let v=a[h+f],m=a[l+f],g=p*d+f*2,M=u[g],y=u[g+1],_=t*d+f*2,T=c[_],b=c[_+1],x=im(i,e,M,T,n);s[f]=Sd(x,v,y,b,m)}return s}};function Sd(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function em(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function im(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=Sd(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=em(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ti=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Pa(t.settings)&&(i.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Da:e=this.InterpolantFactoryMethodSmooth;break;case Ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Pa(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Pa(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&lp(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){Dt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Da,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let v=e[u+f];if(v!==e[d+f]||v!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Pa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Uu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Fu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Wa;var qn=class extends Ti{constructor(t,e,i){super(t,e,i)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=br;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};co.prototype.ValueTypeName="color";var uo=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};uo.prototype.ValueTypeName="number";var fo=class extends Wn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let c=h+o;h!==c;h+=4)fi.slerpFlat(s,0,a,h-o,a,h,l);return s}},Or=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends Ti{constructor(t,e,i){super(t,e,i)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=br;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,s===!1&&n.onStart!==void 0&&n.onStart(c,a,o),s=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],f=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new mo,go=class{constructor(t){this.manager=t!==void 0?t:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=new C,La=new fi,rn=new C,Cn=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,La,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ia,La,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,rn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Bn=new C,ku=new _t,Ou=new _t,ai=class extends Cn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Ou),e.subVectors(Ou,ku)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zs=class extends Cn{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var pi=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Br=class extends Ya{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ks=-90,Os=1,Js=class extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ai(ks,Os,t,e);n.layers=this.layers,this.add(n);let s=new ai(ks,Os,t,e);s.layers=this.layers,this.add(s);let a=new ai(ks,Os,t,e);a.layers=this.layers,this.add(a);let o=new ai(ks,Os,t,e);o.layers=this.layers,this.add(o);let l=new ai(ks,Os,t,e);l.layers=this.layers,this.add(l);let h=new ai(ks,Os,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let h of e)this.remove(h);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},vo=class extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",nm=new RegExp("["+cc+"]","g"),uc="[^"+cc+"]",sm="[^"+cc.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",uc),am=/(WCOD+)?/.source.replace("WCOD",sm),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),hm=new RegExp("^"+rm+am+om+lm+"$"),cm=["material","materials","bones","map"],Na=["__proto__","constructor","prototype"],Ih=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(t){let e=hm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);cm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Na.includes(i)||Na.includes(e.objectIndex)||Na.includes(n)||Na.includes(s)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Ih;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jx=new Float32Array(1);var Bu=new Xt,Hr=class{constructor(t,e,i=0,n=1/0){this.ray=new Pr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Dt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(t,e=!0,i=[]){return Lh(t,this,i,e),i.sort(Hu),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)Lh(t[n],this,i,e);return i.sort(Hu),i}};function Hu(r,t){return r.distance-t.distance}function Lh(r,t,e,i){let n=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Lh(s[a],t,e,!0)}}var Nh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};function dc(r,t,e,i){let n=um(i);switch(e){case jh:return r*t;case ir:return r*t/n.components*n.byteLength;case bo:return r*t/n.components*n.byteLength;case mn:return r*t*2/n.components*n.byteLength;case So:return r*t*2/n.components*n.byteLength;case Qh:return r*t*3/n.components*n.byteLength;case Ie:return r*t*4/n.components*n.byteLength;case wo:return r*t*4/n.components*n.byteLength;case qr:case $r:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Xr:case Yr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case To:case Ro:return Math.max(r,16)*Math.max(t,8)/4;case Eo:case Ao:return Math.max(r,8)*Math.max(t,8)/2;case Co:case Po:case Lo:case No:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Io:case Kr:case Do:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case zo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case qo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ko:case Zo:case Jo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case jo:case Qo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Zr:case tl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(r){switch(r){case Ne:case Yh:return{byteLength:1,components:1};case er:case Kh:case mi:return{byteLength:2,components:1};case _o:case Mo:return{byteLength:2,components:4};case yi:case yo:case Ke:return{byteLength:4,components:1};case Zh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $d(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function fm(r){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,d=c.byteLength,p=r.createBuffer();r.bindBuffer(h,p),r.bufferData(h,c,u),l.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,h,c){let u=h.array,d=h.updateRanges;if(r.bindBuffer(c,l),d.length===0)r.bufferSubData(c,0,u);else{d.sort(n);let p=0;for(let f=1;f<d.length;f++){let v=d[p],m=d[f];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,v=d.length;f<v;f++){let m=d[f];r.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(r.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:s,remove:a,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r0=`#ifdef USE_ANISOTROPY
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,d0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform float backgroundBlurriness;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:vm,alphatest_fragment:xm,alphatest_pars_fragment:ym,aomap_fragment:_m,aomap_pars_fragment:Mm,batching_pars_vertex:bm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Em,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Lm,color_fragment:Nm,color_pars_fragment:Dm,color_pars_vertex:Um,color_vertex:Fm,common:km,defaultnormal_vertex:Om,displacementmap_pars_vertex:Bm,displacementmap_vertex:Hm,emissivemap_fragment:Gm,emissivemap_pars_fragment:zm,colorspace_fragment:Vm,colorspace_pars_fragment:Wm,envmap_fragment:qm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:r0,envmap_vertex:Km,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:t0,lightmap_pars_fragment:e0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:n0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:l0,lights_phong_pars_fragment:h0,lights_physical_fragment:c0,lights_physical_pars_fragment:u0,lights_fragment_begin:d0,lights_fragment_maps:f0,lights_fragment_end:p0,lightprobes_pars_fragment:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:y0,map_fragment:_0,map_pars_fragment:M0,map_particle_fragment:b0,map_particle_pars_fragment:S0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:E0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:P0,normal_fragment_begin:I0,normal_fragment_maps:L0,normal_pars_fragment:N0,normal_pars_vertex:D0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:H0,opaque_fragment:G0,packing:z0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:q0,dithering_pars_fragment:$0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:Z0,shadowmap_vertex:J0,shadowmask_pars_fragment:j0,skinbase_vertex:Q0,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ig,specularmap_fragment:ng,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:ag,transmission_fragment:og,transmission_pars_fragment:lg,uv_pars_fragment:hg,uv_pars_vertex:cg,uv_vertex:ug,worldpos_vertex:dg,background_vert:fg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:vg,cube_frag:xg,depth_vert:yg,depth_frag:_g,distance_vert:Mg,distance_frag:bg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Eg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Pg,meshmatcap_vert:Ig,meshmatcap_frag:Lg,meshnormal_vert:Ng,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Fg,meshphysical_vert:kg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:Hg,points_vert:Gg,points_frag:zg,shadow_vert:Vg,shadow_frag:Wg,sprite_vert:qg,sprite_frag:$g},ta=class extends Te{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ir(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ys(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:vs});s.uniforms.tEquirect.value=e;let a=new It(n,s),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=pe),new Js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},sl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Js(1,10,null),this._boxMesh=new It(new Ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===In||t.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rl(r,t,e){return new ta(r,{minFilter:Yi,generateMipmaps:t,type:mi,colorSpace:us,depthBuffer:e})}function sr(r,t,e){return new Wt({name:r,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:je,blending:vs,depthTest:!1,depthWrite:!1})}function Ed(r){return sr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Td(r){return sr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,Ad=256,Yg=512,mc=class{constructor(t){this._cubeMapGenerator=new sl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Jr(6/s),16),Xg),o=Math.min(2*a,Ad),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(s*s-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=rl(a,!1,!1),i.texture.minFilter=pe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Kg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===In||t.mapping===Yn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Jr(n),Ad),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Kg(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},vn={basic:{uniforms:li([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:li([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:li([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:li([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:li([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:li([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:li([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:li([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:li([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:li([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:li([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:li([mt.common,mt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:li([mt.lights,mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};vn.physical={uniforms:li([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var il={r:0,b:0,g:0},Zg=new Xt,Xd=new Gt;Xd.set(-1,0,0,0,1,0,0,0,1);function Jg(r,t,e,i,n,s){let a=new Ft(0),o=n===!0?0:1,l,h,c=null,u=0,d=null,p=new WeakMap,f=null;function v(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let x=b.mapping;(x===In||x===Yn||x===Vr||x===Wr)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(T):b=t.get(b)}return b}function m(T){let b=T.background,x=p.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(T,x));let E=T.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==E){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;f===null&&(f=new mc(r)),x.renderTarget=f.fromTexture(b,E,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(T){let b=!1,x=v(T);x===null?y(a,o):x&&x.isColor&&(y(x,1),b=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(T,b){let x=v(b);x&&x.isCubeTexture?(h===void 0&&(h=new It(new Ys(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:ys(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Xd),h.material.toneMapped=ie.getTransfer(x.colorSpace)!==ue,(c!==x||u!==x.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,c=x,u=x.version,d=r.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new It(new ms(2,2),new Wt({name:"BackgroundMaterial",uniforms:ys(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,c=x,u=x.version,d=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,b){T.getRGB(il,hc(r)),e.buffers.color.setClear(il.r,il.g,il.b,b,s)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:g,addToRenderList:M,dispose:_}}function jg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(U,k,D,O,W){let Z=!1,G=u(U,O,D,k);s!==G&&(s=G,h(s.object)),Z=p(U,O,D,W),Z&&f(U,O,D,W),W!==null&&t.update(W,r.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(U,k,D,O),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return r.createVertexArray()}function h(U){return r.bindVertexArray(U)}function c(U){return r.deleteVertexArray(U)}function u(U,k,D,O){let W=O.wireframe===!0,Z=i[k.id];Z===void 0&&(Z={},i[k.id]=Z);let G=U.isInstancedMesh===!0?U.id:0,tt=Z[G];tt===void 0&&(tt={},Z[G]=tt);let $=tt[D.id];$===void 0&&($={},tt[D.id]=$);let Q=$[W];return Q===void 0&&(Q=d(l()),$[W]=Q),Q}function d(U){let k=[],D=[],O=[];for(let W=0;W<e;W++)k[W]=0,D[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:O,object:U,attributes:{},index:null}}function p(U,k,D,O){let W=s.attributes,Z=k.attributes,G=0,tt=D.getAttributes();for(let $ in tt)if(tt[$].location>=0){let yt=W[$],Mt=Z[$];if(Mt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(Mt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(Mt=U.instanceColor)),yt===void 0||yt.attribute!==Mt||Mt&&yt.data!==Mt.data)return!0;G++}return s.attributesNum!==G||s.index!==O}function f(U,k,D,O){let W={},Z=k.attributes,G=0,tt=D.getAttributes();for(let $ in tt)if(tt[$].location>=0){let yt=Z[$];yt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(yt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(yt=U.instanceColor));let Mt={};Mt.attribute=yt,yt&&yt.data&&(Mt.data=yt.data),W[$]=Mt,G++}s.attributes=W,s.attributesNum=G,s.index=O}function v(){let U=s.newAttributes;for(let k=0,D=U.length;k<D;k++)U[k]=0}function m(U){g(U,0)}function g(U,k){let D=s.newAttributes,O=s.enabledAttributes,W=s.attributeDivisors;D[U]=1,O[U]===0&&(r.enableVertexAttribArray(U),O[U]=1),W[U]!==k&&(r.vertexAttribDivisor(U,k),W[U]=k)}function M(){let U=s.newAttributes,k=s.enabledAttributes;for(let D=0,O=k.length;D<O;D++)k[D]!==U[D]&&(r.disableVertexAttribArray(D),k[D]=0)}function y(U,k,D,O,W,Z,G){G===!0?r.vertexAttribIPointer(U,k,D,W,Z):r.vertexAttribPointer(U,k,D,O,W,Z)}function _(U,k,D,O){v();let W=O.attributes,Z=D.getAttributes(),G=k.defaultAttributeValues;for(let tt in Z){let $=Z[tt];if($.location>=0){let Q=W[tt];if(Q===void 0&&(tt==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),tt==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let yt=Q.normalized,Mt=Q.itemSize,jt=t.get(Q);if(jt===void 0)continue;let J=jt.buffer,gt=jt.type,St=jt.bytesPerElement,Nt=gt===r.INT||gt===r.UNSIGNED_INT||Q.gpuType===yo;if(Q.isInterleavedBufferAttribute){let vt=Q.data,Vt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Fe=Q.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let kt=0;kt<$.locationSize;kt++)g($.location+kt,vt.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let kt=0;kt<$.locationSize;kt++)m($.location+kt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let kt=0;kt<$.locationSize;kt++)y($.location+kt,Mt/$.locationSize,gt,yt,Vt*St,(Fe+Mt/$.locationSize*kt)*St,Nt)}else{if(Q.isInstancedBufferAttribute){for(let vt=0;vt<$.locationSize;vt++)g($.location+vt,Q.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let vt=0;vt<$.locationSize;vt++)m($.location+vt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let vt=0;vt<$.locationSize;vt++)y($.location+vt,Mt/$.locationSize,gt,yt,Mt*St,Mt/$.locationSize*vt*St,Nt)}}else if(G!==void 0){let yt=G[tt];if(yt!==void 0)switch(yt.length){case 2:r.vertexAttrib2fv($.location,yt);break;case 3:r.vertexAttrib3fv($.location,yt);break;case 4:r.vertexAttrib4fv($.location,yt);break;default:r.vertexAttrib1fv($.location,yt)}}}}M()}function T(){P();for(let U in i){let k=i[U];for(let D in k){let O=k[D];for(let W in O){let Z=O[W];for(let G in Z)c(Z[G].object),delete Z[G];delete O[W]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let k=i[U.id];for(let D in k){let O=k[D];for(let W in O){let Z=O[W];for(let G in Z)c(Z[G].object),delete Z[G];delete O[W]}}delete i[U.id]}function x(U){for(let k in i){let D=i[k];for(let O in D){let W=D[O];if(W[U.id]===void 0)continue;let Z=W[U.id];for(let G in Z)c(Z[G].object),delete Z[G];delete W[U.id]}}}function E(U){for(let k in i){let D=i[k],O=U.isInstancedMesh===!0?U.id:0,W=D[O];if(W!==void 0){for(let Z in W){let G=W[Z];for(let tt in G)c(G[tt].object),delete G[tt];delete W[Z]}delete D[O],Object.keys(D).length===0&&delete i[k]}}}function P(){R(),a=!0,s!==n&&(s=n,h(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Qg(r,t,e){let i;function n(l){i=l}function s(l,h){r.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,c){c!==0&&(r.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=h[p];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function t1(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Ie&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ne&&x!==Ke&&!E&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Ut("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:b}}function e1(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Xi,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=r.get(u);if(!n||f===null||f.length===0||s&&!m)s?c(null):h();else{let M=s?0:i,y=M*4,_=g.clippingState||null;l.value=_,_=c(f,d,y,p);for(let T=0;T!==y;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,p,f){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=p+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=p;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Rd=256,i1=3,n1=20,Yd=256,Kd=16,s1=3,r1=new C,a1=new Ft,al=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=r1}=s,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(a1));let m=new Js(i,n,c);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rd,Jr(t))}_fromTexture(t,e){t.mapping===In||t.mapping===Yn?this._setSize(t.image.length===0?Rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=rl(t,!1,!1),i=Math.log2(t)-i1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o1(),this._integrationMaterial=l1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Kd);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-s1)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h1());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function o1(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yd}u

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
	`)}function l1(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function h1(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n1}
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
	`)}function c1(r){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Vr||p===Wr)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let v=new ta(f.height);return v.fromEquirectangularTexture(r,d),t.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Vr||p===Wr,v=p===In||p===Yn;if(f||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new al(r)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return f&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new al(r)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function o(d,p){return p===Vr?d.mapping=In:p===Wr&&(d.mapping=Yn),d}function l(d){let p=0,f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function u1(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&on("WebGLRenderer: "+i+" extension not supported."),n}}}function d1(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let v=s.get(f);v&&(t.remove(v),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function h(f,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(f){let v=f.attributes;for(let m in v)t.update(v[m],r.ARRAY_BUFFER)}function u(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let M=v!==null?v.count:m.count-1,y=m.count>=65535?Cr:Rr,_=new y(Math.ceil(M/3)*6,1),T=_.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,P=0;E<M;E+=3){let R=x[E+0],U=x[E+1],k=x[E+2];T[P++]=R,T[P++]=U,T[P++]=U,T[P++]=k,T[P++]=k,T[P++]=R}}else{g=m.version;for(let x=0,E=0;x<M;x+=3){let P=x+0,R=x+1,U=x+2;T[E++]=P,T[E++]=R,T[E++]=R,T[E++]=U,T[E++]=U,T[E++]=P}}_.version=g;let b=s.get(f);b&&t.remove(b),s.set(f,_)}function d(f){let v=s.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&u(f)}else u(f);return s.get(f)}function p(){for(let f in n){let v=n[f].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:d,dispose:p}}function f1(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(i,d,s,u*a),e.update(d,i,1)}function h(u,d,p){p!==0&&(r.drawElementsInstanced(i,d,s,u*a,p),e.update(d,i,p))}function c(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function p1(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function m1(r,t,e){let i=new WeakMap,n=new oe;function s(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],y=0;p===!0&&(y=1),f===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*T*4*u),x=new ds(b,_,T,u);x.type=Ke,x.needsUpdate=!0;let E=y*4;for(let R=0;R<u;R++){let U=m[R],k=g[R],D=M[R],O=_*T*4*R;for(let W=0;W<U.count;W++){let Z=W*E;p===!0&&(n.fromBufferAttribute(U,W),b[O+Z+0]=n.x,b[O+Z+1]=n.y,b[O+Z+2]=n.z,b[O+Z+3]=0),f===!0&&(n.fromBufferAttribute(k,W),b[O+Z+4]=n.x,b[O+Z+5]=n.y,b[O+Z+6]=n.z,b[O+Z+7]=0),v===!0&&(n.fromBufferAttribute(D,W),b[O+Z+8]=n.x,b[O+Z+9]=n.y,b[O+Z+10]=n.z,b[O+Z+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new _t(_,T)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",f),l.getUniforms().setValue(r,"morphTargetInfluences",h)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function g1(r,t,e,i,n){let s=new WeakMap;function a(h){let c=n.render.frame,u=h.geometry,d=t.get(h,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(e.update(h.instanceMatrix,r.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,r.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var v1={[Bh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function x1(r,t,e,i,n,s){let a=new Te(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Ae;c.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Le([0,2,0,0,2,0],2));let u=new Vn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new It(c,u),p=new Zs(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,M=null,y=[],_=!1,T=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let E=0;E<y.length;E++){let P=y[E];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){y=b,_=y.length>0&&y[0].isRenderPass===!0;let x=a.width,E=a.height;y.length>0&&o===null&&(o=new Te(x,E,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new Te(x,E,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let P=n===!0&&y.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&h===null&&(h=new Di(x,E),s===!0&&(h.format=pn,h.type=xs)),a.dispose(),a.depthTexture=P?h:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<y.length;R++){let U=y[R];U.setSize&&U.setSize(x,E),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(h)}},this.begin=function(b,x){if(m||b.toneMapping===Fi&&y.length===0)return!1;if(M=x,x!==null){let E=x.width,P=x.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return _===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Fi,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),E=(x-T)/1e3;T=x;let P=a,R=o;for(let U=0;U<y.length;U++){let k=y[U];k.enabled!==!1&&(k.render(b,R,P,E),k.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(f!==b.outputColorSpace||v!==b.toneMapping){f=b.outputColorSpace,v=b.toneMapping,u.defines={},ie.getTransfer(f)===ue&&(u.defines.SRGB_TRANSFER="");let U=v1[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(M),b.render(d,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Zd=new vi,Jd=new Di(1,1),jd=new Lr(1),Qd=new ds,tf=new Xa,ef=new Ir,Cd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Nd=new Float32Array(4);function rr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Cd[n];if(s===void 0&&(s=new Float32Array(n),Cd[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ve(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function We(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function ll(r,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function y1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function _1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2fv(this.addr,t),We(e,t)}}function M1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;r.uniform3fv(this.addr,t),We(e,t)}}function b1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4fv(this.addr,t),We(e,t)}}function S1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Nd.set(i),r.uniformMatrix2fv(this.addr,!1,Nd),We(e,i)}}function w1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Ld.set(i),r.uniformMatrix3fv(this.addr,!1,Ld),We(e,i)}}function E1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Id.set(i),r.uniformMatrix4fv(this.addr,!1,Id),We(e,i)}}function T1(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function A1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2iv(this.addr,t),We(e,t)}}function R1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3iv(this.addr,t),We(e,t)}}function C1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4iv(this.addr,t),We(e,t)}}function P1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function I1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2uiv(this.addr,t),We(e,t)}}function L1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3uiv(this.addr,t),We(e,t)}}function N1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4uiv(this.addr,t),We(e,t)}}function hl(r){return r.version===0&&(r.compareFunction=nc,r.needsUpdate=!0),r}function D1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=hl(Jd):s=Zd,e.setTexture2D(t||s,n)}function U1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||tf,n)}function F1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=hl(jd):s=ef,e.setTextureCube(t||s,n)}function k1(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Qd,n)}function O1(r){switch(r){case 5126:return y1;case 35664:return _1;case 35665:return M1;case 35666:return b1;case 35674:return S1;case 35675:return w1;case 35676:return E1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return I1;case 36295:return L1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return k1}}function B1(r,t){r.uniform1fv(this.addr,t)}function H1(r,t){let e=rr(t,this.size,2);r.uniform2fv(this.addr,e)}function G1(r,t){let e=rr(t,this.size,3);r.uniform3fv(this.addr,e)}function z1(r,t){let e=rr(t,this.size,4);r.uniform4fv(this.addr,e)}function V1(r,t){let e=rr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function W1(r,t){let e=rr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function q1(r,t){let e=rr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function $1(r,t){r.uniform1iv(this.addr,t)}function X1(r,t){r.uniform2iv(this.addr,t)}function Y1(r,t){r.uniform3iv(this.addr,t)}function K1(r,t){r.uniform4iv(this.addr,t)}function Z1(r,t){r.uniform1uiv(this.addr,t)}function J1(r,t){r.uniform2uiv(this.addr,t)}function j1(r,t){r.uniform3uiv(this.addr,t)}function Q1(r,t){r.uniform4uiv(this.addr,t)}function tv(r,t,e){let i=this.cache,n=t.length,s=ll(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),We(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=hl(Jd):a=Zd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function ev(r,t,e){let i=this.cache,n=t.length,s=ll(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),We(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||tf,s[a])}function iv(r,t,e){let i=this.cache,n=t.length,s=ll(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),We(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=hl(jd):a=ef;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function nv(r,t,e){let i=this.cache,n=t.length,s=ll(e,n);Ve(i,s)||(r.uniform1iv(this.addr,s),We(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Qd,s[a])}function sv(r){switch(r){case 5126:return B1;case 35664:return H1;case 35665:return G1;case 35666:return z1;case 35674:return V1;case 35675:return W1;case 35676:return q1;case 5124:case 35670:return $1;case 35667:case 35671:return X1;case 35668:case 35672:return Y1;case 35669:case 35673:return K1;case 5125:return Z1;case 36294:return J1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return nv}}var gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=O1(e.type)}},vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},fc=/(\w+)(\])?(\[|\.)?/g;function Dd(r,t){r.seq.push(t),r.map[t.id]=t}function rv(r,t,e){let i=r.name,n=i.length;for(fc.lastIndex=0;;){let s=fc.exec(i),a=fc.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){Dd(e,h===void 0?new gc(o,r,t):new vc(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new xc(o),Dd(e,u)),e=u}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);rv(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Ud(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var av=37297,ov=0;function lv(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Fd=new Gt;function hv(r){ie._getMatrix(Fd,ie.workingColorSpace,r);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(r)){case Sr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function kd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+lv(r.getShaderSource(t),o)}else return s}function cv(r,t){let e=hv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[Bh]:"Linear",[Hh]:"Reinhard",[Gh]:"Cineon",[zh]:"ACESFilmic",[Wh]:"AgX",[qh]:"Neutral",[Vh]:"Custom"};function dv(r,t){let e=uv[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nl=new C;function fv(){ie.getLuminanceCoefficients(nl);let r=nl.x.toFixed(4),t=nl.y.toFixed(4),e=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function mv(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gv(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Qr(r){return r!==""}function Od(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(r){return r.replace(vv,xv)}function xv(r,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yc(e)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(r){return r.replace(yv,_v)}function _v(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Gd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Mv={[Gr]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function bv(r){return Mv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[Yn]:"ENVMAP_MODE_REFRACTION"};function wv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ev={[Oh]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function Tv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Ev[r.combine]||"ENVMAP_BLENDING_NONE"}function Av(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bv(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=wv(e),u=Tv(e),d=pv(e),p=mv(s),f=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qr).join(`
`),m.length>0&&(m+=`
`)):(v=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),m=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),a=yc(a),a=Od(a,e),a=Bd(a,e),o=yc(o),o=Od(o,e),o=Bd(o,e),a=Hd(a),o=Hd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Jt?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+v+a,y=g+m+o,_=Ud(n,n.VERTEX_SHADER,M),T=Ud(n,n.FRAGMENT_SHADER,y);n.attachShader(f,_),n.attachShader(f,T),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function b(R){if(r.debug.checkShaderErrors){let U=n.getProgramInfoLog(f)||"",k=n.getShaderInfoLog(_)||"",D=n.getShaderInfoLog(T)||"",O=U.trim(),W=k.trim(),Z=D.trim(),G=!0,tt=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,f,_,T);else{let $=kd(n,_,"vertex"),Q=kd(n,T,"fragment");Dt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+$+`
`+Q)}else O!==""?Ut("WebGLProgram: Program Info Log:",O):(W===""||Z==="")&&(tt=!1);tt&&(R.diagnostics={runnable:G,programLog:O,vertexShader:{log:W,prefix:v},fragmentShader:{log:Z,prefix:m}})}n.deleteShader(_),n.deleteShader(T),x=new nr(n,f),E=gv(n,f)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(f,av)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=T,this}var Rv=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mc(t),e.set(t,i)),i}},Mc=class{constructor(t){this.id=Rv++,this.code=t,this.usedTimes=0}};function Cv(r){return r===mn||r===Kr||r===Zr}function Pv(r,t,e,i,n,s){let a=new qs,o=new _c,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,E,P,R,U,k){let D=R.fog,O=U.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||W,Z),tt=d[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,yt=Q!==void 0?Q.length:0,Mt=0;O.morphAttributes.position!==void 0&&(Mt=1),O.morphAttributes.normal!==void 0&&(Mt=2),O.morphAttributes.color!==void 0&&(Mt=3);let jt,J,gt,St;if(tt){let pt=vn[tt];jt=pt.vertexShader,J=pt.fragmentShader}else{jt=x.vertexShader,J=x.fragmentShader;let pt=o.getVertexShaderStage(x),$t=o.getFragmentShaderStage(x);o.update(x,pt,$t),gt=pt.id,St=$t.id}let Nt=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Vt=U.isInstancedMesh===!0,Fe=U.isBatchedMesh===!0,kt=!!x.map,de=!!x.matcap,_e=!!G,te=_e&&G.isPMREMTexture===!0,Ze=!!x.aoMap,Ce=!!x.lightMap,Ri=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,Bi=!!x.displacementMap,Je=!!x.emissiveMap,bi=!!x.metalnessMap,Ci=!!x.roughnessMap,Pi=x.anisotropy>0,F=x.clearcoat>0,Ii=x.diffuseRoughness>0,be=x.dispersion>0,Se=x.retroreflectivity>0,lt=x.iridescence>0,He=x.sheen>0,Ot=x.transmission>0,zt=Pi&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,S=F&&!!x.clearcoatNormalMap,B=F&&!!x.clearcoatRoughnessMap,et=Ii&&!!x.diffuseRoughnessMap,j=lt&&!!x.iridescenceMap,at=lt&&!!x.iridescenceThicknessMap,ht=He&&!!x.sheenColorMap,Y=He&&!!x.sheenRoughnessMap,K=!!x.specularMap,ot=!!x.specularColorMap,bt=!!x.specularIntensityMap,I=Ot&&!!x.transmissionMap,X=Ot&&!!x.thicknessMap,it=!!x.gradientMap,st=!!x.alphaMap,dt=x.alphaTest>0,ft=!!x.alphaHash,Bt=!!x.extensions,nt=Fi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(nt=r.toneMapping);let qt=te?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Rt={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:jt,fragmentShader:J,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Fe,batchingColor:Fe&&U._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&U.instanceColor!==null,instancingMorph:Vt&&U.morphTexture!==null,outputColorSpace:Nt===null?r.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:de,envMap:_e,envMapMode:_e&&G.mapping,envMapPMREM:te,envMapMaxLod:te?qt.length-1:null,envMapSize:te?qt[0].width:null,aoMap:Ze,lightMap:Ce,bumpMap:Ri,normalMap:Me,displacementMap:Bi,emissiveMap:Je,normalMapObjectSpace:Me&&x.normalMapType===cd,normalMapTangentSpace:Me&&x.normalMapType===tc,packedNormalMap:Me&&x.normalMapType===tc&&Cv(x.normalMap.format),metalnessMap:bi,roughnessMap:Ci,anisotropy:Pi,anisotropyMap:zt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:Ii,diffuseRoughnessMap:et,dispersion:be,retroreflection:Se,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:He,sheenColorMap:ht,sheenRoughnessMap:Y,specularMap:K,specularColorMap:ot,specularIntensityMap:bt,transmission:Ot,transmissionMap:I,thicknessMap:X,gradientMap:it,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:ft,combine:x.combine,mapUv:kt&&p(x.map.channel),aoMapUv:Ze&&p(x.aoMap.channel),lightMapUv:Ce&&p(x.lightMap.channel),bumpMapUv:Ri&&p(x.bumpMap.channel),normalMapUv:Me&&p(x.normalMap.channel),displacementMapUv:Bi&&p(x.displacementMap.channel),emissiveMapUv:Je&&p(x.emissiveMap.channel),metalnessMapUv:bi&&p(x.metalnessMap.channel),roughnessMapUv:Ci&&p(x.roughnessMap.channel),anisotropyMapUv:zt&&p(x.anisotropyMap.channel),clearcoatMapUv:A&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:ot&&p(x.specularColorMap.channel),specularIntensityMapUv:bt&&p(x.specularIntensityMap.channel),transmissionMapUv:I&&p(x.transmissionMap.channel),thicknessMapUv:X&&p(x.thicknessMap.channel),alphaMapUv:st&&p(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Me||Pi),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(kt||st),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Mt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(pt=>pt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:Je&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Re,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Bt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&x.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)E.push(P),E.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let E=d[x.type],P;if(E){let R=vn[E];P=bd.clone(R.uniforms)}else P=x.uniforms;return P}function y(x,E){let P=c.get(E);return P!==void 0?++P.usedTimes:(P=new Av(r,E,x,n),h.push(P),c.set(E,P)),P}function _(x){if(--x.usedTimes===0){let E=h.indexOf(x);h[E]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function b(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:M,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:h,dispose:b}}function Iv(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Lv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function zd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Vd(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,v,m,g){let M=r[t];return M===void 0?(M={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},r[t]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=f,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=m,M.group=g),t++,M}function l(d,p,f,v,m,g,M){M.reversedDepth===!0&&(m=-m);let y=o(d,p,f,v,m,g);f.transmission>0?i.push(y):f.transparent===!0?n.push(y):e.push(y)}function h(d,p,f,v,m,g){let M=o(d,p,f,v,m,g);f.transmission>0?i.unshift(M):f.transparent===!0?n.unshift(M):e.unshift(M)}function c(d,p){e.length>1&&e.sort(d||Lv),i.length>1&&i.sort(p||zd),n.length>1&&n.sort(p||zd)}function u(){for(let d=t,p=r.length;d<p;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:h,finish:u,sort:c}}function Nv(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Vd,r.set(i,[a])):n>=s.length?(a=new Vd,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Dv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Ft};break;case"SpotLight":e={position:new C,direction:new C,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new C,halfWidth:new C,halfHeight:new C};break}return r[t.id]=e,e}}}function Uv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Fv=0;function kv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ov(r){let t=new Dv,e=Uv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new C,s=new Xt,a=new Xt;function o(h){let c=0,u=0,d=0,p=0,f=0,v=0,m=0,g=0,M=0,y=0,_=0,T=0,b=0,x=0,E=0,P=0;h.sort(kv);for(let U=0,k=h.length;U<k;U++){let D=h[U],O=D.color,W=D.intensity,Z=D.distance,G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===mn?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=O.r*W,u+=O.g*W,d+=O.b*W;else if(D.isSunLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,Q=e.get(D);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[f]=Q,i.sunShadowMap[f]=G;let yt=$.getViewportCount();for(let Mt=0;Mt<yt;Mt++)i.sunShadowMatrix[v+Mt]=$.getMatrix(Mt),i.sunShadowCascade[v+Mt]=$._cascadeData[Mt];v+=yt,f++}i.sun[p]=tt,p++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let $=D.shadow,Q=e.get(D);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=D.shadow.matrix,T++}i.directional[m]=tt,m++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(O).multiplyScalar(W),tt.distance=Z,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,i.spot[M]=tt;let $=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,$.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[M]=$.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=G,x++}M++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(O).multiplyScalar(W),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=tt,y++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let $=D.shadow,Q=e.get(D);Q.shadowIntensity=$.intensity,Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,Q.shadowCameraNear=$.camera.near,Q.shadowCameraFar=$.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=D.shadow.matrix,b++}i.point[g]=tt,g++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(W),tt.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[_]=tt,_++}}y>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==M||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==f||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==E)&&(i.sun.length=p,i.directional.length=m,i.spot.length=M,i.rectArea.length=y,i.point.length=g,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,R.sunLength=p,R.directionalLength=m,R.pointLength=g,R.spotLength=M,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=f,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=E,i.version=Fv++)}function l(h,c){let u=0,d=0,p=0,f=0,v=0,m=0,g=c.matrixWorldInverse;for(let M=0,y=h.length;M<y;M++){let _=h[M];if(_.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),d++}else if(_.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Wd(r){let t=new Ov(r),e=[],i=[],n=[];function s(u){c.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Bv(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new Wd(r),t.set(n,[o])):s>=a.length?(o=new Wd(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`,zv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Vv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],qd=new Xt,jr=new C,pc=new C;function Wv(r,t,e){let i=new ps,n=new _t,s=new _t,a=new oe,o=new so,l=new ro,h={},c=e.maxTextureSize,u={[dn]:je,[je]:dn,[Re]:Re},d=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Hv,fragmentShader:Gv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ae;f.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new It(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let g=this.type;this.render=function(b,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Vu&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let P=r.getRenderTarget(),R=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),k=r.state;k.setBlending(vs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(W=>W.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,W=b.length;O<W;O++){let Z=b[O],G=Z.shadow;if(G===void 0){Ut("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let tt=G.getFrameExtents();n.multiply(tt),s.copy(G.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/tt.x),n.x=s.x*tt.x,G.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/tt.y),n.y=s.y*tt.y,G.mapSize.y=s.y));let $=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===js){if(Z.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Te(n.x,n.y,{format:mn,type:mi,minFilter:pe,magFilter:pe,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new Di(n.x,n.y,Ke),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=ln,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ge,G.map.depthTexture.magFilter=ge}else Z.isPointLight?(G.map=new ta(n.x),G.map.depthTexture=new Lr(n.x,yi)):(G.map=new Te(n.x,n.y),G.map.depthTexture=new Di(n.x,n.y,yi)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=ln,this.type===Gr?(G.map.depthTexture.compareFunction=$?ic:ec,G.map.depthTexture.minFilter=pe,G.map.depthTexture.magFilter=pe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=ge,G.map.depthTexture.magFilter=ge);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,E);let yt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let Mt=0;Mt<Q;Mt++){let jt=G.getCamera(Mt);if(Z.isPointLight){let J=G.camera,gt=G.matrix,St=Z.distance||J.far;St!==J.far&&(J.far=St,J.updateProjectionMatrix()),jr.setFromMatrixPosition(Z.matrixWorld),J.position.copy(jr),pc.copy(J.position),pc.add(zv[Mt]),J.up.copy(Vv[Mt]),J.lookAt(pc),J.updateMatrixWorld(),gt.makeTranslation(-jr.x,-jr.y,-jr.z),qd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(qd,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,Mt),r.clear();else{Mt===0&&(r.setRenderTarget(G.map),r.clear());let J=G.getViewport(Mt);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),k.viewport(a)}i=G.getFrustum(Mt),_(x,E,jt,Z,yt,this.type)}G.isPointLightShadow!==!0&&this.type===js&&M(G,E),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(P,R,U)};function M(b,x){let E=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Te(n.x,n.y,{format:mn,type:mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(x,null,E,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(x,null,E,p,v,null)}function y(b,x,E,P){let R=null,U=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=E.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=R.uuid,D=x.uuid,O=h[k];O===void 0&&(O={},h[k]=O);let W=O[D];W===void 0&&(W=R.clone(),O[D]=W,x.addEventListener("dispose",T)),R=W}if(R.visible=x.visible,R.wireframe=x.wireframe,P===js?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=r.properties.get(R);k.light=E}return R}function _(b,x,E,P,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===js)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let O=t.update(b),W=b.material;if(Array.isArray(W)){let Z=O.groups;for(let G=0,tt=Z.length;G<tt;G++){let $=Z[G],Q=W[$.materialIndex];if(Q&&Q.visible){let yt=y(b,Q,P,U);b.onBeforeShadow(r,b,x,E,O,yt,$),r.renderBufferDirect(E,null,O,yt,b,$),b.onAfterShadow(r,b,x,E,O,yt,$)}}}else if(W.visible){let Z=y(b,W,P,U);b.onBeforeShadow(r,b,x,E,O,Z,null),r.renderBufferDirect(E,null,O,Z,b,null),b.onAfterShadow(r,b,x,E,O,Z,null)}}let D=b.children;for(let O=0,W=D.length;O<W;O++)_(D[O],x,E,P,R,U)}function T(b){b.target.removeEventListener("dispose",T);for(let E in h){let P=h[E],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function qv(r,t){function e(){let I=!1,X=new oe,it=null,st=new oe(0,0,0,0);return{setMask:function(dt){it!==dt&&!I&&(r.colorMask(dt,dt,dt,dt),it=dt)},setLocked:function(dt){I=dt},setClear:function(dt,ft,Bt,nt,qt){qt===!0&&(dt*=nt,ft*=nt,Bt*=nt),X.set(dt,ft,Bt,nt),st.equals(X)===!1&&(r.clearColor(dt,ft,Bt,nt),st.copy(X))},reset:function(){I=!1,it=null,st.set(-1,0,0,0)}}}function i(){let I=!1,X=!1,it=null,st=null,dt=null;return{setReversed:function(ft){if(X!==ft){let Bt=t.get("EXT_clip_control");ft?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),X=ft;let nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return X},setTest:function(ft){ft?vt(r.DEPTH_TEST):Vt(r.DEPTH_TEST)},setMask:function(ft){it!==ft&&!I&&(r.depthMask(ft),it=ft)},setFunc:function(ft){if(X&&(ft=_d[ft]),st!==ft){switch(ft){case Fa:r.depthFunc(r.NEVER);break;case ka:r.depthFunc(r.ALWAYS);break;case Oa:r.depthFunc(r.LESS);break;case Hs:r.depthFunc(r.LEQUAL);break;case Ba:r.depthFunc(r.EQUAL);break;case Ha:r.depthFunc(r.GEQUAL);break;case Ga:r.depthFunc(r.GREATER);break;case za:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}st=ft}},setLocked:function(ft){I=ft},setClear:function(ft){dt!==ft&&(dt=ft,X&&(ft=1-ft),r.clearDepth(ft))},reset:function(){I=!1,it=null,st=null,dt=null,X=!1}}}function n(){let I=!1,X=null,it=null,st=null,dt=null,ft=null,Bt=null,nt=null,qt=null;return{setTest:function(Rt){I||(Rt?vt(r.STENCIL_TEST):Vt(r.STENCIL_TEST))},setMask:function(Rt){X!==Rt&&!I&&(r.stencilMask(Rt),X=Rt)},setFunc:function(Rt,pt,$t){(it!==Rt||st!==pt||dt!==$t)&&(r.stencilFunc(Rt,pt,$t),it=Rt,st=pt,dt=$t)},setOp:function(Rt,pt,$t){(ft!==Rt||Bt!==pt||nt!==$t)&&(r.stencilOp(Rt,pt,$t),ft=Rt,Bt=pt,nt=$t)},setLocked:function(Rt){I=Rt},setClear:function(Rt){qt!==Rt&&(r.clearStencil(Rt),qt=Rt)},reset:function(){I=!1,X=null,it=null,st=null,dt=null,ft=null,Bt=null,nt=null,qt=null}}}let s=new e,a=new i,o=new n,l={},h=new WeakMap,c={},u={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,M=null,y=null,_=null,T=null,b=null,x=null,E=new Ft(0,0,0),P=0,R=!1,U=null,k=null,D=null,O=null,W=null,Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,tt=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec($)[1]),G=tt>=1):$.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=tt>=2);let Q=null,yt={},Mt=r.getParameter(r.SCISSOR_BOX),jt=r.getParameter(r.VIEWPORT),J=new oe().fromArray(Mt),gt=new oe().fromArray(jt);function St(I,X,it,st){let dt=new Uint8Array(4),ft=r.createTexture();r.bindTexture(I,ft),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Bt=0;Bt<it;Bt++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(X,0,r.RGBA,1,1,st,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(X+Bt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return ft}let Nt={};Nt[r.TEXTURE_2D]=St(r.TEXTURE_2D,r.TEXTURE_2D,1),Nt[r.TEXTURE_CUBE_MAP]=St(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[r.TEXTURE_2D_ARRAY]=St(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Nt[r.TEXTURE_3D]=St(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(r.DEPTH_TEST),a.setFunc(Hs),Me(!1),Bi(Dh),vt(r.CULL_FACE),Ce(vs);function vt(I){c[I]!==!0&&(r.enable(I),c[I]=!0)}function Vt(I){c[I]!==!1&&(r.disable(I),c[I]=!1)}function Fe(I,X){return I===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===X&&d[r.READ_FRAMEBUFFER]===X?!1:(r.bindFramebuffer(r.FRAMEBUFFER,X),d[r.DRAW_FRAMEBUFFER]=X,d[r.READ_FRAMEBUFFER]=X,!0):d[I]===X?!1:(r.bindFramebuffer(I,X),d[I]=X,!0)}function kt(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),d[I]||null}function de(I,X){let it=f,st=!1;if(I){it=p.get(X),it===void 0&&(it=[],p.set(X,it));let dt=I.textures;if(it.length!==dt.length||it[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,Bt=dt.length;ft<Bt;ft++)it[ft]=r.COLOR_ATTACHMENT0+ft;it.length=dt.length,st=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,st=!0);st&&r.drawBuffers(it)}function _e(I){return v!==I?(r.useProgram(I),v=I,!0):!1}let te={[Pn]:r.FUNC_ADD,[Wu]:r.FUNC_SUBTRACT,[qu]:r.FUNC_REVERSE_SUBTRACT};te[$u]=r.MIN,te[Xu]=r.MAX;let Ze={[Yu]:r.ZERO,[Xn]:r.ONE,[Ku]:r.SRC_COLOR,[Fh]:r.SRC_ALPHA,[ed]:r.SRC_ALPHA_SATURATE,[Qu]:r.DST_COLOR,[Ju]:r.DST_ALPHA,[Zu]:r.ONE_MINUS_SRC_COLOR,[kh]:r.ONE_MINUS_SRC_ALPHA,[td]:r.ONE_MINUS_DST_COLOR,[ju]:r.ONE_MINUS_DST_ALPHA,[id]:r.CONSTANT_COLOR,[nd]:r.ONE_MINUS_CONSTANT_COLOR,[sd]:r.CONSTANT_ALPHA,[rd]:r.ONE_MINUS_CONSTANT_ALPHA};function Ce(I,X,it,st,dt,ft,Bt,nt,qt,Rt){if(I===vs){m===!0&&(Vt(r.BLEND),m=!1);return}if(m===!1&&(vt(r.BLEND),m=!0),I!==tr){if(I!==g||Rt!==R){if((M!==Pn||T!==Pn)&&(r.blendEquation(r.FUNC_ADD),M=Pn,T=Pn),Rt)switch(I){case Qs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fn:r.blendFunc(r.ONE,r.ONE);break;case Uh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case zr:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Dt("WebGLState: Invalid blending: ",I);break}else switch(I){case Qs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Uh:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zr:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",I);break}y=null,_=null,b=null,x=null,E.set(0,0,0),P=0,g=I,R=Rt}return}dt=dt||X,ft=ft||it,Bt=Bt||st,(X!==M||dt!==T)&&(r.blendEquationSeparate(te[X],te[dt]),M=X,T=dt),(it!==y||st!==_||ft!==b||Bt!==x)&&(r.blendFuncSeparate(Ze[it],Ze[st],Ze[ft],Ze[Bt]),y=it,_=st,b=ft,x=Bt),(nt.equals(E)===!1||qt!==P)&&(r.blendColor(nt.r,nt.g,nt.b,qt),E.copy(nt),P=qt),g=I,R=!1}function Ri(I,X){I.side===Re?Vt(r.CULL_FACE):vt(r.CULL_FACE);let it=I.side===je;X&&(it=!it),Me(it),I.blending===Qs&&I.transparent===!1?Ce(vs):Ce(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let st=I.stencilWrite;o.setTest(st),st&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),bi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):Vt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Me(I){U!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),U=I)}function Bi(I){I!==Gu?(vt(r.CULL_FACE),I!==k&&(I===Dh?r.cullFace(r.BACK):I===zu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Vt(r.CULL_FACE),k=I}function Je(I){I!==D&&(G&&r.lineWidth(I),D=I)}function bi(I,X,it){I?(vt(r.POLYGON_OFFSET_FILL),(O!==X||W!==it)&&(O=X,W=it,a.getReversed()&&(X=-X,it=-it),r.polygonOffset(X,it))):Vt(r.POLYGON_OFFSET_FILL)}function Ci(I){I?vt(r.SCISSOR_TEST):Vt(r.SCISSOR_TEST)}function Pi(I){I===void 0&&(I=r.TEXTURE0+Z-1),Q!==I&&(r.activeTexture(I),Q=I)}function F(I,X,it){it===void 0&&(Q===null?it=r.TEXTURE0+Z-1:it=Q);let st=yt[it];st===void 0&&(st={type:void 0,texture:void 0},yt[it]=st),(st.type!==I||st.texture!==X)&&(Q!==it&&(r.activeTexture(it),Q=it),r.bindTexture(I,X||Nt[I]),st.type=I,st.texture=X)}function Ii(){let I=yt[Q];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function be(){try{r.compressedTexImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Se(){try{r.compressedTexImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function lt(){try{r.texSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function He(){try{r.texSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Ot(){try{r.compressedTexSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function zt(){try{r.compressedTexSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function A(){try{r.texStorage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function S(){try{r.texStorage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function B(){try{r.texImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function et(){try{r.texImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:r.getParameter(I)}function at(I,X){u[I]!==X&&(r.pixelStorei(I,X),u[I]=X)}function ht(I){J.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function Y(I){gt.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function K(I,X){let it=h.get(X);it===void 0&&(it=new WeakMap,h.set(X,it));let st=it.get(I);st===void 0&&(st=r.getUniformBlockIndex(X,I.name),r.uniformBlockBinding(X,st,st),it.set(I,st))}function ot(I,X,it){let dt=h.get(X).get(I);l[dt]!==it&&(r.bindBufferBase(r.UNIFORM_BUFFER,dt,it),l[dt]=it)}function bt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),c={},u={},Q=null,yt={},d={},l={},p=new WeakMap,f=[],v=null,m=!1,g=null,M=null,y=null,_=null,T=null,b=null,x=null,E=new Ft(0,0,0),P=0,R=!1,U=null,k=null,D=null,O=null,W=null,J.set(0,0,r.canvas.width,r.canvas.height),gt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:Vt,bindFramebuffer:Fe,getBoundFramebuffer:kt,drawBuffers:de,useProgram:_e,setBlending:Ce,setMaterial:Ri,setFlipSided:Me,setCullFace:Bi,setLineWidth:Je,setPolygonOffset:bi,setScissorTest:Ci,activeTexture:Pi,bindTexture:F,unbindTexture:Ii,compressedTexImage2D:be,compressedTexImage3D:Se,texImage2D:B,texImage3D:et,pixelStorei:at,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ot,texStorage2D:A,texStorage3D:S,texSubImage2D:lt,texSubImage3D:He,compressedTexSubImage2D:Ot,compressedTexSubImage3D:zt,scissor:ht,viewport:Y,reset:bt}}function $v(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _t,c=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,v=new FinalizationRegistry(A=>f.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):Er("canvas")}function M(A,S,B){let et=1,j=zt(A);if((j.width>B||j.height>B)&&(et=B/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(et*j.width),ht=Math.floor(et*j.height);d===void 0&&(d=g(at,ht));let Y=S?g(at,ht):d;return Y.width=at,Y.height=ht,Y.getContext("2d").drawImage(A,0,0,at,ht),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ht+")."),Y}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function y(A){return A.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){r.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(A,S,B,et,j,at=!1){if(A!==null){if(r[A]!==void 0)return r[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=S;if(S===r.RED&&(B===r.FLOAT&&(Y=r.R32F),B===r.HALF_FLOAT&&(Y=r.R16F),B===r.UNSIGNED_BYTE&&(Y=r.R8),B===r.UNSIGNED_SHORT&&ht&&(Y=ht.R16_EXT),B===r.SHORT&&ht&&(Y=ht.R16_SNORM_EXT)),S===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.R8UI),B===r.UNSIGNED_SHORT&&(Y=r.R16UI),B===r.UNSIGNED_INT&&(Y=r.R32UI),B===r.BYTE&&(Y=r.R8I),B===r.SHORT&&(Y=r.R16I),B===r.INT&&(Y=r.R32I)),S===r.RG&&(B===r.FLOAT&&(Y=r.RG32F),B===r.HALF_FLOAT&&(Y=r.RG16F),B===r.UNSIGNED_BYTE&&(Y=r.RG8),B===r.UNSIGNED_SHORT&&ht&&(Y=ht.RG16_EXT),B===r.SHORT&&ht&&(Y=ht.RG16_SNORM_EXT)),S===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RG8UI),B===r.UNSIGNED_SHORT&&(Y=r.RG16UI),B===r.UNSIGNED_INT&&(Y=r.RG32UI),B===r.BYTE&&(Y=r.RG8I),B===r.SHORT&&(Y=r.RG16I),B===r.INT&&(Y=r.RG32I)),S===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),B===r.UNSIGNED_INT&&(Y=r.RGB32UI),B===r.BYTE&&(Y=r.RGB8I),B===r.SHORT&&(Y=r.RGB16I),B===r.INT&&(Y=r.RGB32I)),S===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),B===r.UNSIGNED_INT&&(Y=r.RGBA32UI),B===r.BYTE&&(Y=r.RGBA8I),B===r.SHORT&&(Y=r.RGBA16I),B===r.INT&&(Y=r.RGBA32I)),S===r.RGB&&(B===r.UNSIGNED_SHORT&&ht&&(Y=ht.RGB16_EXT),B===r.SHORT&&ht&&(Y=ht.RGB16_SNORM_EXT),B===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),S===r.RGBA){let K=at?Sr:ie.getTransfer(j);B===r.FLOAT&&(Y=r.RGBA32F),B===r.HALF_FLOAT&&(Y=r.RGBA16F),B===r.UNSIGNED_BYTE&&(Y=K===ue?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT&&ht&&(Y=ht.RGBA16_EXT),B===r.SHORT&&ht&&(Y=ht.RGBA16_SNORM_EXT),B===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(A,S){let B;return A?S===null||S===yi||S===xs?B=r.DEPTH24_STENCIL8:S===Ke?B=r.DEPTH32F_STENCIL8:S===er&&(B=r.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===yi||S===xs?B=r.DEPTH_COMPONENT24:S===Ke?B=r.DEPTH_COMPONENT32F:S===er&&(B=r.DEPTH_COMPONENT16),B}function E(A,S){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==ge&&A.minFilter!==pe?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){let S=new WeakRef(A);i.get(A).__ref=S,f.add(S),v.register(A,S,S)}function R(A){let S=i.get(A).__ref;S!==void 0&&(f.delete(S),v.unregister(S))}function U(A){D(A.target)}function k(A){O(A.target)}function D(A){A.removeEventListener("dispose",U),R(A),Z(A),A.isVideoTexture&&c.delete(A),A.isHTMLTexture&&u.delete(A)}function O(A){A.removeEventListener("dispose",k),R(A),tt(A)}function W(){for(let A of f){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):D(S))}f.clear(),u.clear()}function Z(A){let S=i.get(A);if(S.__webglInit===void 0)return;let B=A.source,et=p.get(B);if(et){let j=et[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(A),Object.keys(et).length===0&&p.delete(B)}i.remove(A)}function G(A){let S=i.get(A);r.deleteTexture(S.__webglTexture);let B=A.source,et=p.get(B);delete et[S.__cacheKey],a.memory.textures--}function tt(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&D(B),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let at=0;at<S.__webglFramebuffer[j].length;at++)r.deleteFramebuffer(S.__webglFramebuffer[j][at]);else r.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)r.deleteFramebuffer(S.__webglFramebuffer[j]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=A.textures;for(let j=0,at=et.length;j<at;j++){let ht=i.get(et[j]);ht.__webglTexture&&(r.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(A)}let $=0;function Q(){$=0}function yt(){return $}function Mt(A){$=A}function jt(){let A=$;return A>=n.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),$+=1,A}function J(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function gt(A,S){let B=i.get(A);if(A.isVideoTexture&&He(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let et=A.image;if(et===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(B,A,S);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+S)}function St(A,S){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ce(B,A,S);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+S)}function Nt(A,S){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ce(B,A,S);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+S)}function vt(A,S){let B=i.get(A);if(A.version>0&&B.__version!==A.version){Ri(B,A,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+S)}let Vt={[Gs]:r.REPEAT,[an]:r.CLAMP_TO_EDGE,[Va]:r.MIRRORED_REPEAT},Fe={[ge]:r.NEAREST,[xo]:r.NEAREST_MIPMAP_NEAREST,[Xh]:r.NEAREST_MIPMAP_LINEAR,[pe]:r.LINEAR,[ld]:r.LINEAR_MIPMAP_NEAREST,[Yi]:r.LINEAR_MIPMAP_LINEAR},kt={[dd]:r.NEVER,[nc]:r.ALWAYS,[fd]:r.LESS,[ec]:r.LEQUAL,[pd]:r.EQUAL,[ic]:r.GEQUAL,[md]:r.GREATER,[gd]:r.NOTEQUAL};function de(A,S){let B=S.magFilter,et=S.minFilter;if(S.type===Ke&&S.format!==ln&&S.format!==pn&&t.has("OES_texture_float_linear")===!1&&((B!==ge||et!==ge&&et!==xo)&&on("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ge,et=et!==ge&&et!==pe&&S.mipmaps.length>0?xo:ge),r.texParameteri(A,r.TEXTURE_WRAP_S,Vt[S.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Vt[S.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,Vt[S.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,Fe[B]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,Fe[et]),S.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,kt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ge||S.minFilter!==Xh&&S.minFilter!==Yi||S.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function _e(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",U),P(S));let et=S.source,j=p.get(et);j===void 0&&(j={},p.set(et,j));let at=J(S);if(at!==A.__cacheKey){j[at]===void 0&&(j[at]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[at].usedTimes++;let ht=j[A.__cacheKey];ht!==void 0&&(j[A.__cacheKey].usedTimes--,ht.usedTimes===0&&G(S)),A.__cacheKey=at,A.__webglTexture=j[at].texture}return B}function te(A,S,B){return Math.floor(Math.floor(A/B)/S)}function Ze(A,S,B,et){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,B,et,S.data);else{at.sort((bt,I)=>bt.start-I.start);let ht=0;for(let bt=1;bt<at.length;bt++){let I=at[ht],X=at[bt],it=I.start+I.count,st=te(X.start,S.width,4),dt=te(I.start,S.width,4);X.start<=it+1&&st===dt&&te(X.start+X.count-1,S.width,4)===st?I.count=Math.max(I.count,X.start+X.count-I.start):(++ht,at[ht]=X)}at.length=ht+1;let Y=e.getParameter(r.UNPACK_ROW_LENGTH),K=e.getParameter(r.UNPACK_SKIP_PIXELS),ot=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let bt=0,I=at.length;bt<I;bt++){let X=at[bt],it=Math.floor(X.start/4),st=Math.ceil(X.count/4),dt=it%S.width,ft=Math.floor(it/S.width),Bt=st,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(r.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(r.TEXTURE_2D,0,dt,ft,Bt,nt,B,et,S.data)}A.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Y),e.pixelStorei(r.UNPACK_SKIP_PIXELS,K),e.pixelStorei(r.UNPACK_SKIP_ROWS,ot)}}function Ce(A,S,B){let et=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=r.TEXTURE_3D);let j=_e(A,S),at=S.source;e.bindTexture(et,A.__webglTexture,r.TEXTURE0+B);let ht=i.get(at);if(at.version!==ht.__version||j===!0){if(e.activeTexture(r.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let nt=ie.getPrimaries(ie.workingColorSpace),qt=S.colorSpace===Ki?null:ie.getPrimaries(S.colorSpace),Rt=S.colorSpace===Ki||nt===qt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment);let K=M(S.image,!1,n.maxTextureSize);K=Ot(S,K);let ot=s.convert(S.format,S.colorSpace),bt=s.convert(S.type),I=b(S.internalFormat,ot,bt,S.normalized,S.colorSpace,S.isVideoTexture);de(et,S);let X,it=S.mipmaps,st=S.isVideoTexture!==!0,dt=ht.__version===void 0||j===!0,ft=at.dataReady,Bt=E(S,K);if(S.isDepthTexture)I=x(S.format===pn,S.type),dt&&(st?e.texStorage2D(r.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(r.TEXTURE_2D,0,I,K.width,K.height,0,ot,bt,null));else if(S.isDataTexture)if(it.length>0){st&&dt&&e.texStorage2D(r.TEXTURE_2D,Bt,I,it[0].width,it[0].height);for(let nt=0,qt=it.length;nt<qt;nt++)X=it[nt],st?ft&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,X.width,X.height,ot,bt,X.data):e.texImage2D(r.TEXTURE_2D,nt,I,X.width,X.height,0,ot,bt,X.data);S.generateMipmaps=!1}else st?(dt&&e.texStorage2D(r.TEXTURE_2D,Bt,I,K.width,K.height),ft&&Ze(S,K,ot,bt)):e.texImage2D(r.TEXTURE_2D,0,I,K.width,K.height,0,ot,bt,K.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Bt,I,it[0].width,it[0].height,K.depth);for(let nt=0,qt=it.length;nt<qt;nt++)if(X=it[nt],S.format!==Ie)if(ot!==null)if(st){if(ft)if(S.layerUpdates.size>0){let Rt=dc(X.width,X.height,S.format,S.type);for(let pt of S.layerUpdates){let $t=X.data.subarray(pt*Rt/X.data.BYTES_PER_ELEMENT,(pt+1)*Rt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,pt,X.width,X.height,1,ot,$t)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,K.depth,ot,X.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,I,X.width,X.height,K.depth,0,X.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ft&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,K.depth,ot,bt,X.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,I,X.width,X.height,K.depth,0,ot,bt,X.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(r.TEXTURE_2D,Bt,I,it[0].width,it[0].height);for(let nt=0,qt=it.length;nt<qt;nt++)X=it[nt],S.format!==Ie?ot!==null?st?ft&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,X.width,X.height,ot,X.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,I,X.width,X.height,0,X.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ft&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,X.width,X.height,ot,bt,X.data):e.texImage2D(r.TEXTURE_2D,nt,I,X.width,X.height,0,ot,bt,X.data)}else if(S.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Bt,I,K.width,K.height,K.depth),ft)if(S.layerUpdates.size>0){let nt=dc(K.width,K.height,S.format,S.type);for(let qt of S.layerUpdates){let Rt=K.data.subarray(qt*nt/K.data.BYTES_PER_ELEMENT,(qt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,qt,K.width,K.height,1,ot,bt,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,bt,K.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,ot,bt,K.data);else if(S.isData3DTexture)st?(dt&&e.texStorage3D(r.TEXTURE_3D,Bt,I,K.width,K.height,K.depth),ft&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,bt,K.data)):e.texImage3D(r.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,ot,bt,K.data);else if(S.isFramebufferTexture){if(dt)if(st)e.texStorage2D(r.TEXTURE_2D,Bt,I,K.width,K.height);else{let nt=K.width,qt=K.height;for(let Rt=0;Rt<Bt;Rt++)e.texImage2D(r.TEXTURE_2D,Rt,I,nt,qt,0,ot,bt,null),nt>>=1,qt>>=1}}else if(S.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let nt=r.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),u.add(S),nt.onpaint=$t=>{let ke=$t.changedElements;for(let Hi of u)ke.includes(Hi.image)&&(Hi.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize(K)}catch($t){if($t.name!=="InvalidStateError")throw $t;nt.requestPaint();return}let Rt=Math.ceil(qt.width),pt=Math.ceil(qt.height);if(Rt===0||pt===0)return;(dt||A.__width!==Rt||A.__height!==pt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Rt,pt,0,r.RGBA,r.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=pt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,K,{width:Rt,height:pt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(it.length>0){if(st&&dt){let nt=zt(it[0]);e.texStorage2D(r.TEXTURE_2D,Bt,I,nt.width,nt.height)}for(let nt=0,qt=it.length;nt<qt;nt++)X=it[nt],st?ft&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,ot,bt,X):e.texImage2D(r.TEXTURE_2D,nt,I,ot,bt,X);S.generateMipmaps=!1}else if(st){if(dt){let nt=zt(K);e.texStorage2D(r.TEXTURE_2D,Bt,I,nt.width,nt.height)}ft&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ot,bt,K)}else e.texImage2D(r.TEXTURE_2D,0,I,ot,bt,K);y(S)&&S.mipmapsAutoUpdate===!0&&_(et),ht.__version=at.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ri(A,S,B){if(S.image.length!==6)return;let et=_e(A,S),j=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+B);let at=i.get(j);if(j.version!==at.__version||et===!0){e.activeTexture(r.TEXTURE0+B);let ht=ie.getPrimaries(ie.workingColorSpace),Y=S.colorSpace===Ki?null:ie.getPrimaries(S.colorSpace),K=S.colorSpace===Ki||ht===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ot=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,I=[];for(let pt=0;pt<6;pt++)!ot&&!bt?I[pt]=M(S.image[pt],!0,n.maxCubemapSize):I[pt]=bt?S.image[pt].image:S.image[pt],I[pt]=Ot(S,I[pt]);let X=I[0],it=s.convert(S.format,S.colorSpace),st=s.convert(S.type),dt=b(S.internalFormat,it,st,S.normalized,S.colorSpace),ft=S.isVideoTexture!==!0,Bt=at.__version===void 0||et===!0,nt=j.dataReady,qt=E(S,X);de(r.TEXTURE_CUBE_MAP,S);let Rt;if(S.isDepthTexture){if(dt=x(S.format===pn,S.type),Bt)if(ft)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,dt,X.width,X.height);else for(let pt=0;pt<6;pt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,X.width,X.height,0,it,st,null)}else if(ot){ft&&Bt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,qt,dt,X.width,X.height);for(let pt=0;pt<6;pt++){Rt=I[pt].mipmaps;for(let $t=0;$t<Rt.length;$t++){let ke=Rt[$t];S.format!==Ie?it!==null?ft?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,0,0,ke.width,ke.height,it,ke.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,dt,ke.width,ke.height,0,ke.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,0,0,ke.width,ke.height,it,st,ke.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t,dt,ke.width,ke.height,0,it,st,ke.data)}}}else{if(Rt=S.mipmaps,ft&&Bt){Rt.length>0&&qt++;let pt=zt(I[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,qt,dt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(bt){ft?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,I[pt].width,I[pt].height,it,st,I[pt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,I[pt].width,I[pt].height,0,it,st,I[pt].data);for(let $t=0;$t<Rt.length;$t++){let Hi=Rt[$t].image[pt].image;ft?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,0,0,Hi.width,Hi.height,it,st,Hi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,dt,Hi.width,Hi.height,0,it,st,Hi.data)}}else{ft?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,it,st,I[pt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,it,st,I[pt]);for(let $t=0;$t<Rt.length;$t++){let ke=Rt[$t];ft?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,0,0,it,st,ke.image[pt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pt,$t+1,dt,it,st,ke.image[pt])}}}y(S)&&S.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),at.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Me(A,S,B,et,j,at){let ht=s.convert(B.format,B.colorSpace),Y=s.convert(B.type),K=b(B.internalFormat,ht,Y,B.normalized,B.colorSpace),ot=i.get(S),bt=i.get(B);if(bt.__renderTarget=S,!ot.__hasExternalTextures){let I=Math.max(1,S.width>>at),X=Math.max(1,S.height>>at);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,at,K,I,X,S.depth,0,ht,Y,null):e.texImage2D(j,at,K,I,X,0,ht,Y,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),lt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,j,bt.__webglTexture,0,Se(S)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,j,bt.__webglTexture,at),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Bi(A,S,B){if(r.bindRenderbuffer(r.RENDERBUFFER,A),S.depthBuffer){let et=S.depthTexture,j=et&&et.isDepthTexture?et.type:null,at=x(S.stencilBuffer,j),ht=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;lt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se(S),at,S.width,S.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,Se(S),at,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,at,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ht,r.RENDERBUFFER,A)}else{let et=S.textures;for(let j=0;j<et.length;j++){let at=et[j],ht=s.convert(at.format,at.colorSpace),Y=s.convert(at.type),K=b(at.internalFormat,ht,Y,at.normalized,at.colorSpace);lt(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se(S),K,S.width,S.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,Se(S),K,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,K,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Je(A,S,B){let et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(S.depthTexture);j.__renderTarget=S;let at=et?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||at.width!==S.width||at.height!==S.height)&&(at.width=S.width,at.height=S.height,S.depthTexture.needsUpdate=!0),et?vt(S.depthTexture,0):gt(S.depthTexture,0);let ht=j.__webglTexture,Y=Se(S),K=et?r.TEXTURE_CUBE_MAP_POSITIVE_X+B:r.TEXTURE_2D,ot=S.depthTexture.format===pn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===ln)lt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,K,ht,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,ot,K,ht,0);else if(S.depthTexture.format===pn)lt(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,K,ht,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,ot,K,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bi(A){let S=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=et}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)Je(S.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Je(S.__webglFramebuffer[0],A,0):Je(S.__webglFramebuffer,A,0);else if(B){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=r.createRenderbuffer(),Bi(S.__webglDepthbuffer[et],A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),Bi(S.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,at),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,at)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ci(A,S,B){let et=i.get(A);S!==void 0&&Me(et.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&bi(A)}function Pi(A){let S=A.texture,B=i.get(A),et=i.get(S);A.addEventListener("dispose",k),P(A);let j=A.textures,at=A.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=S.version,a.memory.textures++),at){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let K=0;K<S.mipmaps.length;K++)B.__webglFramebuffer[Y][K]=r.createFramebuffer()}else B.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)B.__webglFramebuffer[Y]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(ht)for(let Y=0,K=j.length;Y<K;Y++){let ot=i.get(j[Y]);ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let K=j[Y];B.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let ot=s.convert(K.format,K.colorSpace),bt=s.convert(K.type),I=b(K.internalFormat,ot,bt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),X=Se(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,X,I,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Bi(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(at){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),de(r.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Me(B.__webglFramebuffer[Y][K],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else Me(B.__webglFramebuffer[Y],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(S)?_(r.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let Y=0,K=j.length;Y<K;Y++){let ot=j[Y],bt=i.get(ot),I=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(I,bt.__webglTexture),de(I,ot),Me(B.__webglFramebuffer,A,ot,r.COLOR_ATTACHMENT0+Y,I,0),y(ot)&&_(I)}e.unbindTexture()}else{let Y=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Y,et.__webglTexture),de(Y,S),S.mipmaps.length>0)for(let K=0;K<S.mipmaps.length;K++)Me(B.__webglFramebuffer[K],A,S,r.COLOR_ATTACHMENT0,Y,K);else Me(B.__webglFramebuffer,A,S,r.COLOR_ATTACHMENT0,Y,0);y(S)?_(Y):S.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&bi(A)}function F(A){let S=A.textures;for(let B=0,et=S.length;B<et;B++){let j=S[B];if(y(j)&&j.mipmapsAutoUpdate===!0){let at=T(A),ht=i.get(j).__webglTexture;e.bindTexture(at,ht),_(at),e.unbindTexture()}}}let Ii=[];function be(A){if(A.samples>0){if(lt(A)===!1){let S=A.textures,B=A.width,et=A.height,j=r.COLOR_BUFFER_BIT,at=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=i.get(A),Y=S.length>1;if(Y)for(let ot=0;ot<S.length;ot++)e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ot=0;ot<S.length;ot++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let bt=i.get(S[ot]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,bt,0)}r.blitFramebuffer(0,0,B,et,0,0,B,et,j,r.NEAREST),l===!0&&(Ii.length=0,Ii.push(r.COLOR_ATTACHMENT0+ot),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ii.push(at),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ii))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let ot=0;ot<S.length;ot++){e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.RENDERBUFFER,ht.__webglColorRenderbuffer[ot]);let bt=i.get(S[ot]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ht.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.TEXTURE_2D,bt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Se(A){return Math.min(n.maxSamples,A.samples)}function lt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function He(A){let S=a.render.frame;c.get(A)!==S&&(c.set(A,S),A.update())}function Ot(A,S){let B=A.colorSpace,et=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==us&&B!==Ki&&(ie.getTransfer(B)===ue?(et!==Ie||j!==Ne)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",B)),S}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=jt,this.resetTextureUnits=Q,this.getTextureUnits=yt,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=St,this.setTexture3D=Nt,this.setTextureCube=vt,this.rebindTextures=Ci,this.setupRenderTarget=Pi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=bi,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=lt,this.dispose=W}function Xv(r,t){function e(i,n=Ki){let s,a=ie.getTransfer(n);if(i===Ne)return r.UNSIGNED_BYTE;if(i===_o)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Mo)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Jh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return r.BYTE;if(i===Kh)return r.SHORT;if(i===er)return r.UNSIGNED_SHORT;if(i===yo)return r.INT;if(i===yi)return r.UNSIGNED_INT;if(i===Ke)return r.FLOAT;if(i===mi)return r.HALF_FLOAT;if(i===jh)return r.ALPHA;if(i===Qh)return r.RGB;if(i===Ie)return r.RGBA;if(i===ln)return r.DEPTH_COMPONENT;if(i===pn)return r.DEPTH_STENCIL;if(i===ir)return r.RED;if(i===bo)return r.RED_INTEGER;if(i===mn)return r.RG;if(i===So)return r.RG_INTEGER;if(i===wo)return r.RGBA_INTEGER;if(i===qr||i===$r||i===Xr||i===Yr)if(a===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===qr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===qr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===To||i===Ao||i===Ro)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Eo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===To)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ro)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Co||i===Po||i===Io||i===Lo||i===No||i===Kr||i===Do)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Co||i===Po)return a===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Io)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lo)return s.COMPRESSED_R11_EAC;if(i===No)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Kr)return s.COMPRESSED_RG11_EAC;if(i===Do)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uo||i===Fo||i===ko||i===Oo||i===Bo||i===Ho||i===Go||i===zo||i===Vo||i===Wo||i===qo||i===$o||i===Xo||i===Yo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Uo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ko)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ho)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Go)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$o)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return a===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ko||i===Zo||i===Jo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ko)return a===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jo||i===Qo||i===Zr||i===tl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===jo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Wt({vertexShader:Yv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new It(new ms(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends hn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,f=null,v=typeof XRWebGLBinding<"u",m=new bc,g={},M=e.getContextAttributes(),y=null,_=null,T=[],b=[],x=new _t,E=null,P=null,R=new ai;R.viewport=new oe;let U=new ai;U.viewport=new oe;let k=[R,U],D=new vo,O=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=T[J];return gt===void 0&&(gt=new $s,T[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=T[J];return gt===void 0&&(gt=new $s,T[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=T[J];return gt===void 0&&(gt=new $s,T[J]=gt),gt.getHandSpace()};function Z(J){let gt=b.indexOf(J.inputSource);if(gt===-1)return;let St=T[gt];St!==void 0&&(St.update(J.inputSource,J.frame,h||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",tt);for(let J=0;J<T.length;J++){let gt=b[J];gt!==null&&(b[J]=null,T[J].disconnect(gt))}O=null,W=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(y),p=null,d=null,u=null,n=null,_=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",G),n.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Nt=null,vt=null;M.depth&&(vt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?pn:ln,Nt=M.stencil?xs:yi);let Vt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Vt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Te(d.textureWidth,d.textureHeight,{format:Ie,type:Ne,depthTexture:new Di(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Te(p.framebufferWidth,p.framebufferHeight,{format:Ie,type:Ne,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),jt.setContext(n),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(J){for(let gt=0;gt<J.removed.length;gt++){let St=J.removed[gt],Nt=b.indexOf(St);Nt>=0&&(b[Nt]=null,T[Nt].disconnect(St))}for(let gt=0;gt<J.added.length;gt++){let St=J.added[gt],Nt=b.indexOf(St);if(Nt===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=b.length){b.push(St),Nt=Vt;break}else if(b[Vt]===null){b[Vt]=St,Nt=Vt;break}if(Nt===-1)break}let vt=T[Nt];vt&&vt.connect(St)}}function $(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let gt=J.near,St=J.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),D.near=U.near=R.near=gt,D.far=U.far=R.far=St,(O!==D.near||W!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,W=D.far),D.layers.mask=J.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Nt=J.parent,vt=D.cameras;$(D,Nt);for(let Vt=0;Vt<vt.length;Vt++)$(vt[Vt],Nt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,D,Nt)};function Q(J,gt,St){St===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Vs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return g[J]};let yt=null;function Mt(J,gt){if(c=gt.getViewerPose(h||a),f=gt,c!==null){let St=c.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Nt=!1;St.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let kt=0;kt<St.length;kt++){let de=St[kt],_e=null;if(p!==null)_e=p.getViewport(de);else{let Ze=u.getViewSubImage(d,de);_e=Ze.viewport,kt===0&&(t.setRenderTargetTextures(_,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(_))}let te=k[kt];te===void 0&&(te=new ai,te.layers.enable(kt),te.viewport=new oe,k[kt]=te),te.matrix.fromArray(de.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(de.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(_e.x,_e.y,_e.width,_e.height),kt===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(te)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let kt=u.getDepthInformation(St[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,n.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<St.length;kt++){let de=St[kt].camera;if(de){let _e=g[de];_e||(_e=new Nr,g[de]=_e);let te=u.getCameraImage(de);_e.sourceTexture=te}}}}for(let St=0;St<T.length;St++){let Nt=b[St],vt=T[St];Nt!==null&&vt!==void 0&&vt.update(Nt,gt,h||a)}yt&&yt(J,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),f=null}let jt=new $d;jt.setAnimationLoop(Mt),this.setAnimationLoop=function(J){yt=J},this.dispose=function(){}}},Zv=new Xt,nf=new Gt;nf.set(-1,0,0,0,1,0,0,0,1);function Jv(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,hc(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,M,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),f(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,y):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),y=M.envMap,_=M.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function jv(r,t,e,i){let n={},s={};function a(M,y){let _=y.program;i.uniformBlockBinding(M,_,n[M.id])}function o(M,y){let _=n[M.id];_===void 0&&(f(M),_=l(M),n[M.id]=_,M.addEventListener("dispose",m));let T=y.program;i.updateUBOMapping(M,T);let b=t.render.frame;s[M.id]!==b&&(h(M),s[M.id]=b)}function l(M){let y=r.createBuffer(),_=M.__size,T=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,T),r.bindBuffer(r.UNIFORM_BUFFER,null),y}function h(M){let y=n[M.id],_=M.uniforms,T=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,x=_.length;b<x;b++){let E=_[b];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)c(E[P],b,P,T);else c(E,b,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function c(M,y,_,T){if(d(M,y,_,T)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let E=0;for(let P=0;P<x.length;P++){let R=x[P],U=v(R,!0);u(R,M.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,M.__data)}}function u(M,y,_){typeof M=="number"||typeof M=="boolean"?y[_]=M:M.isMatrix3?(y[_]=M.elements[0],y[_+1]=M.elements[1],y[_+2]=M.elements[2],y[_+3]=0,y[_+4]=M.elements[3],y[_+5]=M.elements[4],y[_+6]=M.elements[5],y[_+7]=0,y[_+8]=M.elements[6],y[_+9]=M.elements[7],y[_+10]=M.elements[8],y[_+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-_),_):M.toArray(y,_)}function d(M,y,_,T){let b=M.value,x=y+"_"+_;if(Array.isArray(b)){T[x]===void 0&&(T[x]=[]);let E=T[x],P=!1;for(let R=0;R<b.length;R++)p(b[R],E,R)===!0&&(P=!0);return P}return p(b,T,x)}function p(M,y,_){if(y[_]===void 0)return typeof M=="number"||typeof M=="boolean"?y[_]=M:ArrayBuffer.isView(M)?y[_]=M.slice():y[_]=M.clone(),!0;{let T=y[_];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return y[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function f(M){let y=M.uniforms,_=0,T=16;for(let x=0,E=y.length;x<E;x++){let P=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,U=P.length;R<U;R++){let k=P[R],D=Array.isArray(k.value)?k.value:[k.value],O=Array.isArray(y[x])||Array.isArray(k.value),W=_;for(let G=0,tt=D.length;G<tt;G++){let $=D[G],Q=v($,O),yt=_%T,Mt=yt%Q.boundary,jt=yt+Mt;_+=Mt,jt!==0&&T-jt<Q.storage&&(_+=T-jt),G===0&&(W=_),_+=Q.storage}let Z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Z((_-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let b=_%T;return b>0&&(_+=T-b),M.__size=_,M.__cache={},this}function v(M,y){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){let y=M.target;y.removeEventListener("dispose",m),r.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function g(){for(let M in n)r.deleteBuffer(n[M]);n={},s={}}return{bind:a,update:o,dispose:g}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function tx(){return gn===null&&(gn=new xi(Qv,16,16,mn,mi),gn.name="DFG_LUT",gn.minFilter=pe,gn.magFilter=pe,gn.wrapS=an,gn.wrapT=an,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var ol=class{constructor(t={}){let{canvas:e=vd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ne}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let v=p,m=new Set([wo,So,bo]),g=new Set([Ne,yi,er,xs,_o,Mo]),M=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,x=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,k=null,D=null,O=null,W=null;this._outputColorSpace=di;let Z=0,G=0,tt=null,$=-1,Q=null,yt=new oe,Mt=new oe,jt=null,J=new Ft(0),gt=0,St=e.width,Nt=e.height,vt=1,Vt=null,Fe=null,kt=new oe(0,0,St,Nt),de=new oe(0,0,St,Nt),_e=!1,te=new ps,Ze=new Za,Ce=!1,Ri=!1,Me=new Xt,Bi=new C,Je=new oe,bi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ci=!1;function Pi(){return tt===null?vt:1}let F=i;function Ii(w,N){return e.getContext(w,N)}let be,Se,lt,He,Ot,zt,A,S,B,et,j,at,ht,Y,K,ot,bt,I,X,it,st,dt,ft;try{let w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){let N="webgl2";if(F=Ii(N,w),F===null)throw Ii(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(w){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Dt("WebGLRenderer: "+w.message),w}function Bt(){be=new u1(F),be.init(),st=new Xv(F,be),Se=new t1(F,be,t,st),lt=new qv(F,be),Se.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),D=F.createFramebuffer(),O=F.createFramebuffer(),W=F.createFramebuffer(),He=new p1(F),Ot=new Iv,zt=new $v(F,be,lt,Ot,Se,st,He),A=new c1(R),S=new fm(F),dt=new jg(F,S),B=new d1(F,S,He,dt),et=new g1(F,B,S,dt,He),I=new m1(F,Se,zt),K=new e1(Ot),j=new Pv(R,A,be,Se,dt,K),at=new Jv(R,Ot),ht=new Nv,Y=new Bv(be),bt=new Jg(R,A,lt,et,f,l),ot=new Wv(R,et,Se),ft=new jv(F,He,Se,lt),X=new Qg(F,be,He),it=new f1(F,be,He),He.programs=j.programs,R.capabilities=Se,R.extensions=be,R.properties=Ot,R.renderLists=ht,R.shadowMap=ot,R.state=lt,R.info=He}v!==Ne&&(P=new x1(v,e.width,e.height,o,n,s));let nt=new Sc(R,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(w){w===void 0||w===vt||(vt=w,this.setSize(St,Nt,!1))},this.getSize=function(w){return w.set(St,Nt)},this.setSize=function(w,N,q=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}St=w,Nt=N,e.width=Math.floor(w*vt),e.height=Math.floor(N*vt),q===!0&&(e.style.width=w+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(St*vt,Nt*vt).floor()},this.setDrawingBufferSize=function(w,N,q){St=w,Nt=N,vt=q,e.width=Math.floor(w*q),e.height=Math.floor(N*q),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(v===Ne){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(yt)},this.getViewport=function(w){return w.copy(kt)},this.setViewport=function(w,N,q,H){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,N,q,H),lt.viewport(yt.copy(kt).multiplyScalar(Pi()).round())},this.getScissor=function(w){return w.copy(de)},this.setScissor=function(w,N,q,H){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,N,q,H),lt.scissor(Mt.copy(de).multiplyScalar(Pi()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(w){lt.setScissorTest(_e=w)},this.setOpaqueSort=function(w){Vt=w},this.setTransparentSort=function(w){Fe=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,q=!0){let H=0;if(w){let z=!1;if(tt!==null){let ct=tt.texture.format;z=m.has(ct)}if(z){let ct=tt.texture.type,wt=g.has(ct),ut=bt.getClearColor(),xt=bt.getClearAlpha(),Pt=ut.r,Ht=ut.g,ee=ut.b;wt?(M[0]=Pt,M[1]=Ht,M[2]=ee,M[3]=xt,F.clearBufferuiv(F.COLOR,0,M)):(y[0]=Pt,y[1]=Ht,y[2]=ee,y[3]=xt,F.clearBufferiv(F.COLOR,0,y))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),P!==null&&P.dispose(),bt.dispose(),ht.dispose(),Y.dispose(),zt.dispose(),Ot.dispose(),A.dispose(),et.dispose(),B.dispose(),dt.dispose(),ft.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",$c),nt.removeEventListener("sessionend",Xc),ns.stop()};function qt(w){w.preventDefault(),Tr("WebGLRenderer: Context Lost."),U=!0}function Rt(){Tr("WebGLRenderer: Context Restored."),U=!1;let w=He.autoReset,N=ot.enabled,q=ot.autoUpdate,H=ot.needsUpdate,z=ot.type;Bt(),He.autoReset=w,ot.enabled=N,ot.autoUpdate=q,ot.needsUpdate=H,ot.type=z}function pt(w){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){let N=w.target;N.removeEventListener("dispose",$t),ke(N)}function ke(w){Hi(w),Ot.remove(w)}function Hi(w){let N=Ot.get(w).programs;N!==void 0&&(N.forEach(function(q){j.releaseProgram(q)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,q,H,z,ct){N===null&&(N=bi);let wt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ut=tp(w,N,q,H,z);lt.setMaterial(H,wt);let xt=q.index,Pt=1;if(H.wireframe===!0){if(xt=B.getWireframeAttribute(q),xt===void 0)return;Pt=2}let Ht=q.drawRange,ee=q.attributes.position,At=Ht.start*Pt,Zt=(Ht.start+Ht.count)*Pt;ct!==null&&(At=Math.max(At,ct.start*Pt),Zt=Math.min(Zt,(ct.start+ct.count)*Pt)),xt!==null?(At=Math.max(At,0),Zt=Math.min(Zt,xt.count)):ee!=null&&(At=Math.max(At,0),Zt=Math.min(Zt,ee.count));let Pe=Zt-At;if(Pe<0||Pe===1/0)return;dt.setup(z,H,ut,q,xt);let me,fe=X;if(xt!==null&&(me=S.get(xt),fe=it,fe.setIndex(me)),z.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*Pi()),fe.setMode(F.LINES)):fe.setMode(F.TRIANGLES);else if(z.isLine){let ii=H.linewidth;ii===void 0&&(ii=1),lt.setLineWidth(ii*Pi()),z.isLineSegments?fe.setMode(F.LINES):z.isLineLoop?fe.setMode(F.LINE_LOOP):fe.setMode(F.LINE_STRIP)}else z.isPoints?fe.setMode(F.POINTS):z.isSprite&&fe.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(be.get("WEBGL_multi_draw"))fe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let ii=z._multiDrawStarts,Et=z._multiDrawCounts,ci=z._multiDrawCount,ce=xt?S.get(xt).bytesPerElement:1,ss=Ot.get(H).currentProgram.getUniforms();for(let ni=0;ni<ci;ni++)ss.setValue(F,"_gl_DrawID",ni),fe.render(ii[ni]/ce,Et[ni])}else if(z.isInstancedMesh)fe.renderInstances(At,Pe,z.count);else if(q.isInstancedBufferGeometry){let ii=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,ii);fe.renderInstances(At,Pe,Et)}else fe.render(At,Pe)};function qc(w,N,q,H){k!==null&&w.isNodeMaterial&&k.setObject(H,w),Ce===!0&&K.setState(w,q,!1),w.transparent===!0&&w.side===Re&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,ur(w,N,H),w.side=dn,w.needsUpdate=!0,ur(w,N,H),w.side=Re):ur(w,N,H)}this.compile=function(w,N,q=null){q===null&&(q=w),k!==null&&k.renderStart(w,N,q),b=Y.get(q),b.init(N),E.push(b),q.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),w!==q&&w.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Ri=this.localClippingEnabled,Ce=K.init(this.clippingPlanes,Ri),Ce===!0&&K.setGlobalState(this.clippingPlanes,N),k!==null&&ot.render(b.state.shadowsArray,q,N);let H=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ct=z.material;if(ct)if(Array.isArray(ct))for(let wt=0;wt<ct.length;wt++){let ut=ct[wt];qc(ut,q,N,z),H.add(ut)}else qc(ct,q,N,z),H.add(ct)}),b=E.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(w,N,q=null){let H=this.compile(w,N,q);return new Promise(z=>{function ct(){if(H.forEach(function(wt){let xt=Ot.get(wt).currentProgram;(xt===void 0||xt.isReady())&&H.delete(wt)}),H.size===0){z(w);return}setTimeout(ct,10)}be.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let eh=null;function jf(w){eh&&eh(w)}function $c(){ns.stop()}function Xc(){ns.start()}let ns=new $d;ns.setAnimationLoop(jf),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(w){eh=w,nt.setAnimationLoop(w),w===null?ns.stop():ns.start()},nt.addEventListener("sessionstart",$c),nt.addEventListener("sessionend",Xc),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(w,N);let q=nt.enabled===!0&&nt.isPresenting===!0,H=P!==null&&(tt===null||q)&&P.begin(R,tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,tt),b=Y.get(w,E.length),b.init(N),b.state.textureUnits=zt.getTextureUnits(),E.push(b),Me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ze.setFromArrayCamera(N):te.setFromProjectionMatrix(Me,Ni,N.reversedDepth),Ri=this.localClippingEnabled,Ce=K.init(this.clippingPlanes,Ri),T=ht.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&ih(wt,N,-1/0,R.sortObjects)}ih(w,N,0,R.sortObjects),T.finish(),k!==null&&k.updateLights(b.state.lightsArray),R.sortObjects===!0&&T.sort(Vt,Fe),Ci=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ci&&bt.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&K.beginShadows();let z=b.state.shadowsArray;if(ot.render(z,w,N),Ce===!0&&K.endShadows(),(H&&P.hasRenderPass())===!1){let wt=T.opaque,ut=T.transmissive;if(b.setupLights(),N.isArrayCamera){let xt=N.cameras;if(ut.length>0)for(let Pt=0,Ht=xt.length;Pt<Ht;Pt++){let ee=xt[Pt];Kc(wt,ut,w,ee)}Ci&&bt.render(w);for(let Pt=0,Ht=xt.length;Pt<Ht;Pt++){let ee=xt[Pt];Yc(T,w,ee,ee.viewport)}}else ut.length>0&&Kc(wt,ut,w,N),Ci&&bt.render(w),Yc(T,w,N)}tt!==null&&G===0&&(zt.updateMultisampleRenderTarget(tt),zt.updateRenderTargetMipmap(tt)),H&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),dt.resetDefaultState(),$=-1,Q=null,E.pop(),E.length>0?(b=E[E.length-1],zt.setTextureUnits(b.state.textureUnits),Ce===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,k!==null&&k.renderEnd()};function ih(w,N,q,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let wt=N.isArrayCamera?Ze:te;if(!w.frustumCulled||w.intersectsFrustum(wt)){H&&Je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Me);let ut=et.update(w),xt=w.material;xt.visible&&T.push(w,ut,xt,q,Je.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let wt=N.isArrayCamera?Ze:te;if(!w.frustumCulled||w.intersectsFrustum(wt)){let ut=et.update(w),xt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Je.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Je.copy(ut.boundingSphere.center)),Je.applyMatrix4(w.matrixWorld).applyMatrix4(Me)),Array.isArray(xt)){let Pt=ut.groups;for(let Ht=0,ee=Pt.length;Ht<ee;Ht++){let At=Pt[Ht],Zt=xt[At.materialIndex];Zt&&Zt.visible&&T.push(w,ut,Zt,q,Je.z,At,N)}}else xt.visible&&T.push(w,ut,xt,q,Je.z,null,N)}}}let ct=w.children;for(let wt=0,ut=ct.length;wt<ut;wt++)ih(ct[wt],N,q,H)}function Yc(w,N,q,H){let{opaque:z,transmissive:ct,transparent:wt}=w;b.setupLightsView(q),Ce===!0&&K.setGlobalState(R.clippingPlanes,q),H&&lt.viewport(yt.copy(H)),z.length>0&&sa(z,N,q),ct.length>0&&sa(ct,N,q),wt.length>0&&sa(wt,N,q),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Kc(w,N,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let At=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Te(1,1,{generateMipmaps:!0,type:At?mi:Ne,minFilter:Yi,samples:Math.max(4,Se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let ct=b.state.transmissionRenderTarget[H.id],wt=H.viewport||yt;ct.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),xt=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(J),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),Ci&&bt.render(q);let Ht=R.toneMapping;R.toneMapping=Fi;let ee=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),Ce===!0&&K.setGlobalState(R.clippingPlanes,H),sa(w,q,H),zt.updateMultisampleRenderTarget(ct),zt.updateRenderTargetMipmap(ct),be.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Zt=0,Pe=N.length;Zt<Pe;Zt++){let me=N[Zt],{object:fe,geometry:ii,material:Et,group:ci}=me;if(Et.side===Re&&fe.layers.test(H.layers)){let ce=Et.side;Et.side=je,Et.needsUpdate=!0,Zc(fe,q,H,ii,Et,ci),Et.side=ce,Et.needsUpdate=!0,At=!0}}At===!0&&(zt.updateMultisampleRenderTarget(ct),zt.updateRenderTargetMipmap(ct))}R.setRenderTarget(ut,xt,Pt),R.setClearColor(J,gt),ee!==void 0&&(H.viewport=ee),R.toneMapping=Ht}function sa(w,N,q){let H=N.isScene===!0?N.overrideMaterial:null;for(let z=0,ct=w.length;z<ct;z++){let wt=w[z],{object:ut,geometry:xt,group:Pt}=wt,Ht=wt.material;Ht.allowOverride===!0&&H!==null&&(Ht=H),ut.layers.test(q.layers)&&Zc(ut,N,q,xt,Ht,Pt)}}function Zc(w,N,q,H,z,ct){k!==null&&z.isNodeMaterial&&k.setObject(w,z),w.onBeforeRender(R,N,q,H,z,ct),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(R,N,q,H,w,ct),z.transparent===!0&&z.side===Re&&z.forceSinglePass===!1?(z.side=je,z.needsUpdate=!0,R.renderBufferDirect(q,N,H,z,w,ct),z.side=dn,z.needsUpdate=!0,R.renderBufferDirect(q,N,H,z,w,ct),z.side=Re):R.renderBufferDirect(q,N,H,z,w,ct),w.onAfterRender(R,N,q,H,z,ct)}function Jc(w){let N=0;for(let q of w)q.texture!==null&&N++;return N}function ur(w,N,q){N.isScene!==!0&&(N=bi);let H=Ot.get(w),z=b.state.lights,ct=b.state.shadowsArray,wt=z.state.version,ut=j.getParameters(w,z.state,ct,N,q,b.state.lightProbeGridArray),xt=j.getProgramCacheKey(ut),Pt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=A.get(w.envMap||H.environment,Ht),H.envMapRotation=H.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",$t),Pt=new Map,H.programs=Pt,H.programVariants=new Map);let ee=Pt.get(xt);if(ee!==void 0){if(H.currentProgram===ee&&H.lightsStateVersion===wt)return Qc(w,ut),ee}else ut.uniforms=j.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,q,ut),w.onBeforeCompile(ut,R),ee=j.acquireProgram(ut,xt),Pt.set(xt,ee),H.uniforms=ut.uniforms;let At=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=K.uniform),Qc(w,ut),H.needsLights=ip(w),H.lightsStateVersion=wt,H.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.sunLights.value=z.state.sun,At.sunLightShadows.value=z.state.sunShadow,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.sunShadowMatrix.value=z.state.sunShadowMatrix,At.sunShadowCascade.value=z.state.sunShadowCascade,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),H.numLightProbeGrids=Jc(b.state.lightProbeGridArray),H.currentProgram=ee,H.uniformsList=null,ee}function Qf(w,N,q,H,z){let ct=Ot.get(w),wt=ct.currentProgram.id+","+H+","+z,ut=ct.programVariants.get(wt);return ut===void 0?(ut=ur(w,N,q),ct.programVariants.set(wt,ut)):(ct.currentProgram=ut,ct.uniformsList=null,ct.outputColorSpace=H,ct.toneMapping=z),ut}function jc(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=nr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Qc(w,N){let q=Ot.get(w);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function tp(w,N,q,H,z){N.isScene!==!0&&(N=bi),zt.resetTextureUnits();let ct=N.fog,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,ut=tt===null?R.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ie.workingColorSpace,xt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Pt=A.get(H.envMap||wt,xt),Ht=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ee=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!q.morphAttributes.position,Zt=!!q.morphAttributes.normal,Pe=!!q.morphAttributes.color,me=Fi;H.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(me=R.toneMapping);let fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ii=fe!==void 0?fe.length:0,Et=Ot.get(H),ci=b.state.lights;if(Ce===!0&&(Ri===!0||w!==Q)){let ve=w===Q&&H.id===$;K.setState(H,w,ve)}let ce=!1,ss=!1;H.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==ci.state.version||z.isBatchedMesh&&Et.batching===!1||!z.isBatchedMesh&&Et.batching===!0||z.isBatchedMesh&&Et.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Et.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Et.instancing===!1||!z.isInstancedMesh&&Et.instancing===!0||z.isSkinnedMesh&&Et.skinning===!1||!z.isSkinnedMesh&&Et.skinning===!0||z.isInstancedMesh&&Et.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Et.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Et.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Et.instancingMorph===!1&&z.morphTexture!==null||Et.envMap!==Pt||H.fog===!0&&Et.fog!==ct||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==Ht||Et.vertexTangents!==ee||Et.morphTargets!==At||Et.morphNormals!==Zt||Et.morphColors!==Pe||Et.morphTargetsCount!==ii||Et.numLightProbeGrids!==Jc(b.state.lightProbeGridArray)?ce=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==me)&&(ss=!0):(ce=!0,Et.__version=H.version);let ni=Et.currentProgram;(ce===!0||ss===!0)&&(ni=ss===!0?Qf(H,N,z,ut,me):ur(H,N,z),k&&H.isNodeMaterial&&k.onUpdateProgram(H,ni,Et));let ra=!1,Un=!1,rs=!1,le=ni.getUniforms(),Xe=Et.uniforms;if(lt.useProgram(ni.program)&&(ra=!0,Un=!0,rs=!0),H.id!==$&&($=H.id,Un=!0),ra||Q!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),le.setValue(F,"projectionMatrix",w.projectionMatrix),le.setValue(F,"viewMatrix",w.matrixWorldInverse);let Ge=le.map.cameraPosition;Ge!==void 0&&Ge.setValue(F,Bi.setFromMatrixPosition(w.matrixWorld)),Se.logarithmicDepthBuffer&&le.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&le.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,Un=!0,rs=!0)}if(Et.needsLights&&(ci.state.sunShadowMap.length>0&&le.setValue(F,"sunShadowMap",ci.state.sunShadowMap,zt),ci.state.directionalShadowMap.length>0&&le.setValue(F,"directionalShadowMap",ci.state.directionalShadowMap,zt),ci.state.spotShadowMap.length>0&&le.setValue(F,"spotShadowMap",ci.state.spotShadowMap,zt),ci.state.pointShadowMap.length>0&&le.setValue(F,"pointShadowMap",ci.state.pointShadowMap,zt)),z.isSkinnedMesh){le.setOptional(F,z,"bindMatrix"),le.setOptional(F,z,"bindMatrixInverse");let ve=z.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),le.setValue(F,"boneTexture",ve.boneTexture,zt))}z.isBatchedMesh&&(le.setOptional(F,z,"batchingTexture"),le.setValue(F,"batchingTexture",z._matricesTexture,zt),le.setOptional(F,z,"batchingIdTexture"),le.setValue(F,"batchingIdTexture",z._indirectTexture,zt),le.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&le.setValue(F,"batchingColorTexture",z._colorsTexture,zt));let Gi=q.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&I.update(z,q,ni),(Un||Et.receiveShadow!==z.receiveShadow)&&(Et.receiveShadow=z.receiveShadow,le.setValue(F,"receiveShadow",z.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Xe.envMapIntensity.value=N.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=tx()),Un){if(le.setValue(F,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&ep(Xe,rs),ct&&H.fog===!0&&at.refreshFogUniforms(Xe,ct),at.refreshMaterialUniforms(Xe,H,vt,Nt,b.state.transmissionRenderTarget[w.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ve=_,Ge=0;for(let nn of b.state.lightProbeGridArray)nn.texture!==null&&(ve.textures[Ge]=nn.texture,ve.min[Ge]=nn.boundingBox.min,ve.max[Ge]=nn.boundingBox.max,ve.resolution[Ge]=nn.resolution,ve.intensity[Ge]=nn.intensity,Ge++);for(let nn in ve)ve[nn].length=Ge;Xe.probesSH.value=ve.textures,Xe.probesMin.value=ve.min,Xe.probesMax.value=ve.max,Xe.probesResolution.value=ve.resolution,Xe.probesIntensity.value=ve.intensity}nr.upload(F,jc(Et),Xe,zt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(nr.upload(F,jc(Et),Xe,zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&le.setValue(F,"center",z.center),le.setValue(F,"modelViewMatrix",z.modelViewMatrix),le.setValue(F,"normalMatrix",z.normalMatrix),le.setValue(F,"modelMatrix",z.matrixWorld),H.uniformsGroups!==void 0){let ve=H.uniformsGroups;for(let Ge=0,nn=ve.length;Ge<nn;Ge++){let eu=ve[Ge];ft.update(eu,ni),ft.bind(eu,ni)}}return ni}function ep(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function ip(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(w,N,q){let H=Ot.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ot.get(w.texture).__webglTexture=N,Ot.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let q=Ot.get(w);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,q=0){tt=w,Z=N,G=q;let H=null,z=!1,ct=!1;if(w){let ut=Ot.get(w);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,ut.__webglFramebuffer),yt.copy(w.viewport),Mt.copy(w.scissor),jt=w.scissorTest,lt.viewport(yt),lt.scissor(Mt),lt.setScissorTest(jt),$=-1;return}else if(ut.__webglFramebuffer===void 0)zt.setupRenderTarget(w);else if(ut.__hasExternalTextures)zt.rebindTextures(w,Ot.get(w.texture).__webglTexture,Ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ht=w.depthTexture;if(ut.__boundDepthTexture!==Ht){if(Ht!==null&&Ot.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(w)}}let xt=w.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ct=!0);let Pt=Ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pt[N])?H=Pt[N][q]:H=Pt[N],z=!0):w.samples>0&&zt.useMultisampledRTT(w)===!1?H=Ot.get(w).__webglMultisampledFramebuffer:Array.isArray(Pt)?H=Pt[q]:H=Pt,yt.copy(w.viewport),Mt.copy(w.scissor),jt=w.scissorTest}else yt.copy(kt).multiplyScalar(vt).round(),Mt.copy(de).multiplyScalar(vt).round(),jt=_e;if(q!==0&&(H=D),lt.bindFramebuffer(F.FRAMEBUFFER,H)&&lt.drawBuffers(w,H),lt.viewport(yt),lt.scissor(Mt),lt.setScissorTest(jt),z){let ut=Ot.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,q)}else if(ct){let ut=N;for(let xt=0;xt<w.textures.length;xt++){let Pt=Ot.get(w.textures[xt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+xt,Pt.__webglTexture,q,ut)}}else if(w!==null&&q!==0){let ut=Ot.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,q)}$=-1};function tu(w){let N=Ot.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Se.textureFormatReadable(w.format),N.__typeReadable=Se.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,q,H,z,ct,wt,ut=0){if(!(w&&w.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(xt=xt[wt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Pt=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,xt);try{let Ht=w.textures[ut],ee=Ht.format,At=Ht.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Zt=tu(Ht);if(Zt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&q>=0&&q<=w.height-z&&F.readPixels(N,q,H,z,st.convert(ee),st.convert(At),ct)}finally{lt.bindFramebuffer(F.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,N,q,H,z,ct,wt,ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(xt=xt[wt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(N>=0&&N<=w.width-H&&q>=0&&q<=w.height-z){let Pt=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,xt);let Ht=w.textures[ut],ee=Ht.format,At=Ht.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Zt=tu(Ht);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Pe),F.bufferData(F.PIXEL_PACK_BUFFER,ct.byteLength,F.STREAM_READ),F.readPixels(N,q,H,z,st.convert(ee),st.convert(At),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(F.READ_FRAMEBUFFER,Pt);let me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yd(F,me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Pe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ct),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Pe),F.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,q=0){let H=Math.pow(2,-q),z=Math.floor(w.image.width*H),ct=Math.floor(w.image.height*H),wt=N!==null?N.x:0,ut=N!==null?N.y:0;zt.setTexture2D(w,0),lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,wt,ut,z,ct),lt.unbindTexture()},this.copyTextureToTexture=function(w,N,q=null,H=null,z=0,ct=0){let wt,ut,xt,Pt,Ht,ee,At,Zt,Pe,me=w.isCompressedTexture?w.mipmaps[ct]:w.image;if(q!==null)wt=q.max.x-q.min.x,ut=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,Ht=q.min.y,ee=q.isBox3?q.min.z:0;else{let le=Math.pow(2,-z);wt=Math.floor(w.width*le),ut=Math.floor(w.height*le),w.isDataArrayTexture?xt=me.depth:w.isData3DTexture?xt=Math.floor(me.depth*le):xt=1,Pt=0,Ht=0,ee=0}H!==null?(At=H.x,Zt=H.y,Pe=H.z):(At=0,Zt=0,Pe=0);let fe=st.convert(N.format),ii=st.convert(N.type),Et;N.isData3DTexture?(zt.setTexture3D(N,0),Et=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(zt.setTexture2DArray(N,0),Et=F.TEXTURE_2D_ARRAY):(zt.setTexture2D(N,0),Et=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let ci=lt.getParameter(F.UNPACK_ROW_LENGTH),ce=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),ss=lt.getParameter(F.UNPACK_SKIP_PIXELS),ni=lt.getParameter(F.UNPACK_SKIP_ROWS),ra=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Pt),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,ee);let Un=w.isDataArrayTexture||w.isData3DTexture,rs=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let le=Ot.get(w),Xe=Ot.get(N),Gi=Ot.get(le.__renderTarget),ve=Ot.get(Xe.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,Gi.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ge=0;Ge<xt;Ge++)Un&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(w).__webglTexture,z,ee+Ge),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(N).__webglTexture,ct,Pe+Ge)),F.blitFramebuffer(Pt,Ht,Pt+wt,Ht+ut,At,Zt,At+wt,Zt+ut,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||Ot.has(w)){let le=Ot.get(w),Xe=Ot.get(N);lt.bindFramebuffer(F.READ_FRAMEBUFFER,O),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Gi=0;Gi<xt;Gi++)Un?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,le.__webglTexture,z,ee+Gi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,le.__webglTexture,z),rs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.__webglTexture,ct,Pe+Gi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Xe.__webglTexture,ct),z!==0?F.blitFramebuffer(Pt,Ht,Pt+wt,Ht+ut,At,Zt,At+wt,Zt+ut,F.COLOR_BUFFER_BIT,F.NEAREST):rs?F.copyTexSubImage3D(Et,ct,At,Zt,Pe+Gi,Pt,Ht,wt,ut):F.copyTexSubImage2D(Et,ct,At,Zt,Pt,Ht,wt,ut);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else rs?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Et,ct,At,Zt,Pe,wt,ut,xt,fe,ii,me.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Et,ct,At,Zt,Pe,me.width,me.height,xt,fe,me.data):F.texSubImage3D(Et,ct,At,Zt,Pe,wt,ut,xt,fe,ii,me):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ct,At,Zt,wt,ut,fe,ii,me.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ct,At,Zt,me.width,me.height,fe,me.data):F.texSubImage2D(F.TEXTURE_2D,ct,At,Zt,wt,ut,fe,ii,me);lt.pixelStorei(F.UNPACK_ROW_LENGTH,ci),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,ss),lt.pixelStorei(F.UNPACK_SKIP_ROWS,ni),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,ra),ct===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Et),lt.unbindTexture()},this.initRenderTarget=function(w){Ot.get(w).__webglFramebuffer===void 0&&zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?zt.setTextureCube(w,0):w.isData3DTexture?zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?zt.setTexture2DArray(w,0):zt.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){Z=0,G=0,tt=null,lt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ct=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DArray; precision highp sampler2DShadow;
float raise(float x, float e) { return pow(max(x, 0.), e); }
vec3 raise(vec3 x, vec3 e) { return pow(max(x, vec3(0.)), e); }
float root(float x) { return sqrt(max(x, 0.)); }
float wide(float d) { return abs(d) < 1e-6 ? 1e-6 : d; }
float ramp(float a, float b, float x) { float t = clamp((x - a) / wide(b - a), 0., 1.); return t * t * (3. - 2. * t); }
vec2 ramp(float a, float b, vec2 x) { return vec2(ramp(a, b, x.x), ramp(a, b, x.y)); }
vec2 ramp(vec2 a, vec2 b, vec2 x) { return vec2(ramp(a.x, b.x, x.x), ramp(a.y, b.y, x.y)); }
vec3 ramp(float a, float b, vec3 x) { return vec3(ramp(a, b, x.x), ramp(a, b, x.y), ramp(a, b, x.z)); }
vec2 unit(vec2 v) { return v * inversesqrt(max(dot(v, v), 1e-20)); }
vec3 unit(vec3 v) { return v * inversesqrt(max(dot(v, v), 1e-20)); }
float angle(float y, float x) { return abs(x) + abs(y) < 1e-9 ? 0. : atan(y, x); }
`,De=`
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
`,we=`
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
`,ti=`
uniform vec3 uSunDir, uSunColor, uSkyUp, uSkyDown, uFogColor, uSunHaze;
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
    vec2 o = r * vec2(cos(b), sin(b)) * root(t) * 2.6 * px;
    sum += step(q.z - .0016, texture(uShadow, q.xy + o).r);
  }
  return sum / 8.;
}
vec3 fogged(vec3 c, vec3 p) {
  float d = distance(p, cameraPosition);
  float h = exp(-max(p.y, 0.) / uFogTop);
  float f = 1. - exp(-d * uFogDensity * (.35 + .65 * h));
  // Towards a low sun the air itself lights up.
  vec3 air = uFogColor + uSunHaze * raise(max(dot(p - cameraPosition, uSunDir) / max(d, 1e-3), 0.), 5.);
  return mix(c, air, f);
}
`,Zn=`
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
  vec3 h = unit(l + v);
  float a = max(rough * rough, .02);
  float nh = max(dot(n, h), 0.), vh = max(dot(v, h), 0.), nv = max(dot(n, v), 1e-3);
  vec3 fr = f0 + (1. - f0) * raise(1. - vh, 5.);
  vec3 spec = fr * ggx(nh, a) * (.25 / mix(1., max(nl * nv, .1), .5)) * nl;
  vec3 dif = albedo * (1. - metal);
  vec3 c = rgb * (dif * mix(.42, nl * 1.25 + .08, focus) + min(spec, vec3(6.)) * focus) * ao;
  float s = max(dot(n, uSunDir), 0.);
  if (s > 0.) {
    s *= sunlight(p, ng);
    vec3 hs = unit(uSunDir + v);
    c += uSunColor * s * (dif + (f0 + (1. - f0) * raise(1. - max(dot(v, hs), 0.), 5.)) * min(ggx(max(dot(n, hs), 0.), a) * .25, 4.));
  }
  vec3 amb = mix(uSkyDown, uSkyUp, n.y * .5 + .5);
  c += amb * ao * (dif + f0 * (1. - rough) * 2. + raise(1. - nv, 4.) * .12 * (1. - rough));
  return c;
}
`,ea=`
uniform sampler2DArray uAlbedo, uNormal;
`;var sf=160,ex=`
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
}`,ix=`
precision highp float;
in vec3 vWorld; flat in vec4 vPos; flat in vec4 vColor;
uniform sampler2D uHeights; uniform vec4 uHeightMap; uniform int uSteps;
layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB;
void main() {
  vec3 l = vPos.xyz - vWorld;
  float d2 = dot(l, l), r = vPos.w;
  float edge = clamp(1. - d2 / max(r * r, 1e-4), 0., 1.);
  if (edge <= 0.) discard;
  float seen = 1.;
  for (int i = 1; i <= uSteps; i++) {
    float t = (float(i) - .5) / float(uSteps);
    vec3 p = vWorld + l * t;
    float top = texture(uHeights, (p.xz - uHeightMap.xy) * uHeightMap.zw).r * 20.;
    seen *= 1. - ramp(-.4, .5, top - p.y) * .8;
  }
  float fall = edge * edge / max(vColor.w + d2, 1e-3);
  vec3 c = vColor.rgb * fall * seen * 1.9;
  oA = vec4(c, 1.);
  oB = vec4(l / root(d2 + .01) * dot(c, vec3(.35, .5, .15)), 1.);
}`,cl=class{constructor(t,e,i){this.renderer=t,this.tile=e,this.uniforms={uFieldA:{value:null},uFieldB:{value:null},uField:{value:new oe},uSlices:{value:new C(.9,4.2,9)}},this.data=new Float32Array(sf*3*8);let n=new pi;n.setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.buffer=new Br(this.data,8),this.buffer.setUsage(Zi),n.setAttribute("aPos",new Xs(this.buffer,4,0)),n.setAttribute("aColor",new Xs(this.buffer,4,4)),this.material=new Vn({glslVersion:Jt,vertexShader:Ct+"precision highp float;"+ex,fragmentShader:Ct+ix,uniforms:{uField:this.uniforms.uField,uSlices:this.uniforms.uSlices,uHeights:{value:null},uHeightMap:{value:new oe},uSteps:{value:i.fieldSteps}},blending:tr,blendSrc:Xn,blendDst:Xn,blendEquation:Pn,depthTest:!1,depthWrite:!1,side:Re,transparent:!0}),this.mesh=new It(n,this.material),this.mesh.frustumCulled=!1,this.scene=new Gn,this.scene.add(this.mesh),this.camera=new Cn,this.count=0,this.texels=i.fieldTexels}fit({texture:t,x:e,z:i,wide:n,tall:s}){let a=this.tile;this.uniforms.uField.value.set(e,i,1/n,1/s),this.material.uniforms.uHeights.value=t,this.material.uniforms.uHeightMap.value.set(e,i,1/n,1/s),this.target?.dispose(),this.target=new Te(Math.round(n/a*this.texels),Math.round(s/a*this.texels)*3,{count:2,type:mi,format:Ie,minFilter:pe,magFilter:pe,depthBuffer:!1}),this.uniforms.uFieldA.value=this.target.textures[0],this.uniforms.uFieldB.value=this.target.textures[1]}begin(){this.count=0,this.dim??=1}add(t,e,i,n,s,a,o,l=3){if(!(this.count>=sf||s+a+o<.004)){for(let h=0;h<3;h++){let c=(this.count*3+h)*8,u=this.data;u[c]=t,u[c+1]=e,u[c+2]=i,u[c+3]=n,u[c+4]=s*this.dim,u[c+5]=a*this.dim,u[c+6]=o*this.dim,u[c+7]=l}this.count++}}render(){let t=this.renderer,e=t.getRenderTarget(),i=t.autoClear;this.mesh.geometry.instanceCount=this.count*3,this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*24),this.buffer.needsUpdate=!0,t.setRenderTarget(this.target),t.setClearColor(0,0),t.autoClear=!0,t.render(this.scene,this.camera),t.autoClear=i,t.setRenderTarget(e)}};var Ee=6,af={low:{name:"low",scale:.8,maxPixels:1e6,msaa:0,mirror:.34,fieldTexels:3,fieldSteps:6,fogSteps:0,bloom:4,rain:500,shadow:1024,ao:!1,folkDetail:0},medium:{name:"medium",scale:1,maxPixels:21e5,msaa:2,mirror:.5,fieldTexels:4,fieldSteps:9,fogSteps:10,bloom:5,rain:1400,shadow:2048,ao:!1,folkDetail:1},high:{name:"high",scale:1.5,maxPixels:46e5,msaa:4,mirror:.6,fieldTexels:5,fieldSteps:12,fogSteps:18,bloom:6,rain:2600,shadow:4096,ao:!0,folkDetail:1}},nx="in vec3 position; out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",ar={type:mi,format:Ie,minFilter:pe,magFilter:pe,depthBuffer:!1},rf="vec2 texel(sampler2D t, vec2 u) { vec2 s = vec2(textureSize(t, 0)); return (floor(u * s + .25) + .5) / s; }",ul=class{constructor(t,e){let i=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!1});if(!i)throw new Error("webgl2");this.renderer=new ol({canvas:t,context:i,antialias:!1}),this.renderer.outputColorSpace=us,this.renderer.toneMapping=Fi,this.renderer.autoClear=!0,this.renderer.info.autoReset=!1,this.floatTargets=!!i.getExtension("EXT_color_buffer_float")||!!i.getExtension("EXT_color_buffer_half_float"),this.canvas=t,this.scene=new Gn,this.scene.matrixWorldAutoUpdate=!0,this.camera=new ai(34,1,.3,420),this.mirrorCamera=new ai,this.shadowCamera=new Zs(-60,60,60,-60,1,260),this.tier=e,this.field=new cl(this.renderer,Ee,e),this.shared={...this.field.uniforms,uTime:{value:0},uRain:{value:.25},uWet:{value:1},uSunDir:{value:new C(-.4,.8,.3).normalize()},uSunColor:{value:new Ft(.2,.19,.36)},uAwake:{value:0},uSkyUp:{value:new Ft(.13,.095,.22)},uSkyDown:{value:new Ft(.055,.034,.085)},uFogColor:{value:new Ft(.06,.03,.092)},uFogDensity:{value:.0055},uSunHaze:{value:new Ft(0,0,0)},uFogTop:{value:13},uShadow:{value:null},uShadowMatrix:{value:new Xt},uShadowOn:{value:0},uMirror:{value:null},uMirrorMatrix:{value:new Xt},uScreen:{value:new _t(1,1)},uAlbedo:{value:null},uNormal:{value:null},uClip:{value:0}},this.mirrorHidden=[],this.shadowDirty=!0,this.exposure=1.5,this.flash=0,this.passScene=new Gn,this.passCamera=new Cn;let n=new Ae;n.setAttribute("position",new Lt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.passMesh=new It(n),this.passMesh.frustumCulled=!1,this.passScene.add(this.passMesh),this.build()}pass(t,e,i={}){return new Vn({glslVersion:Jt,vertexShader:Ct+"precision highp float;"+nx,fragmentShader:Ct+"precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 o;"+t,uniforms:e,depthTest:!1,depthWrite:!1,...i})}run(t,e){this.passMesh.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.passScene,this.passCamera)}build(){this.down=this.pass(`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      vec3 get(vec2 u) { vec3 c = min(texture(uTex, u).rgb, vec3(24.)); if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= ramp(.55, 1.7, l); } return c; }
      void main() {
        vec3 c = get(vUv) * 4.;
        c += get(vUv + uPx * vec2(-1, -1)) + get(vUv + uPx * vec2(1, -1)) + get(vUv + uPx * vec2(-1, 1)) + get(vUv + uPx);
        c += (get(vUv + uPx * vec2(-2, 0)) + get(vUv + uPx * vec2(2, 0)) + get(vUv + uPx * vec2(0, 2)) + get(vUv + uPx * vec2(0, -2))) * .5;
        o = vec4(c / 10., 1.);
      }`,{uTex:{value:null},uPx:{value:new _t},uFirst:{value:0}}),this.up=this.pass(`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uGain;
      void main() {
        vec3 c = texture(uTex, vUv).rgb * 4.;
        c += (texture(uTex, vUv + uPx * vec2(1, 0)).rgb + texture(uTex, vUv - uPx * vec2(1, 0)).rgb + texture(uTex, vUv + uPx * vec2(0, 1)).rgb + texture(uTex, vUv - uPx * vec2(0, 1)).rgb) * 2.;
        c += texture(uTex, vUv + uPx).rgb + texture(uTex, vUv - uPx).rgb + texture(uTex, vUv + uPx * vec2(1, -1)).rgb + texture(uTex, vUv + uPx * vec2(-1, 1)).rgb;
        o = vec4(c / 16. * uGain, 1.);
      }`,{uTex:{value:null},uPx:{value:new _t},uGain:{value:1}},{blending:tr,blendSrc:Xn,blendDst:Xn,transparent:!0}),this.fog=this.pass(we+De+rf+`
      uniform sampler2D uDepth; uniform mat4 uUnproject; uniform vec3 uEye; uniform float uTime, uThick; uniform int uSteps; uniform vec3 uSkyUp;
      void main() {
        vec2 at = texel(uDepth, vUv); float d = textureLod(uDepth, at, 0.).r;
        vec4 w = uUnproject * vec4(at * 2. - 1., d * 2. - 1., 1.); w /= w.w;
        vec3 ray = w.xyz - uEye; float len = length(ray); ray /= max(len, 1e-3);
        // Start where the ray dips below the top of the fog.
        float top = 11., a = 0., b = len;
        if (uEye.y > top) { if (ray.y > -.01) { o = vec4(0, 0, 0, 1); return; } a = (top - uEye.y) / ray.y; }
        b = min(b, a + 90.); if (a >= b) { o = vec4(0, 0, 0, 1); return; }
        float dt = (b - a) / float(uSteps), t = a + dt * fract(hash21(gl_FragCoord.xy) + uTime * .618);
        vec3 sum = vec3(0.); float pass = 1.;
        for (int i = 0; i < uSteps; i++) {
          vec3 p = uEye + ray * t; vec3 rgb, dir; readField(p, rgb, dir);
          float n = vnoise3(p * .16 + vec3(uTime * .12, -uTime * .03, uTime * .05)) * .7 + vnoise3(p * .5 - uTime * .08) * .3;
          float dens = uThick * ramp(top, 1., p.y) * (.25 + 1.5 * n * n);
          sum += pass * (rgb * .30 + uSkyUp * .4) * dens * dt; pass *= exp(-dens * dt * .55); t += dt;
        }
        o = vec4(sum, pass);
      }`,{...sx(this.shared,"uFieldA","uFieldB","uField","uSlices","uTime","uSkyUp"),uDepth:{value:null},uUnproject:{value:new Xt},uEye:{value:new C},uThick:{value:.026},uSteps:{value:this.tier.fogSteps}}),this.blurFog=this.pass(`uniform sampler2D uTex; uniform vec2 uPx;
      void main() { vec4 c = vec4(0.); float n = 0.; for (int x = -1; x <= 2; x++) for (int y = -1; y <= 2; y++) { c += texture(uTex, vUv + (vec2(x, y) - .5) * uPx); n++; } o = c / n; }`,{uTex:{value:null},uPx:{value:new _t}}),this.aoPass=this.pass(we+rf+`
      uniform sampler2D uDepth; uniform vec2 uPx; uniform vec2 uClipRange; uniform float uSpread;
      float lin(vec2 u) { float z = textureLod(uDepth, u, 0.).r * 2. - 1.; return 2. * uClipRange.x * uClipRange.y / (uClipRange.y + uClipRange.x - z * (uClipRange.y - uClipRange.x)); }
      void main() {
        vec2 at = texel(uDepth, vUv), size = vec2(textureSize(uDepth, 0)); float z = lin(at), occ = 0.; float a = hash21(gl_FragCoord.xy) * 6.283;
        for (int i = 0; i < 10; i++) {
          float r = (float(i) + .6) / 10.; float t = a + float(i) * 2.4;
          vec2 off = vec2(cos(t), sin(t)) * r * uSpread / max(z, 1e-3); off.x *= uPx.x / uPx.y;
          // Whole texels, so the two are exactly opposite. Past the edge of the picture there is nothing to read.
          off = floor(off * size + .5) / size; vec2 far = abs(at - .5) + abs(off); if (max(far.x, far.y) > .5) continue;
          float zz = lin(at + off), z2 = lin(at - off);
          // Compare against the plane through opposite samples, so flat ground stays clean.
          float dz = z - min(zz, z2), lean = z - (zz + z2) * .5;
          occ += ramp(.06, .5, lean) * ramp(3., .6, dz);
        }
        o = vec4(vec3(1. - occ / 10. * 1.5), 1.);
      }`,{uDepth:{value:null},uPx:{value:new _t},uClipRange:{value:new _t},uSpread:{value:1.6}}),this.final=this.pass(we+`
      uniform sampler2D uTex, uBloom, uFog, uAo; uniform vec2 uPx; uniform float uExposure, uBloomGain, uTime, uHasFog, uHasAo, uGrain, uVignette, uFade, uWarm; uniform vec3 uLean;
      vec3 aces(vec3 x) {
        x = mat3(.59719, .076, .0284, .35458, .90834, .13383, .04823, .01566, .83777) * x;
        x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081);
        return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * x, 0., 1.);
      }
      void main() {
        vec2 c = vUv - .5;
        vec3 col = texture(uTex, vUv).rgb;
        if (uHasAo > .5) { float l = max(col.r, max(col.g, col.b)); float ao = (texture(uAo, vUv + uPx).r + texture(uAo, vUv - uPx).r + texture(uAo, vUv + uPx * vec2(1, -1)).r + texture(uAo, vUv - uPx * vec2(1, -1)).r) * .25; col *= mix(ao, 1., ramp(.25, 1.2, l)); }
        if (uHasFog > .5) { vec4 f = texture(uFog, vUv); col = col * f.a + f.rgb; }
        col += texture(uBloom, vUv).rgb * uBloomGain;
        col *= uExposure * (1. - uVignette * ramp(.25, .95, length(c * vec2(1.05, 1.15))));
        col = max(mix(vec3(dot(col, vec3(.3, .5, .2))), col, 1.28), 0.);
        col = aces(col);
        col = raise(col, vec3(1. / 2.2));
        // Shadows lean the way the district's air does; highlights stay clean.
        col = mix(col, col * uLean, (1. - ramp(0., .5, dot(col, vec3(.33)))) * (1. - uWarm));
        col += (hash21(gl_FragCoord.xy + fract(uTime) * 91.7) - .5) * uGrain;
        o = vec4(col * (1. - uFade), 1.);
      }`,{uTex:{value:null},uBloom:{value:null},uFog:{value:null},uAo:{value:null},uPx:{value:new _t},uExposure:{value:1},uBloomGain:{value:.16},uTime:this.shared.uTime,uHasFog:{value:0},uHasAo:{value:0},uGrain:{value:.028},uVignette:{value:.5},uFade:{value:0},uWarm:{value:0},uLean:{value:new C(1.02,.985,1.045)}}),this.depthMaterial=new Wt({glslVersion:Jt,vertexShader:Ct+"void main() { vec4 p = vec4(position, 1.); gl_Position = projectionMatrix * modelViewMatrix * p; }",fragmentShader:Ct+"out vec4 o; void main() { o = vec4(1.); }",side:Re})}haze(t){this.fog.uniforms.uThick.value=.026+t*.03,this.shared.uFogDensity.value=.0055+t*.0045}ease(){this.dynamic=Math.max(.5,(this.dynamic??1)*.84)}resize(t,e,i){let n=this.tier,s=Math.min(i,n.scale),a=t*e*s*s;a>n.maxPixels&&(s*=Math.sqrt(n.maxPixels/a)),s*=this.dynamic??1;let o=Math.max(2,Math.round(t*s)),l=Math.max(2,Math.round(e*s));if(this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),o===this.w&&l===this.h)return;this.w=o,this.h=l,this.renderer.setSize(o,l,!1),this.shared.uScreen.value.set(o,l);for(let u of["main","mirror","fogTarget","fogBlurred","ao"])this[u]?.dispose();this.chain?.forEach(u=>u.dispose()),this.main=new Te(o,l,{...ar,depthBuffer:!0,samples:n.msaa,depthTexture:new Di(o,l,yi)});let h=Math.max(2,Math.round(o*n.mirror)),c=Math.max(2,Math.round(l*n.mirror));if(this.mirror=new Te(h,c,{...ar,depthBuffer:!0,generateMipmaps:!0,minFilter:Yi}),this.shared.uMirror.value=this.mirror.texture,n.fogSteps){let u=Math.round(o/4),d=Math.round(l/4);this.fogTarget=new Te(u,d,ar),this.fogBlurred=new Te(u,d,ar)}n.ao&&(this.ao=new Te(Math.round(o/2),Math.round(l/2),{...ar,type:Ne})),this.chain=[];for(let u=0,d=o>>1,p=l>>1;u<n.bloom&&d>4&&p>4;u++,d>>=1,p>>=1)this.chain.push(new Te(d,p,ar))}castShadow(t,e){this.shadowTarget??=new Te(this.tier.shadow,this.tier.shadow,{minFilter:ge,magFilter:ge,depthTexture:new Di(this.tier.shadow,this.tier.shadow,yi)});let i=this.shadowCamera;i.left=i.bottom=-e,i.right=i.top=e,i.position.copy(t).addScaledVector(this.shared.uSunDir.value,120),i.up.set(0,1,0),i.lookAt(t),i.updateProjectionMatrix(),i.updateMatrixWorld();let n=[];this.scene.traverse(s=>{s.isMesh&&!s.userData.caster&&s.visible&&(s.visible=!1,n.push(s))}),this.scene.overrideMaterial=this.depthMaterial,this.renderer.setRenderTarget(this.shadowTarget),this.renderer.setClearColor(16777215,1),this.renderer.render(this.scene,i),this.scene.overrideMaterial=null,n.forEach(s=>{s.visible=!0}),this.shared.uShadow.value=this.shadowTarget.depthTexture,this.shared.uShadowMatrix.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this.shared.uShadowOn.value=1}drawMirror(){let t=this.camera,e=this.mirrorCamera;t.updateMatrixWorld();let i=new Xt().makeScale(1,-1,1);e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.matrixWorld.multiplyMatrices(i,t.matrixWorld).multiply(i),e.matrixWorldInverse.copy(e.matrixWorld).invert(),this.shared.uMirrorMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let n=this.mirrorHidden.filter(s=>s.visible);n.forEach(s=>{s.visible=!1}),this.shared.uClip.value=1,this.renderer.setRenderTarget(this.mirror),this.renderer.setClearColor(this.shared.uFogColor.value,1),this.renderer.render(this.scene,e),this.shared.uClip.value=0,n.forEach(s=>{s.visible=!0})}render(){let t=this.renderer,e=this.tier;t.info.reset(),this.field.render(),this.drawMirror(),t.setRenderTarget(this.main),t.setClearColor(this.shared.uFogColor.value,1),t.render(this.scene,this.camera);let i=this.final.uniforms;if(this.fogTarget){let l=this.fog.uniforms;l.uDepth.value=this.main.depthTexture,l.uUnproject.value.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse),l.uEye.value.copy(this.camera.position),this.run(this.fog,this.fogTarget),this.blurFog.uniforms.uTex.value=this.fogTarget.texture,this.blurFog.uniforms.uPx.value.set(1/this.fogTarget.width,1/this.fogTarget.height),this.run(this.blurFog,this.fogBlurred),i.uFog.value=this.fogBlurred.texture}if(i.uHasFog.value=this.fogTarget?1:0,this.ao){let l=this.aoPass.uniforms;l.uDepth.value=this.main.depthTexture,l.uPx.value.set(1/this.w,1/this.h),l.uClipRange.value.set(this.camera.near,this.camera.far),this.run(this.aoPass,this.ao),i.uAo.value=this.ao.texture}i.uHasAo.value=this.ao?1:0;let n=this.main.texture,s=this.w,a=this.h;this.chain.forEach((l,h)=>{this.down.uniforms.uTex.value=n,this.down.uniforms.uPx.value.set(1/s,1/a),this.down.uniforms.uFirst.value=h?0:1,this.run(this.down,l),n=l.texture,s=l.width,a=l.height});let o=t.autoClear;t.autoClear=!1;for(let l=this.chain.length-1;l>0;l--)this.up.uniforms.uTex.value=this.chain[l].texture,this.up.uniforms.uPx.value.set(1/this.chain[l].width,1/this.chain[l].height),this.run(this.up,this.chain[l-1]);t.autoClear=o,i.uTex.value=this.main.texture,i.uBloom.value=this.chain[0].texture,i.uPx.value.set(1/this.w,1/this.h),i.uExposure.value=this.exposure,this.run(this.final,null)}},sx=(r,...t)=>Object.fromEntries(t.map(e=>[e,r[e]]));var dl=["brick","asphalt","tin","tar","plaster","wood","sidewalk","leather"],V=Object.fromEntries(dl.map((r,t)=>[r,t]));async function rx(r,t){let e=new Image;e.src=r,await e.decode();let i=document.createElement("canvas");i.width=i.height=t;let n=i.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0,t,t),n.getImageData(0,0,t,t).data}async function of(r,t,e){let i=async(a,o)=>{let l=new Uint8Array(t*t*4*dl.length);await Promise.all(dl.map(async(c,u)=>l.set(await rx(`${r}${c}${a}.webp`,t),u*t*t*4)));let h=new ds(l,t,t,dl.length);return h.format=Ie,h.type=Ne,h.colorSpace=o?di:Ki,h.wrapS=h.wrapT=Gs,h.minFilter=Yi,h.magFilter=pe,h.generateMipmaps=!0,h.anisotropy=e,h.needsUpdate=!0,h},[n,s]=await Promise.all([i("",!0),i("-n",!1)]);return{albedo:n,normal:s}}var he=class{constructor(){this.p=[],this.n=[],this.u=[],this.m=[],this.t=[],this.i=[],this.frame()}frame(t=0,e=0,i=0,n=0,s=1,a=1){return this.w=s,this.d=a,this.o=[t,e,i],this.c=Math.cos(n),this.s=Math.sin(n),this}root(t,e,i,n){return this.r=[t,e,i,n],this.frame()}unroot(){return this.r=null,this.frame()}place(t,e,i){t*=this.w,i*=this.d;let n=this.o[0]+t*this.c+i*this.s,s=this.o[1]+e,a=this.o[2]-t*this.s+i*this.c,o=this.r;return o?[o[0]+n*o[3],o[1]+s*o[3],o[2]+a*o[3]]:[n,s,a]}turn(t,e,i){return[t*this.c+i*this.s,e,-t*this.s+i*this.c]}quad(t,e,i,n,s,a,o,l=[1,1,1,1]){let h=this.p.length/3,c=this.turn(...s),u=a.scale??.4;return[t,e,i,n].forEach((p,f)=>{this.p.push(...this.place(...p)),this.n.push(...c);let v=o?o[f]:Math.abs(s[1])>.7?[p[0],p[2]]:Math.abs(s[0])>.7?[p[2],p[1]]:[p[0],p[1]];this.u.push(v[0]*u+(a.shift??0),v[1]*u+(a.shift??0)*.37),this.m.push(a.layer??0,a.rough??1,a.metal??0,a.glow??0);let m=a.tint??[1,1,1];this.t.push(m[0],m[1],m[2],l[f])}),this.i.push(h,h+1,h+2,h,h+2,h+3),this}box(t,e,i,n,s,a,o,l="fblrt",h=1){let c=h,u=[c,c,1,1];return l.includes("f")&&this.quad([t,e,a],[n,e,a],[n,s,a],[t,s,a],[0,0,1],o,null,u),l.includes("b")&&this.quad([n,e,i],[t,e,i],[t,s,i],[n,s,i],[0,0,-1],o,null,u),l.includes("l")&&this.quad([t,e,i],[t,e,a],[t,s,a],[t,s,i],[-1,0,0],o,null,u),l.includes("r")&&this.quad([n,e,a],[n,e,i],[n,s,i],[n,s,a],[1,0,0],o,null,u),l.includes("t")&&this.quad([t,s,a],[n,s,a],[n,s,i],[t,s,i],[0,1,0],o),l.includes("d")&&this.quad([t,e,i],[n,e,i],[n,e,a],[t,e,a],[0,-1,0],o,null,[.6,.6,.6,.6]),this}tube(t,e,i,n,s,a=8,o=!1){let l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],h=Math.hypot(...l),c=l.map(v=>v/h),u=Math.abs(c[1])>.9?[1,0,0]:[0,1,0],d=ax(lf(u,c)),p=lf(c,d),f=(v,m,g)=>{let M=g/a*Math.PI*2,y=Math.sin(M),_=Math.cos(M);return[v[0]+(d[0]*_+p[0]*y)*m,v[1]+(d[1]*_+p[1]*y)*m,v[2]+(d[2]*_+p[2]*y)*m]};for(let v=0;v<a;v++){let m=v/a*Math.PI*2,g=(v+1)/a*Math.PI*2,M=this.p.length/3;for(let[y,_,T,b]of[[t,i,0,m],[t,i,0,g],[e,n,h,g],[e,n,h,m]]){let x=Math.sin(b),E=Math.cos(b),P=[d[0]*E+p[0]*x,d[1]*E+p[1]*x,d[2]*E+p[2]*x];this.p.push(...this.place(y[0]+P[0]*_,y[1]+P[1]*_,y[2]+P[2]*_)),this.n.push(...this.turn(...P)),this.u.push(b/6.283*Math.max(1,Math.round(_*8))*.5,T*(s.scale??.4)),this.m.push(s.layer??0,s.rough??1,s.metal??0,s.glow??0);let R=s.tint??[1,1,1];this.t.push(R[0],R[1],R[2],1)}if(this.i.push(M,M+1,M+2,M,M+2,M+3),o){let y=[c[0],c[1],c[2]];this.quad(f(e,n,v),f(e,n,v+1),e,e,y,s)}}return this}get empty(){return!this.i.length}geometry(){let t=new Ae;return t.setAttribute("position",new Lt(new Float32Array(this.p),3)),t.setAttribute("normal",new Lt(new Float32Array(this.n),3)),t.setAttribute("uv",new Lt(new Float32Array(this.u),2)),t.setAttribute("aMat",new Lt(new Float32Array(this.m),4)),t.setAttribute("aTint",new Lt(new Float32Array(this.t),4)),t.setIndex(this.p.length/3>65535?new Lt(new Uint32Array(this.i),1):new Lt(new Uint16Array(this.i),1)),t.computeBoundingSphere(),t}},lf=(r,t)=>[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],ax=r=>{let t=Math.hypot(...r)||1;return r.map(e=>e/t)};var hf=`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p); vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 a = cross(dp2, n), b = cross(n, dp1);
  vec3 t = a * du1.x + b * du2.x, bt = a * du1.y + b * du2.y;
  float m = inversesqrt(max(max(dot(t, t), dot(bt, bt)), 1e-12));
  return mat3(t * m, bt * m, n);
}`,wc="precision highp float; precision highp sampler2DArray;";function Jn(r,t={}){return new Wt({glslVersion:Jt,uniforms:{...r,uGlow:{value:1},uTintAll:{value:new Ft(1,1,1)},uKey:{value:new C},uKeyColor:{value:new Ft(0,0,0)},uFlame:{value:new oe},...t.uniforms},defines:t.defines??{},side:t.side??dn,vertexShader:Ct+`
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
        w.xz += vec2(sin(uTime * 1.3 + w.x), cos(uTime * 1.1 + w.z)) * .025 * ramp(0., 2., position.y);
        #endif
        vP = w.xyz; vN = mat3(m) * normal; vUv = uv; vLayer = aMat.x; vInfo = aMat.yzw; vTint = aTint;
        #ifdef USE_INSTANCING_COLOR
        vTint.rgb *= instanceColor;
        #endif
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:Ct+wc+we+De+ti+ea+hf+Zn+`
      in vec3 vP, vN; in vec2 vUv; flat in float vLayer; in vec3 vInfo; in vec4 vTint; out vec4 o;
      uniform float uGlow, uClip, uWet, uAwake; uniform vec3 uTintAll;
      #ifdef LAMP
      uniform vec3 uKey, uKeyColor; uniform vec4 uFlame;
      vec3 lamp(vec3 at, vec3 rgb, vec3 p, vec3 n, vec3 v, vec3 albedo, float rough, float metal) {
        vec3 l = at - p; float d2 = dot(l, l); l /= root(max(d2, 1e-6)); vec3 h = unit(l + v), f0 = mix(vec3(.04), albedo, metal); float a = max(rough * rough, .02);
        vec3 fr = f0 + (1. - f0) * raise(1. - max(dot(v, h), 0.), 5.);
        return rgb / (.35 + d2) * max(dot(n, l), 0.) * (albedo * (1. - metal) + min(fr * ggx(max(dot(n, h), 0.), a) * .25, vec3(4.)));
      }
      #endif
      void main() {
        if (uClip > .5 && vP.y < .02) discard;
        vec3 ng = unit(vN), v = unit(cameraPosition - vP);
        vec3 tex = texture(uAlbedo, vec3(vUv, vLayer)).rgb;
        vec3 nr = texture(uNormal, vec3(vUv, vLayer)).rgb;
        vec2 t = nr.xy * 2. - 1.;
        vec3 n = unit(cotangent(ng, vP, vUv) * vec3(t, root(max(1. - dot(t, t), .05))));
        // Dirt gathers low on walls and streaks down from the top.
        float grime = vnoise(vec2(vP.x + vP.z, vP.y * .35) * 1.7) * .5 + vnoise(vec2(vP.x + vP.z, vP.y * .08) * 5.) * .5;
        vec3 albedo = tex * vTint.rgb * uTintAll * mix(.72, 1.12, grime);
        float rough = clamp(nr.z * vInfo.x, .06, 1.);
        // Rain sits on anything that faces up.
        float up = ramp(.6, .95, ng.y) * uWet;
        #ifdef DRY
        up = 0.;
        #endif
        float pool = up * ramp(.96, .995, ng.y) * ramp(.52, .74, vnoise(vP.xz * .7) + vnoise(vP.xz * 2.3) * .3 - .1);
        rough = mix(rough, .16, up * .45 + pool * .45); albedo *= 1. - .3 * up;
        n = unit(mix(n, ng, pool * .8));
        float ao = vTint.a * mix(.55, 1., ramp(-.1, 1.4, vP.y));
        // Windows come on one at a time as the street wakes: their glow is stored below zero,
        // as how awake it has to be.
        float glow = vInfo.z;
        if (glow < 0.) { glow = ramp(-glow, -glow + .03, uAwake); albedo *= mix(.05, .6, glow); rough = .2; glow *= 1.05 + .5 * vnoise(vP.xy * 1.3 + vP.z); }
        vec3 c = shadeSurface(vP, n, ng, v, albedo, rough, vInfo.y, ao);
        // Standing water up on the roofs holds a little of the sky.
        c += uSkyUp * (pool * .22 + up * .12) * (.35 + raise(1. - max(dot(n, v), 0.), 2.) * 2.2);
        c += tex * vTint.rgb * glow * uGlow;
        #ifdef LAMP
        c += lamp(uKey, uKeyColor, vP, n, v, albedo, rough, vInfo.y) * ao + lamp(uFlame.xyz, vec3(1., .5, .22) * uFlame.w, vP, n, v, albedo, rough, vInfo.y);
        #endif
        o = vec4(fogged(c, vP), 1.);
      }`})}function cf(r){return new Wt({glslVersion:Jt,uniforms:{...r,uPaths:{value:null},uPathOn:{value:0},uPathTint:{value:new C(1,1,1)},uPathSize:{value:new _t(26,16)}},vertexShader:Ct+`in vec4 aMat; in vec4 aTint; in vec2 aTile; out vec2 vTile; out vec3 vP; out vec3 vN; out vec2 vUv; flat out float vLayer; out float vWater; out vec4 vTint;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vUv = uv; vLayer = aMat.x; vWater = aMat.w; vTint = aTint; vTile = aTile; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:Ct+wc+we+De+ti+ea+hf+Zn+`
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
          sum += unit(c + 1e-4) * sin((d - r) * 60.) * exp(-abs(d - r) * 34.) * (1. - a);
        }
        return sum;
      }
      void main() {
        if (uClip > .5) discard;
        vec3 ng = unit(vN), v = unit(cameraPosition - vP);
        vec3 tex = texture(uAlbedo, vec3(vUv, vLayer)).rgb, nr = texture(uNormal, vec3(vUv, vLayer)).rgb;
        vec2 t = nr.xy * 2. - 1.;
        vec3 n = unit(cotangent(ng, vP, vUv) * vec3(t * 1.1, 1.));
        float low = vnoise(vP.xz * .22 + 4.) * .6 + vnoise(vP.xz * .9) * .3 + vnoise(vP.xz * 3.1) * .1;
        float pool = ramp(.47, .6, low + (tex.r - .3) * -.22 + uRain * .07) * step(.6, ng.y);
        float rough = mix(.36 + nr.z * .22, .045, pool);
        vec2 ring = uRain > .02 ? rings(vP.xz, uTime) * ramp(0., .35, uRain) : vec2(0.);
        if (vWater > .5) {
          pool = 1.; rough = .1; tex = vec3(.02, .03, .045);
          vec2 q = vP.xz; float a = uTime;
          n.xz = vec2(vnoise(q * .9 + a * .5) - vnoise(q * .9 + vec2(.4, 0) + a * .5), vnoise(q * .8 - a * .4) - vnoise(q * .8 + vec2(0, .4) - a * .4)) * .5 + vec2(vnoise(q * 2.6 - a) - .5, vnoise(q * 2.6 + a + 9.) - .5) * .10;
          n.y = 1.; n = unit(n);
        } else n = unit(mix(n, vec3(0, 1, 0), pool * .93));
        n = unit(n + vec3(ring.x, 0., ring.y) * (.05 + pool * .16));
        vec3 albedo = tex * vTint.rgb * mix(1., .5, uWet) * mix(1., .55, pool);
        float ao = vTint.a;
        vec3 c = shadeSurface(vP, n, ng, v, albedo, max(rough, .3), 0., ao);
        // Look up the mirrored city. Roughness picks a blurrier mip, and stretches the lookup
        // along the view the way wet asphalt drags a light out into a stripe.
        vec4 m = uMirrorMatrix * vec4(vP.x, 0., vP.z, 1.);
        vec2 uv = m.xy / m.w * .5 + .5;
        vec2 off = n.xz * (vWater > .5 ? .16 : .05 + .05 * pool) * vec2(1., 1.7);
        float lod = rough * 5., drag = rough * .11 + .003;
        // Open water draws a light out into a long broken streak.
        if (vWater > .5) { float away = ramp(18., 90., distance(vP, cameraPosition)); drag += .045 * away; lod += 1.2 * away; off *= mix(1., .45, away); }
        vec3 r = vec3(0.); float total = 0.;
        for (int i = 0; i < 7; i++) {
          float k = float(i) / 3. - 1.; float w = exp(-k * k * 1.6);
          r += textureLod(uMirror, uv + off + vec2(0., k * drag), lod).rgb * w; total += w;
        }
        r /= total;
        float nv = max(dot(n, v), 0.);
        float f = .045 + .955 * raise(1. - nv, 5.);
        f = mix(f * (1. - rough * .55) + .34, f + .66, pool);
        c += min(r, vec3(9.)) * f * (vWater > .5 ? 1.05 : .95) * mix(.8, 1., ao);
        // How far a sign can be seen, as light creeping along the ground towards it. The
        // texture holds steps to go in red and strength in green.
        if (uPathOn > .01 && vWater < .5) {
          vec2 q = texture(uPaths, vTile / uPathSize).rg; float steps = q.r * 32.;
          float band = fract(steps * .8 + uTime * .7), line = ramp(.0, .12, band) * ramp(.5, .12, band);
          c += uPathTint * q.g * uPathOn * (.05 + .30 * line);
        }
        o = vec4(fogged(c, vP), 1.);
      }`})}function uf(r){return new Wt({glslVersion:Jt,uniforms:{...r,uDaylight:{value:0}},vertexShader:Ct+`
      in vec4 aShop;   // open, trade, people 0..1, seed
      in vec2 aSize;
      out vec3 vP, vR, vN; out vec2 vL; flat out vec4 vShop; flat out vec2 vSize; out vec3 vEye;
      void main() {
        mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position.xy * vec2(aSize.x, aSize.y), 0., 1.);
        vP = w.xyz; vR = unit(m[0].xyz); vN = unit(m[2].xyz);
        vL = position.xy * aSize; vShop = aShop; vSize = aSize;
        vec3 e = vP - cameraPosition; vEye = vec3(dot(e, vR), e.y, -dot(e, vN));
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:Ct+wc+we+De+ti+Zn+`
      in vec3 vP, vR, vN; in vec2 vL; flat in vec4 vShop; flat in vec2 vSize; in vec3 vEye; out vec4 o; uniform float uDaylight;
      float person(vec2 q, float h) { float hd = length((q - vec2(0., h)) * vec2(1., .9)) - .14; vec2 b = q - vec2(0., h * .42); b.x *= 1. + max(b.y, 0.) * .4; float bd = max(abs(b.x) - .21 + b.y * .06, abs(b.y) - h * .43); return min(hd, bd); }
      void main() {
        vec3 d = unit(vEye); vec2 p = vL; // p.x from the middle, p.y from the floor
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
            if (e < 0.) { vec3 coat = vec3(.12, .07, .08) + vec3(hs, fract(hs * 7.), fract(hs * 13.)) * .14; c = coat * warm * (.35 + ramp(-.07, 0., e) * .7); break; }
          }
          if (k == 0 && s.y < .82 && (trade < 1.5 || trade > 2.5)) { c = vec3(.34, .18, .09) * warm * (.5 + step(.74, s.y) * 1.2); break; }
        }
        for (int i = 0; i < 3; i++) { // the lamps themselves
          vec3 l = vec3((float(i) - 1.) * W * .62, H - .55, 1.4); float tt = l.z * inv.z; vec2 s = ro.xy + d.xy * tt - l.xy;
          c += warm * (ramp(.2, .13, length(s)) * 5. + .05 / (.06 + dot(s, s)) * .35);
        }
        if (trade > 1.5 && trade < 2.5) { float a = uTime * .5; c += .5 * vec3(1., .7, .3) * ramp(.4, 1., sin(q.x * 2. + a) * sin(q.y * 2.3 - a * .7) * sin(q.z * 2. + a * 1.3)); }
        c *= mix(1., .35, uDaylight) * open;
        // Glass and its glazing bars.
        vec3 v = unit(cameraPosition - vP), rgb, dir; readField(vP + vN * .8, rgb, dir);
        float fr = .04 + .96 * raise(1. - max(dot(v, vN), 0.), 5.);
        c += (rgb * .35 + uSkyUp * 2.) * fr;
        vec2 b = abs(fract(vec2(vL.x / max(vSize.x / 4., 1e-3) , vL.y / 1.55)) - .5); float bar = max(ramp(.465, .475, b.x), ramp(.482, .488, b.y));
        vec3 frame = shadeSurface(vP, vN, vN, v, vec3(.05, .035, .04), .5, .3, 1.);
        c = mix(c, frame, bar);
        o = vec4(fogged(c * 1.15, vP), 1.);
      }`})}var or=`
vec3 tube(vec3 n, vec3 v, vec3 gas, float lit, vec3 around) {
  float f = max(dot(n, v), 0.);
  float core = ramp(.45, 1., f), rim = raise(1. - f, 3.);
  vec3 hot = mix(gas, vec3(dot(gas, vec3(.34))) + gas * .5, .55) + .22;
  vec3 on = gas * (.9 + .8 * f) * 1.5 + hot * raise(core, 6.) * .75;
  vec3 off = vec3(.012, .014, .018) + around * (.05 + .5 * rim) + gas * .012 + vec3(.05, .055, .07) * rim + raise(max(dot(reflect(-v, n), unit(vec3(.2, .9, .3))), 0.), 40.) * .2;
  return mix(off, on, clamp(lit, 0., 1.)) * (lit > 1. ? .6 + .4 * lit : 1.);
}`;var Qt={layer:V.tar,tint:[.42,.4,.46],metal:.7,rough:.62,scale:.6},Ec=(r,t,e)=>(t=(t%1+1)%1,t<e?{layer:V.plaster,tint:r,glow:-(.04+t/e*.9),scale:.3}:{layer:V.tin,tint:r.map(i=>.1+i*.05),rough:.25,scale:.08}),se=(r,t=2.4)=>({layer:V.plaster,tint:r,glow:t,scale:.3}),Ai=(...r)=>({layer:V.brick,tint:r,scale:.36}),Ue=(...r)=>({layer:V.plaster,tint:r,scale:.2}),xn=(...r)=>({layer:V.tin,tint:r,scale:.3,metal:.35}),ki=(...r)=>({layer:V.wood,tint:r,scale:.4}),gi={layer:V.plaster,tint:[.95,.62,.24],metal:.5,scale:.3},pl=[{name:"terraces",roof:"gable",tiles:[[.62,.46,.56],[.52,.44,.6],[.7,.46,.46]],walls:[Ai(1.1,.74,.66),Ai(1,.66,.72),Ai(1.15,.86,.7)],window:[1,.56,.24],lamp:"post",light:[1,.5,.17],air:[[.066,.03,.086],[.14,.095,.21],[.06,.034,.08]],lean:[1.03,.98,1.05]},{name:"market",roof:"barrel",tiles:[[.22,.62,.56],[.26,.54,.46],[.34,.6,.42]],walls:[Ue(.42,.6,.56),Ue(.66,.52,.4),ki(.62,.46,.34)],window:[1,.62,.26],lamp:"paper",light:[1,.34,.12],air:[[.018,.056,.07],[.06,.15,.165],[.02,.05,.062]],lean:[.95,1.02,1.03]},{name:"theatres",roof:"mansard",tiles:[[.44,.26,.34],[.34,.3,.42],[.52,.24,.28]],walls:[Ue(1.02,.72,.56),Ue(.94,.5,.46),Ue(1.05,.84,.66)],window:[1,.7,.36],lamp:"globes",light:[1,.74,.42],air:[[.07,.024,.05],[.175,.085,.13],[.074,.032,.054]],lean:[1.04,.98,1]},{name:"railway",roof:"saw",tiles:[[.62,.72,.8],[.72,.74,.74],[.54,.66,.72]],walls:[Ai(.6,.62,.72),Ai(.72,.64,.6),xn(.42,.5,.54)],window:[.74,1,.74],lamp:"arc",light:[.62,1,.7],air:[[.03,.07,.08],[.105,.19,.21],[.044,.07,.082]],lean:[.96,1.02,1]},{name:"wharves",roof:"shed",tiles:[[.78,.3,.24],[.26,.42,.66],[.74,.7,.62],[.24,.5,.5]],walls:[ki(.8,.36,.28),ki(.34,.48,.68),ki(.84,.8,.72),ki(.36,.56,.54)],window:[1,.72,.38],lamp:"wharf",light:[.62,.86,1],air:[[.028,.046,.08],[.075,.12,.19],[.028,.042,.07]],lean:[.96,1,1.05]},{name:"paragon",roof:"deck",tiles:[[.86,.9,1],[.78,.84,.94]],walls:[Ue(1.1,1.14,1.22),Ue(.92,.98,1.08),Ue(1.2,1.2,1.24)],window:[.7,.88,1.1],lamp:"tube",light:[.78,.92,1.1],air:[[.056,.066,.096],[.155,.18,.24],[.066,.076,.104]],lean:[.98,1,1.05]},{name:"works",roof:"saw",tiles:[[.4,.26,.24],[.46,.3,.24],[.34,.26,.28]],walls:[Ai(.92,.46,.36),Ai(.7,.4,.36),Ai(.82,.52,.4)],window:[1,.38,.1],lamp:"brazier",light:[1,.3,.06],air:[[.074,.028,.024],[.15,.078,.066],[.066,.03,.028]],lean:[1.08,.97,.93]}],ox=(r,t)=>Math.floor((Math.sin(r*12.9+t*78.2)*43758.5%1+1)%1*7);function yn(r,t,e){return r.mode===3?pl[(r.plan_number+r.step)%7]:r.district<7?pl[r.district]:pl[ox(Math.floor(t/5),Math.floor(e/4))]}function gf(r,t){let e=t.mode!==3&&t.district===7?[[.04,.034,.092],[.105,.105,.215],[.04,.036,.08]]:yn(t,0,0).air,i=(n,s)=>n.value.setRGB(...s);return i(r.uFogColor,e[0]),i(r.uSkyUp,e[1]),i(r.uSkyDown,e[2]),t.district===7?[1,.99,1.05]:yn(t,0,0).lean}function _s(r,t,e,i,n,s,a,o,l,h=0){let c=Math.hypot(s-i,a-n),u=i>s,d=Math.abs(s-i)/c,p=(a-n)/c*(u?1:-1),f=.07;for(let v=0;v<o;v++){let m=v/o,g=(v+1)/o,M=(k,D)=>[i+(s-i)*k+p*D,n+(a-n)*k+d*D],[y,_]=M(m,f),[T,b]=M(g,0),[x,E]=M(m,-.01),P=h*m,R=h*g,U={...l,tint:l.tint.map(k=>k*(.86+v*7%5*.07))};u?(r.quad([t+P,_,y],[e-P,_,y],[e-R,b,T],[t+R,b,T],[0,d,p],U),r.quad([t+P,E,x],[e-P,E,x],[e-P,_,y],[t+P,_,y],[0,0,1],U,null,[.5,.5,1,1])):r.quad([e-P,_,y],[t+P,_,y],[t+R,b,T],[e-R,b,T],[0,d,p],U)}}var lx={gable(r,t,e,i,n,s,a){let o=Math.min(2.3,e*.36),l={layer:V.wood,tint:i,scale:.55,rough:.8};_s(r,-.12,t+.12,e+.3,-.12,e/2,o,6,l),_s(r,-.12,t+.12,-.3,-.12,e/2,o,4,l),r.quad([0,0,0],[0,0,e],[0,o,e/2],[0,o,e/2],[-1,0,0],n),r.quad([t,0,e],[t,0,0],[t,o,e/2],[t,o,e/2],[1,0,0],n),r.box(-.14,o-.03,e/2-.13,t+.14,o+.13,e/2+.13,{...l,tint:i.map(c=>c*.7)},"fblrt");let h=c=>{r.box(c,o-1.1,e/2-.45,c+.85,o+1.15,e/2+.35,Ai(.86,.56,.52)),r.box(c-.08,o+1.1,e/2-.53,c+.93,o+1.27,e/2+.43,{layer:V.sidewalk,tint:[.56,.48,.5]},"fblrtd");for(let u of[.2,.62])r.tube([c+u,o+1.27,e/2-.05],[c+u,o+1.75,e/2-.05],.14,.11,{layer:V.leather,tint:[.86,.42,.28]},7)};h(.35),t>9&&s>.4&&h(t-1.3),s>.35&&df(r,t*(s>.7?.5:.32)+.2,e*.74,o*.32,1.2,a,s*1.9%1,l,n)},barrel(r,t,e,i,n,s,a){let h={layer:V.tin,tint:i,scale:.5,metal:.25,rough:.7},c=u=>{let d=u/8*Math.PI;return[e/2+Math.cos(d)*(e/2+.1),Math.sin(d)*1.75]};for(let u=0;u<8;u++){let[d,p]=c(u),[f,v]=c(u+1),m=u===3||u===4,g=(u+.5)/8*Math.PI,M=[0,Math.sin(g),Math.cos(g)*.8],y=Math.hypot(M[1],M[2]),_=m?Ec(a.window,s*7.7,.45):h;r.quad([0,p,d],[t,p,d],[t,v,f],[0,v,f],M.map(T=>T/y),_);for(let T=0;T<=t+.01;T+=t/Math.round(t/1.5))r.quad([T-.05,p+.05,d+M[2]*.06],[T+.05,p+.05,d+M[2]*.06],[T+.05,v+.05,f+M[2]*.06],[T-.05,v+.05,f+M[2]*.06],M.map(x=>x/y),{...h,tint:i.map(x=>x*(m?.7:1.35))})}for(let[u,d]of[[0,-1],[t,1]])for(let p=0;p<8;p++){let[f,v]=c(d<0?p+1:p),[m,g]=c(d<0?p:p+1);r.quad([u,0,f],[u,0,m],[u,g,m],[u,v,f],[d,0,0],n)}r.box(-.06,-.12,e,t+.06,.1,e+.3,{...h,tint:[.86,.6,.3]},"fblrtd")},mansard(r,t,e,i,n,s,a){let h={layer:V.wood,tint:i,scale:.7,rough:.7};_s(r,0,t,e,0,e-1,1.9,6,h,1),_s(r,0,t,0,0,1,1.9,3,h,1),r.quad([0,0,0],[0,0,e],[1,1.9,e-1],[1,1.9,1],[-.88,.47,0],h),r.quad([t,0,e],[t,0,0],[t-1,1.9,1],[t-1,1.9,e-1],[.88,.47,0],h),r.quad([1,1.9,e-1],[t-1,1.9,e-1],[t-1,1.9,1],[1,1.9,1],[0,1,0],{layer:V.sidewalk,tint:[.4,.32,.38],scale:.2}),r.box(-.12,-.16,e-.1,t+.12,.1,e+.22,gi,"fblrtd"),r.box(1-.05,1.9,e-1-.06,t-1+.05,1.9+.12,e-1+.08,gi,"fblrt");for(let c=1;c<t-1;c+=.55)r.box(c,1.9+.12,e-1-.03,c+.1,1.9+.46,e-1+.03,gi,"fblrt");for(let c=1.6,u=0;c<t-1;c+=2.7,u++)df(r,c,e-.15,.25,1.05,a,(s*3.7+u*.29)%1,h,gi)},saw(r,t,e,i,n,s,a){let o=Math.max(2,Math.round(e/2.9)),l=e/o,h=1.45,c={layer:V.tin,tint:i,scale:.45,metal:.2,rough:.8};for(let u=0;u<o;u++){let d=e-u*l,p=d-l,f=(s*5.3+u*.37)%1;for(let v=0;v<t-.1;v+=1.5)r.quad([v+.06,.2,d-.02],[v+1.44,.2,d-.02],[v+1.44,h-.08,d-.3],[v+.06,h-.08,d-.3],[0,.2,.98],Ec(a.window.map(m=>m*.7),f,.34));r.box(0,0,d-.12,t,.2,d,n,"ft");for(let v=0;v<=t;v+=1.5)r.quad([v-.06,.2,d+0],[v+.06,.2,d+0],[v+.06,h,d-.28],[v-.06,h,d-.28],[0,.2,.98],Qt);_s(r,0,t,p+.02,.02,d-.3,h,2,c),r.box(-.04,h-.06,d-.42,t+.04,h+.06,d-.22,{...c,tint:i.map(v=>v*1.3)},"fblrt"),r.quad([0,0,p],[0,0,d],[0,h,d-.3],[0,h,d-.3],[-1,0,0],n),r.quad([t,0,d],[t,0,p],[t,h,d-.3],[t,h,d-.3],[1,0,0],n)}},shed(r,t,e,i,n,s,a,o){let l=Math.max(1,Math.round(t/7)),h=t/l;for(let c=0;c<l;c++){let u=c*h,d=h*.34,p=u+h/2,f={layer:V.tin,tint:i,scale:.5,metal:.15,rough:.75};o(Math.PI/2,u,e),_s(r,-.35,e+.3,h+.2,-.1,h/2,d,5,f),_s(r,-.35,e+.3,-.2,-.1,h/2,d,5,f),o(),r.quad([u,0,e],[u+h,0,e],[p,d,e],[p,d,e],[0,0,1],n),r.box(p-.5,d*.22,e,p+.5,d*.22+.95,e+.05,se(a.window,-(.1+s*.8)),"f"),r.box(p-.03,d*.22,e,p+.03,d*.22+.95,e+.09,ki(.4,.3,.3),"flr"),r.box(p-.5,d*.22+.44,e,p+.5,d*.22+.5,e+.09,ki(.4,.3,.3),"ftd"),r.box(p-.1,d-.45,e,p+.1,d-.25,e+1.2,Qt,"fblrtd"),r.tube([p,d-.45,e+1.05],[p,d-1.5,e+1.05],.02,.02,Qt,4)}},deck(r,t,e,i,n,s,a){let o={layer:V.sidewalk,tint:i.map(c=>c*.74),scale:.16,rough:1};r.quad([0,.02,e],[t,.02,e],[t,.02,0],[0,.02,0],[0,1,0],o);for(let[c,u,d,p]of[[0,e-.3,t,e],[0,0,t,.3],[0,0,.3,e],[t-.3,0,t,e]])r.box(c,0,u,d,.62,p,{...n,scale:.3},"fblrt");r.box(0,.62,e-.06,t,.68,e+.02,se(a.window,.55),"ft");let l=Math.floor(t/2.6),h=e>6?2:1;if(s>.25)for(let c=0;c<l;c++)for(let u=0;u<h;u++){let d=(c+.5)*t/l-.8,p=(u+.5)*e/h-.75;r.box(d,.02,p,d+1.6,.34,p+1.4,{...n,scale:.3},"fblr"),r.quad([d+.1,.345,p+1.3],[d+1.5,.345,p+1.3],[d+1.5,.345,p+.1],[d+.1,.345,p+.1],[0,1,0],Ec(a.window,s*7+c*.31+u*.17,.42))}}};function df(r,t,e,i,n,s,a,o,l){r.box(t,i,e-1.4,t+n,i+1.25,e,l,"flr"),r.quad([t+.16,i+.15,e+.015],[t+n-.16,i+.15,e+.015],[t+n-.16,i+1.25-.12,e+.015],[t+.16,i+1.25-.12,e+.015],[0,0,1],a>.82?{layer:V.tin,tint:[.1,.12,.17],rough:.22,scale:.05}:se(s.window,-(.02+a))),r.box(t+n/2-.03,i+.15,e,t+n/2+.03,i+1.25-.12,e+.05,ki(.34,.28,.3),"flr"),r.quad([t-.12,i+1.25,e+.16],[t+n/2,i+1.25+.5,e+.16],[t+n/2,i+1.25+.5,e-1.5],[t-.12,i+1.25,e-1.5],[-.64,.77,0],o),r.quad([t+n/2,i+1.25+.5,e+.16],[t+n+.12,i+1.25,e+.16],[t+n+.12,i+1.25,e-1.5],[t+n/2,i+1.25+.5,e-1.5],[.64,.77,0],o),r.quad([t-.1,i+1.25,e+.1],[t+n+.1,i+1.25,e+.1],[t+n/2,i+1.25+.46,e+.1],[t+n/2,i+1.25+.46,e+.1],[0,0,1],l)}function gl(r,t,e,i,n,s,a,o,l){let h=(c=0,u=0,d=0)=>r.frame(e+u,i,n+d,c);h(),lx[t.roof](r,s,a,t.tiles[Math.floor(o*997)%t.tiles.length],l,o,t,h),r.frame()}function vf(r,t,e,i,n,s){let[a,o,l]=t.light,h=(c,u,d,p=0,f=0)=>s.push([e+f,c,i+p,u,a*d,o*d,l*d]);if(t.lamp==="post"&&(r.tube([e,0,i],[e,3.1,i],.07,.045,Qt,6),r.box(e-.14,3.05,i-.14,e+.14,3.45,i+.14,se(t.light,3),"fblr"),r.box(e-.2,3.45,i-.2,e+.2,3.55,i+.2,Qt),h(3.2,10,3)),t.lamp==="globes"){r.tube([e,0,i],[e,3.6,i],.11,.06,{...gi,tint:[.5,.34,.22]},8),r.tube([e,0,i],[e,.5,i],.24,.14,gi,8);for(let[c,u]of[[-.5,3.2],[.5,3.2],[0,3.75]])r.tube([e,3,i],[e+c,u-.1,i],.03,.03,gi,5),jn(r,e+c,u+.12,i,.23,se([1,.84,.58],3.4));h(3.6,12,4.4)}if(t.lamp==="arc"&&(r.tube([e,0,i],[e,5.6,i],.1,.06,Qt,6),r.tube([e,5.5,i],[e,5.9,i+(n?-1.4:1.4)],.045,.04,Qt,5),r.tube([e,5.7,i+(n?-1.5:1.5)],[e,5.45,i+(n?-1.5:1.5)],.12,.34,Qt,9),r.tube([e,5.4,i+(n?-1.5:1.5)],[e,5.46,i+(n?-1.5:1.5)],.3,.3,se(t.light,4),9,!0),h(4.8,13,3.8,n?-1.5:1.5)),t.lamp==="wharf"&&(r.tube([e,0,i],[e,2.6,i],.15,.12,ki(.5,.42,.38),7,!0),r.tube([e,2.5,i],[e,3.1,i+(n?-.6:.6)],.035,.035,Qt,5),r.tube([e,2.92,i+(n?-.7:.7)],[e,3.12,i+(n?-.7:.7)],.28,.1,xn(.3,.5,.6),9),jn(r,e,2.86,i+(n?-.7:.7),.14,se(t.light,5)),h(2.7,10,3.4,n?-.7:.7)),t.lamp==="tube"&&(r.box(e-.09,0,i-.09,e+.09,4.6,i+.09,Ue(.9,.94,1)),r.box(e-.05,1.2,i+.09,e+.05,4.5,i+.13,se(t.light,4),"flr"),h(3.2,11,4)),t.lamp==="brazier"){for(let c of[0,2.1,4.2])r.tube([e+Math.cos(c)*.3,0,i+Math.sin(c)*.3],[e+Math.cos(c)*.2,.8,i+Math.sin(c)*.2],.03,.03,Qt,4);r.tube([e,.62,i],[e,1.02,i],.22,.36,{...Qt,tint:[.5,.22,.14]},9),r.tube([e,.98,i],[e,1.03,i],.32,.32,se([1,.34,.06],5),9,!0);for(let[c,u]of[[-.12,.3],[.1,.42],[0,.2]])r.tube([e+c,1,i+c*.4],[e+c*.6,1+u,i],.11,.01,se([1,.5,.1],6),5);h(1.6,10,4.6)}if(t.lamp==="paper"){for(let c of[0]){r.tube([e,0,i],[e,4.4,i],.08,.05,ki(.6,.3,.22),6),r.box(e-.5,4.2,i-.04,e+.5,4.3,i+.04,ki(.6,.3,.22),"fblrtd");for(let u of[-.42,.42])xf(r,e+u,3.72,i,.24,.5,t.light)}h(3.6,10,3.4)}}function jn(r,t,e,i,n,s,a=5){for(let o=0;o<a;o++){let l=-Math.PI/2+o/a*Math.PI,h=-Math.PI/2+(o+1)/a*Math.PI;r.tube([t,e+Math.sin(l)*n,i],[t,e+Math.sin(h)*n,i],Math.cos(l)*n+.001,Math.cos(h)*n+.001,s,10)}}function xf(r,t,e,i,n,s,a){let o=se(a,2.8);r.tube([t,e-s/2,i],[t,e-s/4,i],n*.5,n,o,9),r.tube([t,e-s/4,i],[t,e+s/4,i],n,n,o,9),r.tube([t,e+s/4,i],[t,e+s/2,i],n,n*.5,o,9),r.tube([t,e+s/2,i],[t,e+s/2+.08,i],n*.4,n*.4,Qt,8,!0)}function yf(r,t,e,i,n,s,a,o,l){let c=u=>[e+(n-e)*u,a-Math.sin(u*Math.PI)*1,i+(s-i)*u];for(let u=0;u<9;u++)r.tube(c(u/9),c((u+1)/9),.02,.02,Qt,3);if(t.lamp==="paper"){for(let d=1;d<9;d++){let[p,f,v]=c(d/9),m=d%3===0?[1,.78,.34]:d%3===1?[1,.26,.12]:[1,.46,.16];xf(r,p,f-.3,v,.23,.46,m)}let u=c(.5);o.push([u[0],u[1]-.4,u[2],11,3.8,1.5,.5])}else if(t.lamp==="globes"){for(let d=1;d<18;d++){let[p,f,v]=c(d/9/2);r.box(p-.06,f-.16,v-.06,p+.06,f-.03,v+.06,se([1,.8,.5],3.6),"fblrd")}let u=c(.5);o.push([u[0],u[1],u[2],10,3,2,.9])}}var ff=(r,t,e,i,n,s,a,o=Qt,l=2.2)=>{let h=Math.round((n-e)/l),c=d=>{let p=d/h;return[e+(n-e)*p,s+(a-s)*p]},u=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[d,p]of u)r.tube([t+d*s,e,i+p*s],[t+d*a,n,i+p*a],.13,.08,o,5);for(let d=0;d<h;d++){let[p,f]=c(d),[v,m]=c(d+1);u.forEach(([g,M],y)=>{let[_,T]=u[(y+1)%4];r.tube([t+g*f,p,i+M*f],[t+_*m,v,i+T*m],.045,.045,o,4),r.tube([t+g*m,v,i+M*m],[t+_*m,v,i+T*m],.045,.045,o,4)})}},pf=(r,t,e,i,n,s,a,o)=>{for(let c=0;c<7;c++){let u=c/7*Math.PI/2,d=(c+1)/7*Math.PI/2;r.tube([t,e+Math.sin(u)*n*1.05,i],[t,e+Math.sin(d)*n*1.05,i],Math.cos(u)*n,Math.cos(d)*n+.01,o&&c<6?o:s,20);for(let p=0;p<a;p++){let f=p/a*Math.PI*2,v=Math.cos(f),m=Math.sin(f);r.tube([t+v*Math.cos(u)*n*1.02,e+Math.sin(u)*n*1.07,i+m*Math.cos(u)*n*1.02],[t+v*Math.cos(d)*n*1.02,e+Math.sin(d)*n*1.07,i+m*Math.cos(d)*n*1.02],.1,.1,s,4)}}},fl=(r,t,e,i,n,s,a,o,l,h,c=2.4,u=1.5)=>{r.box(t,e,i,n,s,a,o,"fblrt");for(let d=e+1,p=0;d+u<s;d+=c,p++)for(let f=t+.8,v=0;f+1.2<n;f+=c,v++)r.quad([f,d,a+.03],[f+1.2,d,a+.03],[f+1.2,d+u,a+.03],[f,d+u,a+.03],[0,0,1],se(h,-(.02+(v*37+p*61+l)%97/97*.95)))},_f={mast(r,t,e,i){fl(r,t-6,0,e-4,t+6,10,e+4,Ai(.9,.58,.6),3,[1,.56,.24]),r.box(t-6.3,10,e-4.3,t+6.3,10.4,e+4.3,{layer:V.sidewalk,tint:[.5,.44,.5]},"fblrtd"),r.box(t-2.4,10.4,e-1.5,t+2.4,13.2,e+2.6,Ai(1,.7,.62)),r.box(t-1.9,11.1,e+2.6,t+1.9,12.7,e+2.66,se([1,.7,.3],3.2),"f");for(let n of[-1.9,-.65,.6,1.85])r.box(t+n-.05,11,e+2.6,t+n+.05,12.8,e+2.74,ki(.3,.22,.24),"flr");r.tube([t+.15,11.1,e+2.69],[t+.15,11.75,e+2.69],.34,.26,{layer:V.leather,tint:[.05,.03,.05]},8),jn(r,t+.15,11.98,e+2.69,.2,{layer:V.leather,tint:[.05,.03,.05]}),r.box(t-2.8,13.2,e-1.9,t+2.8,13.5,e+3.1,xn(.5,.4,.5),"fblrtd"),ff(r,t,13.5,e,33,1.7,.25,{...Qt,tint:[.78,.3,.3]});for(let[n,s]of[[20,1],[26.5,1],[33.2,1.6]])jn(r,t,n,e+.3,.3*s,se([1,.1,.1],6)),i.push([t,n,e+1.5,9,5,.5,.5]);for(let n of[-1,1])r.tube([t,30,e],[t+n*15,8,e-2],.03,.03,Qt,3),r.tube([t,24,e],[t+n*9,9,e+2],.03,.03,Qt,3);i.push([t,12,e+6,15,9,5,1.8])},hall(r,t,e,i){let n=xn(.24,.56,.48),s=se([1,.62,.26],1.25);for(let a of[-1,1])fl(r,t+a*12-5.5,0,e-4,t+a*12+5.5,8,e+4,Ue(.44,.6,.54),9,[1,.62,.26]),gl(r,pl[1],t+a*12-5.5,8,e-4,11,8,.3,Ue(.44,.6,.54));r.tube([t,0,e],[t,9.5,e],7.2,7.2,Ue(.52,.66,.58),20);for(let a=0;a<20;a++){let o=a/20*Math.PI*2;r.tube([t+Math.cos(o)*7.3,0,e+Math.sin(o)*7.3],[t+Math.cos(o)*7.3,9.5,e+Math.sin(o)*7.3],.22,.22,n,5)}r.tube([t,5.2,e],[t,8.8,e],7.26,7.26,s,20),r.tube([t,9.5,e],[t,10.1,e],7.7,7.7,gi,20),pf(r,t,10.1,e,7.1,n,16,s),r.tube([t,17.4,e],[t,19.8,e],1.2,1.1,s,10),r.tube([t,19.8,e],[t,21.6,e],1.6,.08,n,10),jn(r,t,22,e,.45,se([1,.3,.12],5)),i.push([t,12,e+9,20,13,6.5,2.4],[t,21,e+3,10,6,2,.8])},palace(r,t,e,i,n){let s=Ue(1.15,.88,.68),a=Ue(.62,.16,.22),o=8.2,l=n;r.box(t-o,0,e-9,t+o,l+6.5,e-.6,s,"fblrt"),r.box(t-o-.4,l+6.5,e-9.3,t+o+.4,l+7.1,e-.1,gi,"fblrtd");for(let h=0;h<6;h++){let c=t-o+1+h*(o*2-2)/5;r.tube([c,l+.6,e-.3],[c,l+6.3,e-.3],.42,.36,s,12),r.box(c-.6,l+6.1,e-.8,c+.6,l+6.5,e+.2,gi,"fblrtd"),r.box(c-.6,l+.2,e-.8,c+.6,l+.6,e+.2,gi,"fblrtd")}for(let h=0;h<5;h++){let c=t-o+1+(h+.5)*(o*2-2)/5;r.box(c-.75,l+1,e-.6,c+.75,l+4.4,e-.54,se([1,.6,.26],1.7),"f");for(let u=0;u<5;u++){let d=u/5*Math.PI,p=(u+1)/5*Math.PI;r.quad([c,l+4.4,e-.54],[c+Math.cos(d)*.75,l+4.4+Math.sin(d)*.75,e-.54],[c+Math.cos(p)*.75,l+4.4+Math.sin(p)*.75,e-.54],[c,l+4.4,e-.54],[0,0,1],se([1,.6,.26],1.7))}r.box(c-.8,l+1,e-.54,c-.5,l+4.6,e-.46,a,"f"),r.box(c+.5,l+1,e-.54,c+.8,l+4.6,e-.46,a,"f")}r.quad([t-o,l+7.1,e-.2],[t+o,l+7.1,e-.2],[t,l+10.6,e-.2],[t,l+10.6,e-.2],[0,0,1],s);for(let h of[-1,1])r.tube([t+h*o,l+7.2,e-.1],[t,l+10.8,e-.1],.22,.22,gi,6),hx(r,t+h*1.25,l+8.4,e-.05,h);pf(r,t,l+7.1,e-5.4,4.6,{...gi,tint:[.42,.62,.52]},14),r.tube([t,l+12,e-5.4],[t,l+13.8,e-5.4],.9,.8,se([1,.7,.34],2.6),10),r.tube([t,l+13.8,e-5.4],[t,l+15.6,e-5.4],1.1,.05,gi,10);for(let h of[-1,1]){r.box(t+h*(o+.9)-.55,l-1.4,e-.7,t+h*(o+.9)+.55,l+9.4,e+.2,a);for(let c=0;c<13;c++)r.box(t+h*(o+.9)-.36,l-1+c*.78,e+.2,t+h*(o+.9)+.36,l-.5+c*.78,e+.28,se(c%2?[1,.74,.34]:[1,.22,.26],3),"f");i.push([t+h*(o+.9),l+4,e+2.2,11,7,2.6,1.6])}for(let h=0;h<=22;h++)r.box(t-o+h*o/11-.08,l+6.72,e-.1,t-o+h*o/11+.08,l+6.9,e+.02,se([1,.82,.5],4),"f");i.push([t-4,l+3,e+3,14,10,6.2,2.8],[t+4,l+3,e+3,14,10,6.2,2.8],[t,l+9,e+3,12,8,5,2.2])},station(r,t,e,i){let n=Ai(.66,.68,.8),s=t+21;for(let a=0;a<14;a++){let o=a/14*Math.PI*2,l=(a+1)/14*Math.PI*2,h=10,c=[s+Math.cos(o)*h,e-5+Math.sin(o)*h],u=[s+Math.cos(l)*h,e-5+Math.sin(l)*h];r.tube([c[0],0,c[1]],[c[0],19,c[1]],.3,.22,{...Qt,tint:[.44,.62,.62]},6);for(let d of[6.4,12.7,19])r.tube([c[0],d,c[1]],[u[0],d,u[1]],.14,.14,{...Qt,tint:[.44,.62,.62]},4);for(let d of[6.4,12.7])r.tube([c[0],d,c[1]],[u[0],d+6.3,u[1]],.05,.05,Qt,3),r.tube([u[0],d,u[1]],[c[0],d+6.3,c[1]],.05,.05,Qt,3);a%2===0&&jn(r,c[0],19.4,c[1],.22,se([.5,1,.6],4))}r.tube([s,0,e-5],[s,10,e-5],9.3,9.3,xn(.42,.56,.58),26);for(let a=0;a<4;a++)r.tube([s,10+a*.5,e-5],[s,10.5+a*.5,e-5],9.3*Math.cos(a*.28),9.3*Math.cos((a+1)*.28),xn(.46,.6,.62),26);r.tube([s,11.9,e-5],[s,12,e-5],4.1,.01,xn(.46,.6,.62),26),fl(r,t-3,0,e-3,t+3,18,e+3,n,5,[.74,1,.74],3.1,1.8),r.box(t-3.5,18,e-3.5,t+3.5,18.6,e+3.5,{layer:V.sidewalk,tint:[.7,.74,.76]},"fblrtd"),r.box(t-3,18.6,e-3,t+3,24,e+3,n),mf(r,t,21.3,e+3.05,2.3),r.frame(t+3.05,0,e,Math.PI/2),mf(r,0,21.3,0,2.3),r.frame(),r.box(t-3.4,24,e-3.4,t+3.4,24.6,e+3.4,{layer:V.sidewalk,tint:[.7,.74,.76]},"fblrtd");for(let[a,o,l,h]of[[[-3.2,3.2],[3.2,3.2],0,1],[[3.2,3.2],[3.2,-3.2],1,0],[[3.2,-3.2],[-3.2,-3.2],0,-1],[[-3.2,-3.2],[-3.2,3.2],-1,0]])r.quad([t+a[0],24.6,e+a[1]],[t+o[0],24.6,e+o[1]],[t,31,e],[t,31,e],[l*.9,.44,h*.9],xn(.34,.52,.52));i.push([t,21,e+6,15,8,11,8],[t+5,21,e+1,11,5,7,5],[s,14,e+7,16,3,5,3.6])},harbour(r,t,e,i){let n=Ue(1.1,1.12,1.16),s=Ue(.86,.2,.16);for(let a=0;a<6;a++)r.tube([t,a*3.4,e],[t,(a+1)*3.4,e],3.1-a*.24,3.1-(a+1)*.24,a%2?s:n,18);r.tube([t,20.4,e],[t,20.8,e],2.5,2.5,Qt,16,!0);for(let a=0;a<14;a++){let o=a/14*Math.PI*2;r.tube([t+Math.cos(o)*2.3,20.8,e+Math.sin(o)*2.3],[t+Math.cos(o)*2.3,21.8,e+Math.sin(o)*2.3],.04,.04,Qt,4)}r.tube([t,20.8,e],[t,23.2,e],1.35,1.35,se([.9,.96,1],5),12),r.tube([t,23.2,e],[t,25,e],1.8,.1,s,14),jn(r,t,25.2,e,.25,Qt),i.push([t,22,e+3,18,11,13,16]);for(let[a,o]of[[t-17,1],[t-40,-1]]){ff(r,a,0,e+1,14,2.4,1.3,{...Qt,tint:[.86,.56,.16]}),r.box(a-2,14,e-.8,a+2,16.6,e+2.6,xn(.92,.58,.16)),r.box(a-1.4,14.8,e+2.6,a+1.4,16.2,e+2.66,se([1,.72,.38],1.8),"f");let l=[a+o*15,27,e+3];for(let[h,c]of[[-.7,0],[.7,0],[0,1.1]])r.tube([a+h*.4,16.4+c,e+1+h],[l[0],l[1]+c*.3,l[2]+h*.3],.1,.07,{...Qt,tint:[.86,.56,.16]},5);for(let h=0;h<11;h++){let c=h/11,u=(h+1)/11,d=(p,f,v)=>[a+(l[0]-a)*p,16.4+v*(1-p*.7)+(l[1]-16.4)*p,e+1+f*(1-p*.7)+2*p];r.tube(d(c,-.7,0),d(u,0,1.1),.045,.045,Qt,3),r.tube(d(u,.7,0),d(c,0,1.1),.045,.045,Qt,3)}r.tube(l,[l[0],12,l[2]],.035,.035,Qt,4),r.box(l[0]-.35,11.2,l[2]-.35,l[0]+.35,12.1,l[2]+.35,xn(.92,.58,.16)),r.tube([a,16.6,e],[a-o*1.5,22,e],.1,.1,Qt,5),r.tube([a-o*1.5,22,e],l,.035,.035,Qt,3),jn(r,l[0],l[1]+.5,l[2],.25,se([1,.16,.1],6)),i.push([l[0],l[1],l[2]+1,8,5,.8,.6],[a,15.5,e+4.5,11,5,3.4,1.6])}},tower(r,t,e,i){let n=Ue(1,1.06,1.16);r.box(t-6,0,e-4,t+6,33,e+4,n,"fblrt");for(let s=1.4;s<31.5;s+=2.1)r.quad([t-5.6,s,e+4.03],[t+5.6,s,e+4.03],[t+5.6,s+1.35,e+4.03],[t-5.6,s+1.35,e+4.03],[0,0,1],se([.7,.9,1.15],.95)),r.quad([t+6.03,s,e+3.7],[t+6.03,s,e-3.7],[t+6.03,s+1.35,e-3.7],[t+6.03,s+1.35,e+3.7],[1,0,0],se([.7,.9,1.15],.7)),r.quad([t-6.03,s,e-3.7],[t-6.03,s,e+3.7],[t-6.03,s+1.35,e+3.7],[t-6.03,s+1.35,e-3.7],[-1,0,0],se([.7,.9,1.15],.7));for(let s=-5.6;s<=5.7;s+=1.6)r.box(t+s-.09,0,e+4,t+s+.09,33,e+4.16,n,"flr");r.box(t-6.5,33,e-4.5,t+6.5,33.7,e+4.5,n,"fblrtd");for(let s of[-5,5])r.box(t+s-.15,33.7,e+1.8,t+s+.15,35.4,e+2.1,n);r.box(t-6,35,e+1.7,t+6,40,e+2.2,se([.86,.95,1.1],1.7),"fblrtd");for(let s of[-1,1]){fl(r,t+s*14-7,0,e-4,t+s*14+7,11,e+4,Ue(1.05,1.08,1.14),4,[.7,.88,1.1],2.2,1.2);for(let a=0;a<8;a++)r.tube([t+s*14-6.3+a*1.8,0,e+5],[t+s*14-6.3+a*1.8,9.6,e+5],.42,.36,Ue(1.2,1.2,1.24),12);r.box(t+s*14-7.4,9.6,e+3.9,t+s*14+7.4,11.2,e+5.9,Ue(1.2,1.2,1.24),"fblrtd")}i.push([t,9,e+9,20,10,13,17],[t,30,e+8,18,8,11,15],[t-14,7,e+8,14,5,6.4,8],[t+14,7,e+8,14,5,6.4,8])},power(r,t,e,i,n,s=14.6,a=9){let o=Ai(.98,.46,.34),l=se([1,.42,.1],2.2);for(let h=0;h<5;h++){let c=t-s+(h+.5)*s*2/5;r.box(c-1.5,1.2,e+a/2+.02,c+1.5,n-2.4,e+a/2+.08,l,"f");for(let u=0;u<6;u++){let d=u/6*Math.PI,p=(u+1)/6*Math.PI;r.quad([c,n-2.4,e+a/2+.08],[c+Math.cos(d)*1.5,n-2.4+Math.sin(d)*1.3,e+a/2+.08],[c+Math.cos(p)*1.5,n-2.4+Math.sin(p)*1.3,e+a/2+.08],[c,n-2.4,e+a/2+.08],[0,0,1],l)}for(let u of[-.75,0,.75])r.box(c+u-.06,1.2,e+a/2+.08,c+u+.06,n-1.3,e+a/2+.16,Qt,"flr");for(let u=2.2;u<n-2.4;u+=1.1)r.box(c-1.5,u,e+a/2+.08,c+1.5,u+.08,e+a/2+.15,Qt,"ftd");i.push([c,2.4,e+a/2+2.6,12,9,3,.6])}for(let h of[-.72,-.26,.26,.72]){let c=t+h*s,u=25;r.box(c-1.5,n,e-2.4,c+1.5,n+1.6,e+.6,o),r.tube([c,n+1.6,e-.9],[c,u,e-.9],1.25,.86,o,14);for(let d of[u-2.4,u-1.4])r.tube([c,d,e-.9],[c,d+.5,e-.9],.98,.98,Ue(.95,.8,.7),14);r.tube([c,u,e-.9],[c,u+.5,e-.9],1.08,1.02,o,14),r.tube([c,u+.46,e-.9],[c,u+.5,e-.9],.8,.8,se([1,.36,.08],4),12,!0),i.push([c,u+1.6,e-.2,9,7,2.2,.5])}}};function hx(r,t,e,i,n){let s=gi,a=14;for(let o=0;o<a;o++){let l=o/a*Math.PI*2,h=(o+1)/a*Math.PI*2,c=u=>[t+Math.cos(u)*.92,e+Math.sin(u)*1.05*(Math.sin(u)<0?1.15:1),i];r.quad([t,e,i+.3],c(l),c(h),[t,e,i+.3],[0,0,1],s)}for(let o of[-1,1])r.box(t+o*.36-.17,e+.18,i+.22,t+o*.36+.17,e+.36,i+.32,se([1,.5,.2],2.4),"f");for(let o=0;o<6;o++){let l=-.5+o/5;r.box(t+l*.9-.1,e-.45+(n>0?1:-1)*(l*l*1.2-.15),i+.2,t+l*.9+.1,e-.28+(n>0?1:-1)*(l*l*1.2-.15),i+.32,se([1,.5,.2],2.4),"f")}}function mf(r,t,e,i,n){let s=se([.9,1,.84],2),a=24;for(let o=0;o<a;o++){let l=o/a*Math.PI*2,h=(o+1)/a*Math.PI*2;r.quad([t,e,i],[t+Math.cos(l)*n,e+Math.sin(l)*n,i],[t+Math.cos(h)*n,e+Math.sin(h)*n,i],[t,e,i],[0,0,1],s),r.quad([t+Math.cos(l)*n,e+Math.sin(l)*n,i+.1],[t+Math.cos(l)*n*1.12,e+Math.sin(l)*n*1.12,i+.1],[t+Math.cos(h)*n*1.12,e+Math.sin(h)*n*1.12,i+.1],[t+Math.cos(h)*n,e+Math.sin(h)*n,i+.1],[0,0,1],Qt)}for(let o=0;o<12;o++){let l=o/12*Math.PI*2,h=Math.sin(l),c=Math.cos(l);r.tube([t+h*n*.8,e+c*n*.8,i+.06],[t+h*n*.94,e+c*n*.94,i+.06],.06,.06,Qt,4)}r.tube([t,e,i+.1],[t+Math.sin(.92)*n*.5,e+Math.cos(.92)*n*.5,i+.1],.12,.06,Qt,5),r.tube([t,e,i+.12],[t-n*.76,e,i+.12],.09,.05,Qt,5)}var ml=class{constructor(t){this.group=new ae;let e=new Dr(1,.06,1,20,1,!0);e.translate(0,.5,0),this.material=i=>new Wt({glslVersion:Jt,transparent:!0,depthWrite:!1,side:Re,blending:fn,uniforms:{uTint:{value:new C(...i)}},vertexShader:Ct+"out vec3 vN, vV; out float vA; void main() { vec4 w = modelMatrix * vec4(position, 1.); vA = position.y; vN = unit(mat3(modelMatrix) * vec3(normal.x, 0., normal.z)); vV = unit(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Ct+"in vec3 vN, vV; in float vA; out vec4 o; uniform vec3 uTint; void main() { float k = raise(abs(dot(unit(vN), unit(vV))), 1.6); o = vec4(uTint * k * raise(1. - vA, 1.7), 1.); }"}),this.cone=e,this.list=[]}clear(){this.group.clear(),this.list=[]}add(t,e,i,n,s,a,o){let l=new It(this.cone,this.material(a));l.position.set(t,e,i),l.scale.set(s,n,s),l.frustumCulled=!1,l.userData.caster=!1,this.group.add(l),this.list.push({m:l,move:o})}update(t){for(let{m:e,move:i}of this.list)i(e,t)}};var vl=L.W,rt=Ee,cx=6,ux=16,_i=(r,t,e=0)=>{let i=Math.imul(r*374761393+t*668265263+e*1274126177|0,1103515245);return i^=i>>>13,i=Math.imul(i,1540483477),((i^i>>>15)>>>0)/4294967296},hi=r=>r===L.STREET||r===L.ARCADE||r===L.STOP||r===L.GATE||r===L.FERRY||r===L.BRIDGE,Mf=[[1,.075,.2],[1,.5,.045],[.09,.42,1],[1,.16,.62],[1,.26,.04],[.1,.95,.62],[.52,.13,1]],qe=r=>Mf[r],xl=class{constructor(t,e){this.shared=t,this.quality=e,this.group=new ae,this.solid=Jn(t),this.ground=cf(t),this.inside=uf(t),this.lamps=[],this.beams=new ml(t)}tile(t,e){return t<0||e<0||t>=this.wide||e>=this.tall?-1:this.city.tiles[e*vl+t]}lay(){let t=this.pad=12;this.edges=[0];let e=n=>{if(n<0||n>=this.tall)return 6;let s=0;for(let a=0;a<this.wide;a++)hi(this.tile(a,n))&&s++;return s>this.wide*.4?8.6:this.tile(0,n)===L.WATER?7:n===this.tall-1?6.4:5};for(let n=-t;n<this.tall+t;n++)this.edges.push(this.edges.at(-1)+e(n));let i=this.edges[t];this.edges=this.edges.map(n=>n-i),this.length=this.edges[t+this.tall]}at(t){let e=t+this.pad,i=Math.max(0,Math.min(this.edges.length-2,Math.floor(e)));return this.edges[i]+(this.edges[i+1]-this.edges[i])*(e-i)}tileAt(t){let e=this.edges,i=0;for(;i<e.length-2&&e[i+1]<=t+1e-4;)i++;return i-this.pad+(t-e[i])/(e[i+1]-e[i])}deep(t){return this.edges[t+this.pad+1]-this.edges[t+this.pad]}yard(t,e){if(this.city.district!==3||this.city.mode===3||this.tile(t,e)!==L.WALL||e<1||e>=this.tall-1||t<1||t>=this.wide-1)return!1;for(let i=-1;i<2;i++)for(let n=-1;n<2;n++)if(hi(this.tile(t+i,e+n))||this.tile(t+i,e+n)===L.SHOP)return!1;return!0}tracks(t,e){let i=t*rt,n=this.at(e),s=this.deep(e),a=this.walls.frame(),o=_i(t,e,61),l={...Tt,tint:[.8,.8,.86],rough:.35};this.floor.frame().quad([i,0,n+s],[i+rt,0,n+s],[i+rt,0,n],[i,0,n],[0,1,0],{layer:V.tar,tint:[.9,.84,.86],scale:.2});for(let h of s>7?[1.6,4.4,7.2]:[1.3,3.8]){for(let c=0;c<7;c++)a.box(i+c*rt/7+.1,0,n+h-.85,i+c*rt/7+.5,.08,n+h+.85,{layer:V.wood,tint:[.42,.36,.36],scale:.5},"fblrt");for(let c of[-.52,.52])a.box(i,.08,n+h+c-.05,i+rt,.2,n+h+c+.05,l,"fbt")}if(o<.34){let h=n+1.3,c={layer:o<.17?V.wood:V.tin,tint:o<.1?[.75,.34,.28]:o<.22?[.42,.5,.5]:[.62,.5,.34],scale:.3};a.box(i+.3,.55,h-.85,i+5.2,2.5,h+.85,c),a.box(i+.2,2.5,h-.95,i+5.3,2.62,h+.95,{layer:V.tin,tint:[.5,.46,.5],metal:.4,scale:.4},"fblrt");for(let u of[1.2,4.3])a.tube([i+u,.4,h-.7],[i+u,.4,h+.7],.3,.3,Tt,9)}if(o>.62){let h=i+5.3,c=n+s*.52,u=o>.84?[.12,1,.5]:[1,.12,.08];a.tube([h,0,c],[h,3,c],.06,.05,Tt,5),a.box(h-.2,2.5,c-.12,h+.2,3.3,c+.1,Tt),a.box(h-.1,2.95,c+.1,h+.1,3.15,c+.16,{layer:V.plaster,tint:u,glow:5},"f"),this.lamps.push([h,2.6,c+.8,7,...u.map(d=>d*1.8)])}if(o>.44&&o<.62){let h=i+3,c=n+s*.5;a.tube([h,0,c],[h,4.4,c],.08,.05,Tt,6),a.box(h-.7,4.3,c-.1,h+.7,4.4,c+.1,Tt);for(let u of[-.6,.6])a.box(h+u-.14,4.08,c-.14,h+u+.14,4.3,c+.14,{layer:V.plaster,tint:[.8,.9,1],glow:3},"fblrd");this.lamps.push([h,4,c,11,1.5,1.7,2.1])}}bare(t){return Math.abs((t+.5)*rt-this.shopX)<9.1}height(t,e){let i=this.tile(t,e);return hi(i)||i===L.WATER||this.yard(t,e)?0:this.heights.get(t+","+e)??0}build(t){this.city=t,this.wide=t.wide,this.tall=t.tall,this.group.traverse(c=>c.geometry?.dispose()),this.group.clear(),this.lamps=[],this.shops=[],this.beams.clear(),this.group.add(this.beams.group),this.lay();let e=1;for(let c=0;c<this.tall;c++)for(let u=0;u<this.wide;u++)hi(this.tile(u,c))&&(e=Math.max(e,c));this.near=this.at(e+1)+1.2,this.far=this.at(1)-5.5;let i=[];for(let c=0;c<this.wide;c++)this.tile(c,this.tall-1)===L.SHOP&&i.push(c);this.shopX=(i[0]+i.at(-1)+1)/2*rt,this.shopZ=this.at(this.tall-1)+2.6,this.roofY=4.2,this.shopHalf=i.length*rt/2,this.plan();let n=this.walls=new he,s=this.floor=new he;for(let c=0;c<this.tall;c++)for(let u=0;u<this.wide;u++){let d=this.tile(u,c);hi(d)?this.pavement(u,c,d):d===L.WATER?this.canal(u,c):this.yard(u,c)?this.tracks(u,c):this.building(u,c,d)}this.roofs(),this.fronts(),this.landmark(),this.beyond();let a=(c,u,d)=>{if(c.empty)return null;let p=new It(c.geometry(),u);return p.userData.caster=d,p.matrixAutoUpdate=!1,this.group.add(p),p};a(n,this.solid,!0),this.floorMesh=a(s,this.ground,!1);let o=this.floorMesh.geometry,l=o.attributes.position,h=new Float32Array(l.count*2);for(let c=0;c<l.count;c++)h[c*2]=l.getX(c)/rt,h[c*2+1]=this.tileAt(l.getZ(c));return o.setAttribute("aTile",new Lt(h,2)),this.heightMap()}plan(){this.heights=new Map,this.kinds=new Map;let t=this.city,e=new Map;for(let i=0;i<t.hook_count;i++)t.hooks[i].kind!==L.POST&&e.set(t.hooks[i].house,i);for(let i=0;i<this.tall;i++)for(let n=0;n<this.wide;n++){let s=this.tile(n,i);if(hi(s)||s===L.WATER)continue;let a=hi(this.tile(n,i-1)),o=Math.floor(n/2),l=_i(o,i,1),h=a?2.7+l*.5:5+l*2.4;i===0&&(h=5.6+l*2.6),i>=this.tall-1&&(h=2.4+l*.5),s===L.SHOP&&(h=this.bare(n)?4.2:2.9);let c=e.get(i*vl+n);c!==void 0&&t.hooks[c].face===0&&(h=a?3.9:7.6),c!==void 0&&t.hooks[c].kind===L.THEATRE&&(h=a?5:9.2),t.district===6&&t.mode!==3&&n>7&&n<13&&i>2&&i<6&&(h=7.6),this.heights.set(n+","+i,h)}}heightMap(){let e=ux,i=Math.ceil((this.wide*rt+e*2)/1),n=Math.ceil((this.length+e*2)/1),s=new Uint8Array(i*n),a=-this.pad;for(let l=0;l<n;l++){let h=(l+.5)*1-e;for(;this.edges[a+this.pad+1]<h;)a++;for(let c=0;c<i;c++){let u=Math.floor(((c+.5)*1-e)/rt);s[l*i+c]=Math.min(255,(this.tile(u,a)>=0?this.height(u,a):6)/20*255)}}this.heightTexture?.dispose();let o=this.heightTexture=new xi(s,i,n,ir,Ne);return o.unpackAlignment=1,o.magFilter=o.minFilter=pe,o.needsUpdate=!0,{texture:o,x:-e,z:-e,wide:i*1,tall:n*1}}pavement(t,e,i){if(i===L.BRIDGE)return this.canal(t,e,!0);let n=this.floor.frame(),s=t*rt,a=this.at(e),o=this.deep(e),l=(x,E)=>{let P=this.tile(t+x,e+E);return P!==-1&&!hi(P)&&P!==L.WATER},h=l(0,-1),c=l(0,1),u=l(-1,0),d=l(1,0),p=(x,E)=>x&&E?.45:x||E?.6:1,f=i===L.ARCADE?{layer:V.sidewalk,tint:[.72,.68,.66],scale:.22}:{layer:V.asphalt,scale:.115};n.quad([s,0,a+o],[s+rt,0,a+o],[s+rt,0,a],[s,0,a],[0,1,0],f,null,[p(c,u),p(c,d),p(h,d),p(h,u)].map(x=>.4+x*.6));let v=1.15,m=.13,g={layer:V.sidewalk,tint:[.85,.82,.86],scale:.24},M=(x,E,P,R)=>{let U=[.55,.55,.55,.55];n.quad([x,m,R],[P,m,R],[P,m,E],[x,m,E],[0,1,0],g,null,P-x>R-E?E===a?[.95,.95,.5,.5]:[.5,.5,.95,.95]:x===s?[.5,.95,.95,.5]:[.95,.5,.5,.95]),this.walls.frame().box(x,0,E,P,m,R,{layer:V.sidewalk,tint:[.6,.58,.62],scale:.24},"fblr")};h&&M(s,a,s+rt,a+v),c&&M(s,a+o-v,s+rt,a+o),u&&M(s,a+(h?v:0),s+v,a+o-(c?v:0)),d&&M(s+rt-v,a+(h?v:0),s+rt,a+o-(c?v:0)),i===L.ARCADE&&this.arcade(s,a,t,o);let y=_i(t,e,5),_=this.walls.frame();y<.3&&i===L.STREET&&_.tube([s+2.2+y*4,0,a+3+y],[s+2.2+y*4,.035,a+3+y],.48,.46,{layer:V.tin,tint:[.35,.34,.36],metal:.8,rough:.8},14,!0),y>.56&&(h||c)&&t%2===0&&vf(_,yn(this.city,t,e),s+.5,h?a+v-.1:a+o-v+.1,!h,this.lamps);let T=yn(this.city,t,e),b=T.lamp==="paper"?2:T.lamp==="globes"?3:0;b&&i===L.STREET&&t%b===1&&e>0&&this.tile(t,e-1)!==-1&&!hi(this.tile(t,e-1))&&!hi(this.tile(t,e+1))&&yf(_,T,s,a+.1,s+1.5,a+o-.1,5.6,this.lamps,y),i===L.STOP&&this.stop(s,a,o),i===L.FERRY&&this.pier(s,a,t,o)}arcade(t,e,i,n){let s=this.walls.frame();for(let a of[0,rt/2,rt])s.box(t+a-.05,4,e,t+a+.05,4.14,e+n,Tt,"lrtd");for(let a of[.15,n-.15])s.box(t,4,e+a-.06,t+rt,4.18,e+a+.06,Tt);for(let[a,o]of[[.2,.25],[.2,n-.25]])i%2===0&&s.tube([t+a,0,e+o],[t+a,4,e+o],.09,.07,{...Tt,tint:[.22,.28,.3]},8);for(let a=0;a<3;a++){let o=t+1+a*2;s.box(o-.12,3.45,e+n/2-.12,o+.12,3.72,e+n/2+.12,{layer:V.plaster,tint:[1,.5,.22],glow:1.6},"fblrd"),s.box(o-.01,3.72,e+n/2-.01,o+.01,4,e+n/2+.01,Tt)}this.lamps.push([t+rt/2,3.5,e+n/2,7,1.5,.7,.3])}stop(t,e,i){let n=this.walls.frame();n.box(t+.4,0,e+.3,t+.55,5.2,e+.45,Tt),n.box(t+rt-.55,0,e+.3,t+rt-.4,5.2,e+.45,Tt),n.box(t,5.1,e+.1,t+rt,5.25,e+2.6,{layer:V.tin,tint:[.5,.42,.34],metal:.5,scale:.3}),n.box(t+1.4,.5,e+.5,t+rt-1.4,.6,e+1,{layer:V.wood,scale:.5}),n.box(t+1.2,4.86,e+2.4,t+rt-1.2,5.06,e+2.5,{layer:V.plaster,tint:[1,.72,.3],glow:1.9},"fd"),this.lamps.push([t+rt/2,4.6,e+2.2,9,2.4,1.5,.6])}pier(t,e,i,n){let s=this.walls.frame(),a=i===0?-1:1,o=i===0?t-5:t+rt;s.box(o,-.25,e+1,o+5,.02,e+n-1,{layer:V.wood,tint:[.6,.5,.45],scale:.3});for(let l of[.3,2.5,4.7])for(let h of[1.1,n-1.1])s.tube([o+l,-1.6,e+h],[o+l,.7,e+h],.14,.12,{layer:V.wood,tint:[.4,.34,.3],scale:.6},7,!0);this.lamps.push([o+(a<0?.5:4.5),1.6,e+1.2,8,2.2,1.1,.4])}canal(t,e,i){let n=this.floor.frame(),s=t*rt,a=this.at(e),o=this.deep(e);n.quad([s,-1.1,a+o],[s+rt,-1.1,a+o],[s+rt,-1.1,a],[s,-1.1,a],[0,1,0],{layer:V.tar,glow:1});let l=this.walls.frame(),h={layer:V.brick,tint:[.55,.52,.56],scale:.36};this.tile(t,e-1)!==L.WATER&&this.tile(t,e-1)!==L.BRIDGE&&(l.quad([s,-1.6,a],[s+rt,-1.6,a],[s+rt,0,a],[s,0,a],[0,0,1],h),i||this.railing(s,a-.15,s+rt,a-.15)),this.tile(t,e+1)!==L.WATER&&this.tile(t,e+1)!==L.BRIDGE&&(l.quad([s+rt,-1.6,a+o],[s,-1.6,a+o],[s,0,a+o],[s+rt,0,a+o],[0,0,-1],h),i||this.railing(s,a+o+.15,s+rt,a+o+.15))}railing(t,e,i,n){let s=this.walls.frame();for(let a of[.55,1])s.tube([t,a,e],[i,a,n],.04,.04,Tt,5);for(let a=0;a<=3;a++)s.tube([t+(i-t)*a/3,0,e],[t+(i-t)*a/3,1.05,e],.05,.05,Tt,5)}building(t,e,i){let n=t*rt,s=this.at(e),a=this.deep(e),o=this.height(t,e),l=this.walls.frame(),h=Math.floor(t/2),c=_i(h,e,2),u=_i(t,e,3),d=yn(this.city,t,e),p=this.skin(t,e),f=i===L.SHOP&&this.bare(t),v=[[0,1,0,n,s+a],[0,-1,Math.PI,n+rt,s],[1,0,Math.PI/2,n+rt,s+a],[-1,0,-Math.PI/2,n,s]];for(let[m,g,M,y,_]of v){let T=this.height(t+m,e+g),b=this.tile(t+m,e+g);if(T>=o)continue;let x=b===-1?0:T;l.frame(y,0,_,M,m?a/rt:1),l.quad([0,x,0],[rt,x,0],[rt,o,0],[0,o,0],[0,0,1],p,null,[.5,.5,1,1]),f&&(l.quad([0,o,0],[rt,o,0],[rt,o+.55,0],[0,o+.55,0],[0,0,1],p),l.quad([rt,o,-.32],[0,o,-.32],[0,o+.55,-.32],[rt,o+.55,-.32],[0,0,-1],p,null,[.5,.5,.9,.9]),l.box(-.05,o+.55,-.4,rt+.05,o+.55+.14,.1,{layer:V.sidewalk,tint:[.5,.46,.52],scale:.3},"fblrtd")),this.pane=d.window,hi(b)&&i!==L.HOUSE?this.sideWall(l,o,u,g===1):hi(b)&&g!==1?this.sideWall(l,o,u,!1):o-x>2.6&&_i(t,e,m*3+g+9)>.5&&this.windowAt(l,1.4,x+1.1,_i(t,e,31+m)*.98+.01)}l.frame(),f&&l.quad([n,o,s+a],[n+rt,o,s+a],[n+rt,o,s],[n,o,s],[0,1,0],{layer:V.tar,scale:.16,tint:[.95,.92,1.05],shift:u})}skin(t,e){let i=yn(this.city,t,e).walls,n=Math.floor(t/2);return{...i[Math.floor(_i(n,e,7)*i.length)],shift:_i(n,e,9)*3}}roofs(){let t=this.walls;for(let e=0;e<this.tall;e++)for(let i=0;i<this.wide;){let n=this.height(i,e),s=this.tile(i,e),a=yn(this.city,i,e),o=i+1,l=h=>this.tile(h,e)===L.SHOP&&this.bare(h);if(n>0&&!l(i)){for(;o<this.wide&&o-i<4&&!l(o)&&Math.abs(this.height(o,e)-n)<.001&&yn(this.city,o,e)===a;)o++;gl(t,a,i*rt,n,this.at(e),(o-i)*rt,this.deep(e),_i(i,e,23),this.skin(i,e))}i=o}}landmark(){let t=this.city,e=this.walls,i=o=>this.at(o);if(t.mode===3)return;let n=(o,l,h,c,u,...d)=>{let p=[];e.root(l,h,c,u),_f[o](e,0,0,p,...d),e.unroot();for(let f of p)this.lamps.push([l+f[0]*u,h+f[1]*u,c+f[2]*u,f[3]*Math.max(.8,u),...f.slice(4).map(v=>v*u)])},s=(o,l,h,c,u,d,p)=>this.beams.add(o,l,h,c,u,d,p),a=this.shops.find(o=>o.theatre&&Math.abs(o.x/rt-9.5)<1);if(t.district===0&&n("mast",6.5*rt,1,i(1)+1,.64),t.district===1&&n("hall",7.5*rt,.3,i(1)-.5,.74),t.district===2&&a){n("palace",a.x,0,a.z,1,a.H);for(let o of[-1,1])s(a.x+o*7,a.H+7,a.z-4,46,5,[.34,.27,.17],(l,h)=>l.rotation.set(-.35+Math.sin(h*.21+o)*.22,0,-o*.28+Math.sin(h*.16+o*2)*.42))}if(t.district===3&&n("station",7.2*rt,0,i(1)-.5,.66),t.district===4){let o=17.9*rt,l=i(1)-1;n("harbour",o,0,l,.74);for(let h of[0,Math.PI])s(o,16.3,l,74,6,[.2,.27,.34],(c,u)=>{c.rotation.order="YXZ",c.rotation.set(Math.PI/2-.02,u*.32+h,0)})}if(t.district===5&&n("tower",11*rt,0,i(1)-2.5,.66),t.district===6){let o=i(3),l=i(6);n("power",10.5*rt,0,(o+l)/2,1,7.6,14.6,l-o)}t.district===7&&(n("mast",9.5*rt,1,i(1),.6),n("hall",17.5*rt,.3,i(1)-.5,.6),n("station",2*rt,0,i(1)-1.5,.5))}windowAt(t,e,i,n,s=1.15,a=1.5){let o={layer:V.wood,tint:[.36,.33,.36],scale:.8},l=n?{layer:V.plaster,tint:n>.95?[.42,.62,1]:(this.pane??[1,.56,.24]).map((h,c)=>h*(c?.92+n*.16:1)),glow:-n,scale:.3}:{layer:V.tin,tint:[.1,.12,.17],rough:.22,scale:.05};t.quad([e,i,.015],[e+s,i,.015],[e+s,i+a,.015],[e,i+a,.015],[0,0,1],l),t.box(e-.08,i-.08,0,e,i+a+.08,.09,o),t.box(e+s,i-.08,0,e+s+.08,i+a+.08,.09,o),t.box(e,i+a,0,e+s,i+a+.09,.09,o),t.box(e+s/2-.025,i,0,e+s/2+.025,i+a,.05,o,"flr"),t.box(e,i+a*.55,0,e+s,i+a*.55+.05,.05,o,"ftd"),t.box(e-.16,i-.2,0,e+s+.16,i-.07,.2,{layer:V.sidewalk,tint:[.6,.56,.6],scale:.4})}sideWall(t,e,i,n){let s=a=>{let o=_i(Math.floor(i*997),a,4);return o>.86?0:.02+o*1.1};e>5&&(this.windowAt(t,1,3.5,s(1)),this.windowAt(t,3.7,3.5,s(2))),i<.4?(t.box(1.1,.1,0,3.9,2.7,.05,{layer:V.tin,tint:[.42,.4,.46],metal:.6,scale:.55},"f",.6),t.box(.95,2.7,0,4.05,3,.28,{layer:V.tin,tint:[.3,.28,.33],metal:.5},"fblrtd")):i<.7?(this.windowAt(t,1.1,1,s(3),1.3,1.4),this.windowAt(t,3.6,1,s(4),1.3,1.4)):(t.box(2.2,.1,0,3.4,2.4,.06,{layer:V.wood,tint:[.42,.3,.32],scale:.45},"f",.6),t.box(2.05,.1,0,2.2,2.55,.12,{layer:V.wood,tint:[.3,.26,.3]}),t.box(3.4,.1,0,3.55,2.55,.12,{layer:V.wood,tint:[.3,.26,.3]}),t.box(2.05,2.4,0,3.55,2.55,.14,{layer:V.wood,tint:[.3,.26,.3]})),t.tube([5.55,.1,.12],[5.55,e+.2,.12],.09,.09,{layer:V.tin,tint:[.4,.36,.38],metal:.7},6);for(let a of[1.4,3.4])a<e&&t.box(5.42,a,0,5.68,a+.1,.22,Tt);n&&i>.5&&(t.box(.3,e-1.2,0,1.2,e-.5,.5,{layer:V.tin,tint:[.6,.6,.62],metal:.5,scale:.8}),t.tube([.75,e-.85,.5],[.75,e-.85,.53],.28,.28,{...Tt,tint:[.1,.1,.1]},10,!0))}fronts(){let t=this.city,e=this.walls,i=[...Array(t.hook_count).keys()].sort((n,s)=>(t.hooks[n].kind===L.POST)-(t.hooks[s].kind===L.POST));for(let n of i){let s=t.hooks[n],a=s.house%vl,o=Math.floor(s.house/vl);if(s.kind===L.POST){this.post(n,a,o);continue}let l=[0,Math.PI/2,-Math.PI/2][s.face],h=(a+.5)*rt+(s.face===1?rt/2:s.face===2?-rt/2:0),c=s.face===0?this.at(o+1):this.at(o+.5),u=this.height(a,o),d=s.kind===L.THEATRE?4.9:4.2,p=s.kind===L.THEATRE,f={h:n,x:h,z:c,angle:l,H:u,wide:d,tall:p?3.5:3.05,theatre:p,board:!1,face:s.face,house:[(a+.5)*rt,this.at(o+(s.face?.5:1))],y:0};e.frame(h,0,c,l);let v=d/2,m={layer:V.wood,tint:[.42,.3,.32],scale:.6},g={layer:V.sidewalk,tint:[.52,.47,.53],scale:.3};e.box(-v-.3,.1,0,-v,f.tall+.3,.3,m),e.box(v,.1,0,v+.3,f.tall+.3,.3,m),e.box(-v-.3,f.tall+.1,0,v+.3,f.tall+.62,.42,m,"fblrtd"),e.box(-v,.1,0,v,.42,.24,g),e.box(-v-.42,f.tall+.62,0,v+.42,f.tall+.74,.52,g,"fblrtd");for(let _ of[-1,1])e.box(_*(v+.15)-.05,2.05,.3,_*(v+.15)+.05,2.12,.62,Tt),e.box(_*(v+.15)-.02,1.95,.54,_*(v+.15)+.02,2.1,.58,Tt);let M=p?7:s.face===0?u>6?5.75:u+1.75:4.6,y=s.face>0&&[...Array(t.hook_count).keys()].some(_=>t.hooks[_].face&&t.hooks[_].face!==s.face&&t.hooks[_].kind!==L.POST&&t.hooks[_].house===s.house+(s.face===1?2:-2));if(f.size=y?2.15:void 0,f.sign=s.face===0?[h,M,c+.5]:[h+(s.face===1?1:-1)*(y?1.35:1.85),M+(y&&s.face===2?.9:0),c+.2],s.face===0&&u<=6){for(let _ of[-1.5,1.5])e.box(_-.06,u,.14,_+.06,u+3.5,.26,Tt),e.tube([_,u+2.6,.2],[_,u+.5,-1.6],.045,.045,Tt,5);for(let _ of[.35,3.4])e.box(-1.56,u+_,.15,1.56,u+_+.1,.25,Tt)}else if(s.face===0){for(let _ of[-1,1])for(let T of[-.7,.7])e.tube([_*1.2,M+T,0],[_*1.2,M+T,.42],.035,.035,Tt,5);e.box(-v-.3,u-.75,0,v+.3,u-.55,.16,g,"fblrtd")}else{let _=s.face===1?1:-1;e.frame(),e.box(Math.min(h,h+_*(y?2.6:3.6)),M+1.62,c+.05,Math.max(h,h+_*(y?2.6:3.6)),M+1.74,c+.17,Tt,"fblrtd"),e.tube([h,M+2.5,c+.11],[h+_*2.8,M+1.7,c+.11],.03,.03,Tt,4);for(let T of[.8,2.9])e.tube([h+_*T,M+1.62,c+.11],[h+_*T,M+1.2,c+.13],.02,.02,Tt,4)}p&&this.marquee(e.frame(h,0,c,l),f),f.hung=f.sign,this.shops.push(f),s.kind===L.BOARD&&this.lease(n,!0)}this.instances()}post(t,e,i){let n=this.walls.frame(),s=this.city.hooks[t],a=this.at(i)+.95,o=(u,d,p)=>[u,d*.74-p*.67],l=u=>{let[d,p]=o(u+.15,3.35,a);return Math.min(...this.shops.map(f=>{let[v,m]=o(...f.sign);return Math.hypot(d-v,(p-m)*1.1)}),9)},h=u=>{let d=Math.floor(u/rt);return hi(this.tile(d,i))&&d===Math.floor(s.x)||u%rt<.01&&hi(this.tile(d,i))&&hi(this.tile(d-1,i))},c=[0,2.2,-1.6,3,-3].map(u=>s.x*rt+u).filter(h).reduce((u,d)=>l(d)>l(u)+.3&&l(u)<3.1?d:u,s.x*rt);n.tube([c-1.2,0,a],[c-1.2,4.9,a],.11,.08,Tt,8),n.tube([c-1.2,0,a],[c-1.2,.5,a],.2,.15,Tt,8),n.box(c-1.25,4.75,a-.05,c+1.35,4.85,a+.05,Tt,"fblrtd"),n.tube([c-1.2,3.9,a],[c-.2,4.75,a],.035,.035,Tt,4);for(let u of[-.6,1])n.tube([c+u,4.75,a],[c+u,4.4,a+.02],.018,.018,Tt,4);this.shops.push({h:t,x:c,z:a,post:!0,angle:0,H:0,sign:[c+.15,3.35,a+.08]})}marquee(t,e){let i=e.wide/2+.5,n={layer:V.plaster,tint:[.85,.55,.25],metal:.5,scale:.3},s=e.tall+.8;t.box(-i,s,0,i,s+.75,1.9,{layer:V.plaster,tint:[.5,.1,.16],scale:.3},"fblrtd"),t.box(-i-.08,s+.75,0,i+.08,s+.9,2,n,"fblrtd"),t.box(-i-.08,s-.1,0,i+.08,s,2,n,"fblrtd");for(let a=0;a<=11;a++)t.box(-i+a*i/5.5-.06,s+.3,1.9,-i+a*i/5.5+.06,s+.42,2,{layer:V.plaster,tint:[1,.7,.3],glow:2.6},"f");for(let a of[-i+.2,i-.2])t.box(a-.25,.1,.2,a+.25,s,.6,n),t.box(a-.22,s+.9,0,a+.22,e.H+.8,.3,{layer:V.plaster,tint:[.42,.14,.2]}),t.box(a-.06,s+1.1,.3,a+.06,e.H+.5,.36,{layer:V.plaster,tint:[1,.24,.16],glow:1.5},"f");for(let a=0;a<4;a++)t.box(-1.9+a*.45,e.H+a*.42,-.5,1.9-a*.45,e.H+.42+a*.42,.25,a%2?n:{layer:V.plaster,tint:[.46,.3,.36]});this.lamps.push([e.x+Math.sin(e.angle)*2.4,s+.2,e.z+Math.cos(e.angle)*2.4,11,5,2.6,.9])}scaffold(){let t=new he,e=1.4,i={layer:V.tin,tint:[.7,.72,.78],metal:.7,scale:.4};for(let n of[-2.6,-.9,.9,2.6])t.box(n-.07,0,-.6,n+.07,e+4.1,-.46,i),t.tube([n,e+2.4,-.5],[n,0,-2.2],.05,.05,i,4);t.box(-3,e-.16,-.45,3,e,.12,i,"fblrtd"),t.box(-3,e+3.9,-.45,3,e+4.06,.12,i,"fblrtd");for(let n of[-2,0,2])t.box(n-.25,e+4.1,.5,n+.25,e+4.25,.9,i,"fblrtd");return t.geometry()}lease(t,e){let i=this.shops.find(n=>n.h===t);i&&(i.board=e,i.sign=e?[i.house[0],i.H+3.35,i.house[1]+.05]:i.hung,this.boarded=!0)}instances(){let t=this.shops.filter(y=>!y.post),e=t.length;this.fronted=t;let i=(y,_,T,b)=>new Xt().makeRotationY(y.angle).setPosition(y.x+_*Math.cos(y.angle)+b*Math.sin(y.angle),T,y.z-_*Math.sin(y.angle)+b*Math.cos(y.angle)),n=new pi;n.setAttribute("position",new Lt(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.shopData=new Ye(new Float32Array(e*4),4),this.shopData.setUsage(Zi),n.setAttribute("aShop",this.shopData),n.setAttribute("aSize",new Ye(new Float32Array(t.flatMap(y=>[y.wide,y.tall])),2)),this.rooms=new oi(n,this.inside,e);let s=new he;for(let y=0;y<13;y++){let _=y/13;s.quad([-.5,_,0],[.5,_,0],[.5,_+.058,.035],[-.5,_+.058,.035],[0,-.45,.9],{layer:V.tin,tint:[.62,.6,.7],metal:.55,scale:1.3}),s.quad([-.5,_+.058,.035],[.5,_+.058,.035],[.5,_+1/13,0],[-.5,_+1/13,0],[0,.6,.8],{layer:V.tin,tint:[.5,.48,.58],metal:.55,scale:1.3})}s.box(-.5,-.02,-.01,.5,.03,.06,{...Tt,tint:[.3,.3,.34]}),this.shutters=new oi(s.geometry(),this.solid,e);let a=new he,o=8;for(let y=0;y<o;y++){let _=-.5+y/o,T=_+1/o,b={layer:V.leather,tint:y%2?[.95,.9,.86]:[1,1,1],scale:.5},x=y%2?.55:1;b.tint=b.tint.map(E=>E*x*1.5),a.quad([_,0,.8],[T,0,.8],[T,.5,0],[_,.5,0],[0,.85,.53],b),a.quad([T,0,.8],[_,0,.8],[_,.5,0],[T,.5,0],[0,-.85,-.53],{...b,tint:b.tint.map(E=>E*.8)},null,[.8,.8,.5,.5]),a.quad([_,-.2,.82],[T,-.2,.82],[T,0,.8],[_,0,.8],[0,0,1],b)}this.awnings=new oi(a.geometry(),this.solid,e),this.awnings.instanceColor=new Ye(new Float32Array(e*3).fill(.15),3);let l=new he,h={layer:V.plaster,tint:[1,.66,.34],glow:2.4,scale:.5};l.tube([0,-.26,0],[0,-.1,0],.1,.24,h,10),l.tube([0,-.1,0],[0,.1,0],.24,.24,h,10),l.tube([0,.1,0],[0,.26,0],.24,.1,h,10,!0),this.lanterns=new oi(l.geometry(),this.solid,e*2),this.lanterns.instanceColor=new Ye(new Float32Array(e*6).fill(.1),3);let c=new he,u={layer:V.wood,tint:[.8,.6,.5],scale:.8};c.tube([0,.1,0],[0,.78,0],.05,.05,Tt,6),c.tube([0,.78,0],[0,.84,0],.44,.44,u,14,!0),c.tube([0,.1,0],[0,.14,0],.26,.22,Tt,10,!0);for(let y of[-1,1])c.tube([y*.78,.1,.1],[y*.78,.52,.1],.04,.04,Tt,5),c.tube([y*.78,.52,.1],[y*.78,.58,.1],.22,.22,u,10,!0);c.tube([0,.84,0],[0,.98,0],.035,.035,{layer:V.plaster,tint:[1,.7,.35],glow:3},6,!0),this.tables=new oi(c.geometry(),this.solid,e*2);let d=new he,p={layer:V.plaster,tint:[1,.6,.26],glow:1.15,scale:.4};for(let y of[-1.35,0,1.35]){d.quad([y-.42,0,.1],[y+.42,0,.1],[y+.42,1.25,.1],[y-.42,1.25,.1],[0,0,1],p);for(let _ of[-.42,0,.42])d.box(y+_-.03,0,.1,y+_+.03,1.25,.16,{layer:V.wood,tint:[.3,.22,.25]});d.box(y-.5,-.1,0,y+.5,0,.3,{layer:V.sidewalk,tint:[.6,.55,.6]}),d.box(y-.45,-.02,.16,y+.45,.16,.36,{layer:V.wood,tint:[.4,.28,.25]});for(let _=0;_<6;_++)d.box(y-.38+_*.14,.14,.18,y-.3+_*.14,.3+_*37%5*.03,.3,{layer:V.leather,tint:[.35,.95,.4],rough:1})}this.upstairs=new oi(d.geometry(),this.solid,e);let f=new he;for(let[y,_,T]of[[-1.9,-1.4,1],[1.8,-1.2,1.2],[.2,-2.8,.9]]){f.box(y-.4,0,_-.4,y+.4,.5,_+.4,{layer:V.wood,tint:[.5,.36,.3]}),f.tube([y,.5,_],[y,1.3*T,_],.06,.04,{layer:V.wood,tint:[.4,.3,.25]},5);for(let b=0;b<9;b++){let x=b*2.4,E=.34*T;f.tube([y+Math.cos(x)*E,1.1*T+b*.1,_+Math.sin(x)*E],[y+Math.cos(x)*E*.5,1.6*T+b*.1,_+Math.sin(x)*E*.5],.34*T,.08,{layer:V.leather,tint:[.3,.8,.36],rough:1.2},6,!0)}}for(let y=0;y<9;y++){let _=-2.6+y*.65;f.box(_-.07,2.35-Math.sin(y/8*3.14)*.35,-.55,_+.07,2.5-Math.sin(y/8*3.14)*.35,-.42,{layer:V.plaster,tint:[1,.7,.35],glow:2.6},"fblrt")}f.box(-2.7,0,-.55,-2.62,2.6,-.47,Tt),f.box(2.62,0,-.55,2.7,2.6,-.47,Tt),this.gardens=new oi(f.geometry(),this.solid,e),this.scaffolds=new oi(this.scaffold(),this.solid,8),this.boarded=!0;let v=new he,m={layer:V.tin,tint:[1,.72,.3],metal:.8,rough:.4};v.box(-1.75,.1,1,1.75,1.02,1.3,{layer:V.wood,tint:[.75,.32,.26],scale:.5}),v.box(-1.9,1.02,.9,1.9,1.12,1.5,{layer:V.wood,tint:[.95,.7,.5],scale:.6},"fblrtd"),v.tube([-1.2,1.12,1.2],[-1.2,1.26,1.2],.13,.03,m,10,!0);for(let y of[-.5,.2,.9])v.tube([y,1.12,1.2],[y,1.24,1.2],.13,.18,{layer:V.plaster,tint:[.9,.9,.85]},10),v.tube([y,1.22,1.2],[y,1.25,1.2],.15,.15,{layer:V.plaster,tint:[1,.6,.25],glow:1.2},10,!0);for(let y of[-1.6,1.6])v.tube([y,1.1,1],[y,2.2,1],.035,.035,m,6),v.tube([y,2,1],[y,2.2,1],.2,.06,{layer:V.plaster,tint:[1,.7,.34],glow:3.4},10);this.counters=new oi(v.geometry(),this.solid,e);let g=new he,M={layer:V.leather,tint:[.35,.5,.95],rough:.9,scale:.6};g.box(-1.9,.1,.75,1.9,.15,2.15,{layer:V.leather,tint:[.75,.2,.28],scale:.5},"fblrt"),g.box(-1.75,.15,.9,1.75,.165,2,{layer:V.leather,tint:[.95,.7,.4],scale:.5},"t");for(let y of[-1.15,1.15]){g.box(y-.5,.2,1.05,y+.5,.58,1.85,M,"fblrt"),g.box(y-.5,.58,1,y+.5,1.2,1.22,M,"fblrt");for(let _ of[-.5,.38])g.box(y+_,.55,1.05,y+_+.12,.8,1.8,{...M,tint:[.28,.4,.8]},"fblrt")}g.tube([0,.15,1.15],[0,1.9,1.15],.035,.03,m,6),g.tube([0,.15,1.15],[0,.2,1.15],.2,.18,m,10,!0),g.tube([0,1.75,1.15],[0,2.15,1.15],.36,.2,{layer:V.plaster,tint:[1,.62,.34],glow:2.8},12),this.lounges=new oi(g.geometry(),this.solid,e),t.forEach((y,_)=>{this.rooms.setMatrixAt(_,i(y,0,.42,.06)),this.awnings.setMatrixAt(_,i(y,0,y.tall+(y.theatre?-9:.02),.42).scale(new C(y.wide+.5,1,1)));for(let[T,b]of[-1,1].entries())this.lanterns.setMatrixAt(_*2+T,i(y,b*(y.wide/2+.15),1.72,.58));y.matrix=i});for(let y of[this.rooms,this.shutters,this.awnings,this.lanterns,this.tables,this.upstairs,this.gardens,this.counters,this.lounges,this.scaffolds])y.frustumCulled=!1,y.userData.caster=y===this.awnings||y===this.shutters,this.group.add(y);this.last=t.map(()=>""),this.colors=t.map(()=>[.12,.11,.14])}update(t,e,i,n){let s=new Xt().makeScale(0,0,0),a=this.shopData.array,o=!1;if(this.fronted.forEach((l,h)=>{let c=t.hooks[l.h],u=t.signs[l.h],d=c.kind===L.BOARD?0:c.open,p=c.trade,f=Math.max(1,t.call("seats",l.h)),v=Math.min(1,c.inside/Math.min(f,14));a[h*4]=d,a[h*4+1]=p,a[h*4+2]+=(v-a[h*4+2])*Math.min(1,e*2),a[h*4+3]=l.h*.618%1;let m=`${d.toFixed(2)} ${p} ${c.level} ${n} ${c.fit}`,g=p>0&&d>0?Mf[p-1].map(_=>.16+_*.75):[.12,.11,.14],M=this.colors[h];for(let _=0;_<3;_++)M[_]+=(g[_]-M[_])*Math.min(1,e*2);this.awnings.instanceColor.setXYZ(h,...M);let y=Math.max(.06,d);for(let _ of[0,1])this.lanterns.instanceColor.setXYZ(h*2+_,y,y,y);if(m!==this.last[h]){this.last[h]=m,o=!0;let _=1-d*.93;this.shutters.setMatrixAt(h,l.matrix(l,0,.42+l.tall*(1-_),.12).scale(new C(l.wide,l.tall*_,1)));for(let b of[0,1])this.tables.setMatrixAt(h*2+b,d>=1&&!l.theatre&&!c.fit&&(c.level>=2||n&&b===0)?l.matrix(l,b?1.35:-1.35,.04,1.65):s);this.counters.setMatrixAt(h,c.fit===1&&d>.5?l.matrix(l,0,0,0):s),this.lounges.setMatrixAt(h,c.fit===2&&d>.5?l.matrix(l,0,0,.5):s);let T=l.H>6?null:l.H+.2;this.upstairs.setMatrixAt(h,c.level>=3?T===null?l.matrix(l,0,5.9>l.H-1.4?l.H-1.75:5.9,.02).scale(new C(1,.8,1)):l.matrix(l,0,3,.02).scale(new C(1,.45,1)):s),this.gardens.setMatrixAt(h,c.level>=4?l.matrix(l,0,l.H,0):s)}if(d>.02){let _=Math.sin(l.angle),T=Math.cos(l.angle),b=d*(.75+.25*c.level)*5;i.add(l.x+_*1.4,1.5,l.z+T*1.4,9,b,b*.52,b*.2,2.4),c.level>=3&&i.add(l.x+_,l.H-.5,l.z+T,7,2.6,1.4,.55,2)}}),this.boarded){this.boarded=!1;let l=this.shops.filter(h=>h.board).slice(0,8);l.forEach((h,c)=>this.scaffolds.setMatrixAt(c,new Xt().setPosition(h.house[0],h.H,h.house[1]))),this.scaffolds.count=l.length,this.scaffolds.instanceMatrix.needsUpdate=!0}if(this.shopData.needsUpdate=!0,this.awnings.instanceColor.needsUpdate=this.lanterns.instanceColor.needsUpdate=!0,o)for(let l of[this.shutters,this.tables,this.upstairs,this.gardens,this.counters,this.lounges])l.instanceMatrix.needsUpdate=!0;for(let l of this.lamps)i.add(...l,2)}sea(t,e){let i=this.length,n={layer:V.brick,tint:[.55,.52,.56],scale:.36},s=-40*rt,a=(this.wide+40)*rt;for(let o=0;o<12;o++)for(let l=0;l<8;l++){let h=s+(a-s)*o/12,c=s+(a-s)*(o+1)/12,u=i+4+l*40;e.quad([h,-1.1,u+40],[c,-1.1,u+40],[c,-1.1,u],[h,-1.1,u],[0,1,0],{layer:V.tar,glow:1})}t.box(s,-2,i,a,.02,i+4,{layer:V.sidewalk,tint:[.6,.56,.62],scale:.24},"ft");for(let o=-8;o<this.wide+8;o++)if(t.tube([o*rt+1,0,i+3.5],[o*rt+1,.75,i+3.5],.2,.16,Tt,8,!0),o%3===0){let l=o*rt+4;t.tube([l,0,i+3],[l,3.6,i+3],.08,.05,Tt,6),t.box(l-.16,3.5,i+2.84,l+.16,3.9,i+3.16,{layer:V.plaster,tint:[1,.55,.2],glow:2.6},"fblr"),o>=0&&o<this.wide&&this.lamps.push([l,3.6,i+3,9,2.4,1.2,.4])}}beyond(){let t=this.walls.frame(),e=cx,i=this.floor.frame(),n=this.city.pylon_count>0;n&&this.sea(t,i);for(let s=-e-4;s<(n?this.tall:this.tall+3);s++)for(let a=-e-3;a<this.wide+e+3;a++){if(a>=0&&a<this.wide&&s>=0&&s<this.tall)continue;let o=a*rt,l=this.at(s),h=this.deep(s),c=s>=0&&s<this.tall?this.tile(a<0?0:this.wide-1,s):-1;if(c===L.WATER||c===L.FERRY){i.quad([o,-1.1,l+h],[o+rt,-1.1,l+h],[o+rt,-1.1,l],[o,-1.1,l],[0,1,0],{layer:V.tar,glow:1});continue}if(c===L.GATE||a>=-1&&a<=this.wide&&c!==-1&&hi(c)){i.quad([o,0,l+h],[o+rt,0,l+h],[o+rt,0,l],[o,0,l],[0,1,0],{layer:V.asphalt,scale:.115});continue}let u=s<0?-s:0,d=_i(a>>1,s,41),p=_i(a,s,42);if(p<.12&&u>1)continue;let f=u?5+d*5+Math.min(u,7)*d*2.4:s>=this.tall?1.6+d*1.4:4+d*4;u>3&&d>.8&&(f+=9);let v=Math.max(0,Math.min(this.wide-1,a)),m=Math.max(0,Math.min(this.tall-1,s)),g=yn(this.city,v,m),M=g.walls[Math.floor(d*2.99)],y={...M,tint:M.tint.map(_=>_*.72),shift:d*5};if(t.quad([o,0,l+h],[o+rt,0,l+h],[o+rt,f,l+h],[o,f,l+h],[0,0,1],y,null,[.35,.35,1,1]),t.quad([o,0,l],[o,0,l+h],[o,f,l+h],[o,f,l],[-1,0,0],y,null,[.35,.35,1,1]),t.quad([o+rt,0,l+h],[o+rt,0,l],[o+rt,f,l],[o+rt,f,l+h],[1,0,0],y,null,[.35,.35,1,1]),gl(t,g,o,f,l,rt,h,p,y),u)for(let _=1.6;_<f-1.4;_+=2.5)for(let T of[.9,3.6]){let b=_i(a*7+T,s,Math.round(_*3))>.93;t.quad([o+T,_,l+h+.03],[o+T+1.3,_,l+h+.03],[o+T+1.3,_+1.4,l+h+.03],[o+T,_+1.4,l+h+.03],[0,0,1],b?{layer:V.plaster,tint:g.window,glow:.8}:{layer:V.tin,tint:[.09,.1,.15],rough:.3,scale:.05})}}}},Tt={layer:V.tar,tint:[.42,.4,.46],metal:.7,rough:.62,scale:.6};var Tc=96,Ln=8,bf=190,dx=`
uniform highp sampler2D uStrokes;
vec2 dotAt(float row, float i) { i = clamp(i, 0., 63.); float lo = floor(i); vec2 a = texelFetch(uStrokes, ivec2(int(lo), int(row)), 0).xy, b = texelFetch(uStrokes, ivec2(int(min(lo + 1., 63.)), int(row)), 0).xy; return mix(a, b, i - lo); }
void bendTube(float row, float along, float turn, float radius, float offset, out vec3 p, out vec3 n) {
  float i = along * 63.;
  vec2 a = dotAt(row, i - .8), b = dotAt(row, i + .8), c = dotAt(row, i);
  c = c * .5 + (a + b) * .25;
  vec2 t = unit(b - a + 1e-6); vec2 s = vec2(-t.y, t.x);
  n = vec3(s * cos(turn), sin(turn));
  // Closed at both ends.
  p = vec3(c + s * offset, 0.) + n * radius * step(.001, along) * step(along, .999);
}`;function fx(){let r=[],t=[];for(let e=0;e<=Tc;e++)for(let i=0;i<Ln;i++)r.push(e/Tc,i/Ln*Math.PI*2,0);for(let e=0;e<Tc;e++)for(let i=0;i<Ln;i++){let n=e*Ln+i,s=e*Ln+(i+1)%Ln;t.push(n,s,n+Ln,s,s+Ln,n+Ln)}return[new Float32Array(r),t]}var yl=class{constructor(t){this.strokes=new xi(new Float32Array(4224*2),64,66,mn,Ke),this.strokes.needsUpdate=!0;let[e,i]=fx(),n=this.geometry=new pi;n.setAttribute("position",new Lt(e,3)),n.setIndex(i);let s=(a,o)=>{let l=new Ye(new Float32Array(bf*o),o);return l.setUsage(Zi),n.setAttribute(a,l),l};this.where=s("aWhere",4),this.what=s("aWhat",4),this.gas=s("aGas",4),this.material=new Wt({glslVersion:Jt,uniforms:{...t,uStrokes:{value:this.strokes}},vertexShader:Ct+dx+`
        in vec4 aWhere, aWhat, aGas; out vec3 vP, vN; flat out vec3 vGas; out float vLit; out float vAlong;
        void main() {
          vec3 p, n; bendTube(aWhat.x, position.x, position.y, aWhat.w / max(aWhere.w, 1e-3), aWhat.z, p, n);
          // The last stretch at each end is painted black where the electrodes sit.
          float tip = min(position.x, 1. - position.x) * 63.;
          vLit = aWhat.y * ramp(.25, .8, tip);
          p *= aWhere.w; float s = sin(aGas.w), c = cos(aGas.w); p.xz = vec2(p.x * c + p.z * s, -p.x * s + p.z * c); n.xz = vec2(n.x * c + n.z * s, -n.x * s + n.z * c);
          vec4 w = modelMatrix * vec4(p + aWhere.xyz, 1.); vP = w.xyz; vN = n; vGas = aGas.rgb; vAlong = position.x;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:Ct+"precision highp float;"+we+De+ti+or+`
        in vec3 vP, vN; flat in vec3 vGas; in float vLit; in float vAlong; out vec4 o; uniform float uClip;
        void main() { if (uClip > .5 && vP.y < 0.) discard; vec3 v = unit(cameraPosition - vP), n = unit(vN), rgb, dir; readField(vP + v, rgb, dir); o = vec4(fogged(tube(n, v, vGas, vLit, rgb), vP), 1.); }`}),this.mesh=new It(n,this.material),this.mesh.frustumCulled=!1,this.boards=new oi(new ms(5.7,3.8),new Wt({glslVersion:Jt,uniforms:t,vertexShader:Ct+"in vec3 instanceColorX; out vec3 vP; out vec2 vU; flat out float vG; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.); vP = w.xyz; vU = uv; vG = instanceColorX.x; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Ct+"precision highp float;"+we+De+ti+"in vec3 vP; in vec2 vU; flat in float vG; out vec4 o; void main() { float bar = .97 + .03 * step(.5, fract(vU.y * 60.)); vec2 e = ramp(vec2(0.), vec2(.02), vU) * ramp(vec2(0.), vec2(.02), 1. - vU); vec3 c = vec3(.80, .93, 1.12) * 1.9 * vG * bar * (.75 + .25 * vU.y) + vec3(.03, .035, .05); o = vec4(fogged(c * mix(.3, 1., e.x * e.y), vP), 1.); }"}),8),this.grip=new Ye(new Float32Array(24),3),this.boards.geometry.setAttribute("instanceColorX",this.grip),this.boards.count=0,this.boards.frustumCulled=!1,this.group=new ae,this.group.add(this.mesh,this.boards),this.tubes=0}syncStrokes(t){this.strokes.image.data.set(t.strokes),this.strokes.needsUpdate=!0}begin(){this.tubes=0,this.boardCount=0}put(t,e,i,n,s,a,o,l,h=0,c=1){let u=typeof a=="number"?qe(a):a;for(let d=0;d<l&&this.tubes<bf;d++){let p=this.tubes++;this.where.setXYZW(p,e,i,n,s),this.what.setXYZW(p,t,o,d*.062*(d===2?-1:1)/(d===2?2:1)*(d===2?2:1),(d?.055:.085)*c),this.gas.setXYZW(p,u[0],u[1],u[2],h)}}update(t,e,i,n){this.begin();let s=n.layers,a=n.big;for(let o of e.shops){let l=t.signs[o.h],h=t.hooks[o.h];if(!l.on||n.hide===o.h)continue;let[c,u,d]=o.sign;if(h.kind===L.BOARD){let y=this.boardCount++,_=l.lit;this.boards.setMatrixAt(y,new Xt().setPosition(c,u,d)),this.grip.setXYZ(y,_,_,_),i.add(c,u-.5,d+2,19,22*_,26*_,32*_,6);continue}let p=(o.size??(o.post?2.1:o.theatre?3.4:2.9))*a,f=l.lit*n.wake(o.h,l);n.chase&&(f*=n.chase(o.h,t));let v=a>1?(a-1)*p*.28:0;this.put(o.h,c,u+v,d,p,l.gas,f,o.post?Math.min(s,2):s);let m=qe(l.gas),g=l.gas===L.GOLD||l.gas===L.EMBER||l.gas===L.TIDE||l.gas===L.VIOLET,M=(g?1:1-t.fog*.45)*f*(o.post?15:21)*(a>1?1.9:1);i.add(c,u+v,d+.9,(o.post?13:16)*(a>1?1.35:1),m[0]*M,m[1]*M,m[2]*M,3)}this.finish()}finish(){this.geometry.instanceCount=this.tubes;for(let t of[this.where,this.what,this.gas,this.grip])t.needsUpdate=!0;this.boards.count=this.boardCount,this.boards.instanceMatrix.needsUpdate=!0}};var Rc=[[1,.16,.34],[1,.6,.1],[.16,.5,1]],px=[[.62,.52,.4],[.18,.22,.36],[.5,.3,.16],[.36,.16,.24],[.32,.36,.34],[.72,.64,.56],[.14,.13,.18],[.22,.34,.36],[.58,.4,.14],[.42,.38,.5]],mx=[[.86,.62,.48],[.62,.4,.27],[.36,.21,.14],[.95,.73,.6],[.48,.3,.2]],gx=[[.07,.05,.05],[.24,.12,.06],[.42,.24,.1],[.55,.53,.52],[.3,.08,.05]],Sf=0,wf=1,vx=2,xx=3,yx=4,_x=5,Mx=6,bx=7,Ef=160,Ac=class{constructor(){this.p=[],this.n=[],this.a=[],this.i=[]}turn(t,e,i,n,s=0,a=0,o=0,l=0){let h=this.p.length/3;t.forEach(([u,d,p=d,f=0],v)=>{let m=t[Math.max(0,v-1)],g=t[Math.min(t.length-1,v+1)],M=(m[1]-g[1])/Math.max(.001,Math.abs(g[0]-m[0]))*Math.sign(g[0]-m[0]||1);for(let y=0;y<=e;y++){let _=y/e*Math.PI*2,T=Math.cos(_),b=Math.sin(_),x=Math.hypot(1,M);this.p.push(o+T*d,u,l+f+b*p),this.n.push(T/x,M/x,b/x),this.a.push(i,n,s,a)}});let c=e+1;for(let u=0;u<t.length-1;u++)for(let d=0;d<e;d++){let p=h+u*c+d;this.i.push(p,p+c,p+1,p+1,p+c,p+c+1)}return this}geometry(){let t=new pi;return t.setAttribute("position",new Lt(new Float32Array(this.p),3)),t.setAttribute("normal",new Lt(new Float32Array(this.n),3)),t.setAttribute("aPart",new Lt(new Float32Array(this.a),4)),t.setIndex(this.i),t}};function Sx(r){let t=new Ac,e=r?10:6;for(let s of[-1,1])t.turn([[.05,.062,.075],[.42,.075,.08],[.82,.1,.11]],r?7:5,xx,1,.8,s,s*.1),t.turn([[0,.01,.01,.04],[.005,.065,.12,.04],[.07,.06,.11,.035],[.1,.05,.05]],r?7:5,Mx,1,.8,s,s*.1),t.turn([[.74,.045],[.98,.055],[1.22,.072],[1.32,.05]],r?7:5,Sf,2,1.28,s,s*.235),t.turn([[.66,.02],[.7,.045],[.75,.035]],5,wf,2,1.28,s,s*.235);t.turn([[.5,.27,.24],[.62,.255,.22],[.92,.185,.155],[1.18,.215,.15],[1.31,.17,.12],[1.38,.07,.07]],e,Sf,0),t.turn([[1.3,.1,.1],[1.36,.115,.115],[1.42,.085,.085]],e,bx,0),t.turn([[1.38,.05],[1.42,.105,.11],[1.52,.13,.135],[1.62,.115,.12],[1.69,.05]],e,wf,3),t.turn([[1.44,.128,.12,-.03],[1.54,.15,.15,-.025],[1.65,.135,.14,-.02],[1.73,.07,.07,-.015],[1.745,.001,.001,-.015]],e,vx,3);let i=[],n=r?5:3;for(let s=0;s<=n;s++){let a=s/n*1.12;i.push([1.72+Math.cos(a)*.46,Math.sin(a)*.7+.001])}return t.turn(i.reverse(),r?16:8,yx,4),t.turn([[.86,.016],[2.24,.012]],4,_x,4),t.geometry()}var wx=`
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
}`,_l=class{constructor(t,e){this.group=new ae;let i=this.geometry=Sx(e),n=L.FOLK+80+Ef,s=(h,c)=>{let u=new Ye(new Float32Array(n*c),c);return u.setUsage(Zi),i.setAttribute(h,u),u};this.spot=s("aSpot",4),this.kind=s("aKind",4),this.mood=s("aMood",4);let a=(h,c)=>`const vec3 ${h}[${c.length}] = vec3[${c.length}](${c.map(u=>`vec3(${u.map(d=>d.toFixed(3)).join(",")})`).join(",")});`;this.uniforms={...t,uShine:{value:1}};let o=new Wt({glslVersion:Jt,uniforms:this.uniforms,side:Re,vertexShader:Ct+wx+a("COATS",px)+a("SKINS",mx)+a("HAIRS",gx)+a("WANTS",Rc)+`
        out vec3 vP, vN, vC, vL; flat out float vSlot; flat out float vWant;
        void main() {
          vec3 n = normal; vec3 p = pose(position, n);
          float slot = aPart.x, h = aKind.w; vec3 c;
          if (slot < .5) c = COATS[int(aKind.x)] * .8; else if (slot < 1.5) c = SKINS[int(h * 4.99)]; else if (slot < 2.5) c = HAIRS[int(fract(h * 7.7) * 4.99)];
          else if (slot < 3.5) c = vec3(.06, .06, .085) + fract(h * 5.) * .06; else if (slot < 4.5) c = WANTS[int(aKind.y)]; else if (slot < 6.5) c = vec3(.05); else c = WANTS[int(aKind.y)] * .8;
          vP = p; vN = n; vC = c; vSlot = slot; vWant = aKind.y; vL = position;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        }`,fragmentShader:Ct+"precision highp float;"+we+De+ti+Zn+`
        in vec3 vP, vN, vC, vL; flat in float vSlot, vWant; out vec4 o; uniform float uClip, uShine;
        void main() {
          if (uClip > .5 && vP.y < .02) discard;
          vec3 v = unit(cameraPosition - vP), n = unit(vN); if (dot(n, v) < 0.) n = -n;
          float ao = ramp(-.2, 1.5, vP.y) * .6 + .4; vec3 c;
          vec3 rgb, dir; readField(vP + v * .3, rgb, dir);
          float rim = raise(1. - max(dot(n, v), 0.), 2.6);
          if (vSlot > 3.5 && vSlot < 4.5) {
            // Wet cloth, thin enough for a sign behind it to shine through.
            float a = angle(vL.z, vL.x) / 6.2832 * 8., r = length(vL.xz) / .66;
            float panel = mod(floor(a + 8.), 2.), rib = ramp(.06, .0, abs(fract(a) - .5) - .44);
            float mark = vWant < .5 ? 1. : vWant < 1.5 ? mix(.28, 1.15, panel) : mix(.28, 1.15, step(.5, fract(r * 1.5 + .12)));
            vec3 cloth = mix(vec3(.62, .58, .66), vC, .88) * mark;
            c = shadeSurface(vP, n, n, v, cloth * .85, .32, 0., 1.) + cloth * (rgb * .20 + .20 * uShine) * mix(1., .55, rib);
            c += (rgb * .6 + uSkyUp) * rim * .8;
          } else {
            c = shadeSurface(vP, n, n, v, vC, .62, 0., ao) + (rgb * .55 + uSkyUp * .8) * rim;
            if (vSlot > 6.5) c += vC * .16 * uShine;
          }
          o = vec4(fogged(c, vP), 1.);
        }`});this.mesh=new It(i,o),this.mesh.frustumCulled=!1;let l=this.shadows=new pi;l.setAttribute("position",new Lt(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),l.setIndex([0,2,1,0,3,2]),l.setAttribute("aSpot",this.spot),l.setAttribute("aMood",this.mood),this.shade=new It(l,new Wt({glslVersion:Jt,uniforms:t,transparent:!0,depthWrite:!1,blending:zr,premultipliedAlpha:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:Ct+"precision highp float;"+De+`in vec4 aSpot, aMood; out vec2 vU; flat out float vK;
        void main() { vec3 rgb, dir; readField(vec3(aSpot.x, 1., aSpot.y), rgb, dir); vec2 l = -dir.xz; float m = length(l); l = m > 1e-4 ? l / m : vec2(0., 1.);
          float far = 1. + 2.2 * clamp(m / (dot(rgb, vec3(.35, .5, .15)) + .02), 0., 1.);
          vec2 q = position.xz * .42; q = l * (q.y * far + (far - 1.) * .36) + vec2(l.y, -l.x) * q.x;
          vU = position.xz; vK = .8; vec4 w = vec4(aSpot.x + q.x, .15 + aMood.w, aSpot.y + q.y, 1.); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:Ct+"in vec2 vU; flat in float vK; out vec4 o; void main() { float d = length(vU); o = vec4(vec3(1. - vK * ramp(1., .15, d) * mix(1., .45, clamp(vU.y * .5 + .5, 0., 1.))), 1.); }"})),this.shade.frustumCulled=!1,this.group.add(this.mesh,this.shade),this.angle=new Float32Array(L.FOLK),this.pace=new Float32Array(L.FOLK),this.dancing=new Float32Array(L.FOLK),this.count=0}update(t,e,i,n){let{px:s,pz:a,vx:o,vz:l,stride:h,state:c,want:u,look:d,goal:p}=t,f=this.spot.array,v=this.kind.array,m=this.mood.array,g=1-Math.exp(-i*9),M=0,y=0,_=t.busker?[(t.busker-1)%26+.5,Math.floor((t.busker-1)/26)+.4]:null,T=(b,x,E,P,R,U,k,D,O,W,Z)=>{let G=M++*4;f[G]=b,f[G+1]=x,f[G+2]=P,f[G+3]=R,v[G]=U,v[G+1]=k,v[G+2]=D*7.13%1,v[G+3]=D,m[G]=O,m[G+1]=W,m[G+2]=Z,m[G+3]=E};for(let b=0;b<L.FOLK&&M<L.FOLK+78;b++){let x=c[b];if(x===0||x===5||x===7)continue;let E=Math.hypot(o[b],l[b]),P=this.angle[b];if(E>.08)P=Math.atan2(o[b],l[b]);else if(p[b]<t.hook_count&&(x===2||x===6)){let Q=t.hooks[p[b]];P=Math.atan2(Q.house%26+.5-s[b],Math.floor(Q.house/26)+.5-a[b])}x===8&&_&&(P=Math.atan2(_[0]-s[b],_[1]-a[b]));let R=(d[b]&4096)!==0,U=P-this.angle[b];U-=Math.round(U/6.2832)*6.2832,this.angle[b]+=U*g,this.pace[b]+=(Math.min(1,E*1.4)-this.pace[b])*g;let k=x===2&&p[b]<t.hook_count?t.signs[p[b]]:null;this.dancing[b]+=((k&&(k.gas===L.GOLD||k.gas===L.VIOLET)&&E<.3?1:R?.55:x===8?.3:0)-this.dancing[b])*g;let D=s[b]*Ee,O=e.at(a[b]),W=d[b],Z=(W&255)/256,G=(W&255)%10,tt=(W>>3)%10<7&&x!==8&&!this.dry?1-this.dancing[b]*.96:0;R&&b%9===0&&y++<10&&n.add(D,2.4,O,7,4.2,2.5,.9,1.5);let $=e.lift?e.lift(s[b],a[b]):.02;if(T(D,O,$,this.angle[b],h[b],G,u[b],Z,this.pace[b],tt,this.dancing[b]),W&256){let Q=this.angle[b];T(D+Math.cos(Q)*.55,O-Math.sin(Q)*.55,$,Q,h[b]+.5,(G+3)%10,u[b],(Z+.37)%1,this.pace[b],0,this.dancing[b])}}if(this.extras)for(let[b,x,E,P,R]of this.extras){if(M>=L.FOLK+78+Ef)break;T(b,x,E,P+Math.sin(performance.now()/2600+R*40)*.12,R*9,Math.floor(R*9.9),Math.floor(R*29)%3,R,0,0,R>.8?.25:0)}this.count=M,this.geometry.instanceCount=this.shadows.instanceCount=M;for(let b of[this.spot,this.kind,this.mood])b.clearUpdateRanges(),b.addUpdateRange(0,M*4),b.needsUpdate=!0}};async function Tf(r){let t=await(await fetch(r)).arrayBuffer(),e=new DataView(t).getUint32(0,!0),{parts:i}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),n={};for(let s of i){let a=4+e+s.at,o=new Ae,l=16,h=new Float32Array(s.vertices*3),c=new Int8Array(s.vertices*3),u=new Uint8Array(s.vertices*2),d=new Uint8Array(s.vertices*3),p=new DataView(t,a,s.vertices*l);for(let f=0;f<s.vertices;f++){for(let v=0;v<3;v++)h[f*3+v]=p.getUint16(f*l+v*2,!0)*s.scale+s.low[v],c[f*3+v]=p.getInt8(f*l+8+v),d[f*3+v]=p.getUint8(f*l+12+v);u[f*2]=p.getUint8(f*l+6),u[f*2+1]=p.getUint8(f*l+7)}o.setAttribute("position",new Lt(h,3)),o.setAttribute("normal",new Lt(c,3,!0)),o.setAttribute("aRgb",new Lt(d,3,!0)),o.setAttribute("aStuff",new Lt(u,2)),o.setIndex(new Lt(new Uint16Array(t.slice(a+s.vertices*l,a+s.vertices*l+s.indices*2)),1)),n[s.name]=o}return n}function Af(r){return new Wt({glslVersion:Jt,uniforms:{...r,uKey:{value:new C},uKeyColor:{value:new Ft(0,0,0)},uRim:{value:new Ft(1,.15,.42)},uBounce:{value:new Ft(0,0,0)},uFlame:{value:new oe(0,0,0,0)},uCrease:{value:1}},vertexShader:Ct+`in vec3 aRgb; in vec2 aStuff; out vec3 vP, vN, vL, vM, vC; flat out float vStuff; out float vRough;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; vL = position; vM = normal; vC = aRgb * aRgb; vStuff = aStuff.x; vRough = aStuff.y / 255.; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:Ct+"precision highp float; precision highp sampler2DArray;"+we+De+ti+ea+Zn+`
      in vec3 vP, vN, vL, vM, vC; flat in float vStuff; in float vRough; out vec4 o;
      uniform vec3 uKey, uKeyColor, uRim, uBounce; uniform vec4 uFlame; uniform float uClip, uCrease;
      vec3 tri(sampler2DArray t, float layer, float s) { vec3 w = raise(abs(vM), vec3(4.)); w /= max(w.x + w.y + w.z, 1e-6); return texture(t, vec3(vL.zy * s, layer)).rgb * w.x + texture(t, vec3(vL.xz * s, layer)).rgb * w.y + texture(t, vec3(vL.xy * s, layer)).rgb * w.z; }
      // One lamp close enough to have a position: soft at the edge of the shadow, and warm
      // where it passes through skin.
      vec3 lamp(vec3 p, vec3 n, vec3 v, vec3 at, vec3 rgb, vec3 albedo, float rough, float metal, float soft) {
        vec3 l = at - p; float d2 = dot(l, l); l /= root(max(d2, 1e-6)); float nl = dot(n, l);
        vec3 wrap = mix(vec3(max(nl, 0.)), raise(clamp((nl + vec3(.45, .22, .16)) / (1. + vec3(.45, .22, .16)), 0., 1.), vec3(1.4)), soft);
        vec3 h = unit(l + v), f0 = mix(vec3(.04), albedo, metal); float a = max(rough * rough, .015);
        vec3 fr = f0 + (1. - f0) * raise(1. - max(dot(v, h), 0.), 5.);
        return rgb / (.35 + d2) * (albedo * (1. - metal) * wrap + min(fr * ggx(max(dot(n, h), 0.), a) * .25, vec3(5.)) * max(nl, 0.));
      }
      float freckle(vec2 p) { vec2 i = floor(p), f = fract(p) - .5; float h = hash21(i); return step(.55, h) * ramp(.30, .12, length(f - (vec2(hash21(i + 7.), hash21(i + 13.)) - .5) * .5)); }
      void main() {
        if (uClip > .5 && vP.y < 0.) discard;
        vec3 v = unit(cameraPosition - vP), n = unit(vN), c = vC; float rough = vRough, metal = 0., soft = 0., glow = 0.; int m = int(vStuff + .5);
        if (m == 0 || m == 10) { soft = 1.; c *= .95 + .1 * vnoise3(vL * 900.); if (m == 0 && vL.z > .045) c *= 1. - .34 * freckle(vL.xy * 210.) * ramp(.034, .012, abs(vL.y + .016)) * ramp(.075, .03, abs(vL.x)); n = unit(n + (vec3(vnoise3(vL * 700.), vnoise3(vL * 700. + 9.), vnoise3(vL * 700. + 19.)) - .5) * .10); }
        else if (m == 1) { // hair: long streaks and a sheen that slides across them
          float s = vnoise3(vL * vec3(260., 40., 260.)) * .6 + vnoise3(vL * vec3(520., 70., 520.)) * .4; c *= .55 + s * .95; rough = .30 + s * .25; soft = .4;
        } else if (m == 2 || m == 7) { // knit, or twill
          float k = m == 2 ? 1500. : 1250.; vec2 q = abs(vM.x) > .7 ? vL.zy : vL.xy; float w = m == 2 ? sin(q.x * k) * sin(q.y * k * 1.2) : sin((q.x + q.y) * k); n = unit(n + vec3(w * .05, sin(q.y * k) * .04, 0.)); c *= .90 + .05 * w + .16 * vnoise3(vL * 38.);
        } else if (m == 3 || m == 6) { vec3 t = tri(uAlbedo, 7., m == 3 ? 3.2 : 5.); vec3 b = tri(uNormal, 7., m == 3 ? 3.2 : 5.); float g = dot(t, vec3(.33)); c *= m == 3 ? .55 + g * 3.0 : .75 + g * 1.4; n = unit(n + (vec3(b.xy, b.y) * 2. - 1.) * .55); rough = clamp(b.z * .85, .28, 1.); }
        else if (m == 4) { metal = 1.; rough = .26 + .25 * vnoise3(vL * 160.); c *= .75 + .4 * vnoise3(vL * 90.); }
        else if (m == 5) { // an amber lens, with half-lowered eyes just visible behind it
          vec2 e = vL.xy; float r = length(e) / .0262, arc = .0070 * (1. - raise(abs(e.x) / .0175, 2.));
          float lid = ramp(.002, -.001, e.y - arc * .55) * ramp(-.0075, -.0045, e.y + .0065 * raise(abs(e.x) / .0175, 2.)) * step(abs(e.x), .0175);
          float lash = ramp(.0021, .0006, abs(e.y - arc * .6)) * step(abs(e.x), .0185), iris = ramp(.0062, .0048, length(e - vec2(0., .0004))) * lid;
          vec3 g = mix(vec3(1., .36, .035), vec3(.78, .17, .02), ramp(.2, 1., r));
          g *= 1. + .35 * lid; g = mix(g, vec3(.20, .035, .01), max(iris * .75, lash * .8)); c = g; rough = .07; glow = .20 + .22 * ramp(1., 0., r + e.y * 22.); }
        else if (m == 9) { glow = 1.1; rough = .12; }
        vec3 rgb, dir; readField(vP + n * .5, rgb, dir);
        vec3 r = shadeSurface(vP, n, n, v, c, rough, metal, .9) * vec3(1.);
        r += lamp(vP, n, v, uKey, uKeyColor, c, rough, metal, soft);
        r += lamp(vP, n, v, uFlame.xyz, vec3(1., .55, .25) * uFlame.w, c, rough, metal, soft);
        r += uBounce * c * (.35 + .65 * max(dot(n, vec3(0., -.5, .86)), 0.));
        float f = raise(1. - max(dot(n, v), 0.), 3.2) * ramp(-.35, .7, dot(n, unit(vec3(-.5, .45, -.75))) );
        r += uRim * f * (m == 1 ? 1.5 : .85);
        r += c * glow + (m == 5 ? (rgb * .5 + uRim * .10 + uSkyUp * 3.) * raise(1. - max(dot(n, v), 0.), 2.) : vec3(0.));
        o = vec4(fogged(r, vP), 1.);
      }`})}function Ex(r){return[-1,1].map(t=>{let e=new gs(.0365,28,10,0,Math.PI*2,0,.8);e.rotateX(Math.PI/2),e.translate(0,0,-.0255),e.scale(1,1,.7);let i=e.attributes.position.count;e.setAttribute("aRgb",new Lt(new Float32Array(i*3).fill(1),3)),e.setAttribute("aStuff",new Lt(new Float32Array(i*2).map((s,a)=>a%2?23:5),2));let n=new It(e,r);return n.position.set(t*.0385,.012,.1025),n.rotation.set(4*Math.PI/180,t*16*Math.PI/180,0,"YXZ"),n})}var Mi=new C,Cc=new C,Tx=new C,Ax=new Xt,Pc=new fi,zb=new C(0,-1,0),Ml=class{constructor(t,e){let i=n=>{let s=new It(t[n],e);return s.userData.caster=!1,s};this.material=e,this.root=new ae,this.hips=new ae,this.hips.position.y=.985,this.waist=new ae,this.neck=new ae,this.neck.position.set(0,.625,-.014),this.bun=new ae,this.bun.position.set(0,.135,-.085),this.root.add(this.hips),this.hips.add(i("legs"),this.waist),this.waist.add(i("torso"),this.neck),this.head=new ae,this.head.position.y=.065,this.head.scale.setScalar(1.12),this.neck.add(this.head),this.head.add(i("head"),this.bun,...Ex(e)),this.bun.add(i("bun")),this.arms=[-1,1].map(n=>{let s=new ae,a=new ae,o=new ae;s.position.set(n*.158,.428,-.012),a.position.y=-.27,o.position.y=-.25;let l=i("hand");return n>0&&(l.scale.x=-1),s.add(i("upper"),a),a.add(i("fore"),o),o.add(l),this.waist.add(s),{side:n,shoulder:s,elbow:a,wrist:o,target:new C(n*.3,.9,.3),grip:new fi,at:new C(n*.3,.9,.3)}}),this.look=new C(0,1.2,2),this.gaze=this.look.clone(),this.sway=new C,this.swing=new C,this.last=new C,this.lean=0,this.leanTo=0,this.nod=0,this.t=0}update(t){this.t+=t;let e=this.t,i=o=>1-Math.exp(-t*o);this.lean+=(this.leanTo-this.lean)*i(5),this.gaze.lerp(this.look,i(7));let n=Math.sin(e*1.5)*.006;this.waist.rotation.set(this.lean+n,0,Math.sin(e*.7)*.008),this.root.updateMatrixWorld(!0),this.waist.worldToLocal(Mi.copy(this.gaze)),Mi.sub(this.neck.position);let s=Math.atan2(Mi.x,Mi.z),a=Math.atan2(-Mi.y+.06,Math.hypot(Mi.x,Mi.z));this.waist.rotation.y=ze.clamp(s,-1,1)*.22,this.neck.rotation.set(ze.clamp(a,-.5,.75)*.26,ze.clamp(s,-1.1,1.1)*.3,0,"YXZ"),this.head.rotation.set(ze.clamp(a,-.5,.75)*.34+this.nod,ze.clamp(s,-1.1,1.1)*.42,Math.sin(e*.9)*.015+s*-.06,"YXZ"),this.root.updateMatrixWorld(!0),this.bun.getWorldPosition(Mi),this.last.lengthSq()===0&&this.last.copy(Mi),Cc.copy(Mi).sub(this.last).divideScalar(Math.max(t,.004)),this.last.copy(Mi),this.swing.addScaledVector(this.sway,-70*t).addScaledVector(Cc,-t*6).multiplyScalar(Math.exp(-t*6)),this.sway.addScaledVector(this.swing,t).clampLength(0,.35),this.bun.rotation.set(-this.sway.z+Math.sin(e*1.5)*.01,0,this.sway.x);for(let o of this.arms)this.reach(o,i(16));this.root.updateMatrixWorld(!0)}reach(t,e){t.at.lerp(t.target,e);let i=this.root.scale.x,n=.27,s=.25;this.waist.worldToLocal(Mi.copy(t.at)).sub(t.shoulder.position);let a=.088,o=Math.min(Mi.length(),n+s+a-.004),l=s+a*.9,h=ze.clamp(o,Math.abs(n-l)+.01,n+l-.002),c=Mi.normalize(),u=(n*n+h*h-l*l)/(2*n*h),d=Math.acos(ze.clamp(u,-1,1)),p=Cc.set(t.side*.8,this.over?.42:-.75,this.over?.1:-.35).normalize(),f=Tx.crossVectors(c,p).normalize(),v=c.clone().applyAxisAngle(f,d),m=v.clone().multiplyScalar(n),g=c.clone().multiplyScalar(h).sub(m).normalize();this.aim(t.shoulder,v,f),Pc.copy(t.shoulder.quaternion).invert(),this.aim(t.elbow,g.applyQuaternion(Pc),f.clone().applyQuaternion(Pc)),t.wrist.quaternion.slerp(t.grip,e)}aim(t,e,i){let n=e.clone().negate(),s=i.clone().addScaledVector(n,-i.dot(n)).normalize(),a=new C().crossVectors(s,n);t.quaternion.setFromRotationMatrix(Ax.makeBasis(s,n,a))}};var ji=.42,Sl=48*Math.PI/180,Ms=new C(0,Math.sin(Sl),-Math.cos(Sl)),Qn=new C(0,Math.cos(Sl),Math.sin(Sl)),bl=new C(0,1.14,0),Rf=[0,1,2,0,2,3],wl=class r{constructor(t,e){this.shared=t,this.group=new ae,this.lamp={uKey:{value:new C},uKeyColor:{value:new Ft(2.1,1.38,.8)},uFlame:{value:new oe}},this.material=Jn(t,{defines:{LAMP:1,DRY:1},uniforms:this.lamp}),this.skin=Af(t),Object.assign(this.skin.uniforms,this.lamp),this.dot=new Ml(e,this.skin),this.dot.root.scale.setScalar(1.2),this.group.add(this.dot.root),this.furniture(),this.torch(),this.soft(),this.chalk(),this.heatNow=0,this.busy=0,this.step=0,this.tip=new C}static async load(t,e){return new r(t,await Tf(e))}place(t,e,i){this.group.position.set(t,e,i),this.group.updateMatrixWorld(!0),this.lamp.uKey.value.set(t+.62,e+2.52,i+.12)}local(t,e,i=new C,n=.045){return i.copy(bl).addScaledVector(Ms,e*ji).addScaledVector(Qn,n).setX(t*ji)}world(t,e,i,n){return this.local(t,e,i,n).add(this.group.position)}pick(t){let e=t.origin.clone().sub(this.group.position).sub(bl),i=(.045-e.dot(Qn))/t.direction.dot(Qn);return e.addScaledVector(t.direction,i),[e.x/ji,e.dot(Ms)/ji]}furniture(){let t=new he,e={layer:V.wood,tint:[.66,.6,.56],scale:1.7},i={layer:V.wood,tint:[.36,.33,.34],scale:1.6},n={layer:V.plaster,tint:[.8,.5,.2],metal:.9,rough:.45,scale:.6};for(let f=0;f<30;f++)t.box(-4.5+f*.3,-.02,-2,-4.5+f*.3+.285,.05,2.2,{...i,shift:f*.37,tint:[.36+f%3*.04,.33+f%3*.03,.34]},"ft");let s=(f,v,m)=>[f,bl.y+Ms.y*v+Qn.y*m,bl.z+Ms.z*v+Qn.z*m],a=f=>[f[0],Ms.y*f[1]+Qn.y*f[2],Ms.z*f[1]+Qn.z*f[2]],o=(f,v,m,g,M,y,_,T=1)=>{let b=(x,E,P,R,U)=>t.quad(s(...x),s(...E),s(...P),s(...R),a(U),_,[[x[0],x[1]],[E[0],E[1]],[P[0],P[1]],[R[0],R[1]]].map(k=>[k[0]*T,k[1]*T]));b([f,v,y],[g,v,y],[g,M,y],[f,M,y],[0,0,1]),b([f,M,y],[g,M,y],[g,M,m],[f,M,m],[0,1,0]),b([g,v,y],[g,v,m],[g,M,m],[g,M,y],[1,0,0]),b([f,v,m],[f,v,y],[f,M,y],[f,M,m],[-1,0,0]),b([f,v,m],[g,v,m],[g,v,y],[f,v,y],[0,-1,0])},l=.8,h=.54;o(-l,-h,-.03,l,h,0,{layer:V.plaster,tint:[.105,.115,.145],rough:.85,scale:.8}),o(-l-.07,h,-.05,l+.07,h+.075,.035,e),o(-l-.07,-h-.1,-.05,l+.07,-h,.035,e),o(-l-.07,-h,-.05,-l,h,.035,e),o(l,-h,-.05,l+.07,h,.035,e),o(-l-.07,-h-.16,0,l+.07,-h-.1,.14,e);for(let f of[-l-.03,l+.03])for(let v of[-h-.06,h+.03])o(f-.022,v-.022,.035,f+.022,v+.022,.046,n);for(let f of[-1,1])t.tube([f*.74,.05,.52],[f*.7,.92,.12],.035,.035,i,8),t.tube([f*.74,.05,-.42],[f*.7,1.22,-.3],.035,.035,i,8),t.tube([f*.74,.35,.42],[f*.74,.35,-.38],.022,.022,i,6);let c=(f,v=.09)=>s(f,-h-.095,v);{let[f,v,m]=c(.58);t.tube([f-.12,v+.02,m],[f+.1,v+.02,m+.01],.012,.012,n,6,!0),t.tube([f-.06,v+.02,m+.035],[f+.14,v+.02,m+.03],.009,.009,Tt,6,!0)}t.box(-1.95,.78,-.35,-1.15,.84,.35,e,"fblrt");for(let f of[-1.9,-1.2])for(let v of[-.3,.3])t.box(f-.03,.05,v-.03,f+.03,.78,v+.03,i);t.box(-1.86,.84,-.16,-1.24,1.24,.14,{layer:V.wood,tint:[.62,.44,.34],scale:1.8,rough:.55}),t.box(-1.88,1.24,-.18,-1.22,1.27,.16,{layer:V.wood,tint:[.46,.32,.26],scale:1.8,rough:.55},"fblrt"),t.quad([-1.8,.9,.145],[-1.52,.9,.145],[-1.52,1.18,.145],[-1.8,1.18,.145],[0,0,1],{layer:V.leather,tint:[.9,.66,.42],scale:3});for(let f=0;f<7;f++)t.box(-1.8,.915+f*.037,.145,-1.52,.925+f*.037,.155,i,"ft");t.quad([-1.47,1.04,.145],[-1.29,1.04,.145],[-1.29,1.17,.145],[-1.47,1.17,.145],[0,0,1],{layer:V.plaster,tint:[1,.62,.22],glow:1.5}),t.box(-1.36,1.04,.145,-1.352,1.17,.152,{layer:V.plaster,tint:[.8,.1,.05],glow:.8},"f");for(let f of[-1.43,-1.33])t.tube([f,.96,.14],[f,.96,.19],.028,.024,n,12,!0);t.tube([-1.28,1.27,-.1],[-1.05,1.95,-.3],.006,.004,n,4),t.tube([-1.72,.84,.24],[-1.72,.95,.24],.04,.045,{layer:V.plaster,tint:[.8,.3,.25]},12),t.tube([-1.72,.945,.24],[-1.72,.946,.24],.04,.04,{layer:V.tar,tint:[.3,.15,.1]},12,!0);for(let f of[1.55,2.95])t.box(f-.035,.05,-1.05,f+.035,2.25,-.98,i);for(let f of[1.55,2.95])t.box(f-.035,.05,-.62,f+.035,2.25,-.55,i);for(let f of[.62,1.18,1.74])t.box(1.5,f,-1.08,3,f+.05,-.52,e,"fblrtd");this.bottles=[];for(let f=0;f<7;f++){let v=1.68+f%4*.34,m=f<4?.05:.67,g=-.7,M=qe(f).map(_=>.1+_*.75),y={layer:V.plaster,tint:M,metal:.35,rough:.7,scale:.8};t.tube([v,m,g],[v,m+.42,g],.085,.085,y,14),t.tube([v,m+.42,g],[v,m+.5,g],.085,.03,y,14),t.tube([v,m+.5,g],[v,m+.56,g],.022,.022,n,8,!0),t.tube([v-.035,m+.535,g],[v+.035,m+.535,g],.009,.009,n,5),t.tube([v,m+.3,g],[v,m+.34,g],.0865,.0865,{layer:V.plaster,tint:[.9,.86,.78]},14)}t.tube([1.35,.05,-.35],[1.35,2.75,-.35],.032,.026,Tt,8),t.tube([1.35,2.75,-.35],[.95,2.98,-.1],.024,.022,Tt,7),t.tube([.95,2.98,-.1],[.62,2.86,.12],.022,.018,Tt,7),t.tube([.62,2.56,.12],[.62,2.74,.12],.25,.07,{layer:V.tin,tint:[.16,.28,.24],metal:.5,rough:.7,scale:.8},20),t.tube([.62,2.74,.12],[.62,2.86,.12],.07,.03,{layer:V.tin,tint:[.16,.28,.24],metal:.5,scale:.8},14),t.tube([.62,2.56,.12],[.62,2.555,.12],.21,.21,{layer:V.plaster,tint:[1,.74,.38],glow:4.5},18,!0);for(let f=0;f<=10;f++)t.tube([-4.5+f*.9,0,-2],[-4.5+f*.9,.98,-2],.025,.025,Tt,6);for(let f of[.5,.98])t.tube([-4.5,f,-2],[4.5,f,-2],.025,.025,Tt,6);for(let f of[-3.1,2.5]){t.box(f-.7,.05,-1.9,f+.7,.38,-1.55,e);for(let v=0;v<26;v++){let m=f-.62+v*.05,g=.42+v*37%11*.034;t.tube([m,.36,-1.72+(v%3-1)*.09],[m+(v*13%7-3)*.03,g,-1.72+(v%3-1)*.13],.055,.008,{layer:V.leather,tint:[.24+v%4*.05,.62,.26],rough:1.1},5)}}for(let f of[-4.3,4.3])t.tube([f,0,-1.9],[f,2.9,-1.9],.035,.03,Tt,6);this.bulbs=[];for(let f=1;f<16;f++){let v=-4.3+f*.5375,m=2.85-Math.sin(f/16*Math.PI)*.42;t.tube([v,m-.05,-1.9],[v,m-.12,-1.9],.012,.034,{layer:V.plaster,tint:[1,.62,.26],glow:2.6},8,!0),this.bulbs.push([v,m])}for(let f=0;f<16;f++){let v=m=>[-4.3+m*.5375,2.85-Math.sin(m/16*Math.PI)*.42,-1.9];t.tube(v(f),v(f+1),.007,.007,Tt,3)}t.tube([-3.9,2.12,-1.35],[-1.1,2.12,-1.35],.022,.022,n,7);for(let f of[-3.9,-1.1])t.tube([f,.05,-1.35],[f,2.12,-1.35],.028,.024,Tt,7);let u=new It(t.geometry(),this.material);u.userData.caster=!0,this.group.add(u);let d=new he,p={layer:V.plaster,tint:[.6,.8,.85]};for(let f=0;f<9;f++)d.tube([1.66+f*.045,1.24,-.66-f%3*.05],[1.62+f*.05,1.68+f%4*.02,-.74-f%3*.05],.014,.014,p,7,!0);for(let f=0;f<6;f++){let v=.15-f%3*.012,m=1.81+f%3*.04,g=1.85+Math.floor(f/3)*.42;for(let M=0;M<20;M++){let y=M/20*6.2832,_=(M+1)/20*6.2832;d.tube([g+Math.cos(y)*v,m,-.78+Math.sin(y)*v],[g+Math.cos(_)*v,m,-.78+Math.sin(_)*v],.015,.015,p,6)}}for(let f=0;f<5;f++)d.tube([2.45+f*.1,1.24,-.8],[2.45+f*.1,1.42+f%2*.08,-.8],.035,.03,p,10);this.glass=new It(d.geometry(),this.clear()),this.group.add(this.glass)}clear(){return new Wt({glslVersion:Jt,uniforms:{...this.shared,...this.lamp},transparent:!0,depthWrite:!1,vertexShader:Ct+"out vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Ct+"precision highp float;"+we+De+"in vec3 vP, vN; out vec4 o; uniform vec3 uKey; void main() { vec3 v = unit(cameraPosition - vP), n = unit(vN), rgb, dir; readField(vP + v * .3, rgb, dir); float f = raise(1. - abs(dot(n, v)), 2.); vec3 h = unit(unit(uKey - vP) + v); o = vec4((vec3(.5, .75, .85) * .35 + rgb * .5) * f + raise(max(dot(n, h), 0.), 90.) * vec3(1., .8, .5) * 1.6, 1.); o.a = .12 + f * .5; }"})}torch(){let t=new he,e={layer:V.plaster,tint:[.85,.52,.2],metal:.95,rough:.4,scale:1};t.tube([0,.14,0],[0,-.1,0],.02,.018,{layer:V.leather,tint:[.5,.3,.25],scale:3},10,!0),t.tube([0,-.1,0],[0,-.3,0],.012,.01,e,10),t.tube([0,-.3,0],[0,-.4,0],.016,.013,e,12),t.tube([0,-.085,0],[0,-.115,0],.025,.025,e,12),this.wand=new It(t.geometry(),this.material),this.group.add(this.wand);let i=new Ae;i.setAttribute("position",new Lt(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),i.setIndex(Rf),this.flame=new It(i,new Wt({glslVersion:Jt,transparent:!0,depthWrite:!1,blending:fn,side:Re,uniforms:{...this.shared,uFrom:{value:new C},uTo:{value:new C},uForce:{value:0}},vertexShader:Ct+"uniform vec3 uFrom, uTo; out vec2 vU; void main() { vec3 d = uTo - uFrom, s = unit(cross(d, cameraPosition - uFrom)); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uFrom + d * position.y * 1.55 + s * position.x * .085, 1.); }",fragmentShader:Ct+"precision highp float;"+we+"in vec2 vU; out vec4 o; uniform float uTime, uForce; void main() { float y = clamp(vU.y, 0., 1.), n = vnoise(vec2(vU.x * 3., y * 4. - uTime * 11.)) - .5, x = abs(vU.x + n * .5 * y); float w = .34 * (1. - y) + .10 + .18 * ramp(.45, .8, y) * (1. - y); float body = ramp(w, w * .25, x) * ramp(1., .55, y); float core = ramp(.15 * (1. - y / .55), 0., x) * step(y, .55); o = vec4((vec3(.10, .30, 1.) * body * 1.5 + vec3(.5, .8, 1.) * core * 1.6 + vec3(1., .42, .10) * body * ramp(.45, .9, y) * 2.) * uForce, 1.); }"})),this.flame.frustumCulled=!1,this.group.add(this.flame)}soft(){this.raw=new xi(new Float32Array(512*4),512,1,Ie,Ke);let t=new Ae;t.setAttribute("position",new Lt(new Float32Array(360*10*3),3));let e=360,i=10,n=t.attributes.position.array,s=[];for(let a=0;a<e;a++)for(let o=0;o<i;o++)n.set([a/(e-1),o/i*6.28318,0],(a*i+o)*3);for(let a=0;a<e-1;a++)for(let o=0;o<i;o++){let l=a*i+o,h=a*i+(o+1)%i;s.push(l,h,l+i,h,h+i,l+i)}t.setIndex(s),this.tube=new It(t,new Wt({glslVersion:Jt,uniforms:{...this.shared,...this.lamp,uRaw:{value:this.raw},uDots:{value:0},uGas:{value:new C(1,.1,.2)},uFill:{value:0},uLit:{value:0},uFade:{value:1}},vertexShader:Ct+`uniform highp sampler2D uRaw; uniform float uDots; out vec3 vP, vN; out float vHeat, vA;
        vec4 at(float i) { i = clamp(i, 0., uDots - 1.); float lo = floor(i); return mix(texelFetch(uRaw, ivec2(int(lo), 0), 0), texelFetch(uRaw, ivec2(int(min(lo + 1., uDots - 1.)), 0), 0), i - lo); }
        void main() { float i = position.x * (uDots - 1.); vec4 a = at(i - 1.6), b = at(i + 1.6), m = at(i - .8), n = at(i + .8), c = at(i);
          vec2 q = c.xy * .36 + (m.xy + n.xy) * .22 + (a.xy + b.xy) * .10; vec2 t = unit(b.xy - a.xy + 1e-6); vec2 s = vec2(-t.y, t.x);
          float r = .055 * (1. + .10 * c.z) * step(.0005, position.x) * step(position.x, .9995);
          vec3 l = vec3(s * cos(position.y), sin(position.y)); vec3 e = vec3(q, 0.) + l * r;
          vHeat = c.z; vA = position.x; vec4 w = modelMatrix * vec4(e, 1.); vP = w.xyz; vN = unit(mat3(modelMatrix) * l); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:Ct+"precision highp float;"+we+De+ti+or+`in vec3 vP, vN; in float vHeat, vA; out vec4 o; uniform vec3 uKey, uKeyColor, uGas; uniform float uFill, uLit;
        void main() { vec3 v = unit(cameraPosition - vP), n = unit(vN), rgb, dir; readField(vP + v * .4, rgb, dir);
          float f = max(dot(n, v), 0.), rim = raise(1. - f, 2.2); vec3 h = unit(unit(uKey - vP) + v);
          vec3 glass = vec3(.035, .052, .062) + rgb * .05 + (vec3(.30, .46, .54) + rgb * .3) * rim * .7 + raise(max(dot(n, h), 0.), 110.) * vec3(1.6, 1.3, .9) + vec3(.10, .15, .17) * ramp(.80, .97, f);
          float t = clamp(vHeat, 0., 1.); vec3 hot = mix(vec3(.9, .08, .005), vec3(1.7, .62, .10), ramp(.35, 1., t)) * ramp(.02, .75, t) * (.5 + .7 * f);
          vec3 c = glass + hot;
          float in_ = ramp(uFill + .015, uFill - .015, vA) * step(.001, uFill);
          c = mix(c, tube(n, v, uGas, uLit, rgb) + glass * (1. - uLit) * .7 + uGas * .10 * (1. - uLit), in_);
          o = vec4(fogged(c, vP), 1.); }`})),this.tube.frustumCulled=!1,this.sheet=new ae,this.sheet.matrixAutoUpdate=!1,this.sheet.matrix.makeBasis(new C(ji,0,0),Ms.clone().multiplyScalar(ji),Qn.clone().multiplyScalar(ji)).setPosition(this.local(0,0)),this.sheet.add(this.tube),this.group.add(this.sheet)}chalk(){this.line=new xi(new Float32Array(256),64,1,Ie,Ke);let t=256,e=new Float32Array(t*6),i=[];for(let a=0;a<t;a++)if(e.set([a/(t-1),-1,0,a/(t-1),1,0],a*6),a<t-1){let o=a*2;i.push(o,o+1,o+2,o+1,o+3,o+2)}let n=new Ae;n.setAttribute("position",new Lt(e,3)),n.setIndex(i),this.ghost=new It(n,new Wt({glslVersion:Jt,transparent:!0,depthWrite:!1,side:Re,uniforms:{...this.shared,uLine:{value:this.line},uSize:{value:1.9},uShow:{value:0},uDone:{value:0}},vertexShader:Ct+`uniform highp sampler2D uLine; uniform float uSize; out vec2 vU; vec2 at(float i) { i = clamp(i, 0., 63.); float lo = floor(i); return mix(texelFetch(uLine, ivec2(int(lo), 0), 0).xy, texelFetch(uLine, ivec2(int(min(lo + 1., 63.)), 0), 0).xy, i - lo); }
        void main() { float i = position.x * 63.; vec2 a = at(i - .7), b = at(i + .7), t = unit(b - a + 1e-6); vec2 p = at(i) * uSize + vec2(-t.y, t.x) * position.y * .036; vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, -.085, 1.); }`,fragmentShader:Ct+"precision highp float;"+we+"in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float grain = vnoise(vec2(vU.x * 460., vU.y * 5.)) * .6 + vnoise(gl_FragCoord.xy * .7) * .4; float dash = ramp(.06, .16, abs(fract(vU.x * 26. - uTime * .35) - .5)); float ahead = ramp(.16, 0., abs(vU.x - uDone - .07)); float start = ramp(.03, .0, vU.x) * step(uDone, .001); float a = ramp(1., .55, abs(vU.y)) * ramp(.18, .55, grain) * dash; vec3 c = mix(vec3(.80, .78, .72), vec3(1., .85, .5), ahead); o = vec4(c * (.75 + ahead * .8), a * uShow * mix(.62, 1., ahead) * mix(1., .25, step(vU.x, uDone))); }"})),this.ghost.frustumCulled=!1,this.sheet.add(this.ghost);let s=new Ae;s.setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex(Rf),this.dotMark=new It(s,new Wt({glslVersion:Jt,transparent:!0,depthWrite:!1,uniforms:{uTime:this.shared.uTime,uShow:this.ghost.material.uniforms.uShow,uDone:this.ghost.material.uniforms.uDone},vertexShader:Ct+"out vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * .20, 0., 1.); }",fragmentShader:Ct+"in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float r = length(vU), p = fract(uTime * .55); float a = ramp(.05, .0, abs(r - .32)) + ramp(.10, 0., abs(r - .32 - p * .6)) * (1. - p) * .7 + ramp(.16, .08, r); o = vec4(1., .82, .45, a * uShow * step(uDone, .0005)); }"})),this.sheet.add(this.dotMark)}setGhost(t){let e=this.line.image.data;if(this.outline=t,!!t){for(let i=0;i<64;i++)e[i*4]=t[i*2],e[i*4+1]=t[i*2+1];this.line.needsUpdate=!0,this.dotMark.position.set(t[0]*1.9,t[1]*1.9,-.05)}}readTube(t){let e=this.raw.image.data,i=t.dots;for(let n=0;n<i;n++)e[n*4]=t.raw_x[n],e[n*4+1]=t.raw_y[n],e[n*4+2]=t.raw_heat[n],e[n*4+3]=t.raw_strain[n];this.raw.needsUpdate=!0,this.tube.material.uniforms.uDots.value=i,this.tube.visible=i>1}update(t,e,i,n){let s=t.bending===1,a=this.group.position,o=this.v??=new C,l=this.w??=new C,h=this.dot,c=this.ghost.material.uniforms;c.uShow.value+=((i.ghost?1:0)-c.uShow.value)*Math.min(1,e*6),c.uDone.value=i.done??0,h.over=!0;let u=s?t.tip_x:i.aim?i.aim[0]:.3,d=s?t.tip_y:i.aim?i.aim[1]:-.2;this.local(u,d,o,.05),this.tip.lerp(o,s?1:1-Math.exp(-e*9)),this.heatNow+=((s?.75+.35*t.heat:i.near>.5&&!i.done1?.32:.12)-this.heatNow)*Math.min(1,e*8),this.step+=(ze.clamp(this.tip.x*.8+.1,-.55,.75)-this.step)*(1-Math.exp(-e*4)),h.root.position.set(this.step,0,-.8),h.leanTo=s?.34+(.2-d)*.1:i.pose==="switch"?.1:i.near>.5?.24:.04,i.look?h.look.copy(i.look):h.look.copy(this.tip).add(a);let p=h.arms[0],f=h.arms[1];l.set(this.step-.1,1.8,-.34).sub(this.tip).normalize();let v=o.copy(this.tip).addScaledVector(l,.47);i.pose==="wave"&&v.set(this.step-.45,1.95+Math.sin(h.t*7)*.04,-.45),p.target.copy(v).add(a),p.grip.setFromUnitVectors(Rx,Px.copy(l).applyQuaternion(this.q??=new fi)),s&&t.dots>4&&t.raw_x[0]*ji>this.tip.x+.26?this.local(ze.clamp(t.raw_x[0],this.step/ji-.3,this.step/ji+1.4),Math.max(t.raw_y[0],.2),o,.06):this.local((this.step+.34)/ji,1.36,o,.06),f.target.copy(o).add(a),h.update(e),p.wrist.updateWorldMatrix(!0,!1),o.set(0,-.082,.03).applyMatrix4(p.wrist.matrixWorld).sub(a),this.wand.position.copy(o),l.copy(this.tip).sub(o);let m=l.length();l.normalize(),this.wand.quaternion.setFromUnitVectors(Cx,l);let g=this.flame.material.uniforms;g.uFrom.value.copy(o).addScaledVector(l,.4).add(a),g.uTo.value.copy(m>.42?this.tip:o.addScaledVector(l,.52)).add(a),g.uForce.value=this.heatNow;let M=1+Math.sin(h.t*23)*.05+Math.sin(h.t*37)*.04;this.lamp.uFlame.value.set(a.x+this.tip.x,a.y+this.tip.y+.05,a.z+this.tip.z+.16,this.heatNow*.16*M),n.add(a.x+.62,a.y+2.4,a.z+.3,8,1.5,.92,.46,1.5),n.add(a.x+this.tip.x,a.y+this.tip.y+.2,a.z+.3,3.5,.5*this.heatNow,.24*this.heatNow,.15*this.heatNow,.8);for(let y of[-3,0,3])n.add(a.x+y,a.y+2.4,a.z-1.9,6,.8,.44,.2,1.5)}},Rx=new C(1,0,0),Cx=new C(0,-1,0),Px=new C;var ia=Math.PI/180,Cf=r=>r*r*r*(r*(r*6-15)+10),El=class{constructor(t){this.camera=t,this.mix=1,this.goal=1,this.pan=new _t,this.panTo=new _t,this.zoom=1,this.zoomTo=1,this.shake=0,this.calm=!1,this.eye=new C,this.at=new C,this.a={eye:new C,at:new C},this.b={eye:new C,at:new C},this.pad={left:0,right:0,top:0,bottom:0},this.special=null,this.lens=34,this.centre=0}fit(t,e){this.street=t,this.bench=e,this.panTo.set(0,0),this.pan.set(0,0),this.zoom=this.zoomTo=1}frame(){let t=this.street,e=17*ia,i=t.wide*Ee,n=this.camera.aspect,s=t.near-t.far,a=i*.98/(2*Math.tan(e)*n),o=s*.8/(2*Math.tan(e)),l=Math.max(a,o),h=Math.min(a,o)*(n<1?1.06:1);return{far:n<1?Math.min(l,h*1.18):l*.93,whole:l,W:i,tall:s,half:e,aspect:n}}limits(){let t=this.frame(),e=t.far/this.zoomTo,i=e*Math.tan(t.half)*t.aspect,n=e*Math.tan(t.half)/.74;return[Math.max(this.short?i*.6:0,t.W/2-i*.86),Math.max(this.short?n*.7:0,t.tall/2-n*.72)+(this.zoomTo>1.05?6:0)]}move(t,e){let[i,n]=this.limits();this.panTo.set(ze.clamp(this.panTo.x+t,-i,i),ze.clamp(this.panTo.y+e,-n,n))}scale(t){let e=this.frame();this.zoomTo=ze.clamp(this.zoomTo*t,Math.min(1,e.far/Math.min(e.whole*1.02,Math.max(e.far,130))),3.4),this.move(0,0)}focus(t,e,i){i&&(this.zoomTo=i);let n=this.street;this.panTo.set(t-n.wide*Ee/2,e-this.centre),this.move(0,0)}metresPerPixel(t){let e=this.frame();return 2*e.far/this.zoom*Math.tan(e.half)/t}update(t,e,i){this.short=i<520;let n=this.camera,s=this.street,a=this.bench.group.position,o=1-Math.exp(-t*7),l=this.calm?1.1:.62;this.mix+=ze.clamp(this.goal-this.mix,-t*l,t*l),this.pan.lerp(this.panTo,o),this.zoom+=(this.zoomTo-this.zoom)*o;let h=17*ia,c=n.aspect,u=1-(this.pad.left+this.pad.right)/e,d=1-(this.pad.top+this.pad.bottom)/i,p=Math.max(1.98/(2*Math.tan(h)*c*u),2.02/(2*Math.tan(h)*d)),f=25*ia;this.a.at.set(a.x,a.y+1.46,a.z-.18),this.a.eye.set(a.x,this.a.at.y+Math.sin(f)*p,this.a.at.z+Math.cos(f)*p);let v=this.frame(),m=42*ia,g=Math.atan((i/2-this.pad.bottom+(this.pad.bottom-this.pad.top)*.3)/(i/2)*Math.tan(h)),M=s.near-1-Math.cos(m)*v.far+(1.5+Math.sin(m)*v.far)/Math.tan(m+g);this.centre=this.placed===s.length?this.centre+(M-this.centre)*o:M,this.placed=s.length;let y=ze.lerp(42,35,ze.clamp((this.zoom-1)/2,0,1))*ia,_=v.far/this.zoom;this.b.at.set(s.wide*Ee/2+this.pan.x,1.5,this.centre+this.pan.y),this.b.eye.set(this.b.at.x,this.b.at.y+Math.sin(y)*_,this.b.at.z+Math.cos(y)*_);let T=Cf(1-this.mix);if(this.eye.lerpVectors(this.a.eye,this.b.eye,T),this.at.lerpVectors(this.a.at,this.b.at,Cf(Math.min(1,(1-this.mix)*1.15))),this.eye.y+=Math.sin(T*Math.PI)*3,this.special&&this.special(this,t),n.fov!==this.lens&&(n.fov=this.lens,n.updateProjectionMatrix()),n.position.copy(this.eye),this.shake>.001){this.shake*=Math.exp(-t*7);let E=performance.now()/1e3;n.position.x+=Math.sin(E*51)*this.shake,n.position.y+=Math.sin(E*43)*this.shake}n.up.set(0,1,0),n.lookAt(this.at);let b=this.mix>.5?1:0,x=this.special?0:1;this.ox=(this.ox??0)+((this.pad.right-this.pad.left)/2*(b?1:.8)*x-(this.ox??0))*o,this.oy=(this.oy??0)+((this.pad.bottom-this.pad.top)/2*(b?1:.6)*x-(this.oy??0))*o,n.setViewOffset(e,i,this.ox,this.oy,e,i)}};var Be=6.7,ts=L.W,Qi={layer:V.plaster,tint:[1.15,.95,.7],scale:.4,glow:.34},lr={layer:V.tin,tint:[.16,.62,.5],metal:.2,rough:.6,scale:.25,glow:.3},Tl={layer:V.wood,tint:[.62,.52,.46],scale:.5},Oi=(r,t=[1,.68,.32])=>({layer:V.plaster,tint:t,glow:r,scale:.3}),Al=r=>(r=Math.max(0,Math.min(1,r)),r*r*(3-2*r)),Rl=class{constructor(t){this.shared=t,this.group=new ae,this.solid=Jn(t),this.boatParts=this.boat(),this.tramParts=this.tram(),this.busParts=this.bus(),this.cars=[0,1].map(()=>this.part(this.tramParts)),this.ferry=this.part(this.boatParts),this.coach=this.part(this.busParts),this.lift=0,this.busAt=-1,this.sign=null}part(t){let e=new It(t,this.solid);return e.visible=!1,e.userData.caster=!1,e}build(t,e){this.street=e;for(let n of this.group.children)n.userData.built&&n.geometry.dispose();this.group.clear(),this.group.add(...this.cars,this.ferry,this.coach);for(let n of[...this.cars,this.ferry,this.coach])n.visible=!1;this.leaves=[],this.busAt=-1,this.sign=null,this.rowers=null,this.stops=Array.from({length:t.stop_count},(n,s)=>this.spot(Number(t.stops[s]))),this.stops.length>1&&this.line();let i=[];for(let n=0;n<ts*L.H;n++)t.tiles[n]===L.BRIDGE&&this.bridge(n%ts,Math.floor(n/ts)),t.tiles[n]===L.WATER&&i.push(Math.floor(n/ts));this.canal=i.length?e.at(i[0]+.5):null,e.ferryAt=this.canal===null?null:[1,3.5,this.canal],t.pylon_count&&this.skyline(t)}fixed(t,e=!0){let i=new It(t.geometry(),this.solid);return i.userData.built=!0,i.userData.caster=e,this.group.add(i),i}spot(t){return[(t%ts+.5)*Ee,this.street.at(Math.floor(t/ts)+.5),t]}line(){let t=new he,e=this.stops.length,i={...Tt,tint:[.5,.62,.62],glow:.1};this.bulbs=[],this.stops.forEach(([n,s],a)=>{let[o,l]=this.stops[(a+1)%e],h=Math.hypot(o-n,l-s);if(!(e===2&&a===1)){t.frame(n,0,s,Math.atan2(-(l-s),o-n));for(let c of[-.95,.95])t.box(-.5,Be-.62,c-.09,h+.5,Be-.12,c+.09,i,"fblrtd"),t.box(-.5,Be-.12,c*.72-.05,h+.5,Be,c*.72+.05,{...Tt,tint:[.8,.8,.85],rough:.4},"fbt");for(let c=0;c<h;c+=.95)t.box(c,Be-.2,-1.15,c+.3,Be-.1,1.15,{...Tl,tint:[.34,.3,.32]},"fblrtd");for(let c=3.2,u=0;c<h-2;c+=7.2,u++){for(let d of[-1,1])t.tube([c,0,d*1.5],[c,Be-.6,d*.95],.15,.12,i,7),t.tube([c,0,d*1.5],[c,.5,d*1.5],.3,.22,i,7);t.tube([c,2.4,-1.3],[c,Be-1.1,1.05],.05,.05,i,4),t.tube([c,2.4,1.3],[c,Be-1.1,-1.05],.05,.05,i,4),t.box(c-.12,Be-.9,-1.2,c+.12,Be-.62,1.2,i,"fblrtd");for(let d of[-1,1])t.tube([c,Be-.15,d*1.12],[c,Be+.5,d*1.12],.03,.03,i,4),t.box(c-.09,Be+.42,d*1.12-.09,c+.09,Be+.62,d*1.12+.09,Oi(3.2,[1,.62,.26]),"fblrt");if(u%2===0){let d=c/h;this.bulbs.push([n+(o-n)*d,Be+.2,s+(l-s)*d])}}}});for(let[n,s]of this.stops){t.frame();let a=Be-.15;t.box(n-2.9,a-.2,s-3.3,n+2.9,a,s-1.25,Tl,"fblrtd");for(let o of[-2.6,2.6])t.tube([n+o,0,s-3],[n+o,a,s-3],.12,.12,i,7),t.tube([n+o,a,s-3],[n+o,a+2.7,s-3],.07,.06,i,6);t.quad([n-3.1,a+2.5,s-1.1],[n+3.1,a+2.5,s-1.1],[n+3.1,a+2.95,s-3.5],[n-3.1,a+2.95,s-3.5],[0,.98,.18],lr),t.quad([n+3.1,a+2.46,s-1.1],[n-3.1,a+2.46,s-1.1],[n-3.1,a+2.9,s-3.5],[n+3.1,a+2.9,s-3.5],[0,-.98,-.18],Qi),t.box(n-3.1,a+2.3,s-1.16,n+3.1,a+2.55,s-1.04,Qi);for(let o of[-1.8,0,1.8])t.box(n+o-.3,a+2.2,s-2.2,n+o+.3,a+2.3,s-2,Oi(2.4),"fblrd");for(let o=0;o<11;o++)t.box(n+2.9+o*.34,a-.2-(o+1)*(a/11.6),s-3.2,n+3.3+o*.34,a-(o+1)*(a/11.6),s-2.1,{...Tt,tint:[.36,.4,.42]},"fblrt")}this.fixed(t)}tram(){let t=new he,e=3.3,i=1;t.box(-e,.25,-i,e,1.05,i,lr,"fblr"),t.box(-e-.02,1,-i-.03,e+.02,1.1,i+.03,Qi),t.box(-e,.62,-i-.02,e,.68,i+.02,{...Qi,tint:[1.1,.7,.3]}),t.box(-e,1.1,-i+.04,e,1.92,i-.04,Oi(1.5),"fblr");for(let n=0;n<=8;n++)for(let s of[-1,1])t.box(-e+n*e/4-.06,1.1,s>0?i-.06:-i,-e+n*e/4+.06,1.94,s>0?i:-i+.06,lr);t.box(-e-.08,1.92,-i-.06,e+.08,2.08,i+.06,Qi,"fblrtd"),t.box(-e+.5,2.08,-i*.62,e-.5,2.34,i*.62,{...lr,tint:[.24,.5,.44]});for(let n of[-1,1])t.box(n*e-(n<0?.3:0),.3,-i*.7,n*e+(n>0?.3:0),1,i*.7,lr,"fblrt"),t.box(n*(e+.3)-.03,.6,-.16,n*(e+.3)+.03,.86,.16,Oi(5,[1,.86,.56]),"lr"),t.tube([n*2.1,.2,-i*.8],[n*2.1,.2,i*.8],.22,.22,Tt,9);return t.tube([0,2.3,0],[-.9,3,0],.03,.03,Tt,4),t.tube([-.9,3,0],[0,3.6,0],.03,.03,Tt,4),t.geometry()}bus(){let t=new he,e=3.2,i=1.05,n={layer:V.tin,tint:[1,.2,.16],metal:.2,rough:.55,scale:.25,glow:.3};t.box(-e,.4,-i,e,1.3,i,n,"fblrt"),t.box(-e,1.3,-i+.03,e-.1,2.15,i-.03,Oi(1.3),"fblr"),t.box(-e-.03,1.22,-i-.03,e+.03,1.33,i+.03,Qi);for(let s=0;s<=6;s++)for(let a of[-1,1])t.box(-e+s*e/3-.07,1.3,a>0?i-.05:-i,-e+s*e/3+.07,2.18,a>0?i:-i+.05,n);t.box(-e-.04,2.15,-i-.04,e+.04,2.5,i+.04,n,"fblrtd");for(let[s,a]of[[-2,-i],[-2,i],[2,-i],[2,i]])t.tube([s,.42,a-.12],[s,.42,a+.12],.42,.42,{layer:V.tar,tint:[.3,.3,.34]},14,!0);for(let s of[-.7,.7])t.box(e-.01,.62,s-.15,e+.05,.86,s+.15,Oi(6,[1,.86,.6]),"r"),t.box(-e-.05,.62,s-.12,-e+.01,.8,s+.12,Oi(3,[1,.08,.04]),"l");return t.geometry()}boat(){let t=new he,e={layer:V.tin,tint:[.14,.34,.62],metal:.1,rough:.6,scale:.3,glow:.3},i=10,n=[],s=[];for(let a=0;a<=i;a++){let o=a/i,l=-3.8+o*8,h=1.45*Math.pow(Math.sin(Math.min(1,.28+o*.72)*Math.PI/1.02*(o>.5,1)),.55)*(o>.86?(1-o)/.14*.86+.06:1);n.push([l,.75+o*o*.5,h]),s.push([l*.92,-.3,h*.7])}for(let a=0;a<i;a++)for(let o of[1,-1]){let l=[s[a][0],s[a][1],s[a][2]*o],h=[s[a+1][0],s[a+1][1],s[a+1][2]*o],c=[n[a+1][0],n[a+1][1],n[a+1][2]*o],u=[n[a][0],n[a][1],n[a][2]*o];o>0?t.quad(l,h,c,u,[0,.3,.95],e):t.quad(h,l,u,c,[0,.3,-.95],e);let d=p=>[p[0],p[1]+.16,p[2]];o>0?t.quad(u,c,d(c),d(u),[0,0,1],Qi):t.quad(c,u,d(u),d(c),[0,0,-1],Qi)}for(let a=0;a<i;a++)t.quad([n[a][0],n[a][1],n[a][2]],[n[a+1][0],n[a+1][1],n[a+1][2]],[n[a+1][0],n[a+1][1],-n[a+1][2]],[n[a][0],n[a][1],-n[a][2]],[0,1,0],Tl);t.quad([n[0][0],n[0][1],-n[0][2]],[s[0][0],s[0][1],-s[0][2]],[s[0][0],s[0][1],s[0][2]],[n[0][0],n[0][1],n[0][2]],[-1,0,0],e),t.box(-2.6,.8,-.95,1.2,1.2,.95,Qi),t.box(-2.55,1.2,-.9,1.15,1.9,.9,Oi(1.7),"fblr");for(let a=0;a<=6;a++)for(let o of[-1,1])t.box(-2.6+a*.63-.05,1.2,o*.92-.05,-2.6+a*.63+.05,1.92,o*.92+.05,Qi);t.box(-2.75,1.9,-1.08,1.35,2.02,1.08,{...e,tint:[.5,.16,.14]},"fblrtd"),t.box(-.2,2.02,-.6,1,2.75,.6,Qi),t.box(.98,2.3,-.5,1.02,2.66,.5,Oi(1.5),"lr"),t.box(-.3,2.75,-.7,1.1,2.85,.7,{...e,tint:[.5,.16,.14]},"fblrtd"),t.tube([-1.3,2.02,0],[-1.4,3.2,0],.27,.24,{...e,tint:[.7,.3,.14]},10),t.tube([-1.4,3.2,0],[-1.42,3.4,0],.25,.25,Tt,10,!0),t.tube([2.4,1.2,0],[2.4,3.6,0],.04,.03,Tt,5);for(let a=1;a<9;a++){let o=a/9;t.box(2.4-o*5.6-.05,3.5-Math.sin(o*3.14)*.5-.05,-.05,2.4-o*5.6+.05,3.5-Math.sin(o*3.14)*.5+.05,.05,Oi(3.5),"fblrtd")}return t.box(3.7,1.45,-.1,3.9,1.65,.1,Oi(6,[1,.9,.7]),"fblrt"),t.geometry()}bridge(t,e){let i=(t+.5)*Ee,n=this.street.at(e),s=this.street.deep(e),a=s/2+.06,o=new he,l={...Tt,tint:[.42,.5,.52]};for(let u=0;u<9;u++)o.box(-2.2,-.08,u*a/9,2.2,.06,(u+.92)*a/9,{...Tl,tint:[.6+u%3*.06,.5,.44]},"fblrtd");for(let u of[-2.25,2.25]){o.box(u-.1,-.5,0,u+.1,.12,a,l,"fblrtd");for(let d of[.62,1.1])o.tube([u,d,.1],[u,d,a],.05,.05,l,5);for(let d=0;d<4;d++)o.tube([u,.1,.2+d*(a-.3)/3],[u,1.12,.2+d*(a-.3)/3],.05,.05,l,5)}let h=o.geometry();for(let u of[0,1]){let d=new It(h,this.solid);d.userData.built=!0,d.userData.caster=!1,d.position.set(i,0,u?n+s+.03:n-.03),d.rotation.order="YXZ",d.rotation.y=u?Math.PI:0,this.group.add(d),this.leaves.push(d)}let c=new he;for(let u of[-2.75,2.75])for(let d of[n-.35,n+s+.35])c.box(i+u-.28,0,d-.28,i+u+.28,2,d+.28,{layer:V.brick,tint:[.7,.6,.66],scale:.4}),c.box(i+u-.36,2,d-.36,i+u+.36,2.16,d+.36,{layer:V.sidewalk,tint:[.6,.56,.6],scale:.4},"fblrtd"),c.box(i+u-.13,2.16,d-.13,i+u+.13,2.5,d+.13,Oi(3,[1,.3,.12]),"fblrt");this.fixed(c)}plane(t){return 15+(1-t/this.street.length)*46}skyline(t){let e=this.street,i=t.stroke(L.HOOKS+L.RACK),n=d=>{let p=(i[d*2]*Math.min(t.wide-3,18)+t.wide/2)*Ee,f=e.at((.5-i[d*2+1])*(t.tall-3)+1.5);return new C(p,this.plane(f),f)},s=new Ks(Array.from({length:64},(d,p)=>n(p))),a=new kr(s,420,.62,10),o=a.attributes.position.count,l=new Float32Array(o);for(let d=0;d<o;d++)l[d]=a.attributes.uv.getX(d);a.setAttribute("aAlong",new Lt(l,1)),this.sign=new It(a,new Wt({glslVersion:Jt,uniforms:{...this.shared,uGas:{value:new C(...qe(t.stamps[0].gas))},uCharge:{value:new Float32Array(12)},uAll:{value:0},uReach:{value:0},uMorning:{value:0}},vertexShader:Ct+"in float aAlong; out vec3 vP, vN; out float vA; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; vA = aAlong; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:Ct+"precision highp float;"+we+De+ti+or+"in vec3 vP, vN; in float vA; out vec4 o; uniform vec3 uGas; uniform float uCharge[12], uAll, uReach, uClip, uMorning; void main() { if (uClip > .5 && vP.y < .02) discard; vec3 n = unit(vN), v = unit(cameraPosition - vP), rgb = vec3(.02); float k = clamp(vA, 0., 1.) * 11., f = ramp(.96, 1., uCharge[int(k + .5)]); float on = uAll * ramp(uReach, uReach - .012, vA) * step(.0001, uReach), tip = on * ramp(uReach - .05, uReach, vA) * step(uReach, .999); vec3 c = tube(n, v, uGas, max(f * .16 * step(uReach, .0), on), rgb); c *= 1. + on * .8 + tip * 1.6; c += (1. - on) * uMorning * (vec3(.42, .36, .36) + uGas * .10) * (.35 + .65 * raise(1. - max(dot(n, v), 0.), 1.5) + .25 * max(n.y, 0.)); o = vec4(c, 1.); }"})),this.sign.userData.built=!0,this.sign.userData.caster=!1,this.group.add(this.sign);let h=new he,c={...Tt,tint:[.46,.48,.56]},u={layer:V.plaster,tint:[1,.22,.12],glow:3};this.supports=Array.from({length:t.pylon_count},(d,p)=>{let[f,v]=this.spot(Number(t.pylons[p])),m=n(Math.round(p*63/11)),g=m.y+2.2,M=Math.round(g/3.2),y=T=>1.7-.9*T/g;h.frame();for(let[T,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])h.tube([m.x+T*y(0),0,m.z-1.6+b*y(0)],[m.x+T*y(g),g,m.z-1.6+b*y(g)],.12,.08,c,5);for(let T=0;T<M;T++){let b=T*g/M,x=(T+1)*g/M,E=y(b),P=y(x),R=m.z-1.6;for(let U of[-1,1])h.tube([m.x-E,b,R+U*E],[m.x+P,x,R+U*P],.045,.045,c,3),h.tube([m.x+E,b,R+U*E],[m.x-P,x,R+U*P],.045,.045,c,3),h.tube([m.x-P,x,R+U*P],[m.x+P,x,R+U*P],.05,.05,c,3),h.tube([m.x+U*E,b,R-E],[m.x+U*P,x,R+P],.045,.045,c,3)}h.box(m.x-.16,g,m.z-1.76,m.x+.16,g+.34,m.z-1.44,u,"fblrt");for(let T of[-1,1])h.tube([m.x+T*.5,m.y,m.z-1],[m.x+T*.5,m.y,m.z-.3],.08,.08,c,4);h.box(f-.55,0,v-.4,f+.55,1.5,v+.4,{...lr,glow:.12},"fblrt"),h.box(f-.14,1.5,v-.14,f+.14,1.95,v+.14,u,"fblrt");let _=null;for(let T=0;T<=8;T++){let b=T/8,x=[f+(m.x-f)*b,1.5+(m.y*.45-1.5)*b-Math.sin(b*Math.PI)*2.2,v+(m.z-1.6-v)*b];_&&h.tube(_,x,.05,.05,c,3),_=x}return{x:m.x,y:m.y,z:m.z}}),this.towers=this.fixed(h,!1)}update(t,e,i,n){let s=this.street,a=t.wide*Ee,o=this.stops.length>1?t.has(L.TRAM_TWO)?2:1:0,l=this.stops.length;this.cars.forEach((h,c)=>{if(h.visible=c<o,!h.visible)return;let u=t.tram[c],d=Math.min(l-1,Math.floor(u)),p=this.stops[d],f=this.stops[(d+1)%l],v=Al(u-d),m=p[0]+(f[0]-p[0])*v,g=p[1]+(f[1]-p[1])*v,M=Math.atan2(-(f[1]-p[1]),f[0]-p[0]),y=M-h.rotation.y;y-=Math.round(y/Math.PI)*Math.PI,h.rotation.y+=y*(1-Math.exp(-e*3.5)),h.position.set(m,Be-.02+Math.sin(n*9+c)*.008,g),i.add(m,Be+1.2,g,13,5,3.1,1.3,2)});for(let[h,c]of this.stops)i.add(h,Be+1.6,c-1.5,8,3.4,2,.8,1.5);if(this.stops.length>1)for(let[h,c,u]of this.bulbs)i.add(h,c,u,9,1.5,.85,.34,2);if(this.leaves.length){let h=t.bridge_lift;this.lift+=(h-this.lift)*Math.min(1,e*6);for(let c of this.leaves)c.rotation.x=-this.lift*this.lift*(3-2*this.lift)*1.12}if(this.canal!==null&&t.mode!==1){let h=(t.has(L.FAR_SHORE)?20:40)-t.ferry,c=this.ferry,u=null;t.ferry_load&&h<L.FERRY_PASS+1.5?u=-5+Al(h/(L.FERRY_PASS+1.5))*(a+40):t.ferry<9&&(u=-40+Al(1-t.ferry/9)*35),c.visible=u!==null,u!==null&&(c.position.set(u,-.85+Math.sin(n*1.4)*.06,this.canal),c.rotation.set(Math.sin(n*1.1)*.03,0,Math.sin(n*.9)*.012),i.add(u-.5,1.6,this.canal,10,3.2,1.9,.8,1.5),i.add(u+4,1,this.canal,9,2,1.7,1.2,1))}else t.mode===1&&(this.ferry.visible=!1);if(this.busAt>=0){this.busAt+=e;let h=this.busAt,[c,u,d]=this.busGate,p=this.coach,f=1.9;p.visible=h<11;let v,m,g;if(h<3)v=-26+(1-Math.pow(1-h/3,2))*23,m=f,g=0;else if(h<5.4)v=-3,m=f,g=0;else if(h<7.6){let M=Al((h-5.4)/2.2)*Math.PI;v=-3+Math.sin(M)*f*1.4,m=Math.cos(M)*f,g=M}else{let M=(h-7.6)/3.4;v=-3-M*M*26,m=-f,g=Math.PI}p.position.set(c+v*d,0,u+m),p.rotation.y=d>0?g:Math.PI-g,p.visible?i.add(p.position.x+Math.cos(p.rotation.y)*4.5,1,p.position.z-Math.sin(p.rotation.y)*4.5,8,4,3.2,2,1):this.busAt=-1}if(this.sign){let h=this.sign.material.uniforms,c=h.uGas.value;for(let u=0;u<t.pylon_count;u++){let d=h.uCharge.value[u]=t.pylon_charge[u]/L.PYLON_FILL,p=this.supports[u],f=Math.max(d>=1&&!this.glow?.1:0,(this.glow??0)>u/11?this.glow*1.5:0);f&&i.add(p.x,Math.min(16,p.y*.5),p.z,26,c.x*6*f,c.y*6*f,c.z*6*f,6)}}}callBus(t,e){let i=Number(e.gates[t]),n=i%ts,s=n<e.wide/2?1:-1;n!==0&&n!==e.wide-1||(this.busGate=[s>0?0:e.wide*Ee,this.street.at(Math.floor(i/ts)+.5),s],this.busAt=0)}};var bs={layer:V.leather,tint:[.3,.46,.34],scale:.6,rough:1},Cl={layer:V.plaster,tint:[.8,.56,.42],scale:.3},Ic={layer:V.wood,tint:[.95,.46,.2],scale:.8,rough:.5},hr={layer:V.leather,tint:[.14,.12,.16],scale:.6},Pl=class{constructor(t){this.group=new ae,this.group.visible=!1;let e=Jn(t),i=o=>{let l=new It(o.geometry(),e);return l.userData.caster=!1,this.group.add(l),l},n=new he;n.box(-.62,0,-.4,.62,.34,.4,{layer:V.wood,tint:[.72,.52,.38],scale:.7}),n.box(-.75,0,.75,.35,.13,1.2,hr),n.box(-.7,.131,.8,.3,.14,1.15,{layer:V.leather,tint:[.75,.12,.22],scale:.6},"t"),n.quad([-.75,.13,.75],[.35,.13,.75],[.35,.52,.6],[-.75,.52,.6],[0,.3,.95],{layer:V.leather,tint:[.6,.1,.18],scale:.6});for(let o=0;o<9;o++){let l=-.6+o*37%80/100,h=.86+o*53%24/100;n.tube([l,.14,h],[l,.155,h],.045,.045,{layer:V.tin,tint:[1,.75,.3],metal:.8,glow:.5},8,!0)}n.tube([1.05,0,.1],[1.05,1.5,.1],.035,.03,Tt,6),n.box(.93,1.42,-.02,1.17,1.74,.22,{layer:V.plaster,tint:[1,.66,.3],glow:4},"fblr"),n.box(.89,1.74,-.06,1.21,1.8,.26,Tt,"fblrtd"),i(n);let s=this.body=new he;for(let o of[-1,1])s.tube([o*.13,.34,0],[o*.12,1.15,0],.1,.13,hr,8),s.box(o*.13-.08,.34,-.08,o*.13+.08,.44,.2,hr);s.tube([0,.92,0],[0,1.3,0],.33,.25,bs,12),s.tube([0,1.3,0],[0,1.8,0],.25,.25,bs,12),s.tube([0,1.8,0],[0,1.93,0],.25,.09,bs,12),s.tube([0,1.9,0],[0,1.98,0],.13,.13,{layer:V.leather,tint:[1,.66,.2],scale:.5},10),s.tube([.03,1.96,.02],[.03,2.08,.02],.1,.16,Cl,12),s.tube([.03,2.08,.02],[.03,2.24,.02],.16,.15,Cl,12),s.tube([.03,2.2,.02],[.03,2.24,.02],.3,.3,hr,14,!0),s.tube([.03,2.24,.02],[.03,2.42,.02],.17,.15,hr,14,!0),s.tube([-.1,1.83,.18],[-.34,1.8,.3],.1,.13,Ic,10,!0),s.tube([-.34,1.8,.3],[-.46,1.79,.36],.13,.1,Ic,10,!0),s.tube([-.44,1.8,.36],[-.84,1.8,.56],.025,.02,hr,6),s.tube([-.24,1.72,.02],[-.52,1.52,.26],.085,.07,bs,7),s.tube([-.52,1.52,.26],[-.76,1.76,.5],.07,.05,bs,7),s.tube([-.76,1.74,.5],[-.78,1.84,.54],.055,.04,Cl,7,!0),this.player=i(s);let a=new he;a.tube([0,0,0],[.2,-.16,.22],.085,.07,bs,7),a.tube([.2,-.16,.22],[-.02,.02,.42],.07,.05,bs,7),a.tube([-.02,.02,.42],[-.06,.04,.46],.05,.04,Cl,7,!0),a.tube([-.04,.06,.45],[-.72,.12,.34],.012,.01,Ic,5),this.arm=i(a),this.arm.position.set(.25,1.74,.02),this.group.scale.setScalar(1.14),this.time=0}update(t,e,i){if(this.group.visible=t.busker>0&&t.mode!==1&&t.call("habit",L.BUSKERS)===1,!this.group.visible)return;this.time+=i;let n=t.busker-1;if(this.at!==n||this.street!==e.plan){this.at=n,this.street=e.plan;let h=e.street.shops.find(d=>t.hooks[d.h].tile===n),c=(n%L.W+.5)*Ee,u=e.street.at(Math.floor(n/L.W)+.5);h?h.post?this.group.position.set(h.x+1.7,.15,h.z+.1):h.face?this.group.position.set(h.x+(h.face===1?1.2:-1.2),.15,h.z+2.3):this.group.position.set(h.x+2.35,.15,h.z+1.5):this.group.position.set(c,.02,u),this.group.rotation.y=h?.face===1?.5:h?.face===2?-.5:-.12,e.glitter(this.group.position.x,1.6,this.group.position.z,[1,.7,.35],24)}let s=Math.min(1,t.listening/8),a=this.time*(3.6+s);this.arm.rotation.set(0,Math.sin(a)*.34,Math.sin(a*.5)*.08),this.player.rotation.z=Math.sin(a*.5)*.045,this.player.position.y=Math.abs(Math.sin(a*.5))*.03*s;let o=this.group.position,l=1+s*.8;e.engine.field.add(o.x+1.1,1.8,o.z+.5,10,6.5*l,3.9*l,1.5*l,1.6),t.listening&&Math.random()<i*3*s&&e.sparks.add({x:o.x-.4,y:2.3,z:o.z+.4,vx:(Math.random()-.5)*.7,vy:1.1,vz:0,rgb:[2,1.5,.5],size:.05,life:1.3,g:.3})}};var Nc=(r,t=0,e=1)=>Math.max(t,Math.min(e,r)),Nn=(r,t,e)=>(e=Nc((e-r)/(t-r)),e*e*(3-2*e)),Il=L.DAWN_LENGTH,Lc=[1.6,10.5],na=[36,62],Pf=["uSunColor","uSkyUp","uSkyDown","uFogColor"],Ix={uSunColor:[3.3,1.95,1.08],uSkyUp:[.6,.64,.86],uSkyDown:[.4,.3,.29],uFogColor:[.5,.4,.46]},If=15,Lx=`
in vec3 vP; out vec4 o; uniform float uDay, uSign, uClip; uniform vec3 uGas;
uniform vec3 uEast;
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
float ridge(float az, float k, float seed) { return vnoise(vec2(az * k, seed)) * .6 + vnoise(vec2(az * k * 2.7, seed + 3.)) * .28 + vnoise(vec2(az * k * 9., seed + 5.)) * .09 + vnoise(vec2(az * k * 31., seed + 7.)) * .03; }
void main() {
  vec3 d = unit(vP - cameraPosition); if (uClip > .5) d.y = abs(d.y);
  float az = angle(d.x, -d.z), up = max(d.y, 0.), toSun = max(dot(d, unit(vec3(uEast.x, uEast.y - (1. - uDay) * .22, uEast.z))), 0.), side = max(dot(unit(vec2(d.x, d.z)), unit(uEast.xz)), 0.);
  vec3 night = mix(vec3(.095, .046, .135), vec3(.020, .017, .062), ramp(0., .5, up));
  vec3 low = mix(vec3(.62, .40, .50), vec3(1.65, .80, .34), raise(side, 3.)), mid = mix(vec3(.46, .46, .66), vec3(1.0, .68, .52), raise(side, 4.));
  vec3 day = mix(mix(low, mid, ramp(0., .20, up)), vec3(.17, .27, .52), ramp(.10, .62, up));
  vec3 c = mix(night, day, uDay);
  // Stars, for as long as it is dark.
  vec2 g = vec2(az * 60., up * 90.), i = floor(g); float s = hash21(i + 2.);
  c += vec3(.8, .85, 1.) * step(.972, s) * ramp(.16, .02, length(fract(g) - .5 - (vec2(hash21(i), hash21(i + 9.)) - .5) * .6)) * ramp(.08, .3, up) * (1. - uDay) * (.4 + .6 * hash21(i + 5.));
  // Cloud, lit from beneath: by the sign at night, by the sun in the morning.
  vec2 q = d.xz / (up + .13); float w = uTime * .012, f = fbm(q * vec2(.55, 1.15) + vec2(w, 3.)), f2 = fbm(q * vec2(.55, 1.15) + vec2(w + .10, 3.16));
  float cover = ramp(.44, .74, f) * ramp(.02, .14, up), under = clamp((f - f2) * 5. + .45, 0., 1.);
  float near = exp(-az * az * 2.6) * exp(-up * up * 7.);
  vec3 dark = vec3(.050, .034, .085) + uGas * near * uSign * (.16 + .30 * under), warm = mix(vec3(.50, .40, .50), mix(vec3(1.3, .58, .42), vec3(2.1, 1.05, .42), side), under);
  c = mix(c, mix(dark, warm, uDay), cover * mix(.85, .72, uDay));
  c += uGas * near * uSign * .045;
  // The sun itself, and the air around it.
  c += uDay * (vec3(9., 5.6, 2.6) * ramp(.99972, .99982, toSun) + vec3(1.5, .72, .26) * raise(toSun, 60.) * .8 + vec3(.9, .42, .2) * raise(toSun, 9.) * .35);
  // Hills across the back of the city, one behind another, with somebody still up here and there.
  for (int k = 0; k < 3; k++) {
    float fk = float(k), h = (.150 - fk * .034) * (.45 + ridge(az + fk * 1.7, 2.1 + fk * .8, fk * 9. + 1.)) + .012;
    if (d.y < h) {
      float in_ = clamp((h - d.y) / max(h, 1e-3), 0., 1.);
      vec3 nightHill = mix(vec3(.050, .030, .088), vec3(.030, .017, .052), fk * .5) + uGas * near * uSign * .05 * (1. - in_), dayHill = mix(mix(vec3(.46, .36, .46), vec3(.95, .55, .38), side * .8), mix(vec3(.24, .19, .27), vec3(.46, .28, .24), side * .7), fk * .5);
      c = mix(mix(nightHill, dayHill, uDay), mix(vec3(.085, .040, .115), vec3(.80, .52, .44), uDay), in_ * .55);
      vec2 r = vec2(az * (190. + fk * 40.), d.y * (330. + fk * 60.)), e = floor(r), b = abs(fract(r) - .5); float lit = hash21(e + fk * 31.);
      float busy = ramp(.35, .75, vnoise(e * .11 + fk * 5.));
      c += vec3(1.5, .72, .24) * step(1. - .20 * busy, lit) * step(b.x, .22) * step(b.y, .28) * ramp(.02, .10, in_) * (.35 + lit * lit) * (1. - uDay * .85) * (.55 + fk * .25);
    }
  }
  o = vec4(c, 1.);
}`,Ll=class{constructor(t){this.shared=t,this.group=new ae,this.group.visible=!1,this.uniforms={...t,uDay:{value:0},uSign:{value:0},uGas:{value:new C(2,.3,.7)},uEast:{value:new C(.46,.19,-.86).normalize()}},this.dome=new It(new gs(400,48,24),new Wt({glslVersion:Jt,side:je,depthWrite:!1,uniforms:this.uniforms,vertexShader:Ct+"out vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Ct+"precision highp float;"+we+ti+Lx})),this.dome.frustumCulled=!1,this.dome.renderOrder=-5,this.group.add(this.dome),this.day=0,this.running=!1,this.rung=new Float32Array(If)}build(t,e){this.world=e,this.running=!1,this.day=0,this.group.visible=!1,this.off=-1,this.moved=!1;for(let s of this.group.children)s.userData.built&&s.geometry.dispose();if(this.group.clear(),this.group.add(this.dome),this.boats=[],this.crowd=[],!t.pylon_count)return;this.night=Object.fromEntries(Pf.map(s=>[s,this.shared[s].value.clone()])),this.nightSun=this.shared.uSunDir.value.clone(),this.nightLean=e.engine.final.uniforms.uLean.value.clone(),this.sunDir=this.uniforms.uEast.value;let i=t.wide*Ee,n=e.street.length;this.cx=i/2,this.quay=n,this.shore=n+78,this.shoreline(),this.fleet()}shoreline(){let t=new he,e=this.shore,i=this.cx,n={layer:V.brick,tint:[.7,.6,.66],scale:.4},s={layer:V.sidewalk,tint:[.72,.64,.7],scale:.3},a={layer:V.tar,tint:[.5,.46,.5],metal:.6},o={layer:V.wood,tint:[.62,.46,.4],scale:.5};t.box(i-90,-2,e-.6,i+90,2,e+.5,n,"fbt"),t.box(i-90,2,e-.75,i+90,2.22,e+.65,s,"fbt"),t.box(i-90,-2,e+.5,i+90,1.3,e+40,s,"t");for(let u of[-1,1]){t.box(i+u*15-1.4,.1,e-13,i+u*15+1.4,.3,e-.6,o,"fblrt");for(let d=0;d<5;d++)for(let p of[-1.3,1.3])t.tube([i+u*15+p,-1.6,e-1.5-d*2.7],[i+u*15+p,.85,e-1.5-d*2.7],.14,.12,o,7,!0)}this.lanterns=[];let l=(u,d,p)=>{t.tube([u,d<0?.3:2.2,e+d],[u,p,e+d],.07,.05,a,6),t.box(u-.17,p-.55,e+d-.17,u+.17,p-.05,e+d+.17,{layer:V.plaster,tint:[1,.58,.22],glow:11},"fblr"),t.box(u-.22,p-.05,e+d-.22,u+.22,p+.06,e+d+.22,a,"fblrt"),this.lanterns.push([u,p,e+d])};for(let u=-5;u<=5;u++)u&&l(i+u*7.5,.1,5.2);for(let u of[-1,1])l(i+u*13.8,-12.6,3.2);for(let u=-5;u<5;u++)for(let d=1;d<9;d++){let p=d/9,f=i+(u+p)*7.5,v=5.2-Math.sin(p*Math.PI)*.8;t.box(f-.06,v-.06,e+.04,f+.06,v+.06,e+.16,{layer:V.plaster,tint:[1,.66,.3],glow:8},"fblrtd")}let h=new It(t.geometry(),this.world.traffic.solid);h.userData.built=!0,this.group.add(h);let c=u=>Math.abs(Math.sin(u*91.7)*4375.5)%1;for(let u=0;u<62;u++){let d=c(u),p=u%3;this.crowd.push([i+(d-.5)*74+(c(u+50)-.5)*2,e+(p===0?1.2:p===1?2.2:3.4)+c(u+9)*.5,1.3,Math.PI+(c(u+3)-.5)*.7,c(u+7)])}for(let u=0;u<18;u++)this.crowd.push([i+(u%2?1:-1)*(2.2+c(u+80)*15),e+13+c(u+90)*8,1.3,Math.PI+(c(u+95)-.5)*.5,c(u+99)]);this.morning=[];for(let u=0;u<38;u++){let d=i-38+u%19*4.1+c(u)*2,p=this.quay+1.5+(u>18?1.1:0)+c(u+60)*.5,f=3+u%2;for(let v=0;v<f;v++){let m=v/f*6.283+c(u+5)*6;this.morning.push([d+Math.sin(m)*.8,p+Math.cos(m)*.55,.02,v===0?c(u)-.5:m+Math.PI+(c(u*7+v)-.5)*.8,c(u*11+v)])}}for(let u of[-1,1])for(let d=0;d<5;d++)this.crowd.push([i+u*15+(c(d+20+u)-.5)*1.8,e-4-d*1.8,.3,Math.PI+(c(d+30)-.5)*.9,c(d+40+u)])}fleet(){let t=this.world.traffic;for(let e=0;e<If;e++){let i=new It(t.boatParts,t.solid);i.visible=!1,this.group.add(i);let n=Math.abs(Math.sin(e*37.3)*999)%1;this.boats.push({m:i,x:(e%5-2)*21+(n-.5)*15,start:13+e*2.5+n*2,pace:2.2+n*.9,r:n,ring:9})}}get holding(){return this.running&&!this.free}get far(){return this.running&&this.t>15&&this.t<na[1]+1}ring(t,e){if(!this.far)return-1;let i=-1,n=60;if(this.boats.forEach((s,a)=>{if(!s.m.visible)return;if(t===void 0){s.ring>1.2&&(i<0||s.ring>this.boats[i].ring)&&(i=a);return}let[o,l]=this.world.screen(s.m.position.x,1.5,s.m.position.z),h=Math.hypot(t-o,e-l);h<n&&(n=h,i=a)}),i>=0){let s=this.boats[i],a=s.m.position;s.ring=0,this.world.sparks.burst(a.x,3.4,a.z,26,[2.2,1.5,.6],4,{size:.12,streak:.05,g:-3,life:1.1})}return i}path(t){let e=this.cx,i=this.quay,n=this.shore,s=t?1:0;return[[0,null],[5.5,[e-26,25+s*8,i+52+s*40],[e-8,33,i*.45]],[11,[e-14,17,i+78+s*50],[e-2,31,i*.45]],[21,[e-4,4.4+s*.8,n+11+s*17],[e,18+s*9,i*.45]],[36,[e+2,4.3+s*.8,n+10.4+s*17],[e+1,18+s*9,i*.45]],[50,[e+5,4.8+s*.8,n+9+s*17],[e+3,18.5+s*8,i*.45]],[61,[e+1,11,i+42+s*22],[e+6,14,i*.5]],[Il-3,[e-5,5.6+s*2,i+23+s*22],[e+4,8.4+s*3,i-20]],[Il+999,[e-5,5.6+s*2,i+23+s*22],[e+4,8.4+s*3,i-20]]]}camera(t,e){let i=this.t,n=t.camera,s=n.aspect<1,a=this.path(s);if(this.from??={eye:t.eye.clone(),at:t.at.clone()},a[0]=[0,this.from.eye.toArray(),this.from.at.toArray()],t.calm){let o=i<11?a[2]:i<61?a[4]:a[7];t.eye.set(...o[1]),t.at.set(...o[2]),this.fade=Math.max(1-Math.abs(i-.4)/.7,1-Math.abs(i-11)/.7,1-Math.abs(i-61)/.7)}else{this.fade=0;let o=0;for(;o<a.length-2&&i>=a[o+1][0];)o++;let l=a[Math.max(0,o-1)],h=a[o],c=a[o+1],u=a[Math.min(a.length-1,o+2)],d=c[0]-h[0],p=Nc((i-h[0])/d),f=(v,m)=>{let g=o?(c[v][m]-l[v][m])/(c[0]-l[0])*d:0,M=u===c?0:(u[v][m]-h[v][m])/(u[0]-h[0])*d,y=p*p,_=y*p;return(2*_-3*y+1)*h[v][m]+(_-2*y+p)*g+(3*y-2*_)*c[v][m]+(_-y)*M};t.eye.set(f(1,0),f(1,1),f(1,2)),t.at.set(f(2,0),f(2,1),f(2,2))}t.lens=s?34+40*Nn(0,10,i)-16*Nn(54,70,i):34+7*Nn(0,8,i)}begin(t){if(this.running=!0,this.from=null,this.fade=0,this.free=!1,t)return this.release();this.world.camera.special=(e,i)=>this.camera(e,i)}release(){this.free=!0,this.fade=0,this.world.camera.special=null,this.world.camera.lens=34}end(){this.running&&(this.running=!1,this.world.camera.special=null,this.world.camera.lens=34,this.group.visible=!1,this.world.rain.mesh.visible=!0,this.shared.uSunHaze.value.setRGB(0,0,0))}update(t,e,i){let n=this.world;if(!(t.pylon_count>0&&(t.mode===1||t.mode===2&&t.district===7))){this.running&&this.end();return}this.running||this.begin(t.mode===2),this.t=t.mode===1?t.dawn:Il,t.mode===2&&(this.off=Math.max(0,this.off)+e);let a=this.t,o=Nn(Lc[0],Lc[1],a),l=this.day=Nn(na[0],na[1],a),h=t.mode===2?this.lit?1-Nn(0,1.8,this.off):0:1,c=n.engine,u=this.shared;t.mode===1&&(this.lit=!0);let d=o*h*(1-l);this.group.visible=!0,this.dome.position.copy(c.camera.position),this.uniforms.uDay.value=l,this.uniforms.uSign.value=o*h*(1-l*.75);let p=Nn(44,na[1]+4,a),f=1-Nn(30,43,a),v=a>43.5;v!==this.up&&(this.up=v,u.uSunDir.value.copy(v?this.sunDir:this.nightSun),c.castShadow(new C(this.cx,0,this.quay/2),Math.hypot(this.cx*2,this.quay)*.55));for(let M of Pf){let y=u[M].value,_=this.night[M],T=Ix[M];M==="uSunColor"?y.setRGB(...v?T.map(b=>b*p):[_.r*f,_.g*f,_.b*f]):(y.setRGB(_.r+(T[0]-_.r)*l,_.g+(T[1]-_.g)*l,_.b+(T[2]-_.b)*l),M==="uSkyUp"&&y.setRGB(y.r+this.uniforms.uGas.value.x*d*.05,y.g+this.uniforms.uGas.value.y*d*.05,y.b+this.uniforms.uGas.value.z*d*.05))}if(this.settled=this.free?Math.min(1,(this.settled??1)+e*.4):0,this.settled)for(let[M,y]of[["uSkyUp",[1.12,.8,.62]],["uSkyDown",[.56,.36,.3]],["uFogColor",[.62,.42,.36]]])u[M].value.lerp(Dx.setRGB(...y),this.settled*l);c.final.uniforms.uLean.value.copy(this.nightLean).lerp(Nx,l),c.final.uniforms.uFade.value=Nc(this.fade),u.uSunHaze.value.setRGB(.72*p,.36*p,.16*p),u.uFogDensity.value=.0026-l*4e-4,c.fog.uniforms.uThick.value=.014*(1-l*.85),c.exposure=1.5-l*.42,u.uRain.value+=((1-Nn(8,24,a))*.25-u.uRain.value)*Math.min(1,e*1.5),u.uAwake.value=1;let m=n.traffic.sign.material.uniforms,g=m.uGas.value;this.uniforms.uGas.value.copy(g),n.traffic.sign.visible=n.traffic.towers.visible=!(this.free&&t.mode===2),m.uMorning.value=l,m.uReach.value=a<Lc[0]?0:o,m.uAll.value=h*(1-l*.35),n.traffic.glow=o*h*(1-l*.8),n.rain.mesh.visible=a<24;for(let M of this.boats){let y=a-M.start;if(M.m.visible=y>0&&a<Il+1,M.ring+=e,!M.m.visible)continue;let _=Math.min(y*M.pace,this.shore-this.quay-9-M.r*9),T=this.shore-6-_,b=M.ring<1.5?Math.sin(M.ring*11)*.1*(1.5-M.ring):0;M.m.position.set(this.cx+M.x*(1-_/260)+Math.sin(y*.25+M.r*9)*.8,-.85+Math.sin(n.time*1.3+M.r*20)*.07,T),M.m.rotation.set(Math.sin(n.time*1.1+M.r*9)*.035+b,Math.PI/2+(M.r-.5)*.5,Math.sin(n.time*.8+M.r*5)*.015)}n.folk.extras=a>58?this.morning:a>10?this.crowd:null,n.folk.dry=l>.25||a>12&&a<na[1],n.folk.morning=l,i.dim=1-l*.82}},Nx=new C(1,1,1),Dx=new Ft;var _n=L.W,Bl=()=>{let r=new pi;return r.setAttribute("position",new Lt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),r},es=(r,t,e,i)=>{let n=new Ye(new Float32Array(e*i),i);return n.setUsage(Zi),r.setAttribute(t,n),n},Nl=class{constructor(t,e){let i=Bl(),n=new Float32Array(e*4);for(let s=0;s<e*4;s++)n[s]=Math.random();i.setAttribute("aSeed",new Ye(n,4)),i.instanceCount=e,this.mesh=new It(i,new Wt({glslVersion:Jt,transparent:!0,depthWrite:!1,blending:fn,uniforms:{...t,uCentre:{value:new C},uSpan:{value:40}},vertexShader:Ct+"precision highp float;"+De+`in vec4 aSeed; uniform vec3 uCentre; uniform float uSpan, uTime, uRain; out vec2 vU; out vec3 vC;
        void main() { float on = step(aSeed.w, .12 + uRain); vec3 p; p.xz = uCentre.xz + (fract(aSeed.xy + uCentre.xz / uSpan * -1.) - .5) * uSpan; float fall = fract(aSeed.z - uTime * (1.25 + aSeed.w * .4)); p.y = fall * 17.; p.x += p.y * .06;
          vec3 rgb, dir; readField(p, rgb, dir); vC = rgb * .16 + vec3(.040, .042, .065); vec3 side = unit(cross(vec3(.06, 1., 0.), cameraPosition - p));
          float far = distance(cameraPosition, p); vec3 w = p + side * position.x * (.0035 + far * .00042) + vec3(.06, 1., 0.) * position.y * (.42 + aSeed.w * .3); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); gl_Position.z += (1. - on) * 1e6; }`,fragmentShader:Ct+"in vec2 vU; in vec3 vC; out vec4 o; void main() { o = vec4(vC * max(0., 1. - abs(vU.y)) * max(0., 1. - abs(vU.x)) * 1.5, 1.); }"})),this.mesh.frustumCulled=!1}update(t,e){this.mesh.material.uniforms.uCentre.value.copy(t),this.mesh.material.uniforms.uSpan.value=Math.max(12,Math.min(95,e*1.25))}},Dl=class{constructor(t,e=420){this.max=e,this.list=[];let i=this.g=Bl();this.where=es(i,"aWhere",e,4),this.what=es(i,"aWhat",e,4),this.go=es(i,"aGo",e,4),this.mesh=new It(i,new Wt({glslVersion:Jt,transparent:!0,depthWrite:!1,blending:fn,uniforms:t,vertexShader:Ct+"in vec4 aWhere, aWhat, aGo; out vec2 vU; out vec4 vC; flat out float vK; void main() { vec3 p = aWhere.xyz; vec3 up = aGo.xyz * aGo.w; vec3 e = unit(cameraPosition - p); vec3 a = length(up) > .001 ? up : vec3(0., aWhere.w, 0.); vec3 s = unit(cross(a, e)) * aWhere.w; if (length(up) <= .001) a = unit(cross(e, s)) * aWhere.w; vU = position.xy; vC = aWhat; vK = length(up); gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.x + a * position.y, 1.); }",fragmentShader:Ct+"in vec2 vU; in vec4 vC; flat in float vK; out vec4 o; void main() { float r = length(vU); float a = vC.a > 1.5 ? ramp(1., .8, r) * (.55 + .45 * ramp(.62, .74, r)) : ramp(1., 0., r); o = vec4(vC.rgb * a * a, 1.); }"})),this.mesh.frustumCulled=!1}add(t){this.list.length>=this.max&&this.list.shift(),this.list.push({life:1,age:0,g:-6,drag:.5,size:.03,streak:0,coin:0,...t})}burst(t,e,i,n,s,a=2.4,o={}){for(let l=0;l<n;l++){let h=Math.random()*6.28,c=Math.random()*1.6-.3,u=a*(.4+Math.random());this.add({x:t,y:e,z:i,vx:Math.cos(h)*Math.cos(c)*u,vy:Math.sin(c)*u+a*.4,vz:Math.sin(h)*Math.cos(c)*u,rgb:s,life:.35+Math.random()*.5,streak:.025,...o})}}update(t){let e=0;this.list=this.list.filter(i=>(i.age+=t)<i.life);for(let i of this.list){i.vy+=i.g*t;let n=Math.exp(-t*i.drag);i.vx*=n,i.vy*=n,i.vz*=n,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.y<.05&&i.g<0&&(i.y=.05,i.vy*=-.35);let s=1-i.age/i.life,a=Math.min(1,s*2.2);this.where.setXYZW(e,i.x,i.y,i.z,i.size),this.what.setXYZW(e,i.rgb[0]*a,i.rgb[1]*a,i.rgb[2]*a,i.coin?2:1),this.go.setXYZW(e,i.vx,i.vy,i.vz,i.streak),e++}this.g.instanceCount=e;for(let i of[this.where,this.what,this.go])i.needsUpdate=!0}},Ul=class{constructor(t){let e=this.g=Bl(),i=L.HOOKS+4;this.where=es(e,"aWhere",i,4),this.what=es(e,"aWhat",i,4),this.mesh=new It(e,new Wt({glslVersion:Jt,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:t.uTime},vertexShader:Ct+"in vec4 aWhere, aWhat; out vec2 vU; out vec4 vC; void main() { vU = position.xy; vC = aWhat; vec4 v = viewMatrix * vec4(aWhere.xyz, 1.); v.xy += position.xy * aWhere.w; gl_Position = projectionMatrix * v; }",fragmentShader:Ct+`in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime; void main() { float r = length(vU), a = angle(vU.y, vU.x), k = vC.a, w = fwidth(r) * 1.4, ring = 0., fill = 0.;
        if (k < 1.5) { ring = ramp(w, 0., abs(r - .62)) * step(.42, abs(fract(a * 1.9098593 + uTime * .08) - .5) + .18); fill = ramp(.62, .0, r) * .10; }         // free
        else if (k < 2.5) { float p = fract(uTime * .6); ring = ramp(w * 1.6, 0., abs(r - .62)) + ramp(w * 2., 0., abs(r - .62 - p * .34)) * (1. - p); fill = ramp(.62, 0., r) * .22; } // the best of them
        else { float c = abs(abs(fract(a / 1.5708) - .5) - .0); ring = ramp(w * 1.8, 0., abs(r - .78)) * step(.24, c); fill = ramp(.12, .0, abs(r - .7)) * .08; }              // chosen
        o = vec4(vC.rgb, clamp(ring + fill, 0., 1.)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20}begin(){this.n=0}put(t,e,i,n,s,a){let o=this.n++;this.where.setXYZW(o,t,e,i,n),this.what.setXYZW(o,...s,a)}end(t){this.g.instanceCount=t>.5?0:this.n,this.where.needsUpdate=this.what.needsUpdate=!0}},Fl=class{constructor(t){let i=this.g=new pi,n=[],s=[];for(let a=0;a<=28;a++)if(n.push(a/28,-1,0,a/28,1,0),a<28){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}i.setAttribute("position",new Lt(new Float32Array(n),3)),i.setIndex(s),this.from=es(i,"aFrom",L.HOOKS+1,4),this.to=es(i,"aTo",L.HOOKS+1,4),this.tint=es(i,"aTint",L.HOOKS+1,4),this.mesh=new It(i,new Wt({glslVersion:Jt,transparent:!0,depthWrite:!1,side:Re,uniforms:{uTime:t.uTime,uShow:{value:1}},vertexShader:Ct+"in vec4 aFrom, aTo, aTint; out vec2 vU; out vec4 vC; uniform float uShow; vec3 at(float t) { vec3 m = (aFrom.xyz + aTo.xyz) * .5; m.y = min(aFrom.y, aTo.y) - 1.2 + max(aFrom.y, aTo.y) * .25; m.y = max(m.y, 3.4); return mix(mix(aFrom.xyz, m, t), mix(m, aTo.xyz, t), t); } void main() { float t = position.x; vec3 p = at(t), d = at(min(1., t + .02)) - at(max(0., t - .02)); vec3 s = unit(cross(d, cameraPosition - p)); float w = mix(.035, .10, uShow); vU = position.xy; vC = aTint; gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.y * w, 1.); }",fragmentShader:Ct+"in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime, uShow; void main() { float d = abs(vU.y), p = fract(vU.x * 1. - vC.a); float swell = ramp(.30, .0, min(p, 1. - p)); float arrow = ramp(.2, .0, abs(fract(vU.x * 5. - uTime * .5) - .5 + d * .25)) * uShow; o = vec4(vC.rgb * (.35 + swell * 1.8 + arrow * 1.2), max(0., 1. - d * d) * mix(.45, .95, max(uShow, swell))); }"})),this.mesh.frustumCulled=!1}update(t,e,i,n){let s=0,a=!i||i.length>1,o=h=>e.shops.find(c=>c.h===h)?.sign,l=(h,c,u,d)=>{this.from.setXYZW(s,...h,0),this.to.setXYZW(s,...c,0);let p=qe(u);this.tint.setXYZW(s,...p.map(f=>.15+f),d),s++};for(let h=0;h<t.hook_count;h++){let c=t.signs[h].link;t.signs[h].on&&c&&(!i||i.length<2||i.includes(h))&&l(o(h),o(c-1),t.signs[c-1].gas,t.pulse%1)}n&&l(o(n[0]),o(n[1]),t.signs[n[1]].gas,t.pulse%1),this.g.instanceCount=s,this.mesh.material.uniforms.uShow.value+=((a?1:0)-this.mesh.material.uniforms.uShow.value)*.12;for(let h of[this.from,this.to,this.tint])h.needsUpdate=!0}},kl=class{constructor(t){this.ground=t.uniforms,this.data=new Uint8Array(_n*L.H*4),this.texture=new xi(this.data,_n,L.H,Ie,Ne),this.texture.magFilter=this.texture.minFilter=pe,this.ground.uPaths.value=this.texture,this.goal=0,this.key=""}show(t,e,i,n){if(e===null){this.goal=0;return}this.goal=1;let s=qe(n);this.ground.uPathTint.value.set(...s);let a=`${e} ${i.toFixed(1)} ${t.district} ${t.mode}`;if(a===this.key)return;this.key=a;let o=this.data,l=e*_n*L.H,h=t.steps;for(let c=0;c<_n*L.H;c++){let u=h[l+c],d=u<250;o[c*4]=d?Math.min(255,u*8):0,o[c*4+1]=d&&u<=i?255*(.35+.65*(1-u/(i+1))):0}for(let c=0;c<_n*L.H;c++)if(h[l+c]>=250){let u=0,d=0;for(let p of[c-1,c+1,c-_n,c+_n])p>=0&&p<_n*L.H&&h[l+p]<250&&(d+=h[l+p],u++);o[c*4]=u?Math.min(255,d/u*8):0,u&&(o[c*4+1]=Math.max(...[c-1,c+1,c-_n,c+_n].map(p=>h[l+p]<250?o[p*4+1]:0))*.8)}this.texture.needsUpdate=!0}update(t){let e=this.ground.uPathOn;e.value+=(this.goal-e.value)*Math.min(1,t*8)}},Ol=class{constructor(t,e){let i=this.g=Bl();i.setAttribute("aSpot",e.spot),i.setAttribute("aKind",e.kind),i.setAttribute("aMood",e.mood),this.folk=e,this.mesh=new It(i,new Wt({glslVersion:Jt,transparent:!0,depthWrite:!1,uniforms:t,vertexShader:Ct+`in vec4 aSpot, aKind, aMood; out vec2 vU; flat out float vW; flat out vec3 vC; const vec3 C[3] = vec3[3](${Rc.map(n=>`vec3(${n.join(",")})`)}); void main() { vU = position.xy; vW = aKind.y; vC = C[int(aKind.y)]; vec4 v = viewMatrix * vec4(aSpot.x, 3.45 + aMood.w, aSpot.y, 1.); v.xy += position.xy * .52; gl_Position = projectionMatrix * v; }`,fragmentShader:Ct+`in vec2 vU; flat in float vW; flat in vec3 vC; out vec4 o; void main() { vec2 p = vU * 1.25; float d; if (vW < .5) { d = max(length(p - vec2(0., .25)) - .75, p.y - .25); d = min(d, max(abs(p.x + p.y * .3 - .35) - .07, abs(p.y - .5) - .35)); } else if (vW < 1.5) { float a = angle(p.x, p.y), k = 6.2832 / 5.; a = mod(a + k * .5, k) - k * .5; vec2 q = length(p) * vec2(sin(abs(a)), cos(a)); vec2 e = vec2(.18, .25) - vec2(0., .85); d = (e.y * (q.x) - e.x * (q.y - .85)) / length(e); } else { d = max(length(p) - .8, .62 - length(p - vec2(.38, .18))); }
        float w = fwidth(d); float a = ramp(w, -w, d - .12); float i = ramp(w, -w, d); o = vec4(mix(vec3(.02, .01, .03), vC * 1.3 + .12, i), a * .95); }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}update(){this.g.instanceCount=this.folk.count}};var Gl=class r{static async load(t,e,i,n=()=>{}){let s=new ul(t,af[i]),a=await of(e+"tex/",i==="low"?512:1024,i==="high"?8:4);n(.6),s.shared.uAlbedo.value=a.albedo,s.shared.uNormal.value=a.normal;let o=await wl.load(s.shared,e+"dot.bin");return n(.9),new r(s,o)}constructor(t,e){let i=t.shared;this.engine=t,this.bench=e,this.street=new xl(i),this.signs=new yl(i),this.folk=new _l(i,t.tier.folkDetail),this.rain=new Nl(i,t.tier.rain),this.sparks=new Dl(i),this.markers=new Ul(i),this.wires=new Fl(i),this.reach=new kl(this.street.ground),this.wishes=new Ol(i,this.folk),this.camera=new El(t.camera),this.traffic=new Rl(i),this.busker=new Pl(i),this.finale=new Ll(i),this.time=0,this.kick=new Float32Array(L.HOOKS),this.look={layers:1,big:1,hide:-1,wake:(n,s)=>this.wake(n,s),chase:null},this.steady=!1,t.scene.add(this.traffic.group,this.street.group,this.signs.group,this.folk.group,this.busker.group,e.group,this.finale.group,this.rain.mesh,this.sparks.mesh,this.wires.mesh,this.markers.mesh,this.wishes.mesh),t.mirrorHidden.push(this.folk.shade,this.rain.mesh,this.markers.mesh,this.wires.mesh,this.sparks.mesh,this.wishes.mesh,e.group),this.view={near:1,ghost:!0,done:0,aim:null,look:null,pose:""},this.fly=null}build(t){this.engine.field.fit(this.street.build(t)),this.traffic.build(t,this.street),this.engine.mirrorHidden=this.engine.mirrorHidden.filter(e=>e!==this.floor),this.floor=this.street.floorMesh,this.engine.mirrorHidden.push(this.floor),this.bench.place(this.street.shopX,this.street.roofY,this.street.shopZ),this.finale.end(),this.camera.fit(this.street,this.bench),this.engine.exposure=1.5,this.engine.field.dim=1,this.engine.final.uniforms.uFade.value=0,this.folk.extras=null,this.folk.dry=!1,this.folk.morning=0,this.engine.shared.uSunDir.value.set(-.4,.8,.3).normalize(),this.engine.shared.uSunColor.value.setRGB(.2,.19,.36),this.traffic.glow=0,this.engine.final.uniforms.uLean.value.set(...gf(this.engine.shared,t)),this.engine.castShadow(new C(t.wide*Ee/2,0,this.street.length/2),Math.hypot(t.wide*Ee,this.street.length)*.55),this.finale.build(t,this),this.signs.syncStrokes(t),this.kick.fill(9),this.reach.key="",this.plan=`${t.district} ${t.mode} ${t.plan_number}`}wake(t){let e=this.kick[t];return e>1.5||this.steady?Math.min(1,e*2):e<.28?Math.sin(e/.28*Math.PI)*.55:e<.5?.06:e<.85?.06+Math.sin((e-.5)/.35*Math.PI)*.75:Math.min(1,.15+(e-.85)*1.6)}strike(t){this.kick[t]=0}coin(t,e,i,n){for(let s=0;s<(n?3:1);s++)this.sparks.add({x:t+(Math.random()-.5)*.8,y:e,z:i,vx:(Math.random()-.5)*1.6,vy:3.4+Math.random(),vz:.8,rgb:n?[2.2,1.7,.6]:[1.9,1.1,.4],size:.13,coin:1,life:.85,g:-9})}glitter(t,e,i,n,s){this.sparks.burst(t,e,i,s,n.map(a=>.3+a*2),5,{size:.05,streak:.035,life:.5+Math.random()*.5,g:-7})}star(t,e,i){this.sparks.burst(t,e,i,9,[2,1.6,.7],2.6,{size:.05,streak:.02,g:-2,life:.7})}burst(t,e){let i=this.spot(t);i&&this.glitter(...i.sign,qe(e),40)}puff(t,e){let i=this.spot(t);i&&this.sparks.burst(...i.sign,24,e,2.6,{size:.04,streak:.03})}lease(t,e){this.street.lease(e,t.hooks[e].kind===L.BOARD)}spot(t){return this.street.shops.find(e=>e.h===t)}carry(t,e,i,n){let s=this.spot(e),a=this.bench.world(0,0),o=new C(...s.sign);this.fly={slot:t,hook:e,gas:i,t:0,a,b:o,scale:s.size??(s.post?2.1:s.theatre?3.4:2.9),done:n},this.look.hide=e}screen(t,e,i){let n=new C(t,e,i).project(this.engine.camera);return[(n.x+1)/2*this.width,(1-n.y)/2*this.height,n.z]}ray(t,e){let i=new Hr;return this.engine.camera.updateMatrixWorld(),i.setFromCamera(new _t(t/this.width*2-1,1-e/this.height*2),this.engine.camera),i.ray}hookAt(t,e,i,n=34){let s=-1,a=1e9;for(let o of this.street.shops){let[l,h,c]=this.screen(...o.sign);if(c>1)continue;let[,u]=this.screen(o.sign[0],o.sign[1]+1.4,o.sign[2]),[d,p]=this.screen(o.x,1.2,o.z+.4),f=Math.max(n,Math.abs(h-u)*1.05),v=Math.min(Math.hypot(t-l,e-h),o.post?1e9:Math.hypot(t-d,e-p)*1.15);v<f&&v<a&&(a=v,s=o.h)}return s}resize(t,e,i){this.width=t,this.height=e,this.engine.resize(t,e,i)}update(t,e){this.time+=e,this.dt=e;let i=this.engine,n=i.field,s=this.camera,a=this.view;i.shared.uTime.value=this.time,this.finale.running||(i.shared.uRain.value+=(Math.max(.1,t.rain)-i.shared.uRain.value)*Math.min(1,e));for(let u=0;u<L.HOOKS;u++)this.kick[u]+=e;let o=this.street.shops.filter(u=>!u.post).length||1,l=t.mode===1?1:.04+.9*Math.min(1,t.opened/o);this.finale.running||(i.shared.uAwake.value+=(l-i.shared.uAwake.value)*Math.min(1,e*.8)),s.update(e,this.width,this.height),a.near=s.mix,n.begin(),this.look.layers=t.has(Hl.TRIPLE)?3:t.has(Hl.DOUBLE)?2:1,this.look.big=t.build===1&&t.charter[0]===1n?1.7:1,this.look.chase=t.has(Hl.RELAY)?(u,d)=>{if(!d.signs[u].link&&!Ux(d,u))return 1;let f=this.order(d,u);return this.steady?1:.72+.38*Math.max(0,Math.cos((d.pulse*.8-f*.22)*Math.PI*2))}:null,this.signs.begin(),this.signs.update(t,this.street,n,this.look),this.waiting(t,n),this.extra&&n.add(...this.extra),this.street.update(t,e,n,t.has(Hl.TABLES)),this.traffic.update(t,e,n,this.time),this.street.beams.update(this.time),this.folk.update(t,this.street,e,n),this.busker.update(t,this,e),i.haze(t.mode===1?0:t.fog),this.finale.update(t,e,n),this.wires.mesh.visible=this.markers.mesh.visible=!this.finale.holding,this.wishes.update(),(t.bending||t.dots!==this.dots||a.tube)&&this.bench.readTube(t),this.dots=t.dots,this.bench.update(t,e,a,n),this.sparks.update(e),this.reach.update(e);let h=s.at,c=s.eye.distanceTo(s.at);this.rain.update(h,c),i.render()}waiting(t,e){let i=this.bench.group.position;for(let s=0;s<L.RACK;s++){let a=t.rack[s];!a.on||this.fly&&this.fly.slot===s||this.view.slot===s||this.signs.put(L.HOOKS+s,i.x-3.55+s%4*.68,i.y+1.72-Math.floor(s/4)*.72,i.z-1.33,.55,a.gas,0,1,0,.28)}let n=this.fly;if(n){n.t+=this.dt/1.75;let s=Math.min(1,n.t),a=s*s*s*(s*(s*6-15)+10),o=this.width<this.height,l=Math.sin(Math.min(1,s*1.25)**.6*Math.PI),h=Math.sin(s*Math.PI),c=qe(n.gas),u=l*(o?.72:1.25),d=n.a.x+(n.b.x-n.a.x)*a+u,p=n.a.y+(n.b.y-n.a.y)*a+l*(o?1.35:1)+h*a*2,f=n.a.z+(n.b.z-n.a.z)*a+h*.5;this.signs.put(n.row??L.HOOKS+n.slot,d,p,f,.85+(n.scale*this.look.big-.85)*a,n.gas,.35*(1-a),1,Math.sin(s*Math.PI)*-.5,.3+.7*a),e.add(d,p,f,10,c[0]*5,c[1]*5,c[2]*5,2),s>=1&&(this.fly=null,this.look.hide=-1,n.done?.())}if(this.sketch){let s=this.sketch,a=qe(s.gas),o=s.lit*14;this.signs.put(s.row,s.x,s.y,s.z,s.scale,s.gas,s.lit,1),e.add(s.x,s.y,s.z+.9,14,a[0]*o,a[1]*o,a[2]*o,3)}this.signs.finish()}order(t,e){return this.chain(t,e).indexOf(e)}chain(t,e){let i=a=>{for(let o=0;o<t.hook_count;o++)if(t.signs[o].on&&t.signs[o].link===a+1)return o;return-1},n=e;for(let a=0;a<L.HOOKS;a++){let o=i(n);if(o<0||o===e)break;n=o}let s=[n];for(let a=t.signs[n].link-1;a>=0&&!s.includes(a)&&t.signs[a].on;a=t.signs[a].link-1)s.push(a);return s}heads(t){let e=[],i=new Set;for(let n=0;n<t.hook_count;n++)if(t.signs[n].on&&t.signs[n].link&&!i.has(n)){let s=this.chain(t,n);s.forEach(a=>i.add(a)),e.some(a=>a.h===s[0])||e.push({h:s[0],n:s.length})}return e}glitterAt(t){let e=this.spot(t);e&&this.glitter(e.x,2.6,e.z+1,[1,.75,.4],40)}},Ux=(r,t)=>{for(let e=0;e<r.hook_count;e++)if(r.signs[e].on&&r.signs[e].link===t+1)return!0;return!1},Hl=Object.fromEntries(zi.map((r,t)=>[r.key,t]));var ei={RIBBON:"M4 20h16M7 20v-3h10v3M7 14c0-4 2-3 2-7 2 2 1 4 3 4s1-3 2-5c1 3 3 4 3 8",STEADY:"M3 17h18M5 17c0-4 3-5 7-5s7 1 7 5M8 12V8a2 2 0 0 1 4 0V5a2 2 0 0 1 4 0v7",LONG:"M3 19 19 3M5 21 21 5M3 19l2 2M19 3l2 2M9 13l2 2M13 9l2 2",DOUBLE:"M12 20C4 14 3 10 5 7s6-2 7 1c1-3 5-4 7-1s1 7-7 13M12 15.5C8 12.5 7 11 7.8 9.5s3.2-1 4.2 1.5c1-2.5 3.4-3 4.2-1.5s-.2 3-4.2 6",PUMP:"M9 21V9h6v12zM12 9V4M8 4h8M15 13h4v5M10 13h4",PATTERN:"M4 4h16v16H4zM8 12c2-4 6-4 8 0-2 4-6 4-8 0M8 12 6 10v4z",ANNEAL:"M4 20V10a8 7 0 0 1 16 0v10zM8 20v-6a4 4 0 0 1 8 0v6M10 18c0-2 2-2 2-4 2 1 2 3 1.5 4",COBALT:"M3 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M13 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M11 11h2M3 11 2 8M21 11l1-3",TWIN_TORCH:"M6 21v-8h3v8M15 21v-8h3v8M7.5 10c-2-2 0-3 0-6 2 3 2 4 0 6M16.5 10c-2-2 0-3 0-6 2 3 2 4 0 6",TRIPLE:"M12 3a9 9 0 1 0 .01 0M12 6.5a5.5 5.5 0 1 0 .01 0M12 10a2 2 0 1 0 .01 0",STAMP:"M5 20h14M6 17h12v-3c-4 0-4-1-4-4 1-2 1-6-2-6s-3 4-2 6c0 3 0 4-4 4z",HANDS:"M7 21c-3-4-4-7-3-8s2 0 3 2V6a1.5 1.5 0 0 1 3 0V4a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v3a1.5 1.5 0 0 1 3 0c0 6 0 9-3 12zM10 6v6M13 6v6M16 9v3",GOLD_GAS:"M8 21V8l2-2V3h4v3l2 2v13zM8 12h8M12 14v5M10.5 17.5 12 19l1.5-1.5",ARGON_GAS:"M8 21V8l2-2V3h4v3l2 2v13zM8 12h8M9.5 16c1.5-2 3.5 2 5 0",MANIFOLD:"M4 8h16M6 8v8M12 8v8M18 8v8M4.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M10.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M16.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M12 8V4M10 4h4",RICH_NEON:"M3 12h18c0 5-3 8-6 8H9c-3 0-6-3-6-8M8 9c-2-2 1-3 0-5M12 9c-2-2 1-3 0-5M16 9c-2-2 1-3 0-5",RICH_GOLD:"M9 18a2.5 2 0 1 1-.01-.5V6l10-2v11M19 15.5a2.5 2 0 1 1-.01-.5M9 9l10-2",RICH_ARGON:"M19 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 9 10M16 4h4l-4 4h4",ROSE_MIX:"M12 21v-8M12 18c-3 0-5-1-5-3 3 0 5 1 5 3M8 8a4 4 0 0 0 8 0c0-3-2-5-4-5S8 5 8 8M9 6c2 3 4 3 6 0",EMBER_MIX:"M12 21c-5 0-7-3-7-7 0-3 2-4 3-7 1 1 2 2 2 4 2-2 2-5 1-8 4 2 8 6 8 11s-2 7-7 7M12 21c-2-1-3-3-1-6 2 1 4 4 1 6",TIDE_MIX:"M3 9c3-3 5 3 9 0s6 3 9 0M3 14c3-3 5 3 9 0s6 3 9 0M3 19c3-3 5 3 9 0s6 3 9 0",VIOLET_MIX:"M2 12c5-7 15-7 20 0-5 7-15 7-20 0M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M12 2v3M5 4l1.5 2.5M19 4l-1.5 2.5",PHOSPHOR:"M8 21h8M9 18h6M9 18c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9M9 10l3 3 3-3",AFTERGLOW:"M12 7a2 2 0 1 0-.01 0M12 9v6M12 15l-3 6M12 15l3 6M8 12h8M4 6c-1 4-1 8 0 12M20 6c1 4 1 8 0 12",WORD:"M3 5h13v8H9l-4 4v-4H3zM19 9h2v8h-2v3l-3-3h-5",FRIEND:"M8 8a2.5 2.5 0 1 0-.01 0M16 8a2.5 2.5 0 1 0-.01 0M3.5 20c0-7 9-7 9 0M12.5 14c2-4 8-3 8 6",SHOES:"M3 8v9h18c0-4-4-4-6-5l-4-5-3 2zM3 14h5M12 9l-2 1M14 11l-2 1",HANDBILLS:"M6 3h10l3 3v12H6zM6 6H4v15h11v-3M9 8h6M9 11h7M9 14h4",UMBRELLAS:"M3 12a9 8 0 0 1 18 0c-1.5-2-3-2-4.5 0-1.5-2-3-2-4.5 0-1.5-2-3-2-4.5 0C6 10 4.5 10 3 12M12 12v7a2 2 0 0 0 4 0M12 4V2",BUS:"M3 6h16l2 7v5H3zM3 12h18M8 6v6M13 6v6M5 18a2 2 0 1 0 4 0M15 18a2 2 0 1 0 4 0",SONG:"M7 18a2.5 2 0 1 1-.01-.5V7l6-3v4l-6 3M15 21l2-5 3 2M17 16v-4l-2 2",COUPLES:"M3 11h18M12 11v9M8 20h8M6 11V7h3v4M15 11V7h3v4M12 7c-3-2-1-4 0-2.5 1-1.5 3 .5 0 2.5",DOGS:"M4 21v-7l-1-3 3-3 1 2h8l4-5 1 3 2 1-1 2-3 1v9M8 21v-4h6v4",DANCERS:"M9 5a2 2 0 1 0-.01 0M10 8l1 6 5 2M11 14l-4 7M10 9 5 12 4 8M10 9l6-1 3-5",LETTERS:"M3 6h18v13H3zM3 6l9 8 9-8M3 19l6-7M21 19l-6-7",FAMILIES:"M6 7a2 2 0 1 0-.01 0M18 7a2 2 0 1 0-.01 0M12 12a1.5 1.5 0 1 0-.01 0M3 20c0-9 6-9 6-4M21 20c0-9-6-9-6-4M9 20c0-6 6-6 6 0",OIL:"M4 9h10v10H4zM14 12h3l4-5M6 9V6h6v3M20 12c-2 3 0 4 0 4s2-1 0-4",TABLES:"M2 10h20M12 10v10M8 20h8M12 10V3M6 5c3-3 9-3 12 0zM4 20v-6M20 20v-6",TIPS:"M7 8h10l1 13H6zM8 8V5h8v3M12 11v7M14 12.5c-4-1.5-4 2-2 2s2 3-2 2M10 3h4",STOREY:"M4 21V11h16v10zM6 11V4h12v7M8.5 7h2v4M13.5 7h2v4M10 21v-6h4v6",WINDOWS:"M5 21V4h14v17zM5 12h14M12 4v17M2 8 1 7M22 8l1-1M2 16l-1 1M22 16l1 1",KITCHENS:"M4 11h12v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM16 13h5M7 8c-1-2 1-2 0-4M11 8c-1-2 1-2 0-4M4 11 3 10M16 11l1-1",BANDS:"M9 14a4.5 4.5 0 1 0 3 3l2-3-3-2zM12 14l7-9M18 3l3 3M7 18h.01",ROOFS:"M3 21V13h18v8M3 13h18M7 13V9M4 9c0-4 6-4 6 0zM16 13v-3M13 10c0-5 6-5 6 0zM8 21v-4h8v4",LOYALTY:"M3 6h18v12H3zM7 11a1.2 1.2 0 1 0 .01 0M12 11a1.2 1.2 0 1 0 .01 0M17 11a1.2 1.2 0 1 0 .01 0M7 15h10",MARKET:"M3 9h18l-2-5H5zM3 9c0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0M5 12v9M19 12v9M5 16h14",SPECIAL:"M2 17h20M4 17a8 8 0 0 1 16 0M12 9V7M10.5 7h3M5 20h14",ROAD:"M6 3h9l-1 10a3.5 3.5 0 0 1-7 0zM6.5 7h8M10.5 16.5V21M7 21h7M17 15l4 3-4 3M21 18h-4",ARM:"M4 21h8M8 21v-6M8 15l-3-6 8-5 5 4M5 9l1-1M18 8v4M16 12h4l-1 3h-2zM18 15v3",LADDER:"M7 21 9 3M17 21 15 3M8.7 7h6.6M8.2 11h7.6M7.8 15h8.4M7.4 19h9.2",CAM:"M12 4c6 0 9 4 8 9s-7 8-11 5-4-6-1-8 1-6 4-6M12 12a1.5 1.5 0 1 0 .01 0M20 6l2-2M4 6 2 4",CHART:"M4 4h16v16H4zM8.5 8.5a1.5 1.5 0 1 0 .01 0M15.5 8.5a1.5 1.5 0 1 0 .01 0M12 14a1.5 1.5 0 1 0 .01 0M4 12h3M17 12h3",POLISH:"M4 15c2-5 6-3 8-6s6-3 8 0-1 5-3 5 1 4-3 5-10 1-10-4M16 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z",TRACING:"M4 3h12v14H4zM8 7h12v14H8zM11 14c1-4 5-4 6 0s-5 4-6 0",KEEPERS:"M5 21 7 5M12 21 10 5M6.5 9h4M6 13h5.5M5.5 17h6.2M17 8a2 2 0 1 0-.01 0M14 21v-9c0-2 6-2 6 0v9M14 15h6",FOREMAN:"M4 15a8 8 0 0 1 16 0M2 15h20v2H2zM9.5 7.5V12M14.5 7.5V12M12 7V5M9 21h6",VAN:"M2 6h12v11H2zM14 10h5l3 4v3h-8M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0M5 9l5 5M5 13l1 1",GANG:"M3 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 6c6 0 6 4 5 6s0 6 5 6",SECOND_ARM:"M3 21h5M5.5 21v-5l-2-5 5-4M8.5 7v4M16 21h5M18.5 21v-5l2-5-5-4M15.5 7v4M7 13h3M14 13h3",BOARD_OP:"M4 4h16v16H4zM8 8h.01M12 8h.01M16 8h.01M8 12h.01M16 12h.01M8 16h.01M12 16h.01M8 8c4 3 1 5 4 8M16 12c-2 0-3-2-4-4",FUSES:"M4 9h16v6H4zM7 9v6M17 9v6M2 12h2M20 12h2M7 12c3-3 3 3 5 0s2 3 5 0",ELECTRODES:"M12 2v20M4 6l16 12M20 6 4 18M12 5 10 3M12 5l2-2M12 19l-2 2M12 19l2 2",TAP:"M12 12a3 3 0 1 0 .01 0M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M5.6 18.4l2-2M16.4 7.6l2-2",COPPER:"M2 9h20M2 15h20M6 9c-2 2-2 4 0 6M10 9c-2 2-2 4 0 6M14 9c-2 2-2 4 0 6M18 9c-2 2-2 4 0 6",RELAY:"M3 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M5 8c3-4 6-4 7 0M12 8c1-4 4-4 7 0M17.5 7 19 8l.5-2",QUICK:"M3 6l6 6-6 6M9 6l6 6-6 6M15 6l6 6-6 6",LONG_RELAY:"M3 18h3v-2h4v-3h4v-4h4V5h3M18 3l3 2-3 2",CAPACITORS:"M2 12h7M9 5v14M15 5v14M15 12h7M5 9v6M19 9v6",PLATES:"M3 15h18v5H3zM12 15v5M8 4c2 0 2 3 1.5 5S7 11 7 9s-1-5 1-5M16 7c2 0 2 3 1.5 5",DYNAMO:"M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M13 6l-4 7h6l-4 6",BRAKES:"M5 4h14v12H5zM5 10h14M8 16l-2 4M16 16l2 4M4 20h16M8.5 13h.01M15.5 13h.01M12 4V2",CIRCUIT:"M3 12h5M16 12h5M8 12l7-5M8 13.5a1.5 1.5 0 1 0 .01-3M16 13.5a1.5 1.5 0 1 0 .01-3",HOODS:"M3 10 12 4l9 6M5 9v3M19 9v3M9 15c1-3 5-3 6 0s-5 4-6 0M3 14v2M21 14v2M3 19v2M21 19v2",PUDDLES:"M2 17c0-2 4-3 10-3s10 1 10 3-4 3-10 3-10-1-10-3M12 3c-3 4-3 7 0 7s3-3 0-7M7 17h4M14 16h3",LANTERNS:"M8 8h8l2 9H6zM9 8V5h6v3M12 5V2M12 11c-2 2-1 4 0 4s2-2 0-4M8 20h8",STAGE:"M5 21V4h11v17M2 21h20M8 9.5a1 1 0 1 0 .01 0M11 13l1.5-3 1.5 3zM19 8l1 2 2 .5-1.5 1.5.5 2-2-1-2 1",BILL:"M4 3h9v13H4zM11 8h9v13h-9zM7 7h3M7 10h2M14 12h3M14 15h3M14 18h2",TRAM_TWO:"M3 7h8v9H3zM13 7h8v9h-8zM11 12h2M2 19h20M5 7l2-4M3 11h8M13 11h8",CONDUCTOR:"M6 16c0-8 2-11 6-11s6 3 6 11zM4 16h16M10 19a2 2 0 0 0 4 0M12 5V3",BRIDGEKEEPER:"M2 18h4M18 18h4M6 18V8M18 18V8M6 17l5-8M18 17l-5-8M4 21c2-2 4 2 6 0s4 2 6 0 3 1 4 0",FERRY_LAMPS:"M3 14h18l-3 5H6zM7 14V9h8v5M11 9V4M11 4h4M17 11a1 1 0 1 0 .01 0M3 22c3-2 6 1 9 0s6 1 9-1",SHOULDER:"M8 7a2.5 2.5 0 1 0-.01 0M4 21v-8c0-4 8-4 8 0v8M12 13c3-2 6-1 6 1v7M16 9a2 2 0 1 0-.01 0M20 5c-2-2-1-3 0-2 1-1 2 0 0 2",HECKLER:"M3 10v4h4l7 5V5L7 10zM17 9c2 2 2 4 0 6M20 6c3 4 3 8 0 12",FAR_SHORE:"M3 5h12v9H3zM3 5l6 5 6-5M2 19c3-3 5 2 10 0s7 2 10-1M18 7v8M18 7l4 3-4 2",HAT:"M3 17c0 3 18 3 18 0M6 17c0-4 1-11 6-11s6 7 6 11M6.5 14c3 1.5 8 1.5 11 0M10 2.5a1 1 0 1 0 .01 0M15 3.5a1 1 0 1 0 .01 0",FIDDLE:"M5 19c-3-3 0-6 2-6 0-2 3-3 4-1s2 2 1 4c0 2-4 6-7 3zM10 14 19 5M17 4l3 3M7 6l12 13",HATCH:"M4 4h16v7H4zM2 11h20M4 11v9M20 11v9M9 11v-1a3 3 0 0 1 6 0v1M12 7V6",CHAIRS:"M6 11V7c0-3 12-3 12 0v4M4 18v-6a2 2 0 0 1 4 0v2h8v-2a2 2 0 0 1 4 0v6zM6 18v3M18 18v3",DRUM:"M4 10v7c0 4 16 4 16 0v-7M12 6.5c-5 0-8 1.5-8 3.5s3 3.5 8 3.5 8-1.5 8-3.5-3-3.5-8-3.5M5 12l4 7M19 12l-4 7M13 8 20 2",STREAMERS:"M4 4c5 0 1 5 6 5s1 5 6 5 1 6 5 6M12 3c4 0 2 4 6 4M3 12c4 0 2 5 6 5M5 21l2-1M19 12l2-1",FOG_LAMPS:"M9 10a4 4 0 1 0 6 0zM12 3v3M5 6l2 2M19 6l-2 2M2 17c3-2 5 2 8 0s5 2 8 0l3-1M4 21c3-2 5 2 8 0s5 2 7 0",FOGHORN:"M3 10h4l10-5v14L7 14H3zM7 14v5h3v-4M20 9c1.5 2 1.5 4 0 6",TENANTS:"M5 21V6h14v15M3 21h18M9 21v-5h6v5M9 9.5l2 2 4-4M8 3h8",SIT_IN:"M7 6a2 2 0 1 0 .01 0M17 6a2 2 0 1 0 .01 0M4 20c0-4 1-9 3-9s2 5 5 5M20 20c0-4-1-9-3-9s-2 5-5 5M3 20h18",SPARE_FUSE:"M3 6h12v5H3zM6 6v5M12 6v5M9 14h12v5H9zM12 14v5M18 14v5",CANDLES:"M6 21v-9h4v9M14 21v-6h4v6M4 21h16M8 9c-2-2 0-3 0-5 2 2 2 4 0 5M16 12c-2-2 0-3 0-5 2 2 2 4 0 5"},zl=r=>ei[r],ne={bend:"M3 19c4 0 5-3 5-7s1-7 4-7 4 3 4 7-1 7 2 7 3-3 3-5",tools:"M4 4h16v16H4zM8 8v4M8 14a1.5 1.5 0 1 0 .01 0M13 7l4 4M13 11l4-4M13 16h4",menu:"M4 7h16M4 12h16M4 17h16",photo:"M3 8h4l2-3h6l2 3h4v11H3zM8.5 13a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0",close:"M6 6l12 12M18 6 6 18",bolt:"M13 3 6 13h5l-1 8 7-11h-5z",coin:"M12 4a8 8 0 1 0 .01 0M12 8v8M9.5 12h5",move:"M12 3v18M3 12h18M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5",bin:"M5 7h14M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6",link:ei.RELAY,sun:ei.TAP,radio:"M3 9h18v11H3zM7 9l10-6M7 14.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M15.5 13h3M15.5 16h3",regular:"M12 9a3 3 0 1 0-.01 0M5 21c0-9 14-9 14 0z",star:"M12 3l2.6 6 6.4.5-4.9 4.2 1.5 6.3L12 16.6 6.4 20l1.5-6.3L3 9.5 9.4 9z",bridge:ei.BRIDGEKEEPER,sound:"M3 9.5v5h4l6 4.5V5L7 9.5zM16 9c2 2 2 4 0 6",mute:"M3 9.5v5h4l6 4.5V5L7 9.5zM16 10l5 5M21 10l-5 5",street:"M4 21 9 4M20 21 15 4M12 5v2M12 10v3M12 16v4",ranks:"M4 20h4v-5H4zM10 20h4v-9h-4zM16 20h4V6h-4z",charter:"M12 21v-6M12 15c-6 0-7-3-7-6M12 15c6 0 7-3 7-6M12 15V6M12 6a1.5 1.5 0 1 0-.01 0M5 9a1.5 1.5 0 1 0-.01 0M19 9a1.5 1.5 0 1 0-.01 0",drawers:{Torch:ei.RIBBON,Gas:ei.ARGON_GAS,People:ei.FRIEND,Shops:ei.MARKET,Crew:ei.LADDER,Grid:ei.FUSES,City:ei.BRAKES,Street:ei.DRUM},busker:ei.FIDDLE,parade:ei.DRUM,counter:ei.HATCH,lounge:ei.CHAIRS,fuse:ei.FUSES,more:"M6 9l6 6 6-6",wants:["M4 11h16c0 5-3 8-8 8s-8-3-8-8M9 8c-1.5-2 1-3 0-5M14 8c-1.5-2 1-3 0-5","M9 18a2.5 2 0 1 1-.01-.5V6l10-2v11M19 15.5a2.5 2 0 1 1-.01-.5","M15 3a9 9 0 1 0 6 13A8 8 0 0 1 15 3"]},re=(r,t="")=>`<svg viewBox="0 0 24 24" class="${t}" aria-hidden="true"><path d="${r}"/></svg>`;function is(r,t=""){let e="";for(let i=0;i<64;i++)e+=(i?"L":"M")+(50+r[i*2]*84).toFixed(1)+" "+(50-r[i*2+1]*84).toFixed(1);return`<svg viewBox="0 0 100 100" class="${t}" aria-hidden="true"><path d="${e}"/></svg>`}var Mn=["Fish","Moon","Star","Bowl","Heart","Wave","Bird","Shoe","Cup","Cat","Flower","Umbrella","Key","Bolt","Spiral","Crown","House","Note","Arrow","Boat","Glass","Eye","Butterfly","Ring"],$e=[{name:"Neon",says:"hungry",color:"#ff3d74"},{name:"Gold",says:"dancing",color:"#ffb02e"},{name:"Argon",says:"calm",color:"#4aa8ff"},{name:"Rose",says:"hungry or calm",color:"#ff62b4"},{name:"Ember",says:"hungry or dancing",color:"#ff7a33"},{name:"Tide",says:"dancing or calm",color:"#3fe6a8"},{name:"Violet",says:"everyone, for nothing",color:"#a274ff"}],Lf=["Dark","Noodle bar","Dance hall","Tea room","Supper club","Cook-out","Bathhouse","Lookout"],Nf=["shut","just open","busy","two storeys","roof garden"],tn=[{name:"Harrow Street",rule:"People walk towards light they like. Hang it where you want them to go."},{name:"Lantern Arcade",rule:"Rain cuts how far a sign is seen. Under the arcade roof it stays dry."},{name:"Theatre Mile",rule:"Shows let out all at once. A crowd that size needs somewhere to go."},{name:"Tramway Cross",rule:"Trams carry people between stops. Light the far end of the line."},{name:"The Docks",rule:"Open the bridges and the ferry can land. Close them and people can cross."},{name:"Paragon Square",rule:"Halcyon\u2019s white boards hold people still. Two bright signs close by will break one."},{name:"Cinder Row",rule:"The grid sags every few minutes. Watch what happens when the street is full."},{name:"The Whole City",rule:"One sign across every roof. It lights where people are standing."}],Df={1:()=>"Bend a sign and light it",2:r=>`Wake ${r} shops`,3:r=>r===1?"Give someone a full night: food, dancing, a rest":`Give ${r} people a full night: food, dancing, a rest`,4:r=>`Get one person to make ${r} stops in a walk`,5:(r,t)=>`Buy ${t}`,6:r=>`Join ${r} signs into a chase`,7:r=>r===1?"Break a white board\u2019s grip":`Break ${r} white boards`,8:r=>r===1?"Keep the street lit through a brownout":`Come through ${r} brownouts`,9:r=>r===1?"Land a ferry":`Land ${r} ferries`,10:r=>`Light ${r} lengths of the great sign`,11:r=>`Get ${r} shops busy enough to grow upstairs`,12:r=>r===1?"Bend what a shopkeeper asks for":`Answer ${r} shopkeepers`,13:r=>`Carry ${r} people by tram`,14:r=>`Have ${r} people stop to hear the busker`,15:r=>`Fit out ${r} shops as counters or lounges`,16:r=>`March ${r} people through a parade`,17:r=>`Give ${r} people a full night in the fog`,18:r=>`Go ${r} seconds without losing a corner to Halcyon`,19:r=>`Give ${r} people a full night during a brownout`,20:r=>`Get ${r} shops to build a second storey`},Vl={1:"Drag along the chalk in one go. Wobbly is fine.",2:"Three people at the door will roll a shutter up.",3:"Neon, then gold, then blue, along the way people walk.",4:"Nobody gets tired running along a chase. Make it long, or make two.",5:"It\u2019s on the tool board.",6:"Pick a sign, choose Join, then pick the next one.",7:"Hang two signs within five tiles of the board.",8:"People make power by walking. Fill the street.",9:"Raise the bridge when the ferry is waiting.",10:"Bring a crowd to each support and hold it there.",11:"Shops grow with every customer. Steady trade beats a rush.",12:"The shop with the chalk picture over it is asking.",13:"Hang a sign by the stop you want them to get off at.",14:"Choose a sign on a busy corner, then Busker here. Move them as often as you like.",15:"Choose a busy shop. A counter is quick and cheap. A lounge is slow, and pays.",16:"Choose a sign in a chase of three or more, then Parade.",17:"Fog hides every colour but gold. Hang gold at the far end of each street.",18:"Halcyon rents any corner nobody has stopped at. Move the quiet signs, or feed them.",19:"Choose which colour keeps its fuse, under the power bar. Give it enough signs to last.",20:"Steady custom does it. Crowded shops with bright signs grow fastest."},Dc=["Food","Dancing","Rest"],Uc=[{name:"Counter",says:"Quick. People pay a little less each."},{name:"Lounge",says:"Slow. People pay half as much again, and leave rested."}],Fc={2:"A parade needs a chase of three signs or more.",3:"The drummer is getting their breath back.",4:"There\u2019s nobody near enough to fall in."},Wl={owl:"The Night Owl",dot:"Dot",mum:"Mum\u2019s tape",abel:"Abel, noodles",ines:"In\xE9s, dance hall",maud:"Maud, tea room",rep:"Halcyon Outdoor",skip:"The ferry"},Uf=[["On the air",["The Night Owl","Dot Vasquez","Abel, In\xE9s, Maud and the skipper of the ferry","Halcyon Outdoor","Dot\u2019s mum, on tape"]],["Who made it",["A game by nearbycoder, made with Claude: design, story, code and pictures.","The city thinks in Blood and is drawn with three.js.","Surfaces and concept paintings came from an image model. Dot was sculpted by a script.","Instruments, street sounds and every voice were made with a sound model. The tunes were written note by note, in code."]]],cr={start:["owl","Twenty past nine on Harrow Street. This is the Night Owl, talking to nobody. Same as every night for eleven years."],lit:["owl","Hold on. Is that a light?"],under:["owl","There\u2019s somebody under it. There\u2019s somebody out."],open:["abel","I only came down to see what the noise was. Suppose I could put some water on."],h1:["dot","It was Mum\u2019s shop. I\u2019m only here to empty it. I\u2019ll just use up the glass first."],gold:["ines","Gold? Oh, I know what gold\u2019s for. Mind the floor. It hasn\u2019t been danced on since I was thirty."],h2:["owl","They\u2019re fed, and they\u2019re dancing. Would somebody give those poor people somewhere to sit down?"],calm:["maud","I\u2019ve had the same kettle on for eleven years, dear. It\u2019s about ready."],h3:["owl","That\u2019s one whole side of the street. There\u2019s enough light in this booth to see my hands."],h4:["owl","A full night. Supper, a dance, and a sit down. I\u2019d forgotten people did all three."],h5:["owl","Harrow Street is open. I\u2019d like to say that again. Harrow Street is open."],tape1:["mum","Dot. If you\u2019re hearing this, you\u2019ve found the good torch. The glass goes where your hand goes. So mind where your hand goes."],a1:["owl","It\u2019s raining on Lantern Arcade. I only mention it because there\u2019s somebody there to get wet."],a2:["dot","I put a note in the window saying I was closed. They can read it now. That\u2019s the trouble."],a3:["abel","My nephew\u2019s taking the corner unit. He can\u2019t cook. You\u2019d better hang him something good."],a4:["owl","You can hear them from up here. Eleven years I\u2019ve been playing records to cover the quiet."],a5:["dot","There\u2019s a dark bit two streets over. Just that bit. Then I\u2019ll pack."],b1:["owl","Somebody\u2019s turned up with a fiddle. Eleven years in the case. Find them a corner, would you?"],b2:["maud","I came out for milk, dear. I\u2019ve been standing here an hour. I\u2019d forgotten the second verse."],tape2:["mum","Never bend for the building, love. Bend for whoever is walking past it with their head down."],t1:["owl","Theatre Mile. The last show here was called off for lack of a second person."],t2:["ines","Give them one light to follow, and they\u2019ll follow it. Give them five in a row, and they\u2019ll run."],t3:["owl","I watched one lad make seven stops tonight. Seven. I had to have a lie down."],t4:["dot","The meter\u2019s wrong. I\u2019ve hung twice as many signs, and it says there\u2019s more left than when I started."],t5:["owl","Curtain\u2019s up. House is full. Somebody\u2019s selling oranges."],f1:["maud","Do you want them in and out, dear, or do you want them to stay? You can\u2019t have both in one room."],f2:["abel","No chairs. In, soup, out. My mother would have had something to say about it. Mostly how much money it makes."],tape3:["mum","Thirty years I\u2019ve been up a ladder on these streets. Folk think I put the lights up. I only ever pointed them out."],c1:["owl","The trams are running. Nobody\u2019s paid them in eleven years. They say they were just waiting for a fare."],c2:["maud","That\u2019s my sister, getting off at the cross. She lives four streets away. I haven\u2019t seen her since the lights went."],c3:["dot","I told the buyer I needed another week."],c4:["owl","It\u2019s quarter to two in the morning and there\u2019s a queue. I\u2019ve missed queues."],c5:["dot","I told the buyer no."],g1:["ines","They\u2019re walking in a line already. All it wants is somebody at the front. Let me."],g2:["owl","A parade. Right past my window. I waved. Somebody waved back."],tape4:["mum","The first one you ever bent is over my bed. It\u2019s terrible. I say goodnight to it."],d1:["skip","Harrow side, this is the ferry. We saw a light. We\u2019d stopped looking, to be honest with you."],d2:["owl","That\u2019s the far shore, on the radio. They\u2019ve a radio. All this time, they\u2019ve had a radio."],d3:["skip","Forty aboard, and they\u2019ve all got their good coats on. Where do you want them?"],d4:["dot","Every boat that lands, there\u2019s more in the grid. That isn\u2019t how a grid works."],d5:["owl","The Docks are open. It smells of fish and somebody\u2019s perfume. Best night of my life, and I\u2019m stuck in a box."],k1:["skip","Fog\u2019s down. We can see the yellow ones from out here. The rest might as well be off."],k2:["dot","Mum had one gold sign on every corner. I thought she just liked gold."],tape5:["mum","Your gran used to say a street\u2019s like a stove. You don\u2019t ask who lit it. You just keep putting something on."],p1:["rep","Halcyon Outdoor is delighted to be lighting your community. Please remain where you are."],p2:["owl","It is very bright, that billboard. But nobody under it is talking."],p3:["rep","We have noticed a decline in dwell time. Kindly stop giving people somewhere else to go."],p4:["abel","I stood in front of that white thing for an hour. Couldn\u2019t tell you what it was selling. Then I smelled my own soup."],p5:["rep","Halcyon Outdoor is withdrawing from this area. Our boards have no power left. We do not know where it went."],l1:["rep","Halcyon Outdoor will be pleased to rent any corner that nobody is using. Our staff will be watching the quiet ones."],l2:["maud","The billboard people wanted my window. I told them it was taken, dear. All six tables."],tape6:["mum","They\u2019ll tell you the lights went out and the people went home. I was there, Dot. I was up the ladder. It was the other way about."],r1:["owl","This is Cinder Row, where the old grid comes up out of the ground. Mind the lamps."],r2:["owl","I\u2019ve got the old meter book here. The needle didn\u2019t drop the night the power failed. It dropped the winter everyone stayed in."],r3:["dot","So we\u2019re not using it up."],r4:["owl","They\u2019re making it, Dot. With their feet. They always were. Nothing broke. We just stopped going out."],r5:["dot","Then I know how big to build the next one."],s1:["owl","There\u2019s a fuse board behind the machine hall. Three circuits, and only ever enough for one. Choose, and they\u2019ll follow it."],s2:["ines","The whole street went dark except the gold. So we danced. What else would you do?"],tape7:["mum","You\u2019ll want to stop when it\u2019s good enough. Don\u2019t. Stop when it\u2019s light out."],w1:["dot","It\u2019s the first thing I bent. The one from the first night. I\u2019m going to put it over the whole city."],w2:["skip","We can see the frame from here. The whole shore\u2019s out on the wall with blankets."],w3:["ines","You need them standing under it? Give me a drum and ten minutes."],w4:["owl","I would like somebody to come and fetch me. I haven\u2019t been outside in eleven years. I\u2019d like to see it."],w5:["dot","That\u2019s all of it. Everybody\u2019s out. Somebody get the Owl a coat."],sky:["owl","Oh. Oh, look at that. It\u2019s got a wobble in it. It\u2019s perfect."],boats:["skip","Far shore, to anyone listening. We\u2019re coming over. All of us."],dawn:["owl","That\u2019s the sun. And they\u2019re all still here."],off:["dot","Go on, then. We don\u2019t need it now."],end:["owl","This was the Night Owl. I\u2019m going out."],n1:["owl","There\u2019s always another dark street. Pick a number."],n2:["owl","That\u2019s that one lit. They\u2019ll be talking about it all morning."],storm:["owl","Bit of weather coming in. Wipe your signs."],sag:["owl","The grid\u2019s going down. Keep them walking."],away:["owl","You\u2019re back. I kept an eye on things. I\u2019ve had practice."]},kc=[{arrive:[],steps:["h1","h2",null,"h3","h5"]},{arrive:["tape1","a1"],steps:[["a2","a3"],null,"a4","b1","b2",null,"a5"]},{arrive:["tape2","t1"],steps:["t2",null,"t3",["t4","f1"],"f2",null,"t5"]},{arrive:["tape3","c1"],steps:["c2","c3","c4","g1","g2",null,"c5"]},{arrive:["tape4","d1"],steps:[["d2","d3"],"d4",null,"k1","k2",null,"d5"]},{arrive:["tape5","p1"],steps:["p2","p3","p4","l1","l2",null,"p5"]},{arrive:["tape6","r1"],steps:["r2",["r3","r4"],null,"s1","s2",null,"r5"]},{arrive:["tape7","w1"],steps:["w2",null,"w3",null,"w4",null,"w5"]}],Oc=[{name:"No Grid",rule:"Twelve watts. The rest comes from people\u2019s feet."},{name:"Six Signs",rule:"You may hang six signs, and no more."},{name:"Downpour",rule:"It doesn\u2019t stop raining."},{name:"White Nights",rule:"Every third hook is a Halcyon board."},{name:"Rush Hour",rule:"Twice the crowd, half the patience, and a grid that sags."},{name:"Eleven Years",rule:"No grid, no let-up in the rain, and a theatre to fill."}],Fx=[""," thousand"," million"," billion"," trillion"," quadrillion"],kx=["","k","m","bn","tn","qd"];function ye(r,t){if(!Number.isFinite(r))return"0";if(r<100)return r<10&&r%1>.05?r.toFixed(1):String(Math.floor(r));if(r<1e4)return Math.floor(r).toLocaleString("en-GB");let e=0;for(;r>=1e3&&e<5;)r/=1e3,e++;return(r<10?r.toFixed(2):r<100?r.toFixed(1):r.toFixed(0))+(t?Fx:kx)[e]}var Ff=r=>r<90?`${Math.max(1,Math.round(r))} s`:r<5400?`${Math.round(r/60)} min`:`${(r/3600).toFixed(1)} h`,kf=[["Pull",r=>r.toFixed(1)],["Seen from",r=>`${r.toFixed(1)} tiles`],["Power drawn",r=>`${r.toFixed(0)} W`],["Power made",r=>`${r.toFixed(0)} W`],["Arrivals",r=>`${r.toFixed(0)} a minute`],["Stops each",r=>r.toFixed(0)],["Seats",r=>r.toFixed(0)],["Walking pace",r=>`${Math.round(r*100)}%`],["Arm bends every",r=>`${r.toFixed(0)} s`],["Next glass",r=>ye(r)],["Room on the street",r=>r.toFixed(0)],["Regulars when you move",r=>r.toFixed(0)],["Tube length",r=>r.toFixed(1)],["Pay per stop",r=>ye(r)]];var Of=4,en=100,Ox=[0,3,8,4,2,1,5,17,16,9,6,11],ql=class{constructor(t){this.game=t,this.state="idle",this.shape=0,this.gas=0,this.target=-1,this.slot=-1,this.how="",this.t=0,this.along=0,this.miss=0,this.beat=0,this.eyes=new C}get city(){return this.game.city}enter(t=-1){let e=this.city;if(this.reset(),this.target=t,t>=0&&e.want_hook===t+1&&e.call("can_fill",e.want_gas))this.gas=e.want_gas,this.choose(this.apt=e.want_shape);else{if(t>=0){let i=e.call("missing_gas",t);e.call("can_fill",i)&&(this.gas=i)}this.choose(this.apt=this.suggest(this.gas))}}patterns(){return[...Array(L.SHAPES).keys()].filter(t=>this.fits(t)).sort((t,e)=>(e===this.apt)-(t===this.apt))}signatures(){let t=this.city;return t.furthest>0?[...Array(L.STAMPS).keys()].filter(e=>t.stamps[e].on):[]}copy(t){if(this.state!=="idle")return;let e=this.city.call("press",t,this.gas);e>0&&(this.game.sound.play("bend"),this.sealed(e,this.city.rack[e-1].clean,!1))}keep(){let t=this.city;if(this.state!=="sealed"||t.rack[this.slot].stamp)return;let e=1;for(;e<L.STAMPS&&t.stamps[e].on;)e++;e===L.STAMPS&&(e=this.oldest=(this.oldest??0)%(L.STAMPS-1)+1),t.call("keep",e,this.slot)&&(this.game.sound.play("fit"),this.game.world.signs.syncStrokes(t),this.game.hud.toast("Kept. You can have copies of it from the bench."),this.game.hud.stale=!0)}fits(t){return this.city.call("enough_glass",t)===1}suggest(t){let e=this.city,i=[1,2,4,5,3,6,7][t],n=a=>{let o=e.pure("shape_kind",a);return o===3||i&1<<o},s=[...Ox,...this.patterns()].filter(a=>this.fits(a)&&n(a));return s.find(a=>!e.shapes[a])??s[e.bends%s.length]}choose(t){this.state==="idle"&&(this.shape=t,this.path=t<0?null:t>=en?this.city.stroke(L.HOOKS+L.RACK+t-en):this.city.outline(t),this.game.world.bench.setGhost(this.path),this.game.hud.stale=!0)}fill(t){this.city.call("can_fill",t)&&(this.gas=t,this.state==="sealed"?(this.city.call("fill",this.slot,t),this.fade=.3,this.game.sound.play("gas",{rate:1+t*.05})):this.game.sound.play("tick"),this.game.hud.stale=!0)}reset(){this.city.bending&&(this.city.bending=0),this.city.dots=0,this.city.call("hold",L.RACK),this.state="idle",this.how="",this.slot=-1,this.along=0,this.t=0;let t=this.game.world;t.view.done=0,t.view.tube=null,t.view.slot=-1,t.view.pose="",t.bench.readTube(this.city),this.game.sound.torch(0,0),this.game.hud.stale=!0}begin(t,e,i){this.state==="idle"&&(this.how=t,this.state="bending",this.t=0,this.along=0,this.miss=0,this.beat=0,this.near=0,this.hits=0,t==="guide"?this.city.call("guide_aim",this.shape,0,0):this.city.call("bend_start",e,i),this.aim=[e??0,i??0],this.game.sound.play("ignite"),this.game.hud.stale=!0)}down(t,e,i){if(this.state==="sealed")return this.throw();if(this.state==="bending"){this.how==="follow"?this.finish():this.how==="guide"&&this.press();return}if(!(this.state!=="idle"||Math.abs(t)>1.95||Math.abs(e)>1.4)){if(this.shape>=en)return this.copy(this.shape-en);if(this.game.settings.bend==="guide"&&this.shape>=0)return this.begin("guide");this.touch=i,this.begin("hand",t,e),this.at=performance.now()}}move(t,e){this.state==="bending"&&(this.how==="hand"||this.how==="follow")&&(this.aim=[t,e],this.city.call("bend_aim",t,e))}up(){if(!(this.state!=="bending"||this.how!=="hand")){if(performance.now()-this.at<260&&this.city.run<.3){if(!this.touch){this.how="follow",this.game.hud.stale=!0;return}if(this.shape>=0){this.reset(),this.begin("guide");return}}this.finish()}}press(){if(this.state==="idle")this.shape>=en?this.copy(this.shape-en):this.shape<0?this.begin("steer",this.cursor?.[0]??-1,this.cursor?.[1]??0):this.begin("guide");else if(this.state==="bending"&&this.how==="guide"){let t=(Math.round(this.along*L.BENDS-.5)+.5)/L.BENDS,e=Math.abs(this.along-t)*Of,i=Math.round(t*L.BENDS-.5);if(i<this.beat||i>=L.BENDS)return;this.beat=i+1,this.miss=this.game.settings.easy?0:Math.min(1,Math.max(0,(e-.1)/.15)),this.miss<.4&&this.hits++,this.game.sound.play(this.miss<.4?"bend":"creak",{rate:[1,1.122,1.26,1.498,1.682,2,2.245,2.52][i]}),this.game.hud.beatHit(this.miss<.4)}else this.state==="bending"?this.finish():this.state==="sealed"&&this.throw()}steer(t,e){return this.state!=="bending"||this.how!=="steer"?!1:(this.aim=[Math.max(-1.7,Math.min(1.7,this.aim[0]+t)),Math.max(-1.1,Math.min(1.1,this.aim[1]+e))],this.city.call("bend_aim",...this.aim),!0)}finish(){if(this.state!=="bending")return;let t=this.city,e=t.call("bend_clean"),i=t.bends===0,n=t.call("seal",this.gas,this.shape>=0&&this.shape<en?this.shape+1:0),s=this.game;if(s.sound.torch(0,0),n===0){this.reset(),s.sound.play("creak"),s.hud.toast("Too short to hold gas. Keep going round.");return}this.sealed(n,e,i)}sealed(t,e,i){let n=this.city,s=this.game;this.slot=t-1,this.state="sealed",this.t=0,this.fade=0,this.first=i,this.clean=e,s.world.signs.syncStrokes(n),s.world.view.slot=this.slot,s.sound.play("seal");let a=n.rack[this.slot];s.hud.verdict(a.shape?Mn[a.shape-1]:"Your own",e),s.hud.stale=!0}throw(){this.state!=="sealed"||this.t<.25||(this.state="lit",this.t=0,this.game.sound.play("switch"),this.game.sound.play("strike",{wait:.08,gas:this.gas}),this.game.world.view.pose="switch",this.game.hud.stale=!0)}update(t){let e=this.city,i=this.game.world,n=i.view;if(this.t+=t,n.ghost=this.game.where==="bench"&&this.shape>=0&&(this.state==="idle"||this.state==="bending"),this.state==="bending"){this.how==="guide"&&(this.along+=t/Of,Math.floor(this.along*L.BENDS+.28)>this.beat&&this.along*L.BENDS-.5>this.beat+.45&&(this.beat++,this.miss=this.game.settings.easy?0:.75,this.miss&&this.game.hud.beatHit(!1)),e.call("guide_aim",this.shape,Math.min(1,this.along),this.miss));let a=e.call("bend_step",Math.min(.05,t));if(this.game.sound.torch(1,e.heat),this.path&&this.trace(),n.done=this.how==="guide"?Math.min(1,this.along):this.near/63,e.kinks>(this.kinks??0)&&this.game.sound.play("crack",{gain:.5}),this.kinks=e.kinks,Math.random()<t*22*e.heat){let o=i.bench.world(e.tip_x,e.tip_y);i.sparks.burst(o.x,o.y,o.z,1,[1.6,.8,.3],.8,{size:.006,streak:.02,life:.3})}(!a||this.along>1.06)&&this.finish()}else if(this.state==="sealed"){let a=i.bench.tube.material.uniforms,o=qe(this.gas);this.fade=Math.min(1,this.t/.7),a.uFill.value=this.fade,a.uGas.value.set(...o),a.uLit.value=0,n.tube=!0,this.wasT<.1&&this.t>=.1&&this.game.sound.play("gas",{rate:1+this.gas*.05})}else if(this.state==="lit"){let a=i.bench.tube.material.uniforms,o=this.t,l=this.game.settings.steady;a.uFill.value=1;let h=a.uLit.value=l?Math.min(1,o*2.5):o<.22?Math.sin(o/.22*Math.PI)*.5:o<.4?.05:o<.66?.05+Math.sin((o-.4)/.26*Math.PI)*.7:Math.min(1,.2+(o-.66)*3),c=qe(this.gas),u=i.bench.group.position;i.extra=[u.x,u.y+1.6,u.z+.5,9,...c.map(d=>d*5*h),1.2],o>1.35&&this.leave()}if(this.wasT=this.t,this.state==="idle"){let a=i.bench.tube.material.uniforms;a.uFill.value=0,a.uLit.value=0}this.state!=="lit"&&(i.extra=null);let s=i.bench.group.position;n.look=this.state!=="lit"?null:this.t<.75?this.eyes.set(s.x+.15,s.y+2.25,s.z+.7):this.eyes.set(s.x+.1,s.y+2,s.z+4),n.aim=this.state==="sealed"||this.state==="lit"?[-1.62,.98]:null}trace(){let t=this.path,e=this.city,i=this.near,n=1e9;for(let s=this.near;s<Math.min(64,this.near+7);s++){let a=Math.hypot(t[s*2]*1.9-e.tip_x,t[s*2+1]*1.9-e.tip_y);a<n&&(n=a,i=s)}n<.28&&(this.near=i)}leave(){let t=this.game,e=this.slot,i=this.first,n=this.target;i&&(n=t.outside.best(),t.watch(n)),this.reset(),n>=0&&t.city.coins>=t.city.call("glass_cost")?(t.go("street"),t.outside.hang(e,n)):(t.go("street"),t.outside.take(e)),this.target=-1}},Ss=r=>$e[r].color;var $l=r=>{let t=document.createElement("template");return t.innerHTML=r.trim(),t.content.firstChild},Bx=r=>String(r).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Bf="https://buymeacoffee.com/nearbycoder",Hx="https://github.com/nearbycoder/open-late",Xl=r=>Math.floor(r/12),Yl=class{constructor(t,e){this.game=t,this.root=e,this.panel=null,this.tab=0,this.chosen=-1,this.page="settings",this.pickHook=-1,this.stale=!0,this.clock=0,this.shown={},this.pool=[],this.pins=new Map,e.innerHTML=`
      <div class="pins" aria-hidden="true"></div><div class="floats" aria-hidden="true"></div>
      <header>
        <button class="till" data-do="more" aria-expanded="false">
          <span class="coins">${re(ne.coin)}<b data-k="coins">0</b><em data-k="income"></em>${re(ne.more,"chevron")}</span>
          <span class="power" data-k="powerbox">${re(ne.bolt)}<span class="bar"><i data-k="draw"></i></span><span data-k="watts"></span></span>
          <span class="aim"><span data-k="ask"></span><span class="bar"><i data-k="askbar"></i></span></span>
        </button>
        <p class="hint" data-k="hint"></p>
        <section class="more" data-k="more" aria-label="More about the street" hidden></section>
        <div class="fuse" role="group" aria-label="Which colour keeps its light in a brownout" data-k="fusebox" hidden>${re(ne.fuse)}${$e.slice(0,3).map((i,n)=>`<button data-do="fuse" data-n="${n}" style="--c:${i.color}" aria-label="${Dc[n]}">${re(ne.wants[n])}</button>`).join("")}</div>
        <p class="weather" data-k="weather" hidden></p>
        <button class="go" data-do="move" data-k="movebtn" hidden></button>
      </header>
      <p class="unseen" data-k="told" aria-live="polite"></p>
      <nav class="corner" aria-label="Game">
        <button data-do="photo" aria-label="Photo mode">${re(ne.photo)}</button><button data-do="mute" aria-label="Sound" data-k="mutebtn">${re(ne.sound)}</button><button data-do="menu" aria-label="Menu">${re(ne.menu)}</button>
      </nav>
      <p class="radio" role="status" aria-live="polite" hidden>${re(ne.radio)}<span><b></b><q></q></span></p>
      <p class="verdict" aria-live="polite" hidden></p>
      <div class="beat" hidden aria-hidden="true"><i></i></div>
      <div class="toasts" role="status" aria-live="polite"></div>
      <div class="dock"></div>
      <aside class="card" aria-label="Sign" hidden></aside>
      <aside class="panel tools" role="dialog" aria-label="Tool board" hidden></aside>
      <aside class="panel menu" role="dialog" aria-label="Menu" hidden></aside>
      <div class="curtain" aria-live="assertive"><h1></h1><p></p></div>`,this.el={};for(let i of e.querySelectorAll("[data-k]"))this.el[i.dataset.k]=i;for(let i of["radio","verdict","beat","toasts","dock","card","tools","menu","curtain","pins","floats","corner","till"])this[i+"El"]=e.querySelector("."+i);e.addEventListener("click",i=>{let n=i.target.closest("[data-do]");n&&!n.disabled&&(this.game.sound.unlock(),this.act(n.dataset.do,n.dataset.n===void 0?void 0:Number(n.dataset.n),n))}),e.addEventListener("input",i=>{let n=i.target.dataset.set;n&&this.game.set(n,i.target.type==="checkbox"?i.target.checked:i.target.type==="range"?Number(i.target.value):i.target.value)}),e.addEventListener("pointerover",i=>{let n=i.target.closest?.("[data-peek]");n&&i.pointerType==="mouse"&&(this.game.outside.over=Number(n.dataset.peek))})}text(t,e){this.shown[t]!==e&&(this.shown[t]=e,this.el[t].textContent=e)}html(t,e){this.shown[t]!==e&&(this.shown[t]=e,this.el[t].innerHTML=e)}width(t,e){let i=Math.round(Math.max(0,Math.min(1,e))*200)/2;this.shown[t]!==i&&(this.shown[t]=i,this.el[t].style.width=i+"%")}hide(t,e){t.hidden!==e&&(t.hidden=e)}act(t,e,i){let n=this.game,s=n.city,a=n.outside;({more:()=>{this.opened=!this.opened,n.sound.play("tick"),this.stale=!0},fuse:()=>{s.call("fuse",e)&&(n.sound.play("switch",{gain:.7}),this.stale=!0)},busker:()=>this.busker(e),parade:()=>this.parade(e),fit:()=>this.fit(this.pickHook,e),photo:()=>this.photo(!n.photo),mute:()=>this.mute(),menu:()=>this.toggle("menu"),tools:()=>this.toggle("tools"),close:()=>this.close(),bench:()=>n.toggleBench(),street:()=>n.go("street"),rack:()=>this.rack(e),scrap:()=>{s.call("scrap",e),a.clear(),n.sound.play("crack",{gain:.5}),this.stale=!0},shape:()=>{n.bending.choose(e),n.sound.play("tick")},gas:()=>n.bending.fill(e),press:()=>n.bending.press(),redo:()=>{let l=n.bending.slot;n.bending.reset(),l>=0&&s.call("scrap",l),n.sound.play("crack",{gain:.4})},again:()=>n.bending.copy(e),keep:()=>n.bending.keep(),bridge:()=>n.bridge(),move:()=>s.district===7?n.skyline():n.moveOn(),off:()=>n.lightsOut(),done:()=>{a.clear(),this.stale=!0},tab:()=>{this.tab=e,this.chosen=-1,n.sound.play("tick"),this.draw(!0)},tool:()=>this.pick(e,i),buy:()=>this.buy(e),swap:()=>this.swap(e),rank:()=>{s.call("buy_rank",e)?(n.sound.play("buy"),this.draw(!0)):n.sound.play("no")},plan:()=>{s.call("build",e)&&(n.sound.play("buy"),n.world.signs.syncStrokes(s),this.draw(!0))},node:()=>{s.call("buy_node",e)?(n.sound.play("buy"),n.world.signs.syncStrokes(s),this.draw(!0)):n.sound.play("no")},page:()=>{this.page==="credits"&&n.world.finale.release(),this.page=i.dataset.p,this.draw(!0)},play:()=>{n.radio.hush(),n.radio.say(i.dataset.p,{again:!0})},night:()=>n.startNight(e,Number(this.menuEl.querySelector("[name=number]")?.value)||1),visit:()=>n.revisit(e),export:()=>this.exportSave(),import:()=>this.importSave(),reset:()=>{this.sure?n.reset():(this.sure=!0,i.textContent="Press again to clear everything")},copy:()=>this.exportSave(!0),cmove:()=>a.start("move",e),clink:()=>a.start("link",e),cdrop:()=>{s.call("drop",e)&&(n.sound.play("crack",{gain:.5}),n.world.puff(e,[.8,.8,1]),a.clear())},cbend:()=>n.bendFor(e),chang:()=>a.hang(Number(i.dataset.s),e),cgas:()=>this.regas(this.pickHook,e),cbright:()=>{s.call("bright",this.pickHook,e),n.sound.play("tick"),this.card(this.pickHook)},arm:()=>{s.arm_on=s.arm_on?0:1,this.draw(!0)},crew:()=>{s.crew_on=s.crew_on?0:1,this.draw(!0)}})[t]?.()}update(t){this.clock-=t;let e=this.game,i=e.city;if(this.floatsTick(t),this.pinsTick(),this.verdictFor>0&&(this.verdictFor-=t)<=0&&this.hide(this.verdictEl,!0),this.beatTick(),this.clock>0&&!this.stale)return;this.clock=.1;let n=innerWidth<900;this.text("coins",ye(i.coins)),this.text("income",i.income>.05?`+${ye(i.income*60)}${n?"/min":" a minute"}`:"");let s=i.demand>i.supply*1.005;this.width("draw",i.demand/Math.max(1,i.supply)),this.text("watts",s&&!n?`needs ${Math.round(i.demand)}, has ${Math.round(i.supply)} W`:`${Math.round(i.demand)} of ${Math.round(i.supply)} W${n?"":" used"}`),this.el.powerbox.classList.toggle("low",s),this.el.powerbox.classList.toggle("near",!s&&i.demand>i.supply*.85),this.el.powerbox.classList.toggle("sag",i.sag>.2);let a=i.mode!==1&&i.call("habit",L.FUSEBOARD);this.hide(this.el.fusebox,!a),a&&this.shown.fuse!==i.fuse&&(this.shown.fuse=i.fuse,this.el.fusebox.querySelectorAll("button").forEach((h,c)=>{h.classList.toggle("on",c===i.fuse),h.setAttribute("aria-pressed",c===i.fuse)}));let o=i.mode===1?"":i.sag>.3?a?`Brownout. ${Dc[i.fuse]} keeps its light.`:"Brownout. Every sign is dimmer.":i.fog>=.4?"Fog. Only gold carries.":"";this.hide(this.el.weather,!o),this.text("weather",o),this.goal();let l=this.key();(l!==this.lastKey||this.stale)&&(this.lastKey=l,this.dock(),this.panel&&this.draw(),this.pickHook>=0&&this.card(this.pickHook)),this.stale=!1,document.body.dataset.where=e.where,document.body.dataset.mode=e.world.finale.holding?1:i.mode,i.mode===2&&e.world.finale.holding&&e.world.finale.off>6.5&&this.panel!=="menu"&&(this.page="credits",this.open("menu"))}key(){let t=this.game.city,e=this.game.bending,i=`${this.game.where}${e.state}${e.how}${e.shape}${e.gas}${this.game.outside.hand}${this.game.outside.doing?.what}${this.game.outside.doing?.from}|${t.district}${t.mode}${t.ready}${t.build}${t.regulars}${t.bridge_up}${t.want_hook}|`;for(let s=0;s<L.RACK;s++)i+=t.rack[s].on?t.rack[s].gas:"-";if(i+=t.coins>=t.call("glass_cost")?"y":"n",this.pickHook>=0){let s=t.hooks[this.pickHook],a=t.signs[this.pickHook];i+=`${s.level}${s.inside}${a.on}${a.gas}${a.bright}${a.visits}${s.trade}${s.fit}${a.link}${t.busker}${Math.ceil(t.parade_rest/5)}${t.call("habit",L.FITTINGS)&&t.coins>=t.call("fit_cost")}${s.level>1}`}let n=0;for(let s=0;s<L.TOOLS;s++){let a=t.call("tool_state",s);a===0&&n++,this.panel==="tools"&&(i+=a)}if(this.readyCount=n,this.panel==="tools")for(let s=0;s<5;s++)i+=t.coins>=t.call("rank_price",s)?1:0;return i+n}goal(){let t=this.game,e=t.city,i=tn[e.district],n=this.el.movebtn,s=i.name,a="",o=0,l="",h="",c=(p,f)=>{n.dataset.do=p,h=f};if(e.mode===3){let p=Oc[e.step],f=e.pure("night_goal",e.step);s=`${p.name}, night ${e.plan_number}`,a=e.ready?"Lit. Stay as long as you like.":`${e.nights} of ${f} full nights`,o=e.nights/f,l=p.rule}else if(e.mode===1){s="The Whole City";let p=e.dawn>=L.DAWN_LENGTH;a=p?"The sun is up, and everybody is still outside.":"It\u2019s lit.",o=e.dawn/L.DAWN_LENGTH,p&&c("off","Switch it off")}else if(e.mode===2)a="Open late.",o=1,l="Any district, or a new night, from the menu.";else if(e.ready)o=1,e.district===7?(a="Every length is lit. They\u2019re all watching.",c("move","Throw the big switch")):(a=`${i.name} is open.`,l=`${e.call("regulars_due")} regulars will come with you. ${e.call("regulars_next").toLocaleString("en-GB")} more full nights would make it ${e.call("regulars_due")+1}.`,c("move",`Take the bench to ${tn[e.district+1].name}`));else{let p=e.call("ask_kind",e.step),f=e.call("ask_count",e.step),v=p===5?e.has(f)?1:0:e.call("progress",e.step),m=p===5?1:f;a=Df[p](f.toLocaleString("en-GB"),zi[f]?.name)+(m>1?` \xB7 ${Math.min(v,m).toLocaleString("en-GB")}`:""),o=p===5&&!v?e.coins/e.pure("tool_price",f):v/m,l=p===1&&t.device==="keys"?"Press Enter, then again on each beat.":p===1&&t.device==="pad"?"Press the lower button, then again on each beat.":p===5?`It\u2019s in ${ws[Xl(f)].name} on the tool board: ${ye(e.pure("tool_price",f))}.`:this.advice(p)}let u=`${e.mode} ${e.district} ${e.step} ${e.ready}`;u!==this.step&&(this.step=u,this.fresh=14,this.text("told",`${s}. ${a} ${l}`)),this.fresh-=.1,this.text("ask",a),this.width("askbar",o);let d=this.opened||e.mode===0&&e.district===0&&e.step<2||this.fresh>0||e.share<.9||e.ready&&e.mode===0;this.text("hint",l),this.hide(this.el.hint,!d||!l),h&&t.device==="keys"&&(h+=" <kbd>N</kbd>"),h&&t.device==="pad"&&(l=`${l} The gold button is up past the top row.`.trim()),this.hide(n,!h),h&&this.html("movebtn",h),this.hide(this.el.more,!this.opened),this.shown.opened!==this.opened&&(this.shown.opened=this.opened,this.tillEl.setAttribute("aria-expanded",!!this.opened)),this.opened&&this.html("more",this.about(s))}about(t){let e=this.game.city,i=Math.min(e.footfall*(1+.15*Number(e.ranks[2])),e.supply),n=e.pure("steps_in",e.district),s=e.truth?`${Math.round(i)} W of the power comes from people walking.`:i>14?`That\u2019s ${Math.round(i)} W more than the grid gives. Odd.`:"The grid gives what it gives.";return`<h2>${t}</h2>${e.mode===0&&!e.ready?`<p>${e.step+1} of ${n} things to do here. ${tn[e.district].rule}</p>`:""}<p>${s}${e.share<.98?` Every sign is at ${Math.round(e.share*100)}%.`:""}</p><p>${e.folk_count} people out, ${e.nights.toLocaleString("en-GB")} full nights${e.regulars_ever?`, ${e.regulars} regulars`:""}.</p>`}advice(t){let e=this.game.city,i=0,n=0;for(let s=0;s<e.hook_count;s++)e.signs[s].on&&e.hooks[s].kind!==L.BOARD?i++:e.hooks[s].kind===L.VENUE&&n++;if(t===1)return Vl[1];if(t===2&&e.coins>=e.call("glass_cost")&&n&&e.share>.97)return i<2&&(this.game.world.fly||e.opened===0&&e.visits<1)?"People walk towards light they like. Watch.":i<2?"You have glass for another sign. Choose an empty bracket.":Vl[2];if(e.share<.9)return"The grid is stretched. Dim a sign, take one down, or buy power.";if(t===3&&i>3){let s=[0,0,0];for(let o=0;o<e.hook_count;o++){let l=e.signs[o];if(l.on&&e.hooks[o].kind!==L.BOARD){let h=[1,2,4,5,3,6,7][l.gas];for(let c=0;c<3;c++)h&1<<c&&s[c]++}}let a=s.indexOf(0);if(a>=0)return e.call("can_fill",a)?`There\u2019s no ${$e[a].name.toLowerCase()} on the street, so nobody gets ${["fed","a dance","a rest"][a]}. Choose a sign to change its gas.`:`Nobody can get ${["fed","a dance","a rest"][a]} yet. ${$e[a].name} is on the tool board, under Gas.`}return Vl[t]}dock(){let t=this.game,e=t.city,i=t.bending;if(document.body.dataset.bench=i.state,t.photo){this.dockEl.innerHTML="";return}let n=document.activeElement?.closest?.(".dock")&&document.activeElement.dataset.f,s="";if(t.where==="bench"){let a=$e.map((o,l)=>e.call("can_fill",l)?`<button data-do="gas" data-n="${l}" data-f="g${l}" class="gas${i.gas===l?" on":""}" style="--c:${o.color}" aria-pressed="${i.gas===l}"><i></i><b>${o.name}</b><small>${o.says}</small></button>`:"").join("");if(i.state==="sealed"||i.state==="lit")s=`<div class="bar bench"><div class="gases">${a}</div><button class="switch${i.state==="lit"?" thrown":""}" data-do="press" data-f="sw"><i></i><b>Throw the switch</b></button><button class="plain" data-do="redo" data-f="rd">Start again</button>${e.furthest>0&&e.rack[i.slot]?.on&&!e.rack[i.slot].stamp?'<button class="plain" data-do="keep" data-f="kp">Keep the shape</button>':""}</div>`;else{let l=i.signatures().map(c=>{let u=e.stamps[c],d=u.shape?Mn[u.shape-1].toLowerCase():"shape you drew";return`<button data-do="again" data-n="${c}" data-f="c${c}" class="pat own${i.shape===en+c?" on":""}" aria-label="Copy your ${d}">${is(e.stroke(L.HOOKS+L.RACK+c))}<small>copy</small></button>`}).join("")+[-1,...i.patterns()].map(c=>c<0?`<button data-do="shape" data-n="-1" data-f="p-1" class="pat${i.shape<0?" on":""}" aria-pressed="${i.shape<0}" aria-label="Your own shape">${re(ne.bend)}</button>`:`<button data-do="shape" data-n="${c}" data-f="p${c}" class="pat${i.shape===c?" on":""}${e.shapes[c]?" made":""}" aria-pressed="${i.shape===c}" aria-label="${Mn[c]}">${is(e.outline(c))}</button>`).join("");s=`<p class="say">${i.state==="bending"?{hand:"All in one go. Let go to seal it.",follow:"Follow the chalk. Click to seal it.",guide:"Press as each ring closes.",steer:"Steer the flame. Press again to seal it."}[i.how]:i.shape>=en?"One of yours. A copy comes out a little less clean.":i.shape<0?"Draw anything. One line, no lifting.":{touch:"Drag along the chalk, or tap to be guided.",mouse:"Drag along the chalk in one go.",keys:"Enter to start, then press on each beat. Arrows choose.",pad:"Press to start, then press on each beat."}[t.device]}</p><div class="bar bench"><div class="gases">${a}</div><div class="pats" ${i.state==="bending"?"inert":""}>${l}</div>${e.bends?`<button class="plain" data-do="street" data-f="st">${re(ne.street)}<b>Street</b></button>`:""}</div>`}}else if(e.mode===1)s="";else{let a=e.call("rack_room"),o=t.outside,l=e.call("glass_cost"),h=this.piles(),c=h.find(f=>f.all.includes(o.hand)),u=h.reduce((f,v)=>f+v.all.length,0),d=h.map(({i:f,all:v})=>{let m=e.rack[f],g=`${m.shape?Mn[m.shape-1]:"Your own shape"} in ${$e[m.gas].name}`;return`<button data-do="rack" data-n="${f}" data-f="r${f}" class="slot${c?.i===f?" on":""}" style="--c:${Ss(m.gas)}" aria-pressed="${c?.i===f}" aria-label="${g}${v.length>1?`, ${v.length} of them`:""}">${is(e.stroke(L.HOOKS+f))}${v.length>1?`<i>\xD7${v.length}</i>`:""}</button>`}).join("")+(u<a?`<span class="slot free" aria-hidden="true">${a-u}<small>free</small></span>`:""),p=o.doing?o.doing.what==="move"?"Move it where?":"Join it to which sign? Keep going for a longer chase.":o.hand>=0?l>e.coins?`Glass costs ${ye(l)}. Nearly.`:`Hang it where?${l?` ${ye(l)}`:""}`:"";s=`${p?`<p class="say">${p} <button class="link" data-do="done" data-f="dn">Never mind</button></p>`:""}<div class="bar"><div class="rack" aria-label="Rack">${d}</div><button class="main" data-do="bench" data-f="bn">${re(ne.bend)}<b>Bend</b><small>${l?`glass ${ye(l)}`:"glass is free"}</small></button>${e.rules&L.DRAWBRIDGE&&!e.has(L.BRIDGEKEEPER)?`<button class="plain" data-do="bridge" data-f="br">${re(ne.bridge)}<b>${e.bridge_up?"Lower":"Raise"}</b></button>`:""}<button class="plain toolbtn${this.readyCount?" hot":""}" data-do="tools" data-f="tl" aria-expanded="${this.panel==="tools"}">${re(ne.tools)}<b>Tools</b>${this.readyCount?`<i>${this.readyCount}</i>`:""}</button></div>`}this.dockEl.innerHTML=s,n&&this.dockEl.querySelector(`[data-f="${n}"]`)?.focus();for(let a of this.dockEl.querySelectorAll(".pat.on, .gas.on"))a.scrollIntoView({block:"nearest",inline:"center"});this.pads()}pads(){let t=this.game.world.camera.pad,e=innerWidth,i=innerHeight,n=i>e,s=this.dockEl.getBoundingClientRect().height;t.bottom=Math.min(i*.45,s+8),t.top=n?Math.min(i*.25,this.tillEl.getBoundingClientRect().bottom):20,t.left=0,t.right=this.panel==="tools"&&!n&&e>900?400:0,this.panel==="tools"&&n&&(t.bottom=i*.5)}piles(){let t=this.game.city,e=new Map;for(let i=0;i<L.RACK;i++){let n=t.rack[i];if(!n.on)continue;let s=`${n.gas} ${n.shape||[...t.stroke(L.HOOKS+i).slice(0,24)].map(a=>a.toFixed(2))}`;e.has(s)?e.get(s).push(i):e.set(s,[i])}return[...e.values()].map(i=>({all:i,i:i.reduce((n,s)=>t.rack[s].clean>t.rack[n].clean?s:n)}))}nextPattern(t){let e=this.game.bending,i=[...e.signatures().map(n=>en+n),-1,...e.patterns()];e.choose(i[(i.indexOf(e.shape)+t+i.length)%i.length]),this.game.sound.play("tick")}nextGas(t){let e=this.game.bending,i=$e.map((n,s)=>s).filter(n=>this.game.city.call("can_fill",n));i.length>1&&e.fill(i[(i.indexOf(e.gas)+t+i.length)%i.length])}rack(t){let e=this.game.outside;this.game.city.rack[t]?.on&&(e.hand===t?e.clear():e.take(t),this.game.sound.play("tick"),this.stale=!0)}card(t){let e=this.game.city,i=this.cardEl;if(this.pickHook=t,this.hide(i,t<0),t<0){i.innerHTML="",this.cardKey="";return}let n=e.hooks[t],s=e.signs[t],a=document.activeElement?.closest?.(".card")&&document.activeElement.dataset.f,o="",l=n.kind===L.POST?"Signpost":n.kind===L.THEATRE?"Theatre":n.kind===L.BOARD?"Halcyon board":n.level?`${Lf[n.trade]??"Shop"}, ${Nf[n.level]}`:"Shut for eleven years",h=n.kind===L.VENUE&&n.level?`<p>${n.inside} of ${e.call("seats",t)} seats taken${n.waiting?`, ${n.waiting} at the door`:""}</p>`:n.kind===L.VENUE?`<p>${e.has(L.OIL)?"One person":"Three people"} at the door will open it.</p>`:n.kind===L.THEATRE?"<p>A full house comes out all at once. Have something close by.</p>":"";if(n.kind===L.BOARD&&n.grip>0)o=`<h3>${l}</h3><p>It holds people still, and they spend nothing. ${Math.round(n.grip*100)}% grip.</p><p>Two bright signs within five tiles wear it down. Then the bracket is yours.</p>`;else if(s.on){let c=s.shape?Mn[s.shape-1]:"Your own shape",u=$e.map((M,y)=>e.call("can_fill",y)?`<button class="dot${s.gas===y?" on":""}" style="--c:${M.color}" data-do="cgas" data-n="${y}" data-f="cg${y}" aria-label="${M.name}: ${M.says}" aria-pressed="${s.gas===y}"></button>`:"").join(""),d=e.call("refill_cost"),p=this.game.world.chain(e,t),f=p.indexOf(t),v=s.link?s.link-1:-1,m=p.length>1?`<p>${["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth"][f]??`Number ${f+1}`} of ${p.length} in a chase.${v>=0?` It sends people on to the ${this.nameOf(v)}.`:" People stop running here."}</p>`:"",g=e.call("habit",L.FITTINGS)&&n.kind===L.VENUE&&n.level>=2?`<div class="row" role="group" aria-label="Fit it out as"><span>Fit out</span>${Uc.map((M,y)=>`<button class="step${n.fit===y+1?" on":""}" data-do="fit" data-n="${y+1}" data-f="ft${y}" aria-pressed="${n.fit===y+1}" ${n.fit!==y+1&&e.coins<e.call("fit_cost")?'aria-disabled="true"':""}>${re(y?ne.lounge:ne.counter)}${M.name}</button>`).join("")}</div><p class="small">${n.fit?Uc[n.fit-1].says:`A counter is quick and cheap. A lounge is slow, and pays. ${ye(e.call("fit_cost"))} either way.`}</p>`:"";o=`<h3 style="--c:${Ss(s.gas)}">${is(e.stroke(t))}<span>${c} in ${$e[s.gas].name}<small>${l}</small></span></h3>${h}
        <p>${Math.round(s.clean*100)}% clean \xB7 pull ${s.lure.toFixed(0)} \xB7 seen from ${s.reach.toFixed(0)} tiles \xB7 ${Math.round(s.watts)} W</p>${m}
        <div class="row" role="group" aria-label="Gas"><span>Gas${d?` \xB7 ${ye(d)}`:""}</span>${u}</div>
        <div class="row" role="group" aria-label="Brightness"><span>Bright</span>${[0,1,2].map(M=>M<2||e.has(L.TAP)?`<button class="step${s.bright===M?" on":""}" data-do="cbright" data-n="${M}" data-f="cb${M}" aria-pressed="${s.bright===M}">${["Dim","Normal","Bright"][M]}</button>`:"").join("")}</div>${g}
        <div class="acts"><button data-do="cmove" data-n="${t}" data-f="cm">${re(ne.move)}Move</button>${e.has(L.RELAY)?`<button data-do="clink" data-n="${t}" data-f="cl">${re(ne.link)}${s.link?"Joined":"Join"}</button>`:""}<button data-do="cbend" data-n="${t}" data-f="cn">${re(ne.bend)}Replace</button><button data-do="cdrop" data-n="${t}" data-f="cd">${re(ne.bin)}Take down</button>${this.verbs(t,p.length)}</div>`}else{let c=this.piles().map(({i:p})=>`<button class="slot" style="--c:${Ss(e.rack[p].gas)}" data-do="chang" data-n="${t}" data-s="${p}" data-f="ch${p}" aria-label="Hang ${e.rack[p].shape?Mn[e.rack[p].shape-1]:"your own shape"} here">${is(e.stroke(L.HOOKS+p))}</button>`).join(""),u=e.call("missing_gas",t),d=e.want_hook===t+1;o=`<h3><span>Empty bracket<small>${l}</small></span></h3>${d?`<p>They\u2019re asking for a ${Mn[e.want_shape].toLowerCase()} in ${$e[e.want_gas].name.toLowerCase()}.</p>`:`<p>People passing here want <b style="color:${Ss(u)}">${$e[u].name.toLowerCase()}</b>: ${$e[u].says}.</p>`}${c?`<div class="row"><span>Hang</span>${c}</div>`:""}<div class="acts"><button data-do="cbend" data-n="${t}" data-f="cn">${re(ne.bend)}Bend one for here</button>${this.verbs(t,0)}</div>`}o+=`<button class="x" data-do="done" data-f="cx" aria-label="Close">${re(ne.close)}</button>`,o!==this.cardKey&&(this.cardKey=o,i.innerHTML=o,a?(i.querySelector(`[data-f="${a}"]`)??i.querySelector("button"))?.focus():["keys","pad"].includes(this.game.device)&&i.querySelector("button")?.focus())}nameOf(t){let e=this.game.city.signs[t];return`${e.shape?Mn[e.shape-1].toLowerCase():"sign you drew"} in ${$e[e.gas].name.toLowerCase()}`}verbs(t,e){let i=this.game.city,n=i.busker===i.hooks[t].tile+1,s=i.call("habit",L.BUSKERS)?`<button data-do="busker" data-n="${t}" data-f="vb" ${n?"disabled":""}>${re(ne.busker)}${n?"Busker\u2019s here":"Busker here"}</button>`:"";return e>1&&i.call("habit",L.PARADES)&&(s+=`<button data-do="parade" data-n="${t}" data-f="vp" ${i.parade_rest>0||e<3?'aria-disabled="true"':""}>${re(ne.parade)}${i.parade_rest>0?`Parade in ${Math.ceil(i.parade_rest/5)*5} s`:"Parade"}</button>`),s}busker(t){let e=this.game;e.city.call("busker",t)&&(e.sound.play("fiddle",{hook:t}),e.outside.clear()),this.stale=!0}parade(t){let e=this.game,i=e.city.call("parade",t);i===1?e.outside.clear():(e.sound.play("no"),Fc[i]&&this.toast(Fc[i])),this.stale=!0}fit(t,e){let i=this.game,n=i.city.call("fit",t,e);n===2?(i.sound.play("no"),this.toast(`Fitting out a shop costs ${ye(i.city.call("fit_cost"))}.`)):n===1&&(i.sound.play("fit",{hook:t}),i.world.glitterAt(t)),this.stale=!0}regas(t,e){let i=this.game,n=i.city.call("refill",t,e);n===1?(i.sound.play("gas"),i.world.strike(t),i.sound.play("strike",{hook:t,gas:e,gain:.5})):n===2&&(i.sound.play("no"),this.toast(`Refilling costs ${ye(i.city.call("refill_cost"))}.`)),this.card(t)}modal(){return this.panel==="menu"||innerWidth<900}toggle(t){this.panel===t?this.close():this.open(t)}open(t){let e=this.game;if(e.photo||t==="tools"&&e.city.mode===1)return;if(e.where==="bench"&&t==="tools"){if(e.bending.state!=="idle")return;e.go("street")}e.bending.state==="bending"&&e.bending.reset(),e.outside.clear(),this.panel=t,this.sure=!1,document.body.dataset.panel=t,this.hide(this.toolsEl,t!=="tools"),this.hide(this.menuEl,t!=="menu"),this.back=document.activeElement,t==="tools"&&this.chosen<0&&this.suggest(),e.sound.play("drawer"),this.draw(!0),this.stale=!0,this.pads();let i=t==="tools"?this.toolsEl:this.menuEl;(e.device==="keys"||e.device==="pad")&&(i.querySelector(".peg.on, .on, button")??i).focus()}close(){this.panel&&(this.page==="credits"&&(this.page="settings",this.game.world.finale.release()),this.panel=null,document.body.dataset.panel="",this.hide(this.toolsEl,!0),this.hide(this.menuEl,!0),this.game.sound.play("drawer",{rate:.85}),this.stale=!0,this.pads(),(this.game.device==="keys"||this.game.device==="pad")&&document.activeElement?.blur?.())}suggest(){let t=this.game.city,e=[...Array(L.TOOLS).keys()].map(s=>({i:s,s:t.call("tool_state",s),p:t.pure("tool_price",s)})).filter(s=>s.s===0||s.s===2).sort((s,a)=>s.p-a.p),i=t.mode===0&&!t.ready&&t.call("ask_kind",t.step)===5?t.call("ask_count",t.step):-1,n=e.find(s=>s.i===i)??e[0];n&&(this.tab=Xl(n.i),this.chosen=n.i)}turn(t){if(this.panel==="tools"){let e=this.tabs().length;this.tab=(this.tab+t+e)%e,this.chosen=-1,this.draw(!0),this.toolsEl.querySelector(".peg, .rank, .plan")?.focus()}else if(this.panel==="menu"){let e=this.pages().map(i=>i[0]);this.page=e[(e.indexOf(this.page)+t+e.length)%e.length],this.draw(!0),this.menuEl.querySelector(".tabs .on")?.focus()}else if(this.game.where==="bench")this.nextGas(t);else{let e=this.piles().map(i=>i.i);e.length&&this.rack(e[(e.indexOf(this.game.outside.hand)+t+e.length)%e.length])}}tabs(){let t=ws.map(e=>({name:e.name,icon:ne.drawers[e.name]}));return this.game.city.furthest>0&&t.push({name:"Stock",icon:ne.ranks},{name:"Regulars",icon:ne.charter}),t}draw(t){let e=this.panel==="tools"?this.toolsEl:this.menuEl,i=document.activeElement&&e.contains(document.activeElement)?document.activeElement.dataset.f:null,n=e.querySelector(".scroll")?.scrollTop??0,s=this.panel==="tools"?this.drawTools():this.page==="credits"?this.drawCredits():this.drawMenu();if(this.menuEl.classList.toggle("credits",this.page==="credits"),!t&&s===this.lastHtml||!t&&this.panel==="menu")return;this.lastHtml=s,e.innerHTML=s;let a=e.querySelector(".scroll");a&&(a.scrollTop=n),i&&(e.querySelector(`[data-f="${i}"]:not([disabled])`)??e.querySelector(".peg.on")??e.querySelector("button"))?.focus({preventScroll:!0})}drawTools(){let t=this.game.city,e=this.tabs(),i=e.map(()=>!1);for(let s=0;s<L.TOOLS;s++)t.call("tool_state",s)===0&&(i[Xl(s)]=!0);let n=`<div class="tabs" role="tablist">${e.map((s,a)=>`<button role="tab" aria-selected="${a===this.tab}" class="${a===this.tab?"on":""}${i[a]?" hot":""}" data-do="tab" data-n="${a}" data-f="t${a}">${re(s.icon)}<b>${s.name}</b></button>`).join("")}</div><button class="x" data-do="close" data-f="x" aria-label="Close">${re(ne.close)}</button>`;if(this.tab<ws.length){n+=`<p class="line">${ws[this.tab].line}</p><div class="scroll board">`;let s=o=>{let l=t.call("tool_state",o),h=zi[o],c=l===5;return`<button class="peg s${l}${this.chosen===o?" on":""}" data-do="tool" data-n="${o}" data-f="k${o}">${re(zl(h.key))}<b>${c?"?":h.name}</b><small>${l===1?"Yours":c?tn[t.pure("tool_opens",o)].name:l===3?"Not yet":l===4?"Swap, free":ye(t.pure("tool_price",o))}</small></button>`},a=new Set;for(let o=this.tab*12;o<this.tab*12+12;o++){let l=t.pure("tool_peg",o);if(!l){n+=s(o);continue}if(a.has(l))continue;a.add(l);let h=this.rivals(o);n+=`<div class="either n${h.length}" role="group" aria-label="One of these, swapped for free">${h.map(s).join("<i>or</i>")}</div>`}n+="</div>"+this.ticket()}else this.tab===ws.length?n+=`<p class="line">Bought again and again</p><div class="scroll list">${nu.map((s,a)=>{let o=t.call("rank_price",a),l=this.changes(h=>{h.ranks[a]++});return`<button class="rank${t.coins>=o?" can":""}" data-do="rank" data-n="${a}" data-f="rk${a}"><b>${s.name}</b> <em>\xD7${t.ranks[a]}</em><span>${s.note}</span>${l}<i>${ye(o)}</i></button>`}).join("")}</div>`:n+=this.plans();return n}changes(t){let e=this.game.city,i=[0,1,2,3,4,5,6,7,8,9,10,11,12,13],n=e.figures(i,(s,a)=>{let o=l=>{let h=e.offset(l)/8;return new Proxy({},{get:(c,u)=>Number(a[h+Number(u)]),set:(c,u,d)=>(a[h+Number(u)]=BigInt(d),!0)})};t({tools:o("tools"),ranks:o("ranks"),charter:o("charter")}),e.wasm.game_rewire(s)}).filter(s=>Math.abs(s.after-s.before)>Math.max(.004,Math.abs(s.before)*.006)).slice(0,3);return n.length?`<span class="fig">${n.map(s=>{let[a,o]=kf[s.id],l=o(s.before),h=o(s.after);return l===h?"":`<span>${a} <s>${l}</s> \u2192 <strong>${h}</strong></span>`}).join("")}</span>`:""}ticket(){let t=this.game.city,e=this.chosen;if(e<0||Xl(e)!==this.tab)return'<div class="ticket none"><p>Pick something off the board to see what it does.</p></div>';let i=zi[e],n=t.call("tool_state",e),s=t.pure("tool_price",e),a=t.pure("tool_needs",e),o=t.call("peg_rival",e),l=this.rivals(e).filter(u=>u!==e);if(n===5)return`<div class="ticket"><h3>Later</h3><p>This one goes on sale in ${tn[t.pure("tool_opens",e)].name}.</p></div>`;let h=n===2&&t.income>0?(s-t.coins)/t.income:0,c=n===0?`<button class="buy" data-do="buy" data-n="${e}" data-f="buy">Buy<b>${ye(s)}</b></button>`:n===2?`<button class="buy" disabled data-f="buy">${ye(s)}<b>${h?`about ${Ff(h)}`:"not yet"}</b></button>`:n===3?`<p class="need">Needs ${zi[a].name} first.</p>`:n===4?`<button class="buy" data-do="swap" data-n="${e}" data-f="buy">Hang it instead of ${zi[o].name}<b>free</b></button>`:this.owned(e);return`<div class="ticket s${n}">${re(zl(i.key))}<h3>${i.name}</h3><p>${i.note}${l.length&&n!==1&&n!==4?` <em>Shares a peg with ${l.map(u=>zi[u].name).join(" and ")}. Swap whenever you like.</em>`:""}</p>${n===0||n===2||n===4?this.changes(u=>{u.tools[e]=1,n===4&&(u.tools[o]=0)}):""}${c}</div>`}rivals(t){let e=this.game.city,i=e.pure("tool_peg",t);return i?zi.map((n,s)=>s).filter(n=>e.pure("tool_peg",n)===i):[t]}owned(t){let e=this.game.city;if(t===L.ARM)return`<p class="need"><button data-do="arm" data-f="buy" class="step on">${e.arm_on?"Running. Rest it":"Resting. Start it"}</button></p>`;if(t===L.LADDER)return`<p class="need"><button data-do="crew" data-f="buy" class="step on">${e.crew_on?"Working. Send them for tea":"At tea. Call them back"}</button></p>`;let i=this.rivals(t).filter(n=>n!==t);return`<p class="need">On the wall, and working.${i.length?` ${i.map(n=>zi[n].name).join(" or ")} can have the peg for nothing.`:""}</p>`}plans(){let t=this.game.city,e=`<p class="line">${t.regulars} regulars know your name. ${t.build?"Changing your mind is free.":"What kind of street will it be?"}</p><div class="scroll plans"><div class="picks">${su.map((i,n)=>`<button class="plan${t.build===n+1?" on":""}" data-do="plan" data-n="${n+1}" data-f="b${n}" aria-pressed="${t.build===n+1}"><b>${i.name}</b><span>${i.line}</span></button>`).join("")}</div>`;if(t.build)for(let i=0;i<8;i++){let n=(t.build-1)*8+i,s=t.call("node_state",t.build,i),a=iu[n];e+=`<button class="node s${s}" data-do="node" data-n="${i}" data-f="n${i}" ${s===0?"":'aria-disabled="true"'}><b>${a.name}</b><span>${a.note}</span><i>${s===1?"Yours":`${t.pure("node_price",i)} regulars`}</i></button>`}return e+"</div>"}pick(t,e){let i=this.game.city;if(this.chosen===t&&i.call("tool_state",t)===0)return this.buy(t);this.chosen=t,this.game.sound.play("tick"),this.draw(!0),(this.game.device==="keys"||this.game.device==="pad")&&i.call("tool_state",t)===0&&this.toolsEl.querySelector(".buy")?.focus()}buy(t){let e=this.game;if(e.city.call("buy",t)!==1){e.sound.play("no");return}e.sound.play("buy"),this.flash=t,e.bought(t),this.draw(!0),this.stale=!0;let n=this.toolsEl.querySelector(`[data-f="k${t}"]`);n?.classList.add("new"),(e.device==="keys"||e.device==="pad")&&n?.focus(),(innerWidth<700||innerHeight<500)&&setTimeout(()=>{this.panel==="tools"&&this.chosen===t&&this.close()},650)}swap(t){let e=this.game;if(e.city.call("swap",t)!==1){e.sound.play("no");return}e.sound.play("buy"),e.bought(t),this.draw(!0),this.stale=!0,this.toolsEl.querySelector(`[data-f="k${t}"]`)?.classList.add("new")}pages(){let t=[["settings","Settings"],["help","How to"],["radio","Radio"],["save","Save"],["about","About"]];return this.game.city.won&&t.unshift(["nights","Nights"]),t}drawMenu(){let t=this.game,e=t.city,i=t.settings,n=(l,h)=>`<label class="set"><span>${h}</span><input type="range" min="0" max="1" step=".05" value="${i[l]}" data-set="${l}" data-f="s-${l}"></label>`,s=(l,h,c="")=>`<label class="set"><span>${h}${c?`<small>${c}</small>`:""}</span><input type="checkbox" ${i[l]?"checked":""} data-set="${l}" data-f="s-${l}"></label>`,a=(l,h,c)=>`<label class="set"><span>${h}</span><select data-set="${l}" data-f="s-${l}">${c.map(([u,d])=>`<option value="${u}" ${i[l]===u?"selected":""}>${d}</option>`).join("")}</select></label>`,o=`<h2>Open Late</h2><button class="x" data-do="close" data-f="x" aria-label="Close">${re(ne.close)}</button><div class="tabs words" role="tablist">${this.pages().map(([l,h])=>`<button role="tab" aria-selected="${this.page===l}" class="${this.page===l?"on":""}" data-do="page" data-p="${l}" data-f="pg-${l}">${h}</button>`).join("")}</div><div class="scroll"${this.page==="help"?' tabindex="0" role="region" aria-label="How to play"':""}>`;return this.page==="settings"&&(o+=n("music","Music")+n("effects","Effects")+n("voice","Voices")+s("muted","Mute everything")+s("captions","Captions")+a("bend","Bending",[["hand","By hand"],["guide","Guided: press on the beat"]])+s("easy","Easy bends","A guided bend is clean even if you miss the beat.")+s("wants","Pictures over heads","A bowl, a star or a moon for what each person wants.")+s("motion","Camera and screen motion")+s("steady","Steady lights","Signs fade up instead of flickering, and chases hold still.")+s("contrast","High contrast panels")+s("big","Larger text")+a("quality","Picture",[["auto",`Automatic (${t.tier})`],["low","Low"],["medium","Medium"],["high","High"]])),this.page==="help"&&(o+=`<h3>What to do</h3><p>Bend a tube, throw the switch, hang it. People walk towards light they like, spend when they get there, and look for the next thing.</p><ul class="wants"><li style="--c:${$e[0].color}">Neon feeds the hungry</li><li style="--c:${$e[1].color}">Gold gets them dancing</li><li style="--c:${$e[2].color}">Argon gives them a rest</li></ul><p>All three in one walk is a full night. Those people come back with you to the next street.</p><p>Every sign draws power. Watch the bar at the top.</p>
      <h3>Keys</h3><dl><dt>Arrows, WASD</dt><dd>choose</dd><dt>Enter, Space</dt><dd>do it, bend on the beat</dd><dt>Esc</dt><dd>back</dd><dt>B</dt><dd>bench or street</dd><dt>T</dt><dd>tool board</dd><dt>Q, E</dt><dd>next tab, gas or sign</dd><dt>1 to 7</dt><dd>gas at the bench, rack in the street</dd><dt>+ and \u2212</dt><dd>zoom</dd><dt>R</dt><dd>bridge</dd><dt>F</dt><dd>choose the fuse</dd><dt>N</dt><dd>the gold button, when there is one</dd><dt>P</dt><dd>photo</dd><dt>M</dt><dd>mute</dd></dl>
      <h3>Controller</h3><dl><dt>Stick, D-pad</dt><dd>choose</dd><dt>Bottom button</dt><dd>do it, bend on the beat</dd><dt>Right button</dt><dd>back</dd><dt>Left button</dt><dd>bench or street</dd><dt>Top button</dt><dd>tool board</dd><dt>Bumpers</dt><dd>next tab, gas or sign</dd><dt>Triggers</dt><dd>zoom</dd><dt>Right stick</dt><dd>look around, press for the bridge</dd><dt>Left stick, pressed</dt><dd>choose the fuse</dd><dt>Start</dt><dd>menu</dd></dl>`),this.page==="radio"&&(o+=t.radio.log.length?`<ol class="log">${[...t.radio.log].reverse().map(l=>`<li><button data-do="play" data-p="${l}" data-f="l-${l}" aria-label="Play again">${re(ne.radio)}</button><p><b>${Wl[cr[l][0]]}</b>${cr[l][1]}</p></li>`).join("")}</ol>`:"<p>Nothing yet.</p>"),this.page==="save"&&(o+=`<p>The street is saved in this browser every few seconds.${t.saves.broken?" <strong>This browser won\u2019t let it be, so copy your save before you close the tab.</strong>":""}</p><div class="acts"><button data-do="export" data-f="ex">Download save</button><button data-do="copy" data-f="cp">Copy as text</button></div><label class="paste">Bring one back<textarea rows="3" spellcheck="false" aria-label="Paste a save here"></textarea></label><div class="acts"><button data-do="import" data-f="im">Load pasted save</button></div><hr><div class="acts"><button data-do="reset" data-f="rs">Start from nothing</button></div>`),this.page==="about"&&(o+=`<p><b>Open Late</b> is free, with no adverts, no sign-in and nothing watching you.</p><p>The city is simulated in <a href="https://blood-lang.org" target="_blank" rel="noopener">Blood</a>, compiled to WebAssembly.</p><p>Pictures, music, voices and much of the code were made with AI tools. The credits say which.</p><div class="acts"><a href="${Hx}" target="_blank" rel="noopener" data-f="a1">Source</a><a href="../" data-f="a2">Home page</a><a href="${Bf}" target="_blank" rel="noopener" data-f="a3">Buy me a coffee</a></div>`),this.page==="nights"&&(o+=`<p>${e.regulars_ever} regulars so far. ${Gx(e.medals)} of 6 nights lit.</p><label class="set"><span>Night number<small>Same number, same street, for anyone.</small></span><input name="number" type="number" min="1" max="9999" value="${this.number??=1+new Date().getDate()*31%997}" data-f="num"></label>${Oc.map((l,h)=>`<button class="node s${e.medals&1<<h?1:0}" data-do="night" data-n="${h}" data-f="ni${h}"><b>${l.name}</b><span>${l.rule}</span><i>${e.medals&1<<h?"Lit":`${e.pure("night_goal",h)} full nights`}</i></button>`).join("")}<h3>Go back to</h3><div class="acts">${tn.map((l,h)=>`<button data-do="visit" data-n="${h}" data-f="vi${h}">${l.name}</button>`).join("")}</div>`),o+"</div>"}drawCredits(){let t=this.game.city,e=n=>Number(n).toLocaleString("en-GB"),i=t.stamps[0];return`<h2>Open Late</h2><button class="x" data-do="close" data-f="x" aria-label="Close">${re(ne.close)}</button><div class="scroll"><div class="first" style="--c:${Ss(i.gas)}">${is(t.stroke(L.HOOKS+L.RACK))}</div><p class="lead">You drew this on the first night. ${e(t.nights_ever)} full nights later, everybody on this side of the water has seen it, and most of the other side.</p>
      ${Uf.map(([n,s])=>`<h3>${n}</h3>${s.map(a=>`<p>${a}</p>`).join("")}`).join("")}<p class="lead">Thank you for staying up.</p></div>
      <div class="acts"><button class="yes" data-do="close" data-f="cs">Stay for the morning</button><button data-do="page" data-p="nights" data-f="cn">Light another street</button><a href="${Bf}" target="_blank" rel="noopener" data-f="cc">Buy me a coffee</a></div>`}exportSave(t){let e=this.game.saves.export();if(t){navigator.clipboard?.writeText(e).then(()=>this.toast("Copied."),()=>{this.menuEl.querySelector("textarea").value=e,this.toast("Copy it from the box.")});return}let i=$l('<a download="open-late-save.txt"></a>');i.href=URL.createObjectURL(new Blob([e],{type:"text/plain"})),i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}importSave(){let t=this.game,e=this.menuEl.querySelector("textarea").value;if(!e.trim())return this.toast("Paste a save first.");t.saves.import(e)?(t.arrive(!0),t.saves.keep(),this.close(),this.toast("That\u2019s your street.")):(t.sound.play("no"),this.toast("That isn\u2019t a whole save. Nothing has changed."))}focused(){let t=document.activeElement;return t&&t!==document.body&&this.root.contains(t)&&!t.closest(".dock")||t?.closest?.(".dock")&&this.game.device!=="mouse"&&this.game.device!=="touch"}focusable(){return[...(this.panel?this.panel==="tools"?this.toolsEl:this.menuEl:this.pickHook>=0?this.cardEl:this.root).querySelectorAll("button:not([disabled]), a[href], input, select, textarea")].filter(e=>e.offsetParent&&!e.closest("[inert]"))}enter(t){let e=t<0?this.el.movebtn.offsetParent?this.el.movebtn:this.tillEl:this.dockEl.querySelector(".main");e&&(e.focus(),this.game.sound.play("tick",{gain:.5}))}toward(t,e,i,n){let s=e.getBoundingClientRect(),a=s.left+s.width/2,o=s.top+s.height/2,l=null,h=1e9;for(let c of t){if(c===e)continue;let u=c.getBoundingClientRect(),d=Math.max(u.left,Math.min(a,u.right)),p=u.left+u.width/2,f=u.top+u.height/2,v=i?(p-a)*i:(f-o)*n,m=i?Math.max(0,Math.abs(f-o)-u.height/2):Math.abs(d-a);if(v<3)continue;let g=v+m*3;g<h&&(h=g,l=c)}return l}focus(t,e){let i=this.focusable(),n=document.activeElement,s=this.panel&&this.panel!=="tools"?this.menuEl.querySelector(".scroll"):null;if(s&&e&&(n===s||!s.contains(n))){let l=i.includes(n)?this.toward(i,n,t,e):null;if((e>0?s.scrollHeight-s.clientHeight-s.scrollTop>2:s.scrollTop>2)&&(e<0||!l||l.getBoundingClientRect().top>s.getBoundingClientRect().bottom-20))return s.scrollBy(0,e*s.clientHeight*.45)}if(!i.includes(n))return i[0]?.focus();let a=this.toward(i,n,t,e),o=n.closest("header, .dock");if(e&&o&&!this.panel&&this.game.where==="street"&&a?.closest("header, .dock")!==o)return n.blur();a?(a.focus({preventScroll:!0}),a.scrollIntoView({block:"nearest",inline:"nearest"}),this.game.sound.play("tick",{gain:.5})):!this.panel&&this.pickHook<0&&n.blur()}onward(){let t=this.el.movebtn;t.offsetParent&&!this.panel&&t.click()}caption(t){let e=this.radioEl;this.hide(e,!t||!this.game.settings.captions),t&&(e.dataset.who=t.who,e.querySelector("b").textContent=t.name,e.querySelector("q").textContent=t.text)}toast(t){for(let i of[...this.toastsEl.children])i.textContent===t&&i.remove();let e=$l(`<p>${Bx(t)}</p>`);for(this.toastsEl.append(e);this.toastsEl.children.length>2;)this.toastsEl.firstChild.remove();setTimeout(()=>e.remove(),4200)}verdict(t,e){this.verdictEl.innerHTML=`<b>${t}</b> ${Math.round(e*100)}% clean<small>${e>=.9?"Not a wobble in it.":e>=.8?"Good, steady hand.":e>=.62?"It\u2019ll light. That\u2019s what counts.":"Wonky. People will love it."}</small>`,this.hide(this.verdictEl,!1),this.verdictFor=3}spend(t){this.float2=t}mute(){this.game.set("muted",!this.game.settings.muted)}setMuted(t){this.el.mutebtn.innerHTML=re(t?ne.mute:ne.sound),this.el.mutebtn.setAttribute("aria-pressed",t)}photo(t){let e=this.game;t&&e.where==="bench"&&e.bending.state!=="idle"||(t&&(this.close(),e.outside.clear(),e.go("street")),e.photo=t,document.body.classList.toggle("photo",t),this.stale=!0,t&&this.toast(e.device==="touch"?"Drag and pinch. Tap to come back.":"Look around and zoom. Any click or Esc comes back."))}curtain(t,e="",i=""){let n=this.curtainEl;t&&(n.querySelector("h1").textContent=e,n.querySelector("p").textContent=i),n.classList.toggle("down",t)}beatTick(){let t=this.game,e=t.bending,i=this.beatEl,n=e.state==="bending"&&e.how==="guide"&&e.beat<L.BENDS;if(this.hide(i,!n),!n)return;let s=(e.beat+.5)/L.BENDS,a=e.path,o=Math.min(62,Math.floor(s*63)),l=s*63-o,h=t.world.bench.world((a[o*2]*(1-l)+a[o*2+2]*l)*1.9,(a[o*2+1]*(1-l)+a[o*2+3]*l)*1.9),[c,u]=t.world.screen(h.x,h.y,h.z);i.style.transform=`translate(${c.toFixed(1)}px,${u.toFixed(1)}px)`,i.firstChild.style.transform=`scale(${(1+Math.max(0,s-e.along)*14).toFixed(3)})`}beatHit(t){let e=this.beatEl;e.classList.remove("hit","miss"),e.offsetWidth,e.classList.add(t?"hit":"miss")}float(t,e,i,n,s,a){if(this.game.world.finale.holding||this.pool.length>14||a&&this.pool.filter(d=>d.small).length>=(innerWidth<700?4:7)||this.game.where!=="street"||this.game.photo)return;let[o,l]=this.game.world.screen(t,e,i),h=n.length*(a?3.7:4.5)+6,c=n.includes(" ");if(c&&this.pool.filter(d=>d.long).length>=(innerWidth<700?1:3)||o-h<0||o+h>innerWidth||l<60&&o+h>innerWidth-170||this.covered(o,l,20)||this.pool.some(d=>Math.abs(d.sx-o)<Math.max(62,h+d.half)&&Math.abs(d.sy-l)<34))return;let u=$l(`<b class="float${a?" small":""}" style="color:${s}">${n}</b>`);this.floatsEl.append(u),this.pool.push({e:u,x:t,y:e,z:i,sx:o,sy:l,small:a,half:h,long:c,t:0})}floatsTick(t){this.pool=this.pool.filter(e=>{if(e.t+=t,e.t>1.1||this.game.where==="bench")return e.e.remove(),!1;let[i,n]=this.game.world.screen(e.x,e.y+e.t*1.5,e.z);return e.e.style.transform=`translate(${i.toFixed(1)}px,${n.toFixed(1)}px) translate(-50%,-50%)`,e.e.style.opacity=Math.min(1,(1.1-e.t)*2.5),!0})}covered(t,e,i=0){(!this.box||this.boxAge--<=0)&&(this.box=this.root.querySelector("header").getBoundingClientRect(),this.boxAge=90);let n=this.box;return t<n.right+i&&e<n.bottom+i}pinsTick(){let t=this.game,e=t.city,i=new Map;if(t.where==="street"&&!t.photo&&e.mode!==1&&t.world.camera.mix<.3){if(e.want_hook){let a=t.world.spot(e.want_hook-1);a&&i.set("want",{p:[a.x,a.H+1.6,a.z],html:is(e.outline(e.want_shape)),color:Ss(e.want_gas),fill:(e.want_clock>0,1),cls:"ask"})}for(let a of t.world.street.shops){let o=e.hooks[a.h];o.kind===L.THEATRE&&o.show<60&&i.set("t"+a.h,{p:[a.x,a.H+1.5,a.z],html:String(Math.ceil(o.show)),color:"#ffcf7a",fill:1-Math.min(1,o.show/40),cls:"clock"}),o.kind===L.BOARD&&o.grip>0&&o.grip<.98&&i.set("b"+a.h,{p:[a.x,a.H+1.5,a.z],html:`${Math.round(o.grip*100)}%`,color:"#e8f4ff",fill:o.grip,cls:"clock"})}for(let a=0;a<e.pylon_count;a++){let o=Number(e.pylons[a]),l=e.pylon_charge[a]/L.PYLON_FILL;l<1&&i.set("p"+a,{p:[(o%L.W+.5)*6,5.5,t.world.street.at(Math.floor(o/L.W)+.5)],html:l>=1?re(ne.star):`${Math.round(l*100)}`,color:l>=1?"#ffcf7a":"#ff9ac0",fill:l,cls:l>=1?"clock full":"clock"})}if(e.call("habit",L.LEASES)){let a=e.call("lease_wait");for(let o of t.world.street.shops){let l=e.signs[o.h];l.on&&e.hooks[o.h].kind===L.VENUE&&l.idle>a*.5&&i.set("q"+o.h,{p:[o.x,o.H+2,o.z],html:String(Math.max(0,Math.ceil(a-l.idle))),color:"#e8f4ff",fill:1-l.idle/a,cls:"clock quiet"})}}(this.drums=(this.drums??0)-1)<0&&(this.drums=30,this.ready=e.parade_rest>0||!e.call("habit",L.PARADES)?[]:t.world.heads(e).filter(a=>a.n>=3).map(a=>({h:a.h,crowd:e.call("parade_crowd",a.h)})).filter(a=>a.crowd>=6));for(let a of this.ready??[]){let o=t.world.spot(a.h);o&&i.set("d"+a.h,{p:[o.x,o.post?4.6:o.sign[1]+2.1,o.z],html:`${re(ne.parade)}<b>${a.crowd}</b>`,color:"#ffcf7a",fill:1,cls:"ask drum",act:()=>this.parade(a.h)})}let s=t.outside.looking;if(s>=0){let a=t.world.chain(e,s);a.length>1&&a.forEach((o,l)=>{let h=t.world.spot(o);h&&i.set("n"+o,{p:h.sign,html:String(l+1),color:o===s?"#fff":"#ffcf7a",fill:1,cls:"order"})})}e.rules&L.DRAWBRIDGE&&e.ferry<=0&&!e.bridge_up&&t.world.street.ferryAt&&i.set("ferry",{p:t.world.street.ferryAt,html:re(zl("FERRY_LAMPS")),color:"#8fd0ff",fill:1,cls:"ask"})}for(let[s,a]of this.pins)i.has(s)||(a.remove(),this.pins.delete(s));for(let[s,a]of i){let o=this.pins.get(s);o||(o=$l(a.act?'<button class="pin" tabindex="-1"><i></i></button>':'<span class="pin"><i></i></span>'),a.act&&o.addEventListener("click",a.act),this.pinsEl.append(o),this.pins.set(s,o)),o.html_!==a.html&&(o.html_=a.html,o.firstChild.innerHTML=a.html,o.className="pin "+a.cls,o.style.setProperty("--c",a.color)),o.style.setProperty("--f",a.fill.toFixed(2));let[l,h]=t.world.screen(...a.p);o.style.transform=`translate(${l.toFixed(1)}px,${h.toFixed(1)}px)`,o.style.visibility=this.covered(l,h-24,28)?"hidden":""}}},Gx=r=>{let t=0;for(;r;r>>=1)t+=r&1;return t};var zx=new Set(["sky","boats","dawn","off","end"]),Kl=class{constructor(t){this.game=t,this.queue=[],this.now=null,this.heard=new Set,this.log=[],this.rest=0}say(t,{again:e=!1,remark:i=!1,wait:n=0,cut:s=!1}={}){!cr[t]||!e&&this.heard.has(t)||(this.game.city.mode===1||this.game.world.finale.holding)&&!zx.has(t)||i&&(this.now||this.queue.length||this.rest>0)||(this.heard.add(t),s&&(this.hush(),this.rest=0),this.queue.push({key:t,wait:n}))}hush(){this.queue=[],this.stop()}stop(){this.now&&this.game.sound.hushVoice(),this.now=null,this.game.hud.caption(null)}update(t){if(this.rest=Math.max(0,this.rest-t),this.now){this.now.left-=t,this.now.left<=0&&(this.now=null,this.rest=1,this.game.hud.caption(null));return}let e=this.queue[0];if(!e||(e.wait-=t)>0||this.rest>.4)return;this.queue.shift();let[i,n]=cr[e.key],s=1.6+n.length*.058,a=this.game.sound.voice(e.key);this.now={...e,left:Math.max(a?a+.5:0,a?0:s)||s},this.log.at(-1)!==e.key&&this.log.push(e.key),this.game.hud.caption({who:i,name:Wl[i],text:n,length:this.now.left})}};var Zl=[[1,0],[-1,0],[0,1],[0,-1]],Hf=[1,0,3,2];function Gf(r){let t=r.map((n,s)=>s),e=t.map(n=>Zl.map(([s,a])=>{let o=-1,l=1e9;for(let h of t){let c=r[h][0]-r[n][0],u=r[h][1]-r[n][1],d=c*s+u*a,p=Math.abs(c*a-u*s);if(h===n||d<.4)continue;let f=d+p*2.2;f<l&&(l=f,o=h)}return o})),i=n=>{let s=new Set([n]);for(let a of s)for(let o of e[a])o>=0&&s.add(o);return s};for(let n=0;n<300;n++){let s=i(0),a=t.find(f=>!s.has(f))??t.find(f=>!i(f).has(0));if(a===void 0)break;let[o,l]=s.has(a)?[i(a),f=>!o.has(f)]:[s,f=>o.has(f)],h=null,c=1e9;for(let f of t.filter(l)){let v=r[a][0]-r[f][0],m=r[a][1]-r[f][1];for(let g of[0,1,2,3]){let M=v*Zl[g][0]+m*Zl[g][1];if(M<=0)continue;let y=Math.hypot(v,m)+(Math.hypot(v,m)-M)*2+(e[f][g]>=0?3:0)+(e[a][Hf[g]]>=0?2:0)+n*.2*((f*7+g*3+n)%5);y<c&&(c=y,h=[f,g])}}if(!h)break;let[u,d]=h,p=e[u][d];e[u][d]=a,e[a][Hf[d]]=u,e[a][d]<0&&p!==a&&(e[a][d]=p)}return e}var zf=(r,t)=>Zl.findIndex(([e,i])=>e===r&&i===t);var Jl=class{constructor(t){this.game=t,this.hand=-1,this.pick=-1,this.doing=null,this.over=-1,this.cursor=-1,this.asked=0,this.looking=-1}get city(){return this.game.city}spot(t){return this.game.world.spot(t)}empty(t){let e=this.city;return t<e.hook_count&&!e.signs[t].on&&!(e.hooks[t].kind===L.BOARD&&e.hooks[t].grip>0)}best(){let t=this.city,e=-1,i=0;for(let n=0;n<t.hook_count;n++){if(!this.empty(n))continue;let s=t.call("hook_worth",n);s>i&&(i=s,e=n)}return e}firstOnRack(){return this.game.hud.piles()[0]?.i??-1}take(t){this.clear(),this.hand=this.city.rack[t]?.on?t:-1,this.city.call("hold",t),this.game.hud.stale=!0}clear(){this.hand>=0&&this.city.call("hold",L.RACK),this.hand=this.pick=-1,this.doing=null,this.game.hud.card(-1)}choose(t){let e=this.city,i=this.game;if(t<0)return this.back();if(this.cursor=t,this.doing)return this.finish(t);let n=e.hooks[t].kind===L.BOARD&&e.hooks[t].grip>0;if(this.hand>=0&&!n)return this.hang(this.hand,t);if(e.signs[t].on&&!n&&e.signs[t].wear>.3){e.call("wipe",t),i.sound.play("wipe"),i.world.puff(t,[.5,.7,1]);return}if(this.empty(t)&&(this.pick===t||this.firstOnRack()<0))return i.bendFor(t);this.pick=t,i.sound.play("tick"),i.hud.card(t)}hang(t,e){let i=this.city,n=this.game,s=i.rack[t].gas,a=i.call("glass_cost"),o=i.call("hang",t,e);return o===1?(this.clear(),this.cursor=e,n.seen.hung=(n.seen.hung??0)+1,n.world.signs.syncStrokes(i),n.sound.play("whoosh"),n.world.carry(t,e,s,()=>{n.world.strike(e),n.sound.play("strike",{hook:e,gas:s}),n.world.burst(e,s)}),a&&n.hud.spend(a),!0):(n.sound.play("no"),n.hud.toast(o===2?`Glass for the next sign costs ${ye(a)}. It can wait on the rack.`:o===3?`Only ${i.call("hang_limit")} signs can hang here. Choose one to swap it.`:"It won\u2019t hang there."),!1)}start(t,e){this.doing={what:t,from:e},this.pick=-1,this.game.hud.card(-1),this.game.hud.stale=!0}finish(t){let e=this.city,i=this.game,{what:n,from:s}=this.doing;if(t===s)return this.back();if(n==="move"){e.call("move",s,t)===1?(i.world.signs.syncStrokes(e),i.world.strike(t),i.sound.play("strike",{hook:t,gas:e.signs[t].gas}),this.doing=null,this.cursor=t,i.hud.stale=!0):i.sound.play("no");return}let a=e.call("link",s,t);a===1?(i.sound.play("link",{rate:1+Math.min(12,this.asked++)*.06}),this.doing.from=t,i.hud.stale=!0,e.signs[s].link||(this.doing=null)):(i.sound.play("no"),i.hud.toast(a===2?`Too far. A crowd can be thrown ${e.call("link_range")} tiles.`:a===3?"That would close the loop.":"There has to be a sign at both ends."))}back(){return this.doing||this.hand>=0||this.pick>=0?(this.clear(),this.game.hud.stale=!0,!0):!1}toward(t,e,i){let n=this.game.world,s=n.street.shops;this.mapped!==s&&(this.mapped=s,this.map=Gf(s.map(l=>[l.x/6,l.z/6])));let a=s.findIndex(l=>l.h===t);if(a>=0){let l=this.map[a][zf(e,i)];return l<0?-1:s[l].h}let o=s.map(l=>{let[h,c]=n.screen(...l.sign);return Math.hypot(h-n.width/2,c-n.height/2)});return s[o.indexOf(Math.min(...o))].h}step(t,e){let i=this.game.world,n=this.toward(this.cursor,t,e);if(n<0)return e&&this.game.hud.enter(e);this.cursor=this.over=n,this.game.sound.play("tick"),this.pick>=0&&(this.pick=n,this.game.hud.card(this.empty(n)&&this.firstOnRack()<0?-1:n));let[s,a]=i.screen(...this.spot(n).sign);(s<i.width*.16||s>i.width*.84||a<i.height*.2||a>i.height*.8)&&i.camera.focus(this.spot(n).x,this.spot(n).z)}update(){let t=this.city,e=this.game.world,i=e.markers,n=["keys","pad"].includes(this.game.device);this.hand>=0&&!t.rack[this.hand].on&&(this.hand=-1),i.begin();let s=this.game.where==="street"&&t.mode!==1&&!this.game.photo,a=this.over>=0?this.over:this.pick>=0?this.pick:n?this.cursor:-1;if(this.looking=s&&a>=0&&t.signs[a].on?a:-1,s){let o=this.hand>=0||this.doing?.what==="move",l=o||t.coins>=t.call("glass_cost")?this.best():-1;for(let h of e.street.shops){let c=h.h,[u,d,p]=h.sign,f=h.post?.9:1.25;this.doing?.what==="link"?t.signs[c].on&&t.hooks[c].kind!==L.BOARD&&i.put(u,d,p,f*1.5,c===this.doing.from?[1,.85,.4]:[.7,.75,1],c===this.doing.from?3:1):this.empty(c)?i.put(u,d,p,c===l?f*1.35:f,c===l?[1,.82,.42]:o?[1,.92,.74]:[.62,.56,.6],c===l?2:1):o&&t.hooks[c].kind!==L.BOARD&&i.put(u,d,p,f*1.5,[.62,.56,.6],1),(c===this.pick||n&&c===this.cursor||c===this.doing?.from)&&i.put(u,d,p,f*1.7,[1,.88,.55],3)}}i.end(e.view.near),e.wires.update(t,e.street,this.doing?.what==="link"?null:this.looking>=0?e.chain(t,this.looking):[],this.doing?.what==="link"&&this.over>=0&&this.over!==this.doing.from&&t.signs[this.over]?.on?[this.doing.from,this.over]:null),!s||a<0?e.reach.show(t,null):this.hand>=0&&!(t.hooks[a].kind===L.BOARD&&t.hooks[a].grip>0)?e.reach.show(t,a,t.call("sign_reach",this.hand),t.rack[this.hand].gas):this.doing?.what==="move"?e.reach.show(t,a,t.signs[this.doing.from].reach,t.signs[this.doing.from].gas):t.signs[a].on?e.reach.show(t,a,t.signs[a].reach,t.signs[a].gas):e.reach.show(t,null)}};var jl=class{constructor(t,e){this.game=t,this.canvas=e,this.touches=new Map,this.keys=new Set,this.pad={was:[],idle:0},e.addEventListener("pointerdown",i=>this.down(i)),e.addEventListener("pointermove",i=>this.move(i));for(let i of["pointerup","pointercancel"])e.addEventListener(i,n=>this.up(n,i==="pointercancel"));e.addEventListener("touchend",i=>{i.cancelable&&i.preventDefault()},{passive:!1}),e.addEventListener("pointerleave",()=>{t.outside.over=-1}),e.addEventListener("contextmenu",i=>i.preventDefault()),e.addEventListener("wheel",i=>{i.preventDefault(),t.where==="street"&&t.world.camera.scale(Math.exp(-i.deltaY*(i.ctrlKey?.008:.0016)))},{passive:!1}),addEventListener("keydown",i=>this.key(i)),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear()),addEventListener("pointerdown",i=>t.setDevice(i.pointerType==="touch"?"touch":"mouse"),!0),addEventListener("gamepadconnected",()=>t.setDevice("pad")),addEventListener("gamepaddisconnected",()=>{t.device==="pad"&&(t.setDevice("mouse"),t.hud.open("menu"),t.hud.toast("The controller has gone. The street will wait."))})}bench(t){let e=this.game.world.ray(t.clientX,t.clientY);return this.game.world.bench.pick(e)}down(t){let e=this.game;if(!(t.button>0)){if(this.canvas.setPointerCapture?.(t.pointerId),e.sound.unlock(),e.hud.panel&&e.hud.modal())return e.hud.close();this.touches.set(t.pointerId,{x:t.clientX,y:t.clientY,sx:t.clientX,sy:t.clientY,t:performance.now(),moved:!1}),!e.photo&&(e.where==="bench"&&this.touches.size===1&&e.bending.down(...this.bench(t),t.pointerType==="touch"),this.touches.size===2&&(this.spread=this.gap()))}}gap(){let[t,e]=[...this.touches.values()];return{d:Math.hypot(t.x-e.x,t.y-e.y),x:(t.x+e.x)/2,y:(t.y+e.y)/2}}move(t){let e=this.game,i=this.touches.get(t.pointerId);if(t.pointerType==="mouse"&&e.device!=="mouse"&&Math.abs(t.movementX)+Math.abs(t.movementY)>2&&e.setDevice("mouse"),e.where==="bench"&&!e.photo){if(this.touches.size<2)for(let l of t.getCoalescedEvents?.().slice(-6)??[t])e.bending.move(...this.bench(l));return}if(!i){t.pointerType==="mouse"&&(e.outside.over=e.world.hookAt(t.clientX,t.clientY,e.city));return}let n=t.clientX-i.x,s=t.clientY-i.y;i.x=t.clientX,i.y=t.clientY,Math.hypot(i.x-i.sx,i.y-i.sy)>(t.pointerType==="touch"?10:5)&&(i.moved=!0);let a=e.world.camera,o=a.metresPerPixel(e.world.height);if(this.touches.size===2){let l=this.gap(),h=this.spread;a.scale(l.d/Math.max(20,h.d)),a.move((h.x-l.x)*o,(h.y-l.y)*o/.75),this.spread=l;for(let c of this.touches.values())c.moved=!0}else i.moved&&(a.move(-n*o,-s*o/.75),e.outside.over=-1)}up(t,e){let i=this.game,n=this.touches.get(t.pointerId);if(this.touches.delete(t.pointerId),!!n){if(i.photo){!n.moved&&!e&&i.hud.photo(!1);return}if(i.where==="bench")return i.bending.up();if(i.world.finale.holding){!n.moved&&!e&&i.bell(t.clientX,t.clientY);return}!n.moved&&!e&&i.outside.choose(i.world.hookAt(t.clientX,t.clientY,i.city,t.pointerType==="touch"?44:30)),t.pointerType==="touch"&&(i.outside.over=-1)}}key(t){let e=this.game,i=/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName),n=document.activeElement?.type==="range";if(t.ctrlKey||t.metaKey||t.altKey||i&&!n&&document.activeElement.type!=="checkbox"&&t.code!=="Escape")return;e.setDevice("keys"),e.sound.unlock();let s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]}[t.code];if(this.keys.add(t.code),s){if(n&&s[0])return;if(e.bending.how==="steer"&&e.bending.state==="bending"){t.preventDefault();return}t.preventDefault(),(!t.repeat||e.hud.panel)&&this.go(...s);return}if(t.repeat)return;if(t.code==="Enter"||t.code==="Space")return document.activeElement&&document.activeElement!==document.body&&document.activeElement!==this.canvas?void 0:(t.preventDefault(),this.confirm());let a={Escape:()=>this.cancel(),KeyB:()=>e.toggleBench(),KeyT:()=>e.hud.toggle("tools"),KeyP:()=>e.hud.photo(!e.photo),KeyM:()=>e.hud.mute(),KeyR:()=>e.bridge(),KeyF:()=>e.nextFuse(),KeyN:()=>e.hud.onward(),KeyO:()=>e.hud.toggle("menu"),KeyQ:()=>e.hud.turn(-1),KeyE:()=>e.hud.turn(1),Equal:()=>e.world.camera.scale(1.25),Minus:()=>e.world.camera.scale(.8)}[t.code];a&&(t.preventDefault(),a());let o=/^Digit([1-7])$/.exec(t.code);if(o&&e.where==="bench")e.bending.fill(Number(o[1])-1);else if(o&&e.where==="street"){let l=e.hud.piles()[Number(o[1])-1];l&&e.hud.rack(l.i)}}go(t,e){let i=this.game;if(i.photo)return i.world.camera.move(t*3,e*3);if(!(i.world.finale.holding&&!i.hud.panel)){if(i.hud.panel||i.hud.focused())return i.hud.focus(t,e);i.where==="bench"?e?i.hud.nextGas(e):i.hud.nextPattern(t):i.outside.step(t,e)}}confirm(){let t=this.game;if(t.photo)return t.hud.photo(!1);if(document.activeElement?.click&&document.activeElement!==document.body&&document.activeElement!==this.canvas)return document.activeElement.click();if(t.world.finale.holding)return t.city.dawn<74.9?t.bell():document.querySelector(".go")?.click();t.where==="bench"?t.bending.press():t.outside.cursor>=0?t.outside.choose(t.outside.cursor):t.outside.step(1,0)}cancel(){let t=this.game;if(t.photo)return t.hud.photo(!1);if(t.hud.panel)return t.hud.close();if(t.hud.focused())return document.activeElement.blur();if(t.where==="bench"){t.bending.state==="bending"?t.bending.reset():t.bending.state==="idle"&&t.go("street");return}t.outside.back()||t.hud.open("menu")}update(t){let e=this.game,i=[0,0],n=a=>this.keys.has(a)?1:0;i[0]+=n("ArrowRight")+n("KeyD")-n("ArrowLeft")-n("KeyA"),i[1]+=n("ArrowUp")+n("KeyW")-n("ArrowDown")-n("KeyS");let s=[...navigator.getGamepads?.()??[]].find(a=>a?.connected&&a.mapping==="standard");if(s){let a=s.buttons.map(g=>g.pressed),o=this.pad.was,l=g=>a[g]&&!o[g],h=g=>Math.abs(g)<.22?0:g,[c,u,d,p]=s.axes.map(h);(a.some(Boolean)||c||u||d||p)&&(e.setDevice("pad"),a.some(Boolean)&&e.sound.unlock());let f=e.bending.state==="bending"&&e.bending.how==="steer";l(0)&&this.confirm(),l(1)&&this.cancel(),l(2)&&e.toggleBench(),l(3)&&e.hud.toggle("tools"),l(9)&&e.hud.toggle("menu"),l(8)&&e.hud.photo(!e.photo),l(4)&&e.hud.turn(-1),l(5)&&e.hud.turn(1),l(11)&&e.bridge(),l(10)&&e.nextFuse();let v=(a[15]?1:0)-(a[14]?1:0),m=(a[13]?1:0)-(a[12]?1:0);if(!f&&!v&&!m&&Math.hypot(c,u)>.55&&(Math.abs(c)>Math.abs(u)?v=Math.sign(c):m=Math.sign(u)),v||m){this.pad.idle-=t;let g=this.pad.dir===`${v}${m}`;(!g||this.pad.idle<=0)&&(this.go(v,m),this.pad.idle=g?.13:.36,this.pad.dir=`${v}${m}`)}else this.pad.dir="";if(i[0]+=c,i[1]-=u,e.where==="street"&&!e.hud.panel){(d||p)&&e.world.camera.move(d*t*34,p*t*40);let g=s.buttons[7].value-s.buttons[6].value;Math.abs(g)>.1&&e.world.camera.scale(Math.exp(g*t*1.8))}this.pad.was=a}(i[0]||i[1])&&e.bending.steer(i[0]*t*1.9,i[1]*t*1.9)}};var Bc=["open-late:save","open-late:save-b"],Ql=class{constructor(t){this.game=t,this.turn=0,this.broken=!1}pack(){let t=this.game;return JSON.stringify({at:Date.now(),city:t.city.save(),heard:[...t.radio.heard],log:t.radio.log.slice(-80),seen:t.seen})}keep(){if(this.off)return!1;try{return localStorage.setItem(Bc[this.turn],this.pack()),this.turn^=1,this.last=Date.now(),this.broken=!1,!0}catch{return this.broken=!0,!1}}load(){let t=[];for(let[e,i]of Bc.entries())try{let n=JSON.parse(localStorage.getItem(i));n?.city&&t.push({...n,slot:e})}catch{}t.sort((e,i)=>(i.at||0)-(e.at||0));for(let e of t)if(this.apply(e))return this.turn=e.slot^1,Math.max(0,(Date.now()-e.at)/1e3)||0;return-1}apply(t){return!t||typeof t!="object"||!this.game.city.restore(t.city)?!1:(this.game.radio.heard=new Set(Array.isArray(t.heard)?t.heard.filter(e=>typeof e=="string"):[]),this.game.radio.log=Array.isArray(t.log)?t.log.filter(e=>typeof e=="string"):[],this.game.seen=t.seen&&typeof t.seen=="object"?{...t.seen}:{},!0)}export(){let t=btoa(unescape(encodeURIComponent(this.pack())));return`OPENLATE1.${Vf(t)}.${t}`}import(t){let[e,i,n]=String(t).trim().split(".");if(e!=="OPENLATE1"||!n||Vf(n)!==i)return!1;try{return this.apply(JSON.parse(decodeURIComponent(escape(atob(n)))))}catch{return!1}}wipe(){this.off=!0;for(let t of Bc)try{localStorage.removeItem(t)}catch{}}},Vf=r=>{let t=2166136261;for(let e=0;e<r.length;e++)t=Math.imul(t^r.charCodeAt(e),16777619);return(t>>>0).toString(36)};var Wf=["bass","vibes","drums","piano","clarinet","guitar","trumpet","accordion","hands"],Hc={late:["vibes","trumpet","clarinet"],house:["trumpet","vibes","clarinet"],shore:["accordion","clarinet","vibes"],meter:["trumpet","vibes","clarinet"]},Vx={bass:0,drums:.12,vibes:-.32,piano:.3,clarinet:-.14,guitar:.42,trumpet:.18,accordion:-.42,hands:-.05},qf=["late","late","house","house","shore","shore","meter","meter"],Wx={barF3:53,barC4:60,barG4:67,barD5:74},$f=26,Dn=(r,t,e)=>Math.min(e,Math.max(t,r)),th=class{constructor(t,e){this.game=t,this.base=e,this.levels={music:.7,effects:.8,voice:.9,muted:!1},this.loops={},this.live=0,this.seconds={},this.took=[],this.tune=null,this.cycle=0,this.away=!1,this.missed={},this.ready=fetch(e+"desk.json").then(i=>i.json()).then(i=>{this.desk=i,this.seconds=i.voice}).catch(()=>{})}unlock(){this.ctx||this.build(),this.ctx.state!=="running"&&!this.away&&this.ctx.resume().catch(()=>{})}build(){let t=window.AudioContext??window.webkitAudioContext,e=this.ctx=new t({latencyHint:"interactive"}),i=(o,l=1)=>{let h=e.createGain();return h.gain.value=l,h.connect(o),h},n=(o,l,h,c=.7)=>{let u=e.createBiquadFilter();return u.type=l,u.frequency.value=h,u.Q.value=c,u.connect(o),u},s=e.createDynamicsCompressor();s.threshold.value=-9,s.knee.value=8,s.ratio.value=9,s.attack.value=.004,s.release.value=.18,s.connect(e.destination),this.master=i(s,0),this.music=i(this.master,0),this.duck=i(this.music),this.open=i(this.duck,0),this.small=i(this.duck,1);let a=n(this.small,"peaking",1500,.9);a.gain.value=5,this.band=e.createGain(),this.band.connect(this.open),this.band.connect(n(n(a,"lowpass",3400),"highpass",290)),this.effects=i(this.master,0),this.street=n(this.effects,"lowpass",18e3),this.voices=i(this.master,0),this.volume(this.levels),e.onstatechange=()=>{e.state==="running"&&this.volume(this.levels)},this.ready.then(async()=>{if(this.desk){for(;;)try{this.hits=await this.load("hits");break}catch{await new Promise(o=>setTimeout(o,21e3))}for(let[o,l]of this.waiting??[])this.play(o,l);this.waiting=null;for(let o of["torch","rain","crowd1","crowd2","hum"])this.loop(o)}})}async load(t){if(performance.now()-(this.missed[t]??-1e9)<2e4)throw new Error(t);let e=await fetch(`${this.base}${t}.mp3`).catch(()=>null);if(!e?.ok)throw this.missed[t]=performance.now(),new Error(t);let i=await e.arrayBuffer(),n=this.game.tier!=="high"&&window.OfflineAudioContext;try{return await(n?new OfflineAudioContext(1,1,32e3):this.ctx).decodeAudioData(i.slice(0))}catch{return this.ctx.decodeAudioData(i)}}volume(t){if(this.levels={music:t.music,effects:t.effects,voice:t.voice,muted:t.muted},!this.ctx)return;let e=this.ctx.currentTime,i=(s,a)=>{s.gain.cancelScheduledValues(e),s.gain.setTargetAtTime(a,e,.04)},n=s=>s*s;i(this.master,t.muted?0:1),i(this.music,n(t.music)*1.75),i(this.effects,n(t.effects)*1.5),i(this.voices,n(t.voice)*1.35)}sleep(t){this.away=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))}get on(){return this.ctx?.state==="running"&&!!this.hits}place(t){let e=this.game.world,i=e?.spot?.(t),n=e?.camera;if(!i)return[0,1];let s=Math.hypot(i.x-n.at.x,i.z-n.at.z),a=Math.max(8,n.eye.y);return[Dn((i.x-n.at.x)/(a*.9),-.85,.85),Dn(1.15-s/(a*2.2),.22,1)]}play(t,{gain:e=1,rate:i=1,wait:n=0,hook:s=-1,gas:a=0,quiet:o=!1}={}){if(this.ctx&&!this.hits){["strike","switch","seal"].includes(t)&&(this.waiting??=[]).push([t,{gain:e,rate:i,hook:s,gas:a}]);return}let l=this.desk?.hits[t];if(!l||!this.on||this.live>$f)return;let h=this.ctx,c=h.currentTime+n;if(this.took[t]>c-.035)return;this.took[t]=c;let u=0,d=1;s>=0&&([u,d]=this.place(s)),a&&(i*=[1,1.06,.9,1.12,.84,.95,1.18,1.02][a%8]),o&&(e*=.5),this.fire(l,c,i*(1+(Math.random()-.5)*.03),e*d,u,s>=0?this.street:this.effects)}fire([t,e],i,n,s,a,o){let l=this.ctx,h=l.createBufferSource(),c=l.createGain(),u=l.createStereoPanner?.();h.buffer=this.hits,h.playbackRate.value=n,c.gain.value=s,h.connect(c),u?(u.pan.value=a,c.connect(u).connect(o)):c.connect(o),this.live++,h.onended=()=>{this.live--,c.disconnect(),u?.disconnect()},h.start(i,t,e)}coin(t,e){if(!this.on||this.live>$f-6)return;let n=this.ctx.currentTime+.01,s=[2,5,9,0],a=Math.floor(n*5);if(this.tune){let{bpm:p,swing:f,length:v,chords:m}=this.tune,g=60/p,M=((n-this.began)%v+v)%v,y=Math.floor(M/g),_=M/g-y,T=_<f*.92?y+f:y+1;n+=Math.max(0,T*g-M),a=Math.round((n-this.began)/g*2);let b=(_<f?y+.5:y+1)%(v/g);s=m.findLast(x=>x[0]<=b+.01)?.[1]??s}this.slot!==a&&(this.slot=a,this.inSlot=new Set);let o=s[t%s.length],l=60+(o+12-60%12)%12+12*((t>>2)%2)+(e?12:0);if(this.inSlot.size>2||this.inSlot.has(l))return;this.inSlot.add(l);let[h,c]=Object.entries(Wx).reduce((p,f)=>Math.abs(p[1]-l)<=Math.abs(f[1]-l)?p:f),[u,d]=this.place(t);this.fire(this.desk.hits[h],n,2**((l-c)/12),(e?.62:.4)*d*(.8+Math.random()*.3)/Math.sqrt(this.inSlot.size),u,this.street)}async loop(t){if(this.loops[t])return this.loops[t];let e=this.ctx.createGain();e.gain.value=0,e.connect(["torch"].includes(t)?this.effects:this.street);let i=this.loops[t]={gain:e,to:0};try{let n=this.ctx.createBufferSource();n.buffer=await this.load(t),n.loop=!0,n.loopStart=this.desk.roll,n.loopEnd=this.desk.roll+this.desk.loops[t],n.connect(e),n.start(0,this.desk.roll+Math.random()*2),i.source=n}catch{delete this.loops[t]}return i}level(t,e,i=.5){let n=this.loops[t];if(!n){e>.02&&this.desk?.loops[t]&&this.loop(t);return}Math.abs(n.to-e)<.008&&e||n.to!==e&&(n.to=e,n.gain.gain.setTargetAtTime(e,this.ctx.currentTime,i))}torch(t,e=0){if(!this.on)return;this.level("torch",t?.55+e*.45:0,t?.05:.12);let i=this.loops.torch?.source;i&&t&&i.playbackRate.setTargetAtTime(.92+e*.16,this.ctx.currentTime,.1)}voice(t){let e=this.seconds[t];if(!e||!this.on||this.levels.muted||!this.levels.voice)return 0;this.hushVoice();let i=this.speaking={key:t};return this.duck.gain.setTargetAtTime(.34,this.ctx.currentTime,.12),this.load("voice/"+t).then(n=>{if(this.speaking!==i)return;let s=i.source=this.ctx.createBufferSource();s.buffer=n,s.connect(this.voices),s.start(),s.onended=()=>{this.speaking===i&&this.hushVoice()}}).catch(()=>{this.speaking===i&&this.hushVoice()}),e}hushVoice(){if(this.speaking){try{this.speaking.source?.stop()}catch{}this.speaking=null,this.duck.gain.setTargetAtTime(1,this.ctx.currentTime,.5)}}choose(t){if(t.mode===1)return"meter";if(t.mode===2)return["late","house","shore","meter"][(t.night+this.turn)%4];let e=qf[Dn(t.district,0,7)],i=[...new Set(qf.slice(0,t.district+1))];return this.turn%3===2&&i.length>1?i[(this.turn+t.district)%i.length]:e}async start(t){if(!this.loading){this.loading=!0;try{let e=this.desk.tunes[t],i=this.ctx;if(this.parts?.name!==t){let s=await Promise.all(e.players.map(async a=>[a,await this.load(`${t}-${a}`)]));this.parts={name:t,buffers:Object.fromEntries(s)}}this.stop(1.2);let n=i.currentTime+(this.tune?1.6:.15);this.players={};for(let[s,a]of Object.entries(this.parts.buffers)){let o=i.createBufferSource(),l=i.createGain(),h=i.createStereoPanner?.();o.buffer=a,o.loop=!0,o.loopStart=e.roll,o.loopEnd=e.roll+e.length,l.gain.value=0,o.connect(l),h?(h.pan.value=Vx[s],l.connect(h).connect(this.band)):l.connect(this.band),o.start(n,e.roll),this.players[s]={source:o,gain:l,to:0}}this.tune={...e,name:t},this.began=n,this.cycle=0,this.seat()}catch{this.failed=performance.now()}finally{this.loading=!1}}}stop(t){if(!this.players)return;let e=this.ctx.currentTime;for(let{source:i,gain:n}of Object.values(this.players))n.gain.setTargetAtTime(0,e,t/4),i.stop(e+t+.3);this.players=null}seat(){let t=this.size,e=this.tune.name,i=Hc[e].filter(l=>Wf.indexOf(l)<Math.max(t,2)||l===Hc[e][0]),n=this.players,s=i[this.cycle%i.length],a=t>5&&this.cycle%2?i[(this.cycle+1)%i.length]:null,o=t>5?["guitar","accordion","piano",null][this.cycle%4]:null;Wf.forEach((l,h)=>{if(!n[l])return;let c=Hc[e].includes(l),d=(this.finale==="dawn"?["piano","clarinet","vibes"].includes(l):c?l===s||l===a||this.finale&&t>7:h<t&&l!==o)&&t?c&&l!==s?.72:1:0;n[l].to!==d&&(n[l].to=d,n[l].gain.gain.setTargetAtTime(d,this.ctx.currentTime,d?.5:.9))})}update(t,e){if(!this.on||!this.desk)return;let i=this.game.world.camera,n=this.ctx.currentTime,s=Dn(i.mix,0,1),a=Dn((i.zoom-.9)/1.6,0,1);if((this.tock=(this.tock??0)+e)<.1)return;this.tock=0,this.open.gain.setTargetAtTime((1-s)*.95,n,.12),this.small.gain.setTargetAtTime(s*.8,n,.12),this.street.frequency.setTargetAtTime(s>.5?850:18e3,n,.2);let o=0,l=0;for(let M=0;M<t.hook_count;M++)t.signs[M].on&&t.hooks[M].kind!==L.BOARD&&(o++,t.hooks[M].open>.5&&l++);let h=t.folk_count,c=Dn(h/260,0,1),u=this.game.world.finale.running?this.game.world.finale.day:0;this.level("crowd1",Dn(h/40,0,1)*(.5+a*.5)*(1-c*.4)),this.level("crowd2",c*(.6+a*.5)),this.level("rain",t.rain*(s>.5?1:.8)),this.level("downpour",t.rain>.75&&t.storm>40?(t.rain-.6)*1.6:0),this.level("hum",o?s>.5?.5:a*.8:0),this.level("water",t.rules&L.DRAWBRIDGE||t.pylon_count?.7:0),this.level("kitchen",l?a*Dn(l/6,.3,1):0),this.level("dawn",u,2);let d=t.mode===2?9:Math.min(9,4+t.district),p=o/Math.max(1,t.hook_count),f=o===0?this.tune?1:0:Dn(2+Math.floor(p*9),2,d),v=u>.6?"dawn":t.mode===1?"all":"";if((f!==this.size||v!==this.finale)&&(this.size=v?9:f,this.finale=v,this.players&&this.seat()),!this.levels.music)return;if(!this.tune){this.turn=this.turn??0,o&&!this.loading&&!(performance.now()-this.failed<15e3)&&this.start(this.choose(t));return}let m=Math.floor((n-this.began)/this.tune.length);if(m>this.cycle&&this.players){if(this.cycle=m,m%4===0){this.turn++;let M=this.choose(t);if(M!==this.tune.name)return void this.start(M)}this.seat()}let g=t.mode*100+t.district+t.night*1e3;if(this.where!==void 0&&this.where!==g&&!this.loading){this.turn=0;let M=this.choose(t);this.where=g,M!==this.tune.name&&this.start(M)}this.where??=g}};var Yf="open-late:settings",Xf=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,qx=typeof matchMedia=="function"&&matchMedia("(prefers-contrast: more)").matches,Gc={quality:"auto",music:.7,effects:.8,voice:.9,muted:!1,captions:!0,motion:!Xf,steady:Xf,contrast:qx,wants:!1,bend:"hand",easy:!1,big:!1,nosteal:!1};function Kf(){let r={...Gc};try{let t=JSON.parse(localStorage.getItem(Yf)??"{}");for(let e in Gc)typeof t[e]==typeof Gc[e]&&(r[e]=t[e])}catch{}for(let t of["music","effects","voice"])r[t]=Math.min(1,Math.max(0,Number(r[t])||0));return r}function Zf(r){try{localStorage.setItem(Yf,JSON.stringify(r))}catch{}}function zc(r){let t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency??4,i=r?.getExtension("WEBGL_debug_renderer_info"),n=i?String(r.getParameter(i.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software/i.test(n)?"low":t?e>=6?"medium":"low":/apple m\d|apple gpu|nvidia|radeon rx|geforce|arc\(/i.test(n)?"high":e>=8?"medium":"low"}var Vc=new URL("./",document.baseURI).href,Wc=class{async start(t,e,i){this.canvas=t,this.settings=Kf(),this.query=new URLSearchParams(location.search);let n=document.createElement("canvas").getContext("webgl2");this.tier=this.query.get("tier")??(this.settings.quality==="auto"?zc(n):this.settings.quality),n?.getExtension("WEBGL_lose_context")?.loseContext(),i(.1),this.sound=new th(this,Vc+"sound/");let[s,a]=await Promise.all([oa.load(fetch(Vc+"game.wasm")),Gl.load(t,Vc,this.tier,i)]);this.city=s,this.world=a,this.seen={},this.where="bench",this.photo=!1,this.device=matchMedia("(pointer: coarse)").matches?"touch":"mouse",this.outside=new Jl(this),this.bending=new ql(this),this.hud=new Yl(this,e),this.radio=new Kl(this),this.saves=new Ql(this),this.input=new jl(this,t),this.paused=!1;let o=this.saves.load();o<0&&(s.call("new",1+Math.floor(Math.random()*2e9)),this.radio.say("start",{wait:1.2}));for(let l in this.settings)this.apply(l);this.resize(),addEventListener("resize",()=>this.resize());for(let l of["pointerdown","pointerup","touchend","keydown","click"])addEventListener(l,()=>this.sound.unlock(),{capture:!0,passive:!0});this.arrive(!0),o>60&&this.welcome(s.call("offline",o)),addEventListener("visibilitychange",()=>this.shown()),addEventListener("pagehide",()=>this.saves.keep()),this.last=performance.now(),this.loop=l=>{this.frame(l),requestAnimationFrame(this.loop)},this.query.has("hold")||requestAnimationFrame(this.loop)}go(t){if(this.where===t)return;this.where=t;let e=this.world.camera;e.goal=t==="bench"?1:0,t==="bench"&&(this.outside.clear(),this.bending.enter()),this.sound.play("whoosh",{gain:.35,rate:t==="bench"?1.15:.9}),this.hud.stale=!0}toggleBench(){this.photo||this.city.mode===1||(this.where==="bench"?this.bending.state==="idle"&&this.city.bends&&this.go("street"):(this.hud.close(),this.go("bench")))}watch(t,e=2.3,i=17){let n=this.world.spot(t),s=this.world.camera;s.focus(n.x+2,n.z-2.5,e),this.watching=i,this.home=s.zoomTo}unwatch(t){if(!this.watching)return;let e=this.world.camera;e.zoomTo!==this.home?this.watching=0:(this.watching-=t)<=0&&(this.watching=0,e.zoomTo=1,e.panTo.set(0,0))}bendFor(t){this.hud.close(),this.outside.clear(),this.where="",this.go("bench"),this.bending.enter(t)}arrive(t){let e=this.city;this.world.build(e),this.serial=e.serial,this.outside.clear(),this.outside.cursor=this.outside.over=-1;let i=!this.hung();return this.where="",this.go(t&&e.mode===0&&e.bends===0?"bench":"street"),this.world.camera.mix=this.where==="bench"?1:0,this.bending.enter(e.mode===0&&e.bends===0?this.outside.best():-1),this.hud.stale=!0,i}hung(){let t=0;for(let e=0;e<this.city.hook_count;e++)this.city.signs[e].on&&this.city.hooks[e].kind!==L.BOARD&&t++;return t}travel(t,e,i,n){this.travelling||(this.travelling=!0,this.radio.hush(),this.hud.close(),this.outside.clear(),this.sound.play("van"),this.hud.curtain(!0,e,i),setTimeout(()=>{t()===1?(this.arrive(!1),n?.()):this.sound.play("no"),this.saves.keep(),setTimeout(()=>{this.hud.curtain(!1),this.travelling=!1},1500)},1100))}moveOn(){let t=this.city.district+1;this.travel(()=>this.city.call("move_bench"),tn[t].name,tn[t].rule,()=>{for(let e of kc[t].arrive)this.radio.say(e,{wait:1.5})})}startNight(t,e){this.travel(()=>this.city.call("start_night",t,Math.max(1,Math.min(9999,Math.floor(e)))),`Night ${e}`,"A street nobody has lit before.",()=>this.radio.say("n1",{again:!0,wait:1.5}))}revisit(t){this.travel(()=>this.city.call("revisit",t),tn[t].name,"Dark again, for the fun of it.")}skyline(){this.city.call("skyline")&&(this.hud.close(),this.outside.clear(),this.radio.hush(),this.go("street"),this.hud.stale=!0)}lightsOut(){this.city.call("lights_out")&&(this.hud.stale=!0)}bell(t,e){let i=this.world.finale.ring(t,e);i>=0&&this.sound.play("bell",{rate:[1,1.125,1.26,1.5,1.68,.75,.84][i%7],gain:.8})}bridge(){let t=this.city;t.rules&L.DRAWBRIDGE&&t.call("bridge",t.bridge_up?0:1)&&(this.hud.stale=!0)}nextFuse(){let t=this.city;t.mode!==1&&t.call("habit",L.FUSEBOARD)&&t.call("fuse",(t.fuse+1)%3)&&(this.sound.play("switch",{gain:.7}),this.hud.stale=!0)}bought(t){(t===L.GOLD_GAS||t===L.ARGON_GAS)&&(this.bending.gas=t===L.GOLD_GAS?1:2),this.world.signs.syncStrokes(this.city)}welcome(t){this.radio.say("away",{again:!0,wait:.8}),t>0&&this.hud.toast(`${ye(t)} taken while you were out.`)}reset(){this.saves.wipe(),location.reload()}set(t,e){this.settings[t]=e,Zf(this.settings),this.apply(t),t==="quality"&&(e==="auto"?zc(this.world.engine.renderer.getContext()):e)!==this.tier&&this.hud.toast("The picture will change next time you load the street.")}apply(t){let e=this.settings[t],i=document.body.classList;["music","effects","voice","muted"].includes(t)&&this.sound.volume(this.settings),t==="muted"&&this.hud.setMuted(e),t==="motion"&&(this.world.camera.calm=!e,i.toggle("still",!e)),t==="steady"&&(this.world.steady=e),t==="contrast"&&i.toggle("contrast",e),t==="big"&&i.toggle("big",e),t==="wants"&&(this.world.wishes.mesh.visible=e),t==="captions"&&!e&&this.hud.caption(null),this.hud.stale=!0}setDevice(t){this.device!==t&&(this.device=t,document.body.dataset.device=t,this.hud.stale=!0)}resize(){this.world.resize(innerWidth,innerHeight,devicePixelRatio||1),this.hud.pads()}shown(){if(document.hidden)this.leftAt=Date.now(),this.saves.keep(),this.sound.sleep(!0);else{this.sound.sleep(!1);let t=(Date.now()-(this.leftAt??Date.now()))/1e3;this.last=performance.now(),t>60&&this.welcome(this.city.call("offline",t))}}frame(t){let e=Math.min(.1,Math.max(0,(t-this.last)/1e3));this.last=t,this.step(e,!0),this.pace(e)}step(t,e){let i=this.city;if(this.input.update(t),!(this.hud.panel==="menu"&&this.hud.page!=="credits"||this.travelling))for(let s=t;s>1e-6;s-=1/30)i.tick(Math.min(s,1/30));this.hear(),this.unwatch(t),this.bending.update(t),this.outside.update(),this.radio.update(t),this.sound.update(i,t),e&&this.world.update(i,t),this.hud.update(t),Date.now()-(this.saves.last??0)>8e3&&this.saves.keep()}pace(t){this.settings.quality!=="auto"||document.hidden||this.query.has("tier")||(this.slow=(this.slow??0)+(t>1/36?t:-t*.7),this.slow<0&&(this.slow=0),this.slow>3.5&&(this.slow=0,this.world.engine.ease(),this.resize()))}hear(){let t=this.city,e=this.world,i=this.sound;for(t.serial-this.serial>64&&(this.serial=t.serial-64);this.serial<t.serial;this.serial++){let n=t.signals[this.serial%64],s=n.which,a=n.value;switch(n.kind){case L.EV_VISIT:{let o=s>=100&&s<200,l=s%100,h=s<200&&l<t.hook_count?e.spot(l):null,c=h?h.x:n.x*6,u=h?h.z+.6:e.street.at(n.z),d=h?3:2.2,p=o?"#fff0b8":"#ffc98a";e.coin(c,d,u,o),i.coin(l,o),a>0&&this.hud.float(c,h?1.5:d+.6,u+(h?.8:0),`+${ye(a)}`,p,!0),s===251&&e.glitter(c,3,u,[1,.6,.8],6),this.seen.visit||(this.seen.visit=1,this.radio.say("under"));break}case L.EV_OPEN:{let o=e.spot(s);i.play("shutter",{hook:s}),o&&e.glitter(o.x,2.2,o.z+1,qe(a),46),this.radio.say(a===1?"gold":a===2?"calm":"open"),this.watching&&(this.watching=Math.min(this.watching,3.5)),this.settings.motion&&(e.camera.shake=.05);break}case L.EV_LEVEL:{let o=e.spot(s);i.play("level",{hook:s}),o&&e.glitter(o.x,o.H,o.z,[1,.75,.4],30);break}case L.EV_NIGHT:{this.radio.say("h4",{wait:1});let o=n.x*6,l=e.street.at(n.z);i.play("night",{quiet:!0}),e.star(o,2.6,l),this.hud.float(o,3.8,l,`full night +${ye(a)}`,"#ffe9a8");break}case L.EV_JACKPOT:{i.play("level"),this.hud.float(n.x*6,4,e.street.at(n.z),`last dance +${ye(a)}`,"#ffd23e");break}case L.EV_HANG:e.signs.syncStrokes(t),a>0&&(e.strike(s),i.play("hammer",{hook:s}),i.play("strike",{hook:s,gas:t.signs[s].gas,gain:.5})),this.seen.lit||(this.seen.lit=1,this.radio.say("lit",{wait:1.6,cut:!0})),this.hud.stale=!0;break;case L.EV_ARM:e.signs.syncStrokes(t),i.play("seal",{gain:.35}),this.hud.stale=!0;break;case L.EV_CREW:case L.EV_KEEPER:e.signs.syncStrokes(t),e.strike(s),i.play("hammer",{hook:s});break;case L.EV_KINK:this.where==="bench"&&i.play("crack",{gain:.3});break;case L.EV_WANT:i.play("ask",{hook:s});break;case L.EV_THANKS:{let o=e.spot(s);i.play("level",{hook:s}),o&&(this.hud.float(o.x,o.H+1,o.z,`just what they wanted +${ye(a)}`,"#ffe9a8"),e.glitter(o.x,o.H,o.z,[1,.5,.7],60));break}case L.EV_SHOW:i.play("applause",{hook:s});break;case L.EV_STORM:a&&(i.play("thunder"),this.radio.say("storm",{remark:!0,again:!this.seen.storm}),this.seen.storm=1);break;case L.EV_SAG:a?(i.play("sag"),this.radio.say("sag",{remark:!0,again:!this.seen.sag}),this.seen.sag=1):i.play("strike",{gain:.5});break;case L.EV_TRAM:i.play("tram",{gain:.6});break;case L.EV_BRIDGE:i.play("bridge");break;case L.EV_FERRY:i.play("ferry");break;case L.EV_BUS:i.play("bus"),e.traffic.callBus(s,t);break;case L.EV_BOARD:{e.lease(t,s);let o=e.spot(s);i.play("crack"),i.play("level"),o&&e.glitter(o.x,5,o.z+1,[.8,.9,1],120),this.hud.toast("The white board\u2019s gone out. The bracket is yours.");break}case L.EV_SHAPE:break;case L.EV_BUSKER:this.hud.stale=!0;break;case L.EV_FIT:break;case L.EV_PARADE:{i.play("parade",{hook:s});let o=e.spot(s);o&&e.glitter(o.sign[0],o.sign[1],o.sign[2]+.5,[1,.75,.35],60),this.hud.toast(`${a} people fall in behind the drum.`),this.hud.stale=!0;break}case L.EV_FOG:a&&i.play("foghorn",{gain:.8});break;case L.EV_LEASE:{e.lease(t,s),i.play("sag",{hook:s,gain:.7}),this.hud.toast("Halcyon has rented a corner nobody was using. Two bright signs close by will win it back."),this.hud.stale=!0;break}case L.EV_FIZZ:i.play("fizz",{hook:s});break;case L.EV_STEP:{i.play("goal");for(let o of[kc[t.district].steps[s-1]??[]].flat())this.radio.say(o,{wait:.8});this.hud.stale=!0;break}case L.EV_READY:i.play("ready"),this.hud.stale=!0;break;case L.EV_PYLON:i.play("strike"),i.play("level");break;case L.EV_SKYLINE:i.play("switch");for(let[o,l]of[["sky",7],["boats",6],["dawn",26]])this.radio.say(o,{again:!0,wait:l});break;case L.EV_DAWN:this.radio.say("off",{again:!0,wait:.5});break;case L.EV_END:i.play("switch",{rate:.8}),this.radio.say("end",{again:!0,wait:1.5});break;case L.EV_MEDAL:i.play("ready"),this.radio.say("n2",{again:!0,wait:1});break}}}},Jf=new Wc,$x=document.querySelector(".loading i"),Xx=r=>{console.error(r);let t=document.querySelector(".loading");t.innerHTML=r.message==="webgl2"?"<h1>Open Late</h1><p>This browser can\u2019t draw the street: it needs WebGL 2. A current Chrome, Firefox, Edge or Safari will.</p>":'<h1>Open Late</h1><p>The street didn\u2019t load. Check your connection and try again.</p><p><button onclick="location.reload()">Try again</button></p>',t.classList.remove("gone")};Jf.start(document.querySelector("canvas"),document.querySelector("#hud"),r=>{$x.style.transform=`scaleX(${r})`}).then(()=>{document.querySelector(".loading").classList.add("gone"),window.openLate=Jf},Xx);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
