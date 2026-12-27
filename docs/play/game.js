var hn={Sign:[["on","u64",0,0],["gas","u64",0,8],["bright","u64",0,16],["link","u64",0,24],["owner","u64",0,32],["shape","u64",0,40],["stamp","u64",0,48],["visits","u64",0,56],["clean","f64",0,64],["length","f64",0,72],["turns","f64",0,80],["age","f64",0,88],["wear","f64",0,96],["lit","f64",0,104],["lure","f64",0,112],["reach","f64",0,120],["watts","f64",0,128],["crowd","f64",0,136]],Hook:[["kind","u64",0,0],["tile","u64",0,8],["house","u64",0,16],["face","u64",0,24],["level","u64",0,32],["patrons","u64",0,40],["inside","u64",0,48],["waiting","u64",0,56],["open","f64",0,64],["trade","u64",0,72],["takings","f64",0,80],["x","f64",0,88],["z","f64",0,96],["y","f64",0,104],["grip","f64",0,112],["show","f64",0,120]],Signal:[["kind","u64",0,0],["x","f64",0,8],["z","f64",0,16],["value","f64",0,24],["which","u64",0,32]],City:[["version","u64",0,0],["seed","u64",0,8],["clock","f64",0,16],["mode","u64",0,24],["district","u64",0,32],["furthest","u64",0,40],["won","u64",0,48],["rules","u64",0,56],["night","u64",0,64],["plan_number","u64",0,72],["medals","u64",0,80],["coins","f64",0,88],["earned","f64",0,96],["lifetime","f64",0,104],["regulars","u64",0,112],["regulars_ever","u64",0,120],["income","f64",0,128],["tools","u64",84,136],["charter","u64",24,808],["build","u64",0,1e3],["ranks","u64",5,1008],["shapes","u64",24,1048],["step","u64",0,1240],["mark","u64",0,1248],["ready","u64",0,1256],["nights","u64",0,1264],["nights_ever","u64",0,1272],["visits","u64",0,1280],["opened","u64",0,1288],["best_walk","u64",0,1296],["bends","u64",0,1304],["glass","u64",0,1312],["buzz","f64",0,1320],["supply","f64",0,1328],["demand","f64",0,1336],["footfall","f64",0,1344],["share","f64",0,1352],["truth","u64",0,1360],["rain","f64",0,1368],["storm","f64",0,1376],["sag","f64",0,1384],["sag_clock","f64",0,1392],["arm","f64",0,1400],["arm_on","u64",0,1408],["arm_stamp","u64",0,1416],["crew","f64",0,1424],["crew_on","u64",0,1432],["crew_hook","u64",0,1440],["keeper","f64",0,1448],["want_hook","u64",0,1456],["want_shape","u64",0,1464],["want_gas","u64",0,1472],["want_clock","f64",0,1480],["wants_done","u64",0,1488],["tram","f64",2,1496],["tram_wait","f64",2,1512],["tram_load","u64",2,1528],["rides","u64",0,1544],["stops","u64",8,1552],["stop_count","u64",0,1616],["bridge_up","u64",0,1624],["bridge_lift","f64",0,1632],["ferry","f64",0,1640],["ferry_load","u64",0,1648],["bus","f64",0,1656],["pylons","u64",12,1664],["pylon_charge","f64",12,1760],["pylon_count","u64",0,1856],["pylon_lit","u64",0,1864],["dawn","f64",0,1872],["bending","u64",0,1880],["tip_x","f64",0,1888],["tip_y","f64",0,1896],["aim_x","f64",0,1904],["aim_y","f64",0,1912],["heat","f64",0,1920],["dots","u64",0,1928],["run","f64",0,1936],["strain","f64",0,1944],["kinks","u64",0,1952],["ghost","u64",0,1960],["wide","u64",0,1968],["tall","u64",0,1976],["hook_count","u64",0,1984],["gate_count","u64",0,1992],["folk_count","u64",0,2e3],["pulse","f64",0,2008],["serial","u64",0,2016],["made","f64",0,2024],["made_clock","f64",0,2032],["signs","Sign",48,2040],["rack","Sign",8,8952],["stamps","Sign",8,10104],["hooks","Hook",48,11256],["gates","u64",10,17400],["gate_clock","f64",10,17480],["gate_pull","f64",10,17560],["signals","Signal",64,17640],["strokes","f32",8192,20200],["raw_x","f32",512,52968],["raw_y","f32",512,55016],["raw_heat","f32",512,57064],["raw_strain","f32",512,59112],["px","f32",640,61160],["pz","f32",640,63720],["vx","f32",640,66280],["vz","f32",640,68840],["stride","f32",640,71400],["timer","f32",640,73960],["lane","f32",640,76520],["state","u32",640,79080],["want","u32",640,81640],["goal","u32",640,84200],["next","u32",640,86760],["walk","u32",640,89320],["streak","u32",640,91880],["tastes","u32",640,94440],["look","u32",640,97e3],["hop","u32",640,99560],["chased","u32",640,102120],["seen","u64",640,104680],["head","u32",416,109800],["after","u32",640,111464],["tiles","u8",416,114024],["steps","u8",24128,114440]]},mi={Sign:144,Hook:128,Signal:40,City:138568},U={W:26,H:16,TILES:416,HOOKS:48,FOLK:640,GATES:10,RACK:8,STAMPS:8,TOOLS:84,CHARTER:24,RANKS:5,DOTS:64,SHAPES:24,DISTRICTS:8,PYLONS:12,FAR:255,CAP:1e18,NEON:0,GOLD:1,ARGON:2,ROSE:3,EMBER:4,TIDE:5,VIOLET:6,WALL:0,STREET:1,ARCADE:2,WATER:3,BRIDGE:4,STOP:5,GATE:6,FERRY:7,SHOP:8,HOUSE:9,VENUE:1,POST:2,THEATRE:3,BOARD:4,RAIN:1,SHOWS:2,TRAMS:4,DRAWBRIDGE:8,RIVAL:16,BROWNOUT:32,SKYLINE:64,NO_GRID:128,FEW_SIGNS:256,HARD_RAIN:512,RUSH:1024,EV_VISIT:1,EV_OPEN:2,EV_LEVEL:3,EV_NIGHT:4,EV_HANG:5,EV_BUY:6,EV_ARRIVE:7,EV_WANT:8,EV_THANKS:9,EV_SHOW:10,EV_STORM:11,EV_SAG:12,EV_TRAM:13,EV_BRIDGE:14,EV_FERRY:15,EV_BUS:16,EV_BOARD:17,EV_STEP:18,EV_READY:19,EV_ARM:20,EV_CREW:21,EV_KEEPER:22,EV_KINK:23,EV_PYLON:24,EV_SKYLINE:25,EV_DAWN:26,EV_END:27,EV_SHAPE:28,EV_JACKPOT:29,EV_MEDAL:30,EV_FIZZ:31,WALKING:1,STANDING:2,HOMEWARD:3,QUEUEING:4,ABOARD:5,STARING:6,INDOORS:7,PAIRED:256,DOG:512,FERRIED:1024,EDGE_X:1.7,EDGE_Y:1.1,BENDS:8,TRAM_ROOM:40,FERRY_PASS:7,ASK_SIGNS:1,ASK_SHOPS:2,ASK_NIGHTS:3,ASK_WALK:4,ASK_TOOL:5,ASK_CHASE:6,ASK_BOARDS:7,ASK_SAGS:8,ASK_FERRIES:9,ASK_PYLONS:10,ASK_GROWN:11,ASK_WISHES:12,ASK_RIDES:13,STEPS:5,PYLON_FILL:45,DAWN_LENGTH:75,MEDALS:6,RIBBON:0,STEADY:1,LONG:2,DOUBLE:3,PUMP:4,PATTERN:5,ANNEAL:6,COBALT:7,TWIN_TORCH:8,TRIPLE:9,STAMP:10,HANDS:11,GOLD_GAS:12,ARGON_GAS:13,MANIFOLD:14,RICH_NEON:15,RICH_GOLD:16,RICH_ARGON:17,ROSE_MIX:18,EMBER_MIX:19,TIDE_MIX:20,VIOLET_MIX:21,PHOSPHOR:22,AFTERGLOW:23,WORD:24,FRIEND:25,SHOES:26,HANDBILLS:27,UMBRELLAS:28,BUS:29,SONG:30,COUPLES:31,DOGS:32,DANCERS:33,LETTERS:34,FAMILIES:35,OIL:36,TABLES:37,TIPS:38,STOREY:39,WINDOWS:40,KITCHENS:41,BANDS:42,ROOFS:43,LOYALTY:44,MARKET:45,SPECIAL:46,ROAD:47,ARM:48,LADDER:49,CAM:50,CHART:51,POLISH:52,TRACING:53,KEEPERS:54,FOREMAN:55,VAN:56,GANG:57,SECOND_ARM:58,BOARD_OP:59,FUSES:60,ELECTRODES:61,TAP:62,COPPER:63,RELAY:64,QUICK:65,LONG_RELAY:66,CAPACITORS:67,PLATES:68,DYNAMO:69,BRAKES:70,CIRCUIT:71,HOODS:72,PUDDLES:73,LANTERNS:74,STAGE:75,BILL:76,TRAM_TWO:77,CONDUCTOR:78,BRIDGEKEEPER:79,FERRY_LAMPS:80,SHOULDER:81,HECKLER:82,FAR_SHORE:83,M_BIG:0,M_GRAVITY:1,M_ROOM:2,M_BEACON:3,M_ENCORE:4,M_LANDMARK:5,M_SPECTACLE:6,M_MONUMENT:7,C_RUNNING:0,C_MOMENTUM:1,C_SLIPSTREAM:2,C_FUSE:3,C_ROUND:4,C_DYNAMO:5,C_AFTERIMAGE:6,C_LAST:7,N_COMPANY:0,N_SMALL:1,N_FENCE:2,N_POTLUCK:3,N_PARTY:4,N_USUAL:5,N_STRING:6,N_KNOWS:7,R_PULL:0,R_PAY:1,R_POWER:2,R_CROWD:3,R_REACH:4,NONE:255},Di=[{key:"RIBBON",name:"Ribbon Burner",note:"A wider flame. Tight curves stay clean at twice the speed."},{key:"STEADY",name:"Steady Rest",note:"A leather pad for your wrist. The wobble goes out of every stroke."},{key:"LONG",name:"Long Glass",note:"Tubes half as long again, and signs seen two streets further away."},{key:"DOUBLE",name:"Double Outline",note:"A second tube around every sign. Pull up 60%."},{key:"PUMP",name:"Quick Pump",note:"New signs burst alight: double pull for their first minute."},{key:"PATTERN",name:"Pattern Light",note:"The right picture in the right gas pulls twice as hard."},{key:"ANNEAL",name:"Annealing Oven",note:"Signs settle in. Pull grows as they stay up, to +60%."},{key:"COBALT",name:"Cobalt Goggles",note:"Bends over 90% clean are masterpieces. People pay double beneath them."},{key:"TWIN_TORCH",name:"Second Torch",note:"Every bend makes two signs."},{key:"TRIPLE",name:"Triple Outline",note:"A third tube. Pull up another 60%."},{key:"STAMP",name:"Signature Stamp",note:"Each copy of a signature makes the others pull 8% harder, to +80%."},{key:"HANDS",name:"Mother's Hands",note:"No sign on the street is less than 90% clean, whoever bent it."},{key:"GOLD_GAS",name:"Gold Gas",note:"Gold makes people dance. Opens dance halls."},{key:"ARGON_GAS",name:"Argon Gas",note:"Blue calms people down. Opens tea rooms, and finishes a full night."},{key:"MANIFOLD",name:"Gas Manifold",note:"Change the gas in a hanging sign for nothing, and the shop keeps its trade."},{key:"RICH_NEON",name:"Rich Neon",note:"Hungry people order twice. Food pays double."},{key:"RICH_GOLD",name:"Rich Gold",note:"Dancing spills outdoors and draws a crowd: gold pulls 50% harder."},{key:"RICH_ARGON",name:"Rich Argon",note:"A rested person forgets where they've been and starts the night again."},{key:"ROSE_MIX",name:"Rose Mix",note:"A gas that feeds and calms at once."},{key:"EMBER_MIX",name:"Ember Mix",note:"A gas that feeds and dances at once."},{key:"TIDE_MIX",name:"Tide Mix",note:"A gas that dances and calms at once, and holds twice the crowd."},{key:"VIOLET_MIX",name:"Violet Mix",note:"Seen from anywhere on the block. Nobody spends a thing under it."},{key:"PHOSPHOR",name:"Phosphor Coat",note:"Tubes store light. Signs hold most of their glow when the grid sags."},{key:"AFTERGLOW",name:"Afterglow",note:"People carry the colour with them. Every stop in tune adds 45%, not 25%."},{key:"WORD",name:"Word of Mouth",note:"Half as many people again turn up."},{key:"FRIEND",name:"Bring a Friend",note:"One in three arrives with somebody."},{key:"SHOES",name:"Good Shoes",note:"Everybody makes two more stops before bed."},{key:"HANDBILLS",name:"Handbills",note:"People at the edge of the block notice signs three tiles further in."},{key:"UMBRELLAS",name:"Umbrella Stand",note:"Nobody goes home because of the rain."},{key:"BUS",name:"Night Bus",note:"A bus drops ten people at a corner every half minute."},{key:"SONG",name:"Walking Song",note:"The whole street hums it. People walk 35% faster."},{key:"COUPLES",name:"Table for Two",note:"People who came together pay 60% more."},{key:"DOGS",name:"Dog Walkers",note:"One in eight has a dog, and a dog never wants to go home."},{key:"DANCERS",name:"Street Dancers",note:"Three stops in tune and they dance as they walk, paying as they go."},{key:"LETTERS",name:"Letters Home",note:"Every full night is worth half a regular more."},{key:"FAMILIES",name:"Whole Families",note:"They come in fours."},{key:"OIL",name:"Shutter Oil",note:"One person at the door is enough to roll it up, not three."},{key:"TABLES",name:"Pavement Tables",note:"Six more seats outside every shop."},{key:"TIPS",name:"Tip Jar",note:"Stops in tune pay half as much again."},{key:"STOREY",name:"Second Storey",note:"Shops can grow to a third level, with the lights on upstairs."},{key:"WINDOWS",name:"Warm Windows",note:"An open shop glows. Its sign is seen two tiles further."},{key:"KITCHENS",name:"Shared Kitchens",note:"Next door to a different trade, a shop takes 35% more."},{key:"BANDS",name:"House Bands",note:"Dance halls hire musicians at level two and pull 60% harder."},{key:"ROOFS",name:"Roof Gardens",note:"A fourth level, with twice the seats and trees on top."},{key:"LOYALTY",name:"Loyalty Card",note:"Three stops elsewhere and people are ready to come back."},{key:"MARKET",name:"Night Market",note:"Every signpost becomes a stall that takes money."},{key:"SPECIAL",name:"House Special",note:"Each level of a shop adds 40% to what it takes."},{key:"ROAD",name:"One for the Road",note:"Everyone stops once more on the way home."},{key:"ARM",name:"Burner Arm",note:"A machine that repeats your favourite bend."},{key:"LADDER",name:"Ladder Crew",note:"Two people and a ladder hang whatever is on the rack."},{key:"CAM",name:"Sharper Cam",note:"The arm bends twice as fast."},{key:"CHART",name:"Colour Chart",note:"The crew hangs whichever gas that corner is missing."},{key:"POLISH",name:"Polishers",note:"They wipe the rain off so you don't have to. Signs stop fizzing."},{key:"TRACING",name:"Tracing Paper",note:"The arm copies your bend perfectly instead of three-quarters as well."},{key:"KEEPERS",name:"Keepers' Ladder",note:"Shopkeepers of level two hang signs on the empty hooks near them."},{key:"FOREMAN",name:"Night Foreman",note:"The crew takes down the weakest sign when it has a better one."},{key:"VAN",name:"Bigger Van",note:"Room for eight signs on the rack, not four."},{key:"GANG",name:"Cable Gang",note:"The crew joins signs into chases by itself."},{key:"SECOND_ARM",name:"Second Arm",note:"Two bends at a time, alternating your signatures."},{key:"BOARD_OP",name:"Switchboard",note:"Dims signs nobody is near and brightens the busy ones."},{key:"FUSES",name:"New Fuses",note:"Forty more watts from the old grid."},{key:"ELECTRODES",name:"Cold Electrodes",note:"Every sign draws a quarter less."},{key:"TAP",name:"Bright Tap",note:"Turn any sign up: three more tiles of reach and 60% more pull for double the watts."},{key:"COPPER",name:"Copper Main",note:"The grid carries 60% more."},{key:"RELAY",name:"Chase Relay",note:"Join signs so they fire in turn and carry a crowd down the line."},{key:"QUICK",name:"Quick Relay",note:"A crowd on a chase moves at twice the pace."},{key:"LONG_RELAY",name:"Long Relay",note:"Every link along a chase pays 12% more than the last."},{key:"CAPACITORS",name:"Capacitor Bank",note:"Brownouts bite half as deep."},{key:"PLATES",name:"Pavement Plates",note:"Every footstep makes twice the power."},{key:"DYNAMO",name:"Dance Floor Dynamo",note:"Dancers make six times what walkers do."},{key:"BRAKES",name:"Tram Brakes",note:"Every tram that stops puts sixty watts back for a while."},{key:"CIRCUIT",name:"Open Circuit",note:"Power you don't use turns into pull, up to double."},{key:"HOODS",name:"Rain Hoods",note:"Rain no longer cuts how far a sign is seen."},{key:"PUDDLES",name:"Puddle Light",note:"Rain makes signs reach four tiles further. Let it pour."},{key:"LANTERNS",name:"Storm Lanterns",note:"Storms bring people out: arrivals up by half while it rains."},{key:"STAGE",name:"Stage Door",note:"Shows let out twice the crowd, already in tune."},{key:"BILL",name:"Double Bill",note:"Shows run twice as often."},{key:"TRAM_TWO",name:"Second Tram",note:"Another car on the line."},{key:"CONDUCTOR",name:"Conductor's Bell",note:"Riders step off in tune with whatever comes next."},{key:"BRIDGEKEEPER",name:"Bridge Keeper",note:"The bridges open for the ferry and close behind it by themselves."},{key:"FERRY_LAMPS",name:"Ferry Lamps",note:"The ferry brings twice as many."},{key:"SHOULDER",name:"Warm Shoulder",note:"People who tire of a white board look for one of your signs, not a bed."},{key:"HECKLER",name:"Heckler's Corner",note:"White boards lose their grip twice as fast."},{key:"FAR_SHORE",name:"Letters to the Far Shore",note:"Ferries come twice as often, and everyone aboard pays double."}],wh=[{key:"M_BIG",name:"Big Glass",note:"Signs are twice the size and pull three times as hard for twice the watts. Only eight can hang, but each wakes the dark shops beside it."},{key:"M_GRAVITY",name:"Gravity",note:"Each person under a sign makes it pull 6% harder."},{key:"M_ROOM",name:"Standing Room",note:"Shops hold two and a half times as many."},{key:"M_BEACON",name:"Beacon",note:"Every sign is seen five tiles further."},{key:"M_ENCORE",name:"Encore",note:"A packed house pays: 5% more for each person at the stop."},{key:"M_LANDMARK",name:"Landmark",note:"A sign with sixty visits never gets old. People come back to it."},{key:"M_SPECTACLE",name:"Spectacle",note:"Your cleanest sign is seen from every way in."},{key:"M_MONUMENT",name:"Monument",note:"The most visited sign on the block takes double."},{key:"C_RUNNING",name:"Running Light",note:"On a chase every stop is just what they were after, whatever the gas."},{key:"C_MOMENTUM",name:"Momentum",note:"Each link pays 20% more than the one before."},{key:"C_SLIPSTREAM",name:"Slipstream",note:"A chased crowd sweeps up everyone it passes."},{key:"C_FUSE",name:"Long Fuse",note:"A link holds however far apart the signs are."},{key:"C_ROUND",name:"Round and Round",note:"A chase can join its own tail, and people will do a second lap."},{key:"C_DYNAMO",name:"Dynamo",note:"People on a chase make double power."},{key:"C_AFTERIMAGE",name:"Afterimage",note:"Signs on a chase pull 80% harder."},{key:"C_LAST",name:"Last Dance",note:"Reach the end of a chase of six or more and the whole walk pays again."},{key:"N_COMPANY",name:"Good Company",note:"Every lit sign within four tiles adds 12% pull and pay."},{key:"N_SMALL",name:"Small Glass",note:"Signs cost half as much and draw a third less."},{key:"N_FENCE",name:"Over the Fence",note:"Shopkeepers hang signs twice as often, and need no level to start."},{key:"N_POTLUCK",name:"Potluck",note:"A shutter going up brings its neighbours halfway to theirs."},{key:"N_PARTY",name:"Block Party",note:"Every full night pays each open shop."},{key:"N_USUAL",name:"The Usual",note:"Two stops elsewhere and people come back."},{key:"N_STRING",name:"String Lights",note:"Neighbouring signs share power: 5% less each, to 40%."},{key:"N_KNOWS",name:"Everybody Knows",note:"Each open shop adds 4% to every other."}],Eh=[{key:"R_PULL",name:"Purer Gas",note:"Pull up 20%, for 12% more watts."},{key:"R_PAY",name:"Fair Prices",note:"Takings up 25%."},{key:"R_POWER",name:"More Copper",note:"Supply up by 15% of what the grid gives."},{key:"R_CROWD",name:"Wider Pavements",note:"Arrivals up 15% and room for more."},{key:"R_REACH",name:"Taller Frames",note:"Reach up half a tile."}],Hr=[{name:"Torch",line:"What your hands can do"},{name:"Gas",line:"What a colour does to people"},{name:"People",line:"Who comes, and how long they stay"},{name:"Shops",line:"What a woken block turns into"},{name:"Crew",line:"Hands that aren't yours"},{name:"Grid",line:"Power and what to do with it"},{name:"City",line:"Weather, trams, water and white light"}],Th=[{name:"Magnet",line:"Few signs, enormous"},{name:"Current",line:"Chases, and crowds that never stand still"},{name:"Neighbourhood",line:"Many small signs that raise each other"}];var Ah={f64:[Float64Array,8],u64:[BigUint64Array,8],f32:[Float32Array,4],u32:[Uint32Array,4],u8:[Uint8Array,1]};function Rh(r,t,e){let i={};for(let[n,s,a,o]of hn[t]){if(a)continue;let l=(e+o)/8;s==="f64"?Object.defineProperty(i,n,{get:()=>r.f64[l],set:c=>{r.f64[l]=c},enumerable:!0}):Object.defineProperty(i,n,{get:()=>Number(r.u64[l]),set:c=>{r.u64[l]=BigInt(c)},enumerable:!0})}return i}var Vr=class r{static async load(t){let{instance:e}=t instanceof ArrayBuffer||ArrayBuffer.isView(t)?await WebAssembly.instantiate(t,{}):await WebAssembly.instantiateStreaming(t,{}).catch(async()=>WebAssembly.instantiate(await(await t).clone().arrayBuffer(),{}));return new r(e.exports)}constructor(t){this.wasm=t,t.__wasm_call_ctors?.(),this.at=t.blood_alloc(mi.City,16)>>>0,this.spare=t.blood_alloc(mi.City,16)>>>0,this.scratch=t.blood_alloc(1024,16)>>>0,this.views(),new Uint8Array(t.memory.buffer,this.at,mi.City).fill(0),Object.defineProperties(this,Object.getOwnPropertyDescriptors(Rh(this,"City",this.at)));for(let[e,i,n,s]of hn.City)n&&mi[i]&&(this[e]=Array.from({length:n},(a,o)=>Rh(this,i,this.at+s+o*mi[i])));this.outlines=new Map}views(){let t=this.wasm.memory.buffer;if(this.buffer!==t){this.buffer=t,this.f64=new Float64Array(t),this.u64=new BigUint64Array(t);for(let[e,i,n,s]of hn.City)n&&Ah[i]&&(this[e]=new Ah[i][0](t,this.at+s,n))}}call(t,...e){let i=cf[t]??"",n=this.wasm["game_"+t](this.at,...e.map((s,a)=>i[a]==="f"?s:BigInt(s)));return this.views(),typeof n=="bigint"?Number(n):n}pure(t,...e){let i=this.wasm["game_"+t](...e.map(n=>BigInt(n)));return typeof i=="number"?i:Number(i)}tick(t){this.wasm.game_step(this.at,t),this.views()}has(t){return this.tools[t]===1n}outline(t){return this.outlines.has(t)||(this.wasm.game_outline(BigInt(t),this.scratch,128),this.views(),this.outlines.set(t,new Float32Array(this.buffer,this.scratch,128).slice())),this.outlines.get(t)}stroke(t){return this.strokes.subarray(t*128,t*128+128)}figures(t,e){new Uint8Array(this.buffer).copyWithin(this.spare,this.at,this.at+mi.City);let n=a=>t.map(o=>this.wasm.game_figure(a,BigInt(o)));this.wasm.game_rewire(this.spare);let s=n(this.spare);return e(this.spare,new BigUint64Array(this.buffer,this.spare,mi.City/8)),t.map((a,o)=>({id:a,before:s[o],after:n(this.spare)[o]}))}offset(t){return hn.City.find(e=>e[0]===t)[3]}save(){let t={game:"open-late",version:1};for(let[e,i,n]of hn.City)Ch.has(e)||(mi[i]?t[e]=this[e].map(s=>Object.values(s)):e==="strokes"?t[e]=of(this.strokes):t[e]=n?Array.from(this[e],Number):this[e]);return t}restore(t){if(!t||t.game!=="open-late"||t.version!==1)return!1;let e=new Uint8Array(this.buffer,this.at,mi.City).slice(),i=()=>(new Uint8Array(this.wasm.memory.buffer,this.at,mi.City).set(e),this.views(),!1);new Uint8Array(this.buffer,this.at,mi.City).fill(0);try{for(let[n,s,a]of hn.City){if(Ch.has(n)||!(n in t))continue;let o=t[n];if(mi[s]){let l=hn[s].map(c=>c[0]);if(!Array.isArray(o)||o.length!==a)return i();o.forEach((c,h)=>{if(c.length!==l.length)throw Error("row");l.forEach((u,d)=>{this[n][h][u]=Gr(c[d],hn[s][d][1])})})}else if(n==="strokes")lf(o,this.strokes);else if(a){if(!Array.isArray(o)||o.length!==a)return i();let l=s==="u64";o.forEach((c,h)=>{this[n][h]=l?BigInt(Gr(c,s)):Gr(c,s)})}else this[n]=Gr(o,s)}}catch{return i()}return this.call("restore")===1||i()}},Gr=(r,t)=>{if(typeof r!="number"||!Number.isFinite(r)||t!=="f64"&&t!=="f32"&&(!Number.isSafeInteger(r)||r<0))throw Error("number");return r};function of(r){let t="";for(let e=0;e<r.length;e+=2){let i=Math.round((r[e]+1)*2047)<<12|Math.round((r[e+1]+1)*2047);t+=String.fromCharCode(i>>16&255,i>>8&255,i&255)}return btoa(t)}function lf(r,t){let e=atob(r);if(e.length!==t.length/2*3)throw Error("strokes");for(let i=0;i<t.length/2;i++){let n=e.charCodeAt(i*3)<<16|e.charCodeAt(i*3+1)<<8|e.charCodeAt(i*3+2);t[i*2]=(n>>12)/2047-1,t[i*2+1]=(n&4095)/2047-1}}var Ch=new Set(["signals","raw_x","raw_y","raw_heat","raw_strain","px","pz","vx","vz","stride","timer","lane","state","want","goal","next","walk","streak","tastes","look","hop","chased","seen","head","after","tiles","steps","gates","stops","pylons","gate_clock","gate_pull","folk_count","bending","dots","serial","tram_load"]),cf={bend_start:"ff",bend_aim:"ff",bend_step:"f",guide_aim:"uff",step:"f",offline:"f"};var cu=0,lc=1,hu=2;var Sr=1,uu=2,Ds=3,tn=0,si=1,Ae=2,is=0,Ns=1,Dn=2,cc=3,wr=4,Us=5;var xn=100,du=101,fu=102,pu=103,mu=104,gu=200,Nn=201,vu=202,xu=203,hc=204,uc=205,yu=206,_u=207,Mu=208,bu=209,Su=210,wu=211,Eu=212,Tu=213,Au=214,xa=0,ya=1,_a=2,Ms=3,Ma=4,ba=5,Sa=6,wa=7,dc=0,Ru=1,Cu=2,Ri=0,fc=1,pc=2,mc=3,gc=4,vc=5,xc=6,yc=7;var _c=300,yn=301,Un=302,Er=303,Tr=304,bs=1e3,Yi=1001,Ea=1002,de=1003,Qa=1004;var Mc=1005;var le=1006,Pu=1007;var Bi=1008;var Re=1009,bc=1010,Sc=1011,Fs=1012,to=1013,hi=1014,Ve=1015,ri=1016,eo=1017,io=1018,ns=1020,wc=35902,Ec=35899,Tc=1021,Ac=1022,Ee=1023,Zi=1026,en=1027,Os=1028,no=1029,nn=1030,so=1031;var ro=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,Ir=37490,go=37491,vo=37808,xo=37809,yo=37810,_o=37811,Mo=37812,bo=37813,So=37814,wo=37815,Eo=37816,To=37817,Ao=37818,Ro=37819,Co=37820,Po=37821,Io=36492,Lo=36494,Do=36495,No=36283,Uo=36284,Lr=36285,Fo=36286;var sr=2300,Ta=2301,ga=2302,ec=2303,ic=2400,nc=2401,sc=2402;var Iu=3200;var Rc=0,Lu=1,zi="",ei="srgb",Jn="srgb-linear",rr="linear",se="srgb";var va=7680;var Du=519,Nu=512,Uu=513,Fu=514,Cc=515,Ou=516,ku=517,Pc=518,Ic=519,Lc=35044,Hi=35048;var ee="300 es",Ei=2e3,ar=2001;function hf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var uf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(uf.Float16Array=Float16Array);function df(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function or(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Bu(){let r=or("canvas");return r.style.display="block",r}var Ph={},Ss=null;function lr(...r){let t="THREE."+r.shift();Ss?Ss("log",t,...r):console.log(t,...r)}function zu(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Dt(...r){r=zu(r);let t="THREE."+r.shift();if(Ss)Ss("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Lt(...r){r=zu(r);let t="THREE."+r.shift();if(Ss)Ss("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Ki(...r){let t=r.join(" ");t in Ph||(Ph[t]=!0,Dt(...r))}function Hu(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Gu={[xa]:xa,[_a]:Sa,[Ma]:Ma,[Ms]:ba,[ya]:ya,[Sa]:_a,[wa]:wa,[ba]:Ms},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=1234567,tr=Math.PI/180,ws=180/Math.PI;function Fn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[r&255]+Ke[r>>8&255]+Ke[r>>16&255]+Ke[r>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function Xt(r,t,e){return Math.max(t,Math.min(e,r))}function Dc(r,t){return(r%t+t)%t}function ff(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function pf(r,t,e){return r!==t?(e-r)/(t-r):0}function er(r,t,e){return(1-e)*r+e*t}function mf(r,t,e,i){return er(r,t,1-Math.exp(-e*i))}function gf(r,t=1){return t-Math.abs(Dc(r,t*2)-t)}function vf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function xf(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function yf(r,t){return r+Math.floor(Math.random()*(t-r+1))}function _f(r,t){return r+Math.random()*(t-r)}function Mf(r){return r*(.5-Math.random())}function bf(r){r!==void 0&&(Ih=r);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sf(r){return r*tr}function wf(r){return r*ws}function Ef(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Tf(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function Dr(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Af(r,t,e,i,n){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+i)/2),h=a((t+i)/2),u=s((t-i)/2),d=a((t-i)/2),p=s((i-t)/2),f=a((i-t)/2);switch(n){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Oo(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nc(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Oo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Uc(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Oo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Fe={DEG2RAD:tr,RAD2DEG:ws,generateUUID:Fn,clamp:Xt,euclideanModulo:Dc,mapLinear:ff,inverseLerp:pf,lerp:er,damp:mf,pingpong:gf,smoothstep:vf,smootherstep:xf,randInt:yf,randFloat:_f,randFloatSpread:Mf,seededRandom:bf,degToRad:Sf,radToDeg:wf,isPowerOfTwo:Ef,ceilPowerOfTwo:Tf,floorPowerOfTwo:Dr,setQuaternionFromProperEuler:Af,normalize:Uc,denormalize:Nc},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(u!==v||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*v;m<0&&(d=-d,p=-p,f=-f,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,l=l*g+d*o,c=c*g+p*o,h=h*g+f*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+f*o,u=u*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return t[e]=o*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-o*p,t[e+2]=c*f+h*p+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Il.copy(this).projectOnVector(t),this.sub(Il)}reflect(t){return this.sub(Il.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Il=new R,Lh=new ii,Bt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],v=n[0],m=n[3],g=n[6],y=n[1],b=n[4],w=n[7],A=n[2],S=n[5],x=n[8];return s[0]=a*v+o*y+l*A,s[3]=a*m+o*b+l*S,s[6]=a*g+o*w+l*x,s[1]=c*v+h*y+u*A,s[4]=c*m+h*b+u*S,s[7]=c*g+h*w+u*x,s[2]=d*v+p*y+f*A,s[5]=d*m+p*b+f*S,s[8]=d*g+p*w+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=e*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*s-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ll.makeScale(t,e)),this}rotate(t){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ll.makeRotation(-t)),this}translate(t,e){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new Bt,Dh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let r={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===se&&(n.r=gn(n.r),n.g=gn(n.g),n.b=gn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(n.r=_s(n.r),n.g=_s(n.g),n.b=_s(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===zi?rr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Jn]:{primaries:t,whitePoint:i,transfer:rr,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:t,whitePoint:i,transfer:se,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),r}var Qt=Rf();function gn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function _s(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var as,Aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=or("canvas")),as.width=t.width,as.height=t.height;let n=as.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=or("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=gn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gn(e[i]/255)*255):e[i]=gn(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cf=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Dl(n[a].image)):s.push(Dl(n[a]))}else s=Dl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Dl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Aa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Pf=0,Nl=new R,li=class r extends Ji{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Yi,n=Yi,s=le,a=Bi,o=Ee,l=Re,c=r.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Fn(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=_c;li.DEFAULT_ANISOTROPY=1;var te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,w=(p+1)/2,A=(g+1)/2,S=(h+d)/4,x=(u+v)/4,E=(f+m)/4;return b>w&&b>A?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=S/i,s=x/i):w>A?w<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(w),i=S/n,s=E/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=x/s,n=E/s),this.set(i,n,s,e),this}let y=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new li({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ye=class extends Ra{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jn=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=de,this.minFilter=de,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends li{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=de,this.minFilter=de,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,s,a,o,l,c,h,u,d,p,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,u,d,p,f,v,m)}set(t,e,i,n,s,a,o,l,c,h,u,d,p,f,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/os.setFromMatrixColumn(t,0).length(),s=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;e[0]=d+v*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,v=o*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(If,t,Lf)}lookAt(t,e,i){let n=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),bn.crossVectors(i,gi),bn.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),bn.crossVectors(i,gi)),bn.normalize(),Wr.crossVectors(gi,bn),n[0]=bn.x,n[4]=Wr.x,n[8]=gi.x,n[1]=bn.y,n[5]=Wr.y,n[9]=gi.y,n[2]=bn.z,n[6]=Wr.z,n[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],v=i[6],m=i[10],g=i[14],y=i[3],b=i[7],w=i[11],A=i[15],S=n[0],x=n[4],E=n[8],D=n[12],P=n[1],F=n[5],H=n[9],N=n[13],B=n[2],W=n[6],Z=n[10],V=n[14],Q=n[3],q=n[7],tt=n[11],yt=n[15];return s[0]=a*S+o*P+l*B+c*Q,s[4]=a*x+o*F+l*W+c*q,s[8]=a*E+o*H+l*Z+c*tt,s[12]=a*D+o*N+l*V+c*yt,s[1]=h*S+u*P+d*B+p*Q,s[5]=h*x+u*F+d*W+p*q,s[9]=h*E+u*H+d*Z+p*tt,s[13]=h*D+u*N+d*V+p*yt,s[2]=f*S+v*P+m*B+g*Q,s[6]=f*x+v*F+m*W+g*q,s[10]=f*E+v*H+m*Z+g*tt,s[14]=f*D+v*N+m*V+g*yt,s[3]=y*S+b*P+w*B+A*Q,s[7]=y*x+b*F+w*W+A*q,s[11]=y*E+b*H+w*Z+A*tt,s[15]=y*D+b*N+w*V+A*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],v=t[7],m=t[11],g=t[15],y=l*p-c*d,b=o*p-c*u,w=o*d-l*u,A=a*p-c*h,S=a*d-l*h,x=a*u-o*h;return e*(v*y-m*b+g*w)-i*(f*y-m*A+g*S)+n*(f*b-v*A+g*x)-s*(f*w-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],v=t[13],m=t[14],g=t[15],y=e*o-i*a,b=e*l-n*a,w=e*c-s*a,A=i*l-n*o,S=i*c-s*o,x=n*c-s*l,E=h*v-u*f,D=h*m-d*f,P=h*g-p*f,F=u*m-d*v,H=u*g-p*v,N=d*g-p*m,B=y*N-b*H+w*F+A*P-S*D+x*E;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return t[0]=(o*N-l*H+c*F)*W,t[1]=(n*H-i*N-s*F)*W,t[2]=(v*x-m*S+g*A)*W,t[3]=(d*S-u*x-p*A)*W,t[4]=(l*P-a*N-c*D)*W,t[5]=(e*N-n*P+s*D)*W,t[6]=(m*w-f*x-g*b)*W,t[7]=(h*x-d*w+p*b)*W,t[8]=(a*H-o*P+c*E)*W,t[9]=(i*P-e*H-s*E)*W,t[10]=(f*S-v*w+g*y)*W,t[11]=(u*w-h*S-p*y)*W,t[12]=(o*D-a*F-l*E)*W,t[13]=(e*F-i*D+n*E)*W,t[14]=(v*b-f*A-m*y)*W,t[15]=(h*A-u*b+d*y)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,v=a*h,m=a*u,g=o*u,y=l*c,b=l*h,w=l*u,A=i.x,S=i.y,x=i.z;return n[0]=(1-(v+g))*A,n[1]=(p+w)*A,n[2]=(f-b)*A,n[3]=0,n[4]=(p-w)*S,n[5]=(1-(d+g))*S,n[6]=(m+y)*S,n[7]=0,n[8]=(f+b)*x,n[9]=(m-y)*x,n[10]=(1-(d+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=os.set(n[0],n[1],n[2]).length(),o=os.set(n[4],n[5],n[6]).length(),l=os.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Ni.copy(this);let c=1/a,h=1/o,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=Ei,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),f,v;if(l)f=s/(a-s),v=a*s/(a-s);else if(o===Ei)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ar)f=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Ei,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),f,v;if(l)f=1/(a-s),v=a/(a-s);else if(o===Ei)f=-2/(a-s),v=-(a+s)/(a-s);else if(o===ar)f=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},os=new R,Ni=new $t,If=new R(0,0,0),Lf=new R(1,1,1),bn=new R,Wr=new R,gi=new R,Uh=new $t,Fh=new ii,Tn=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Df=0,Oh=new R,ls=new ii,un=new $t,qr=new R,Ys=new R,Nf=new R,Uf=new ii,kh=new R(1,0,0),Bh=new R(0,1,0),zh=new R(0,0,1),Hh={type:"added"},Ff={type:"removed"},cs={type:"childadded",child:null},Ul={type:"childremoved",child:null},Fl=!0,Ol=!0,ji=class r extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new R,e=new Tn,i=new ii,n=new R(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $t},normalMatrix:{value:new Bt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Fl,this.matrixWorldAutoUpdate=Ol,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Bh,t)}rotateZ(t){return this.rotateOnAxis(zh,t)}translateOnAxis(t,e){return Oh.copy(t).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Bh,t)}translateZ(t){return this.translateOnAxis(zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qr.copy(t):qr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Ys,qr,this.up):un.lookAt(qr,Ys,this.up),this.quaternion.setFromRotationMatrix(un),n&&(un.extractRotation(n.matrixWorld),ls.setFromRotationMatrix(un),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hh),cs.child=t,this.dispatchEvent(cs),cs.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ff),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hh),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,Nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ol=t}};ji.DEFAULT_UP=new R(0,1,0);var ae=class extends ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},Of={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Of)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Xn={h:0,s:0,l:0};function kl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ei){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Qt.workingColorSpace){if(t=Dc(t,1),e=Xt(e,0,1),i=Xt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=kl(a,s,t+1/3),this.g=kl(a,s,t),this.b=kl(a,s,t-1/3)}return Qt.colorSpaceToWorking(this,n),this}setStyle(t,e=ei){function i(s){s!==void 0&&parseFloat(s)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ei){let i=Vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gn(t.r),this.g=gn(t.g),this.b=gn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ei){return Qt.workingToColorSpace(Ze.copy(this),t),Math.round(Xt(Ze.r*255,0,255))*65536+Math.round(Xt(Ze.g*255,0,255))*256+Math.round(Xt(Ze.b*255,0,255))}getHexString(t=ei){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ze.copy(this),e);let i=Ze.r,n=Ze.g,s=Ze.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ei){Qt.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,i=Ze.g,n=Ze.b;return t!==ei?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Xn),Ui.s===0&&(Ui.h=Xn.h),Xn.s===0&&(Xn.h=Ui.h);let i=er(Ui.h,Xn.h,e),n=er(Ui.s,Xn.s,e),s=er(Ui.l,Xn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new kt;kt.NAMES=Vu;var An=class extends ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new R,dn=new R,Bl=new R,fn=new R,hs=new R,us=new R,Gh=new R,zl=new R,Hl=new R,Gl=new R,Vl=new te,Wl=new te,ql=new te,cr=class r{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Fi.subVectors(t,e),n.cross(Fi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Fi.subVectors(n,e),dn.subVectors(i,e),Bl.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(dn),l=Fi.dot(Bl),c=dn.dot(dn),h=dn.dot(Bl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fn.x),l.addScaledVector(a,fn.y),l.addScaledVector(o,fn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return Vl.setScalar(0),Wl.setScalar(0),ql.setScalar(0),Vl.fromBufferAttribute(t,e),Wl.fromBufferAttribute(t,i),ql.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Vl,s.x),a.addScaledVector(Wl,s.y),a.addScaledVector(ql,s.z),a}static isFrontFacing(t,e,i,n){return Fi.subVectors(i,e),dn.subVectors(t,e),Fi.cross(dn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Fi.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;hs.subVectors(n,i),us.subVectors(s,i),zl.subVectors(t,i);let l=hs.dot(zl),c=us.dot(zl);if(l<=0&&c<=0)return e.copy(i);Hl.subVectors(t,n);let h=hs.dot(Hl),u=us.dot(Hl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(hs,a);Gl.subVectors(t,s);let p=hs.dot(Gl),f=us.dot(Gl);if(f>=0&&p<=f)return e.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(us,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Gh.subVectors(s,n),o=(u-h)/(u-h+(p-f)),e.copy(n).addScaledVector(Gh,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(i).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(s,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xr.copy(i.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ks),$r.subVectors(this.max,Ks),ds.subVectors(t.a,Ks),fs.subVectors(t.b,Ks),ps.subVectors(t.c,Ks),!Xl(kf,ds,fs,ps,$r)))return!1;Sn.subVectors(fs,ds),wn.subVectors(ps,fs),$n.subVectors(ds,ps);let e=[0,-Sn.z,Sn.y,0,-wn.z,wn.y,0,-$n.z,$n.y,Sn.z,0,-Sn.x,wn.z,0,-wn.x,$n.z,0,-$n.x,-Sn.y,Sn.x,0,-wn.y,wn.x,0,-$n.y,$n.x,0];return Xl(e,ds,fs,ps,$r)?(Yr.crossVectors(Sn,wn),e=[Yr.x,Yr.y,Yr.z],Xl(e,ds,fs,ps,$r)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pn=[new R,new R,new R,new R,new R,new R,new R,new R],Oi=new R,Xr=new Qi,ds=new R,fs=new R,ps=new R,Sn=new R,wn=new R,$n=new R,Ks=new R,$r=new R,Yr=new R,Yn=new R,kf=[1,0,0,0,1,0,0,0,1];function Xl(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Yn.fromArray(r,s);let o=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Le=new R,Kr=new _t,Bf=0,Pt=class extends Ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lc,this.updateRanges=[],this.gpuType=Ve,this.version=0,this._normalizationScale=t!==void 0?Oo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uc(t,this.array)}};var hr=class extends Pt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ur=class extends Pt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var He=class extends Pt{constructor(t,e,i){super(new Float32Array(t),e,i)}},zf=new Qi,Zs=new R,$l=new R,Rn=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zf.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Zs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add($l)),this.expandByPoint(Zs.copy(t.center).sub($l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hf=0,wi=new $t,Yl=new ji,ms=new R,vi=new Qi,Js=new Qi,Xi=new R,Zr=new R,Jr=new R,we=class r extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hf(t)?ur:hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Bt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return Yl.lookAt(t),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(Zr.addVectors(this.boundingBox.min,vi.min),Jr.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Zr),this.boundingBox.expandByPoint(Jr)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Zr.addVectors(vi.min,Js.min),Jr.addVectors(vi.max,Js.max),vi.expandByPoint(Zr),vi.expandByPoint(Jr)):(vi.expandByPoint(Js.min),vi.expandByPoint(Js.max))}vi.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Xi.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Xi));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xi.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(t,c),Xi.add(ms)),n=Math.max(n,i.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new R,l[D]=new R;let h=new R,u=new R,d=new R,p=new _t,f=new _t,v=new _t,m=new R,g=new R;function y(D,P,F){c[D]=c[P]=c[F]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,F),p.fromBufferAttribute(s,D),f.fromBufferAttribute(s,P),v.fromBufferAttribute(s,F),u.sub(h),d.sub(h),f.sub(p),v.sub(p);let H=1/(f.x*v.y-v.x*f.y);isFinite(H)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(H),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-v.x).multiplyScalar(H),o[D].add(m),o[P].add(m),o[F].add(m),l[D].add(g),l[P].add(g),l[F].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,P=b.length;D<P;++D){let F=b[D],H=F.start,N=F.count;for(let B=H,W=Math.min(t.count,H+N);B<W;B+=3)y(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new R,A=new R,S=new R,x=new R;function E(D){S.fromBufferAttribute(n,D),x.copy(S);let P=o[D];w.copy(P),w.sub(S.multiplyScalar(S.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),A.crossVectors(x,P);let H=A.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,H)}for(let D=0,P=i.count;D<P;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new R,s=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,f),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new Pt(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Vh(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Fn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var ti=new R,Rs=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Oo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new Pt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Uc(t,this.data.array)}},Kl=new R,Gf=new R,Vf=new Bt,ki=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Kl.subVectors(i,e).cross(Gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Kl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vf.getNormalMatrix(t),n=this.coplanarPoint(Kl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wf=0,Qn=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Ns,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mn=new R,Zl=new R,jr=new R,Qr=new R,dr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Zl.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),Qr.copy(this.origin).sub(Zl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(jr),o=Qr.dot(this.direction),l=-Qr.dot(jr),c=Qr.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Zl).addScaledVector(jr,d),p}intersectSphere(t,e){if(t.radius<0)return null;mn.subVectors(t.center,this.origin);let i=mn.dot(this.direction),n=mn.dot(mn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,b=i.z-a.z,w=Math.abs(l),A=Math.abs(c),S=Math.abs(h),x,E,D,P,F,H,N,B,W,Z,V,Q;if(w>=A&&w>=S?(D=l,H=u,W=f,Q=g,l>=0?(x=c,E=h,P=d,F=p,N=v,B=m,Z=y,V=b):(x=h,E=c,P=p,F=d,N=m,B=v,Z=b,V=y)):A>=S?(D=c,H=d,W=v,Q=y,c>=0?(x=h,E=l,P=p,F=u,N=m,B=f,Z=b,V=g):(x=l,E=h,P=u,F=p,N=f,B=m,Z=g,V=b)):(D=h,H=p,W=m,Q=b,h>=0?(x=l,E=c,P=u,F=d,N=f,B=v,Z=g,V=y):(x=c,E=l,P=d,F=u,N=v,B=f,Z=y,V=g)),D===0)return null;let q=x/D,tt=E/D,yt=1/D,bt=P-q*H,Zt=F-tt*H,K=N-q*W,gt=B-tt*W,wt=Z-q*Q,It=V-tt*Q,vt=wt*gt-It*K,Gt=bt*It-Zt*wt,Pe=K*Zt-gt*bt;if(n){if(vt<0||Gt<0||Pe<0)return null}else if((vt<0||Gt<0||Pe<0)&&(vt>0||Gt>0||Pe>0))return null;let Nt=vt+Gt+Pe;if(Nt===0)return null;let re=yt*(vt*H+Gt*W+Pe*Q);return(Nt>0?re<0:re>0)?null:this.at(re/Nt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ia=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wh=new $t,Kn=new dr,ta=new Rn,qh=new R,ea=new R,ia=new R,na=new R,Xh=new R,$h=new R,Yh=new R,sa=new _t,ra=new _t,aa=new _t,Jl=new te,oa=new te,Kh=new R,la=new R,Ht=class extends ji{constructor(t=new we,e=new Ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){oa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Jl.fromBufferAttribute(a[c],e),o?oa.addScaledVector(Jl,u):oa.addScaledVector(Jl.sub(i),u))}i.add(oa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(s),Kn.copy(t.ray).recast(t.near),!(ta.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(ta,qh)===null||Kn.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Wh.copy(s).invert(),Kn.copy(t.ray).applyMatrix4(Wh),!(i.boundingBox!==null&&Kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let w=y,A=b;w<A;w+=3){let S=o.getX(w),x=o.getX(w+1),E=o.getX(w+2);n=ca(this,g,t,i,c,h,u,S,x,E),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let y=o.getX(m),b=o.getX(m+1),w=o.getX(m+2);n=ca(this,a,t,i,c,h,u,y,b,w),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=y,A=b;w<A;w+=3){let S=w,x=w+1,E=w+2;n=ca(this,g,t,i,c,h,u,S,x,E),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let y=m,b=m+1,w=m+2;n=ca(this,a,t,i,c,h,u,y,b,w),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function qf(r,t,e,i,n,s,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===tn,o),l===null)return null;la.copy(o),la.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:r}}function ca(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,ea),r.getVertexAttribute("position",l,ia),r.getVertexAttribute("position",c,na);let h=qf(r,t,e,i,ea,ia,na,Kh);if(h){let u=new R;cr.getBarycoord(Kh,ea,ia,na,u),n&&(r.getVertexAttribute("uv",o,sa),r.getVertexAttribute("uv",l,ra),r.getVertexAttribute("uv",c,aa),h.uv=new _t().addScaledVector(sa,u.x).addScaledVector(ra,u.y).addScaledVector(aa,u.z)),s&&(r.getVertexAttribute("uv1",o,sa),r.getVertexAttribute("uv1",l,ra),r.getVertexAttribute("uv1",c,aa),h.uv1=new _t().addScaledVector(sa,u.x).addScaledVector(ra,u.y).addScaledVector(aa,u.z)),a&&(r.getVertexAttribute("normal",o,Xh),r.getVertexAttribute("normal",l,$h),r.getVertexAttribute("normal",c,Yh),h.normal=new R().addScaledVector(Xh,u.x).addScaledVector($h,u.y).addScaledVector(Yh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};cr.getNormal(ea,ia,na,d.normal),h.face=d,h.barycoord=u}return h}var ci=class extends li{constructor(t=null,e=1,i=1,n,s,a,o,l,c=de,h=de,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ge=class extends Pt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gs=new $t,Zh=new $t,ha=[],Jh=new Qi,Xf=new $t,js=new Ht,Qs=new Rn,xi=class extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ge(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Xf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),Jh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(Jh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gs),Qs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(i),t.ray.intersectsSphere(Qs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,gs),Zh.multiplyMatrices(i,gs),js.matrixWorld=Zh,js.raycast(t,ha);for(let a=0,o=ha.length;a<o;a++){let l=ha[a];l.instanceId=s,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ge(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(n*this.count),n,this.count,Os,Ve));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zn=new Rn,$f=new _t(.5,.5),ua=new R,ts=class{constructor(t=new ki,e=new ki,i=new ki,n=new ki,s=new ki,a=new ki){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],f=s[8],v=s[9],m=s[10],g=s[11],y=s[12],b=s[13],w=s[14],A=s[15];if(n[0].setComponents(c-a,p-h,g-f,A-y).normalize(),n[1].setComponents(c+a,p+h,g+f,A+y).normalize(),n[2].setComponents(c+o,p+u,g+v,A+b).normalize(),n[3].setComponents(c-o,p-u,g-v,A-b).normalize(),i)n[4].setComponents(l,d,m,w).normalize(),n[5].setComponents(c-l,p-d,g-m,A-w).normalize();else if(n[4].setComponents(c-l,p-d,g-m,A-w).normalize(),e===Ei)n[5].setComponents(c+l,p+d,g+m,A+w).normalize();else if(e===ar)n[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=$f.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ua.x=n.normal.x>0?t.max.x:t.min.x,ua.y=n.normal.y>0?t.max.y:t.min.y,ua.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new $t,La=class r{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];jh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new ts),i[n].setFromProjectionMatrix(jh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ts),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var fr=class extends li{constructor(t=[],e=yn,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ti=class extends li{constructor(t,e,i=hi,n,s,a,o=de,l=de,c,h=Zi,u=1){if(h!==Zi&&h!==en)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pr=class extends Ti{constructor(t,e=hi,i=yn,n,s,a=de,o=de,l,c=Zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cs=class r extends we{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,i,e,t,a,s,0),f("z","y","x",1,-1,i,e,-t,a,s,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,s,4),f("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function f(v,m,g,y,b,w,A,S,x,E,D){let P=w/x,F=A/E,H=w/2,N=A/2,B=S/2,W=x+1,Z=E+1,V=0,Q=0,q=new R;for(let tt=0;tt<Z;tt++){let yt=tt*F-N;for(let bt=0;bt<W;bt++){let Zt=bt*P-H;q[v]=Zt*y,q[m]=yt*b,q[g]=B,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(bt/x),u.push(1-tt/E),V+=1}}for(let tt=0;tt<E;tt++)for(let yt=0;yt<x;yt++){let bt=d+yt+W*tt,Zt=d+yt+W*(tt+1),K=d+(yt+1)+W*(tt+1),gt=d+(yt+1)+W*tt;l.push(bt,Zt,gt),l.push(Zt,K,gt),Q+=6}o.addGroup(p,Q,D),p+=Q,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);let h=i[n],d=i[n+1]-h,p=(a-h)/d;return(n+p)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new _t:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new R,n=[],s=[],a=[],o=new R,l=new $t;for(let p=0;p<=t;p++){let f=p/t;n[p]=this.getTangentAt(f,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Xt(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(n[p],s[p])}if(e===!0){let p=Math.acos(Xt(s[0].dot(s[t]),-1,1));p/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let f=1;f<=t;f++)s[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],s[f])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Ai{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Da=class extends gr{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fc(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+i*o}}}var Qh=new R,tu=new R,jl=new Fc,Ql=new Fc,tc=new Fc,Ps=class extends Ai{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new R){let i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(tu.subVectors(n[0],n[1]).add(n[0]),c=tu);let u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(Qh.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Qh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),jl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,v,m),Ql.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,v,m),tc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,v,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ql.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),tc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(jl.calc(l),Ql.calc(l),tc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new R().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function eu(r,t,e,i,n){let s=(i-t)*.5,a=(n-e)*.5,o=r*r,l=r*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*r+e}function Yf(r,t){let e=1-r;return e*e*t}function Kf(r,t){return 2*(1-r)*r*t}function Zf(r,t){return r*r*t}function ir(r,t,e,i){return Yf(r,t)+Kf(r,e)+Zf(r,i)}function Jf(r,t){let e=1-r;return e*e*e*t}function jf(r,t){let e=1-r;return 3*e*e*r*t}function Qf(r,t){return 3*(1-r)*r*r*t}function tp(r,t){return r*r*r*t}function nr(r,t,e,i,n){return Jf(r,t)+jf(r,e)+Qf(r,i)+tp(r,n)}var Na=class extends Ai{constructor(t=new _t,e=new _t,i=new _t,n=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new _t){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(nr(t,n.x,s.x,a.x,o.x),nr(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends Ai{constructor(t=new R,e=new R,i=new R,n=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new R){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(nr(t,n.x,s.x,a.x,o.x),nr(t,n.y,s.y,a.y,o.y),nr(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends Ai{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Ai{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Ai{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(ir(t,n.x,s.x,a.x),ir(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends Ai{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(ir(t,n.x,s.x,a.x),ir(t,n.y,s.y,a.y),ir(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(eu(o,l.x,c.x,h.x,u.x),eu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new _t().fromArray(n))}return this}},ep=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:Ps,CubicBezierCurve:Na,CubicBezierCurve3:Ua,EllipseCurve:gr,LineCurve:Fa,LineCurve3:Oa,QuadraticBezierCurve:ka,QuadraticBezierCurve3:vr,SplineCurve:Ba});var es=class r extends we{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let b=0;b<c;b++){let w=b*u-s;f.push(w,-y,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let b=y+c*g,w=y+c*(g+1),A=y+1+c*(g+1),S=y+1+c*g;p.push(b,w,S),p.push(w,A,S)}this.setIndex(p),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(v,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var xr=class r extends we{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,p=[],f=[],v=[],m=[];for(let g=0;g<=i;g++){let y=[],b=g/i,w=a+b*o,A=t*Math.cos(w),S=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let D=E/e,P=n+D*s;u.x=-S*Math.cos(P),u.y=A,u.z=S*Math.sin(P),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(D+x,1-b),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let b=h[g][y+1],w=h[g][y],A=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&p.push(b,w,S),(g!==i-1||l<Math.PI)&&p.push(w,A,S)}this.setIndex(p),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(v,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yr=class r extends we{constructor(t=new vr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new _t,h=new R,u=[],d=[],p=[],f=[];v(),this.setIndex(f),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(p,2));function v(){for(let b=0;b<e;b++)m(b);m(s===!1?e:0),y(),g()}function m(b){h=t.getPointAt(b/e,h);let w=a.normals[b],A=a.binormals[b];for(let S=0;S<=n;S++){let x=S/n*Math.PI*2,E=Math.sin(x),D=-Math.cos(x);l.x=D*w.x+E*A.x,l.y=D*w.y+E*A.y,l.z=D*w.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let w=1;w<=n;w++){let A=(n+1)*(b-1)+(w-1),S=(n+1)*b+(w-1),x=(n+1)*b+w,E=(n+1)*(b-1)+w;f.push(A,S,E),f.push(S,x,E)}}function y(){for(let b=0;b<=e;b++)for(let w=0;w<=n;w++)c.x=b/e,c.y=w/n,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new ep[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ss(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(iu(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(iu(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function je(r){let t={};for(let e=0;e<r.length;e++){let i=ss(r[e]);for(let n in i)t[n]=i[n]}return t}function iu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function ip(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Oc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Wu={clone:ss,merge:je},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new kt().setHex(n.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(n.value);break;case"v3":this.uniforms[i].value=new R().fromArray(n.value);break;case"v4":this.uniforms[i].value=new te().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cn=class extends Kt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var za=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ha=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function da(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Pn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Pn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case nc:s=t,o=2*e-i;break;case sc:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:a=t,l=2*i-e;break;case sc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(n-e),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,b=(-1-p)*m+(1.5+p)*v+.5*f,w=p*m-p*v;for(let A=0;A!==o;++A)s[A]=g*a[h+A]+y*a[c+A]+b*a[l+A]+w*a[u+A];return s}},Va=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Wa=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},qa=class extends Pn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(i-e)/(n-e),v=1-f;for(let m=0;m!==o;++m)s[m]=a[c+m]*v+a[l+m]*f;return s}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let v=a[c+f],m=a[l+f],g=p*d+f*2,y=u[g],b=u[g+1],w=t*d+f*2,A=h[w],S=h[w+1],x=ap(i,e,y,A,n);s[f]=qu(x,v,b,S,m)}return s}};function qu(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function rp(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function ap(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=qu(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=rp(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var yi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),da(t.settings)&&(i.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case ga:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;da(this.settings)&&(nu(this.settings.inTangents,t),nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;da(this.settings)&&(su(this.settings.inTangents,t),su(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&df(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ga,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){let v=e[u+f];if(v!==e[d+f]||v!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,da(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function su(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Ta;var In=class extends yi{constructor(t,e,i){super(t,e,i)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=sr;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};Xa.prototype.ValueTypeName="color";var $a=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};$a.prototype.ValueTypeName="number";var Ya=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ii.slerpFlat(s,0,a,c-o,a,c,l);return s}},_r=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends yi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="string";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=sr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends yi{constructor(t,e,i,n){super(t,e,i,n)}};Ka.prototype.ValueTypeName="vector";var Za=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xu=new Za,Ja=class{constructor(t){this.manager=t!==void 0?t:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=new R,pa=new ii,$i=new R,vn=class extends ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fa,pa,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(fa,pa,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,$i.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},En=new R,ru=new _t,au=new _t,Je=class extends vn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,ru,au),e.subVectors(au,ru)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Is=class extends vn{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ni=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Mr=class extends Pa{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var xs=-90,ys=1,Ls=class extends ji{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Je(xs,ys,t,e);n.layers=this.layers,this.add(n);let s=new Je(xs,ys,t,e);s.layers=this.layers,this.add(s);let a=new Je(xs,ys,t,e);a.layers=this.layers,this.add(a);let o=new Je(xs,ys,t,e);o.layers=this.layers,this.add(o);let l=new Je(xs,ys,t,e);l.layers=this.layers,this.add(l);let c=new Je(xs,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},ja=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",op=new RegExp("["+kc+"]","g"),Bc="[^"+kc+"]",lp="[^"+kc.replace("\\.","")+"]",cp=/((?:WC+[\/:])*)/.source.replace("WC",Bc),hp=/(WCOD+)?/.source.replace("WCOD",lp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),fp=new RegExp("^"+cp+hp+up+dp+"$"),pp=["material","materials","bones","map"],ma=["__proto__","constructor","prototype"],rc=class{constructor(t,e,i){let n=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);pp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ma.includes(i)||ma.includes(e.objectIndex)||ma.includes(n)||ma.includes(s)){Lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=rc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var ou=new $t,br=class{constructor(t,e,i=0,n=1/0){this.ray=new dr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Lt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(t,e=!0,i=[]){return ac(t,this,i,e),i.sort(lu),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)ac(t[n],this,i,e);return i.sort(lu),i}};function lu(r,t){return r.distance-t.distance}function ac(r,t,e,i){let n=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)ac(s[a],t,e,!0)}}var oc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};function zc(r,t,e,i){let n=mp(i);switch(e){case Tc:return r*t;case Os:return r*t/n.components*n.byteLength;case no:return r*t/n.components*n.byteLength;case nn:return r*t*2/n.components*n.byteLength;case so:return r*t*2/n.components*n.byteLength;case Ac:return r*t*3/n.components*n.byteLength;case Ee:return r*t*4/n.components*n.byteLength;case ro:return r*t*4/n.components*n.byteLength;case Ar:case Rr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Cr:case Pr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(r,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(r,8)*Math.max(t,8)/2;case ho:case uo:case po:case mo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case fo:case Ir:case go:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case So:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case wo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Co:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Io:case Lo:case Do:return Math.ceil(r/4)*Math.ceil(t/4)*16;case No:case Uo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Lr:case Fo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mp(r){switch(r){case Re:case bc:return{byteLength:1,components:1};case Fs:case Sc:case ri:return{byteLength:2,components:1};case eo:case io:return{byteLength:2,components:4};case hi:case to:case Ve:return{byteLength:4,components:1};case wc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pd(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function vp(r){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=r.createBuffer();r.bindBuffer(c,p),r.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=r.HALF_FLOAT;else if(h instanceof Uint16Array)f=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=r.SHORT;else if(h instanceof Uint32Array)f=r.UNSIGNED_INT;else if(h instanceof Int32Array)f=r.INT;else if(h instanceof Int8Array)f=r.BYTE;else if(h instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(r.bindBuffer(h,l),d.length===0)r.bufferSubData(h,0,u);else{d.sort(n);let p=0;for(let f=1;f<d.length;f++){let v=d[p],m=d[f];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,v=d.length;f<v;f++){let m=d[f];r.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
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
#endif`,Ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ANISOTROPY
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform float backgroundBlurriness;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,kg=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,qg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:xp,alphahash_pars_fragment:yp,alphamap_fragment:_p,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Rp,beginnormal_vertex:Cp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Np,clipping_planes_pars_vertex:Up,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:kp,color_pars_vertex:Bp,color_vertex:zp,common:Hp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Wp,emissivemap_fragment:qp,emissivemap_pars_fragment:Xp,colorspace_fragment:$p,colorspace_pars_fragment:Yp,envmap_fragment:Kp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Jp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:cm,envmap_vertex:Qp,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:im,fog_pars_fragment:nm,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:fm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:vm,lights_fragment_end:xm,lightprobes_pars_fragment:ym,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:km,normal_vertex:Bm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:qm,packing:Xm,premultiplied_alpha_fragment:$m,project_vertex:Ym,dithering_fragment:Km,dithering_pars_fragment:Zm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ig,skinbase_vertex:ng,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:ag,specularmap_fragment:og,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:dg,uv_pars_fragment:fg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:vg,background_frag:xg,backgroundCube_vert:yg,backgroundCube_frag:_g,cube_vert:Mg,cube_frag:bg,depth_vert:Sg,depth_frag:wg,distance_vert:Eg,distance_frag:Tg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Pg,meshbasic_vert:Ig,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ng,meshmatcap_vert:Ug,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:kg,meshphong_vert:Bg,meshphong_frag:zg,meshphysical_vert:Hg,meshphysical_frag:Gg,meshtoon_vert:Vg,meshtoon_frag:Wg,points_vert:qg,points_frag:Xg,shadow_vert:$g,shadow_frag:Yg,sprite_vert:Kg,sprite_frag:Zg},Fr=class extends ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new fr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Cs(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:is});s.uniforms.tEquirect.value=e;let a=new Ht(n,s),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=le),new Ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},zo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new Ht(new Cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===yn||t.mapping===Un?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ho(r,t,e){return new Fr(r,{minFilter:Bi,generateMipmaps:t,type:ri,colorSpace:Jn,depthBuffer:e})}function Bs(r,t,e){return new Kt({name:r,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:si,blending:is,depthTest:!1,depthWrite:!1})}function $u(r){return Bs(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yu(r){return Bs(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jg=256,Ku=256,jg=512,Vc=class{constructor(t){this._cubeMapGenerator=new zo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Dr(6/s),16),Jg),o=Math.min(2*a,Ku),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ho(a,!1,!1),i.texture.minFilter=le);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===yn||t.mapping===Un?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Dr(n),Ku),jg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ho(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qg(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},rn={basic:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:je([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:je([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new kt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:je([pt.points,pt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:je([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:je([pt.common,pt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:je([pt.sprite,pt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:je([pt.common,pt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:je([pt.lights,pt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};rn.physical={uniforms:je([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var ko={r:0,b:0,g:0},t0=new $t,md=new Bt;md.set(-1,0,0,0,1,0,0,0,1);function e0(r,t,e,i,n,s){let a=new kt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===yn||x===Un||x===Er||x===Tr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=t.get(S)}return S}function m(A){let S=A.background,x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));let E=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==E){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;f===null&&(f=new Vc(r)),x.renderTarget=f.fromTexture(S,E,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(A){let S=!1,x=v(A);x===null?b(a,o):x&&x.isColor&&(b(x,1),S=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(A,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ht(new Cs(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:ss(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t0.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=Qt.getTransfer(x.colorSpace)!==se,(h!==x||u!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=r.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ht(new es(2,2),new Kt({name:"BackgroundMaterial",uniforms:ss(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(x.colorSpace)!==se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=r.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,S){A.getRGB(ko,Oc(r)),e.buffers.color.setClear(ko.r,ko.g,ko.b,S,s)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:g,addToRenderList:y,dispose:w}}function i0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(F,H,N,B,W){let Z=!1,V=u(F,B,N,H);s!==V&&(s=V,c(s.object)),Z=p(F,B,N,W),Z&&f(F,B,N,W),W!==null&&t.update(W,r.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(F,H,N,B),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return r.createVertexArray()}function c(F){return r.bindVertexArray(F)}function h(F){return r.deleteVertexArray(F)}function u(F,H,N,B){let W=B.wireframe===!0,Z=i[H.id];Z===void 0&&(Z={},i[H.id]=Z);let V=F.isInstancedMesh===!0?F.id:0,Q=Z[V];Q===void 0&&(Q={},Z[V]=Q);let q=Q[N.id];q===void 0&&(q={},Q[N.id]=q);let tt=q[W];return tt===void 0&&(tt=d(l()),q[W]=tt),tt}function d(F){let H=[],N=[],B=[];for(let W=0;W<e;W++)H[W]=0,N[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:N,attributeDivisors:B,object:F,attributes:{},index:null}}function p(F,H,N,B){let W=s.attributes,Z=H.attributes,V=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let yt=W[q],bt=Z[q];if(bt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(bt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(bt=F.instanceColor)),yt===void 0||yt.attribute!==bt||bt&&yt.data!==bt.data)return!0;V++}return s.attributesNum!==V||s.index!==B}function f(F,H,N,B){let W={},Z=H.attributes,V=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let yt=Z[q];yt===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(yt=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(yt=F.instanceColor));let bt={};bt.attribute=yt,yt&&yt.data&&(bt.data=yt.data),W[q]=bt,V++}s.attributes=W,s.attributesNum=V,s.index=B}function v(){let F=s.newAttributes;for(let H=0,N=F.length;H<N;H++)F[H]=0}function m(F){g(F,0)}function g(F,H){let N=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;N[F]=1,B[F]===0&&(r.enableVertexAttribArray(F),B[F]=1),W[F]!==H&&(r.vertexAttribDivisor(F,H),W[F]=H)}function y(){let F=s.newAttributes,H=s.enabledAttributes;for(let N=0,B=H.length;N<B;N++)H[N]!==F[N]&&(r.disableVertexAttribArray(N),H[N]=0)}function b(F,H,N,B,W,Z,V){V===!0?r.vertexAttribIPointer(F,H,N,W,Z):r.vertexAttribPointer(F,H,N,B,W,Z)}function w(F,H,N,B){v();let W=B.attributes,Z=N.getAttributes(),V=H.defaultAttributeValues;for(let Q in Z){let q=Z[Q];if(q.location>=0){let tt=W[Q];if(tt===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(tt=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(tt=F.instanceColor)),tt!==void 0){let yt=tt.normalized,bt=tt.itemSize,Zt=t.get(tt);if(Zt===void 0)continue;let K=Zt.buffer,gt=Zt.type,wt=Zt.bytesPerElement,It=gt===r.INT||gt===r.UNSIGNED_INT||tt.gpuType===to;if(tt.isInterleavedBufferAttribute){let vt=tt.data,Gt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Pe=tt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Nt=0;Nt<q.locationSize;Nt++)g(q.location+Nt,vt.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Nt=0;Nt<q.locationSize;Nt++)m(q.location+Nt);r.bindBuffer(r.ARRAY_BUFFER,K);for(let Nt=0;Nt<q.locationSize;Nt++)b(q.location+Nt,bt/q.locationSize,gt,yt,Gt*wt,(Pe+bt/q.locationSize*Nt)*wt,It)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<q.locationSize;vt++)g(q.location+vt,tt.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<q.locationSize;vt++)m(q.location+vt);r.bindBuffer(r.ARRAY_BUFFER,K);for(let vt=0;vt<q.locationSize;vt++)b(q.location+vt,bt/q.locationSize,gt,yt,bt*wt,bt/q.locationSize*vt*wt,It)}}else if(V!==void 0){let yt=V[Q];if(yt!==void 0)switch(yt.length){case 2:r.vertexAttrib2fv(q.location,yt);break;case 3:r.vertexAttrib3fv(q.location,yt);break;case 4:r.vertexAttrib4fv(q.location,yt);break;default:r.vertexAttrib1fv(q.location,yt)}}}}y()}function A(){D();for(let F in i){let H=i[F];for(let N in H){let B=H[N];for(let W in B){let Z=B[W];for(let V in Z)h(Z[V].object),delete Z[V];delete B[W]}}delete i[F]}}function S(F){if(i[F.id]===void 0)return;let H=i[F.id];for(let N in H){let B=H[N];for(let W in B){let Z=B[W];for(let V in Z)h(Z[V].object),delete Z[V];delete B[W]}}delete i[F.id]}function x(F){for(let H in i){let N=i[H];for(let B in N){let W=N[B];if(W[F.id]===void 0)continue;let Z=W[F.id];for(let V in Z)h(Z[V].object),delete Z[V];delete W[F.id]}}}function E(F){for(let H in i){let N=i[H],B=F.isInstancedMesh===!0?F.id:0,W=N[B];if(W!==void 0){for(let Z in W){let V=W[Z];for(let Q in V)h(V[Q].object),delete V[Q];delete W[Z]}delete N[B],Object.keys(N).length===0&&delete i[H]}}}function D(){P(),a=!0,s!==n&&(s=n,c(s.object))}function P(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function n0(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function s0(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Ee&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Re&&x!==Ve&&!E&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:w,maxSamples:A,samples:S}}function r0(r){let t=this,e=null,i=0,n=!1,s=!1,a=new ki,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=r.get(u);if(!n||f===null||f.length===0||s&&!m)s?h(null):c();else{let y=s?0:i,b=y*4,w=g.clippingState||null;l.value=w,w=h(f,d,b,p);for(let A=0;A!==b;++A)w[A]=e[A];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,f){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,w=p;b!==v;++b,w+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Zu=256,a0=3,o0=20,gd=256,vd=16,l0=3,c0=new R,h0=new kt,Go=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=c0}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(h0));let m=new Ls(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zu,Dr(t))}_fromTexture(t,e){t.mapping===yn||t.mapping===Un?this._setSize(t.image.length===0?Zu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ho(t,!1,!1),i=Math.log2(t)-a0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ho(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u0(),this._integrationMaterial=d0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/vd);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-l0)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(gd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=f0());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function u0(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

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
	`)}function d0(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function f0(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o0}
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
	`)}function p0(r){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Er||p===Tr)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let v=new Fr(f.height);return v.fromEquirectangularTexture(r,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Er||p===Tr,v=p===yn||p===Un;if(f||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Go(r)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return f&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Go(r)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Er?d.mapping=yn:p===Tr&&(d.mapping=Un),d}function l(d){let p=0,f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function m0(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ki("WebGLRenderer: "+i+" extension not supported."),n}}}function g0(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let v=s.get(f);v&&(t.remove(v),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(f){let v=f.attributes;for(let m in v)t.update(v[m],r.ARRAY_BUFFER)}function u(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,b=m.count>=65535?ur:hr,w=new b(Math.ceil(y/3)*6,1),A=w.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,D=0;E<y;E+=3){let P=x[E+0],F=x[E+1],H=x[E+2];A[D++]=P,A[D++]=F,A[D++]=F,A[D++]=H,A[D++]=H,A[D++]=P}}else{g=m.version;for(let x=0,E=0;x<y;x+=3){let D=x+0,P=x+1,F=x+2;A[E++]=D,A[E++]=P,A[E++]=P,A[E++]=F,A[E++]=F,A[E++]=D}}w.version=g;let S=s.get(f);S&&t.remove(S),s.set(f,w)}function d(f){let v=s.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&u(f)}else u(f);return s.get(f)}function p(){for(let f in n){let v=n[f].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function v0(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(i,d,s,u*a),e.update(d,i,1)}function c(u,d,p){p!==0&&(r.drawElementsInstanced(i,d,s,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function x0(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function y0(r,t,e){let i=new WeakMap,n=new te;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let D=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;p===!0&&(b=1),f===!0&&(b=2),v===!0&&(b=3);let w=o.attributes.position.count*b,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let S=new Float32Array(w*A*4*u),x=new jn(S,w,A,u);x.type=Ve,x.needsUpdate=!0;let E=b*4;for(let P=0;P<u;P++){let F=m[P],H=g[P],N=y[P],B=w*A*4*P;for(let W=0;W<F.count;W++){let Z=W*E;p===!0&&(n.fromBufferAttribute(F,W),S[B+Z+0]=n.x,S[B+Z+1]=n.y,S[B+Z+2]=n.z,S[B+Z+3]=0),f===!0&&(n.fromBufferAttribute(H,W),S[B+Z+4]=n.x,S[B+Z+5]=n.y,S[B+Z+6]=n.z,S[B+Z+7]=0),v===!0&&(n.fromBufferAttribute(N,W),S[B+Z+8]=n.x,S[B+Z+9]=n.y,S[B+Z+10]=n.z,S[B+Z+11]=N.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new _t(w,A)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",f),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function _0(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var M0={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[yc]:"NEUTRAL_TONE_MAPPING",[vc]:"CUSTOM_TONE_MAPPING"};function b0(r,t,e,i,n,s){let a=new ye(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new we;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let u=new Cn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ht(h,u),p=new Is(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,y=null,b=[],w=!1,A=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let E=0;E<b.length;E++){let D=b[E];D.setSize&&D.setSize(S,x)}},this.setEffects=function(S){b=S,w=b.length>0&&b[0].isRenderPass===!0;let x=a.width,E=a.height;b.length>0&&o===null&&(o=new ye(x,E,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new ye(x,E,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let D=n===!0&&b.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ti(x,E),s===!0&&(c.format=en,c.type=ns)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<b.length;P++){let F=b[P];F.setSize&&F.setSize(x,E),D&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Ri&&b.length===0)return!1;if(y=x,x!==null){let E=x.width,D=x.height;(a.width!==E||a.height!==D)&&this.setSize(E,D)}return w===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ri,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),E=(x-A)/1e3;A=x;let D=a,P=o;for(let F=0;F<b.length;F++){let H=b[F];H.enabled!==!1&&(H.render(S,P,D,E),H.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(f!==S.outputColorSpace||v!==S.toneMapping){f=S.outputColorSpace,v=S.toneMapping,u.defines={},Qt.getTransfer(f)===se&&(u.defines.SRGB_TRANSFER="");let F=M0[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(y),S.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var xd=new li,yd=new Ti(1,1),_d=new pr(1),Md=new jn,bd=new Ca,Sd=new fr,Ju=[],ju=[],Qu=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function zs(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Ju[n];if(s===void 0&&(s=new Float32Array(n),Ju[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Oe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ke(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Wo(r,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function S0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function w0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2fv(this.addr,t),ke(e,t)}}function E0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;r.uniform3fv(this.addr,t),ke(e,t)}}function T0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4fv(this.addr,t),ke(e,t)}}function A0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,i))return;ed.set(i),r.uniformMatrix2fv(this.addr,!1,ed),ke(e,i)}}function R0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,i))return;td.set(i),r.uniformMatrix3fv(this.addr,!1,td),ke(e,i)}}function C0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,i))return;Qu.set(i),r.uniformMatrix4fv(this.addr,!1,Qu),ke(e,i)}}function P0(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function I0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2iv(this.addr,t),ke(e,t)}}function L0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3iv(this.addr,t),ke(e,t)}}function D0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4iv(this.addr,t),ke(e,t)}}function N0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function U0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;r.uniform2uiv(this.addr,t),ke(e,t)}}function F0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;r.uniform3uiv(this.addr,t),ke(e,t)}}function O0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;r.uniform4uiv(this.addr,t),ke(e,t)}}function qo(r){return r.version===0&&(r.compareFunction=Ic,r.needsUpdate=!0),r}function k0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=qo(yd):s=xd,e.setTexture2D(t||s,n)}function B0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||bd,n)}function z0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=qo(_d):s=Sd,e.setTextureCube(t||s,n)}function H0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Md,n)}function G0(r){switch(r){case 5126:return S0;case 35664:return w0;case 35665:return E0;case 35666:return T0;case 35674:return A0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return P0;case 35667:case 35671:return I0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return U0;case 36295:return F0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return H0}}function V0(r,t){r.uniform1fv(this.addr,t)}function W0(r,t){let e=zs(t,this.size,2);r.uniform2fv(this.addr,e)}function q0(r,t){let e=zs(t,this.size,3);r.uniform3fv(this.addr,e)}function X0(r,t){let e=zs(t,this.size,4);r.uniform4fv(this.addr,e)}function $0(r,t){let e=zs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Y0(r,t){let e=zs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function K0(r,t){let e=zs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Z0(r,t){r.uniform1iv(this.addr,t)}function J0(r,t){r.uniform2iv(this.addr,t)}function j0(r,t){r.uniform3iv(this.addr,t)}function Q0(r,t){r.uniform4iv(this.addr,t)}function tv(r,t){r.uniform1uiv(this.addr,t)}function ev(r,t){r.uniform2uiv(this.addr,t)}function iv(r,t){r.uniform3uiv(this.addr,t)}function nv(r,t){r.uniform4uiv(this.addr,t)}function sv(r,t,e){let i=this.cache,n=t.length,s=Wo(e,n);Oe(i,s)||(r.uniform1iv(this.addr,s),ke(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=qo(yd):a=xd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function rv(r,t,e){let i=this.cache,n=t.length,s=Wo(e,n);Oe(i,s)||(r.uniform1iv(this.addr,s),ke(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||bd,s[a])}function av(r,t,e){let i=this.cache,n=t.length,s=Wo(e,n);Oe(i,s)||(r.uniform1iv(this.addr,s),ke(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=qo(_d):a=Sd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function ov(r,t,e){let i=this.cache,n=t.length,s=Wo(e,n);Oe(i,s)||(r.uniform1iv(this.addr,s),ke(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Md,s[a])}function lv(r){switch(r){case 5126:return V0;case 35664:return W0;case 35665:return q0;case 35666:return X0;case 35674:return $0;case 35675:return Y0;case 35676:return K0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return tv;case 36294:return ev;case 36295:return iv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return ov}}var Wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=G0(e.type)}},qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lv(e.type)}},Xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function id(r,t){r.seq.push(t),r.map[t.id]=t}function cv(r,t,e){let i=r.name,n=i.length;for(Hc.lastIndex=0;;){let s=Hc.exec(i),a=Hc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){id(e,c===void 0?new Wc(o,r,t):new qc(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Xc(o),id(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cv(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function nd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var hv=37297,uv=0;function dv(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var sd=new Bt;function fv(r){Qt._getMatrix(sd,Qt.workingColorSpace,r);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(r)){case rr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function rd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+dv(r.getShaderSource(t),o)}else return s}function pv(r,t){let e=fv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mv={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[xc]:"AgX",[yc]:"Neutral",[vc]:"Custom"};function gv(r,t){let e=mv[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new R;function vv(){Qt.getLuminanceCoefficients(Bo);let r=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function yv(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _v(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ur(r){return r!==""}function ad(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function od(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(r){return r.replace(Mv,bv)}function bv(r,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $c(e)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(r){return r.replace(Sv,wv)}function wv(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function cd(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Ev={[Sr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function Tv(r){return Ev[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Av={[Un]:"ENVMAP_MODE_REFRACTION"};function Rv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Av[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cv={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function Pv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Cv[r.combine]||"ENVMAP_BLENDING_NONE"}function Iv(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rv(e),u=Pv(e),d=xv(e),p=yv(s),f=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ur).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ur).join(`
`),m.length>0&&(m+=`
`)):(v=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),m=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ri?gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,pv("linearToOutputTexel",e.outputColorSpace),vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),a=$c(a),a=ad(a,e),a=od(a,e),o=$c(o),o=ad(o,e),o=od(o,e),a=ld(a),o=ld(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===ee?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ee?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,b=g+m+o,w=nd(n,n.VERTEX_SHADER,y),A=nd(n,n.FRAGMENT_SHADER,b);n.attachShader(f,w),n.attachShader(f,A),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function S(P){if(r.debug.checkShaderErrors){let F=n.getProgramInfoLog(f)||"",H=n.getShaderInfoLog(w)||"",N=n.getShaderInfoLog(A)||"",B=F.trim(),W=H.trim(),Z=N.trim(),V=!0,Q=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,f,w,A);else{let q=rd(n,w,"vertex"),tt=rd(n,A,"fragment");Lt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+q+`
`+tt)}else B!==""?Dt("WebGLProgram: Program Info Log:",B):(W===""||Z==="")&&(Q=!1);Q&&(P.diagnostics={runnable:V,programLog:B,vertexShader:{log:W,prefix:v},fragmentShader:{log:Z,prefix:m}})}n.deleteShader(w),n.deleteShader(A),x=new ks(n,f),E=_v(n,f)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(f,hv)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=A,this}var Lv=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kc(t),e.set(t,i)),i}},Kc=class{constructor(t){this.id=Lv++,this.code=t,this.usedTimes=0}};function Dv(r){return r===nn||r===Ir||r===Lr}function Nv(r,t,e,i,n,s){let a=new Ts,o=new Yc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,E,D,P,F,H){let N=P.fog,B=F.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||W,Z),Q=d[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Dt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,yt=tt!==void 0?tt.length:0,bt=0;B.morphAttributes.position!==void 0&&(bt=1),B.morphAttributes.normal!==void 0&&(bt=2),B.morphAttributes.color!==void 0&&(bt=3);let Zt,K,gt,wt;if(Q){let ft=rn[Q];Zt=ft.vertexShader,K=ft.fragmentShader}else{Zt=x.vertexShader,K=x.fragmentShader;let ft=o.getVertexShaderStage(x),Wt=o.getFragmentShaderStage(x);o.update(x,ft,Wt),gt=ft.id,wt=Wt.id}let It=r.getRenderTarget(),vt=r.state.buffers.depth.getReversed(),Gt=F.isInstancedMesh===!0,Pe=F.isBatchedMesh===!0,Nt=!!x.map,re=!!x.matcap,me=!!V,Jt=me&&V.isPMREMTexture===!0,qe=!!x.aoMap,be=!!x.lightMap,_i=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Pi=!!x.displacementMap,Xe=!!x.emissiveMap,pi=!!x.metalnessMap,Mi=!!x.roughnessMap,bi=x.anisotropy>0,L=x.clearcoat>0,Si=x.diffuseRoughness>0,ve=x.dispersion>0,xe=x.retroreflectivity>0,ot=x.iridescence>0,Ne=x.sheen>0,Ut=x.transmission>0,zt=bi&&!!x.anisotropyMap,T=L&&!!x.clearcoatMap,_=L&&!!x.clearcoatNormalMap,O=L&&!!x.clearcoatRoughnessMap,et=Si&&!!x.diffuseRoughnessMap,J=ot&&!!x.iridescenceMap,rt=ot&&!!x.iridescenceThicknessMap,lt=Ne&&!!x.sheenColorMap,$=Ne&&!!x.sheenRoughnessMap,Y=!!x.specularMap,at=!!x.specularColorMap,St=!!x.specularIntensityMap,C=Ut&&!!x.transmissionMap,X=Ut&&!!x.thicknessMap,it=!!x.gradientMap,st=!!x.alphaMap,ut=x.alphaTest>0,dt=!!x.alphaHash,Ft=!!x.extensions,nt=Ri;x.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(nt=r.toneMapping);let Vt=Jt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Rt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Zt,fragmentShader:K,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Pe,batchingColor:Pe&&F._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&F.instanceColor!==null,instancingMorph:Gt&&F.morphTexture!==null,outputColorSpace:It===null?r.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Nt,matcap:re,envMap:me,envMapMode:me&&V.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?Vt.length-1:null,envMapSize:Jt?Vt[0].width:null,aoMap:qe,lightMap:be,bumpMap:_i,normalMap:ge,displacementMap:Pi,emissiveMap:Xe,normalMapObjectSpace:ge&&x.normalMapType===Lu,normalMapTangentSpace:ge&&x.normalMapType===Rc,packedNormalMap:ge&&x.normalMapType===Rc&&Dv(x.normalMap.format),metalnessMap:pi,roughnessMap:Mi,anisotropy:bi,anisotropyMap:zt,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:Si,diffuseRoughnessMap:et,dispersion:ve,retroreflection:xe,iridescence:ot,iridescenceMap:J,iridescenceThicknessMap:rt,sheen:Ne,sheenColorMap:lt,sheenRoughnessMap:$,specularMap:Y,specularColorMap:at,specularIntensityMap:St,transmission:Ut,transmissionMap:C,thicknessMap:X,gradientMap:it,opaque:x.transparent===!1&&x.blending===Ns&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:dt,combine:x.combine,mapUv:Nt&&p(x.map.channel),aoMapUv:qe&&p(x.aoMap.channel),lightMapUv:be&&p(x.lightMap.channel),bumpMapUv:_i&&p(x.bumpMap.channel),normalMapUv:ge&&p(x.normalMap.channel),displacementMapUv:Pi&&p(x.displacementMap.channel),emissiveMapUv:Xe&&p(x.emissiveMap.channel),metalnessMapUv:pi&&p(x.metalnessMap.channel),roughnessMapUv:Mi&&p(x.roughnessMap.channel),anisotropyMapUv:zt&&p(x.anisotropyMap.channel),clearcoatMapUv:T&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(x.sheenRoughnessMap.channel),specularMapUv:Y&&p(x.specularMap.channel),specularColorMapUv:at&&p(x.specularColorMap.channel),specularIntensityMapUv:St&&p(x.specularIntensityMap.channel),transmissionMapUv:C&&p(x.transmissionMap.channel),thicknessMapUv:X&&p(x.thicknessMap.channel),alphaMapUv:st&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ge||bi),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(Nt||st),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:bt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(ft=>ft.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:Nt&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:Xe&&x.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ae,flipSided:x.side===si,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ft&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&x.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)E.push(D),E.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let E=d[x.type],D;if(E){let P=rn[E];D=Wu.clone(P.uniforms)}else D=x.uniforms;return D}function b(x,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new Iv(r,E,x,n),c.push(D),h.set(E,D)),D}function w(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function S(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:S}}function Uv(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Fv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function hd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ud(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,v,m,g){let y=r[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},r[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=f,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,p,f,v,m,g,y){y.reversedDepth===!0&&(m=-m);let b=o(d,p,f,v,m,g);f.transmission>0?i.push(b):f.transparent===!0?n.push(b):e.push(b)}function c(d,p,f,v,m,g){let y=o(d,p,f,v,m,g);f.transmission>0?i.unshift(y):f.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,p){e.length>1&&e.sort(d||Fv),i.length>1&&i.sort(p||hd),n.length>1&&n.sort(p||hd)}function u(){for(let d=t,p=r.length;d<p;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function Ov(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new ud,r.set(i,[a])):n>=s.length?(a=new ud,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function kv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new kt};break;case"SpotLight":e={position:new R,direction:new R,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new R,halfWidth:new R,halfHeight:new R};break}return r[t.id]=e,e}}}function Bv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var zv=0;function Hv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Gv(r){let t=new kv,e=Bv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new R,s=new $t,a=new $t;function o(c){let h=0,u=0,d=0,p=0,f=0,v=0,m=0,g=0,y=0,b=0,w=0,A=0,S=0,x=0,E=0,D=0;c.sort(Hv);for(let F=0,H=c.length;F<H;F++){let N=c[F],B=N.color,W=N.intensity,Z=N.distance,V=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===nn?V=N.shadow.map.texture:V=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=B.r*W,u+=B.g*W,d+=B.b*W;else if(N.isSunLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[f]=tt,i.sunShadowMap[f]=V;let yt=q.getViewportCount();for(let bt=0;bt<yt;bt++)i.sunShadowMatrix[v+bt]=q.getMatrix(bt),i.sunShadowCascade[v+bt]=q._cascadeData[bt];v+=yt,f++}i.sun[p]=Q,p++}else if(N.isDirectionalLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=N.shadow.matrix,A++}i.directional[m]=Q,m++}else if(N.isSpotLight){let Q=t.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(B).multiplyScalar(W),Q.distance=Z,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,i.spot[y]=Q;let q=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,q.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[y]=q.matrix,N.castShadow){let tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=V,x++}y++}else if(N.isRectAreaLight){let Q=t.get(N);Q.color.copy(B).multiplyScalar(W),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=Q,b++}else if(N.isPointLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let q=N.shadow,tt=e.get(N);tt.shadowIntensity=q.intensity,tt.shadowBias=q.bias,tt.shadowNormalBias=q.normalBias,tt.shadowRadius=q.radius,tt.shadowMapSize=q.mapSize,tt.shadowCameraNear=q.camera.near,tt.shadowCameraFar=q.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=N.shadow.matrix,S++}i.point[g]=Q,g++}else if(N.isHemisphereLight){let Q=t.get(N);Q.skyColor.copy(N.color).multiplyScalar(W),Q.groundColor.copy(N.groundColor).multiplyScalar(W),i.hemi[w]=Q,w++}}b>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==b||P.hemiLength!==w||P.numSunShadows!==f||P.numDirectionalShadows!==A||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==E)&&(i.sun.length=p,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=w,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,P.sunLength=p,P.directionalLength=m,P.pointLength=g,P.spotLength=y,P.rectAreaLength=b,P.hemiLength=w,P.numSunShadows=f,P.numDirectionalShadows=A,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=E,i.version=zv++)}function l(c,h){let u=0,d=0,p=0,f=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let w=c[y];if(w.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),d++}else if(w.isSpotLight){let A=i.spot[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(g),f++}else if(w.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),a.identity(),s.copy(w.matrixWorld),s.premultiply(g),a.extractRotation(s),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),p++}else if(w.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function dd(r){let t=new Gv(r),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vv(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new dd(r),t.set(n,[o])):s>=a.length?(o=new dd(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`,Xv=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],$v=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],fd=new $t,Nr=new R,Gc=new R;function Yv(r,t,e){let i=new ts,n=new _t,s=new _t,a=new te,o=new za,l=new Ha,c={},h=e.maxTextureSize,u={[tn]:si,[si]:tn,[Ae]:Ae},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Wv,fragmentShader:qv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new we;f.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let g=this.type;this.render=function(S,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===uu&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let D=r.getRenderTarget(),P=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),H=r.state;H.setBlending(is),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=S.length;B<W;B++){let Z=S[B],V=Z.shadow;if(V===void 0){Dt("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let Q=V.getFrameExtents();n.multiply(Q),s.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Q.x),n.x=s.x*Q.x,V.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Q.y),n.y=s.y*Q.y,V.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||N===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ds){if(Z.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ye(n.x,n.y,{format:nn,type:ri,minFilter:le,magFilter:le,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new Ti(n.x,n.y,Ve),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=Zi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=de,V.map.depthTexture.magFilter=de}else Z.isPointLight?(V.map=new Fr(n.x),V.map.depthTexture=new pr(n.x,hi)):(V.map=new ye(n.x,n.y),V.map.depthTexture=new Ti(n.x,n.y,hi)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=Zi,this.type===Sr?(V.map.depthTexture.compareFunction=q?Pc:Cc,V.map.depthTexture.minFilter=le,V.map.depthTexture.magFilter=le):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=de,V.map.depthTexture.magFilter=de);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,E);let yt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let bt=0;bt<tt;bt++){let Zt=V.getCamera(bt);if(Z.isPointLight){let K=V.camera,gt=V.matrix,wt=Z.distance||K.far;wt!==K.far&&(K.far=wt,K.updateProjectionMatrix()),Nr.setFromMatrixPosition(Z.matrixWorld),K.position.copy(Nr),Gc.copy(K.position),Gc.add(Xv[bt]),K.up.copy($v[bt]),K.lookAt(Gc),K.updateMatrixWorld(),gt.makeTranslation(-Nr.x,-Nr.y,-Nr.z),fd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(fd,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)r.setRenderTarget(V.map,bt),r.clear();else{bt===0&&(r.setRenderTarget(V.map),r.clear());let K=V.getViewport(bt);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),H.viewport(a)}i=V.getFrustum(bt),w(x,E,Zt,Z,yt,this.type)}V.isPointLightShadow!==!0&&this.type===Ds&&y(V,E),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(D,P,F)};function y(S,x){let E=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new ye(n.x,n.y,{format:nn,type:ri}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(x,null,E,d,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(x,null,E,p,v,null)}function b(S,x,E,D){let P=null,F=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)P=F;else if(P=E.isPointLight===!0?l:o,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=P.uuid,N=x.uuid,B=c[H];B===void 0&&(B={},c[H]=B);let W=B[N];W===void 0&&(W=P.clone(),B[N]=W,x.addEventListener("dispose",A)),P=W}if(P.visible=x.visible,P.wireframe=x.wireframe,D===Ds?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=r.properties.get(P);H.light=E}return P}function w(S,x,E,D,P,F){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Ds)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let B=t.update(S),W=S.material;if(Array.isArray(W)){let Z=B.groups;for(let V=0,Q=Z.length;V<Q;V++){let q=Z[V],tt=W[q.materialIndex];if(tt&&tt.visible){let yt=b(S,tt,D,F);S.onBeforeShadow(r,S,x,E,B,yt,q),r.renderBufferDirect(E,null,B,yt,S,q),S.onAfterShadow(r,S,x,E,B,yt,q)}}}else if(W.visible){let Z=b(S,W,D,F);S.onBeforeShadow(r,S,x,E,B,Z,null),r.renderBufferDirect(E,null,B,Z,S,null),S.onAfterShadow(r,S,x,E,B,Z,null)}}let N=S.children;for(let B=0,W=N.length;B<W;B++)w(N[B],x,E,D,P,F)}function A(S){S.target.removeEventListener("dispose",A);for(let E in c){let D=c[E],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Kv(r,t){function e(){let C=!1,X=new te,it=null,st=new te(0,0,0,0);return{setMask:function(ut){it!==ut&&!C&&(r.colorMask(ut,ut,ut,ut),it=ut)},setLocked:function(ut){C=ut},setClear:function(ut,dt,Ft,nt,Vt){Vt===!0&&(ut*=nt,dt*=nt,Ft*=nt),X.set(ut,dt,Ft,nt),st.equals(X)===!1&&(r.clearColor(ut,dt,Ft,nt),st.copy(X))},reset:function(){C=!1,it=null,st.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,it=null,st=null,ut=null;return{setReversed:function(dt){if(X!==dt){let Ft=t.get("EXT_clip_control");dt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),X=dt;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return X},setTest:function(dt){dt?vt(r.DEPTH_TEST):Gt(r.DEPTH_TEST)},setMask:function(dt){it!==dt&&!C&&(r.depthMask(dt),it=dt)},setFunc:function(dt){if(X&&(dt=Gu[dt]),st!==dt){switch(dt){case xa:r.depthFunc(r.NEVER);break;case ya:r.depthFunc(r.ALWAYS);break;case _a:r.depthFunc(r.LESS);break;case Ms:r.depthFunc(r.LEQUAL);break;case Ma:r.depthFunc(r.EQUAL);break;case ba:r.depthFunc(r.GEQUAL);break;case Sa:r.depthFunc(r.GREATER);break;case wa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}st=dt}},setLocked:function(dt){C=dt},setClear:function(dt){ut!==dt&&(ut=dt,X&&(dt=1-dt),r.clearDepth(dt))},reset:function(){C=!1,it=null,st=null,ut=null,X=!1}}}function n(){let C=!1,X=null,it=null,st=null,ut=null,dt=null,Ft=null,nt=null,Vt=null;return{setTest:function(Rt){C||(Rt?vt(r.STENCIL_TEST):Gt(r.STENCIL_TEST))},setMask:function(Rt){X!==Rt&&!C&&(r.stencilMask(Rt),X=Rt)},setFunc:function(Rt,ft,Wt){(it!==Rt||st!==ft||ut!==Wt)&&(r.stencilFunc(Rt,ft,Wt),it=Rt,st=ft,ut=Wt)},setOp:function(Rt,ft,Wt){(dt!==Rt||Ft!==ft||nt!==Wt)&&(r.stencilOp(Rt,ft,Wt),dt=Rt,Ft=ft,nt=Wt)},setLocked:function(Rt){C=Rt},setClear:function(Rt){Vt!==Rt&&(r.clearStencil(Rt),Vt=Rt)},reset:function(){C=!1,X=null,it=null,st=null,ut=null,dt=null,Ft=null,nt=null,Vt=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,y=null,b=null,w=null,A=null,S=null,x=null,E=new kt(0,0,0),D=0,P=!1,F=null,H=null,N=null,B=null,W=null,Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=Q>=2);let tt=null,yt={},bt=r.getParameter(r.SCISSOR_BOX),Zt=r.getParameter(r.VIEWPORT),K=new te().fromArray(bt),gt=new te().fromArray(Zt);function wt(C,X,it,st){let ut=new Uint8Array(4),dt=r.createTexture();r.bindTexture(C,dt),r.texParameteri(C,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(C,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ft=0;Ft<it;Ft++)C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?r.texImage3D(X,0,r.RGBA,1,1,st,0,r.RGBA,r.UNSIGNED_BYTE,ut):r.texImage2D(X+Ft,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ut);return dt}let It={};It[r.TEXTURE_2D]=wt(r.TEXTURE_2D,r.TEXTURE_2D,1),It[r.TEXTURE_CUBE_MAP]=wt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[r.TEXTURE_2D_ARRAY]=wt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),It[r.TEXTURE_3D]=wt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(r.DEPTH_TEST),a.setFunc(Ms),ge(!1),Pi(lc),vt(r.CULL_FACE),be(is);function vt(C){h[C]!==!0&&(r.enable(C),h[C]=!0)}function Gt(C){h[C]!==!1&&(r.disable(C),h[C]=!1)}function Pe(C,X){return C===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===X&&d[r.READ_FRAMEBUFFER]===X?!1:(r.bindFramebuffer(r.FRAMEBUFFER,X),d[r.DRAW_FRAMEBUFFER]=X,d[r.READ_FRAMEBUFFER]=X,!0):d[C]===X?!1:(r.bindFramebuffer(C,X),d[C]=X,!0)}function Nt(C){return C===r.FRAMEBUFFER&&(C=r.DRAW_FRAMEBUFFER),d[C]||null}function re(C,X){let it=f,st=!1;if(C){it=p.get(X),it===void 0&&(it=[],p.set(X,it));let ut=C.textures;if(it.length!==ut.length||it[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,Ft=ut.length;dt<Ft;dt++)it[dt]=r.COLOR_ATTACHMENT0+dt;it.length=ut.length,st=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,st=!0);st&&r.drawBuffers(it)}function me(C){return v!==C?(r.useProgram(C),v=C,!0):!1}let Jt={[xn]:r.FUNC_ADD,[du]:r.FUNC_SUBTRACT,[fu]:r.FUNC_REVERSE_SUBTRACT};Jt[pu]=r.MIN,Jt[mu]=r.MAX;let qe={[gu]:r.ZERO,[Nn]:r.ONE,[vu]:r.SRC_COLOR,[hc]:r.SRC_ALPHA,[Su]:r.SRC_ALPHA_SATURATE,[Mu]:r.DST_COLOR,[yu]:r.DST_ALPHA,[xu]:r.ONE_MINUS_SRC_COLOR,[uc]:r.ONE_MINUS_SRC_ALPHA,[bu]:r.ONE_MINUS_DST_COLOR,[_u]:r.ONE_MINUS_DST_ALPHA,[wu]:r.CONSTANT_COLOR,[Eu]:r.ONE_MINUS_CONSTANT_COLOR,[Tu]:r.CONSTANT_ALPHA,[Au]:r.ONE_MINUS_CONSTANT_ALPHA};function be(C,X,it,st,ut,dt,Ft,nt,Vt,Rt){if(C===is){m===!0&&(Gt(r.BLEND),m=!1);return}if(m===!1&&(vt(r.BLEND),m=!0),C!==Us){if(C!==g||Rt!==P){if((y!==xn||A!==xn)&&(r.blendEquation(r.FUNC_ADD),y=xn,A=xn),Rt)switch(C){case Ns:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Dn:r.blendFunc(r.ONE,r.ONE);break;case cc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wr:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Lt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ns:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Dn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case cc:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wr:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",C);break}b=null,w=null,S=null,x=null,E.set(0,0,0),D=0,g=C,P=Rt}return}ut=ut||X,dt=dt||it,Ft=Ft||st,(X!==y||ut!==A)&&(r.blendEquationSeparate(Jt[X],Jt[ut]),y=X,A=ut),(it!==b||st!==w||dt!==S||Ft!==x)&&(r.blendFuncSeparate(qe[it],qe[st],qe[dt],qe[Ft]),b=it,w=st,S=dt,x=Ft),(nt.equals(E)===!1||Vt!==D)&&(r.blendColor(nt.r,nt.g,nt.b,Vt),E.copy(nt),D=Vt),g=C,P=!1}function _i(C,X){C.side===Ae?Gt(r.CULL_FACE):vt(r.CULL_FACE);let it=C.side===si;X&&(it=!it),ge(it),C.blending===Ns&&C.transparent===!1?be(is):be(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let st=C.stencilWrite;o.setTest(st),st&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),pi(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):Gt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ge(C){F!==C&&(C?r.frontFace(r.CW):r.frontFace(r.CCW),F=C)}function Pi(C){C!==cu?(vt(r.CULL_FACE),C!==H&&(C===lc?r.cullFace(r.BACK):C===hu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Gt(r.CULL_FACE),H=C}function Xe(C){C!==N&&(V&&r.lineWidth(C),N=C)}function pi(C,X,it){C?(vt(r.POLYGON_OFFSET_FILL),(B!==X||W!==it)&&(B=X,W=it,a.getReversed()&&(X=-X,it=-it),r.polygonOffset(X,it))):Gt(r.POLYGON_OFFSET_FILL)}function Mi(C){C?vt(r.SCISSOR_TEST):Gt(r.SCISSOR_TEST)}function bi(C){C===void 0&&(C=r.TEXTURE0+Z-1),tt!==C&&(r.activeTexture(C),tt=C)}function L(C,X,it){it===void 0&&(tt===null?it=r.TEXTURE0+Z-1:it=tt);let st=yt[it];st===void 0&&(st={type:void 0,texture:void 0},yt[it]=st),(st.type!==C||st.texture!==X)&&(tt!==it&&(r.activeTexture(it),tt=it),r.bindTexture(C,X||It[C]),st.type=C,st.texture=X)}function Si(){let C=yt[tt];C!==void 0&&C.type!==void 0&&(r.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ve(){try{r.compressedTexImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function xe(){try{r.compressedTexImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function ot(){try{r.texSubImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function Ne(){try{r.texSubImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function Ut(){try{r.compressedTexSubImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function zt(){try{r.compressedTexSubImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function T(){try{r.texStorage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function _(){try{r.texStorage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function O(){try{r.texImage2D(...arguments)}catch(C){Lt("WebGLState:",C)}}function et(){try{r.texImage3D(...arguments)}catch(C){Lt("WebGLState:",C)}}function J(C){return u[C]!==void 0?u[C]:r.getParameter(C)}function rt(C,X){u[C]!==X&&(r.pixelStorei(C,X),u[C]=X)}function lt(C){K.equals(C)===!1&&(r.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function $(C){gt.equals(C)===!1&&(r.viewport(C.x,C.y,C.z,C.w),gt.copy(C))}function Y(C,X){let it=c.get(X);it===void 0&&(it=new WeakMap,c.set(X,it));let st=it.get(C);st===void 0&&(st=r.getUniformBlockIndex(X,C.name),r.uniformBlockBinding(X,st,st),it.set(C,st))}function at(C,X,it){let ut=c.get(X).get(C);l[ut]!==it&&(r.bindBufferBase(r.UNIFORM_BUFFER,ut,it),l[ut]=it)}function St(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,yt={},d={},l={},p=new WeakMap,f=[],v=null,m=!1,g=null,y=null,b=null,w=null,A=null,S=null,x=null,E=new kt(0,0,0),D=0,P=!1,F=null,H=null,N=null,B=null,W=null,K.set(0,0,r.canvas.width,r.canvas.height),gt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:vt,disable:Gt,bindFramebuffer:Pe,getBoundFramebuffer:Nt,drawBuffers:re,useProgram:me,setBlending:be,setMaterial:_i,setFlipSided:ge,setCullFace:Pi,setLineWidth:Xe,setPolygonOffset:pi,setScissorTest:Mi,activeTexture:bi,bindTexture:L,unbindTexture:Si,compressedTexImage2D:ve,compressedTexImage3D:xe,texImage2D:O,texImage3D:et,pixelStorei:rt,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:at,texStorage2D:T,texStorage3D:_,texSubImage2D:ot,texSubImage3D:Ne,compressedTexSubImage2D:Ut,compressedTexSubImage3D:zt,scissor:lt,viewport:$,reset:St}}function Zv(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,v=new FinalizationRegistry(T=>f.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return m?new OffscreenCanvas(T,_):or("canvas")}function y(T,_,O){let et=1,J=zt(T);if((J.width>O||J.height>O)&&(et=O/Math.max(J.width,J.height)),et<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let rt=Math.floor(et*J.width),lt=Math.floor(et*J.height);d===void 0&&(d=g(rt,lt));let $=_?g(rt,lt):d;return $.width=rt,$.height=lt,$.getContext("2d").drawImage(T,0,0,rt,lt),Dt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+rt+"x"+lt+")."),$}else return"data"in T&&Dt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function b(T){return T.type===Ve&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){r.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?r.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(T,_,O,et,J,rt=!1){if(T!==null){if(r[T]!==void 0)return r[T];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let lt;et&&(lt=t.get("EXT_texture_norm16"),lt||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===r.RED&&(O===r.FLOAT&&($=r.R32F),O===r.HALF_FLOAT&&($=r.R16F),O===r.UNSIGNED_BYTE&&($=r.R8),O===r.UNSIGNED_SHORT&&lt&&($=lt.R16_EXT),O===r.SHORT&&lt&&($=lt.R16_SNORM_EXT)),_===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&($=r.R8UI),O===r.UNSIGNED_SHORT&&($=r.R16UI),O===r.UNSIGNED_INT&&($=r.R32UI),O===r.BYTE&&($=r.R8I),O===r.SHORT&&($=r.R16I),O===r.INT&&($=r.R32I)),_===r.RG&&(O===r.FLOAT&&($=r.RG32F),O===r.HALF_FLOAT&&($=r.RG16F),O===r.UNSIGNED_BYTE&&($=r.RG8),O===r.UNSIGNED_SHORT&&lt&&($=lt.RG16_EXT),O===r.SHORT&&lt&&($=lt.RG16_SNORM_EXT)),_===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&($=r.RG8UI),O===r.UNSIGNED_SHORT&&($=r.RG16UI),O===r.UNSIGNED_INT&&($=r.RG32UI),O===r.BYTE&&($=r.RG8I),O===r.SHORT&&($=r.RG16I),O===r.INT&&($=r.RG32I)),_===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&($=r.RGB8UI),O===r.UNSIGNED_SHORT&&($=r.RGB16UI),O===r.UNSIGNED_INT&&($=r.RGB32UI),O===r.BYTE&&($=r.RGB8I),O===r.SHORT&&($=r.RGB16I),O===r.INT&&($=r.RGB32I)),_===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&($=r.RGBA8UI),O===r.UNSIGNED_SHORT&&($=r.RGBA16UI),O===r.UNSIGNED_INT&&($=r.RGBA32UI),O===r.BYTE&&($=r.RGBA8I),O===r.SHORT&&($=r.RGBA16I),O===r.INT&&($=r.RGBA32I)),_===r.RGB&&(O===r.UNSIGNED_SHORT&&lt&&($=lt.RGB16_EXT),O===r.SHORT&&lt&&($=lt.RGB16_SNORM_EXT),O===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),O===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),_===r.RGBA){let Y=rt?rr:Qt.getTransfer(J);O===r.FLOAT&&($=r.RGBA32F),O===r.HALF_FLOAT&&($=r.RGBA16F),O===r.UNSIGNED_BYTE&&($=Y===se?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT&&lt&&($=lt.RGBA16_EXT),O===r.SHORT&&lt&&($=lt.RGBA16_SNORM_EXT),O===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(T,_){let O;return T?_===null||_===hi||_===ns?O=r.DEPTH24_STENCIL8:_===Ve?O=r.DEPTH32F_STENCIL8:_===Fs&&(O=r.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===hi||_===ns?O=r.DEPTH_COMPONENT24:_===Ve?O=r.DEPTH_COMPONENT32F:_===Fs&&(O=r.DEPTH_COMPONENT16),O}function E(T,_){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==de&&T.minFilter!==le?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function D(T){let _=new WeakRef(T);i.get(T).__ref=_,f.add(_),v.register(T,_,_)}function P(T){let _=i.get(T).__ref;_!==void 0&&(f.delete(_),v.unregister(_))}function F(T){N(T.target)}function H(T){B(T.target)}function N(T){T.removeEventListener("dispose",F),P(T),Z(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function B(T){T.removeEventListener("dispose",H),P(T),Q(T)}function W(){for(let T of f){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?B(_):N(_))}f.clear(),u.clear()}function Z(T){let _=i.get(T);if(_.__webglInit===void 0)return;let O=T.source,et=p.get(O);if(et){let J=et[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(T),Object.keys(et).length===0&&p.delete(O)}i.remove(T)}function V(T){let _=i.get(T);r.deleteTexture(_.__webglTexture);let O=T.source,et=p.get(O);delete et[_.__cacheKey],a.memory.textures--}function Q(T){let _=i.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&N(O),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let rt=0;rt<_.__webglFramebuffer[J].length;rt++)r.deleteFramebuffer(_.__webglFramebuffer[J][rt]);else r.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&r.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)r.deleteFramebuffer(_.__webglFramebuffer[J]);else r.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&r.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&r.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&r.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let et=T.textures;for(let J=0,rt=et.length;J<rt;J++){let lt=i.get(et[J]);lt.__webglTexture&&(r.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(et[J])}i.remove(T)}let q=0;function tt(){q=0}function yt(){return q}function bt(T){q=T}function Zt(){let T=q;return T>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,T}function K(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function gt(T,_){let O=i.get(T);if(T.isVideoTexture&&Ne(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let et=T.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(O,T,_);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+_)}function wt(T,_){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){be(O,T,_);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+_)}function It(T,_){let O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){be(O,T,_);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+_)}function vt(T,_){let O=i.get(T);if(T.version>0&&O.__version!==T.version){_i(O,T,_);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+_)}let Gt={[bs]:r.REPEAT,[Yi]:r.CLAMP_TO_EDGE,[Ea]:r.MIRRORED_REPEAT},Pe={[de]:r.NEAREST,[Qa]:r.NEAREST_MIPMAP_NEAREST,[Mc]:r.NEAREST_MIPMAP_LINEAR,[le]:r.LINEAR,[Pu]:r.LINEAR_MIPMAP_NEAREST,[Bi]:r.LINEAR_MIPMAP_LINEAR},Nt={[Nu]:r.NEVER,[Ic]:r.ALWAYS,[Uu]:r.LESS,[Cc]:r.LEQUAL,[Fu]:r.EQUAL,[Pc]:r.GEQUAL,[Ou]:r.GREATER,[ku]:r.NOTEQUAL};function re(T,_){let O=_.magFilter,et=_.minFilter;if(_.type===Ve&&_.format!==Zi&&_.format!==en&&t.has("OES_texture_float_linear")===!1&&((O!==de||et!==de&&et!==Qa)&&Ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=de,et=et!==de&&et!==le&&_.mipmaps.length>0?Qa:de),r.texParameteri(T,r.TEXTURE_WRAP_S,Gt[_.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,Gt[_.wrapT]),(T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY)&&r.texParameteri(T,r.TEXTURE_WRAP_R,Gt[_.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,Pe[O]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,Pe[et]),_.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,Nt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===de||_.minFilter!==Mc&&_.minFilter!==Bi||_.type===Ve&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");r.texParameterf(T,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function me(T,_){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",F),D(_));let et=_.source,J=p.get(et);J===void 0&&(J={},p.set(et,J));let rt=K(_);if(rt!==T.__cacheKey){J[rt]===void 0&&(J[rt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),J[rt].usedTimes++;let lt=J[T.__cacheKey];lt!==void 0&&(J[T.__cacheKey].usedTimes--,lt.usedTimes===0&&V(_)),T.__cacheKey=rt,T.__webglTexture=J[rt].texture}return O}function Jt(T,_,O){return Math.floor(Math.floor(T/O)/_)}function qe(T,_,O,et){let rt=T.updateRanges;if(rt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,_.width,_.height,O,et,_.data);else{rt.sort((St,C)=>St.start-C.start);let lt=0;for(let St=1;St<rt.length;St++){let C=rt[lt],X=rt[St],it=C.start+C.count,st=Jt(X.start,_.width,4),ut=Jt(C.start,_.width,4);X.start<=it+1&&st===ut&&Jt(X.start+X.count-1,_.width,4)===st?C.count=Math.max(C.count,X.start+X.count-C.start):(++lt,rt[lt]=X)}rt.length=lt+1;let $=e.getParameter(r.UNPACK_ROW_LENGTH),Y=e.getParameter(r.UNPACK_SKIP_PIXELS),at=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,_.width);for(let St=0,C=rt.length;St<C;St++){let X=rt[St],it=Math.floor(X.start/4),st=Math.ceil(X.count/4),ut=it%_.width,dt=Math.floor(it/_.width),Ft=st,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(r.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(r.TEXTURE_2D,0,ut,dt,Ft,nt,O,et,_.data)}T.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,$),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(r.UNPACK_SKIP_ROWS,at)}}function be(T,_,O){let et=r.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),_.isData3DTexture&&(et=r.TEXTURE_3D);let J=me(T,_),rt=_.source;e.bindTexture(et,T.__webglTexture,r.TEXTURE0+O);let lt=i.get(rt);if(rt.version!==lt.__version||J===!0){if(e.activeTexture(r.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let nt=Qt.getPrimaries(Qt.workingColorSpace),Vt=_.colorSpace===zi?null:Qt.getPrimaries(_.colorSpace),Rt=_.colorSpace===zi||nt===Vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(r.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=y(_.image,!1,n.maxTextureSize);Y=Ut(_,Y);let at=s.convert(_.format,_.colorSpace),St=s.convert(_.type),C=S(_.internalFormat,at,St,_.normalized,_.colorSpace,_.isVideoTexture);re(et,_);let X,it=_.mipmaps,st=_.isVideoTexture!==!0,ut=lt.__version===void 0||J===!0,dt=rt.dataReady,Ft=E(_,Y);if(_.isDepthTexture)C=x(_.format===en,_.type),ut&&(st?e.texStorage2D(r.TEXTURE_2D,1,C,Y.width,Y.height):e.texImage2D(r.TEXTURE_2D,0,C,Y.width,Y.height,0,at,St,null));else if(_.isDataTexture)if(it.length>0){st&&ut&&e.texStorage2D(r.TEXTURE_2D,Ft,C,it[0].width,it[0].height);for(let nt=0,Vt=it.length;nt<Vt;nt++)X=it[nt],st?dt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,X.width,X.height,at,St,X.data):e.texImage2D(r.TEXTURE_2D,nt,C,X.width,X.height,0,at,St,X.data);_.generateMipmaps=!1}else st?(ut&&e.texStorage2D(r.TEXTURE_2D,Ft,C,Y.width,Y.height),dt&&qe(_,Y,at,St)):e.texImage2D(r.TEXTURE_2D,0,C,Y.width,Y.height,0,at,St,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){st&&ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ft,C,it[0].width,it[0].height,Y.depth);for(let nt=0,Vt=it.length;nt<Vt;nt++)if(X=it[nt],_.format!==Ee)if(at!==null)if(st){if(dt)if(_.layerUpdates.size>0){let Rt=zc(X.width,X.height,_.format,_.type);for(let ft of _.layerUpdates){let Wt=X.data.subarray(ft*Rt/X.data.BYTES_PER_ELEMENT,(ft+1)*Rt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,ft,X.width,X.height,1,at,Wt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,Y.depth,at,X.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,C,X.width,X.height,Y.depth,0,X.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,X.width,X.height,Y.depth,at,St,X.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,C,X.width,X.height,Y.depth,0,at,St,X.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(r.TEXTURE_2D,Ft,C,it[0].width,it[0].height);for(let nt=0,Vt=it.length;nt<Vt;nt++)X=it[nt],_.format!==Ee?at!==null?st?dt&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,X.width,X.height,at,X.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,C,X.width,X.height,0,X.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,X.width,X.height,at,St,X.data):e.texImage2D(r.TEXTURE_2D,nt,C,X.width,X.height,0,at,St,X.data)}else if(_.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ft,C,Y.width,Y.height,Y.depth),dt)if(_.layerUpdates.size>0){let nt=zc(Y.width,Y.height,_.format,_.type);for(let Vt of _.layerUpdates){let Rt=Y.data.subarray(Vt*nt/Y.data.BYTES_PER_ELEMENT,(Vt+1)*nt/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Vt,Y.width,Y.height,1,at,St,Rt)}_.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,at,St,Y.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,at,St,Y.data);else if(_.isData3DTexture)st?(ut&&e.texStorage3D(r.TEXTURE_3D,Ft,C,Y.width,Y.height,Y.depth),dt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,at,St,Y.data)):e.texImage3D(r.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,at,St,Y.data);else if(_.isFramebufferTexture){if(ut)if(st)e.texStorage2D(r.TEXTURE_2D,Ft,C,Y.width,Y.height);else{let nt=Y.width,Vt=Y.height;for(let Rt=0;Rt<Ft;Rt++)e.texImage2D(r.TEXTURE_2D,Rt,C,nt,Vt,0,at,St,null),nt>>=1,Vt>>=1}}else if(_.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let nt=r.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==nt){nt.appendChild(Y),u.add(_),nt.onpaint=Wt=>{let Ie=Wt.changedElements;for(let Ii of u)Ie.includes(Ii.image)&&(Ii.needsUpdate=!0)},nt.requestPaint();return}let Vt;try{Vt=nt.getElementImageDefaultSize(Y)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;nt.requestPaint();return}let Rt=Math.ceil(Vt.width),ft=Math.ceil(Vt.height);if(Rt===0||ft===0)return;(ut||T.__width!==Rt||T.__height!==ft)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Rt,ft,0,r.RGBA,r.UNSIGNED_BYTE,null),T.__width=Rt,T.__height=ft),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Y,{width:Rt,height:ft}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(it.length>0){if(st&&ut){let nt=zt(it[0]);e.texStorage2D(r.TEXTURE_2D,Ft,C,nt.width,nt.height)}for(let nt=0,Vt=it.length;nt<Vt;nt++)X=it[nt],st?dt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,at,St,X):e.texImage2D(r.TEXTURE_2D,nt,C,at,St,X);_.generateMipmaps=!1}else if(st){if(ut){let nt=zt(Y);e.texStorage2D(r.TEXTURE_2D,Ft,C,nt.width,nt.height)}dt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,at,St,Y)}else e.texImage2D(r.TEXTURE_2D,0,C,at,St,Y);b(_)&&_.mipmapsAutoUpdate===!0&&w(et),lt.__version=rt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function _i(T,_,O){if(_.image.length!==6)return;let et=me(T,_),J=_.source;e.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture,r.TEXTURE0+O);let rt=i.get(J);if(J.version!==rt.__version||et===!0){e.activeTexture(r.TEXTURE0+O);let lt=Qt.getPrimaries(Qt.workingColorSpace),$=_.colorSpace===zi?null:Qt.getPrimaries(_.colorSpace),Y=_.colorSpace===zi||lt===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let at=_.isCompressedTexture||_.image[0].isCompressedTexture,St=_.image[0]&&_.image[0].isDataTexture,C=[];for(let ft=0;ft<6;ft++)!at&&!St?C[ft]=y(_.image[ft],!0,n.maxCubemapSize):C[ft]=St?_.image[ft].image:_.image[ft],C[ft]=Ut(_,C[ft]);let X=C[0],it=s.convert(_.format,_.colorSpace),st=s.convert(_.type),ut=S(_.internalFormat,it,st,_.normalized,_.colorSpace),dt=_.isVideoTexture!==!0,Ft=rt.__version===void 0||et===!0,nt=J.dataReady,Vt=E(_,X);re(r.TEXTURE_CUBE_MAP,_);let Rt;if(_.isDepthTexture){if(ut=x(_.format===en,_.type),Ft)if(dt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,ut,X.width,X.height);else for(let ft=0;ft<6;ft++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,X.width,X.height,0,it,st,null)}else if(at){dt&&Ft&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,ut,X.width,X.height);for(let ft=0;ft<6;ft++){Rt=C[ft].mipmaps;for(let Wt=0;Wt<Rt.length;Wt++){let Ie=Rt[Wt];_.format!==Ee?it!==null?dt?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,0,0,Ie.width,Ie.height,it,Ie.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,ut,Ie.width,Ie.height,0,Ie.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,0,0,Ie.width,Ie.height,it,st,Ie.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,ut,Ie.width,Ie.height,0,it,st,Ie.data)}}}else{if(Rt=_.mipmaps,dt&&Ft){Rt.length>0&&Vt++;let ft=zt(C[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,ut,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(St){dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,C[ft].width,C[ft].height,it,st,C[ft].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,C[ft].width,C[ft].height,0,it,st,C[ft].data);for(let Wt=0;Wt<Rt.length;Wt++){let Ii=Rt[Wt].image[ft].image;dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,0,0,Ii.width,Ii.height,it,st,Ii.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,ut,Ii.width,Ii.height,0,it,st,Ii.data)}}else{dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,it,st,C[ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,it,st,C[ft]);for(let Wt=0;Wt<Rt.length;Wt++){let Ie=Rt[Wt];dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,0,0,it,st,Ie.image[ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,ut,it,st,Ie.image[ft])}}}b(_)&&_.mipmapsAutoUpdate===!0&&w(r.TEXTURE_CUBE_MAP),rt.__version=J.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ge(T,_,O,et,J,rt){let lt=s.convert(O.format,O.colorSpace),$=s.convert(O.type),Y=S(O.internalFormat,lt,$,O.normalized,O.colorSpace),at=i.get(_),St=i.get(O);if(St.__renderTarget=_,!at.__hasExternalTextures){let C=Math.max(1,_.width>>rt),X=Math.max(1,_.height>>rt);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,rt,Y,C,X,_.depth,0,lt,$,null):e.texImage2D(J,rt,Y,C,X,0,lt,$,null)}e.bindFramebuffer(r.FRAMEBUFFER,T),ot(_)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,J,St.__webglTexture,0,xe(_)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,J,St.__webglTexture,rt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Pi(T,_,O){if(r.bindRenderbuffer(r.RENDERBUFFER,T),_.depthBuffer){let et=_.depthTexture,J=et&&et.isDepthTexture?et.type:null,rt=x(_.stencilBuffer,J),lt=_.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ot(_)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe(_),rt,_.width,_.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe(_),rt,_.width,_.height):r.renderbufferStorage(r.RENDERBUFFER,rt,_.width,_.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,T)}else{let et=_.textures;for(let J=0;J<et.length;J++){let rt=et[J],lt=s.convert(rt.format,rt.colorSpace),$=s.convert(rt.type),Y=S(rt.internalFormat,lt,$,rt.normalized,rt.colorSpace);ot(_)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,xe(_),Y,_.width,_.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,xe(_),Y,_.width,_.height):r.renderbufferStorage(r.RENDERBUFFER,Y,_.width,_.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Xe(T,_,O){let et=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(_.depthTexture);J.__renderTarget=_;let rt=et?_.depthTexture.image[0]:_.depthTexture.image;(!J.__webglTexture||rt.width!==_.width||rt.height!==_.height)&&(rt.width=_.width,rt.height=_.height,_.depthTexture.needsUpdate=!0),et?vt(_.depthTexture,0):gt(_.depthTexture,0);let lt=J.__webglTexture,$=xe(_),Y=et?r.TEXTURE_CUBE_MAP_POSITIVE_X+O:r.TEXTURE_2D,at=_.depthTexture.format===en?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(_.depthTexture.format===Zi)ot(_)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,Y,lt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,at,Y,lt,0);else if(_.depthTexture.format===en)ot(_)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,Y,lt,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,at,Y,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pi(T){let _=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let et=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),et){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,et.removeEventListener("dispose",J)};et.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=et}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let et=0;et<6;et++)Xe(_.__webglFramebuffer[et],T,et);else T.texture.mipmaps.length>0?Xe(_.__webglFramebuffer[0],T,0):Xe(_.__webglFramebuffer,T,0);else if(O){_.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer[et]),_.__webglDepthbuffer[et]===void 0)_.__webglDepthbuffer[et]=r.createRenderbuffer(),Pi(_.__webglDepthbuffer[et],T,!1);else{let J=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,rt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=r.createRenderbuffer(),Pi(_.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=_.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,rt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Mi(T,_,O){let et=i.get(T);_!==void 0&&ge(et.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&pi(T)}function bi(T){let _=T.texture,O=i.get(T),et=i.get(_);T.addEventListener("dispose",H),D(T);let J=T.textures,rt=T.isWebGLCubeRenderTarget===!0,lt=J.length>1;if(lt||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=_.version,a.memory.textures++),rt){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let Y=0;Y<_.mipmaps.length;Y++)O.__webglFramebuffer[$][Y]=r.createFramebuffer()}else O.__webglFramebuffer[$]=r.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)O.__webglFramebuffer[$]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(lt)for(let $=0,Y=J.length;$<Y;$++){let at=i.get(J[$]);at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture(),a.memory.textures++)}if(T.samples>0&&ot(T)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Y=J[$];O.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let at=s.convert(Y.format,Y.colorSpace),St=s.convert(Y.type),C=S(Y.internalFormat,at,St,Y.normalized,Y.colorSpace,T.isXRRenderTarget===!0),X=xe(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,X,C,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,O.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Pi(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(rt){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),re(r.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)ge(O.__webglFramebuffer[$][Y],T,_,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,Y);else ge(O.__webglFramebuffer[$],T,_,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(_)?w(r.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let $=0,Y=J.length;$<Y;$++){let at=J[$],St=i.get(at),C=r.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(C=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(C,St.__webglTexture),re(C,at),ge(O.__webglFramebuffer,T,at,r.COLOR_ATTACHMENT0+$,C,0),b(at)&&w(C)}e.unbindTexture()}else{let $=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),re($,_),_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)ge(O.__webglFramebuffer[Y],T,_,r.COLOR_ATTACHMENT0,$,Y);else ge(O.__webglFramebuffer,T,_,r.COLOR_ATTACHMENT0,$,0);b(_)?w($):_.mipmaps.length>0&&r.texParameteri($,r.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&pi(T)}function L(T){let _=T.textures;for(let O=0,et=_.length;O<et;O++){let J=_[O];if(b(J)&&J.mipmapsAutoUpdate===!0){let rt=A(T),lt=i.get(J).__webglTexture;e.bindTexture(rt,lt),w(rt),e.unbindTexture()}}}let Si=[];function ve(T){if(T.samples>0){if(ot(T)===!1){let _=T.textures,O=T.width,et=T.height,J=r.COLOR_BUFFER_BIT,rt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=i.get(T),$=_.length>1;if($)for(let at=0;at<_.length;at++)e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<_.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let St=i.get(_[at]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,St,0)}r.blitFramebuffer(0,0,O,et,0,0,O,et,J,r.NEAREST),l===!0&&(Si.length=0,Si.push(r.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Si.push(rt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Si))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let at=0;at<_.length;at++){e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let St=i.get(_[at]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,St,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[_])}}}function xe(T){return Math.min(n.maxSamples,T.samples)}function ot(T){let _=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ne(T){let _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Ut(T,_){let O=T.colorSpace,et=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Jn&&O!==zi&&(Qt.getTransfer(O)===se?(et!==Ee||J!==Re)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",O)),_}function zt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=tt,this.getTextureUnits=yt,this.setTextureUnits=bt,this.setTexture2D=gt,this.setTexture2DArray=wt,this.setTexture3D=It,this.setTextureCube=vt,this.rebindTextures=Mi,this.setupRenderTarget=bi,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=pi,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ot,this.dispose=W}function Jv(r,t){function e(i,n=zi){let s,a=Qt.getTransfer(n);if(i===Re)return r.UNSIGNED_BYTE;if(i===eo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===io)return r.UNSIGNED_SHORT_5_5_5_1;if(i===wc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ec)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===bc)return r.BYTE;if(i===Sc)return r.SHORT;if(i===Fs)return r.UNSIGNED_SHORT;if(i===to)return r.INT;if(i===hi)return r.UNSIGNED_INT;if(i===Ve)return r.FLOAT;if(i===ri)return r.HALF_FLOAT;if(i===Tc)return r.ALPHA;if(i===Ac)return r.RGB;if(i===Ee)return r.RGBA;if(i===Zi)return r.DEPTH_COMPONENT;if(i===en)return r.DEPTH_STENCIL;if(i===Os)return r.RED;if(i===no)return r.RED_INTEGER;if(i===nn)return r.RG;if(i===so)return r.RG_INTEGER;if(i===ro)return r.RGBA_INTEGER;if(i===Ar||i===Rr||i===Cr||i===Pr)if(a===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ar)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ar)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Cr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ao||i===oo||i===lo||i===co)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ao)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===co)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ho||i===uo||i===fo||i===po||i===mo||i===Ir||i===go)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ho||i===uo)return a===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===po)return s.COMPRESSED_R11_EAC;if(i===mo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ir)return s.COMPRESSED_RG11_EAC;if(i===go)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vo||i===xo||i===yo||i===_o||i===Mo||i===bo||i===So||i===wo||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===Po)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===vo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_o)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===So)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eo)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===To)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ao)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ro)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Co)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Po)return a===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Io||i===Lo||i===Do)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Io)return a===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Do)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===No||i===Uo||i===Lr||i===Fo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===No)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Uo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Kt({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Ji{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=typeof XRWebGLBinding<"u",m=new Zc,g={},y=e.getContextAttributes(),b=null,w=null,A=[],S=[],x=new _t,E=null,D=null,P=new Je;P.viewport=new te;let F=new Je;F.viewport=new te;let H=[P,F],N=new ja,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let gt=A[K];return gt===void 0&&(gt=new As,A[K]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(K){let gt=A[K];return gt===void 0&&(gt=new As,A[K]=gt),gt.getGripSpace()},this.getHand=function(K){let gt=A[K];return gt===void 0&&(gt=new As,A[K]=gt),gt.getHandSpace()};function Z(K){let gt=S.indexOf(K.inputSource);if(gt===-1)return;let wt=A[gt];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||a),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",Q);for(let K=0;K<A.length;K++){let gt=S[K];gt!==null&&(S[K]=null,A[K].disconnect(gt))}B=null,W=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(b),p=null,d=null,u=null,n=null,w=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",V),n.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,It=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?en:Zi,It=y.stencil?ns:hi);let Gt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Gt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new ye(d.textureWidth,d.textureHeight,{format:Ee,type:Re,depthTexture:new Ti(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new ye(p.framebufferWidth,p.framebufferHeight,{format:Ee,type:Re,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Zt.setContext(n),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let gt=0;gt<K.removed.length;gt++){let wt=K.removed[gt],It=S.indexOf(wt);It>=0&&(S[It]=null,A[It].disconnect(wt))}for(let gt=0;gt<K.added.length;gt++){let wt=K.added[gt],It=S.indexOf(wt);if(It===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=S.length){S.push(wt),It=Gt;break}else if(S[Gt]===null){S[Gt]=wt,It=Gt;break}if(It===-1)break}let vt=A[It];vt&&vt.connect(wt)}}function q(K,gt){gt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(gt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let gt=K.near,wt=K.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=F.near=P.near=gt,N.far=F.far=P.far=wt,(B!==N.near||W!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,W=N.far),N.layers.mask=K.layers.mask|6,P.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let It=K.parent,vt=N.cameras;q(N,It);for(let Gt=0;Gt<vt.length;Gt++)q(vt[Gt],It);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,N,It)};function tt(K,gt,wt){wt===null?K.matrix.copy(gt.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(gt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(gt.projectionMatrix),K.projectionMatrixInverse.copy(gt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ws*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(K){return g[K]};let yt=null;function bt(K,gt){if(h=gt.getViewerPose(c||a),f=gt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let It=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let Nt=0;Nt<wt.length;Nt++){let re=wt[Nt],me=null;if(p!==null)me=p.getViewport(re);else{let qe=u.getViewSubImage(d,re);me=qe.viewport,Nt===0&&(t.setRenderTargetTextures(w,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(w))}let Jt=H[Nt];Jt===void 0&&(Jt=new Je,Jt.layers.enable(Nt),Jt.viewport=new te,H[Nt]=Jt),Jt.matrix.fromArray(re.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(re.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(me.x,me.y,me.width,me.height),Nt===0&&(N.matrix.copy(Jt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(Jt)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Nt=u.getDepthInformation(wt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,n.renderState)}if(vt&&vt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Nt=0;Nt<wt.length;Nt++){let re=wt[Nt].camera;if(re){let me=g[re];me||(me=new mr,g[re]=me);let Jt=u.getCameraImage(re);me.sourceTexture=Jt}}}}for(let wt=0;wt<A.length;wt++){let It=S[wt],vt=A[wt];It!==null&&vt!==void 0&&vt.update(It,gt,c||a)}yt&&yt(K,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),f=null}let Zt=new pd;Zt.setAnimationLoop(bt),this.setAnimationLoop=function(K){yt=K},this.dispose=function(){}}},tx=new $t,wd=new Bt;wd.set(-1,0,0,0,1,0,0,0,1);function ex(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Oc(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,b,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),u(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,w)):g.isMeshMatcapMaterial?(s(m,g),f(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===si&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===si&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,w=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===si&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ix(r,t,e,i){let n={},s={};function a(y,b){let w=b.program;i.uniformBlockBinding(y,w,n[y.id])}function o(y,b){let w=n[y.id];w===void 0&&(f(y),w=l(y),n[y.id]=w,y.addEventListener("dispose",m));let A=b.program;i.updateUBOMapping(y,A);let S=t.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){let b=r.createBuffer(),w=y.__size,A=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,w,A),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(y){let b=n[y.id],w=y.uniforms,A=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let S=0,x=w.length;S<x;S++){let E=w[S];if(Array.isArray(E))for(let D=0,P=E.length;D<P;D++)h(E[D],S,D,A);else h(E,S,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,b,w,A){if(d(y,b,w,A)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let D=0;D<x.length;D++){let P=x[D],F=v(P,!0);u(P,y.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,y.__data)}}function u(y,b,w){typeof y=="number"||typeof y=="boolean"?b[w]=y:y.isMatrix3?(b[w]=y.elements[0],b[w+1]=y.elements[1],b[w+2]=y.elements[2],b[w+3]=0,b[w+4]=y.elements[3],b[w+5]=y.elements[4],b[w+6]=y.elements[5],b[w+7]=0,b[w+8]=y.elements[6],b[w+9]=y.elements[7],b[w+10]=y.elements[8],b[w+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-w),w):y.toArray(b,w)}function d(y,b,w,A){let S=y.value,x=b+"_"+w;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let E=A[x],D=!1;for(let P=0;P<S.length;P++)p(S[P],E,P)===!0&&(D=!0);return D}return p(S,A,x)}function p(y,b,w){if(b[w]===void 0)return typeof y=="number"||typeof y=="boolean"?b[w]=y:ArrayBuffer.isView(y)?b[w]=y.slice():b[w]=y.clone(),!0;{let A=b[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return b[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function f(y){let b=y.uniforms,w=0,A=16;for(let x=0,E=b.length;x<E;x++){let D=Array.isArray(b[x])?b[x]:[b[x]];for(let P=0,F=D.length;P<F;P++){let H=D[P],N=Array.isArray(H.value)?H.value:[H.value],B=Array.isArray(b[x])||Array.isArray(H.value),W=w;for(let V=0,Q=N.length;V<Q;V++){let q=N[V],tt=v(q,B),yt=w%A,bt=yt%tt.boundary,Zt=yt+bt;w+=bt,Zt!==0&&A-Zt<tt.storage&&(w+=A-Zt),V===0&&(W=w),w+=tt.storage}let Z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Z((w-W)/Float32Array.BYTES_PER_ELEMENT),H.__offset=W}}let S=w%A;return S>0&&(w+=A-S),y.__size=w,y.__cache={},this}function v(y,b){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){let b=y.target;b.removeEventListener("dispose",m),r.deleteBuffer(n[b.id]),delete n[b.id],delete s[b.id]}function g(){for(let y in n)r.deleteBuffer(n[y]);n={},s={}}return{bind:a,update:o,dispose:g}}var nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sn=null;function sx(){return sn===null&&(sn=new ci(nx,16,16,nn,ri),sn.name="DFG_LUT",sn.minFilter=le,sn.magFilter=le,sn.wrapS=Yi,sn.wrapT=Yi,sn.generateMipmaps=!1,sn.needsUpdate=!0),sn}var Vo=class{constructor(t={}){let{canvas:e=Bu(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Re}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let v=p,m=new Set([ro,so,no]),g=new Set([Re,hi,Fs,ns,eo,io]),y=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],E=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,H=null,N=null,B=null,W=null;this._outputColorSpace=ei;let Z=0,V=0,Q=null,q=-1,tt=null,yt=new te,bt=new te,Zt=null,K=new kt(0),gt=0,wt=e.width,It=e.height,vt=1,Gt=null,Pe=null,Nt=new te(0,0,wt,It),re=new te(0,0,wt,It),me=!1,Jt=new ts,qe=new La,be=!1,_i=!1,ge=new $t,Pi=new R,Xe=new te,pi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mi=!1;function bi(){return Q===null?vt:1}let L=i;function Si(M,I){return e.getContext(M,I)}let ve,xe,ot,Ne,Ut,zt,T,_,O,et,J,rt,lt,$,Y,at,St,C,X,it,st,ut,dt;try{let M={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),L===null){let I="webgl2";if(L=Si(I,M),L===null)throw Si(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(M){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Lt("WebGLRenderer: "+M.message),M}function Ft(){ve=new m0(L),ve.init(),st=new Jv(L,ve),xe=new s0(L,ve,t,st),ot=new Kv(L,ve),xe.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),N=L.createFramebuffer(),B=L.createFramebuffer(),W=L.createFramebuffer(),Ne=new x0(L),Ut=new Uv,zt=new Zv(L,ve,ot,Ut,xe,st,Ne),T=new p0(P),_=new vp(L),ut=new i0(L,_),O=new g0(L,_,Ne,ut),et=new _0(L,O,_,ut,Ne),C=new y0(L,xe,zt),Y=new r0(Ut),J=new Nv(P,T,ve,xe,ut,Y),rt=new ex(P,Ut),lt=new Ov,$=new Vv(ve),St=new e0(P,T,ot,et,f,l),at=new Yv(P,et,xe),dt=new ix(L,Ne,xe,ot),X=new n0(L,ve,Ne),it=new v0(L,ve,Ne),Ne.programs=J.programs,P.capabilities=xe,P.extensions=ve,P.properties=Ut,P.renderLists=lt,P.shadowMap=at,P.state=ot,P.info=Ne}v!==Re&&(D=new b0(v,e.width,e.height,o,n,s));let nt=new Jc(P,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=ve.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ve.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(M){M===void 0||M===vt||(vt=M,this.setSize(wt,It,!1))},this.getSize=function(M){return M.set(wt,It)},this.setSize=function(M,I,G=!0){if(nt.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=M,It=I,e.width=Math.floor(M*vt),e.height=Math.floor(I*vt),G===!0&&(e.style.width=M+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(wt*vt,It*vt).floor()},this.setDrawingBufferSize=function(M,I,G){wt=M,It=I,vt=G,e.width=Math.floor(M*G),e.height=Math.floor(I*G),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(v===Re){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(yt)},this.getViewport=function(M){return M.copy(Nt)},this.setViewport=function(M,I,G,k){M.isVector4?Nt.set(M.x,M.y,M.z,M.w):Nt.set(M,I,G,k),ot.viewport(yt.copy(Nt).multiplyScalar(bi()).round())},this.getScissor=function(M){return M.copy(re)},this.setScissor=function(M,I,G,k){M.isVector4?re.set(M.x,M.y,M.z,M.w):re.set(M,I,G,k),ot.scissor(bt.copy(re).multiplyScalar(bi()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(M){ot.setScissorTest(me=M)},this.setOpaqueSort=function(M){Gt=M},this.setTransparentSort=function(M){Pe=M},this.getClearColor=function(M){return M.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,G=!0){let k=0;if(M){let z=!1;if(Q!==null){let ct=Q.texture.format;z=m.has(ct)}if(z){let ct=Q.texture.type,Et=g.has(ct),ht=St.getClearColor(),xt=St.getClearAlpha(),Ct=ht.r,Ot=ht.g,jt=ht.b;Et?(y[0]=Ct,y[1]=Ot,y[2]=jt,y[3]=xt,L.clearBufferuiv(L.COLOR,0,y)):(b[0]=Ct,b[1]=Ot,b[2]=jt,b[3]=xt,L.clearBufferiv(L.COLOR,0,b))}else k|=L.COLOR_BUFFER_BIT}I&&(k|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(k|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&L.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),H=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),D!==null&&D.dispose(),St.dispose(),lt.dispose(),$.dispose(),zt.dispose(),Ut.dispose(),T.dispose(),et.dispose(),O.dispose(),ut.dispose(),dt.dispose(),J.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",ph),nt.removeEventListener("sessionend",mh),Vn.stop()};function Vt(M){M.preventDefault(),lr("WebGLRenderer: Context Lost."),F=!0}function Rt(){lr("WebGLRenderer: Context Restored."),F=!1;let M=Ne.autoReset,I=at.enabled,G=at.autoUpdate,k=at.needsUpdate,z=at.type;Ft(),Ne.autoReset=M,at.enabled=I,at.autoUpdate=G,at.needsUpdate=k,at.type=z}function ft(M){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Wt(M){let I=M.target;I.removeEventListener("dispose",Wt),Ie(I)}function Ie(M){Ii(M),Ut.remove(M)}function Ii(M){let I=Ut.get(M).programs;I!==void 0&&(I.forEach(function(G){J.releaseProgram(G)}),(M.isShaderMaterial||M.isNodeMaterial)&&J.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,G,k,z,ct){I===null&&(I=pi);let Et=z.isMesh&&z.matrixWorld.determinantAffine()<0,ht=sf(M,I,G,k,z);ot.setMaterial(k,Et);let xt=G.index,Ct=1;if(k.wireframe===!0){if(xt=O.getWireframeAttribute(G),xt===void 0)return;Ct=2}let Ot=G.drawRange,jt=G.attributes.position,At=Ot.start*Ct,Yt=(Ot.start+Ot.count)*Ct;ct!==null&&(At=Math.max(At,ct.start*Ct),Yt=Math.min(Yt,(ct.start+ct.count)*Ct)),xt!==null?(At=Math.max(At,0),Yt=Math.min(Yt,xt.count)):jt!=null&&(At=Math.max(At,0),Yt=Math.min(Yt,jt.count));let Se=Yt-At;if(Se<0||Se===1/0)return;ut.setup(z,k,ht,G,xt);let ue,oe=X;if(xt!==null&&(ue=_.get(xt),oe=it,oe.setIndex(ue)),z.isMesh)k.wireframe===!0?(ot.setLineWidth(k.wireframeLinewidth*bi()),oe.setMode(L.LINES)):oe.setMode(L.TRIANGLES);else if(z.isLine){let $e=k.linewidth;$e===void 0&&($e=1),ot.setLineWidth($e*bi()),z.isLineSegments?oe.setMode(L.LINES):z.isLineLoop?oe.setMode(L.LINE_LOOP):oe.setMode(L.LINE_STRIP)}else z.isPoints?oe.setMode(L.POINTS):z.isSprite&&oe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let $e=z._multiDrawStarts,Tt=z._multiDrawCounts,Qe=z._multiDrawCount,ne=xt?_.get(xt).bytesPerElement:1,Wn=Ut.get(k).currentProgram.getUniforms();for(let Ye=0;Ye<Qe;Ye++)Wn.setValue(L,"_gl_DrawID",Ye),oe.render($e[Ye]/ne,Tt[Ye])}else if(z.isInstancedMesh)oe.renderInstances(At,Se,z.count);else if(G.isInstancedBufferGeometry){let $e=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Tt=Math.min(G.instanceCount,$e);oe.renderInstances(At,Se,Tt)}else oe.render(At,Se)};function fh(M,I,G,k){H!==null&&M.isNodeMaterial&&H.setObject(k,M),be===!0&&Y.setState(M,G,!1),M.transparent===!0&&M.side===Ae&&M.forceSinglePass===!1?(M.side=si,M.needsUpdate=!0,$s(M,I,k),M.side=tn,M.needsUpdate=!0,$s(M,I,k),M.side=Ae):$s(M,I,k)}this.compile=function(M,I,G=null){G===null&&(G=M),H!==null&&H.renderStart(M,I,G),S=$.get(G),S.init(I),E.push(S),G.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),M!==G&&M.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),_i=this.localClippingEnabled,be=Y.init(this.clippingPlanes,_i),be===!0&&Y.setGlobalState(this.clippingPlanes,I),H!==null&&at.render(S.state.shadowsArray,G,I);let k=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ct=z.material;if(ct)if(Array.isArray(ct))for(let Et=0;Et<ct.length;Et++){let ht=ct[Et];fh(ht,G,I,z),k.add(ht)}else fh(ct,G,I,z),k.add(ct)}),S=E.pop(),H!==null&&H.renderEnd(),k},this.compileAsync=function(M,I,G=null){let k=this.compile(M,I,G);return new Promise(z=>{function ct(){if(k.forEach(function(Et){let xt=Ut.get(Et).currentProgram;(xt===void 0||xt.isReady())&&k.delete(Et)}),k.size===0){z(M);return}setTimeout(ct,10)}ve.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Cl=null;function ef(M){Cl&&Cl(M)}function ph(){Vn.stop()}function mh(){Vn.start()}let Vn=new pd;Vn.setAnimationLoop(ef),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(M){Cl=M,nt.setAnimationLoop(M),M===null?Vn.stop():Vn.start()},nt.addEventListener("sessionstart",ph),nt.addEventListener("sessionend",mh),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(M,I);let G=nt.enabled===!0&&nt.isPresenting===!0,k=D!==null&&(Q===null||G)&&D.begin(P,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(I),I=nt.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,I,Q),S=$.get(M,E.length),S.init(I),S.state.textureUnits=zt.getTextureUnits(),E.push(S),ge.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?qe.setFromArrayCamera(I):Jt.setFromProjectionMatrix(ge,Ei,I.reversedDepth),_i=this.localClippingEnabled,be=Y.init(this.clippingPlanes,_i),A=lt.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Et=P.xr.getDepthSensingMesh();Et!==null&&Pl(Et,I,-1/0,P.sortObjects)}Pl(M,I,0,P.sortObjects),A.finish(),H!==null&&H.updateLights(S.state.lightsArray),P.sortObjects===!0&&A.sort(Gt,Pe),Mi=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Mi&&St.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),be===!0&&Y.beginShadows();let z=S.state.shadowsArray;if(at.render(z,M,I),be===!0&&Y.endShadows(),(k&&D.hasRenderPass())===!1){let Et=A.opaque,ht=A.transmissive;if(S.setupLights(),I.isArrayCamera){let xt=I.cameras;if(ht.length>0)for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++){let jt=xt[Ct];vh(Et,ht,M,jt)}Mi&&St.render(M);for(let Ct=0,Ot=xt.length;Ct<Ot;Ct++){let jt=xt[Ct];gh(A,M,jt,jt.viewport)}}else ht.length>0&&vh(Et,ht,M,I),Mi&&St.render(M),gh(A,M,I)}Q!==null&&V===0&&(zt.updateMultisampleRenderTarget(Q),zt.updateRenderTargetMipmap(Q)),k&&D.end(P),M.isScene===!0&&M.onAfterRender(P,M,I),ut.resetDefaultState(),q=-1,tt=null,E.pop(),E.length>0?(S=E[E.length-1],zt.setTextureUnits(S.state.textureUnits),be===!0&&Y.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,H!==null&&H.renderEnd()};function Pl(M,I,G,k){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Et=I.isArrayCamera?qe:Jt;if(!M.frustumCulled||M.intersectsFrustum(Et)){k&&Xe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ge);let ht=et.update(M),xt=M.material;xt.visible&&A.push(M,ht,xt,G,Xe.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){let Et=I.isArrayCamera?qe:Jt;if(!M.frustumCulled||M.intersectsFrustum(Et)){let ht=et.update(M),xt=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Xe.copy(M.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Xe.copy(ht.boundingSphere.center)),Xe.applyMatrix4(M.matrixWorld).applyMatrix4(ge)),Array.isArray(xt)){let Ct=ht.groups;for(let Ot=0,jt=Ct.length;Ot<jt;Ot++){let At=Ct[Ot],Yt=xt[At.materialIndex];Yt&&Yt.visible&&A.push(M,ht,Yt,G,Xe.z,At,I)}}else xt.visible&&A.push(M,ht,xt,G,Xe.z,null,I)}}}let ct=M.children;for(let Et=0,ht=ct.length;Et<ht;Et++)Pl(ct[Et],I,G,k)}function gh(M,I,G,k){let{opaque:z,transmissive:ct,transparent:Et}=M;S.setupLightsView(G),be===!0&&Y.setGlobalState(P.clippingPlanes,G),k&&ot.viewport(yt.copy(k)),z.length>0&&Br(z,I,G),ct.length>0&&Br(ct,I,G),Et.length>0&&Br(Et,I,G),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function vh(M,I,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let At=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new ye(1,1,{generateMipmaps:!0,type:At?ri:Re,minFilter:Bi,samples:Math.max(4,xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ct=S.state.transmissionRenderTarget[k.id],Et=k.viewport||yt;ct.setSize(Et.z*P.transmissionResolutionScale,Et.w*P.transmissionResolutionScale);let ht=P.getRenderTarget(),xt=P.getActiveCubeFace(),Ct=P.getActiveMipmapLevel();P.setRenderTarget(ct),P.getClearColor(K),gt=P.getClearAlpha(),gt<1&&P.setClearColor(16777215,.5),P.clear(),Mi&&St.render(G);let Ot=P.toneMapping;P.toneMapping=Ri;let jt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),be===!0&&Y.setGlobalState(P.clippingPlanes,k),Br(M,G,k),zt.updateMultisampleRenderTarget(ct),zt.updateRenderTargetMipmap(ct),ve.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Yt=0,Se=I.length;Yt<Se;Yt++){let ue=I[Yt],{object:oe,geometry:$e,material:Tt,group:Qe}=ue;if(Tt.side===Ae&&oe.layers.test(k.layers)){let ne=Tt.side;Tt.side=si,Tt.needsUpdate=!0,xh(oe,G,k,$e,Tt,Qe),Tt.side=ne,Tt.needsUpdate=!0,At=!0}}At===!0&&(zt.updateMultisampleRenderTarget(ct),zt.updateRenderTargetMipmap(ct))}P.setRenderTarget(ht,xt,Ct),P.setClearColor(K,gt),jt!==void 0&&(k.viewport=jt),P.toneMapping=Ot}function Br(M,I,G){let k=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ct=M.length;z<ct;z++){let Et=M[z],{object:ht,geometry:xt,group:Ct}=Et,Ot=Et.material;Ot.allowOverride===!0&&k!==null&&(Ot=k),ht.layers.test(G.layers)&&xh(ht,I,G,xt,Ot,Ct)}}function xh(M,I,G,k,z,ct){H!==null&&z.isNodeMaterial&&H.setObject(M,z),M.onBeforeRender(P,I,G,k,z,ct),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(P,I,G,k,M,ct),z.transparent===!0&&z.side===Ae&&z.forceSinglePass===!1?(z.side=si,z.needsUpdate=!0,P.renderBufferDirect(G,I,k,z,M,ct),z.side=tn,z.needsUpdate=!0,P.renderBufferDirect(G,I,k,z,M,ct),z.side=Ae):P.renderBufferDirect(G,I,k,z,M,ct),M.onAfterRender(P,I,G,k,z,ct)}function yh(M){let I=0;for(let G of M)G.texture!==null&&I++;return I}function $s(M,I,G){I.isScene!==!0&&(I=pi);let k=Ut.get(M),z=S.state.lights,ct=S.state.shadowsArray,Et=z.state.version,ht=J.getParameters(M,z.state,ct,I,G,S.state.lightProbeGridArray),xt=J.getProgramCacheKey(ht),Ct=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;let Ot=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=T.get(M.envMap||k.environment,Ot),k.envMapRotation=k.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Ct===void 0&&(M.addEventListener("dispose",Wt),Ct=new Map,k.programs=Ct,k.programVariants=new Map);let jt=Ct.get(xt);if(jt!==void 0){if(k.currentProgram===jt&&k.lightsStateVersion===Et)return Mh(M,ht),jt}else ht.uniforms=J.getUniforms(M),H!==null&&M.isNodeMaterial&&H.build(M,G,ht),M.onBeforeCompile(ht,P),jt=J.acquireProgram(ht,xt),Ct.set(xt,jt),k.uniforms=ht.uniforms;let At=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=Y.uniform),Mh(M,ht),k.needsLights=af(M),k.lightsStateVersion=Et,k.needsLights&&(At.ambientLightColor.value=z.state.ambient,At.sunLights.value=z.state.sun,At.sunLightShadows.value=z.state.sunShadow,At.directionalLights.value=z.state.directional,At.directionalLightShadows.value=z.state.directionalShadow,At.spotLights.value=z.state.spot,At.spotLightShadows.value=z.state.spotShadow,At.rectAreaLights.value=z.state.rectArea,At.ltc_1.value=z.state.rectAreaLTC1,At.ltc_2.value=z.state.rectAreaLTC2,At.pointLights.value=z.state.point,At.pointLightShadows.value=z.state.pointShadow,At.hemisphereLights.value=z.state.hemi,At.sunShadowMatrix.value=z.state.sunShadowMatrix,At.sunShadowCascade.value=z.state.sunShadowCascade,At.directionalShadowMatrix.value=z.state.directionalShadowMatrix,At.spotLightMatrix.value=z.state.spotLightMatrix,At.spotLightMap.value=z.state.spotLightMap,At.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=yh(S.state.lightProbeGridArray),k.currentProgram=jt,k.uniformsList=null,jt}function nf(M,I,G,k,z){let ct=Ut.get(M),Et=ct.currentProgram.id+","+k+","+z,ht=ct.programVariants.get(Et);return ht===void 0?(ht=$s(M,I,G),ct.programVariants.set(Et,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=k,ct.toneMapping=z),ht}function _h(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=ks.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function Mh(M,I){let G=Ut.get(M);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function sf(M,I,G,k,z){I.isScene!==!0&&(I=pi),zt.resetTextureUnits();let ct=I.fog,Et=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,ht=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qt.workingColorSpace,xt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ct=T.get(k.envMap||Et,xt),Ot=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,jt=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),At=!!G.morphAttributes.position,Yt=!!G.morphAttributes.normal,Se=!!G.morphAttributes.color,ue=Ri;k.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ue=P.toneMapping);let oe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$e=oe!==void 0?oe.length:0,Tt=Ut.get(k),Qe=S.state.lights;if(be===!0&&(_i===!0||M!==tt)){let fe=M===tt&&k.id===q;Y.setState(k,M,fe)}let ne=!1,Wn=!1;k.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Qe.state.version||z.isBatchedMesh&&Tt.batching===!1||!z.isBatchedMesh&&Tt.batching===!0||z.isBatchedMesh&&Tt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Tt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Tt.instancing===!1||!z.isInstancedMesh&&Tt.instancing===!0||z.isSkinnedMesh&&Tt.skinning===!1||!z.isSkinnedMesh&&Tt.skinning===!0||z.isInstancedMesh&&Tt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Tt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Tt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Tt.instancingMorph===!1&&z.morphTexture!==null||Tt.envMap!==Ct||k.fog===!0&&Tt.fog!==ct||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Y.numPlanes||Tt.numIntersection!==Y.numIntersection)||Tt.vertexAlphas!==Ot||Tt.vertexTangents!==jt||Tt.morphTargets!==At||Tt.morphNormals!==Yt||Tt.morphColors!==Se||Tt.morphTargetsCount!==$e||Tt.numLightProbeGrids!==yh(S.state.lightProbeGridArray)?ne=!0:(Tt.outputColorSpace!==ht||Tt.toneMapping!==ue)&&(Wn=!0):(ne=!0,Tt.__version=k.version);let Ye=Tt.currentProgram;(ne===!0||Wn===!0)&&(Ye=Wn===!0?nf(k,I,z,ht,ue):$s(k,I,z),H&&k.isNodeMaterial&&H.onUpdateProgram(k,Ye,Tt));let zr=!1,Mn=!1,qn=!1,ie=Ye.getUniforms(),ze=Tt.uniforms;if(ot.useProgram(Ye.program)&&(zr=!0,Mn=!0,qn=!0),k.id!==q&&(q=k.id,Mn=!0),zr||tt!==M){ot.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ie.setValue(L,"projectionMatrix",M.projectionMatrix),ie.setValue(L,"viewMatrix",M.matrixWorldInverse);let Ue=ie.map.cameraPosition;Ue!==void 0&&Ue.setValue(L,Pi.setFromMatrixPosition(M.matrixWorld)),xe.logarithmicDepthBuffer&&ie.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ie.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,Mn=!0,qn=!0)}if(Tt.needsLights&&(Qe.state.sunShadowMap.length>0&&ie.setValue(L,"sunShadowMap",Qe.state.sunShadowMap,zt),Qe.state.directionalShadowMap.length>0&&ie.setValue(L,"directionalShadowMap",Qe.state.directionalShadowMap,zt),Qe.state.spotShadowMap.length>0&&ie.setValue(L,"spotShadowMap",Qe.state.spotShadowMap,zt),Qe.state.pointShadowMap.length>0&&ie.setValue(L,"pointShadowMap",Qe.state.pointShadowMap,zt)),z.isSkinnedMesh){ie.setOptional(L,z,"bindMatrix"),ie.setOptional(L,z,"bindMatrixInverse");let fe=z.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),ie.setValue(L,"boneTexture",fe.boneTexture,zt))}z.isBatchedMesh&&(ie.setOptional(L,z,"batchingTexture"),ie.setValue(L,"batchingTexture",z._matricesTexture,zt),ie.setOptional(L,z,"batchingIdTexture"),ie.setValue(L,"batchingIdTexture",z._indirectTexture,zt),ie.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&ie.setValue(L,"batchingColorTexture",z._colorsTexture,zt));let Li=G.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&C.update(z,G,Ye),(Mn||Tt.receiveShadow!==z.receiveShadow)&&(Tt.receiveShadow=z.receiveShadow,ie.setValue(L,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(ze.envMapIntensity.value=I.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=sx()),Mn){if(ie.setValue(L,"toneMappingExposure",P.toneMappingExposure),Tt.needsLights&&rf(ze,qn),ct&&k.fog===!0&&rt.refreshFogUniforms(ze,ct),rt.refreshMaterialUniforms(ze,k,vt,It,S.state.transmissionRenderTarget[M.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let fe=w,Ue=0;for(let qi of S.state.lightProbeGridArray)qi.texture!==null&&(fe.textures[Ue]=qi.texture,fe.min[Ue]=qi.boundingBox.min,fe.max[Ue]=qi.boundingBox.max,fe.resolution[Ue]=qi.resolution,fe.intensity[Ue]=qi.intensity,Ue++);for(let qi in fe)fe[qi].length=Ue;ze.probesSH.value=fe.textures,ze.probesMin.value=fe.min,ze.probesMax.value=fe.max,ze.probesResolution.value=fe.resolution,ze.probesIntensity.value=fe.intensity}ks.upload(L,_h(Tt),ze,zt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ks.upload(L,_h(Tt),ze,zt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ie.setValue(L,"center",z.center),ie.setValue(L,"modelViewMatrix",z.modelViewMatrix),ie.setValue(L,"normalMatrix",z.normalMatrix),ie.setValue(L,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){let fe=k.uniformsGroups;for(let Ue=0,qi=fe.length;Ue<qi;Ue++){let Sh=fe[Ue];dt.update(Sh,Ye),dt.bind(Sh,Ye)}}return Ye}function rf(M,I){M.ambientLightColor.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function af(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,I,G){let k=Ut.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ut.get(M.texture).__webglTexture=I,Ut.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:G,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let G=Ut.get(M);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,G=0){Q=M,Z=I,V=G;let k=null,z=!1,ct=!1;if(M){let ht=Ut.get(M);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(L.FRAMEBUFFER,ht.__webglFramebuffer),yt.copy(M.viewport),bt.copy(M.scissor),Zt=M.scissorTest,ot.viewport(yt),ot.scissor(bt),ot.setScissorTest(Zt),q=-1;return}else if(ht.__webglFramebuffer===void 0)zt.setupRenderTarget(M);else if(ht.__hasExternalTextures)zt.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ot=M.depthTexture;if(ht.__boundDepthTexture!==Ot){if(Ot!==null&&Ut.has(Ot)&&(M.width!==Ot.image.width||M.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(M)}}let xt=M.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ct=!0);let Ct=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ct[I])?k=Ct[I][G]:k=Ct[I],z=!0):M.samples>0&&zt.useMultisampledRTT(M)===!1?k=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(Ct)?k=Ct[G]:k=Ct,yt.copy(M.viewport),bt.copy(M.scissor),Zt=M.scissorTest}else yt.copy(Nt).multiplyScalar(vt).round(),bt.copy(re).multiplyScalar(vt).round(),Zt=me;if(G!==0&&(k=N),ot.bindFramebuffer(L.FRAMEBUFFER,k)&&ot.drawBuffers(M,k),ot.viewport(yt),ot.scissor(bt),ot.setScissorTest(Zt),z){let ht=Ut.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,ht.__webglTexture,G)}else if(ct){let ht=I;for(let xt=0;xt<M.textures.length;xt++){let Ct=Ut.get(M.textures[xt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,G,ht)}}else if(M!==null&&G!==0){let ht=Ut.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ht.__webglTexture,G)}q=-1};function bh(M){let I=Ut.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=xe.textureFormatReadable(M.format),I.__typeReadable=xe.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,G,k,z,ct,Et,ht=0){if(!(M&&M.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(xt=xt[Et]),Array.isArray(xt)&&(xt=xt[0]),xt){let Ct=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,xt);try{let Ot=M.textures[ht],jt=Ot.format,At=Ot.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Yt=bh(Ot);if(Yt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-k&&G>=0&&G<=M.height-z&&L.readPixels(I,G,k,z,st.convert(jt),st.convert(At),ct)}finally{ot.bindFramebuffer(L.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(M,I,G,k,z,ct,Et,ht=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Et!==void 0&&(xt=xt[Et]),Array.isArray(xt)&&(xt=xt[0]),xt)if(I>=0&&I<=M.width-k&&G>=0&&G<=M.height-z){let Ct=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,xt);let Ot=M.textures[ht],jt=Ot.format,At=Ot.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Yt=bh(Ot);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Se),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(I,G,k,z,st.convert(jt),st.convert(At),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(L.READ_FRAMEBUFFER,Ct);let ue=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Hu(L,ue,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Se),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Se),L.deleteSync(ue),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,G=0){let k=Math.pow(2,-G),z=Math.floor(M.image.width*k),ct=Math.floor(M.image.height*k),Et=I!==null?I.x:0,ht=I!==null?I.y:0;zt.setTexture2D(M,0),ot.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,Et,ht,z,ct),ot.unbindTexture()},this.copyTextureToTexture=function(M,I,G=null,k=null,z=0,ct=0){let Et,ht,xt,Ct,Ot,jt,At,Yt,Se,ue=M.isCompressedTexture?M.mipmaps[ct]:M.image;if(G!==null)Et=G.max.x-G.min.x,ht=G.max.y-G.min.y,xt=G.isBox3?G.max.z-G.min.z:1,Ct=G.min.x,Ot=G.min.y,jt=G.isBox3?G.min.z:0;else{let ie=Math.pow(2,-z);Et=Math.floor(M.width*ie),ht=Math.floor(M.height*ie),M.isDataArrayTexture?xt=ue.depth:M.isData3DTexture?xt=Math.floor(ue.depth*ie):xt=1,Ct=0,Ot=0,jt=0}k!==null?(At=k.x,Yt=k.y,Se=k.z):(At=0,Yt=0,Se=0);let oe=st.convert(I.format),$e=st.convert(I.type),Tt;I.isData3DTexture?(zt.setTexture3D(I,0),Tt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(zt.setTexture2DArray(I,0),Tt=L.TEXTURE_2D_ARRAY):(zt.setTexture2D(I,0),Tt=L.TEXTURE_2D),ot.activeTexture(L.TEXTURE0),ot.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),ot.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ot.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Qe=ot.getParameter(L.UNPACK_ROW_LENGTH),ne=ot.getParameter(L.UNPACK_IMAGE_HEIGHT),Wn=ot.getParameter(L.UNPACK_SKIP_PIXELS),Ye=ot.getParameter(L.UNPACK_SKIP_ROWS),zr=ot.getParameter(L.UNPACK_SKIP_IMAGES);ot.pixelStorei(L.UNPACK_ROW_LENGTH,ue.width),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue.height),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,jt);let Mn=M.isDataArrayTexture||M.isData3DTexture,qn=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let ie=Ut.get(M),ze=Ut.get(I),Li=Ut.get(ie.__renderTarget),fe=Ut.get(ze.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,Li.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ue=0;Ue<xt;Ue++)Mn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(M).__webglTexture,z,jt+Ue),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(I).__webglTexture,ct,Se+Ue)),L.blitFramebuffer(Ct,Ot,Ct+Et,Ot+ht,At,Yt,At+Et,Yt+ht,L.DEPTH_BUFFER_BIT,L.NEAREST);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Ut.has(M)){let ie=Ut.get(M),ze=Ut.get(I);ot.bindFramebuffer(L.READ_FRAMEBUFFER,B),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let Li=0;Li<xt;Li++)Mn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ie.__webglTexture,z,jt+Li):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ie.__webglTexture,z),qn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ze.__webglTexture,ct,Se+Li):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ze.__webglTexture,ct),z!==0?L.blitFramebuffer(Ct,Ot,Ct+Et,Ot+ht,At,Yt,At+Et,Yt+ht,L.COLOR_BUFFER_BIT,L.NEAREST):qn?L.copyTexSubImage3D(Tt,ct,At,Yt,Se+Li,Ct,Ot,Et,ht):L.copyTexSubImage2D(Tt,ct,At,Yt,Ct,Ot,Et,ht);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else qn?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Tt,ct,At,Yt,Se,Et,ht,xt,oe,$e,ue.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,ct,At,Yt,Se,ue.width,ue.height,xt,oe,ue.data):L.texSubImage3D(Tt,ct,At,Yt,Se,Et,ht,xt,oe,$e,ue):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,At,Yt,Et,ht,oe,$e,ue.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,At,Yt,ue.width,ue.height,oe,ue.data):L.texSubImage2D(L.TEXTURE_2D,ct,At,Yt,Et,ht,oe,$e,ue);ot.pixelStorei(L.UNPACK_ROW_LENGTH,Qe),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ne),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,Wn),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,zr),ct===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(Tt),ot.unbindTexture()},this.initRenderTarget=function(M){Ut.get(M).__webglFramebuffer===void 0&&zt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?zt.setTextureCube(M,0):M.isData3DTexture?zt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?zt.setTexture2DArray(M,0):zt.setTexture2D(M,0),ot.unbindTexture()},this.resetState=function(){Z=0,V=0,Q=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Ed=160,rx=`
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
}`,ax=`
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
}`,Xo=class{constructor(t,e,i){this.renderer=t,this.tile=e,this.uniforms={uFieldA:{value:null},uFieldB:{value:null},uField:{value:new te},uSlices:{value:new R(.9,4.2,9)}},this.data=new Float32Array(Ed*3*8);let n=new ni;n.setAttribute("position",new Pt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.buffer=new Mr(this.data,8),this.buffer.setUsage(Hi),n.setAttribute("aPos",new Rs(this.buffer,4,0)),n.setAttribute("aColor",new Rs(this.buffer,4,4)),this.material=new Cn({glslVersion:ee,vertexShader:"precision highp float;"+rx,fragmentShader:ax,uniforms:{uField:this.uniforms.uField,uSlices:this.uniforms.uSlices,uHeights:{value:null},uHeightMap:{value:new te},uSteps:{value:i.fieldSteps}},blending:Us,blendSrc:Nn,blendDst:Nn,blendEquation:xn,depthTest:!1,depthWrite:!1,side:Ae,transparent:!0}),this.mesh=new Ht(n,this.material),this.mesh.frustumCulled=!1,this.scene=new An,this.scene.add(this.mesh),this.camera=new vn,this.count=0,this.texels=i.fieldTexels}fit({texture:t,x:e,z:i,wide:n,tall:s}){let a=this.tile;this.uniforms.uField.value.set(e,i,1/n,1/s),this.material.uniforms.uHeights.value=t,this.material.uniforms.uHeightMap.value.set(e,i,1/n,1/s),this.target?.dispose(),this.target=new ye(Math.round(n/a*this.texels),Math.round(s/a*this.texels)*3,{count:2,type:ri,format:Ee,minFilter:le,magFilter:le,depthBuffer:!1}),this.uniforms.uFieldA.value=this.target.textures[0],this.uniforms.uFieldB.value=this.target.textures[1]}begin(){this.count=0}add(t,e,i,n,s,a,o,l=3){if(!(this.count>=Ed||s+a+o<.004)){for(let c=0;c<3;c++){let h=(this.count*3+c)*8,u=this.data;u[h]=t,u[h+1]=e,u[h+2]=i,u[h+3]=n,u[h+4]=s,u[h+5]=a,u[h+6]=o,u[h+7]=l}this.count++}}render(){let t=this.renderer,e=t.getRenderTarget(),i=t.autoClear;this.mesh.geometry.instanceCount=this.count*3,this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*24),this.buffer.needsUpdate=!0,t.setRenderTarget(this.target),t.setClearColor(0,0),t.autoClear=!0,t.render(this.scene,this.camera),t.autoClear=i,t.setRenderTarget(e)}};var Ce=`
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
`,Te=`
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
`,ai=`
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
`,On=`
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
`,Or=`
uniform mediump sampler2DArray uAlbedo, uNormal;
`;var Be=6,Td={low:{name:"low",scale:.8,maxPixels:1e6,msaa:0,mirror:.34,fieldTexels:3,fieldSteps:6,fogSteps:0,bloom:4,rain:500,shadow:1024,ao:!1,folkDetail:0},medium:{name:"medium",scale:1,maxPixels:21e5,msaa:2,mirror:.5,fieldTexels:4,fieldSteps:9,fogSteps:10,bloom:5,rain:1400,shadow:2048,ao:!1,folkDetail:1},high:{name:"high",scale:1.5,maxPixels:46e5,msaa:4,mirror:.6,fieldTexels:5,fieldSteps:12,fogSteps:18,bloom:6,rain:2600,shadow:4096,ao:!0,folkDetail:1}},ox="in vec3 position; out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Hs={type:ri,format:Ee,minFilter:le,magFilter:le,depthBuffer:!1},$o=class{constructor(t,e){let i=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!1});if(!i)throw new Error("webgl2");this.renderer=new Vo({canvas:t,context:i,antialias:!1}),this.renderer.outputColorSpace=Jn,this.renderer.toneMapping=Ri,this.renderer.autoClear=!0,this.renderer.info.autoReset=!1,this.floatTargets=!!i.getExtension("EXT_color_buffer_float")||!!i.getExtension("EXT_color_buffer_half_float"),this.canvas=t,this.scene=new An,this.scene.matrixWorldAutoUpdate=!0,this.camera=new Je(34,1,.3,420),this.mirrorCamera=new Je,this.shadowCamera=new Is(-60,60,60,-60,1,260),this.tier=e,this.field=new Xo(this.renderer,Be,e),this.shared={...this.field.uniforms,uTime:{value:0},uRain:{value:.25},uWet:{value:1},uSunDir:{value:new R(-.4,.8,.3).normalize()},uSunColor:{value:new kt(.2,.19,.36)},uAwake:{value:0},uSkyUp:{value:new kt(.13,.095,.22)},uSkyDown:{value:new kt(.055,.034,.085)},uFogColor:{value:new kt(.06,.03,.092)},uFogDensity:{value:.0055},uFogTop:{value:13},uShadow:{value:null},uShadowMatrix:{value:new $t},uShadowOn:{value:0},uMirror:{value:null},uMirrorMatrix:{value:new $t},uScreen:{value:new _t(1,1)},uAlbedo:{value:null},uNormal:{value:null},uClip:{value:0}},this.mirrorHidden=[],this.shadowDirty=!0,this.exposure=1.5,this.flash=0,this.passScene=new An,this.passCamera=new vn;let n=new we;n.setAttribute("position",new Pt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.passMesh=new Ht(n),this.passMesh.frustumCulled=!1,this.passScene.add(this.passMesh),this.build()}pass(t,e,i={}){return new Cn({glslVersion:ee,vertexShader:"precision highp float;"+ox,fragmentShader:"precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 o;"+t,uniforms:e,depthTest:!1,depthWrite:!1,...i})}run(t,e){this.passMesh.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.passScene,this.passCamera)}build(){this.down=this.pass(`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      vec3 get(vec2 u) { vec3 c = min(texture(uTex, u).rgb, vec3(24.)); if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.55, 1.7, l); } return c; }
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
      }`,{uTex:{value:null},uPx:{value:new _t},uGain:{value:1}},{blending:Us,blendSrc:Nn,blendDst:Nn,transparent:!0}),this.fog=this.pass(Te+Ce+`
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
      }`,{...lx(this.shared,"uFieldA","uFieldB","uField","uSlices","uTime","uSkyUp"),uDepth:{value:null},uUnproject:{value:new $t},uEye:{value:new R},uThick:{value:.026},uSteps:{value:this.tier.fogSteps}}),this.blurFog=this.pass(`uniform sampler2D uTex; uniform vec2 uPx;
      void main() { vec4 c = vec4(0.); float n = 0.; for (int x = -1; x <= 2; x++) for (int y = -1; y <= 2; y++) { c += texture(uTex, vUv + (vec2(x, y) - .5) * uPx); n++; } o = c / n; }`,{uTex:{value:null},uPx:{value:new _t}}),this.aoPass=this.pass(Te+`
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
      }`,{uDepth:{value:null},uPx:{value:new _t},uClipRange:{value:new _t},uSpread:{value:1.6}}),this.final=this.pass(Te+`
      uniform sampler2D uTex, uBloom, uFog, uAo; uniform vec2 uPx; uniform float uExposure, uBloomGain, uTime, uHasFog, uHasAo, uGrain, uVignette, uFade, uWarm;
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
        // Shadows lean plum, highlights stay clean.
        col = mix(col, col * vec3(1.02, .985, 1.045), (1. - smoothstep(0., .5, dot(col, vec3(.33)))) * (1. - uWarm));
        col += (hash21(gl_FragCoord.xy + fract(uTime) * 91.7) - .5) * uGrain;
        o = vec4(col * (1. - uFade), 1.);
      }`,{uTex:{value:null},uBloom:{value:null},uFog:{value:null},uAo:{value:null},uPx:{value:new _t},uExposure:{value:1},uBloomGain:{value:.16},uTime:this.shared.uTime,uHasFog:{value:0},uHasAo:{value:0},uGrain:{value:.028},uVignette:{value:.5},uFade:{value:0},uWarm:{value:0}}),this.depthMaterial=new Kt({glslVersion:ee,vertexShader:"void main() { vec4 p = vec4(position, 1.); gl_Position = projectionMatrix * modelViewMatrix * p; }",fragmentShader:"out vec4 o; void main() { o = vec4(1.); }",side:Ae})}ease(){this.dynamic=Math.max(.5,(this.dynamic??1)*.84)}resize(t,e,i){let n=this.tier,s=Math.min(i,n.scale),a=t*e*s*s;a>n.maxPixels&&(s*=Math.sqrt(n.maxPixels/a)),s*=this.dynamic??1;let o=Math.max(2,Math.round(t*s)),l=Math.max(2,Math.round(e*s));if(this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),o===this.w&&l===this.h)return;this.w=o,this.h=l,this.renderer.setSize(o,l,!1),this.shared.uScreen.value.set(o,l);for(let u of["main","mirror","fogTarget","fogBlurred","ao"])this[u]?.dispose();this.chain?.forEach(u=>u.dispose()),this.main=new ye(o,l,{...Hs,depthBuffer:!0,samples:n.msaa,depthTexture:new Ti(o,l,hi)});let c=Math.max(2,Math.round(o*n.mirror)),h=Math.max(2,Math.round(l*n.mirror));if(this.mirror=new ye(c,h,{...Hs,depthBuffer:!0,generateMipmaps:!0,minFilter:Bi}),this.shared.uMirror.value=this.mirror.texture,n.fogSteps){let u=Math.round(o/4),d=Math.round(l/4);this.fogTarget=new ye(u,d,Hs),this.fogBlurred=new ye(u,d,Hs)}n.ao&&(this.ao=new ye(Math.round(o/2),Math.round(l/2),{...Hs,type:Re})),this.chain=[];for(let u=0,d=o>>1,p=l>>1;u<n.bloom&&d>4&&p>4;u++,d>>=1,p>>=1)this.chain.push(new ye(d,p,Hs))}castShadow(t,e){this.shadowTarget??=new ye(this.tier.shadow,this.tier.shadow,{minFilter:de,magFilter:de,depthTexture:new Ti(this.tier.shadow,this.tier.shadow,hi)});let i=this.shadowCamera;i.left=i.bottom=-e,i.right=i.top=e,i.position.copy(t).addScaledVector(this.shared.uSunDir.value,120),i.up.set(0,1,0),i.lookAt(t),i.updateProjectionMatrix(),i.updateMatrixWorld();let n=[];this.scene.traverse(s=>{s.isMesh&&!s.userData.caster&&s.visible&&(s.visible=!1,n.push(s))}),this.scene.overrideMaterial=this.depthMaterial,this.renderer.setRenderTarget(this.shadowTarget),this.renderer.setClearColor(16777215,1),this.renderer.render(this.scene,i),this.scene.overrideMaterial=null,n.forEach(s=>{s.visible=!0}),this.shared.uShadow.value=this.shadowTarget.depthTexture,this.shared.uShadowMatrix.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this.shared.uShadowOn.value=1}drawMirror(){let t=this.camera,e=this.mirrorCamera;t.updateMatrixWorld();let i=new $t().makeScale(1,-1,1);e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.matrixWorld.multiplyMatrices(i,t.matrixWorld).multiply(i),e.matrixWorldInverse.copy(e.matrixWorld).invert(),this.shared.uMirrorMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let n=this.mirrorHidden.filter(s=>s.visible);n.forEach(s=>{s.visible=!1}),this.shared.uClip.value=1,this.renderer.setRenderTarget(this.mirror),this.renderer.setClearColor(this.shared.uFogColor.value,1),this.renderer.render(this.scene,e),this.shared.uClip.value=0,n.forEach(s=>{s.visible=!0})}render(){let t=this.renderer,e=this.tier;t.info.reset(),this.field.render(),this.drawMirror(),t.setRenderTarget(this.main),t.setClearColor(this.shared.uFogColor.value,1),t.render(this.scene,this.camera);let i=this.final.uniforms;if(this.fogTarget){let l=this.fog.uniforms;l.uDepth.value=this.main.depthTexture,l.uUnproject.value.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse),l.uEye.value.copy(this.camera.position),this.run(this.fog,this.fogTarget),this.blurFog.uniforms.uTex.value=this.fogTarget.texture,this.blurFog.uniforms.uPx.value.set(1/this.fogTarget.width,1/this.fogTarget.height),this.run(this.blurFog,this.fogBlurred),i.uFog.value=this.fogBlurred.texture}if(i.uHasFog.value=this.fogTarget?1:0,this.ao){let l=this.aoPass.uniforms;l.uDepth.value=this.main.depthTexture,l.uPx.value.set(1/this.w,1/this.h),l.uClipRange.value.set(this.camera.near,this.camera.far),this.run(this.aoPass,this.ao),i.uAo.value=this.ao.texture}i.uHasAo.value=this.ao?1:0;let n=this.main.texture,s=this.w,a=this.h;this.chain.forEach((l,c)=>{this.down.uniforms.uTex.value=n,this.down.uniforms.uPx.value.set(1/s,1/a),this.down.uniforms.uFirst.value=c?0:1,this.run(this.down,l),n=l.texture,s=l.width,a=l.height});let o=t.autoClear;t.autoClear=!1;for(let l=this.chain.length-1;l>0;l--)this.up.uniforms.uTex.value=this.chain[l].texture,this.up.uniforms.uPx.value.set(1/this.chain[l].width,1/this.chain[l].height),this.run(this.up,this.chain[l-1]);t.autoClear=o,i.uTex.value=this.main.texture,i.uBloom.value=this.chain[0].texture,i.uPx.value.set(1/this.w,1/this.h),i.uExposure.value=this.exposure,this.run(this.final,null)}},lx=(r,...t)=>Object.fromEntries(t.map(e=>[e,r[e]]));var Yo=["brick","asphalt","tin","tar","plaster","wood","sidewalk","leather"],j=Object.fromEntries(Yo.map((r,t)=>[r,t]));async function cx(r,t){let e=new Image;e.src=r,await e.decode();let i=document.createElement("canvas");i.width=i.height=t;let n=i.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0,t,t),n.getImageData(0,0,t,t).data}async function Ad(r,t,e){let i=async(a,o)=>{let l=new Uint8Array(t*t*4*Yo.length);await Promise.all(Yo.map(async(h,u)=>l.set(await cx(`${r}${h}${a}.webp`,t),u*t*t*4)));let c=new jn(l,t,t,Yo.length);return c.format=Ee,c.type=Re,c.colorSpace=o?ei:zi,c.wrapS=c.wrapT=bs,c.minFilter=Bi,c.magFilter=le,c.generateMipmaps=!0,c.anisotropy=e,c.needsUpdate=!0,c},[n,s]=await Promise.all([i("",!0),i("-n",!1)]);return{albedo:n,normal:s}}var _e=class{constructor(){this.p=[],this.n=[],this.u=[],this.m=[],this.t=[],this.i=[],this.frame()}frame(t=0,e=0,i=0,n=0,s=1,a=1){return this.w=s,this.d=a,this.o=[t,e,i],this.c=Math.cos(n),this.s=Math.sin(n),this}place(t,e,i){return t*=this.w,i*=this.d,[this.o[0]+t*this.c+i*this.s,this.o[1]+e,this.o[2]-t*this.s+i*this.c]}turn(t,e,i){return[t*this.c+i*this.s,e,-t*this.s+i*this.c]}quad(t,e,i,n,s,a,o,l=[1,1,1,1]){let c=this.p.length/3,h=this.turn(...s),u=a.scale??.4;return[t,e,i,n].forEach((p,f)=>{this.p.push(...this.place(...p)),this.n.push(...h);let v=o?o[f]:Math.abs(s[1])>.7?[p[0],p[2]]:Math.abs(s[0])>.7?[p[2],p[1]]:[p[0],p[1]];this.u.push(v[0]*u+(a.shift??0),v[1]*u+(a.shift??0)*.37),this.m.push(a.layer??0,a.rough??1,a.metal??0,a.glow??0);let m=a.tint??[1,1,1];this.t.push(m[0],m[1],m[2],l[f])}),this.i.push(c,c+1,c+2,c,c+2,c+3),this}box(t,e,i,n,s,a,o,l="fblrt",c=1){let h=c,u=[h,h,1,1];return l.includes("f")&&this.quad([t,e,a],[n,e,a],[n,s,a],[t,s,a],[0,0,1],o,null,u),l.includes("b")&&this.quad([n,e,i],[t,e,i],[t,s,i],[n,s,i],[0,0,-1],o,null,u),l.includes("l")&&this.quad([t,e,i],[t,e,a],[t,s,a],[t,s,i],[-1,0,0],o,null,u),l.includes("r")&&this.quad([n,e,a],[n,e,i],[n,s,i],[n,s,a],[1,0,0],o,null,u),l.includes("t")&&this.quad([t,s,a],[n,s,a],[n,s,i],[t,s,i],[0,1,0],o),l.includes("d")&&this.quad([t,e,i],[n,e,i],[n,e,a],[t,e,a],[0,-1,0],o,null,[.6,.6,.6,.6]),this}tube(t,e,i,n,s,a=8,o=!1){let l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=Math.hypot(...l),h=l.map(v=>v/c),u=Math.abs(h[1])>.9?[1,0,0]:[0,1,0],d=hx(Rd(u,h)),p=Rd(h,d),f=(v,m,g)=>{let y=g/a*Math.PI*2,b=Math.sin(y),w=Math.cos(y);return[v[0]+(d[0]*w+p[0]*b)*m,v[1]+(d[1]*w+p[1]*b)*m,v[2]+(d[2]*w+p[2]*b)*m]};for(let v=0;v<a;v++){let m=v/a*Math.PI*2,g=(v+1)/a*Math.PI*2,y=this.p.length/3;for(let[b,w,A,S]of[[t,i,0,m],[t,i,0,g],[e,n,c,g],[e,n,c,m]]){let x=Math.sin(S),E=Math.cos(S),D=[d[0]*E+p[0]*x,d[1]*E+p[1]*x,d[2]*E+p[2]*x];this.p.push(...this.place(b[0]+D[0]*w,b[1]+D[1]*w,b[2]+D[2]*w)),this.n.push(...this.turn(...D)),this.u.push(S/6.283*Math.max(1,Math.round(w*8))*.5,A*(s.scale??.4)),this.m.push(s.layer??0,s.rough??1,s.metal??0,s.glow??0);let P=s.tint??[1,1,1];this.t.push(P[0],P[1],P[2],1)}if(this.i.push(y,y+1,y+2,y,y+2,y+3),o){let b=[h[0],h[1],h[2]];this.quad(f(e,n,v),f(e,n,v+1),e,e,b,s)}}return this}get empty(){return!this.i.length}geometry(){let t=new we;return t.setAttribute("position",new Pt(new Float32Array(this.p),3)),t.setAttribute("normal",new Pt(new Float32Array(this.n),3)),t.setAttribute("uv",new Pt(new Float32Array(this.u),2)),t.setAttribute("aMat",new Pt(new Float32Array(this.m),4)),t.setAttribute("aTint",new Pt(new Float32Array(this.t),4)),t.setIndex(this.p.length/3>65535?new Pt(new Uint32Array(this.i),1):new Pt(new Uint16Array(this.i),1)),t.computeBoundingSphere(),t}},Rd=(r,t)=>[r[1]*t[2]-r[2]*t[1],r[2]*t[0]-r[0]*t[2],r[0]*t[1]-r[1]*t[0]],hx=r=>{let t=Math.hypot(...r)||1;return r.map(e=>e/t)};var Cd=`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p); vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 a = cross(dp2, n), b = cross(n, dp1);
  vec3 t = a * du1.x + b * du2.x, bt = a * du1.y + b * du2.y;
  float m = inversesqrt(max(max(dot(t, t), dot(bt, bt)), 1e-12));
  return mat3(t * m, bt * m, n);
}`,jc="precision highp float; precision highp sampler2DArray;";function Gs(r,t={}){return new Kt({glslVersion:ee,uniforms:{...r,uGlow:{value:1},uTintAll:{value:new kt(1,1,1)},uKey:{value:new R},uKeyColor:{value:new kt(0,0,0)},uFlame:{value:new te},...t.uniforms},defines:t.defines??{},side:t.side??tn,vertexShader:`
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
      }`,fragmentShader:jc+Te+Ce+ai+Or+Cd+On+`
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
        float pool = up * smoothstep(.38, .62, vnoise(vP.xz * .7) + vnoise(vP.xz * 2.3) * .3 - .1);
        rough = mix(rough, .16, up * .45 + pool * .45); albedo *= 1. - .4 * up;
        n = normalize(mix(n, ng, pool * .8));
        float ao = vTint.a * mix(.55, 1., smoothstep(-.1, 1.4, vP.y));
        // Windows come on one at a time as the street wakes: their glow is stored below zero,
        // as how awake it has to be.
        float glow = vInfo.z;
        if (glow < 0.) { glow = smoothstep(-glow, -glow + .03, uAwake); albedo *= mix(.05, .6, glow); rough = .2; glow *= 1.05 + .5 * vnoise(vP.xy * 1.3 + vP.z); }
        vec3 c = shadeSurface(vP, n, ng, v, albedo, rough, vInfo.y, ao);
        // Standing water up on the roofs holds a little of the sky.
        c += uSkyUp * (pool * .55 + up * .12) * (.35 + pow(1. - max(dot(n, v), 0.), 2.) * 2.2);
        c += tex * vTint.rgb * glow * uGlow;
        #ifdef LAMP
        c += lamp(uKey, uKeyColor, vP, n, v, albedo, rough, vInfo.y) * ao + lamp(uFlame.xyz, vec3(1., .5, .22) * uFlame.w, vP, n, v, albedo, rough, vInfo.y);
        #endif
        o = vec4(fogged(c, vP), 1.);
      }`})}function Pd(r){return new Kt({glslVersion:ee,uniforms:{...r,uPaths:{value:null},uPathOn:{value:0},uPathTint:{value:new R(1,1,1)},uPathSize:{value:new _t(26,16)}},vertexShader:`in vec4 aMat; in vec4 aTint; in vec2 aTile; out vec2 vTile; out vec3 vP; out vec3 vN; out vec2 vUv; flat out float vLayer; out float vWater; out vec4 vTint;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vUv = uv; vLayer = aMat.x; vWater = aMat.w; vTint = aTint; vTile = aTile; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:jc+Te+Ce+ai+Or+Cd+On+`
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
      }`})}function Id(r){return new Kt({glslVersion:ee,uniforms:{...r,uDaylight:{value:0}},vertexShader:`
      in vec4 aShop;   // open, trade, people 0..1, seed
      in vec2 aSize;
      out vec3 vP, vR, vN; out vec2 vL; flat out vec4 vShop; flat out vec2 vSize; out vec3 vEye;
      void main() {
        mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position.xy * vec2(aSize.x, aSize.y), 0., 1.);
        vP = w.xyz; vR = normalize(m[0].xyz); vN = normalize(m[2].xyz);
        vL = position.xy * aSize; vShop = aShop; vSize = aSize;
        vec3 e = vP - cameraPosition; vEye = vec3(dot(e, vR), e.y, -dot(e, vN));
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:jc+Te+Ce+ai+On+`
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
      }`})}var Vs=`
vec3 tube(vec3 n, vec3 v, vec3 gas, float lit, vec3 around) {
  float f = max(dot(n, v), 0.);
  float core = smoothstep(.45, 1., f), rim = pow(1. - f, 3.);
  vec3 hot = mix(gas, vec3(dot(gas, vec3(.34))) + gas * .5, .55) + .22;
  vec3 on = gas * (.9 + .8 * f) * 1.5 + hot * pow(core, 6.) * .75;
  vec3 off = vec3(.012, .014, .018) + around * (.05 + .5 * rim) + gas * .012 + vec3(.05, .055, .07) * rim + pow(max(dot(reflect(-v, n), normalize(vec3(.2, .9, .3))), 0.), 40.) * .2;
  return mix(off, on, clamp(lit, 0., 1.)) * (lit > 1. ? .6 + .4 * lit : 1.);
}`;var Ko=U.W,mt=Be,ux=6,dx=16,di=(r,t,e=0)=>{let i=Math.imul(r*374761393+t*668265263+e*1274126177|0,1103515245);return i^=i>>>13,i=Math.imul(i,1540483477),((i^i>>>15)>>>0)/4294967296},an=r=>r===U.STREET||r===U.ARCADE||r===U.STOP||r===U.GATE||r===U.FERRY||r===U.BRIDGE,Qc=[[1,.82,.82],[.86,.66,.72],[1.05,.78,.62],[.74,.66,.78],[.92,.9,.95]],Ld=[[1,.075,.2],[1,.5,.045],[.09,.42,1],[1,.16,.62],[1,.26,.04],[.1,.95,.62],[.52,.13,1]],We=r=>Ld[r],Zo=class{constructor(t,e){this.shared=t,this.quality=e,this.group=new ae,this.solid=Gs(t),this.ground=Pd(t),this.inside=Id(t),this.lamps=[]}tile(t,e){return t<0||e<0||t>=this.wide||e>=this.tall?-1:this.city.tiles[e*Ko+t]}lay(){let t=this.pad=12;this.edges=[0];let e=n=>{if(n<0||n>=this.tall)return 6;let s=0;for(let a=0;a<this.wide;a++)an(this.tile(a,n))&&s++;return s>this.wide*.4?8.6:this.tile(0,n)===U.WATER?7:n===this.tall-1?6.4:5};for(let n=-t;n<this.tall+t;n++)this.edges.push(this.edges.at(-1)+e(n));let i=this.edges[t];this.edges=this.edges.map(n=>n-i),this.length=this.edges[t+this.tall]}at(t){let e=t+this.pad,i=Math.max(0,Math.min(this.edges.length-2,Math.floor(e)));return this.edges[i]+(this.edges[i+1]-this.edges[i])*(e-i)}tileAt(t){let e=this.edges,i=0;for(;i<e.length-2&&e[i+1]<=t+1e-4;)i++;return i-this.pad+(t-e[i])/(e[i+1]-e[i])}deep(t){return this.edges[t+this.pad+1]-this.edges[t+this.pad]}yard(t,e){if(this.city.district!==3||this.city.mode===3||this.tile(t,e)!==U.WALL||e<1||e>=this.tall-1||t<1||t>=this.wide-1)return!1;for(let i=-1;i<2;i++)for(let n=-1;n<2;n++)if(an(this.tile(t+i,e+n))||this.tile(t+i,e+n)===U.SHOP)return!1;return!0}tracks(t,e){let i=t*mt,n=this.at(e),s=this.deep(e),a=this.walls.frame(),o=di(t,e,61),l={...Mt,tint:[.8,.8,.86],rough:.35};this.floor.frame().quad([i,0,n+s],[i+mt,0,n+s],[i+mt,0,n],[i,0,n],[0,1,0],{layer:j.tar,tint:[.9,.84,.86],scale:.2});for(let c of s>7?[1.6,4.4,7.2]:[1.3,3.8]){for(let h=0;h<7;h++)a.box(i+h*mt/7+.1,0,n+c-.85,i+h*mt/7+.5,.08,n+c+.85,{layer:j.wood,tint:[.42,.36,.36],scale:.5},"fblrt");for(let h of[-.52,.52])a.box(i,.08,n+c+h-.05,i+mt,.2,n+c+h+.05,l,"fbt")}if(o<.34){let c=n+1.3,h={layer:o<.17?j.wood:j.tin,tint:o<.1?[.75,.34,.28]:o<.22?[.42,.5,.5]:[.62,.5,.34],scale:.3};a.box(i+.3,.55,c-.85,i+5.2,2.5,c+.85,h),a.box(i+.2,2.5,c-.95,i+5.3,2.62,c+.95,{layer:j.tin,tint:[.5,.46,.5],metal:.4,scale:.4},"fblrt");for(let u of[1.2,4.3])a.tube([i+u,.4,c-.7],[i+u,.4,c+.7],.3,.3,Mt,9)}if(o>.62){let c=i+5.3,h=n+s*.52,u=o>.84?[.12,1,.5]:[1,.12,.08];a.tube([c,0,h],[c,3,h],.06,.05,Mt,5),a.box(c-.2,2.5,h-.12,c+.2,3.3,h+.1,Mt),a.box(c-.1,2.95,h+.1,c+.1,3.15,h+.16,{layer:j.plaster,tint:u,glow:5},"f"),this.lamps.push([c,2.6,h+.8,7,...u.map(d=>d*1.8)])}if(o>.44&&o<.62){let c=i+3,h=n+s*.5;a.tube([c,0,h],[c,4.4,h],.08,.05,Mt,6),a.box(c-.7,4.3,h-.1,c+.7,4.4,h+.1,Mt);for(let u of[-.6,.6])a.box(c+u-.14,4.08,h-.14,c+u+.14,4.3,h+.14,{layer:j.plaster,tint:[.8,.9,1],glow:3},"fblrd");this.lamps.push([c,4,h,11,1.5,1.7,2.1])}}height(t,e){let i=this.tile(t,e);return an(i)||i===U.WATER||this.yard(t,e)?0:this.heights.get(t+","+e)??0}build(t){this.city=t,this.wide=t.wide,this.tall=t.tall,this.group.traverse(c=>c.geometry?.dispose()),this.group.clear(),this.lamps=[],this.shops=[],this.lay(),this.plan();let e=[];for(let c=0;c<this.wide;c++)this.tile(c,this.tall-1)===U.SHOP&&e.push(c);this.shopX=(e[0]+e.at(-1)+1)/2*mt,this.shopZ=this.at(this.tall-1)+2.6,this.roofY=4.2,this.shopHalf=e.length*mt/2;let i=this.walls=new _e,n=this.floor=new _e;for(let c=0;c<this.tall;c++)for(let h=0;h<this.wide;h++){let u=this.tile(h,c);an(u)?this.pavement(h,c,u):u===U.WATER?this.canal(h,c):this.yard(h,c)?this.tracks(h,c):this.building(h,c,u)}this.fronts(),this.beyond();let s=(c,h,u)=>{if(c.empty)return null;let d=new Ht(c.geometry(),h);return d.userData.caster=u,d.matrixAutoUpdate=!1,this.group.add(d),d};s(i,this.solid,!0),this.floorMesh=s(n,this.ground,!1);let a=this.floorMesh.geometry,o=a.attributes.position,l=new Float32Array(o.count*2);for(let c=0;c<o.count;c++)l[c*2]=o.getX(c)/mt,l[c*2+1]=this.tileAt(o.getZ(c));return a.setAttribute("aTile",new Pt(l,2)),this.heightMap()}plan(){this.heights=new Map,this.kinds=new Map;let t=this.city,e=new Map;for(let i=0;i<t.hook_count;i++)t.hooks[i].kind!==U.POST&&e.set(t.hooks[i].house,i);for(let i=0;i<this.tall;i++)for(let n=0;n<this.wide;n++){let s=this.tile(n,i);if(an(s)||s===U.WATER)continue;let a=an(this.tile(n,i-1)),o=Math.floor(n/2),l=di(o,i,1),c=a?2.9+l*.5:5.2+l*3.1;i===0&&(c=6.2+l*4.4),i>=this.tall-1&&(c=2.6+l*.8),s===U.SHOP&&(c=4.2);let h=e.get(i*Ko+n);h!==void 0&&t.hooks[h].face===0&&(c=a?3.9:7.6),h!==void 0&&t.hooks[h].kind===U.THEATRE&&(c=a?5:9.2),this.heights.set(n+","+i,c)}}heightMap(){let e=dx,i=Math.ceil((this.wide*mt+e*2)/1),n=Math.ceil((this.length+e*2)/1),s=new Uint8Array(i*n),a=-this.pad;for(let l=0;l<n;l++){let c=(l+.5)*1-e;for(;this.edges[a+this.pad+1]<c;)a++;for(let h=0;h<i;h++){let u=Math.floor(((h+.5)*1-e)/mt);s[l*i+h]=Math.min(255,(this.tile(u,a)>=0?this.height(u,a):6)/20*255)}}this.heightTexture?.dispose();let o=this.heightTexture=new ci(s,i,n,Os,Re);return o.unpackAlignment=1,o.magFilter=o.minFilter=le,o.needsUpdate=!0,{texture:o,x:-e,z:-e,wide:i*1,tall:n*1}}pavement(t,e,i){if(i===U.BRIDGE)return this.canal(t,e,!0);let n=this.floor.frame(),s=t*mt,a=this.at(e),o=this.deep(e),l=(A,S)=>{let x=this.tile(t+A,e+S);return x!==-1&&!an(x)&&x!==U.WATER},c=l(0,-1),h=l(0,1),u=l(-1,0),d=l(1,0),p=(A,S)=>A&&S?.45:A||S?.6:1,f=i===U.ARCADE?{layer:j.sidewalk,tint:[.72,.68,.66],scale:.22}:{layer:j.asphalt,scale:.115};n.quad([s,0,a+o],[s+mt,0,a+o],[s+mt,0,a],[s,0,a],[0,1,0],f,null,[p(h,u),p(h,d),p(c,d),p(c,u)].map(A=>.4+A*.6));let v=1.15,m=.13,g={layer:j.sidewalk,tint:[.85,.82,.86],scale:.24},y=(A,S,x,E)=>{let D=[.55,.55,.55,.55];n.quad([A,m,E],[x,m,E],[x,m,S],[A,m,S],[0,1,0],g,null,x-A>E-S?S===a?[.95,.95,.5,.5]:[.5,.5,.95,.95]:A===s?[.5,.95,.95,.5]:[.95,.5,.5,.95]),this.walls.frame().box(A,0,S,x,m,E,{layer:j.sidewalk,tint:[.6,.58,.62],scale:.24},"fblr")};c&&y(s,a,s+mt,a+v),h&&y(s,a+o-v,s+mt,a+o),u&&y(s,a+(c?v:0),s+v,a+o-(h?v:0)),d&&y(s+mt-v,a+(c?v:0),s+mt,a+o-(h?v:0)),i===U.ARCADE&&this.arcade(s,a,t,o);let b=di(t,e,5),w=this.walls.frame();if(b<.3&&i===U.STREET&&w.tube([s+2.2+b*4,0,a+3+b],[s+2.2+b*4,.035,a+3+b],.48,.46,{layer:j.tin,tint:[.35,.34,.36],metal:.8,rough:.8},14,!0),b>.58&&(c||h)&&t%2===0){let A=c?a+v-.1:a+o-v+.1,S=s+.5;w.tube([S,0,A],[S,3.1,A],.07,.045,Mt,6),w.box(S-.13,3.05,A-.13,S+.13,3.4,A+.13,{layer:j.plaster,tint:[1,.55,.2],glow:2.2},"fblr"),w.box(S-.19,3.4,A-.19,S+.19,3.5,A+.19,Mt),this.lamps.push([S,3.2,A,9,2.2,1.05,.34])}i===U.STOP&&this.stop(s,a,o),i===U.FERRY&&this.pier(s,a,t,o)}arcade(t,e,i,n){let s=this.walls.frame();for(let a of[0,mt/2,mt])s.box(t+a-.05,4,e,t+a+.05,4.14,e+n,Mt,"lrtd");for(let a of[.15,n-.15])s.box(t,4,e+a-.06,t+mt,4.18,e+a+.06,Mt);for(let[a,o]of[[.2,.25],[.2,n-.25]])i%2===0&&s.tube([t+a,0,e+o],[t+a,4,e+o],.09,.07,{...Mt,tint:[.22,.28,.3]},8);for(let a=0;a<3;a++){let o=t+1+a*2;s.box(o-.12,3.45,e+n/2-.12,o+.12,3.72,e+n/2+.12,{layer:j.plaster,tint:[1,.5,.22],glow:1.6},"fblrd"),s.box(o-.01,3.72,e+n/2-.01,o+.01,4,e+n/2+.01,Mt)}this.lamps.push([t+mt/2,3.5,e+n/2,7,1.5,.7,.3])}stop(t,e,i){let n=this.walls.frame();n.box(t+.4,0,e+.3,t+.55,5.2,e+.45,Mt),n.box(t+mt-.55,0,e+.3,t+mt-.4,5.2,e+.45,Mt),n.box(t,5.1,e+.1,t+mt,5.25,e+2.6,{layer:j.tin,tint:[.5,.42,.34],metal:.5,scale:.3}),n.box(t+1.4,.5,e+.5,t+mt-1.4,.6,e+1,{layer:j.wood,scale:.5}),n.box(t+1.2,4.86,e+2.4,t+mt-1.2,5.06,e+2.5,{layer:j.plaster,tint:[1,.72,.3],glow:1.9},"fd"),this.lamps.push([t+mt/2,4.6,e+2.2,9,2.4,1.5,.6])}pier(t,e,i,n){let s=this.walls.frame(),a=i===0?-1:1,o=i===0?t-5:t+mt;s.box(o,-.25,e+1,o+5,.02,e+n-1,{layer:j.wood,tint:[.6,.5,.45],scale:.3});for(let l of[.3,2.5,4.7])for(let c of[1.1,n-1.1])s.tube([o+l,-1.6,e+c],[o+l,.7,e+c],.14,.12,{layer:j.wood,tint:[.4,.34,.3],scale:.6},7,!0);this.lamps.push([o+(a<0?.5:4.5),1.6,e+1.2,8,2.2,1.1,.4])}canal(t,e,i){let n=this.floor.frame(),s=t*mt,a=this.at(e),o=this.deep(e);n.quad([s,-1.1,a+o],[s+mt,-1.1,a+o],[s+mt,-1.1,a],[s,-1.1,a],[0,1,0],{layer:j.tar,glow:1});let l=this.walls.frame(),c={layer:j.brick,tint:[.55,.52,.56],scale:.36};this.tile(t,e-1)!==U.WATER&&this.tile(t,e-1)!==U.BRIDGE&&(l.quad([s,-1.6,a],[s+mt,-1.6,a],[s+mt,0,a],[s,0,a],[0,0,1],c),i||this.railing(s,a-.15,s+mt,a-.15)),this.tile(t,e+1)!==U.WATER&&this.tile(t,e+1)!==U.BRIDGE&&(l.quad([s+mt,-1.6,a+o],[s,-1.6,a+o],[s,0,a+o],[s+mt,0,a+o],[0,0,-1],c),i||this.railing(s,a+o+.15,s+mt,a+o+.15))}railing(t,e,i,n){let s=this.walls.frame();for(let a of[.55,1])s.tube([t,a,e],[i,a,n],.04,.04,Mt,5);for(let a=0;a<=3;a++)s.tube([t+(i-t)*a/3,0,e],[t+(i-t)*a/3,1.05,e],.05,.05,Mt,5)}building(t,e,i){let n=t*mt,s=this.at(e),a=this.deep(e),o=this.height(t,e),l=this.walls.frame(),c=Math.floor(t/2),h=di(c,e,2),u=di(t,e,3),d=h>.72,p=!d&&h<.14,f={layer:d?j.plaster:p?j.tin:j.brick,tint:Qc[Math.floor(di(c,e,7)*Qc.length)],scale:d?.2:p?.3:.36,metal:p?.4:0,shift:di(c,e,9)*3},v=[[0,1,0,n,s+a],[0,-1,Math.PI,n+mt,s],[1,0,Math.PI/2,n+mt,s+a],[-1,0,-Math.PI/2,n,s]];for(let[m,g,y,b,w]of v){let A=this.height(t+m,e+g),S=this.tile(t+m,e+g);if(A>=o)continue;let x=S===-1?0:A;l.frame(b,0,w,y,m?a/mt:1),l.quad([0,x,0],[mt,x,0],[mt,o,0],[0,o,0],[0,0,1],f,null,[.5,.5,1,1]);let E=.55;l.quad([0,o,0],[mt,o,0],[mt,o+E,0],[0,o+E,0],[0,0,1],f),l.quad([mt,o,-.32],[0,o,-.32],[0,o+E,-.32],[mt,o+E,-.32],[0,0,-1],f,null,[.5,.5,.9,.9]),l.box(-.05,o+E,-.4,mt+.05,o+E+.14,.1,{layer:j.sidewalk,tint:[.5,.46,.52],scale:.3},"fblrtd"),an(S)&&i!==U.HOUSE?this.sideWall(l,o,u,g===1):an(S)&&g!==1?this.sideWall(l,o,u,!1):o-x>2.6&&di(t,e,m*3+g+9)>.5&&this.windowAt(l,1.4,x+1.1,di(t,e,31+m)*.98+.01)}l.frame(),l.quad([n,o,s+a],[n+mt,o,s+a],[n+mt,o,s],[n,o,s],[0,1,0],{layer:j.tar,scale:.16,tint:[.95,.92,1.05],shift:h}),i!==U.SHOP&&this.roofClutter(l.frame(0,0,s,0,1,a/mt),n,0,o,t,e)}windowAt(t,e,i,n,s=1.15,a=1.5){let o={layer:j.wood,tint:[.36,.33,.36],scale:.8},l=n?{layer:j.plaster,tint:n>.93?[.42,.62,1]:[1,.5+n*.14,.2+n*.1],glow:-n,scale:.3}:{layer:j.tin,tint:[.1,.12,.17],rough:.22,scale:.05};t.quad([e,i,.015],[e+s,i,.015],[e+s,i+a,.015],[e,i+a,.015],[0,0,1],l),t.box(e-.08,i-.08,0,e,i+a+.08,.09,o),t.box(e+s,i-.08,0,e+s+.08,i+a+.08,.09,o),t.box(e,i+a,0,e+s,i+a+.09,.09,o),t.box(e+s/2-.025,i,0,e+s/2+.025,i+a,.05,o,"flr"),t.box(e,i+a*.55,0,e+s,i+a*.55+.05,.05,o,"ftd"),t.box(e-.16,i-.2,0,e+s+.16,i-.07,.2,{layer:j.sidewalk,tint:[.6,.56,.6],scale:.4})}sideWall(t,e,i,n){let s=a=>{let o=di(Math.floor(i*997),a,4);return o>.86?0:.02+o*1.1};e>5&&(this.windowAt(t,1,3.5,s(1)),this.windowAt(t,3.7,3.5,s(2))),i<.4?(t.box(1.1,.1,0,3.9,2.7,.05,{layer:j.tin,tint:[.42,.4,.46],metal:.6,scale:.55},"f",.6),t.box(.95,2.7,0,4.05,3,.28,{layer:j.tin,tint:[.3,.28,.33],metal:.5},"fblrtd")):i<.7?(this.windowAt(t,1.1,1,s(3),1.3,1.4),this.windowAt(t,3.6,1,s(4),1.3,1.4)):(t.box(2.2,.1,0,3.4,2.4,.06,{layer:j.wood,tint:[.42,.3,.32],scale:.45},"f",.6),t.box(2.05,.1,0,2.2,2.55,.12,{layer:j.wood,tint:[.3,.26,.3]}),t.box(3.4,.1,0,3.55,2.55,.12,{layer:j.wood,tint:[.3,.26,.3]}),t.box(2.05,2.4,0,3.55,2.55,.14,{layer:j.wood,tint:[.3,.26,.3]})),t.tube([5.55,.1,.12],[5.55,e+.2,.12],.09,.09,{layer:j.tin,tint:[.4,.36,.38],metal:.7},6);for(let a of[1.4,3.4])a<e&&t.box(5.42,a,0,5.68,a+.1,.22,Mt);n&&i>.5&&(t.box(.3,e-1.2,0,1.2,e-.5,.5,{layer:j.tin,tint:[.6,.6,.62],metal:.5,scale:.8}),t.tube([.75,e-.85,.5],[.75,e-.85,.53],.28,.28,{...Mt,tint:[.1,.1,.1]},10,!0))}roofClutter(t,e,i,n,s,a){let o=c=>di(s,a,20+c),l={layer:j.tin,tint:[.55,.55,.6],metal:.6,scale:.5};if(o(0)<.17&&n>5){let c=e+2+o(1)*2,h=i+2+o(2)*1.6,u=n+1.5;for(let[p,f]of[[-.8,-.8],[.8,-.8],[.8,.8],[-.8,.8]])t.tube([c+p,n,h+f],[c+p*.8,u,h+f*.8],.08,.08,Mt,5);t.tube([c-.8,n+.5,h+.8],[c+.7,u-.1,h+.7],.04,.04,Mt,4),t.box(c-1.05,u-.08,h-1.05,c+1.05,u+.06,h+1.05,{layer:j.wood,tint:[.5,.42,.4]},"fblrtd");let d={layer:j.wood,tint:[.62,.5,.46],scale:.5};t.tube([c,u,h],[c,u+1.9,h],.98,1.02,d,14);for(let p of[.3,.95,1.6])t.tube([c,u+p,h],[c,u+p+.07,h],1.04,1.04,Mt,14);t.tube([c,u+1.9,h],[c,u+2.6,h],1.14,.06,{...l,tint:[.42,.38,.42]},14)}else if(o(0)<.55){let c=e+.9+o(3)*2.4,h=i+1+o(4)*2.4;t.box(c,n,h,c+1.5,n+.95,h+1.1,l),t.box(c+.1,n+.95,h+.1,c+1.4,n+1,h+1,{...l,tint:[.3,.3,.33]},"t"),t.tube([c+.75,n+1,h+.55],[c+.75,n+1.1,h+.55],.38,.38,{...l,tint:[.2,.2,.22]},12,!0),o(5)>.5&&t.tube([c+1.5,n+.4,h+.5],[c+2.9,n+.4,h+.5],.2,.2,l,8)}if(o(6)>.55){let c=e+4.4+o(7),h=i+.9+o(8)*3.4;t.box(c,n,h,c+.7,n+1.5+o(9),h+.7,{layer:j.brick,tint:[.8,.7,.75],scale:.4}),t.box(c-.07,n+1.45+o(9),h-.07,c+.77,n+1.6+o(9),h+.77,{layer:j.sidewalk,tint:[.5,.47,.5]},"fblrtd"),t.tube([c+.35,n+1.6+o(9),h+.35],[c+.35,n+2+o(9),h+.35],.17,.14,{layer:j.tin,tint:[.6,.36,.3]},8)}if(o(10)>.8){let c=e+3,h=i+3.4;t.box(c-.9,n,h-.6,c+.9,n+.3,h+.6,l,"fblr"),t.quad([c-.9,n+.3,h+.6],[c+.9,n+.3,h+.6],[c+.9,n+.75,h-.6],[c-.9,n+.75,h-.6],[0,.93,.36],{layer:j.tin,tint:[.12,.14,.2],rough:.25,glow:o(11)>.6?.25:0})}if(o(12)>.6){let c=e+.8,h=i+4.6;t.tube([c,n,h],[c,n+2.6,h],.03,.02,Mt,4);for(let u of[1.8,2.1,2.4])t.tube([c-.5+(u-1.8)*.3,n+u,h],[c+.5-(u-1.8)*.3,n+u,h],.015,.015,Mt,3)}}fronts(){let t=this.city,e=this.walls;for(let i=0;i<t.hook_count;i++){let n=t.hooks[i],s=n.house%Ko,a=Math.floor(n.house/Ko);if(n.kind===U.POST){this.post(i,s,a);continue}let o=[0,Math.PI/2,-Math.PI/2][n.face],l=(s+.5)*mt+(n.face===1?mt/2:n.face===2?-mt/2:0),c=n.face===0?this.at(a+1):this.at(a+.5),h=this.height(s,a),u=n.kind===U.THEATRE?4.9:4.2,d=n.kind===U.THEATRE,p={h:i,x:l,z:c,angle:o,H:h,wide:u,tall:d?3.5:3.05,theatre:d,board:n.kind===U.BOARD,y:0};e.frame(l,0,c,o);let f=u/2,v={layer:j.wood,tint:[.42,.3,.32],scale:.6},m={layer:j.sidewalk,tint:[.52,.47,.53],scale:.3};e.box(-f-.3,.1,0,-f,p.tall+.3,.3,v),e.box(f,.1,0,f+.3,p.tall+.3,.3,v),e.box(-f-.3,p.tall+.1,0,f+.3,p.tall+.62,.42,v,"fblrtd"),e.box(-f,.1,0,f,.42,.24,m),e.box(-f-.42,p.tall+.62,0,f+.42,p.tall+.74,.52,m,"fblrtd");for(let y of[-1,1])e.box(y*(f+.15)-.05,2.05,.3,y*(f+.15)+.05,2.12,.62,Mt),e.box(y*(f+.15)-.02,1.95,.54,y*(f+.15)+.02,2.1,.58,Mt);let g=d?7:n.face===0?h>6?5.75:h+1.75:4.6;if(p.sign=n.face===0?[l,g,c+.5]:[l+(n.face===1?1.85:-1.85),g,c+.2],n.face===0&&h<=6&&!p.board){for(let y of[-1.5,1.5])e.box(y-.06,h,.14,y+.06,h+3.5,.26,Mt),e.tube([y,h+2.6,.2],[y,h+.5,-1.6],.045,.045,Mt,5);for(let y of[.35,3.4])e.box(-1.56,h+y,.15,1.56,h+y+.1,.25,Mt)}else if(n.face===0&&!p.board){for(let y of[-1,1])for(let b of[-.7,.7])e.tube([y*1.2,g+b,0],[y*1.2,g+b,.42],.035,.035,Mt,5);e.box(-f-.3,h-.75,0,f+.3,h-.55,.16,m,"fblrtd")}else if(!p.board){let y=n.face===1?1:-1;e.frame(),e.box(Math.min(l,l+y*3.6),g+1.62,c+.05,Math.max(l,l+y*3.6),g+1.74,c+.17,Mt,"fblrtd"),e.tube([l,g+2.5,c+.11],[l+y*2.8,g+1.7,c+.11],.03,.03,Mt,4);for(let b of[.8,2.9])e.tube([l+y*b,g+1.62,c+.11],[l+y*b,g+1.2,c+.13],.02,.02,Mt,4)}d&&this.marquee(e.frame(l,0,c,o),p),p.board&&this.billboard(e.frame(l,0,c,o),p),this.shops.push(p)}this.instances()}post(t,e,i){let n=this.walls.frame(),s=this.city.hooks[t],a=s.x*mt,o=this.at(i)+.95;n.tube([a-1.2,0,o],[a-1.2,4.9,o],.11,.08,Mt,8),n.tube([a-1.2,0,o],[a-1.2,.5,o],.2,.15,Mt,8),n.box(a-1.25,4.75,o-.05,a+1.35,4.85,o+.05,Mt,"fblrtd"),n.tube([a-1.2,3.9,o],[a-.2,4.75,o],.035,.035,Mt,4);for(let l of[-.6,1])n.tube([a+l,4.75,o],[a+l,4.4,o+.02],.018,.018,Mt,4);this.shops.push({h:t,x:a,z:o,post:!0,angle:0,H:0,sign:[a+.15,3.35,o+.08]})}marquee(t,e){let i=e.wide/2+.5,n={layer:j.plaster,tint:[.85,.55,.25],metal:.5,scale:.3},s=e.tall+.8;t.box(-i,s,0,i,s+.75,1.9,{layer:j.plaster,tint:[.5,.1,.16],scale:.3},"fblrtd"),t.box(-i-.08,s+.75,0,i+.08,s+.9,2,n,"fblrtd"),t.box(-i-.08,s-.1,0,i+.08,s,2,n,"fblrtd");for(let a=0;a<=11;a++)t.box(-i+a*i/5.5-.06,s+.3,1.9,-i+a*i/5.5+.06,s+.42,2,{layer:j.plaster,tint:[1,.7,.3],glow:2.6},"f");for(let a of[-i+.2,i-.2])t.box(a-.25,.1,.2,a+.25,s,.6,n),t.box(a-.22,s+.9,0,a+.22,e.H+.8,.3,{layer:j.plaster,tint:[.42,.14,.2]}),t.box(a-.06,s+1.1,.3,a+.06,e.H+.5,.36,{layer:j.plaster,tint:[1,.24,.16],glow:1.5},"f");for(let a=0;a<4;a++)t.box(-1.9+a*.45,e.H+a*.42,-.5,1.9-a*.45,e.H+.42+a*.42,.25,a%2?n:{layer:j.plaster,tint:[.46,.3,.36]});this.lamps.push([e.x+Math.sin(e.angle)*2.4,s+.2,e.z+Math.cos(e.angle)*2.4,11,5,2.6,.9])}billboard(t,e){let i=e.H+1.4,n={layer:j.tin,tint:[.7,.72,.78],metal:.7,scale:.4};for(let s of[-2.6,-.9,.9,2.6])t.box(s-.07,e.H,-.6,s+.07,i+4.1,-.46,n),t.tube([s,i+2.4,-.5],[s,e.H,-2.2],.05,.05,n,4);t.box(-3,i-.16,-.45,3,i,.12,n,"fblrtd"),t.box(-3,i+3.9,-.45,3,i+4.06,.12,n,"fblrtd");for(let s of[-2,0,2])t.box(s-.25,i+4.1,.5,s+.25,i+4.25,.9,n,"fblrtd");e.sign=[e.x,i+1.95,e.z+.05]}instances(){let t=this.shops.filter(v=>!v.post),e=t.length;this.fronted=t;let i=(v,m,g,y)=>new $t().makeRotationY(v.angle).setPosition(v.x+m*Math.cos(v.angle)+y*Math.sin(v.angle),g,v.z-m*Math.sin(v.angle)+y*Math.cos(v.angle)),n=new ni;n.setAttribute("position",new Pt(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.shopData=new Ge(new Float32Array(e*4),4),this.shopData.setUsage(Hi),n.setAttribute("aShop",this.shopData),n.setAttribute("aSize",new Ge(new Float32Array(t.flatMap(v=>[v.wide,v.tall])),2)),this.rooms=new xi(n,this.inside,e);let s=new _e;for(let v=0;v<13;v++){let m=v/13;s.quad([-.5,m,0],[.5,m,0],[.5,m+.058,.035],[-.5,m+.058,.035],[0,-.45,.9],{layer:j.tin,tint:[.62,.6,.7],metal:.55,scale:1.3}),s.quad([-.5,m+.058,.035],[.5,m+.058,.035],[.5,m+1/13,0],[-.5,m+1/13,0],[0,.6,.8],{layer:j.tin,tint:[.5,.48,.58],metal:.55,scale:1.3})}s.box(-.5,-.02,-.01,.5,.03,.06,{...Mt,tint:[.3,.3,.34]}),this.shutters=new xi(s.geometry(),this.solid,e);let a=new _e,o=8;for(let v=0;v<o;v++){let m=-.5+v/o,g=m+1/o,y={layer:j.leather,tint:v%2?[.95,.9,.86]:[1,1,1],scale:.5},b=v%2?.55:1;y.tint=y.tint.map(w=>w*b*1.5),a.quad([m,0,.8],[g,0,.8],[g,.5,0],[m,.5,0],[0,.85,.53],y),a.quad([g,0,.8],[m,0,.8],[m,.5,0],[g,.5,0],[0,-.85,-.53],{...y,tint:y.tint.map(w=>w*.8)},null,[.8,.8,.5,.5]),a.quad([m,-.2,.82],[g,-.2,.82],[g,0,.8],[m,0,.8],[0,0,1],y)}this.awnings=new xi(a.geometry(),this.solid,e),this.awnings.instanceColor=new Ge(new Float32Array(e*3).fill(.15),3);let l=new _e,c={layer:j.plaster,tint:[1,.66,.34],glow:2.4,scale:.5};l.tube([0,-.26,0],[0,-.1,0],.1,.24,c,10),l.tube([0,-.1,0],[0,.1,0],.24,.24,c,10),l.tube([0,.1,0],[0,.26,0],.24,.1,c,10,!0),this.lanterns=new xi(l.geometry(),this.solid,e*2),this.lanterns.instanceColor=new Ge(new Float32Array(e*6).fill(.1),3);let h=new _e,u={layer:j.wood,tint:[.8,.6,.5],scale:.8};h.tube([0,.1,0],[0,.78,0],.05,.05,Mt,6),h.tube([0,.78,0],[0,.84,0],.44,.44,u,14,!0),h.tube([0,.1,0],[0,.14,0],.26,.22,Mt,10,!0);for(let v of[-1,1])h.tube([v*.78,.1,.1],[v*.78,.52,.1],.04,.04,Mt,5),h.tube([v*.78,.52,.1],[v*.78,.58,.1],.22,.22,u,10,!0);h.tube([0,.84,0],[0,.98,0],.035,.035,{layer:j.plaster,tint:[1,.7,.35],glow:3},6,!0),this.tables=new xi(h.geometry(),this.solid,e*2);let d=new _e,p={layer:j.plaster,tint:[1,.6,.26],glow:1.15,scale:.4};for(let v of[-1.35,0,1.35]){d.quad([v-.42,0,.1],[v+.42,0,.1],[v+.42,1.25,.1],[v-.42,1.25,.1],[0,0,1],p);for(let m of[-.42,0,.42])d.box(v+m-.03,0,.1,v+m+.03,1.25,.16,{layer:j.wood,tint:[.3,.22,.25]});d.box(v-.5,-.1,0,v+.5,0,.3,{layer:j.sidewalk,tint:[.6,.55,.6]}),d.box(v-.45,-.02,.16,v+.45,.16,.36,{layer:j.wood,tint:[.4,.28,.25]});for(let m=0;m<6;m++)d.box(v-.38+m*.14,.14,.18,v-.3+m*.14,.3+m*37%5*.03,.3,{layer:j.leather,tint:[.35,.95,.4],rough:1})}this.upstairs=new xi(d.geometry(),this.solid,e);let f=new _e;for(let[v,m,g]of[[-1.9,-1.4,1],[1.8,-1.2,1.2],[.2,-2.8,.9]]){f.box(v-.4,0,m-.4,v+.4,.5,m+.4,{layer:j.wood,tint:[.5,.36,.3]}),f.tube([v,.5,m],[v,1.3*g,m],.06,.04,{layer:j.wood,tint:[.4,.3,.25]},5);for(let y=0;y<9;y++){let b=y*2.4,w=.34*g;f.tube([v+Math.cos(b)*w,1.1*g+y*.1,m+Math.sin(b)*w],[v+Math.cos(b)*w*.5,1.6*g+y*.1,m+Math.sin(b)*w*.5],.34*g,.08,{layer:j.leather,tint:[.3,.8,.36],rough:1.2},6,!0)}}for(let v=0;v<9;v++){let m=-2.6+v*.65;f.box(m-.07,2.35-Math.sin(v/8*3.14)*.35,-.55,m+.07,2.5-Math.sin(v/8*3.14)*.35,-.42,{layer:j.plaster,tint:[1,.7,.35],glow:2.6},"fblrt")}f.box(-2.7,0,-.55,-2.62,2.6,-.47,Mt),f.box(2.62,0,-.55,2.7,2.6,-.47,Mt),this.gardens=new xi(f.geometry(),this.solid,e),t.forEach((v,m)=>{this.rooms.setMatrixAt(m,i(v,0,.42,.06)),this.awnings.setMatrixAt(m,i(v,0,v.tall+(v.theatre?-9:.02),.42).scale(new R(v.wide+.5,1,1)));for(let[g,y]of[-1,1].entries())this.lanterns.setMatrixAt(m*2+g,i(v,y*(v.wide/2+.15),1.72,.58));v.matrix=i});for(let v of[this.rooms,this.shutters,this.awnings,this.lanterns,this.tables,this.upstairs,this.gardens])v.frustumCulled=!1,v.userData.caster=v===this.awnings||v===this.shutters,this.group.add(v);this.last=t.map(()=>""),this.colors=t.map(()=>[.12,.11,.14])}update(t,e,i,n){let s=new $t().makeScale(0,0,0),a=this.shopData.array,o=!1;if(this.fronted.forEach((l,c)=>{let h=t.hooks[l.h],u=t.signs[l.h],d=h.kind===U.BOARD?0:h.open,p=h.trade,f=Math.max(1,t.call("seats",l.h)),v=Math.min(1,h.inside/Math.min(f,14));a[c*4]=d,a[c*4+1]=p,a[c*4+2]+=(v-a[c*4+2])*Math.min(1,e*2),a[c*4+3]=l.h*.618%1;let m=`${d.toFixed(2)} ${p} ${h.level} ${n}`,g=p>0&&d>0?Ld[p-1].map(w=>.16+w*.75):[.12,.11,.14],y=this.colors[c];for(let w=0;w<3;w++)y[w]+=(g[w]-y[w])*Math.min(1,e*2);this.awnings.instanceColor.setXYZ(c,...y);let b=Math.max(.06,d);for(let w of[0,1])this.lanterns.instanceColor.setXYZ(c*2+w,b,b,b);if(m!==this.last[c]){this.last[c]=m,o=!0;let w=1-d*.93;this.shutters.setMatrixAt(c,l.matrix(l,0,.42+l.tall*(1-w),.12).scale(new R(l.wide,l.tall*w,1)));for(let S of[0,1])this.tables.setMatrixAt(c*2+S,d>=1&&!l.theatre&&(h.level>=2||n&&S===0)?l.matrix(l,S?1.35:-1.35,.04,1.65):s);let A=l.H>6?null:l.H+.2;this.upstairs.setMatrixAt(c,h.level>=3?A===null?l.matrix(l,0,5.9>l.H-1.4?l.H-1.75:5.9,.02).scale(new R(1,.8,1)):l.matrix(l,0,3,.02).scale(new R(1,.45,1)):s),this.gardens.setMatrixAt(c,h.level>=4?l.matrix(l,0,l.H,0):s)}if(d>.02){let w=Math.sin(l.angle),A=Math.cos(l.angle),S=d*(.75+.25*h.level)*5;i.add(l.x+w*1.4,1.5,l.z+A*1.4,9,S,S*.52,S*.2,2.4),h.level>=3&&i.add(l.x+w,l.H-.5,l.z+A,7,2.6,1.4,.55,2)}}),this.shopData.needsUpdate=!0,this.awnings.instanceColor.needsUpdate=this.lanterns.instanceColor.needsUpdate=!0,o)for(let l of[this.shutters,this.tables,this.upstairs,this.gardens])l.instanceMatrix.needsUpdate=!0;for(let l of this.lamps)i.add(...l,2)}sea(t,e){let i=this.length,n={layer:j.brick,tint:[.55,.52,.56],scale:.36},s=-40*mt,a=(this.wide+40)*mt;for(let o=0;o<12;o++)for(let l=0;l<8;l++){let c=s+(a-s)*o/12,h=s+(a-s)*(o+1)/12,u=i+4+l*40;e.quad([c,-1.1,u+40],[h,-1.1,u+40],[h,-1.1,u],[c,-1.1,u],[0,1,0],{layer:j.tar,glow:1})}t.box(s,-2,i,a,.02,i+4,{layer:j.sidewalk,tint:[.6,.56,.62],scale:.24},"ft");for(let o=-8;o<this.wide+8;o++)if(t.tube([o*mt+1,0,i+3.5],[o*mt+1,.75,i+3.5],.2,.16,Mt,8,!0),o%3===0){let l=o*mt+4;t.tube([l,0,i+3],[l,3.6,i+3],.08,.05,Mt,6),t.box(l-.16,3.5,i+2.84,l+.16,3.9,i+3.16,{layer:j.plaster,tint:[1,.55,.2],glow:2.6},"fblr"),o>=0&&o<this.wide&&this.lamps.push([l,3.6,i+3,9,2.4,1.2,.4])}}beyond(){let t=this.walls.frame(),e=ux,i=this.floor.frame(),n=this.city.pylon_count>0;n&&this.sea(t,i);for(let s=-e-4;s<(n?this.tall:this.tall+3);s++)for(let a=-e-3;a<this.wide+e+3;a++){if(a>=0&&a<this.wide&&s>=0&&s<this.tall)continue;let o=a*mt,l=this.at(s),c=this.deep(s),h=s>=0&&s<this.tall?this.tile(a<0?0:this.wide-1,s):-1;if(h===U.WATER||h===U.FERRY){i.quad([o,-1.1,l+c],[o+mt,-1.1,l+c],[o+mt,-1.1,l],[o,-1.1,l],[0,1,0],{layer:j.tar,glow:1});continue}if(h===U.GATE||a>=-1&&a<=this.wide&&h!==-1&&an(h)){i.quad([o,0,l+c],[o+mt,0,l+c],[o+mt,0,l],[o,0,l],[0,1,0],{layer:j.asphalt,scale:.115});continue}let u=s<0?-s:0,d=di(a>>1,s,41),p=di(a,s,42);if(p<.12&&u>1)continue;let f=u?5+d*5+Math.min(u,7)*d*2.4:s>=this.tall?1.6+d*1.4:4+d*4;u>4&&d>.82&&(f+=10);let v={layer:d>.7?j.plaster:j.brick,tint:Qc[Math.floor(d*4.9)].map(m=>m*.72),scale:.3,shift:d*5};if(t.quad([o,0,l+c],[o+mt,0,l+c],[o+mt,f,l+c],[o,f,l+c],[0,0,1],v,null,[.35,.35,1,1]),t.quad([o,0,l],[o,0,l+c],[o,f,l+c],[o,f,l],[-1,0,0],v,null,[.35,.35,1,1]),t.quad([o+mt,0,l+c],[o+mt,0,l],[o+mt,f,l],[o+mt,f,l+c],[1,0,0],v,null,[.35,.35,1,1]),t.quad([o,f,l+c],[o+mt,f,l+c],[o+mt,f,l],[o,f,l],[0,1,0],{layer:j.tar,scale:.16}),t.box(o-.04,f,l+c-.3,o+mt+.04,f+.5,l+c+.05,{layer:j.sidewalk,tint:[.42,.38,.45],scale:.3},"fbt"),u)for(let m=1.6;m<f-1.4;m+=2.5)for(let g of[.9,3.6]){let y=di(a*7+g,s,Math.round(m*3))>.93;t.quad([o+g,m,l+c+.03],[o+g+1.3,m,l+c+.03],[o+g+1.3,m+1.4,l+c+.03],[o+g,m+1.4,l+c+.03],[0,0,1],y?{layer:j.plaster,tint:[1,.55,.22],glow:.8}:{layer:j.tin,tint:[.09,.1,.15],rough:.3,scale:.05})}(f>6||p>.6)&&(this.roofClutter(t,o,l,f,a+50,s+50),t.frame())}}},Mt={layer:j.tar,tint:[.42,.4,.46],metal:.7,rough:.62,scale:.6};var th=96,_n=8,Dd=190,fx=`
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
}`;function px(){let r=[],t=[];for(let e=0;e<=th;e++)for(let i=0;i<_n;i++)r.push(e/th,i/_n*Math.PI*2,0);for(let e=0;e<th;e++)for(let i=0;i<_n;i++){let n=e*_n+i,s=e*_n+(i+1)%_n;t.push(n,s,n+_n,s,s+_n,n+_n)}return[new Float32Array(r),t]}var Jo=class{constructor(t){this.strokes=new ci(new Float32Array(4224*2),64,66,nn,Ve),this.strokes.needsUpdate=!0;let[e,i]=px(),n=this.geometry=new ni;n.setAttribute("position",new Pt(e,3)),n.setIndex(i);let s=(a,o)=>{let l=new Ge(new Float32Array(Dd*o),o);return l.setUsage(Hi),n.setAttribute(a,l),l};this.where=s("aWhere",4),this.what=s("aWhat",4),this.gas=s("aGas",4),this.material=new Kt({glslVersion:ee,uniforms:{...t,uStrokes:{value:this.strokes}},vertexShader:fx+`
        in vec4 aWhere, aWhat, aGas; out vec3 vP, vN; flat out vec3 vGas; out float vLit; out float vAlong;
        void main() {
          vec3 p, n; bendTube(aWhat.x, position.x, position.y, aWhat.w / aWhere.w, aWhat.z, p, n);
          // The last stretch at each end is painted black where the electrodes sit.
          float tip = min(position.x, 1. - position.x) * 63.;
          vLit = aWhat.y * smoothstep(.25, .8, tip);
          p *= aWhere.w; float s = sin(aGas.w), c = cos(aGas.w); p.xz = vec2(p.x * c + p.z * s, -p.x * s + p.z * c); n.xz = vec2(n.x * c + n.z * s, -n.x * s + n.z * c);
          vec4 w = modelMatrix * vec4(p + aWhere.xyz, 1.); vP = w.xyz; vN = n; vGas = aGas.rgb; vAlong = position.x;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:"precision highp float;"+Te+Ce+ai+Vs+`
        in vec3 vP, vN; flat in vec3 vGas; in float vLit; in float vAlong; out vec4 o; uniform float uClip;
        void main() { if (uClip > .5 && vP.y < 0.) discard; vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v, rgb, dir); o = vec4(fogged(tube(n, v, vGas, vLit, rgb), vP), 1.); }`}),this.mesh=new Ht(n,this.material),this.mesh.frustumCulled=!1,this.boards=new xi(new es(5.7,3.8),new Kt({glslVersion:ee,uniforms:t,vertexShader:"in vec3 instanceColorX; out vec3 vP; out vec2 vU; flat out float vG; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.); vP = w.xyz; vU = uv; vG = instanceColorX.x; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float;"+Te+Ce+ai+"in vec3 vP; in vec2 vU; flat in float vG; out vec4 o; void main() { float bar = .97 + .03 * step(.5, fract(vU.y * 60.)); vec2 e = smoothstep(vec2(0.), vec2(.02), vU) * smoothstep(vec2(0.), vec2(.02), 1. - vU); vec3 c = vec3(.80, .93, 1.12) * 1.9 * vG * bar * (.75 + .25 * vU.y) + vec3(.03, .035, .05); o = vec4(fogged(c * mix(.3, 1., e.x * e.y), vP), 1.); }"}),8),this.grip=new Ge(new Float32Array(24),3),this.boards.geometry.setAttribute("instanceColorX",this.grip),this.boards.count=0,this.boards.frustumCulled=!1,this.group=new ae,this.group.add(this.mesh,this.boards),this.tubes=0}syncStrokes(t){this.strokes.image.data.set(t.strokes),this.strokes.needsUpdate=!0}begin(){this.tubes=0,this.boardCount=0}put(t,e,i,n,s,a,o,l,c=0,h=1){let u=typeof a=="number"?We(a):a;for(let d=0;d<l&&this.tubes<Dd;d++){let p=this.tubes++;this.where.setXYZW(p,e,i,n,s),this.what.setXYZW(p,t,o,d*.062*(d===2?-1:1)/(d===2?2:1)*(d===2?2:1),(d?.055:.085)*h),this.gas.setXYZW(p,u[0],u[1],u[2],c)}}update(t,e,i,n){this.begin();let s=n.layers,a=n.big;for(let o of e.shops){let l=t.signs[o.h],c=t.hooks[o.h];if(!l.on||n.hide===o.h)continue;let[h,u,d]=o.sign;if(c.kind===U.BOARD){let y=this.boardCount++,b=l.lit;this.boards.setMatrixAt(y,new $t().setPosition(h,u,d)),this.grip.setXYZ(y,b,b,b),i.add(h,u-.5,d+2,19,22*b,26*b,32*b,6);continue}let p=(o.post?2.25:o.theatre?3.4:2.9)*a,f=l.lit*n.wake(o.h,l);n.chase&&(f*=n.chase(o.h,t));let v=a>1?(a-1)*p*.28:0;this.put(o.h,h,u+v,d,p,l.gas,f,o.post?Math.min(s,2):s);let m=We(l.gas),g=f*(o.post?15:21)*(a>1?1.9:1);i.add(h,u+v,d+.9,(o.post?13:16)*(a>1?1.35:1),m[0]*g,m[1]*g,m[2]*g,3)}this.finish()}finish(){this.geometry.instanceCount=this.tubes;for(let t of[this.where,this.what,this.gas,this.grip])t.needsUpdate=!0;this.boards.count=this.boardCount,this.boards.instanceMatrix.needsUpdate=!0}};var ih=[[1,.16,.34],[1,.6,.1],[.16,.5,1]],mx=[[.62,.52,.4],[.18,.22,.36],[.5,.3,.16],[.36,.16,.24],[.32,.36,.34],[.72,.64,.56],[.14,.13,.18],[.22,.34,.36],[.58,.4,.14],[.42,.38,.5]],gx=[[.86,.62,.48],[.62,.4,.27],[.36,.21,.14],[.95,.73,.6],[.48,.3,.2]],vx=[[.07,.05,.05],[.24,.12,.06],[.42,.24,.1],[.55,.53,.52],[.3,.08,.05]],Nd=0,Ud=1,xx=2,yx=3,_x=4,Mx=5,bx=6,Sx=7,eh=class{constructor(){this.p=[],this.n=[],this.a=[],this.i=[]}turn(t,e,i,n,s=0,a=0,o=0,l=0){let c=this.p.length/3;t.forEach(([u,d,p=d,f=0],v)=>{let m=t[Math.max(0,v-1)],g=t[Math.min(t.length-1,v+1)],y=(m[1]-g[1])/Math.max(.001,Math.abs(g[0]-m[0]))*Math.sign(g[0]-m[0]||1);for(let b=0;b<=e;b++){let w=b/e*Math.PI*2,A=Math.cos(w),S=Math.sin(w),x=Math.hypot(1,y);this.p.push(o+A*d,u,l+f+S*p),this.n.push(A/x,y/x,S/x),this.a.push(i,n,s,a)}});let h=e+1;for(let u=0;u<t.length-1;u++)for(let d=0;d<e;d++){let p=c+u*h+d;this.i.push(p,p+h,p+1,p+1,p+h,p+h+1)}return this}geometry(){let t=new ni;return t.setAttribute("position",new Pt(new Float32Array(this.p),3)),t.setAttribute("normal",new Pt(new Float32Array(this.n),3)),t.setAttribute("aPart",new Pt(new Float32Array(this.a),4)),t.setIndex(this.i),t}};function wx(r){let t=new eh,e=r?10:6;for(let s of[-1,1])t.turn([[.05,.062,.075],[.42,.075,.08],[.82,.1,.11]],r?7:5,yx,1,.8,s,s*.1),t.turn([[0,.01,.01,.04],[.005,.065,.12,.04],[.07,.06,.11,.035],[.1,.05,.05]],r?7:5,bx,1,.8,s,s*.1),t.turn([[.74,.045],[.98,.055],[1.22,.072],[1.32,.05]],r?7:5,Nd,2,1.28,s,s*.235),t.turn([[.66,.02],[.7,.045],[.75,.035]],5,Ud,2,1.28,s,s*.235);t.turn([[.5,.27,.24],[.62,.255,.22],[.92,.185,.155],[1.18,.215,.15],[1.31,.17,.12],[1.38,.07,.07]],e,Nd,0),t.turn([[1.3,.1,.1],[1.36,.115,.115],[1.42,.085,.085]],e,Sx,0),t.turn([[1.38,.05],[1.42,.105,.11],[1.52,.13,.135],[1.62,.115,.12],[1.69,.05]],e,Ud,3),t.turn([[1.44,.128,.12,-.03],[1.54,.15,.15,-.025],[1.65,.135,.14,-.02],[1.73,.07,.07,-.015],[1.745,.001,.001,-.015]],e,xx,3);let i=[],n=r?5:3;for(let s=0;s<=n;s++){let a=s/n*1.12;i.push([1.72+Math.cos(a)*.46,Math.sin(a)*.7+.001])}return t.turn(i.reverse(),r?16:8,_x,4),t.turn([[.86,.016],[2.24,.012]],4,Mx,4),t.geometry()}var Ex=`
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
}`,jo=class{constructor(t,e){this.group=new ae;let i=this.geometry=wx(e),n=U.FOLK+80,s=(c,h)=>{let u=new Ge(new Float32Array(n*h),h);return u.setUsage(Hi),i.setAttribute(c,u),u};this.spot=s("aSpot",4),this.kind=s("aKind",4),this.mood=s("aMood",4);let a=(c,h)=>`const vec3 ${c}[${h.length}] = vec3[${h.length}](${h.map(u=>`vec3(${u.map(d=>d.toFixed(3)).join(",")})`).join(",")});`;this.uniforms={...t,uShine:{value:1}};let o=new Kt({glslVersion:ee,uniforms:this.uniforms,side:Ae,vertexShader:Ex+a("COATS",mx)+a("SKINS",gx)+a("HAIRS",vx)+a("WANTS",ih)+`
        out vec3 vP, vN, vC, vL; flat out float vSlot; flat out float vWant;
        void main() {
          vec3 n = normal; vec3 p = pose(position, n);
          float slot = aPart.x, h = aKind.w; vec3 c;
          if (slot < .5) c = COATS[int(aKind.x)] * .8; else if (slot < 1.5) c = SKINS[int(h * 4.99)]; else if (slot < 2.5) c = HAIRS[int(fract(h * 7.7) * 4.99)];
          else if (slot < 3.5) c = vec3(.06, .06, .085) + fract(h * 5.) * .06; else if (slot < 4.5) c = WANTS[int(aKind.y)]; else if (slot < 6.5) c = vec3(.05); else c = WANTS[int(aKind.y)] * .8;
          vP = p; vN = n; vC = c; vSlot = slot; vWant = aKind.y; vL = position;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        }`,fragmentShader:"precision highp float;"+Te+Ce+ai+On+`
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
        }`});this.mesh=new Ht(i,o),this.mesh.frustumCulled=!1;let l=this.shadows=new ni;l.setAttribute("position",new Pt(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),l.setIndex([0,2,1,0,3,2]),l.setAttribute("aSpot",this.spot),l.setAttribute("aMood",this.mood),this.shade=new Ht(l,new Kt({glslVersion:ee,uniforms:t,transparent:!0,depthWrite:!1,blending:wr,premultipliedAlpha:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"precision highp float;"+Ce+`in vec4 aSpot, aMood; out vec2 vU; out float vK;
        void main() { vec3 rgb, dir; readField(vec3(aSpot.x, 1., aSpot.y), rgb, dir); vec2 l = -dir.xz; float m = length(l); l = m > 1e-4 ? l / m : vec2(0., 1.);
          float far = 1. + 2.2 * clamp(m / (dot(rgb, vec3(.35, .5, .15)) + .02), 0., 1.);
          vec2 q = position.xz * .42; q = l * (q.y * far + (far - 1.) * .36) + vec2(l.y, -l.x) * q.x;
          vU = position.xz; vK = .8; vec4 w = vec4(aSpot.x + q.x, .15 + aMood.w, aSpot.y + q.y, 1.); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"in vec2 vU; in float vK; out vec4 o; void main() { float d = length(vU); o = vec4(vec3(1. - vK * smoothstep(1., .15, d) * mix(1., .45, vU.y * .5 + .5)), 1.); }"})),this.shade.frustumCulled=!1,this.group.add(this.mesh,this.shade),this.angle=new Float32Array(U.FOLK),this.pace=new Float32Array(U.FOLK),this.dancing=new Float32Array(U.FOLK),this.count=0}update(t,e,i){let{px:n,pz:s,vx:a,vz:o,stride:l,state:c,want:h,look:u,goal:d}=t,p=this.spot.array,f=this.kind.array,v=this.mood.array,m=1-Math.exp(-i*9),g=0,y=(b,w,A,S,x,E,D,P,F,H,N)=>{let B=g++*4;p[B]=b,p[B+1]=w,p[B+2]=S,p[B+3]=x,f[B]=E,f[B+1]=D,f[B+2]=P*7.13%1,f[B+3]=P,v[B]=F,v[B+1]=H,v[B+2]=N,v[B+3]=A};for(let b=0;b<U.FOLK&&g<U.FOLK+78;b++){let w=c[b];if(w===0||w===5||w===7)continue;let A=Math.hypot(a[b],o[b]),S=this.angle[b];if(A>.08)S=Math.atan2(a[b],o[b]);else if(d[b]<t.hook_count&&(w===2||w===6)){let Z=t.hooks[d[b]];S=Math.atan2(Z.house%26+.5-n[b],Math.floor(Z.house/26)+.5-s[b])}let x=S-this.angle[b];x-=Math.round(x/6.2832)*6.2832,this.angle[b]+=x*m,this.pace[b]+=(Math.min(1,A*1.4)-this.pace[b])*m;let E=w===2&&d[b]<t.hook_count?t.signs[d[b]]:null;this.dancing[b]+=((E&&(E.gas===U.GOLD||E.gas===U.VIOLET)&&A<.3?1:0)-this.dancing[b])*m;let D=n[b]*Be,P=e.at(s[b]),F=u[b],H=(F&255)/256,N=(F&255)%10,B=(F>>3)%10<7?1-this.dancing[b]*.96:0,W=e.lift?e.lift(n[b],s[b]):.02;if(y(D,P,W,this.angle[b],l[b],N,h[b],H,this.pace[b],B,this.dancing[b]),F&256){let Z=this.angle[b];y(D+Math.cos(Z)*.55,P-Math.sin(Z)*.55,W,Z,l[b]+.5,(N+3)%10,h[b],(H+.37)%1,this.pace[b],0,this.dancing[b])}}this.count=g,this.geometry.instanceCount=this.shadows.instanceCount=g;for(let b of[this.spot,this.kind,this.mood])b.clearUpdateRanges(),b.addUpdateRange(0,g*4),b.needsUpdate=!0}};async function Fd(r){let t=await(await fetch(r)).arrayBuffer(),e=new DataView(t).getUint32(0,!0),{parts:i}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),n={};for(let s of i){let a=4+e+s.at,o=new we,l=16,c=new Float32Array(s.vertices*3),h=new Int8Array(s.vertices*3),u=new Uint8Array(s.vertices*2),d=new Uint8Array(s.vertices*3),p=new DataView(t,a,s.vertices*l);for(let f=0;f<s.vertices;f++){for(let v=0;v<3;v++)c[f*3+v]=p.getUint16(f*l+v*2,!0)*s.scale+s.low[v],h[f*3+v]=p.getInt8(f*l+8+v),d[f*3+v]=p.getUint8(f*l+12+v);u[f*2]=p.getUint8(f*l+6),u[f*2+1]=p.getUint8(f*l+7)}o.setAttribute("position",new Pt(c,3)),o.setAttribute("normal",new Pt(h,3,!0)),o.setAttribute("aRgb",new Pt(d,3,!0)),o.setAttribute("aStuff",new Pt(u,2)),o.setIndex(new Pt(new Uint16Array(t.slice(a+s.vertices*l,a+s.vertices*l+s.indices*2)),1)),n[s.name]=o}return n}function Od(r){return new Kt({glslVersion:ee,uniforms:{...r,uKey:{value:new R},uKeyColor:{value:new kt(0,0,0)},uRim:{value:new kt(1,.15,.42)},uBounce:{value:new kt(0,0,0)},uFlame:{value:new te(0,0,0,0)},uCrease:{value:1}},vertexShader:`in vec3 aRgb; in vec2 aStuff; out vec3 vP, vN, vL, vM, vC; flat out float vStuff; out float vRough;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; vL = position; vM = normal; vC = aRgb * aRgb; vStuff = aStuff.x; vRough = aStuff.y / 255.; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"precision highp float; precision highp sampler2DArray;"+Te+Ce+ai+Or+On+`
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
      }`})}function Tx(r){return[-1,1].map(t=>{let e=new xr(.0365,28,10,0,Math.PI*2,0,.8);e.rotateX(Math.PI/2),e.translate(0,0,-.0255),e.scale(1,1,.7);let i=e.attributes.position.count;e.setAttribute("aRgb",new Pt(new Float32Array(i*3).fill(1),3)),e.setAttribute("aStuff",new Pt(new Float32Array(i*2).map((s,a)=>a%2?23:5),2));let n=new Ht(e,r);return n.position.set(t*.0385,.012,.1025),n.rotation.set(4*Math.PI/180,t*16*Math.PI/180,0,"YXZ"),n})}var fi=new R,nh=new R,Ax=new R,Rx=new $t,sh=new ii,UM=new R(0,-1,0),Qo=class{constructor(t,e){let i=n=>{let s=new Ht(t[n],e);return s.userData.caster=!1,s};this.material=e,this.root=new ae,this.hips=new ae,this.hips.position.y=.985,this.waist=new ae,this.neck=new ae,this.neck.position.set(0,.625,-.014),this.bun=new ae,this.bun.position.set(0,.135,-.085),this.root.add(this.hips),this.hips.add(i("legs"),this.waist),this.waist.add(i("torso"),this.neck),this.head=new ae,this.head.position.y=.065,this.head.scale.setScalar(1.12),this.neck.add(this.head),this.head.add(i("head"),this.bun,...Tx(e)),this.bun.add(i("bun")),this.arms=[-1,1].map(n=>{let s=new ae,a=new ae,o=new ae;s.position.set(n*.158,.428,-.012),a.position.y=-.27,o.position.y=-.25;let l=i("hand");return n>0&&(l.scale.x=-1),s.add(i("upper"),a),a.add(i("fore"),o),o.add(l),this.waist.add(s),{side:n,shoulder:s,elbow:a,wrist:o,target:new R(n*.3,.9,.3),grip:new ii,at:new R(n*.3,.9,.3)}}),this.look=new R(0,1.2,2),this.gaze=this.look.clone(),this.sway=new R,this.swing=new R,this.last=new R,this.lean=0,this.leanTo=0,this.nod=0,this.t=0}update(t){this.t+=t;let e=this.t,i=o=>1-Math.exp(-t*o);this.lean+=(this.leanTo-this.lean)*i(5),this.gaze.lerp(this.look,i(7));let n=Math.sin(e*1.5)*.006;this.waist.rotation.set(this.lean+n,0,Math.sin(e*.7)*.008),this.root.updateMatrixWorld(!0),this.waist.worldToLocal(fi.copy(this.gaze)),fi.sub(this.neck.position);let s=Math.atan2(fi.x,fi.z),a=Math.atan2(-fi.y+.06,Math.hypot(fi.x,fi.z));this.waist.rotation.y=Fe.clamp(s,-1,1)*.22,this.neck.rotation.set(Fe.clamp(a,-.5,.75)*.26,Fe.clamp(s,-1.1,1.1)*.3,0,"YXZ"),this.head.rotation.set(Fe.clamp(a,-.5,.75)*.34+this.nod,Fe.clamp(s,-1.1,1.1)*.42,Math.sin(e*.9)*.015+s*-.06,"YXZ"),this.root.updateMatrixWorld(!0),this.bun.getWorldPosition(fi),this.last.lengthSq()===0&&this.last.copy(fi),nh.copy(fi).sub(this.last).divideScalar(Math.max(t,.004)),this.last.copy(fi),this.swing.addScaledVector(this.sway,-70*t).addScaledVector(nh,-t*6).multiplyScalar(Math.exp(-t*6)),this.sway.addScaledVector(this.swing,t).clampLength(0,.35),this.bun.rotation.set(-this.sway.z+Math.sin(e*1.5)*.01,0,this.sway.x);for(let o of this.arms)this.reach(o,i(16));this.root.updateMatrixWorld(!0)}reach(t,e){t.at.lerp(t.target,e);let i=this.root.scale.x,n=.27,s=.25;this.waist.worldToLocal(fi.copy(t.at)).sub(t.shoulder.position);let a=.088,o=Math.min(fi.length(),n+s+a-.004),l=s+a*.9,c=Fe.clamp(o,Math.abs(n-l)+.01,n+l-.002),h=fi.normalize(),u=(n*n+c*c-l*l)/(2*n*c),d=Math.acos(Fe.clamp(u,-1,1)),p=nh.set(t.side*.8,this.over?.42:-.75,this.over?.1:-.35).normalize(),f=Ax.crossVectors(h,p).normalize(),v=h.clone().applyAxisAngle(f,d),m=v.clone().multiplyScalar(n),g=h.clone().multiplyScalar(c).sub(m).normalize();this.aim(t.shoulder,v,f),sh.copy(t.shoulder.quaternion).invert(),this.aim(t.elbow,g.applyQuaternion(sh),f.clone().applyQuaternion(sh)),t.wrist.quaternion.slerp(t.grip,e)}aim(t,e,i){let n=e.clone().negate(),s=i.clone().addScaledVector(n,-i.dot(n)).normalize(),a=new R().crossVectors(s,n);t.quaternion.setFromRotationMatrix(Rx.makeBasis(s,n,a))}};var Gi=.42,el=48*Math.PI/180,rs=new R(0,Math.sin(el),-Math.cos(el)),Bn=new R(0,Math.cos(el),Math.sin(el)),tl=new R(0,1.14,0),kd=[0,1,2,0,2,3],il=class r{constructor(t,e){this.shared=t,this.group=new ae,this.lamp={uKey:{value:new R},uKeyColor:{value:new kt(2.1,1.38,.8)},uFlame:{value:new te}},this.material=Gs(t,{defines:{LAMP:1,DRY:1},uniforms:this.lamp}),this.skin=Od(t),Object.assign(this.skin.uniforms,this.lamp),this.dot=new Qo(e,this.skin),this.dot.root.scale.setScalar(1.2),this.group.add(this.dot.root),this.furniture(),this.torch(),this.soft(),this.chalk(),this.heatNow=0,this.busy=0,this.step=0,this.tip=new R}static async load(t,e){return new r(t,await Fd(e))}place(t,e,i){this.group.position.set(t,e,i),this.group.updateMatrixWorld(!0),this.lamp.uKey.value.set(t+.62,e+2.52,i+.12)}local(t,e,i=new R,n=.045){return i.copy(tl).addScaledVector(rs,e*Gi).addScaledVector(Bn,n).setX(t*Gi)}world(t,e,i,n){return this.local(t,e,i,n).add(this.group.position)}pick(t){let e=t.origin.clone().sub(this.group.position).sub(tl),i=(.045-e.dot(Bn))/t.direction.dot(Bn);return e.addScaledVector(t.direction,i),[e.x/Gi,e.dot(rs)/Gi]}furniture(){let t=new _e,e={layer:j.wood,tint:[.66,.6,.56],scale:1.7},i={layer:j.wood,tint:[.36,.33,.34],scale:1.6},n={layer:j.plaster,tint:[.8,.5,.2],metal:.9,rough:.45,scale:.6};for(let f=0;f<30;f++)t.box(-4.5+f*.3,-.02,-2,-4.5+f*.3+.285,.05,2.2,{...i,shift:f*.37,tint:[.36+f%3*.04,.33+f%3*.03,.34]},"ft");let s=(f,v,m)=>[f,tl.y+rs.y*v+Bn.y*m,tl.z+rs.z*v+Bn.z*m],a=f=>[f[0],rs.y*f[1]+Bn.y*f[2],rs.z*f[1]+Bn.z*f[2]],o=(f,v,m,g,y,b,w,A=1)=>{let S=(x,E,D,P,F)=>t.quad(s(...x),s(...E),s(...D),s(...P),a(F),w,[[x[0],x[1]],[E[0],E[1]],[D[0],D[1]],[P[0],P[1]]].map(H=>[H[0]*A,H[1]*A]));S([f,v,b],[g,v,b],[g,y,b],[f,y,b],[0,0,1]),S([f,y,b],[g,y,b],[g,y,m],[f,y,m],[0,1,0]),S([g,v,b],[g,v,m],[g,y,m],[g,y,b],[1,0,0]),S([f,v,m],[f,v,b],[f,y,b],[f,y,m],[-1,0,0]),S([f,v,m],[g,v,m],[g,v,b],[f,v,b],[0,-1,0])},l=.8,c=.54;o(-l,-c,-.03,l,c,0,{layer:j.plaster,tint:[.105,.115,.145],rough:.85,scale:.8}),o(-l-.07,c,-.05,l+.07,c+.075,.035,e),o(-l-.07,-c-.1,-.05,l+.07,-c,.035,e),o(-l-.07,-c,-.05,-l,c,.035,e),o(l,-c,-.05,l+.07,c,.035,e),o(-l-.07,-c-.16,0,l+.07,-c-.1,.14,e);for(let f of[-l-.03,l+.03])for(let v of[-c-.06,c+.03])o(f-.022,v-.022,.035,f+.022,v+.022,.046,n);for(let f of[-1,1])t.tube([f*.74,.05,.52],[f*.7,.92,.12],.035,.035,i,8),t.tube([f*.74,.05,-.42],[f*.7,1.22,-.3],.035,.035,i,8),t.tube([f*.74,.35,.42],[f*.74,.35,-.38],.022,.022,i,6);let h=(f,v=.09)=>s(f,-c-.095,v);{let[f,v,m]=h(.58);t.tube([f-.12,v+.02,m],[f+.1,v+.02,m+.01],.012,.012,n,6,!0),t.tube([f-.06,v+.02,m+.035],[f+.14,v+.02,m+.03],.009,.009,Mt,6,!0)}t.box(-1.95,.78,-.35,-1.15,.84,.35,e,"fblrt");for(let f of[-1.9,-1.2])for(let v of[-.3,.3])t.box(f-.03,.05,v-.03,f+.03,.78,v+.03,i);t.box(-1.86,.84,-.16,-1.24,1.24,.14,{layer:j.wood,tint:[.62,.44,.34],scale:1.8,rough:.55}),t.box(-1.88,1.24,-.18,-1.22,1.27,.16,{layer:j.wood,tint:[.46,.32,.26],scale:1.8,rough:.55},"fblrt"),t.quad([-1.8,.9,.145],[-1.52,.9,.145],[-1.52,1.18,.145],[-1.8,1.18,.145],[0,0,1],{layer:j.leather,tint:[.9,.66,.42],scale:3});for(let f=0;f<7;f++)t.box(-1.8,.915+f*.037,.145,-1.52,.925+f*.037,.155,i,"ft");t.quad([-1.47,1.04,.145],[-1.29,1.04,.145],[-1.29,1.17,.145],[-1.47,1.17,.145],[0,0,1],{layer:j.plaster,tint:[1,.62,.22],glow:1.5}),t.box(-1.36,1.04,.145,-1.352,1.17,.152,{layer:j.plaster,tint:[.8,.1,.05],glow:.8},"f");for(let f of[-1.43,-1.33])t.tube([f,.96,.14],[f,.96,.19],.028,.024,n,12,!0);t.tube([-1.28,1.27,-.1],[-1.05,1.95,-.3],.006,.004,n,4),t.tube([-1.72,.84,.24],[-1.72,.95,.24],.04,.045,{layer:j.plaster,tint:[.8,.3,.25]},12),t.tube([-1.72,.945,.24],[-1.72,.946,.24],.04,.04,{layer:j.tar,tint:[.3,.15,.1]},12,!0);for(let f of[1.55,2.95])t.box(f-.035,.05,-1.05,f+.035,2.25,-.98,i);for(let f of[1.55,2.95])t.box(f-.035,.05,-.62,f+.035,2.25,-.55,i);for(let f of[.62,1.18,1.74])t.box(1.5,f,-1.08,3,f+.05,-.52,e,"fblrtd");this.bottles=[];for(let f=0;f<7;f++){let v=1.68+f%4*.34,m=f<4?.05:.67,g=-.7,y=We(f).map(w=>.1+w*.75),b={layer:j.plaster,tint:y,metal:.35,rough:.7,scale:.8};t.tube([v,m,g],[v,m+.42,g],.085,.085,b,14),t.tube([v,m+.42,g],[v,m+.5,g],.085,.03,b,14),t.tube([v,m+.5,g],[v,m+.56,g],.022,.022,n,8,!0),t.tube([v-.035,m+.535,g],[v+.035,m+.535,g],.009,.009,n,5),t.tube([v,m+.3,g],[v,m+.34,g],.0865,.0865,{layer:j.plaster,tint:[.9,.86,.78]},14)}t.tube([1.35,.05,-.35],[1.35,2.75,-.35],.032,.026,Mt,8),t.tube([1.35,2.75,-.35],[.95,2.98,-.1],.024,.022,Mt,7),t.tube([.95,2.98,-.1],[.62,2.86,.12],.022,.018,Mt,7),t.tube([.62,2.56,.12],[.62,2.74,.12],.25,.07,{layer:j.tin,tint:[.16,.28,.24],metal:.5,rough:.7,scale:.8},20),t.tube([.62,2.74,.12],[.62,2.86,.12],.07,.03,{layer:j.tin,tint:[.16,.28,.24],metal:.5,scale:.8},14),t.tube([.62,2.56,.12],[.62,2.555,.12],.21,.21,{layer:j.plaster,tint:[1,.74,.38],glow:4.5},18,!0);for(let f=0;f<=10;f++)t.tube([-4.5+f*.9,0,-2],[-4.5+f*.9,.98,-2],.025,.025,Mt,6);for(let f of[.5,.98])t.tube([-4.5,f,-2],[4.5,f,-2],.025,.025,Mt,6);for(let f of[-3.1,2.5]){t.box(f-.7,.05,-1.9,f+.7,.38,-1.55,e);for(let v=0;v<26;v++){let m=f-.62+v*.05,g=.42+v*37%11*.034;t.tube([m,.36,-1.72+(v%3-1)*.09],[m+(v*13%7-3)*.03,g,-1.72+(v%3-1)*.13],.055,.008,{layer:j.leather,tint:[.24+v%4*.05,.62,.26],rough:1.1},5)}}for(let f of[-4.3,4.3])t.tube([f,0,-1.9],[f,2.9,-1.9],.035,.03,Mt,6);this.bulbs=[];for(let f=1;f<16;f++){let v=-4.3+f*.5375,m=2.85-Math.sin(f/16*Math.PI)*.42;t.tube([v,m-.05,-1.9],[v,m-.12,-1.9],.012,.034,{layer:j.plaster,tint:[1,.62,.26],glow:2.6},8,!0),this.bulbs.push([v,m])}for(let f=0;f<16;f++){let v=m=>[-4.3+m*.5375,2.85-Math.sin(m/16*Math.PI)*.42,-1.9];t.tube(v(f),v(f+1),.007,.007,Mt,3)}t.tube([-3.9,2.12,-1.35],[-1.1,2.12,-1.35],.022,.022,n,7);for(let f of[-3.9,-1.1])t.tube([f,.05,-1.35],[f,2.12,-1.35],.028,.024,Mt,7);let u=new Ht(t.geometry(),this.material);u.userData.caster=!0,this.group.add(u);let d=new _e,p={layer:j.plaster,tint:[.6,.8,.85]};for(let f=0;f<9;f++)d.tube([1.66+f*.045,1.24,-.66-f%3*.05],[1.62+f*.05,1.68+f%4*.02,-.74-f%3*.05],.014,.014,p,7,!0);for(let f=0;f<6;f++){let v=.15-f%3*.012,m=1.81+f%3*.04,g=1.85+Math.floor(f/3)*.42;for(let y=0;y<20;y++){let b=y/20*6.2832,w=(y+1)/20*6.2832;d.tube([g+Math.cos(b)*v,m,-.78+Math.sin(b)*v],[g+Math.cos(w)*v,m,-.78+Math.sin(w)*v],.015,.015,p,6)}}for(let f=0;f<5;f++)d.tube([2.45+f*.1,1.24,-.8],[2.45+f*.1,1.42+f%2*.08,-.8],.035,.03,p,10);this.glass=new Ht(d.geometry(),this.clear()),this.group.add(this.glass)}clear(){return new Kt({glslVersion:ee,uniforms:{...this.shared,...this.lamp},transparent:!0,depthWrite:!1,vertexShader:"out vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float;"+Te+Ce+"in vec3 vP, vN; out vec4 o; uniform vec3 uKey; void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v * .3, rgb, dir); float f = pow(1. - abs(dot(n, v)), 2.); vec3 h = normalize(normalize(uKey - vP) + v); o = vec4((vec3(.5, .75, .85) * .35 + rgb * .5) * f + pow(max(dot(n, h), 0.), 90.) * vec3(1., .8, .5) * 1.6, 1.); o.a = .12 + f * .5; }"})}torch(){let t=new _e,e={layer:j.plaster,tint:[.85,.52,.2],metal:.95,rough:.4,scale:1};t.tube([0,.14,0],[0,-.1,0],.02,.018,{layer:j.leather,tint:[.5,.3,.25],scale:3},10,!0),t.tube([0,-.1,0],[0,-.3,0],.012,.01,e,10),t.tube([0,-.3,0],[0,-.4,0],.016,.013,e,12),t.tube([0,-.085,0],[0,-.115,0],.025,.025,e,12),this.wand=new Ht(t.geometry(),this.material),this.group.add(this.wand);let i=new we;i.setAttribute("position",new Pt(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),i.setIndex(kd),this.flame=new Ht(i,new Kt({glslVersion:ee,transparent:!0,depthWrite:!1,blending:Dn,side:Ae,uniforms:{...this.shared,uFrom:{value:new R},uTo:{value:new R},uForce:{value:0}},vertexShader:"uniform vec3 uFrom, uTo; out vec2 vU; void main() { vec3 d = uTo - uFrom, s = normalize(cross(d, cameraPosition - uFrom)); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uFrom + d * position.y * 1.55 + s * position.x * .085, 1.); }",fragmentShader:"precision highp float;"+Te+"in vec2 vU; out vec4 o; uniform float uTime, uForce; void main() { float y = vU.y, n = vnoise(vec2(vU.x * 3., y * 4. - uTime * 11.)) - .5, x = abs(vU.x + n * .5 * y); float w = .34 * (1. - y) + .10 + .18 * smoothstep(.45, .8, y) * (1. - y); float body = smoothstep(w, w * .25, x) * smoothstep(1., .55, y); float core = smoothstep(.15 * (1. - y / .55), 0., x) * step(y, .55); o = vec4((vec3(.10, .30, 1.) * body * 1.5 + vec3(.5, .8, 1.) * core * 1.6 + vec3(1., .42, .10) * body * smoothstep(.45, .9, y) * 2.) * uForce, 1.); }"})),this.flame.frustumCulled=!1,this.group.add(this.flame)}soft(){this.raw=new ci(new Float32Array(512*4),512,1,Ee,Ve);let t=new we;t.setAttribute("position",new Pt(new Float32Array(360*10*3),3));let e=360,i=10,n=t.attributes.position.array,s=[];for(let a=0;a<e;a++)for(let o=0;o<i;o++)n.set([a/(e-1),o/i*6.28318,0],(a*i+o)*3);for(let a=0;a<e-1;a++)for(let o=0;o<i;o++){let l=a*i+o,c=a*i+(o+1)%i;s.push(l,c,l+i,c,c+i,l+i)}t.setIndex(s),this.tube=new Ht(t,new Kt({glslVersion:ee,uniforms:{...this.shared,...this.lamp,uRaw:{value:this.raw},uDots:{value:0},uGas:{value:new R(1,.1,.2)},uFill:{value:0},uLit:{value:0},uFade:{value:1}},vertexShader:`uniform highp sampler2D uRaw; uniform float uDots; out vec3 vP, vN; out float vHeat, vA;
        vec4 at(float i) { i = clamp(i, 0., uDots - 1.); float lo = floor(i); return mix(texelFetch(uRaw, ivec2(int(lo), 0), 0), texelFetch(uRaw, ivec2(int(min(lo + 1., uDots - 1.)), 0), 0), i - lo); }
        void main() { float i = position.x * (uDots - 1.); vec4 a = at(i - 1.6), b = at(i + 1.6), m = at(i - .8), n = at(i + .8), c = at(i);
          vec2 q = c.xy * .36 + (m.xy + n.xy) * .22 + (a.xy + b.xy) * .10; vec2 t = normalize(b.xy - a.xy + 1e-6); vec2 s = vec2(-t.y, t.x);
          float r = .055 * (1. + .10 * c.z) * step(.0005, position.x) * step(position.x, .9995);
          vec3 l = vec3(s * cos(position.y), sin(position.y)); vec3 e = vec3(q, 0.) + l * r;
          vHeat = c.z; vA = position.x; vec4 w = modelMatrix * vec4(e, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * l); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"precision highp float;"+Te+Ce+ai+Vs+`in vec3 vP, vN; in float vHeat, vA; out vec4 o; uniform vec3 uKey, uKeyColor, uGas; uniform float uFill, uLit;
        void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v * .4, rgb, dir);
          float f = max(dot(n, v), 0.), rim = pow(1. - f, 2.2); vec3 h = normalize(normalize(uKey - vP) + v);
          vec3 glass = vec3(.035, .052, .062) + rgb * .05 + (vec3(.30, .46, .54) + rgb * .3) * rim * .7 + pow(max(dot(n, h), 0.), 110.) * vec3(1.6, 1.3, .9) + vec3(.10, .15, .17) * smoothstep(.80, .97, f);
          float t = clamp(vHeat, 0., 1.); vec3 hot = mix(vec3(.9, .08, .005), vec3(1.7, .62, .10), smoothstep(.35, 1., t)) * smoothstep(.02, .75, t) * (.5 + .7 * f);
          vec3 c = glass + hot;
          float in_ = smoothstep(uFill + .015, uFill - .015, vA) * step(.001, uFill);
          c = mix(c, tube(n, v, uGas, uLit, rgb) + glass * (1. - uLit) * .7 + uGas * .10 * (1. - uLit), in_);
          o = vec4(fogged(c, vP), 1.); }`})),this.tube.frustumCulled=!1,this.sheet=new ae,this.sheet.matrixAutoUpdate=!1,this.sheet.matrix.makeBasis(new R(Gi,0,0),rs.clone().multiplyScalar(Gi),Bn.clone().multiplyScalar(Gi)).setPosition(this.local(0,0)),this.sheet.add(this.tube),this.group.add(this.sheet)}chalk(){this.line=new ci(new Float32Array(256),64,1,Ee,Ve);let t=256,e=new Float32Array(t*6),i=[];for(let a=0;a<t;a++)if(e.set([a/(t-1),-1,0,a/(t-1),1,0],a*6),a<t-1){let o=a*2;i.push(o,o+1,o+2,o+1,o+3,o+2)}let n=new we;n.setAttribute("position",new Pt(e,3)),n.setIndex(i),this.ghost=new Ht(n,new Kt({glslVersion:ee,transparent:!0,depthWrite:!1,side:Ae,uniforms:{...this.shared,uLine:{value:this.line},uSize:{value:1.9},uShow:{value:0},uDone:{value:0}},vertexShader:`uniform highp sampler2D uLine; uniform float uSize; out vec2 vU; vec2 at(float i) { i = clamp(i, 0., 63.); float lo = floor(i); return mix(texelFetch(uLine, ivec2(int(lo), 0), 0).xy, texelFetch(uLine, ivec2(int(min(lo + 1., 63.)), 0), 0).xy, i - lo); }
        void main() { float i = position.x * 63.; vec2 a = at(i - .7), b = at(i + .7), t = normalize(b - a + 1e-6); vec2 p = at(i) * uSize + vec2(-t.y, t.x) * position.y * .036; vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, -.085, 1.); }`,fragmentShader:"precision highp float;"+Te+"in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float grain = vnoise(vec2(vU.x * 460., vU.y * 5.)) * .6 + vnoise(gl_FragCoord.xy * .7) * .4; float dash = smoothstep(.06, .16, abs(fract(vU.x * 26. - uTime * .35) - .5)); float ahead = smoothstep(.16, 0., abs(vU.x - uDone - .07)); float start = smoothstep(.03, .0, vU.x) * step(uDone, .001); float a = smoothstep(1., .55, abs(vU.y)) * smoothstep(.18, .55, grain) * dash; vec3 c = mix(vec3(.80, .78, .72), vec3(1., .85, .5), ahead); o = vec4(c * (.75 + ahead * .8), a * uShow * mix(.62, 1., ahead) * mix(1., .25, step(vU.x, uDone))); }"})),this.ghost.frustumCulled=!1,this.sheet.add(this.ghost);let s=new we;s.setAttribute("position",new Pt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex(kd),this.dotMark=new Ht(s,new Kt({glslVersion:ee,transparent:!0,depthWrite:!1,uniforms:{uTime:this.shared.uTime,uShow:this.ghost.material.uniforms.uShow,uDone:this.ghost.material.uniforms.uDone},vertexShader:"out vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * .20, 0., 1.); }",fragmentShader:"in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float r = length(vU), p = fract(uTime * .55); float a = smoothstep(.05, .0, abs(r - .32)) + smoothstep(.10, 0., abs(r - .32 - p * .6)) * (1. - p) * .7 + smoothstep(.16, .08, r); o = vec4(1., .82, .45, a * uShow * step(uDone, .0005)); }"})),this.sheet.add(this.dotMark)}setGhost(t){let e=this.line.image.data;if(this.outline=t,!!t){for(let i=0;i<64;i++)e[i*4]=t[i*2],e[i*4+1]=t[i*2+1];this.line.needsUpdate=!0,this.dotMark.position.set(t[0]*1.9,t[1]*1.9,-.05)}}readTube(t){let e=this.raw.image.data,i=t.dots;for(let n=0;n<i;n++)e[n*4]=t.raw_x[n],e[n*4+1]=t.raw_y[n],e[n*4+2]=t.raw_heat[n],e[n*4+3]=t.raw_strain[n];this.raw.needsUpdate=!0,this.tube.material.uniforms.uDots.value=i,this.tube.visible=i>1}update(t,e,i,n){let s=t.bending===1,a=this.group.position,o=this.v??=new R,l=this.w??=new R,c=this.dot,h=this.ghost.material.uniforms;h.uShow.value+=((i.ghost?1:0)-h.uShow.value)*Math.min(1,e*6),h.uDone.value=i.done??0,c.over=!0;let u=s?t.tip_x:i.aim?i.aim[0]:.3,d=s?t.tip_y:i.aim?i.aim[1]:-.2;this.local(u,d,o,.05),this.tip.lerp(o,s?1:1-Math.exp(-e*9)),this.heatNow+=((s?.75+.35*t.heat:i.near>.5&&!i.done1?.32:.12)-this.heatNow)*Math.min(1,e*8),this.step+=(Fe.clamp(this.tip.x*.8+.1,-.55,.75)-this.step)*(1-Math.exp(-e*4)),c.root.position.set(this.step,0,-.8),c.leanTo=s?.34+(.2-d)*.1:i.pose==="switch"?.1:i.near>.5?.24:.04,i.look?c.look.copy(i.look):c.look.copy(this.tip).add(a);let p=c.arms[0],f=c.arms[1];l.set(this.step-.1,1.8,-.34).sub(this.tip).normalize();let v=o.copy(this.tip).addScaledVector(l,.47);i.pose==="wave"&&v.set(this.step-.45,1.95+Math.sin(c.t*7)*.04,-.45),p.target.copy(v).add(a),p.grip.setFromUnitVectors(Cx,Ix.copy(l).applyQuaternion(this.q??=new ii)),s&&t.dots>4&&t.raw_x[0]*Gi>this.tip.x+.26?this.local(Fe.clamp(t.raw_x[0],this.step/Gi-.3,this.step/Gi+1.4),Math.max(t.raw_y[0],.2),o,.06):this.local((this.step+.34)/Gi,1.36,o,.06),f.target.copy(o).add(a),c.update(e),p.wrist.updateWorldMatrix(!0,!1),o.set(0,-.082,.03).applyMatrix4(p.wrist.matrixWorld).sub(a),this.wand.position.copy(o),l.copy(this.tip).sub(o);let m=l.length();l.normalize(),this.wand.quaternion.setFromUnitVectors(Px,l);let g=this.flame.material.uniforms;g.uFrom.value.copy(o).addScaledVector(l,.4).add(a),g.uTo.value.copy(m>.42?this.tip:o.addScaledVector(l,.52)).add(a),g.uForce.value=this.heatNow;let y=1+Math.sin(c.t*23)*.05+Math.sin(c.t*37)*.04;this.lamp.uFlame.value.set(a.x+this.tip.x,a.y+this.tip.y+.05,a.z+this.tip.z+.16,this.heatNow*.16*y),n.add(a.x+.62,a.y+2.4,a.z+.3,8,1.5,.92,.46,1.5),n.add(a.x+this.tip.x,a.y+this.tip.y+.2,a.z+.3,3.5,.5*this.heatNow,.24*this.heatNow,.15*this.heatNow,.8);for(let b of[-3,0,3])n.add(a.x+b,a.y+2.4,a.z-1.9,6,.8,.44,.2,1.5)}},Cx=new R(1,0,0),Px=new R(0,-1,0),Ix=new R;var nl=Math.PI/180,Bd=r=>r*r*r*(r*(r*6-15)+10),sl=class{constructor(t){this.camera=t,this.mix=1,this.goal=1,this.pan=new _t,this.panTo=new _t,this.zoom=1,this.zoomTo=1,this.shake=0,this.calm=!1,this.eye=new R,this.at=new R,this.a={eye:new R,at:new R},this.b={eye:new R,at:new R},this.pad={left:0,right:0,top:0,bottom:0},this.special=null}fit(t,e){this.street=t,this.bench=e,this.panTo.set(0,0),this.pan.set(0,0),this.zoom=this.zoomTo=1}frame(){let t=this.street,e=this.camera.fov*nl/2,i=t.wide*Be,n=this.camera.aspect,s=t.length,a=i*.98/(2*Math.tan(e)*n),o=s*.98/(2*Math.tan(e)),l=Math.max(a,o),c=Math.min(a,o)*(n<1?1.06:1);return{far:n<1?Math.min(l,c*1.18):l*.93,whole:l,W:i,tall:s,half:e,aspect:n}}limits(){let t=this.frame(),e=t.far/this.zoomTo,i=e*Math.tan(t.half)*t.aspect,n=e*Math.tan(t.half)/.74;return[Math.max(0,t.W/2-i*.86),Math.max(0,t.tall/2-n*.72)+(this.zoomTo>1.05?6:0)]}move(t,e){let[i,n]=this.limits();this.panTo.set(Fe.clamp(this.panTo.x+t,-i,i),Fe.clamp(this.panTo.y+e,-n,n))}scale(t){let e=this.frame();this.zoomTo=Fe.clamp(this.zoomTo*t,Math.min(1,e.far/(e.whole*1.02)),3.4),this.move(0,0)}focus(t,e,i){i&&(this.zoomTo=i);let n=this.street;this.panTo.set(t-n.wide*Be/2,e-n.length/2),this.move(0,0)}metresPerPixel(t){let e=this.frame();return 2*e.far/this.zoom*Math.tan(e.half)/t}update(t,e,i){let n=this.camera,s=this.street,a=this.bench.group.position,o=1-Math.exp(-t*7),l=this.calm?1.1:.62;this.mix+=Fe.clamp(this.goal-this.mix,-t*l,t*l),this.pan.lerp(this.panTo,o),this.zoom+=(this.zoomTo-this.zoom)*o;let c=n.fov*nl/2,h=n.aspect,u=1-(this.pad.left+this.pad.right)/e,d=1-(this.pad.top+this.pad.bottom)/i,p=Math.max(1.98/(2*Math.tan(c)*h*u),2.02/(2*Math.tan(c)*d)),f=25*nl;this.a.at.set(a.x,a.y+1.46,a.z-.18),this.a.eye.set(a.x,this.a.at.y+Math.sin(f)*p,this.a.at.z+Math.cos(f)*p);let v=this.frame(),m=Fe.lerp(45,38,Fe.clamp((this.zoom-1)/2,0,1))*nl,g=v.far/this.zoom;this.b.at.set(s.wide*Be/2+this.pan.x,1.5,s.length/2+this.pan.y+1),this.b.eye.set(this.b.at.x,this.b.at.y+Math.sin(m)*g,this.b.at.z+Math.cos(m)*g);let y=Bd(1-this.mix);if(this.eye.lerpVectors(this.a.eye,this.b.eye,y),this.at.lerpVectors(this.a.at,this.b.at,Bd(Math.min(1,(1-this.mix)*1.15))),this.eye.y+=Math.sin(y*Math.PI)*3,this.special&&this.special(this,t),n.position.copy(this.eye),this.shake>.001){this.shake*=Math.exp(-t*7);let w=performance.now()/1e3;n.position.x+=Math.sin(w*51)*this.shake,n.position.y+=Math.sin(w*43)*this.shake}n.up.set(0,1,0),n.lookAt(this.at);let b=this.mix>.5?1:0;this.ox=(this.ox??0)+((this.pad.right-this.pad.left)/2*(b?1:.8)-(this.ox??0))*o,this.oy=(this.oy??0)+((this.pad.bottom-this.pad.top)/2*(b?1:.6)-(this.oy??0))*o,n.setViewOffset(e,i,this.ox,this.oy,e,i)}};var De=6.7,zn=U.W,Vi={layer:j.plaster,tint:[1.15,.95,.7],scale:.4,glow:.34},kr={layer:j.tin,tint:[.16,.62,.5],metal:.2,rough:.6,scale:.25,glow:.3},rl={layer:j.wood,tint:[.62,.52,.46],scale:.5},Ci=(r,t=[1,.68,.32])=>({layer:j.plaster,tint:t,glow:r,scale:.3}),al=r=>(r=Math.max(0,Math.min(1,r)),r*r*(3-2*r)),ol=class{constructor(t){this.shared=t,this.group=new ae,this.solid=Gs(t),this.boatParts=this.boat(),this.tramParts=this.tram(),this.busParts=this.bus(),this.cars=[0,1].map(()=>this.part(this.tramParts)),this.ferry=this.part(this.boatParts),this.coach=this.part(this.busParts),this.lift=0,this.busAt=-1,this.sign=null}part(t){let e=new Ht(t,this.solid);return e.visible=!1,e.userData.caster=!1,e}build(t,e){this.street=e;for(let n of this.group.children)n.userData.built&&n.geometry.dispose();this.group.clear(),this.group.add(...this.cars,this.ferry,this.coach);for(let n of[...this.cars,this.ferry,this.coach])n.visible=!1;this.leaves=[],this.busAt=-1,this.sign=null,this.rowers=null,this.stops=Array.from({length:t.stop_count},(n,s)=>this.spot(Number(t.stops[s]))),this.stops.length>1&&this.line();let i=[];for(let n=0;n<zn*U.H;n++)t.tiles[n]===U.BRIDGE&&this.bridge(n%zn,Math.floor(n/zn)),t.tiles[n]===U.WATER&&i.push(Math.floor(n/zn));this.canal=i.length?e.at(i[0]+.5):null,e.ferryAt=this.canal===null?null:[1,3.5,this.canal],t.pylon_count&&this.skyline(t)}fixed(t,e=!0){let i=new Ht(t.geometry(),this.solid);return i.userData.built=!0,i.userData.caster=e,this.group.add(i),i}spot(t){return[(t%zn+.5)*Be,this.street.at(Math.floor(t/zn)+.5),t]}line(){let t=new _e,e=this.stops.length,i={...Mt,tint:[.5,.62,.62],glow:.1};this.bulbs=[],this.stops.forEach(([n,s],a)=>{let[o,l]=this.stops[(a+1)%e],c=Math.hypot(o-n,l-s);if(!(e===2&&a===1)){t.frame(n,0,s,Math.atan2(-(l-s),o-n));for(let h of[-.95,.95])t.box(-.5,De-.62,h-.09,c+.5,De-.12,h+.09,i,"fblrtd"),t.box(-.5,De-.12,h*.72-.05,c+.5,De,h*.72+.05,{...Mt,tint:[.8,.8,.85],rough:.4},"fbt");for(let h=0;h<c;h+=.95)t.box(h,De-.2,-1.15,h+.3,De-.1,1.15,{...rl,tint:[.34,.3,.32]},"fblrtd");for(let h=3.2,u=0;h<c-2;h+=7.2,u++){for(let d of[-1,1])t.tube([h,0,d*1.5],[h,De-.6,d*.95],.15,.12,i,7),t.tube([h,0,d*1.5],[h,.5,d*1.5],.3,.22,i,7);t.tube([h,2.4,-1.3],[h,De-1.1,1.05],.05,.05,i,4),t.tube([h,2.4,1.3],[h,De-1.1,-1.05],.05,.05,i,4),t.box(h-.12,De-.9,-1.2,h+.12,De-.62,1.2,i,"fblrtd");for(let d of[-1,1])t.tube([h,De-.15,d*1.12],[h,De+.5,d*1.12],.03,.03,i,4),t.box(h-.09,De+.42,d*1.12-.09,h+.09,De+.62,d*1.12+.09,Ci(3.2,[1,.62,.26]),"fblrt");if(u%2===0){let d=h/c;this.bulbs.push([n+(o-n)*d,De+.2,s+(l-s)*d])}}}});for(let[n,s]of this.stops){t.frame();let a=De-.15;t.box(n-2.9,a-.2,s-3.3,n+2.9,a,s-1.25,rl,"fblrtd");for(let o of[-2.6,2.6])t.tube([n+o,0,s-3],[n+o,a,s-3],.12,.12,i,7),t.tube([n+o,a,s-3],[n+o,a+2.7,s-3],.07,.06,i,6);t.quad([n-3.1,a+2.5,s-1.1],[n+3.1,a+2.5,s-1.1],[n+3.1,a+2.95,s-3.5],[n-3.1,a+2.95,s-3.5],[0,.98,.18],kr),t.quad([n+3.1,a+2.46,s-1.1],[n-3.1,a+2.46,s-1.1],[n-3.1,a+2.9,s-3.5],[n+3.1,a+2.9,s-3.5],[0,-.98,-.18],Vi),t.box(n-3.1,a+2.3,s-1.16,n+3.1,a+2.55,s-1.04,Vi);for(let o of[-1.8,0,1.8])t.box(n+o-.3,a+2.2,s-2.2,n+o+.3,a+2.3,s-2,Ci(2.4),"fblrd");for(let o=0;o<11;o++)t.box(n+2.9+o*.34,a-.2-(o+1)*(a/11.6),s-3.2,n+3.3+o*.34,a-(o+1)*(a/11.6),s-2.1,{...Mt,tint:[.36,.4,.42]},"fblrt")}this.fixed(t)}tram(){let t=new _e,e=3.3,i=1;t.box(-e,.25,-i,e,1.05,i,kr,"fblr"),t.box(-e-.02,1,-i-.03,e+.02,1.1,i+.03,Vi),t.box(-e,.62,-i-.02,e,.68,i+.02,{...Vi,tint:[1.1,.7,.3]}),t.box(-e,1.1,-i+.04,e,1.92,i-.04,Ci(1.5),"fblr");for(let n=0;n<=8;n++)for(let s of[-1,1])t.box(-e+n*e/4-.06,1.1,s>0?i-.06:-i,-e+n*e/4+.06,1.94,s>0?i:-i+.06,kr);t.box(-e-.08,1.92,-i-.06,e+.08,2.08,i+.06,Vi,"fblrtd"),t.box(-e+.5,2.08,-i*.62,e-.5,2.34,i*.62,{...kr,tint:[.24,.5,.44]});for(let n of[-1,1])t.box(n*e-(n<0?.3:0),.3,-i*.7,n*e+(n>0?.3:0),1,i*.7,kr,"fblrt"),t.box(n*(e+.3)-.03,.6,-.16,n*(e+.3)+.03,.86,.16,Ci(5,[1,.86,.56]),"lr"),t.tube([n*2.1,.2,-i*.8],[n*2.1,.2,i*.8],.22,.22,Mt,9);return t.tube([0,2.3,0],[-.9,3,0],.03,.03,Mt,4),t.tube([-.9,3,0],[0,3.6,0],.03,.03,Mt,4),t.geometry()}bus(){let t=new _e,e=3.2,i=1.05,n={layer:j.tin,tint:[1,.2,.16],metal:.2,rough:.55,scale:.25,glow:.3};t.box(-e,.4,-i,e,1.3,i,n,"fblrt"),t.box(-e,1.3,-i+.03,e-.1,2.15,i-.03,Ci(1.3),"fblr"),t.box(-e-.03,1.22,-i-.03,e+.03,1.33,i+.03,Vi);for(let s=0;s<=6;s++)for(let a of[-1,1])t.box(-e+s*e/3-.07,1.3,a>0?i-.05:-i,-e+s*e/3+.07,2.18,a>0?i:-i+.05,n);t.box(-e-.04,2.15,-i-.04,e+.04,2.5,i+.04,n,"fblrtd");for(let[s,a]of[[-2,-i],[-2,i],[2,-i],[2,i]])t.tube([s,.42,a-.12],[s,.42,a+.12],.42,.42,{layer:j.tar,tint:[.3,.3,.34]},14,!0);for(let s of[-.7,.7])t.box(e-.01,.62,s-.15,e+.05,.86,s+.15,Ci(6,[1,.86,.6]),"r"),t.box(-e-.05,.62,s-.12,-e+.01,.8,s+.12,Ci(3,[1,.08,.04]),"l");return t.geometry()}boat(){let t=new _e,e={layer:j.tin,tint:[.14,.34,.62],metal:.1,rough:.6,scale:.3,glow:.3},i=10,n=[],s=[];for(let a=0;a<=i;a++){let o=a/i,l=-3.8+o*8,c=1.45*Math.pow(Math.sin(Math.min(1,.28+o*.72)*Math.PI/1.02*(o>.5,1)),.55)*(o>.86?(1-o)/.14*.86+.06:1);n.push([l,.75+o*o*.5,c]),s.push([l*.92,-.3,c*.7])}for(let a=0;a<i;a++)for(let o of[1,-1]){let l=[s[a][0],s[a][1],s[a][2]*o],c=[s[a+1][0],s[a+1][1],s[a+1][2]*o],h=[n[a+1][0],n[a+1][1],n[a+1][2]*o],u=[n[a][0],n[a][1],n[a][2]*o];o>0?t.quad(l,c,h,u,[0,.3,.95],e):t.quad(c,l,u,h,[0,.3,-.95],e);let d=p=>[p[0],p[1]+.16,p[2]];o>0?t.quad(u,h,d(h),d(u),[0,0,1],Vi):t.quad(h,u,d(u),d(h),[0,0,-1],Vi)}for(let a=0;a<i;a++)t.quad([n[a][0],n[a][1],n[a][2]],[n[a+1][0],n[a+1][1],n[a+1][2]],[n[a+1][0],n[a+1][1],-n[a+1][2]],[n[a][0],n[a][1],-n[a][2]],[0,1,0],rl);t.quad([n[0][0],n[0][1],-n[0][2]],[s[0][0],s[0][1],-s[0][2]],[s[0][0],s[0][1],s[0][2]],[n[0][0],n[0][1],n[0][2]],[-1,0,0],e),t.box(-2.6,.8,-.95,1.2,1.2,.95,Vi),t.box(-2.55,1.2,-.9,1.15,1.9,.9,Ci(1.7),"fblr");for(let a=0;a<=6;a++)for(let o of[-1,1])t.box(-2.6+a*.63-.05,1.2,o*.92-.05,-2.6+a*.63+.05,1.92,o*.92+.05,Vi);t.box(-2.75,1.9,-1.08,1.35,2.02,1.08,{...e,tint:[.5,.16,.14]},"fblrtd"),t.box(-.2,2.02,-.6,1,2.75,.6,Vi),t.box(.98,2.3,-.5,1.02,2.66,.5,Ci(1.5),"lr"),t.box(-.3,2.75,-.7,1.1,2.85,.7,{...e,tint:[.5,.16,.14]},"fblrtd"),t.tube([-1.3,2.02,0],[-1.4,3.2,0],.27,.24,{...e,tint:[.7,.3,.14]},10),t.tube([-1.4,3.2,0],[-1.42,3.4,0],.25,.25,Mt,10,!0),t.tube([2.4,1.2,0],[2.4,3.6,0],.04,.03,Mt,5);for(let a=1;a<9;a++){let o=a/9;t.box(2.4-o*5.6-.05,3.5-Math.sin(o*3.14)*.5-.05,-.05,2.4-o*5.6+.05,3.5-Math.sin(o*3.14)*.5+.05,.05,Ci(3.5),"fblrtd")}return t.box(3.7,1.45,-.1,3.9,1.65,.1,Ci(6,[1,.9,.7]),"fblrt"),t.geometry()}bridge(t,e){let i=(t+.5)*Be,n=this.street.at(e),s=this.street.deep(e),a=s/2+.06,o=new _e,l={...Mt,tint:[.42,.5,.52]};for(let u=0;u<9;u++)o.box(-2.2,-.08,u*a/9,2.2,.06,(u+.92)*a/9,{...rl,tint:[.6+u%3*.06,.5,.44]},"fblrtd");for(let u of[-2.25,2.25]){o.box(u-.1,-.5,0,u+.1,.12,a,l,"fblrtd");for(let d of[.62,1.1])o.tube([u,d,.1],[u,d,a],.05,.05,l,5);for(let d=0;d<4;d++)o.tube([u,.1,.2+d*(a-.3)/3],[u,1.12,.2+d*(a-.3)/3],.05,.05,l,5)}let c=o.geometry();for(let u of[0,1]){let d=new Ht(c,this.solid);d.userData.built=!0,d.userData.caster=!1,d.position.set(i,0,u?n+s+.03:n-.03),d.rotation.order="YXZ",d.rotation.y=u?Math.PI:0,this.group.add(d),this.leaves.push(d)}let h=new _e;for(let u of[-2.75,2.75])for(let d of[n-.35,n+s+.35])h.box(i+u-.28,0,d-.28,i+u+.28,2,d+.28,{layer:j.brick,tint:[.7,.6,.66],scale:.4}),h.box(i+u-.36,2,d-.36,i+u+.36,2.16,d+.36,{layer:j.sidewalk,tint:[.6,.56,.6],scale:.4},"fblrtd"),h.box(i+u-.13,2.16,d-.13,i+u+.13,2.5,d+.13,Ci(3,[1,.3,.12]),"fblrt");this.fixed(h)}plane(t){return 11+(1-t/this.street.length)*25}skyline(t){let e=this.street,i=t.stroke(U.HOOKS+U.RACK),n=u=>{let d=((i[u*2]+.5)*(t.wide-3)+1.5)*Be,p=e.at((.5-i[u*2+1])*(t.tall-3)+1.5);return new R(d,this.plane(p),p)},s=new Ps(Array.from({length:64},(u,d)=>n(d))),a=new yr(s,420,.5,10),o=a.attributes.position.count,l=new Float32Array(o);for(let u=0;u<o;u++)l[u]=a.attributes.uv.getX(u);a.setAttribute("aAlong",new Pt(l,1)),this.sign=new Ht(a,new Kt({glslVersion:ee,uniforms:{...this.shared,uGas:{value:new R(...We(t.stamps[0].gas))},uCharge:{value:new Float32Array(12)},uAll:{value:0}},vertexShader:"in float aAlong; out vec3 vP, vN; out float vA; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; vA = aAlong; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:"precision highp float;"+Te+Ce+ai+Vs+"in vec3 vP, vN; in float vA; out vec4 o; uniform vec3 uGas; uniform float uCharge[12], uAll, uClip; void main() { if (uClip > .5 && vP.y < .02) discard; vec3 n = normalize(vN), v = normalize(cameraPosition - vP), rgb = vec3(.02); float k = vA * 11., f = smoothstep(.96, 1., uCharge[int(k + .5)]); f = max(f, uAll); vec3 c = tube(n, v, uGas, f * mix(.16, 1., uAll), rgb); c *= 1. + uAll * .8; o = vec4(c, 1.); }"})),this.sign.userData.built=!0,this.sign.userData.caster=!1,this.group.add(this.sign);let c=new _e,h={...Mt,tint:[.36,.4,.46]};this.supports=Array.from({length:t.pylon_count},(u,d)=>{let[p,f]=this.spot(Number(t.pylons[d])),v=n(Math.round(d*63/11)),m=1;c.frame();let g=[v.x,v.y-.7,v.z];for(let[y,b]of[[-m,-m],[m,-m],[m,m],[-m,m]])c.tube([p+y,0,f+b],[g[0]+y*.2,g[1],g[2]+b*.2],.13,.07,h,6);for(let y=1;y<6;y++){let b=(y-1)/5.5,w=y/5.5,A=(S,x,E)=>[p+S*m*(1-E*.8)+(g[0]-p)*E,g[1]*E,f+x*m*(1-E*.8)+(g[2]-f)*E];for(let[S,x]of[[[-1,1],[1,1]],[[1,1],[1,-1]],[[-1,-1],[-1,1]]])c.tube(A(...S,b),A(...x,w),.035,.035,h,4),c.tube(A(...S,w),A(...x,w),.04,.04,h,4)}return{...v,x:v.x,y:v.y,z:v.z}}),this.fixed(c,!1)}update(t,e,i,n){let s=this.street,a=t.wide*Be,o=this.stops.length>1?t.has(U.TRAM_TWO)?2:1:0,l=this.stops.length;this.cars.forEach((c,h)=>{if(c.visible=h<o,!c.visible)return;let u=t.tram[h],d=Math.min(l-1,Math.floor(u)),p=this.stops[d],f=this.stops[(d+1)%l],v=al(u-d),m=p[0]+(f[0]-p[0])*v,g=p[1]+(f[1]-p[1])*v,y=Math.atan2(-(f[1]-p[1]),f[0]-p[0]),b=y-c.rotation.y;b-=Math.round(b/Math.PI)*Math.PI,c.rotation.y+=b*(1-Math.exp(-e*3.5)),c.position.set(m,De-.02+Math.sin(n*9+h)*.008,g),i.add(m,De+1.2,g,13,5,3.1,1.3,2)});for(let[c,h]of this.stops)i.add(c,De+1.6,h-1.5,8,3.4,2,.8,1.5);if(this.stops.length>1)for(let[c,h,u]of this.bulbs)i.add(c,h,u,9,1.5,.85,.34,2);if(this.leaves.length){let c=t.bridge_lift;this.lift+=(c-this.lift)*Math.min(1,e*6);for(let h of this.leaves)h.rotation.x=-this.lift*this.lift*(3-2*this.lift)*1.12}if(this.canal!==null&&t.mode!==1){let c=(t.has(U.FAR_SHORE)?20:40)-t.ferry,h=this.ferry,u=null;t.ferry_load&&c<U.FERRY_PASS+1.5?u=-5+al(c/(U.FERRY_PASS+1.5))*(a+40):t.ferry<9&&(u=-40+al(1-t.ferry/9)*35),h.visible=u!==null,u!==null&&(h.position.set(u,-.85+Math.sin(n*1.4)*.06,this.canal),h.rotation.set(Math.sin(n*1.1)*.03,0,Math.sin(n*.9)*.012),i.add(u-.5,1.6,this.canal,10,3.2,1.9,.8,1.5),i.add(u+4,1,this.canal,9,2,1.7,1.2,1))}else t.mode===1&&(this.ferry.visible=!1);if(this.busAt>=0){this.busAt+=e;let c=this.busAt,[h,u,d]=this.busGate,p=this.coach,f=1.9;p.visible=c<11;let v,m,g;if(c<3)v=-26+(1-Math.pow(1-c/3,2))*23,m=f,g=0;else if(c<5.4)v=-3,m=f,g=0;else if(c<7.6){let y=al((c-5.4)/2.2)*Math.PI;v=-3+Math.sin(y)*f*1.4,m=Math.cos(y)*f,g=y}else{let y=(c-7.6)/3.4;v=-3-y*y*26,m=-f,g=Math.PI}p.position.set(h+v*d,0,u+m),p.rotation.y=d>0?g:Math.PI-g,p.visible?i.add(p.position.x+Math.cos(p.rotation.y)*4.5,1,p.position.z-Math.sin(p.rotation.y)*4.5,8,4,3.2,2,1):this.busAt=-1}if(this.sign){let c=this.sign.material.uniforms,h=c.uGas.value;for(let u=0;u<t.pylon_count;u++){let d=c.uCharge.value[u]=t.pylon_charge[u]/U.PYLON_FILL,p=this.supports[u],f=Math.max(d>=1?.1:0,c.uAll.value*1.5);f&&i.add(p.x,Math.min(16,p.y*.5),p.z,26,h.x*6*f,h.y*6*f,h.z*6*f,6)}}}callBus(t,e){let i=Number(e.gates[t]),n=i%zn,s=n<e.wide/2?1:-1;n!==0&&n!==e.wide-1||(this.busGate=[s>0?0:e.wide*Be,this.street.at(Math.floor(i/zn)+.5),s],this.busAt=0)}};var on=U.W,pl=()=>{let r=new ni;return r.setAttribute("position",new Pt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),r},Hn=(r,t,e,i)=>{let n=new Ge(new Float32Array(e*i),i);return n.setUsage(Hi),r.setAttribute(t,n),n},ll=class{constructor(t,e){let i=pl(),n=new Float32Array(e*4);for(let s=0;s<e*4;s++)n[s]=Math.random();i.setAttribute("aSeed",new Ge(n,4)),i.instanceCount=e,this.mesh=new Ht(i,new Kt({glslVersion:ee,transparent:!0,depthWrite:!1,blending:Dn,uniforms:{...t,uCentre:{value:new R},uSpan:{value:40}},vertexShader:"precision highp float;"+Ce+`in vec4 aSeed; uniform vec3 uCentre; uniform float uSpan, uTime, uRain; out vec2 vU; out vec3 vC;
        void main() { float on = step(aSeed.w, .12 + uRain); vec3 p; p.xz = uCentre.xz + (fract(aSeed.xy + uCentre.xz / uSpan * -1.) - .5) * uSpan; float fall = fract(aSeed.z - uTime * (1.25 + aSeed.w * .4)); p.y = fall * 17.; p.x += p.y * .06;
          vec3 rgb, dir; readField(p, rgb, dir); vC = rgb * .16 + vec3(.040, .042, .065); vec3 side = normalize(cross(vec3(.06, 1., 0.), cameraPosition - p));
          float far = distance(cameraPosition, p); vec3 w = p + side * position.x * (.0035 + far * .00042) + vec3(.06, 1., 0.) * position.y * (.42 + aSeed.w * .3); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); gl_Position.z += (1. - on) * 1e6; }`,fragmentShader:"in vec2 vU; in vec3 vC; out vec4 o; void main() { o = vec4(vC * (1. - abs(vU.y)) * (1. - abs(vU.x)) * 1.5, 1.); }"})),this.mesh.frustumCulled=!1}update(t,e){this.mesh.material.uniforms.uCentre.value.copy(t),this.mesh.material.uniforms.uSpan.value=Math.max(12,Math.min(95,e*1.25))}},cl=class{constructor(t,e=420){this.max=e,this.list=[];let i=this.g=pl();this.where=Hn(i,"aWhere",e,4),this.what=Hn(i,"aWhat",e,4),this.go=Hn(i,"aGo",e,4),this.mesh=new Ht(i,new Kt({glslVersion:ee,transparent:!0,depthWrite:!1,blending:Dn,uniforms:t,vertexShader:"in vec4 aWhere, aWhat, aGo; out vec2 vU; out vec4 vC; flat out float vK; void main() { vec3 p = aWhere.xyz; vec3 up = aGo.xyz * aGo.w; vec3 e = normalize(cameraPosition - p); vec3 a = length(up) > .001 ? up : vec3(0., aWhere.w, 0.); vec3 s = normalize(cross(a, e)) * aWhere.w; if (length(up) <= .001) a = normalize(cross(e, s)) * aWhere.w; vU = position.xy; vC = aWhat; vK = length(up); gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.x + a * position.y, 1.); }",fragmentShader:"in vec2 vU; in vec4 vC; flat in float vK; out vec4 o; void main() { float r = length(vU); float a = vC.a > 1.5 ? smoothstep(1., .8, r) * (.55 + .45 * smoothstep(.62, .74, r)) : smoothstep(1., 0., r); o = vec4(vC.rgb * a * a, 1.); }"})),this.mesh.frustumCulled=!1}add(t){this.list.length>=this.max&&this.list.shift(),this.list.push({life:1,age:0,g:-6,drag:.5,size:.03,streak:0,coin:0,...t})}burst(t,e,i,n,s,a=2.4,o={}){for(let l=0;l<n;l++){let c=Math.random()*6.28,h=Math.random()*1.6-.3,u=a*(.4+Math.random());this.add({x:t,y:e,z:i,vx:Math.cos(c)*Math.cos(h)*u,vy:Math.sin(h)*u+a*.4,vz:Math.sin(c)*Math.cos(h)*u,rgb:s,life:.35+Math.random()*.5,streak:.025,...o})}}update(t){let e=0;this.list=this.list.filter(i=>(i.age+=t)<i.life);for(let i of this.list){i.vy+=i.g*t;let n=Math.exp(-t*i.drag);i.vx*=n,i.vy*=n,i.vz*=n,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.y<.05&&i.g<0&&(i.y=.05,i.vy*=-.35);let s=1-i.age/i.life,a=Math.min(1,s*2.2);this.where.setXYZW(e,i.x,i.y,i.z,i.size),this.what.setXYZW(e,i.rgb[0]*a,i.rgb[1]*a,i.rgb[2]*a,i.coin?2:1),this.go.setXYZW(e,i.vx,i.vy,i.vz,i.streak),e++}this.g.instanceCount=e;for(let i of[this.where,this.what,this.go])i.needsUpdate=!0}},hl=class{constructor(t){let e=this.g=pl(),i=U.HOOKS+4;this.where=Hn(e,"aWhere",i,4),this.what=Hn(e,"aWhat",i,4),this.mesh=new Ht(e,new Kt({glslVersion:ee,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:t.uTime},vertexShader:"in vec4 aWhere, aWhat; out vec2 vU; out vec4 vC; void main() { vU = position.xy; vC = aWhat; vec4 v = viewMatrix * vec4(aWhere.xyz, 1.); v.xy += position.xy * aWhere.w; gl_Position = projectionMatrix * v; }",fragmentShader:`in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime; void main() { float r = length(vU), a = atan(vU.y, vU.x), k = vC.a, w = fwidth(r) * 1.4, ring = 0., fill = 0.;
        if (k < 1.5) { ring = smoothstep(w, 0., abs(r - .62)) * step(.42, abs(fract(a * 1.9098593 + uTime * .08) - .5) + .18); fill = smoothstep(.62, .0, r) * .10; }         // free
        else if (k < 2.5) { float p = fract(uTime * .6); ring = smoothstep(w * 1.6, 0., abs(r - .62)) + smoothstep(w * 2., 0., abs(r - .62 - p * .34)) * (1. - p); fill = smoothstep(.62, 0., r) * .22; } // the best of them
        else { float c = abs(abs(fract(a / 1.5708) - .5) - .0); ring = smoothstep(w * 1.8, 0., abs(r - .78)) * step(.24, c); fill = smoothstep(.12, .0, abs(r - .7)) * .08; }              // chosen
        o = vec4(vC.rgb, clamp(ring + fill, 0., 1.)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20}begin(){this.n=0}put(t,e,i,n,s,a){let o=this.n++;this.where.setXYZW(o,t,e,i,n),this.what.setXYZW(o,...s,a)}end(t){this.g.instanceCount=t>.5?0:this.n,this.where.needsUpdate=this.what.needsUpdate=!0}},ul=class{constructor(t){let i=this.g=new ni,n=[],s=[];for(let a=0;a<=28;a++)if(n.push(a/28,-1,0,a/28,1,0),a<28){let o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}i.setAttribute("position",new Pt(new Float32Array(n),3)),i.setIndex(s),this.from=Hn(i,"aFrom",U.HOOKS+1,4),this.to=Hn(i,"aTo",U.HOOKS+1,4),this.tint=Hn(i,"aTint",U.HOOKS+1,4),this.mesh=new Ht(i,new Kt({glslVersion:ee,transparent:!0,depthWrite:!1,side:Ae,uniforms:{uTime:t.uTime,uShow:{value:1}},vertexShader:"in vec4 aFrom, aTo, aTint; out vec2 vU; out vec4 vC; uniform float uShow; vec3 at(float t) { vec3 m = (aFrom.xyz + aTo.xyz) * .5; m.y = min(aFrom.y, aTo.y) - 1.2 + max(aFrom.y, aTo.y) * .25; m.y = max(m.y, 3.4); return mix(mix(aFrom.xyz, m, t), mix(m, aTo.xyz, t), t); } void main() { float t = position.x; vec3 p = at(t), d = at(min(1., t + .02)) - at(max(0., t - .02)); vec3 s = normalize(cross(d, cameraPosition - p)); float w = mix(.035, .10, uShow); vU = position.xy; vC = aTint; gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.y * w, 1.); }",fragmentShader:"in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime, uShow; void main() { float d = abs(vU.y), p = fract(vU.x * 1. - vC.a); float swell = smoothstep(.30, .0, min(p, 1. - p)); float arrow = smoothstep(.2, .0, abs(fract(vU.x * 5. - uTime * .5) - .5 + d * .25)) * uShow; o = vec4(vC.rgb * (.35 + swell * 1.8 + arrow * 1.2), (1. - d * d) * mix(.45, .95, max(uShow, swell))); }"})),this.mesh.frustumCulled=!1}update(t,e,i,n){let s=0,a=l=>e.shops.find(c=>c.h===l)?.sign,o=(l,c,h,u)=>{this.from.setXYZW(s,...l,0),this.to.setXYZW(s,...c,0);let d=We(h);this.tint.setXYZW(s,...d.map(p=>.15+p),u),s++};for(let l=0;l<t.hook_count;l++){let c=t.signs[l].link;t.signs[l].on&&c&&o(a(l),a(c-1),t.signs[c-1].gas,t.pulse%1)}n&&o(a(n[0]),a(n[1]),t.signs[n[1]].gas,t.pulse%1),this.g.instanceCount=s,this.mesh.material.uniforms.uShow.value+=((i?1:0)-this.mesh.material.uniforms.uShow.value)*.12;for(let l of[this.from,this.to,this.tint])l.needsUpdate=!0}},dl=class{constructor(t){this.ground=t.uniforms,this.data=new Uint8Array(on*U.H*4),this.texture=new ci(this.data,on,U.H,Ee,Re),this.texture.magFilter=this.texture.minFilter=le,this.ground.uPaths.value=this.texture,this.goal=0,this.key=""}show(t,e,i,n){if(e===null){this.goal=0;return}this.goal=1;let s=We(n);this.ground.uPathTint.value.set(...s);let a=`${e} ${i.toFixed(1)} ${t.district} ${t.mode}`;if(a===this.key)return;this.key=a;let o=this.data,l=e*on*U.H,c=t.steps;for(let h=0;h<on*U.H;h++){let u=c[l+h],d=u<250;o[h*4]=d?Math.min(255,u*8):0,o[h*4+1]=d&&u<=i?255*(.35+.65*(1-u/(i+1))):0}for(let h=0;h<on*U.H;h++)if(c[l+h]>=250){let u=0,d=0;for(let p of[h-1,h+1,h-on,h+on])p>=0&&p<on*U.H&&c[l+p]<250&&(d+=c[l+p],u++);o[h*4]=u?Math.min(255,d/u*8):0,u&&(o[h*4+1]=Math.max(...[h-1,h+1,h-on,h+on].map(p=>c[l+p]<250?o[p*4+1]:0))*.8)}this.texture.needsUpdate=!0}update(t){let e=this.ground.uPathOn;e.value+=(this.goal-e.value)*Math.min(1,t*8)}},fl=class{constructor(t,e){let i=this.g=pl();i.setAttribute("aSpot",e.spot),i.setAttribute("aKind",e.kind),i.setAttribute("aMood",e.mood),this.folk=e,this.mesh=new Ht(i,new Kt({glslVersion:ee,transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`in vec4 aSpot, aKind, aMood; out vec2 vU; flat out float vW; flat out vec3 vC; const vec3 C[3] = vec3[3](${ih.map(n=>`vec3(${n.join(",")})`)}); void main() { vU = position.xy; vW = aKind.y; vC = C[int(aKind.y)]; vec4 v = viewMatrix * vec4(aSpot.x, 3.45 + aMood.w, aSpot.y, 1.); v.xy += position.xy * .52; gl_Position = projectionMatrix * v; }`,fragmentShader:`in vec2 vU; flat in float vW; flat in vec3 vC; out vec4 o; void main() { vec2 p = vU * 1.25; float d; if (vW < .5) { d = max(length(p - vec2(0., .25)) - .75, p.y - .25); d = min(d, max(abs(p.x + p.y * .3 - .35) - .07, abs(p.y - .5) - .35)); } else if (vW < 1.5) { float a = atan(p.x, p.y), k = 6.2832 / 5.; a = mod(a + k * .5, k) - k * .5; vec2 q = length(p) * vec2(sin(abs(a)), cos(a)); vec2 e = vec2(.18, .25) - vec2(0., .85); d = (e.y * (q.x) - e.x * (q.y - .85)) / length(e); } else { d = max(length(p) - .8, .62 - length(p - vec2(.38, .18))); }
        float w = fwidth(d); float a = smoothstep(w, -w, d - .12); float i = smoothstep(w, -w, d); o = vec4(mix(vec3(.02, .01, .03), vC * 1.3 + .12, i), a * .95); }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}update(){this.g.instanceCount=this.folk.count}};var gl=class r{static async load(t,e,i,n=()=>{}){let s=new $o(t,Td[i]),a=await Ad(e+"tex/",i==="low"?512:1024,i==="high"?8:4);n(.6),s.shared.uAlbedo.value=a.albedo,s.shared.uNormal.value=a.normal;let o=await il.load(s.shared,e+"dot.bin");return n(.9),new r(s,o)}constructor(t,e){let i=t.shared;this.engine=t,this.bench=e,this.street=new Zo(i),this.signs=new Jo(i),this.folk=new jo(i,t.tier.folkDetail),this.rain=new ll(i,t.tier.rain),this.sparks=new cl(i),this.markers=new hl(i),this.wires=new ul(i),this.reach=new dl(this.street.ground),this.wishes=new fl(i,this.folk),this.camera=new sl(t.camera),this.traffic=new ol(i),this.time=0,this.kick=new Float32Array(U.HOOKS),this.look={layers:1,big:1,hide:-1,wake:(n,s)=>this.wake(n,s),chase:null},this.steady=!1,t.scene.add(this.traffic.group,this.street.group,this.signs.group,this.folk.group,e.group,this.rain.mesh,this.sparks.mesh,this.wires.mesh,this.markers.mesh,this.wishes.mesh),t.mirrorHidden.push(this.folk.shade,this.rain.mesh,this.markers.mesh,this.wires.mesh,this.sparks.mesh,this.wishes.mesh,e.group),this.view={near:1,ghost:!0,done:0,aim:null,look:null,pose:""},this.fly=null}build(t){this.engine.field.fit(this.street.build(t)),this.traffic.build(t,this.street),this.engine.mirrorHidden=this.engine.mirrorHidden.filter(e=>e!==this.floor),this.floor=this.street.floorMesh,this.engine.mirrorHidden.push(this.floor),this.bench.place(this.street.shopX,this.street.roofY,this.street.shopZ),this.camera.fit(this.street,this.bench),this.engine.castShadow(new R(t.wide*Be/2,0,this.street.length/2),Math.hypot(t.wide*Be,this.street.length)*.55),this.signs.syncStrokes(t),this.kick.fill(9),this.reach.key="",this.plan=`${t.district} ${t.mode} ${t.plan_number}`}wake(t){let e=this.kick[t];return e>1.5||this.steady?Math.min(1,e*2):e<.28?Math.sin(e/.28*Math.PI)*.55:e<.5?.06:e<.85?.06+Math.sin((e-.5)/.35*Math.PI)*.75:Math.min(1,.15+(e-.85)*1.6)}strike(t){this.kick[t]=0}coin(t,e,i,n){for(let s=0;s<(n?3:1);s++)this.sparks.add({x:t+(Math.random()-.5)*.8,y:e,z:i,vx:(Math.random()-.5)*1.6,vy:3.4+Math.random(),vz:.8,rgb:n?[2.2,1.7,.6]:[1.9,1.1,.4],size:.13,coin:1,life:.85,g:-9})}glitter(t,e,i,n,s){this.sparks.burst(t,e,i,s,n.map(a=>.3+a*2),5,{size:.05,streak:.035,life:.5+Math.random()*.5,g:-7})}star(t,e,i){this.sparks.burst(t,e,i,9,[2,1.6,.7],2.6,{size:.05,streak:.02,g:-2,life:.7})}burst(t,e){let i=this.spot(t);i&&this.glitter(...i.sign,We(e),40)}puff(t,e){let i=this.spot(t);i&&this.sparks.burst(...i.sign,24,e,2.6,{size:.04,streak:.03})}spot(t){return this.street.shops.find(e=>e.h===t)}carry(t,e,i,n){let s=this.spot(e),a=this.bench.world(0,0),o=new R(...s.sign);this.fly={slot:t,hook:e,gas:i,t:0,a,b:o,scale:s.post?2.25:s.theatre?3.4:2.9,done:n},this.look.hide=e}screen(t,e,i){let n=new R(t,e,i).project(this.engine.camera);return[(n.x+1)/2*this.width,(1-n.y)/2*this.height,n.z]}ray(t,e){let i=new br;return this.engine.camera.updateMatrixWorld(),i.setFromCamera(new _t(t/this.width*2-1,1-e/this.height*2),this.engine.camera),i.ray}hookAt(t,e,i,n=34){let s=-1,a=1e9;for(let o of this.street.shops){let[l,c,h]=this.screen(...o.sign);if(h>1)continue;let[,u]=this.screen(o.sign[0],o.sign[1]+1.4,o.sign[2]),[d,p]=this.screen(o.x,1.2,o.z+.4),f=Math.max(n,Math.abs(c-u)*1.05),v=Math.min(Math.hypot(t-l,e-c),o.post?1e9:Math.hypot(t-d,e-p)*1.15);v<f&&v<a&&(a=v,s=o.h)}return s}resize(t,e,i){this.width=t,this.height=e,this.engine.resize(t,e,i)}update(t,e){this.time+=e,this.dt=e;let i=this.engine,n=i.field,s=this.camera,a=this.view;i.shared.uTime.value=this.time,i.shared.uRain.value+=(Math.max(.1,t.rain)-i.shared.uRain.value)*Math.min(1,e);for(let u=0;u<U.HOOKS;u++)this.kick[u]+=e;let o=this.street.shops.filter(u=>!u.post).length||1,l=t.mode===1?1:.04+.9*Math.min(1,t.opened/o);i.shared.uAwake.value+=(l-i.shared.uAwake.value)*Math.min(1,e*.8),s.update(e,this.width,this.height),a.near=s.mix,n.begin(),this.look.layers=t.has(ml.TRIPLE)?3:t.has(ml.DOUBLE)?2:1,this.look.big=t.build===1&&t.charter[0]===1n?1.7:1,this.look.chase=t.has(ml.RELAY)?(u,d)=>{if(!d.signs[u].link&&!Lx(d,u))return 1;let f=this.order(d,u);return this.steady?1:.72+.38*Math.max(0,Math.cos((d.pulse*.8-f*.22)*Math.PI*2))}:null,this.signs.begin(),this.signs.update(t,this.street,n,this.look),this.waiting(t,n),this.extra&&n.add(...this.extra),this.street.update(t,e,n,t.has(ml.TABLES)),this.traffic.update(t,e,n,this.time),this.folk.update(t,this.street,e),this.wishes.update(),(t.bending||t.dots!==this.dots||a.tube)&&this.bench.readTube(t),this.dots=t.dots,this.bench.update(t,e,a,n),this.sparks.update(e),this.reach.update(e);let c=s.at,h=s.eye.distanceTo(s.at);this.rain.update(c,h),i.render()}waiting(t,e){let i=this.bench.group.position;for(let s=0;s<U.RACK;s++){let a=t.rack[s];!a.on||this.fly&&this.fly.slot===s||this.view.slot===s||this.signs.put(U.HOOKS+s,i.x-3.55+s%4*.68,i.y+1.72-Math.floor(s/4)*.72,i.z-1.33,.55,a.gas,0,1,0,.28)}let n=this.fly;if(n){n.t+=this.dt/1.25;let s=Math.min(1,n.t),a=s*s*(3-2*s),o=Math.sin(s*Math.PI)*3.2,l=We(n.gas),c=n.a.x+(n.b.x-n.a.x)*a,h=n.a.y+(n.b.y-n.a.y)*a+o,u=n.a.z+(n.b.z-n.a.z)*a;this.signs.put(n.row??U.HOOKS+n.slot,c,h,u,.85+(n.scale*this.look.big-.85)*a,n.gas,.35*(1-a),1,Math.sin(s*Math.PI)*-.5,.3+.7*a),e.add(c,h,u,10,l[0]*5,l[1]*5,l[2]*5,2),s>=1&&(this.fly=null,this.look.hide=-1,n.done?.())}this.signs.finish()}order(t,e){let i=0,n=e;for(let s=0;s<12;s++){let a=-1;for(let o=0;o<t.hook_count;o++)if(t.signs[o].on&&t.signs[o].link===n+1){a=o;break}if(a<0||a===e)break;n=a,i++}return i}},Lx=(r,t)=>{for(let e=0;e<r.hook_count;e++)if(r.signs[e].on&&r.signs[e].link===t+1)return!0;return!1},ml=Object.fromEntries(Di.map((r,t)=>[r.key,t]));var Wi={RIBBON:"M4 20h16M7 20v-3h10v3M7 14c0-4 2-3 2-7 2 2 1 4 3 4s1-3 2-5c1 3 3 4 3 8",STEADY:"M3 17h18M5 17c0-4 3-5 7-5s7 1 7 5M8 12V8a2 2 0 0 1 4 0V5a2 2 0 0 1 4 0v7",LONG:"M3 19 19 3M5 21 21 5M3 19l2 2M19 3l2 2M9 13l2 2M13 9l2 2",DOUBLE:"M12 20C4 14 3 10 5 7s6-2 7 1c1-3 5-4 7-1s1 7-7 13M12 15.5C8 12.5 7 11 7.8 9.5s3.2-1 4.2 1.5c1-2.5 3.4-3 4.2-1.5s-.2 3-4.2 6",PUMP:"M9 21V9h6v12zM12 9V4M8 4h8M15 13h4v5M10 13h4",PATTERN:"M4 4h16v16H4zM8 12c2-4 6-4 8 0-2 4-6 4-8 0M8 12 6 10v4z",ANNEAL:"M4 20V10a8 7 0 0 1 16 0v10zM8 20v-6a4 4 0 0 1 8 0v6M10 18c0-2 2-2 2-4 2 1 2 3 1.5 4",COBALT:"M3 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M13 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M11 11h2M3 11 2 8M21 11l1-3",TWIN_TORCH:"M6 21v-8h3v8M15 21v-8h3v8M7.5 10c-2-2 0-3 0-6 2 3 2 4 0 6M16.5 10c-2-2 0-3 0-6 2 3 2 4 0 6",TRIPLE:"M12 3a9 9 0 1 0 .01 0M12 6.5a5.5 5.5 0 1 0 .01 0M12 10a2 2 0 1 0 .01 0",STAMP:"M5 20h14M6 17h12v-3c-4 0-4-1-4-4 1-2 1-6-2-6s-3 4-2 6c0 3 0 4-4 4z",HANDS:"M7 21c-3-4-4-7-3-8s2 0 3 2V6a1.5 1.5 0 0 1 3 0V4a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1 3 0v3a1.5 1.5 0 0 1 3 0c0 6 0 9-3 12zM10 6v6M13 6v6M16 9v3",GOLD_GAS:"M8 21V8l2-2V3h4v3l2 2v13zM8 12h8M12 14v5M10.5 17.5 12 19l1.5-1.5",ARGON_GAS:"M8 21V8l2-2V3h4v3l2 2v13zM8 12h8M9.5 16c1.5-2 3.5 2 5 0",MANIFOLD:"M4 8h16M6 8v8M12 8v8M18 8v8M4.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M10.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M16.5 19a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0M12 8V4M10 4h4",RICH_NEON:"M3 12h18c0 5-3 8-6 8H9c-3 0-6-3-6-8M8 9c-2-2 1-3 0-5M12 9c-2-2 1-3 0-5M16 9c-2-2 1-3 0-5",RICH_GOLD:"M9 18a2.5 2 0 1 1-.01-.5V6l10-2v11M19 15.5a2.5 2 0 1 1-.01-.5M9 9l10-2",RICH_ARGON:"M19 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 9 10M16 4h4l-4 4h4",ROSE_MIX:"M12 21v-8M12 18c-3 0-5-1-5-3 3 0 5 1 5 3M8 8a4 4 0 0 0 8 0c0-3-2-5-4-5S8 5 8 8M9 6c2 3 4 3 6 0",EMBER_MIX:"M12 21c-5 0-7-3-7-7 0-3 2-4 3-7 1 1 2 2 2 4 2-2 2-5 1-8 4 2 8 6 8 11s-2 7-7 7M12 21c-2-1-3-3-1-6 2 1 4 4 1 6",TIDE_MIX:"M3 9c3-3 5 3 9 0s6 3 9 0M3 14c3-3 5 3 9 0s6 3 9 0M3 19c3-3 5 3 9 0s6 3 9 0",VIOLET_MIX:"M2 12c5-7 15-7 20 0-5 7-15 7-20 0M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M12 2v3M5 4l1.5 2.5M19 4l-1.5 2.5",PHOSPHOR:"M8 21h8M9 18h6M9 18c0-3-4-4-4-9a7 7 0 0 1 14 0c0 5-4 6-4 9M9 10l3 3 3-3",AFTERGLOW:"M12 7a2 2 0 1 0-.01 0M12 9v6M12 15l-3 6M12 15l3 6M8 12h8M4 6c-1 4-1 8 0 12M20 6c1 4 1 8 0 12",WORD:"M3 5h13v8H9l-4 4v-4H3zM19 9h2v8h-2v3l-3-3h-5",FRIEND:"M8 8a2.5 2.5 0 1 0-.01 0M16 8a2.5 2.5 0 1 0-.01 0M3.5 20c0-7 9-7 9 0M12.5 14c2-4 8-3 8 6",SHOES:"M3 8v9h18c0-4-4-4-6-5l-4-5-3 2zM3 14h5M12 9l-2 1M14 11l-2 1",HANDBILLS:"M6 3h10l3 3v12H6zM6 6H4v15h11v-3M9 8h6M9 11h7M9 14h4",UMBRELLAS:"M3 12a9 8 0 0 1 18 0c-1.5-2-3-2-4.5 0-1.5-2-3-2-4.5 0-1.5-2-3-2-4.5 0C6 10 4.5 10 3 12M12 12v7a2 2 0 0 0 4 0M12 4V2",BUS:"M3 6h16l2 7v5H3zM3 12h18M8 6v6M13 6v6M5 18a2 2 0 1 0 4 0M15 18a2 2 0 1 0 4 0",SONG:"M7 18a2.5 2 0 1 1-.01-.5V7l6-3v4l-6 3M15 21l2-5 3 2M17 16v-4l-2 2",COUPLES:"M3 11h18M12 11v9M8 20h8M6 11V7h3v4M15 11V7h3v4M12 7c-3-2-1-4 0-2.5 1-1.5 3 .5 0 2.5",DOGS:"M4 21v-7l-1-3 3-3 1 2h8l4-5 1 3 2 1-1 2-3 1v9M8 21v-4h6v4",DANCERS:"M9 5a2 2 0 1 0-.01 0M10 8l1 6 5 2M11 14l-4 7M10 9 5 12 4 8M10 9l6-1 3-5",LETTERS:"M3 6h18v13H3zM3 6l9 8 9-8M3 19l6-7M21 19l-6-7",FAMILIES:"M6 7a2 2 0 1 0-.01 0M18 7a2 2 0 1 0-.01 0M12 12a1.5 1.5 0 1 0-.01 0M3 20c0-9 6-9 6-4M21 20c0-9-6-9-6-4M9 20c0-6 6-6 6 0",OIL:"M4 9h10v10H4zM14 12h3l4-5M6 9V6h6v3M20 12c-2 3 0 4 0 4s2-1 0-4",TABLES:"M2 10h20M12 10v10M8 20h8M12 10V3M6 5c3-3 9-3 12 0zM4 20v-6M20 20v-6",TIPS:"M7 8h10l1 13H6zM8 8V5h8v3M12 11v7M14 12.5c-4-1.5-4 2-2 2s2 3-2 2M10 3h4",STOREY:"M4 21V11h16v10zM6 11V4h12v7M8.5 7h2v4M13.5 7h2v4M10 21v-6h4v6",WINDOWS:"M5 21V4h14v17zM5 12h14M12 4v17M2 8 1 7M22 8l1-1M2 16l-1 1M22 16l1 1",KITCHENS:"M4 11h12v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM16 13h5M7 8c-1-2 1-2 0-4M11 8c-1-2 1-2 0-4M4 11 3 10M16 11l1-1",BANDS:"M9 14a4.5 4.5 0 1 0 3 3l2-3-3-2zM12 14l7-9M18 3l3 3M7 18h.01",ROOFS:"M3 21V13h18v8M3 13h18M7 13V9M4 9c0-4 6-4 6 0zM16 13v-3M13 10c0-5 6-5 6 0zM8 21v-4h8v4",LOYALTY:"M3 6h18v12H3zM7 11a1.2 1.2 0 1 0 .01 0M12 11a1.2 1.2 0 1 0 .01 0M17 11a1.2 1.2 0 1 0 .01 0M7 15h10",MARKET:"M3 9h18l-2-5H5zM3 9c0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0 0 3 4.5 3 4.5 0M5 12v9M19 12v9M5 16h14",SPECIAL:"M2 17h20M4 17a8 8 0 0 1 16 0M12 9V7M10.5 7h3M5 20h14",ROAD:"M6 3h9l-1 10a3.5 3.5 0 0 1-7 0zM6.5 7h8M10.5 16.5V21M7 21h7M17 15l4 3-4 3M21 18h-4",ARM:"M4 21h8M8 21v-6M8 15l-3-6 8-5 5 4M5 9l1-1M18 8v4M16 12h4l-1 3h-2zM18 15v3",LADDER:"M7 21 9 3M17 21 15 3M8.7 7h6.6M8.2 11h7.6M7.8 15h8.4M7.4 19h9.2",CAM:"M12 4c6 0 9 4 8 9s-7 8-11 5-4-6-1-8 1-6 4-6M12 12a1.5 1.5 0 1 0 .01 0M20 6l2-2M4 6 2 4",CHART:"M4 4h16v16H4zM8.5 8.5a1.5 1.5 0 1 0 .01 0M15.5 8.5a1.5 1.5 0 1 0 .01 0M12 14a1.5 1.5 0 1 0 .01 0M4 12h3M17 12h3",POLISH:"M4 15c2-5 6-3 8-6s6-3 8 0-1 5-3 5 1 4-3 5-10 1-10-4M16 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z",TRACING:"M4 3h12v14H4zM8 7h12v14H8zM11 14c1-4 5-4 6 0s-5 4-6 0",KEEPERS:"M5 21 7 5M12 21 10 5M6.5 9h4M6 13h5.5M5.5 17h6.2M17 8a2 2 0 1 0-.01 0M14 21v-9c0-2 6-2 6 0v9M14 15h6",FOREMAN:"M4 15a8 8 0 0 1 16 0M2 15h20v2H2zM9.5 7.5V12M14.5 7.5V12M12 7V5M9 21h6",VAN:"M2 6h12v11H2zM14 10h5l3 4v3h-8M5 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 4 0M5 9l5 5M5 13l1 1",GANG:"M3 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 6c6 0 6 4 5 6s0 6 5 6",SECOND_ARM:"M3 21h5M5.5 21v-5l-2-5 5-4M8.5 7v4M16 21h5M18.5 21v-5l2-5-5-4M15.5 7v4M7 13h3M14 13h3",BOARD_OP:"M4 4h16v16H4zM8 8h.01M12 8h.01M16 8h.01M8 12h.01M16 12h.01M8 16h.01M12 16h.01M8 8c4 3 1 5 4 8M16 12c-2 0-3-2-4-4",FUSES:"M4 9h16v6H4zM7 9v6M17 9v6M2 12h2M20 12h2M7 12c3-3 3 3 5 0s2 3 5 0",ELECTRODES:"M12 2v20M4 6l16 12M20 6 4 18M12 5 10 3M12 5l2-2M12 19l-2 2M12 19l2 2",TAP:"M12 12a3 3 0 1 0 .01 0M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M5.6 18.4l2-2M16.4 7.6l2-2",COPPER:"M2 9h20M2 15h20M6 9c-2 2-2 4 0 6M10 9c-2 2-2 4 0 6M14 9c-2 2-2 4 0 6M18 9c-2 2-2 4 0 6",RELAY:"M3 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M17 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M5 8c3-4 6-4 7 0M12 8c1-4 4-4 7 0M17.5 7 19 8l.5-2",QUICK:"M3 6l6 6-6 6M9 6l6 6-6 6M15 6l6 6-6 6",LONG_RELAY:"M3 18h3v-2h4v-3h4v-4h4V5h3M18 3l3 2-3 2",CAPACITORS:"M2 12h7M9 5v14M15 5v14M15 12h7M5 9v6M19 9v6",PLATES:"M3 15h18v5H3zM12 15v5M8 4c2 0 2 3 1.5 5S7 11 7 9s-1-5 1-5M16 7c2 0 2 3 1.5 5",DYNAMO:"M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M13 6l-4 7h6l-4 6",BRAKES:"M5 4h14v12H5zM5 10h14M8 16l-2 4M16 16l2 4M4 20h16M8.5 13h.01M15.5 13h.01M12 4V2",CIRCUIT:"M3 12h5M16 12h5M8 12l7-5M8 13.5a1.5 1.5 0 1 0 .01-3M16 13.5a1.5 1.5 0 1 0 .01-3",HOODS:"M3 10 12 4l9 6M5 9v3M19 9v3M9 15c1-3 5-3 6 0s-5 4-6 0M3 14v2M21 14v2M3 19v2M21 19v2",PUDDLES:"M2 17c0-2 4-3 10-3s10 1 10 3-4 3-10 3-10-1-10-3M12 3c-3 4-3 7 0 7s3-3 0-7M7 17h4M14 16h3",LANTERNS:"M8 8h8l2 9H6zM9 8V5h6v3M12 5V2M12 11c-2 2-1 4 0 4s2-2 0-4M8 20h8",STAGE:"M5 21V4h11v17M2 21h20M8 9.5a1 1 0 1 0 .01 0M11 13l1.5-3 1.5 3zM19 8l1 2 2 .5-1.5 1.5.5 2-2-1-2 1",BILL:"M4 3h9v13H4zM11 8h9v13h-9zM7 7h3M7 10h2M14 12h3M14 15h3M14 18h2",TRAM_TWO:"M3 7h8v9H3zM13 7h8v9h-8zM11 12h2M2 19h20M5 7l2-4M3 11h8M13 11h8",CONDUCTOR:"M6 16c0-8 2-11 6-11s6 3 6 11zM4 16h16M10 19a2 2 0 0 0 4 0M12 5V3",BRIDGEKEEPER:"M2 18h4M18 18h4M6 18V8M18 18V8M6 17l5-8M18 17l-5-8M4 21c2-2 4 2 6 0s4 2 6 0 3 1 4 0",FERRY_LAMPS:"M3 14h18l-3 5H6zM7 14V9h8v5M11 9V4M11 4h4M17 11a1 1 0 1 0 .01 0M3 22c3-2 6 1 9 0s6 1 9-1",SHOULDER:"M8 7a2.5 2.5 0 1 0-.01 0M4 21v-8c0-4 8-4 8 0v8M12 13c3-2 6-1 6 1v7M16 9a2 2 0 1 0-.01 0M20 5c-2-2-1-3 0-2 1-1 2 0 0 2",HECKLER:"M3 10v4h4l7 5V5L7 10zM17 9c2 2 2 4 0 6M20 6c3 4 3 8 0 12",FAR_SHORE:"M3 5h12v9H3zM3 5l6 5 6-5M2 19c3-3 5 2 10 0s7 2 10-1M18 7v8M18 7l4 3-4 2"},vl=r=>Wi[r],ce={bend:"M3 19c4 0 5-3 5-7s1-7 4-7 4 3 4 7-1 7 2 7 3-3 3-5",tools:"M4 4h16v16H4zM8 8v4M8 14a1.5 1.5 0 1 0 .01 0M13 7l4 4M13 11l4-4M13 16h4",menu:"M4 7h16M4 12h16M4 17h16",photo:"M3 8h4l2-3h6l2 3h4v11H3zM8.5 13a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0",close:"M6 6l12 12M18 6 6 18",bolt:"M13 3 6 13h5l-1 8 7-11h-5z",coin:"M12 4a8 8 0 1 0 .01 0M12 8v8M9.5 12h5",move:"M12 3v18M3 12h18M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5",bin:"M5 7h14M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6",link:Wi.RELAY,sun:Wi.TAP,radio:"M3 9h18v11H3zM7 9l10-6M7 14.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M15.5 13h3M15.5 16h3",regular:"M12 9a3 3 0 1 0-.01 0M5 21c0-9 14-9 14 0z",star:"M12 3l2.6 6 6.4.500-4.9 4.2 1.5 6.3L12 16.6 6.4 20l1.5-6.3L3 9.5 9.4 9z",bridge:Wi.BRIDGEKEEPER,sound:"M3 9.5v5h4l6 4.5V5L7 9.5zM16 9c2 2 2 4 0 6",mute:"M3 9.5v5h4l6 4.5V5L7 9.5zM16 10l5 5M21 10l-5 5",street:"M4 21 9 4M20 21 15 4M12 5v2M12 10v3M12 16v4",ranks:"M4 20h4v-5H4zM10 20h4v-9h-4zM16 20h4V6h-4z",charter:"M12 21v-6M12 15c-6 0-7-3-7-6M12 15c6 0 7-3 7-6M12 15V6M12 6a1.5 1.5 0 1 0-.01 0M5 9a1.5 1.5 0 1 0-.01 0M19 9a1.5 1.5 0 1 0-.01 0",drawers:{Torch:Wi.RIBBON,Gas:Wi.ARGON_GAS,People:Wi.FRIEND,Shops:Wi.MARKET,Crew:Wi.LADDER,Grid:Wi.FUSES,City:Wi.BRAKES}},he=(r,t="")=>`<svg viewBox="0 0 24 24" class="${t}" aria-hidden="true"><path d="${r}"/></svg>`;function Ws(r,t=""){let e="";for(let i=0;i<64;i++)e+=(i?"L":"M")+(50+r[i*2]*84).toFixed(1)+" "+(50-r[i*2+1]*84).toFixed(1);return`<svg viewBox="0 0 100 100" class="${t}" aria-hidden="true"><path d="${e}"/></svg>`}var Gn=["Fish","Moon","Star","Bowl","Heart","Wave","Bird","Shoe","Cup","Cat","Flower","Umbrella","Key","Bolt","Spiral","Crown","House","Note","Arrow","Boat","Glass","Eye","Butterfly","Ring"],oi=[{name:"Neon",says:"hungry",color:"#ff3d74"},{name:"Gold",says:"dancing",color:"#ffb02e"},{name:"Argon",says:"calm",color:"#4aa8ff"},{name:"Rose",says:"hungry or calm",color:"#ff62b4"},{name:"Ember",says:"hungry or dancing",color:"#ff7a33"},{name:"Tide",says:"dancing or calm",color:"#3fe6a8"},{name:"Violet",says:"everyone, for nothing",color:"#a274ff"}],zd=["Dark","Noodle bar","Dance hall","Tea room","Supper club","Cook-out","Bathhouse","Lookout"],Hd=["shut","just open","busy","two storeys","roof garden"],ln=[{name:"Harrow Street",rule:"People walk towards light they like. Hang it where you want them to go."},{name:"Lantern Arcade",rule:"Rain cuts how far a sign is seen. Under the arcade roof it stays dry."},{name:"Theatre Mile",rule:"Shows let out all at once. A crowd that size needs somewhere to go."},{name:"Tramway Cross",rule:"Trams carry people between stops. Light the far end of the line."},{name:"The Docks",rule:"Open the bridges and the ferry can land. Close them and people can cross."},{name:"Paragon Square",rule:"Halcyon\u2019s white boards hold people still. Two bright signs close by will break one."},{name:"Cinder Row",rule:"The grid sags every few minutes. Watch what happens when the street is full."},{name:"The Whole City",rule:"One sign across every roof. It lights where people are standing."}],Gd={1:()=>"Bend a sign and light it",2:r=>`Wake ${r} shops`,3:r=>r===1?"Give someone a full night: food, dancing, a rest":`Give ${r} people a full night: food, dancing, a rest`,4:r=>`Get one person to make ${r} stops in a walk`,5:(r,t)=>`Buy ${t}`,6:r=>`Join ${r} signs into a chase`,7:r=>r===1?"Break a white board\u2019s grip":`Break ${r} white boards`,8:r=>r===1?"Keep the street lit through a brownout":`Come through ${r} brownouts`,9:r=>r===1?"Land a ferry":`Land ${r} ferries`,10:r=>`Light ${r} lengths of the great sign`,11:r=>`Get ${r} shops busy enough to grow upstairs`,12:r=>r===1?"Bend what a shopkeeper asks for":`Answer ${r} shopkeepers`,13:r=>`Carry ${r} people by tram`},xl={1:"Drag along the chalk in one go. Wobbly is fine.",2:"Three people at the door will roll a shutter up.",3:"Neon, then gold, then blue, along the way people walk.",4:"Space the signs so there is always another in sight.",5:"It\u2019s on the tool board.",6:"Pick a sign, choose Join, then pick the next one.",7:"Hang two signs within five tiles of the board.",8:"People make power by walking. Fill the street.",9:"Raise the bridge when the ferry is waiting.",10:"Bring a crowd to each support and hold it there.",11:"Shops grow with every customer. Steady trade beats a rush.",12:"The shop with the chalk picture over it is asking.",13:"Hang a sign by the stop you want them to get off at."},yl={owl:"The Night Owl",dot:"Dot",mum:"Mum\u2019s tape",abel:"Abel, noodles",ines:"In\xE9s, dance hall",maud:"Maud, tea room",rep:"Halcyon Outdoor",skip:"The ferry"},qs={start:["owl","Twenty past nine on Harrow Street. This is the Night Owl, talking to nobody. Same as every night for eleven years."],lit:["owl","Hold on. Is that a light?"],under:["owl","There\u2019s somebody under it. There\u2019s somebody out."],open:["abel","I only came down to see what the noise was. Suppose I could put some water on."],h1:["dot","It was Mum\u2019s shop. I\u2019m only here to empty it. I\u2019ll just use up the glass first."],gold:["ines","Gold? Oh, I know what gold\u2019s for. Mind the floor. It hasn\u2019t been danced on since I was thirty."],h2:["owl","They\u2019re fed, and they\u2019re dancing. Would somebody give those poor people somewhere to sit down?"],calm:["maud","I\u2019ve had the same kettle on for eleven years, dear. It\u2019s about ready."],h3:["owl","That\u2019s one whole side of the street. There\u2019s enough light in this booth to see my hands."],h4:["owl","A full night. Supper, a dance, and a sit down. I\u2019d forgotten people did all three."],h5:["owl","Harrow Street is open. I\u2019d like to say that again. Harrow Street is open."],tape1:["mum","Dot. If you\u2019re hearing this, you\u2019ve found the good torch. The glass goes where your hand goes. So mind where your hand goes."],a1:["owl","It\u2019s raining on Lantern Arcade. I only mention it because there\u2019s somebody there to get wet."],a2:["dot","I put a note in the window saying I was closed. They can read it now. That\u2019s the trouble."],a3:["abel","My nephew\u2019s taking the corner unit. He can\u2019t cook. You\u2019d better hang him something good."],a4:["owl","You can hear them from up here. Eleven years I\u2019ve been playing records to cover the quiet."],a5:["dot","There\u2019s a dark bit two streets over. Just that bit. Then I\u2019ll pack."],tape2:["mum","Never bend for the building, love. Bend for whoever is walking past it with their head down."],t1:["owl","Theatre Mile. The last show here was called off for lack of a second person."],t2:["ines","Give them one light to follow, and they\u2019ll follow it. Give them five in a row, and they\u2019ll run."],t3:["owl","I watched one lad make seven stops tonight. Seven. I had to have a lie down."],t4:["dot","The meter\u2019s wrong. I\u2019ve hung twice as many signs, and it says there\u2019s more left than when I started."],t5:["owl","Curtain\u2019s up. House is full. Somebody\u2019s selling oranges."],tape3:["mum","Thirty years I\u2019ve been up a ladder on these streets. Folk think I put the lights up. I only ever pointed them out."],c1:["owl","The trams are running. Nobody\u2019s paid them in eleven years. They say they were just waiting for a fare."],c2:["maud","That\u2019s my sister, getting off at the cross. She lives four streets away. I haven\u2019t seen her since the lights went."],c3:["dot","I told the buyer I needed another week."],c4:["owl","It\u2019s quarter to two in the morning and there\u2019s a queue. I\u2019ve missed queues."],c5:["dot","I told the buyer no."],tape4:["mum","The first one you ever bent is over my bed. It\u2019s terrible. I say goodnight to it."],d1:["skip","Harrow side, this is the ferry. We saw a light. We\u2019d stopped looking, to be honest with you."],d2:["owl","That\u2019s the far shore, on the radio. They\u2019ve a radio. All this time, they\u2019ve had a radio."],d3:["skip","Forty aboard, and they\u2019ve all got their good coats on. Where do you want them?"],d4:["dot","Every boat that lands, there\u2019s more in the grid. That isn\u2019t how a grid works."],d5:["owl","The Docks are open. It smells of fish and somebody\u2019s perfume. Best night of my life, and I\u2019m stuck in a box."],tape5:["mum","Your gran used to say a street\u2019s like a stove. You don\u2019t ask who lit it. You just keep putting something on."],p1:["rep","Halcyon Outdoor is delighted to be lighting your community. Please remain where you are."],p2:["owl","It is very bright, that billboard. But nobody under it is talking."],p3:["rep","We have noticed a decline in dwell time. Kindly stop giving people somewhere else to go."],p4:["abel","I stood in front of that white thing for an hour. Couldn\u2019t tell you what it was selling. Then I smelled my own soup."],p5:["rep","Halcyon Outdoor is withdrawing from this area. Our boards have no power left. We do not know where it went."],tape6:["mum","They\u2019ll tell you the lights went out and the people went home. I was there, Dot. I was up the ladder. It was the other way about."],r1:["owl","This is Cinder Row, where the old grid comes up out of the ground. Mind the lamps."],r2:["owl","I\u2019ve got the old meter book here. The needle didn\u2019t drop the night the power failed. It dropped the winter everyone stayed in."],r3:["dot","So we\u2019re not using it up."],r4:["owl","They\u2019re making it, Dot. With their feet. They always were. Nothing broke. We just stopped going out."],r5:["dot","Then I know how big to build the next one."],tape7:["mum","You\u2019ll want to stop when it\u2019s good enough. Don\u2019t. Stop when it\u2019s light out."],w1:["dot","It\u2019s the first thing I bent. The one from the first night. I\u2019m going to put it over the whole city."],w2:["skip","We can see the frame from here. The whole shore\u2019s out on the wall with blankets."],w3:["ines","You need them standing under it? Give me a drum and ten minutes."],w4:["owl","I would like somebody to come and fetch me. I haven\u2019t been outside in eleven years. I\u2019d like to see it."],w5:["dot","That\u2019s all of it. Everybody\u2019s out. Somebody get the Owl a coat."],sky:["owl","Oh. Oh, look at that. It\u2019s got a wobble in it. It\u2019s perfect."],boats:["skip","Far shore, to anyone listening. We\u2019re coming over. All of us."],dawn:["owl","That\u2019s the sun. And they\u2019re all still here."],off:["dot","Go on, then. We don\u2019t need it now."],end:["owl","This was the Night Owl. I\u2019m going out."],n1:["owl","There\u2019s always another dark street. Pick a number."],n2:["owl","That\u2019s that one lit. They\u2019ll be talking about it all morning."],storm:["owl","Bit of weather coming in. Wipe your signs."],sag:["owl","The grid\u2019s going down. Keep them walking."],away:["owl","You\u2019re back. I kept an eye on things. I\u2019ve had practice."]},rh=[{arrive:[],steps:["h1","h2",null,"h3","h5"]},{arrive:["tape1","a1"],steps:[["a2","a3"],null,"a4",null,"a5"]},{arrive:["tape2","t1"],steps:["t2",null,"t3","t4","t5"]},{arrive:["tape3","c1"],steps:["c2","c3","c4",null,"c5"]},{arrive:["tape4","d1"],steps:[["d2","d3"],"d4",null,null,"d5"]},{arrive:["tape5","p1"],steps:["p2","p3","p4",null,"p5"]},{arrive:["tape6","r1"],steps:["r2",["r3","r4"],null,null,"r5"]},{arrive:["tape7","w1"],steps:[["w2","w3"],"w4",null,null,"w5"]}],ah=[{name:"No Grid",rule:"Twelve watts. The rest comes from people\u2019s feet."},{name:"Six Signs",rule:"You may hang six signs, and no more."},{name:"Downpour",rule:"It doesn\u2019t stop raining."},{name:"White Nights",rule:"Every third hook is a Halcyon board."},{name:"Rush Hour",rule:"Twice the crowd, half the patience, and a grid that sags."},{name:"Eleven Years",rule:"No grid, no let-up in the rain, and a theatre to fill."}],Dx=[""," thousand"," million"," billion"," trillion"," quadrillion"],Nx=["","k","m","bn","tn","qd"];function Me(r,t){if(!Number.isFinite(r))return"0";if(r<100)return r<10&&r%1>.05?r.toFixed(1):String(Math.floor(r));if(r<1e4)return Math.floor(r).toLocaleString("en-GB");let e=0;for(;r>=1e3&&e<5;)r/=1e3,e++;return(r<10?r.toFixed(2):r<100?r.toFixed(1):r.toFixed(0))+(t?Dx:Nx)[e]}var Vd=r=>r<90?`${Math.max(1,Math.round(r))} s`:r<5400?`${Math.round(r/60)} min`:`${(r/3600).toFixed(1)} h`,Wd=[["Pull",r=>r.toFixed(1)],["Seen from",r=>`${r.toFixed(1)} tiles`],["Power drawn",r=>`${r.toFixed(0)} W`],["Power made",r=>`${r.toFixed(0)} W`],["Arrivals",r=>`${r.toFixed(0)} a minute`],["Stops each",r=>r.toFixed(0)],["Seats",r=>r.toFixed(0)],["Walking pace",r=>`${Math.round(r*100)}%`],["Arm bends every",r=>`${r.toFixed(0)} s`],["Next glass",r=>Me(r)],["Room on the street",r=>r.toFixed(0)],["Regulars when you move",r=>r.toFixed(0)],["Tube length",r=>r.toFixed(1)],["Pay per stop",r=>Me(r)]];var qd=4,Ux=[0,3,8,4,2,1,5,17,16,9,6,11],_l=class{constructor(t){this.game=t,this.state="idle",this.shape=0,this.gas=0,this.target=-1,this.slot=-1,this.how="",this.t=0,this.along=0,this.miss=0,this.beat=0,this.eyes=new R}get city(){return this.game.city}enter(t=-1){let e=this.city;if(this.reset(),this.target=t,t>=0&&e.want_hook===t+1&&e.call("can_fill",e.want_gas))this.gas=e.want_gas,this.choose(e.want_shape);else{if(t>=0){let i=e.call("missing_gas",t);e.call("can_fill",i)&&(this.gas=i)}this.choose(this.suggest(this.gas))}}patterns(){return[...Array(U.SHAPES).keys()].filter(t=>this.fits(t))}fits(t){return this.city.has(U.LONG)||![10,22].includes(t)}suggest(t){let e=this.city,i=[1,2,4,5,3,6,7][t],n=a=>{let o=e.pure("shape_kind",a);return o===3||i&1<<o},s=[...Ux,...this.patterns()].filter(a=>this.fits(a)&&n(a));return s.find(a=>!e.shapes[a])??s[e.bends%s.length]}choose(t){this.state==="idle"&&(this.shape=t,this.game.world.bench.setGhost(t<0?null:this.city.outline(t)),this.path=t<0?null:this.city.outline(t),this.game.hud.stale=!0)}fill(t){this.city.call("can_fill",t)&&(this.gas=t,this.state==="sealed"?(this.city.call("fill",this.slot,t),this.fade=.3,this.game.sound.play("gas",{rate:1+t*.05})):this.game.sound.play("tick"),this.game.hud.stale=!0)}reset(){this.city.bending&&(this.city.bending=0),this.city.dots=0,this.state="idle",this.how="",this.slot=-1,this.along=0,this.t=0;let t=this.game.world;t.view.done=0,t.view.tube=null,t.view.slot=-1,t.view.pose="",t.bench.readTube(this.city),this.game.sound.torch(0,0),this.game.hud.stale=!0}ready(){if(this.state!=="idle")return!1;let t=this.city;for(let e=0;e<t.call("rack_room");e++)if(!t.rack[e].on)return!0;return this.game.hud.toast("The rack is full. Hang one of these first."),this.game.go("street"),!1}begin(t,e,i){this.ready()&&(this.how=t,this.state="bending",this.t=0,this.along=0,this.miss=0,this.beat=0,this.near=0,this.hits=0,t==="guide"?this.city.call("guide_aim",this.shape,0,0):this.city.call("bend_start",e,i),this.aim=[e??0,i??0],this.game.sound.play("ignite"),this.game.hud.stale=!0)}down(t,e,i){if(this.state==="sealed")return this.throw();if(this.state==="bending"){this.how==="follow"?this.finish():this.how==="guide"&&this.press();return}if(!(this.state!=="idle"||Math.abs(t)>1.95||Math.abs(e)>1.4)){if(this.game.settings.bend==="guide"&&this.shape>=0)return this.begin("guide");this.touch=i,this.begin("hand",t,e),this.at=performance.now()}}move(t,e){this.state==="bending"&&(this.how==="hand"||this.how==="follow")&&(this.aim=[t,e],this.city.call("bend_aim",t,e))}up(){if(!(this.state!=="bending"||this.how!=="hand")){if(performance.now()-this.at<260&&this.city.run<.3){if(!this.touch){this.how="follow",this.game.hud.stale=!0;return}if(this.shape>=0){this.reset(),this.begin("guide");return}}this.finish()}}press(){if(this.state==="idle")this.shape<0?this.begin("steer",this.cursor?.[0]??-1,this.cursor?.[1]??0):this.begin("guide");else if(this.state==="bending"&&this.how==="guide"){let t=(Math.round(this.along*U.BENDS-.5)+.5)/U.BENDS,e=Math.abs(this.along-t)*qd,i=Math.round(t*U.BENDS-.5);if(i<this.beat||i>=U.BENDS)return;this.beat=i+1,this.miss=this.game.settings.easy?0:Math.min(1,Math.max(0,(e-.1)/.15)),this.miss<.4&&this.hits++,this.game.sound.play(this.miss<.4?"bend":"creak",{rate:[1,1.122,1.26,1.498,1.682,2,2.245,2.52][i]}),this.game.hud.beatHit(this.miss<.4)}else this.state==="bending"?this.finish():this.state==="sealed"&&this.throw()}steer(t,e){return this.state!=="bending"||this.how!=="steer"?!1:(this.aim=[Math.max(-1.7,Math.min(1.7,this.aim[0]+t)),Math.max(-1.1,Math.min(1.1,this.aim[1]+e))],this.city.call("bend_aim",...this.aim),!0)}finish(){if(this.state!=="bending")return;let t=this.city,e=t.call("bend_clean"),i=t.bends===0,n=t.call("seal",this.gas),s=this.game;if(s.sound.torch(0,0),n===0){this.reset(),s.sound.play("creak"),s.hud.toast("Too short to hold gas. Keep going round.");return}if(n===99)return this.reset(),s.hud.toast("The rack is full. Hang one of these first."),s.go("street");this.slot=n-1,this.state="sealed",this.t=0,this.fade=0,this.first=i,this.clean=e,s.world.signs.syncStrokes(t),s.world.view.slot=this.slot,s.sound.play("seal");let a=t.rack[this.slot];s.hud.verdict(a.shape?Gn[a.shape-1]:"Your own",e),s.hud.stale=!0}throw(){this.state!=="sealed"||this.t<.25||(this.state="lit",this.t=0,this.game.sound.play("switch"),this.game.sound.play("strike",{wait:.08,gas:this.gas}),this.game.world.view.pose="switch",this.game.hud.stale=!0)}update(t){let e=this.city,i=this.game.world,n=i.view;if(this.t+=t,n.ghost=this.game.where==="bench"&&this.shape>=0&&(this.state==="idle"||this.state==="bending"),this.state==="bending"){this.how==="guide"&&(this.along+=t/qd,Math.floor(this.along*U.BENDS+.28)>this.beat&&this.along*U.BENDS-.5>this.beat+.45&&(this.beat++,this.miss=this.game.settings.easy?0:.75,this.miss&&this.game.hud.beatHit(!1)),e.call("guide_aim",this.shape,Math.min(1,this.along),this.miss));let a=e.call("bend_step",Math.min(.05,t));if(this.game.sound.torch(1,e.heat),this.path&&this.trace(),n.done=this.how==="guide"?Math.min(1,this.along):this.near/63,e.kinks>(this.kinks??0)&&this.game.sound.play("crack",{gain:.5}),this.kinks=e.kinks,Math.random()<t*22*e.heat){let o=i.bench.world(e.tip_x,e.tip_y);i.sparks.burst(o.x,o.y,o.z,1,[1.6,.8,.3],.8,{size:.006,streak:.02,life:.3})}(!a||this.along>1.06)&&this.finish()}else if(this.state==="sealed"){let a=i.bench.tube.material.uniforms,o=We(this.gas);this.fade=Math.min(1,this.t/.7),a.uFill.value=this.fade,a.uGas.value.set(...o),a.uLit.value=0,n.tube=!0,this.wasT<.1&&this.t>=.1&&this.game.sound.play("gas",{rate:1+this.gas*.05})}else if(this.state==="lit"){let a=i.bench.tube.material.uniforms,o=this.t,l=this.game.settings.steady;a.uFill.value=1;let c=a.uLit.value=l?Math.min(1,o*2.5):o<.22?Math.sin(o/.22*Math.PI)*.5:o<.4?.05:o<.66?.05+Math.sin((o-.4)/.26*Math.PI)*.7:Math.min(1,.2+(o-.66)*3),h=We(this.gas),u=i.bench.group.position;i.extra=[u.x,u.y+1.6,u.z+.5,9,...h.map(d=>d*5*c),1.2],o>1.35&&this.leave()}if(this.wasT=this.t,this.state==="idle"){let a=i.bench.tube.material.uniforms;a.uFill.value=0,a.uLit.value=0}this.state!=="lit"&&(i.extra=null);let s=i.bench.group.position;n.look=this.state!=="lit"?null:this.t<.75?this.eyes.set(s.x+.15,s.y+2.25,s.z+.7):this.eyes.set(s.x+.1,s.y+2,s.z+4),n.aim=this.state==="sealed"||this.state==="lit"?[-1.62,.98]:null}trace(){let t=this.path,e=this.city,i=this.near,n=1e9;for(let s=this.near;s<Math.min(64,this.near+7);s++){let a=Math.hypot(t[s*2]*1.9-e.tip_x,t[s*2+1]*1.9-e.tip_y);a<n&&(n=a,i=s)}n<.28&&(this.near=i)}leave(){let t=this.game,e=this.slot,i=this.first,n=this.target;i&&(n=t.outside.best(),t.watch(n)),this.reset(),n>=0&&t.city.coins>=t.city.call("glass_cost")?(t.go("street"),t.outside.hang(e,n)):(t.go("street"),t.outside.take(e)),this.target=-1}},Xs=r=>oi[r].color;var Ml=r=>{let t=document.createElement("template");return t.innerHTML=r.trim(),t.content.firstChild},Fx=r=>String(r).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ox="https://buymeacoffee.com/nearbycoder",kx="https://github.com/nearbycoder/open-late",bl=r=>Math.floor(r/12),Sl=class{constructor(t,e){this.game=t,this.root=e,this.panel=null,this.tab=0,this.chosen=-1,this.page="settings",this.pickHook=-1,this.stale=!0,this.clock=0,this.shown={},this.pool=[],this.pins=new Map,e.innerHTML=`
      <div class="pins" aria-hidden="true"></div><div class="floats" aria-hidden="true"></div>
      <header>
        <section class="purse" aria-label="Till and power">
          <p class="coins">${he(ce.coin)}<b data-k="coins">0</b><span data-k="income"></span></p>
          <p class="power" data-k="powerbox">${he(ce.bolt)}<span class="bar"><i data-k="grid"></i><i data-k="feet"></i><u data-k="draw"></u></span><span data-k="watts"></span></p>
          <p class="feet" data-k="feetnote"></p>
        </section>
        <section class="goal" aria-label="Next" aria-live="polite">
          <h2 data-k="place"></h2><p data-k="ask"></p><span class="bar"><i data-k="askbar"></i></span><p class="hint" data-k="hint"></p>
          <button data-do="move" data-k="movebtn" hidden></button>
        </section>
      </header>
      <nav class="corner" aria-label="Game">
        <button data-do="photo" aria-label="Photo mode">${he(ce.photo)}</button><button data-do="mute" aria-label="Sound" data-k="mutebtn">${he(ce.sound)}</button><button data-do="menu" aria-label="Menu">${he(ce.menu)}</button>
      </nav>
      <p class="radio" role="status" aria-live="polite" hidden>${he(ce.radio)}<span><b></b><q></q></span></p>
      <p class="verdict" aria-live="polite" hidden></p>
      <div class="beat" hidden aria-hidden="true"><i></i></div>
      <div class="toasts" role="status" aria-live="polite"></div>
      <div class="dock"></div>
      <aside class="card" aria-label="Sign" hidden></aside>
      <aside class="panel tools" role="dialog" aria-label="Tool board" hidden></aside>
      <aside class="panel menu" role="dialog" aria-label="Menu" hidden></aside>
      <div class="curtain" aria-live="assertive"><h1></h1><p></p></div>`,this.el={};for(let i of e.querySelectorAll("[data-k]"))this.el[i.dataset.k]=i;for(let i of["radio","verdict","beat","toasts","dock","card","tools","menu","curtain","pins","floats","corner","purse","goal"])this[i+"El"]=e.querySelector("."+i);e.addEventListener("click",i=>{let n=i.target.closest("[data-do]");n&&!n.disabled&&(this.game.sound.unlock(),this.act(n.dataset.do,n.dataset.n===void 0?void 0:Number(n.dataset.n),n))}),e.addEventListener("input",i=>{let n=i.target.dataset.set;n&&this.game.set(n,i.target.type==="checkbox"?i.target.checked:i.target.type==="range"?Number(i.target.value):i.target.value)}),e.addEventListener("pointerover",i=>{let n=i.target.closest?.("[data-peek]");n&&i.pointerType==="mouse"&&(this.game.outside.over=Number(n.dataset.peek))})}text(t,e){this.shown[t]!==e&&(this.shown[t]=e,this.el[t].textContent=e)}html(t,e){this.shown[t]!==e&&(this.shown[t]=e,this.el[t].innerHTML=e)}width(t,e){let i=Math.round(Math.max(0,Math.min(1,e))*200)/2;this.shown[t]!==i&&(this.shown[t]=i,this.el[t].style.width=i+"%")}hide(t,e){t.hidden!==e&&(t.hidden=e)}act(t,e,i){let n=this.game,s=n.city,a=n.outside;({photo:()=>this.photo(!n.photo),mute:()=>this.mute(),menu:()=>this.toggle("menu"),tools:()=>this.toggle("tools"),close:()=>this.close(),bench:()=>n.toggleBench(),street:()=>n.go("street"),rack:()=>this.rack(e),scrap:()=>{s.call("scrap",e),a.clear(),n.sound.play("crack",{gain:.5}),this.stale=!0},shape:()=>{n.bending.choose(e),n.sound.play("tick")},gas:()=>n.bending.fill(e),press:()=>n.bending.press(),redo:()=>{let l=n.bending.slot;n.bending.reset(),l>=0&&s.call("scrap",l),n.sound.play("crack",{gain:.4})},bridge:()=>n.bridge(),move:()=>s.district===7?n.skyline():n.moveOn(),off:()=>n.lightsOut(),done:()=>{a.clear(),this.stale=!0},tab:()=>{this.tab=e,this.chosen=-1,n.sound.play("tick"),this.draw(!0)},tool:()=>this.pick(e,i),buy:()=>this.buy(e),swap:()=>this.swap(e),rank:()=>{s.call("buy_rank",e)?(n.sound.play("buy"),this.draw(!0)):n.sound.play("no")},plan:()=>{s.call("build",e)&&(n.sound.play("buy"),n.world.signs.syncStrokes(s),this.draw(!0))},node:()=>{s.call("buy_node",e)?(n.sound.play("buy"),n.world.signs.syncStrokes(s),this.draw(!0)):n.sound.play("no")},page:()=>{this.page=i.dataset.p,this.draw(!0)},play:()=>{n.radio.hush(),n.radio.say(i.dataset.p,{again:!0})},night:()=>n.startNight(e,Number(this.menuEl.querySelector("[name=number]")?.value)||1),visit:()=>n.revisit(e),export:()=>this.exportSave(),import:()=>this.importSave(),reset:()=>{this.sure?n.reset():(this.sure=!0,i.textContent="Tap again to clear everything")},copy:()=>this.exportSave(!0),cmove:()=>a.start("move",e),clink:()=>a.start("link",e),cdrop:()=>{s.call("drop",e)&&(n.sound.play("crack",{gain:.5}),n.world.puff(e,[.8,.8,1]),a.clear())},cbend:()=>n.bendFor(e),chang:()=>a.hang(Number(i.dataset.s),e),cgas:()=>this.regas(this.pickHook,e),cbright:()=>{s.call("bright",this.pickHook,e),n.sound.play("tick"),this.card(this.pickHook)},cstamp:()=>{s.call("keep",e,Number(i.dataset.s))&&(this.toast("Kept as a signature."),n.world.signs.syncStrokes(s),this.stale=!0)},arm:()=>{s.arm_on=s.arm_on?0:1,this.draw(!0)},crew:()=>{s.crew_on=s.crew_on?0:1,this.draw(!0)},press_stamp:()=>this.press(e)})[t]?.()}update(t){this.clock-=t;let e=this.game,i=e.city;if(this.floatsTick(t),this.pinsTick(),this.verdictFor>0&&(this.verdictFor-=t)<=0&&this.hide(this.verdictEl,!0),this.beatTick(),this.clock>0&&!this.stale)return;this.clock=.1,this.text("coins",Me(i.coins)),this.text("income",i.income>.05?`+${Me(i.income*60)} a minute`:"");let n=Math.max(i.supply,i.demand,1),s=Math.min(i.footfall*(1+.15*Number(i.ranks[2])),i.supply);this.width("grid",(i.supply-s)/n),this.width("feet",s/n),this.shown.draw!==Math.round(i.demand/n*100)&&(this.shown.draw=Math.round(i.demand/n*100),this.el.draw.style.left=Math.min(99,this.shown.draw)+"%"),this.text("watts",`${Math.round(i.demand)} of ${Math.round(i.supply)} W`),this.el.powerbox.classList.toggle("low",i.share<.98),this.el.powerbox.classList.toggle("sag",i.sag>.2),this.text("feetnote",i.share<.98?`Not enough power: every sign is at ${Math.round(i.share*100)}%`:i.truth?`${Math.round(s)} W of it from people walking`:s>14?`${Math.round(s)} W more than the grid gives. Odd.`:""),this.goal();let a=this.key();(a!==this.lastKey||this.stale)&&(this.lastKey=a,this.dock(),this.panel&&this.draw(),this.pickHook>=0&&this.card(this.pickHook)),this.stale=!1,document.body.dataset.where=e.where}key(){let t=this.game.city,e=this.game.bending,i=`${this.game.where}${e.state}${e.how}${e.shape}${e.gas}${this.game.outside.hand}${this.game.outside.doing?.what}${this.game.outside.doing?.from}|${t.district}${t.mode}${t.ready}${t.build}${t.regulars}${t.bridge_up}${t.want_hook}|`;for(let s=0;s<U.RACK;s++)i+=t.rack[s].on?t.rack[s].gas:"-";if(i+=t.coins>=t.call("glass_cost")?"y":"n",this.pickHook>=0){let s=t.hooks[this.pickHook],a=t.signs[this.pickHook];i+=`${s.level}${s.inside}${a.on}${a.gas}${a.bright}${a.visits}${s.trade}`}let n=0;for(let s=0;s<U.TOOLS;s++){let a=t.call("tool_state",s);a===0&&n++,this.panel==="tools"&&(i+=a)}if(this.readyCount=n,this.panel==="tools")for(let s=0;s<5;s++)i+=t.coins>=t.call("rank_price",s)?1:0;return i+n}goal(){let t=this.game.city,e=ln[t.district],i=this.game;if(this.hide(this.goalEl,t.mode===2&&!0&&t.mode!==3&&t.nights<0),t.mode===3){let l=ah[t.step],c=t.pure("night_goal",t.step);this.text("place",`${l.name}, night ${t.plan_number}`),this.text("ask",t.ready?"Lit. Stay as long as you like.":`${t.nights} of ${c} full nights`),this.width("askbar",t.nights/c),this.text("hint",l.rule),this.hide(this.el.movebtn,!0);return}if(t.mode===1){this.text("place",t.dawn>=U.DAWN_LENGTH?"Morning":"The Whole City"),this.text("ask",t.dawn>=U.DAWN_LENGTH?"The sun is up, and everybody is still outside.":"It\u2019s lit."),this.width("askbar",t.dawn/U.DAWN_LENGTH),this.text("hint",""),this.hide(this.el.movebtn,t.dawn<U.DAWN_LENGTH),this.html("movebtn","Switch it off"),this.el.movebtn.dataset.do="off";return}if(t.mode===2){this.text("place",e.name),this.text("ask","Open late."),this.width("askbar",1),this.text("hint","Any district, or a new night, from the menu."),this.hide(this.el.movebtn,!0);return}if(this.el.movebtn.dataset.do="move",this.text("place",e.name),t.ready){this.text("ask",t.district===7?"Every length is lit. They\u2019re all watching.":`${e.name} is open.`),this.width("askbar",1),this.text("hint",t.district===7?"":`${t.call("regulars_due")} regulars will follow you. The longer the street runs, the more.`),this.html("movebtn",t.district===7?"Throw the big switch":`Take the bench to ${ln[t.district+1].name}`),this.hide(this.el.movebtn,!1);return}this.hide(this.el.movebtn,!0);let n=t.call("ask_kind",t.step),s=t.call("ask_count",t.step),a=n===5?t.has(s)?1:0:t.call("progress",t.step),o=n===5?1:s;this.text("ask",Gd[n](s,Di[s]?.name)+(o>1?` \xB7 ${Math.min(a,o)}`:"")),this.width("askbar",n===5&&!a?t.coins/t.pure("tool_price",s):a/o),this.text("hint",n===1&&i.device==="keys"?"Press Enter, then again on each beat.":n===1&&i.device==="pad"?"Press the lower button, then again on each beat.":n===5?`It\u2019s in ${Hr[bl(s)].name} on the tool board: ${Me(t.pure("tool_price",s))}.`:this.advice(n))}advice(t){let e=this.game.city,i=0,n=0;for(let s=0;s<e.hook_count;s++)e.signs[s].on&&e.hooks[s].kind!==U.BOARD?i++:e.hooks[s].kind===U.VENUE&&n++;return t===1?xl[1]:t===2&&e.coins>=e.call("glass_cost")&&n&&e.share>.97?i<2?"You have glass for another sign. Tap an empty bracket.":xl[2]:e.share<.9?"The grid is stretched. Dim a sign, take one down, or buy power.":xl[t]}dock(){let t=this.game,e=t.city,i=t.bending;if(document.body.dataset.bench=i.state,t.photo){this.dockEl.innerHTML="";return}let n=document.activeElement?.closest?.(".dock")&&document.activeElement.dataset.f,s="";if(t.where==="bench"){let a=oi.map((o,l)=>e.call("can_fill",l)?`<button data-do="gas" data-n="${l}" data-f="g${l}" class="gas${i.gas===l?" on":""}" style="--c:${o.color}" aria-pressed="${i.gas===l}"><i></i><b>${o.name}</b><small>${o.says}</small></button>`:"").join("");if(i.state==="sealed"||i.state==="lit")s=`<div class="bar bench"><div class="gases">${a}</div><button class="switch${i.state==="lit"?" thrown":""}" data-do="press" data-f="sw"><i></i><b>Throw the switch</b></button><button class="plain" data-do="redo" data-f="rd">Start again</button></div>`;else{let o=[-1,...i.patterns()].map(c=>c<0?`<button data-do="shape" data-n="-1" data-f="p-1" class="pat${i.shape<0?" on":""}" aria-pressed="${i.shape<0}" aria-label="Your own shape">${he(ce.bend)}</button>`:`<button data-do="shape" data-n="${c}" data-f="p${c}" class="pat${i.shape===c?" on":""}${e.shapes[c]?" made":""}" aria-pressed="${i.shape===c}" aria-label="${Gn[c]}">${Ws(e.outline(c))}</button>`).join("");s=`<p class="say">${i.state==="bending"?{hand:"All in one go. Let go to seal it.",follow:"Follow the chalk. Click to seal it.",guide:"Press as each ring closes.",steer:"Steer the flame. Press again to seal it."}[i.how]:i.shape<0?"Draw anything. One line, no lifting.":{touch:"Drag along the chalk, or tap to be guided.",mouse:"Drag along the chalk in one go.",keys:"Enter to start, then press on each beat. Arrows choose.",pad:"Press to start, then press on each beat."}[t.device]}</p><div class="bar bench"><div class="gases">${a}</div><div class="pats" ${i.state==="bending"?"inert":""}>${o}</div>${e.bends?`<button class="plain" data-do="street" data-f="st">${he(ce.street)}<b>Street</b></button>`:""}</div>`}}else if(e.mode===1)s="";else{let a=e.call("rack_room"),o=t.outside,l=e.call("glass_cost"),c="";for(let u=0;u<a;u++){let d=e.rack[u];c+=d.on?`<button data-do="rack" data-n="${u}" data-f="r${u}" class="slot${o.hand===u?" on":""}" style="--c:${Xs(d.gas)}" aria-pressed="${o.hand===u}" aria-label="${d.shape?Gn[d.shape-1]:"Your own shape"} in ${oi[d.gas].name}">${Ws(e.stroke(U.HOOKS+u))}</button>`:'<span class="slot"></span>'}let h=o.doing?o.doing.what==="move"?"Move it where?":"Join it to which sign? Keep going for a longer chase.":o.hand>=0?l>e.coins?`Glass costs ${Me(l)}. Nearly.`:`Hang it where?${l?` ${Me(l)}`:""}`:"";s=`${h?`<p class="say">${h} <button class="link" data-do="done" data-f="dn">Never mind</button></p>`:""}<div class="bar"><div class="rack" aria-label="Rack">${c}</div><button class="main" data-do="bench" data-f="bn">${he(ce.bend)}<b>Bend</b><small>${l?`glass ${Me(l)}`:"glass is free"}</small></button>${e.rules&U.DRAWBRIDGE&&!e.has(U.BRIDGEKEEPER)?`<button class="plain" data-do="bridge" data-f="br">${he(ce.bridge)}<b>${e.bridge_up?"Lower":"Raise"}</b></button>`:""}<button class="plain toolbtn${this.readyCount?" hot":""}" data-do="tools" data-f="tl" aria-expanded="${this.panel==="tools"}">${he(ce.tools)}<b>Tools</b>${this.readyCount?`<i>${this.readyCount}</i>`:""}</button></div>`}this.dockEl.innerHTML=s,n&&this.dockEl.querySelector(`[data-f="${n}"]`)?.focus(),this.dockEl.querySelector(".pat.on")?.scrollIntoView({block:"nearest",inline:"center"}),this.pads()}pads(){let t=this.game.world.camera.pad,e=innerWidth,i=innerHeight,n=i>e,s=this.dockEl.getBoundingClientRect().height;t.bottom=Math.min(i*.45,s+8),t.top=n?Math.min(i*.25,(this.panel==="tools"?this.purseEl:this.goalEl).getBoundingClientRect().bottom):20,t.left=0,t.right=this.panel==="tools"&&!n&&e>900?400:0,this.panel==="tools"&&n&&(t.bottom=i*.5)}nextPattern(t){let e=this.game.bending,i=[-1,...e.patterns()];e.choose(i[(i.indexOf(e.shape)+t+i.length)%i.length]),this.game.sound.play("tick")}nextGas(t){let e=this.game.bending,i=oi.map((n,s)=>s).filter(n=>this.game.city.call("can_fill",n));i.length>1&&e.fill(i[(i.indexOf(e.gas)+t+i.length)%i.length])}rack(t){let e=this.game.outside;this.game.city.rack[t]?.on&&(e.hand===t?e.clear():e.take(t),this.game.sound.play("tick"),this.stale=!0)}card(t){let e=this.game.city,i=this.cardEl;if(this.pickHook=t,this.hide(i,t<0),t<0){i.innerHTML="",this.cardKey="";return}let n=e.hooks[t],s=e.signs[t],a=document.activeElement?.closest?.(".card")&&document.activeElement.dataset.f,o="",l=n.kind===U.POST?"Signpost":n.kind===U.THEATRE?"Theatre":n.kind===U.BOARD?"Halcyon board":n.level?`${zd[n.trade]??"Shop"}, ${Hd[n.level]}`:"Shut for eleven years",c=n.kind===U.VENUE&&n.level?`<p>${n.inside} of ${e.call("seats",t)} seats taken${n.waiting?`, ${n.waiting} at the door`:""}</p>`:n.kind===U.VENUE?`<p>${e.has(U.OIL)?"One person":"Three people"} at the door will open it.</p>`:n.kind===U.THEATRE?"<p>A full house comes out all at once. Have something close by.</p>":"";if(n.kind===U.BOARD&&n.grip>0)o=`<h3>${l}</h3><p>It holds people still, and they spend nothing. ${Math.round(n.grip*100)}% grip.</p><p>Two bright signs within five tiles wear it down. Then the bracket is yours.</p>`;else if(s.on){let h=s.shape?Gn[s.shape-1]:"Your own shape",u=oi.map((p,f)=>e.call("can_fill",f)?`<button class="dot${s.gas===f?" on":""}" style="--c:${p.color}" data-do="cgas" data-n="${f}" data-f="cg${f}" aria-label="${p.name}: ${p.says}" aria-pressed="${s.gas===f}"></button>`:"").join(""),d=e.call("refill_cost");o=`<h3 style="--c:${Xs(s.gas)}">${Ws(e.stroke(t))}<span>${h} in ${oi[s.gas].name}<small>${l}</small></span></h3>${c}
        <p>${Math.round(s.clean*100)}% clean \xB7 pull ${s.lure.toFixed(0)} \xB7 seen from ${s.reach.toFixed(0)} tiles \xB7 ${Math.round(s.watts)} W</p>
        <div class="row" role="group" aria-label="Gas"><span>Gas${d?` \xB7 ${Me(d)}`:""}</span>${u}</div>
        <div class="row" role="group" aria-label="Brightness"><span>Bright</span>${[0,1,2].map(p=>p<2||e.has(U.TAP)?`<button class="step${s.bright===p?" on":""}" data-do="cbright" data-n="${p}" data-f="cb${p}" aria-pressed="${s.bright===p}">${["Dim","Normal","Bright"][p]}</button>`:"").join("")}</div>
        <div class="acts"><button data-do="cmove" data-n="${t}" data-f="cm">${he(ce.move)}Move</button>${e.has(U.RELAY)?`<button data-do="clink" data-n="${t}" data-f="cl">${he(ce.link)}${s.link?"Joined":"Join"}</button>`:""}<button data-do="cbend" data-n="${t}" data-f="cn">${he(ce.bend)}Replace</button><button data-do="cdrop" data-n="${t}" data-f="cd">${he(ce.bin)}Take down</button></div>`}else{let h=[...Array(U.RACK).keys()].filter(p=>e.rack[p].on).map(p=>`<button class="slot" style="--c:${Xs(e.rack[p].gas)}" data-do="chang" data-n="${t}" data-s="${p}" data-f="ch${p}" aria-label="Hang ${e.rack[p].shape?Gn[e.rack[p].shape-1]:"your own shape"} here">${Ws(e.stroke(U.HOOKS+p))}</button>`).join(""),u=e.call("missing_gas",t),d=e.want_hook===t+1;o=`<h3><span>Empty bracket<small>${l}</small></span></h3>${d?`<p>They\u2019re asking for a ${Gn[e.want_shape].toLowerCase()} in ${oi[e.want_gas].name.toLowerCase()}.</p>`:`<p>People passing here want <b style="color:${Xs(u)}">${oi[u].name.toLowerCase()}</b>: ${oi[u].says}.</p>`}${h?`<div class="row"><span>Hang</span>${h}</div>`:""}<div class="acts"><button data-do="cbend" data-n="${t}" data-f="cn">${he(ce.bend)}Bend one for here</button></div>`}o+=`<button class="x" data-do="done" data-f="cx" aria-label="Close">${he(ce.close)}</button>`,o!==this.cardKey&&(this.cardKey=o,i.innerHTML=o,a?i.querySelector(`[data-f="${a}"]`)?.focus():["keys","pad"].includes(this.game.device)&&i.querySelector("button")?.focus())}regas(t,e){let i=this.game,n=i.city.call("refill",t,e);n===1?(i.sound.play("gas"),i.world.strike(t),i.sound.play("strike",{hook:t,gas:e,gain:.5})):n===2&&(i.sound.play("no"),this.toast(`Refilling costs ${Me(i.city.call("refill_cost"))}.`)),this.card(t)}modal(){return this.panel==="menu"||innerWidth<900}toggle(t){this.panel===t?this.close():this.open(t)}open(t){let e=this.game;if(e.photo||t==="tools"&&e.city.mode===1)return;if(e.where==="bench"&&t==="tools"){if(e.bending.state!=="idle")return;e.go("street")}e.bending.state==="bending"&&e.bending.reset(),e.outside.clear(),this.panel=t,this.sure=!1,document.body.dataset.panel=t,this.hide(this.toolsEl,t!=="tools"),this.hide(this.menuEl,t!=="menu"),this.back=document.activeElement,t==="tools"&&this.chosen<0&&this.suggest(),e.sound.play("drawer"),this.draw(!0),this.stale=!0,this.pads();let i=t==="tools"?this.toolsEl:this.menuEl;(e.device==="keys"||e.device==="pad")&&(i.querySelector(".peg.on, .on, button")??i).focus()}close(){this.panel&&(this.panel=null,document.body.dataset.panel="",this.hide(this.toolsEl,!0),this.hide(this.menuEl,!0),this.game.sound.play("drawer",{rate:.85}),this.stale=!0,this.pads(),(this.game.device==="keys"||this.game.device==="pad")&&document.activeElement?.blur?.())}suggest(){let t=this.game.city,e=[...Array(U.TOOLS).keys()].map(s=>({i:s,s:t.call("tool_state",s),p:t.pure("tool_price",s)})).filter(s=>s.s===0||s.s===2).sort((s,a)=>s.p-a.p),i=t.mode===0&&!t.ready&&t.call("ask_kind",t.step)===5?t.call("ask_count",t.step):-1,n=e.find(s=>s.i===i)??e[0];n&&(this.tab=bl(n.i),this.chosen=n.i)}turn(t){if(this.panel==="tools"){let e=this.tabs().length;this.tab=(this.tab+t+e)%e,this.chosen=-1,this.draw(!0),this.toolsEl.querySelector(".peg, .rank, .plan")?.focus()}else if(this.panel==="menu"){let e=this.pages().map(i=>i[0]);this.page=e[(e.indexOf(this.page)+t+e.length)%e.length],this.draw(!0),this.menuEl.querySelector(".tabs .on")?.focus()}else if(this.game.where==="bench")this.nextGas(t);else{let e=this.game.city,i=[...Array(U.RACK).keys()].filter(n=>e.rack[n].on);i.length&&this.rack(i[(i.indexOf(this.game.outside.hand)+t+i.length)%i.length])}}tabs(){let t=Hr.map(e=>({name:e.name,icon:ce.drawers[e.name]}));return this.game.city.furthest>0&&t.push({name:"Stock",icon:ce.ranks},{name:"Regulars",icon:ce.charter}),t}draw(t){let e=this.panel==="tools"?this.toolsEl:this.menuEl,i=document.activeElement&&e.contains(document.activeElement)?document.activeElement.dataset.f:null,n=e.querySelector(".scroll")?.scrollTop??0,s=this.panel==="tools"?this.drawTools():this.drawMenu();if(!t&&s===this.lastHtml||!t&&this.panel==="menu")return;this.lastHtml=s,e.innerHTML=s;let a=e.querySelector(".scroll");a&&(a.scrollTop=n),i&&(e.querySelector(`[data-f="${i}"]:not([disabled])`)??e.querySelector(".peg.on")??e.querySelector("button"))?.focus({preventScroll:!0})}drawTools(){let t=this.game.city,e=this.tabs(),i=e.map(()=>!1);for(let s=0;s<U.TOOLS;s++)t.call("tool_state",s)===0&&(i[bl(s)]=!0);let n=`<div class="tabs" role="tablist">${e.map((s,a)=>`<button role="tab" aria-selected="${a===this.tab}" class="${a===this.tab?"on":""}${i[a]?" hot":""}" data-do="tab" data-n="${a}" data-f="t${a}">${he(s.icon)}<b>${s.name}</b></button>`).join("")}</div><button class="x" data-do="close" data-f="x" aria-label="Close">${he(ce.close)}</button>`;if(this.tab<7){n+=`<p class="line">${Hr[this.tab].line}</p><div class="scroll board">`;let s=o=>{let l=t.call("tool_state",o),c=Di[o],h=l===5;return`<button class="peg s${l}${this.chosen===o?" on":""}" data-do="tool" data-n="${o}" data-f="k${o}">${he(vl(c.key))}<b>${h?"?":c.name}</b><small>${l===1?"Yours":h?ln[t.pure("tool_opens",o)].name:l===3?"Not yet":l===4?"Swap, free":Me(t.pure("tool_price",o))}</small></button>`},a=new Set;for(let o=this.tab*12;o<this.tab*12+12;o++){let l=t.pure("tool_peg",o);if(!l){n+=s(o);continue}if(a.has(l))continue;a.add(l);let c=this.rivals(o);n+=`<div class="either n${c.length}" role="group" aria-label="One of these, swapped for free">${c.map(s).join("<i>or</i>")}</div>`}n+="</div>"+this.ticket()}else this.tab===7?n+=`<p class="line">Bought again and again</p><div class="scroll list">${Eh.map((s,a)=>{let o=t.call("rank_price",a),l=this.changes(c=>{c.ranks[a]++});return`<button class="rank${t.coins>=o?" can":""}" data-do="rank" data-n="${a}" data-f="rk${a}"><b>${s.name}</b> <em>\xD7${t.ranks[a]}</em><span>${s.note}</span>${l}<i>${Me(o)}</i></button>`}).join("")}</div>`:n+=this.plans();return n}changes(t){let e=this.game.city,i=[0,1,2,3,4,5,6,7,8,9,10,11,12,13],n=e.figures(i,(s,a)=>{let o=l=>{let c=e.offset(l)/8;return new Proxy({},{get:(h,u)=>Number(a[c+Number(u)]),set:(h,u,d)=>(a[c+Number(u)]=BigInt(d),!0)})};t({tools:o("tools"),ranks:o("ranks"),charter:o("charter")}),e.wasm.game_rewire(s)}).filter(s=>Math.abs(s.after-s.before)>Math.max(.004,Math.abs(s.before)*.006)).slice(0,3);return n.length?`<span class="fig">${n.map(s=>{let[a,o]=Wd[s.id],l=o(s.before),c=o(s.after);return l===c?"":`<span>${a} <s>${l}</s> \u2192 <strong>${c}</strong></span>`}).join("")}</span>`:""}ticket(){let t=this.game.city,e=this.chosen;if(e<0||bl(e)!==this.tab)return'<div class="ticket none"><p>Pick something off the board to see what it does.</p></div>';let i=Di[e],n=t.call("tool_state",e),s=t.pure("tool_price",e),a=t.pure("tool_needs",e),o=t.call("peg_rival",e),l=this.rivals(e).filter(u=>u!==e);if(n===5)return`<div class="ticket"><h3>Later</h3><p>This one goes on sale in ${ln[t.pure("tool_opens",e)].name}.</p></div>`;let c=n===2&&t.income>0?(s-t.coins)/t.income:0,h=n===0?`<button class="buy" data-do="buy" data-n="${e}" data-f="buy">Buy<b>${Me(s)}</b></button>`:n===2?`<button class="buy" disabled data-f="buy">${Me(s)}<b>${c?`about ${Vd(c)}`:"not yet"}</b></button>`:n===3?`<p class="need">Needs ${Di[a].name} first.</p>`:n===4?`<button class="buy" data-do="swap" data-n="${e}" data-f="buy">Hang it instead of ${Di[o].name}<b>free</b></button>`:this.owned(e);return`<div class="ticket s${n}">${he(vl(i.key))}<h3>${i.name}</h3><p>${i.note}${l.length&&n!==1&&n!==4?` <em>Shares a peg with ${l.map(u=>Di[u].name).join(" and ")}. Swap whenever you like.</em>`:""}</p>${n===0||n===2||n===4?this.changes(u=>{u.tools[e]=1,n===4&&(u.tools[o]=0)}):""}${h}</div>`}rivals(t){let e=this.game.city,i=e.pure("tool_peg",t);return i?Di.map((n,s)=>s).filter(n=>e.pure("tool_peg",n)===i):[t]}owned(t){let e=this.game.city;if(t===U.ARM)return`<p class="need"><button data-do="arm" data-f="buy" class="step on">${e.arm_on?"Running. Rest it":"Resting. Start it"}</button></p>`;if(t===U.LADDER)return`<p class="need"><button data-do="crew" data-f="buy" class="step on">${e.crew_on?"Working. Send them for tea":"At tea. Call them back"}</button></p>`;let i=this.rivals(t).filter(n=>n!==t);return`<p class="need">On the wall, and working.${i.length?` ${i.map(n=>Di[n].name).join(" or ")} can have the peg for nothing.`:""}</p>`}plans(){let t=this.game.city,e=`<p class="line">${t.regulars} regulars know your name. ${t.build?"Changing your mind is free.":"What kind of street will it be?"}</p><div class="scroll plans"><div class="picks">${Th.map((i,n)=>`<button class="plan${t.build===n+1?" on":""}" data-do="plan" data-n="${n+1}" data-f="b${n}" aria-pressed="${t.build===n+1}"><b>${i.name}</b><span>${i.line}</span></button>`).join("")}</div>`;if(t.build)for(let i=0;i<8;i++){let n=(t.build-1)*8+i,s=t.call("node_state",t.build,i),a=wh[n];e+=`<button class="node s${s}" data-do="node" data-n="${i}" data-f="n${i}" ${s===0?"":'aria-disabled="true"'}><b>${a.name}</b><span>${a.note}</span><i>${s===1?"Yours":`${t.pure("node_price",i)} regulars`}</i></button>`}return e+"</div>"}pick(t,e){let i=this.game.city;if(this.chosen===t&&i.call("tool_state",t)===0)return this.buy(t);this.chosen=t,this.game.sound.play("tick"),this.draw(!0),(this.game.device==="keys"||this.game.device==="pad")&&i.call("tool_state",t)===0&&this.toolsEl.querySelector(".buy")?.focus()}buy(t){let e=this.game;if(e.city.call("buy",t)!==1){e.sound.play("no");return}e.sound.play("buy"),this.flash=t,e.bought(t),this.draw(!0),this.stale=!0;let n=this.toolsEl.querySelector(`[data-f="k${t}"]`);n?.classList.add("new"),(e.device==="keys"||e.device==="pad")&&n?.focus(),(innerWidth<700||innerHeight<500)&&setTimeout(()=>{this.panel==="tools"&&this.chosen===t&&this.close()},650)}swap(t){let e=this.game;if(e.city.call("swap",t)!==1){e.sound.play("no");return}e.sound.play("buy"),e.bought(t),this.draw(!0),this.stale=!0,this.toolsEl.querySelector(`[data-f="k${t}"]`)?.classList.add("new")}pages(){let t=[["settings","Settings"],["help","How to"],["radio","Radio"],["save","Save"],["about","About"]];return this.game.city.won&&t.unshift(["nights","Nights"]),t}drawMenu(){let t=this.game,e=t.city,i=t.settings,n=(l,c)=>`<label class="set"><span>${c}</span><input type="range" min="0" max="1" step=".05" value="${i[l]}" data-set="${l}" data-f="s-${l}"></label>`,s=(l,c,h="")=>`<label class="set"><span>${c}${h?`<small>${h}</small>`:""}</span><input type="checkbox" ${i[l]?"checked":""} data-set="${l}" data-f="s-${l}"></label>`,a=(l,c,h)=>`<label class="set"><span>${c}</span><select data-set="${l}" data-f="s-${l}">${h.map(([u,d])=>`<option value="${u}" ${i[l]===u?"selected":""}>${d}</option>`).join("")}</select></label>`,o=`<h2>Open Late</h2><button class="x" data-do="close" data-f="x" aria-label="Close">${he(ce.close)}</button><div class="tabs words" role="tablist">${this.pages().map(([l,c])=>`<button role="tab" aria-selected="${this.page===l}" class="${this.page===l?"on":""}" data-do="page" data-p="${l}" data-f="pg-${l}">${c}</button>`).join("")}</div><div class="scroll">`;return this.page==="settings"&&(o+=n("music","Music")+n("effects","Effects")+n("voice","Voices")+s("muted","Mute everything")+s("captions","Captions")+a("bend","Bending",[["hand","By hand"],["guide","Guided: press on the beat"]])+s("easy","Easy bends","A guided bend is clean even if you miss the beat.")+s("wants","Pictures over heads","A bowl, a star or a moon for what each person wants.")+s("motion","Camera and screen motion")+s("steady","Steady lights","Signs fade up instead of flickering, and chases hold still.")+s("contrast","High contrast panels")+s("big","Larger text")+a("quality","Picture",[["auto",`Automatic (${t.tier})`],["low","Low"],["medium","Medium"],["high","High"]])),this.page==="help"&&(o+=`<h3>What to do</h3><p>Bend a tube, throw the switch, hang it. People walk towards light they like, spend when they get there, and look for the next thing.</p><ul class="wants"><li style="--c:${oi[0].color}">Neon feeds the hungry</li><li style="--c:${oi[1].color}">Gold gets them dancing</li><li style="--c:${oi[2].color}">Argon gives them a rest</li></ul><p>All three in one walk is a full night. Those people come back with you to the next street.</p><p>Every sign draws power. Watch the bar at the top.</p>
      <h3>Keys</h3><dl><dt>Arrows, WASD</dt><dd>choose</dd><dt>Enter, Space</dt><dd>do it, bend on the beat</dd><dt>Esc</dt><dd>back</dd><dt>B</dt><dd>bench or street</dd><dt>T</dt><dd>tool board</dd><dt>Q, E</dt><dd>next tab, gas or sign</dd><dt>1 to 7</dt><dd>gas at the bench, rack in the street</dd><dt>+ and \u2212</dt><dd>zoom</dd><dt>R</dt><dd>bridge</dd><dt>P</dt><dd>photo</dd><dt>M</dt><dd>mute</dd></dl>
      <h3>Controller</h3><dl><dt>Stick, D-pad</dt><dd>choose</dd><dt>Bottom button</dt><dd>do it, bend on the beat</dd><dt>Right button</dt><dd>back</dd><dt>Left button</dt><dd>bench or street</dd><dt>Top button</dt><dd>tool board</dd><dt>Bumpers</dt><dd>next tab, gas or sign</dd><dt>Triggers</dt><dd>zoom</dd><dt>Right stick</dt><dd>look around, press for the bridge</dd><dt>Start</dt><dd>menu</dd></dl>`),this.page==="radio"&&(o+=t.radio.log.length?`<ol class="log">${[...t.radio.log].reverse().map(l=>`<li><button data-do="play" data-p="${l}" data-f="l-${l}" aria-label="Play again">${he(ce.radio)}</button><p><b>${yl[qs[l][0]]}</b>${qs[l][1]}</p></li>`).join("")}</ol>`:"<p>Nothing yet.</p>"),this.page==="save"&&(o+=`<p>The street is saved in this browser every few seconds.${t.saves.broken?" <strong>This browser won\u2019t let it be, so copy your save before you close the tab.</strong>":""}</p><div class="acts"><button data-do="export" data-f="ex">Download save</button><button data-do="copy" data-f="cp">Copy as text</button></div><label class="paste">Bring one back<textarea rows="3" spellcheck="false" aria-label="Paste a save here"></textarea></label><div class="acts"><button data-do="import" data-f="im">Load pasted save</button></div><hr><div class="acts"><button data-do="reset" data-f="rs">Start from nothing</button></div>`),this.page==="about"&&(o+=`<p><b>Open Late</b> is free, with no adverts, no sign-in and nothing watching you.</p><p>The city is simulated in <a href="https://blood-lang.org" target="_blank" rel="noopener">Blood</a>, compiled to WebAssembly.</p><p>Pictures, music, voices and much of the code were made with AI tools. The credits say which.</p><div class="acts"><a href="${kx}" target="_blank" rel="noopener" data-f="a1">Source</a><a href="../" data-f="a2">Home page</a><a href="${Ox}" target="_blank" rel="noopener" data-f="a3">Buy me a coffee</a></div>`),this.page==="nights"&&(o+=`<p>${e.regulars_ever} regulars so far. ${Bx(e.medals)} of 6 nights lit.</p><label class="set"><span>Night number<small>Same number, same street, for anyone.</small></span><input name="number" type="number" min="1" max="9999" value="${this.number??=1+new Date().getDate()*31%997}" data-f="num"></label>${ah.map((l,c)=>`<button class="node s${e.medals&1<<c?1:0}" data-do="night" data-n="${c}" data-f="ni${c}"><b>${l.name}</b><span>${l.rule}</span><i>${e.medals&1<<c?"Lit":`${e.pure("night_goal",c)} full nights`}</i></button>`).join("")}<h3>Go back to</h3><div class="acts">${ln.map((l,c)=>`<button data-do="visit" data-n="${c}" data-f="vi${c}">${l.name}</button>`).join("")}</div>`),o+"</div>"}exportSave(t){let e=this.game.saves.export();if(t){navigator.clipboard?.writeText(e).then(()=>this.toast("Copied."),()=>{this.menuEl.querySelector("textarea").value=e,this.toast("Copy it from the box.")});return}let i=Ml('<a download="open-late-save.txt"></a>');i.href=URL.createObjectURL(new Blob([e],{type:"text/plain"})),i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3)}importSave(){let t=this.game,e=this.menuEl.querySelector("textarea").value;if(!e.trim())return this.toast("Paste a save first.");t.saves.import(e)?(t.arrive(!0),t.saves.keep(),this.close(),this.toast("That\u2019s your street.")):(t.sound.play("no"),this.toast("That isn\u2019t a whole save. Nothing has changed."))}focused(){let t=document.activeElement;return t&&t!==document.body&&this.root.contains(t)&&!t.closest(".dock")||t?.closest?.(".dock")&&this.game.device!=="mouse"&&this.game.device!=="touch"}focus(t,e){let i=this.panel?this.panel==="tools"?this.toolsEl:this.menuEl:this.pickHook>=0?this.cardEl:this.root,n=[...i.querySelectorAll("button:not([disabled]), a[href], input, select, textarea")].filter(u=>u.offsetParent),s=document.activeElement;if(!i.contains(s)||!n.includes(s))return n[0]?.focus();let a=s.getBoundingClientRect(),o=a.left+a.width/2,l=a.top+a.height/2,c=null,h=1e9;for(let u of n){if(u===s)continue;let d=u.getBoundingClientRect(),p=Math.max(d.left,Math.min(o,d.right)),f=d.left+d.width/2,v=d.top+d.height/2,m=t?(f-o)*t:(v-l)*e,g=t?Math.max(0,Math.abs(v-l)-d.height/2):Math.abs(p-o);if(m<3)continue;let y=m+g*3;y<h&&(h=y,c=u)}c?(c.focus({preventScroll:!0}),c.scrollIntoView({block:"nearest",inline:"nearest"}),this.game.sound.play("tick",{gain:.5})):!this.panel&&this.pickHook<0&&s.blur()}wait(){return!1}caption(t){let e=this.radioEl;this.hide(e,!t||!this.game.settings.captions),t&&(e.dataset.who=t.who,e.querySelector("b").textContent=t.name,e.querySelector("q").textContent=t.text)}toast(t){let e=Ml(`<p>${Fx(t)}</p>`);for(this.toastsEl.append(e);this.toastsEl.children.length>2;)this.toastsEl.firstChild.remove();setTimeout(()=>e.remove(),4200)}verdict(t,e){this.verdictEl.innerHTML=`<b>${t}</b> ${Math.round(e*100)}% clean<small>${e>=.9?"Not a wobble in it.":e>=.8?"Good, steady hand.":e>=.62?"It\u2019ll light. That\u2019s what counts.":"Wonky. People will love it."}</small>`,this.hide(this.verdictEl,!1),this.verdictFor=3}spend(t){this.float2=t}mute(){this.game.set("muted",!this.game.settings.muted)}setMuted(t){this.el.mutebtn.innerHTML=he(t?ce.mute:ce.sound),this.el.mutebtn.setAttribute("aria-pressed",t)}photo(t){let e=this.game;t&&e.where==="bench"&&e.bending.state!=="idle"||(t&&(this.close(),e.outside.clear(),e.go("street")),e.photo=t,document.body.classList.toggle("photo",t),this.stale=!0,t&&this.toast(e.device==="touch"?"Drag and pinch. Tap to come back.":"Look around and zoom. Any click or Esc comes back."))}curtain(t,e="",i=""){let n=this.curtainEl;t&&(n.querySelector("h1").textContent=e,n.querySelector("p").textContent=i),n.classList.toggle("down",t)}beatTick(){let t=this.game,e=t.bending,i=this.beatEl,n=e.state==="bending"&&e.how==="guide"&&e.beat<U.BENDS;if(this.hide(i,!n),!n)return;let s=(e.beat+.5)/U.BENDS,a=e.path,o=Math.min(62,Math.floor(s*63)),l=s*63-o,c=t.world.bench.world((a[o*2]*(1-l)+a[o*2+2]*l)*1.9,(a[o*2+1]*(1-l)+a[o*2+3]*l)*1.9),[h,u]=t.world.screen(c.x,c.y,c.z);i.style.transform=`translate(${h.toFixed(1)}px,${u.toFixed(1)}px)`,i.firstChild.style.transform=`scale(${(1+Math.max(0,s-e.along)*14).toFixed(3)})`}beatHit(t){let e=this.beatEl;e.classList.remove("hit","miss"),e.offsetWidth,e.classList.add(t?"hit":"miss")}float(t,e,i,n,s){if(this.pool.length>14||this.game.where!=="street"||this.game.photo)return;let[a,o]=this.game.world.screen(t,e,i);if(this.covered(a,o,20)||this.pool.some(c=>c.t<.8&&Math.abs(c.sx-a)<62&&Math.abs(c.sy-o)<34))return;let l=Ml(`<b class="float" style="color:${s}">${n}</b>`);this.floatsEl.append(l),this.pool.push({e:l,x:t,y:e,z:i,sx:a,sy:o,t:0})}floatsTick(t){this.pool=this.pool.filter(e=>{if(e.t+=t,e.t>1.1||this.game.where==="bench")return e.e.remove(),!1;let[i,n]=this.game.world.screen(e.x,e.y+e.t*1.5,e.z);return e.e.style.transform=`translate(${i.toFixed(1)}px,${n.toFixed(1)}px) translate(-50%,-50%)`,e.e.style.opacity=Math.min(1,(1.1-e.t)*2.5),!0})}covered(t,e,i=0){(!this.box||this.boxAge--<=0)&&(this.box=this.root.querySelector("header").getBoundingClientRect(),this.boxAge=90);let n=this.box;return t<n.right+i&&e<n.bottom+i}pinsTick(){let t=this.game,e=t.city,i=new Map;if(t.where==="street"&&!t.photo&&e.mode!==1&&t.world.camera.mix<.3){if(e.want_hook){let s=t.world.spot(e.want_hook-1);s&&i.set("want",{p:[s.x,s.H+1.6,s.z],html:Ws(e.outline(e.want_shape)),color:Xs(e.want_gas),fill:(e.want_clock>0,1),cls:"ask",hook:e.want_hook-1})}for(let s of t.world.street.shops){let a=e.hooks[s.h];a.kind===U.THEATRE&&a.show<60&&i.set("t"+s.h,{p:[s.x,s.H+1.5,s.z],html:String(Math.ceil(a.show)),color:"#ffcf7a",fill:1-Math.min(1,a.show/40),cls:"clock"}),a.kind===U.BOARD&&a.grip>0&&a.grip<.98&&i.set("b"+s.h,{p:[s.x,s.H+1.5,s.z],html:`${Math.round(a.grip*100)}%`,color:"#e8f4ff",fill:a.grip,cls:"clock"})}for(let s=0;s<e.pylon_count;s++){let a=Number(e.pylons[s]),o=e.pylon_charge[s]/U.PYLON_FILL;i.set("p"+s,{p:[(a%U.W+.5)*6,5.5,t.world.street.at(Math.floor(a/U.W)+.5)],html:o>=1?he(ce.star):`${Math.round(o*100)}`,color:o>=1?"#ffcf7a":"#ff9ac0",fill:o,cls:o>=1?"clock full":"clock"})}e.rules&U.DRAWBRIDGE&&e.ferry<=0&&!e.bridge_up&&t.world.street.ferryAt&&i.set("ferry",{p:t.world.street.ferryAt,html:he(vl("FERRY_LAMPS")),color:"#8fd0ff",fill:1,cls:"ask"})}for(let[s,a]of this.pins)i.has(s)||(a.remove(),this.pins.delete(s));for(let[s,a]of i){let o=this.pins.get(s);o||(o=Ml('<span class="pin"><i></i></span>'),this.pinsEl.append(o),this.pins.set(s,o)),o.html_!==a.html&&(o.html_=a.html,o.firstChild.innerHTML=a.html,o.className="pin "+a.cls,o.style.setProperty("--c",a.color)),o.style.setProperty("--f",a.fill.toFixed(2));let[l,c]=t.world.screen(...a.p);o.style.transform=`translate(${l.toFixed(1)}px,${c.toFixed(1)}px)`,o.style.visibility=this.covered(l,c,26)?"hidden":""}}},Bx=r=>{let t=0;for(;r;r>>=1)t+=r&1;return t};var wl=class{constructor(t){this.game=t,this.queue=[],this.now=null,this.heard=new Set,this.log=[],this.rest=0}say(t,{again:e=!1,remark:i=!1,wait:n=0,cut:s=!1}={}){!qs[t]||!e&&this.heard.has(t)||i&&(this.now||this.queue.length||this.rest>0)||(this.heard.add(t),s&&(this.hush(),this.rest=0),this.queue.push({key:t,wait:n}))}hush(){this.queue=[],this.stop()}stop(){this.now&&this.game.sound.hushVoice(),this.now=null,this.game.hud.caption(null)}update(t){if(this.rest=Math.max(0,this.rest-t),this.now){this.now.left-=t,this.now.left<=0&&(this.now=null,this.rest=1,this.game.hud.caption(null));return}let e=this.queue[0];if(!e||(e.wait-=t)>0||this.rest>.4)return;this.queue.shift();let[i,n]=qs[e.key],s=1.6+n.length*.058,a=this.game.sound.voice(e.key);this.now={...e,left:Math.max(a?a+.5:0,a?0:s)||s},this.log.at(-1)!==e.key&&this.log.push(e.key),this.game.hud.caption({who:i,name:yl[i],text:n,length:this.now.left})}};var El=class{constructor(t){this.game=t,this.hand=-1,this.pick=-1,this.doing=null,this.over=-1,this.cursor=-1,this.asked=0}get city(){return this.game.city}spot(t){return this.game.world.spot(t)}empty(t){let e=this.city;return t<e.hook_count&&!e.signs[t].on&&!(e.hooks[t].kind===U.BOARD&&e.hooks[t].grip>0)}best(){let t=this.city,e=-1,i=0;for(let n=0;n<t.hook_count;n++){if(!this.empty(n))continue;let s=t.call("hook_worth",n);s>i&&(i=s,e=n)}return e}firstOnRack(){let t=this.city;for(let e=0;e<U.RACK;e++)if(t.rack[e].on)return e;return-1}take(t){this.clear(),this.hand=this.city.rack[t]?.on?t:-1,this.game.hud.stale=!0}clear(){this.hand=this.pick=-1,this.doing=null,this.game.hud.card(-1)}choose(t){let e=this.city,i=this.game;if(t<0)return this.back();if(this.cursor=t,this.doing)return this.finish(t);let n=e.hooks[t].kind===U.BOARD&&e.hooks[t].grip>0;if(this.hand>=0&&!n)return this.hang(this.hand,t);if(e.signs[t].on&&!n&&e.signs[t].wear>.3){e.call("wipe",t),i.sound.play("wipe"),i.world.puff(t,[.5,.7,1]);return}if(this.empty(t)&&(this.pick===t||this.firstOnRack()<0))return i.bendFor(t);this.pick=t,i.sound.play("tick"),i.hud.card(t)}hang(t,e){let i=this.city,n=this.game,s=i.rack[t].gas,a=i.call("glass_cost"),o=i.call("hang",t,e);return o===1?(this.clear(),this.cursor=e,n.seen.hung=(n.seen.hung??0)+1,n.world.signs.syncStrokes(i),n.sound.play("whoosh"),n.world.carry(t,e,s,()=>{n.world.strike(e),n.sound.play("strike",{hook:e,gas:s}),n.world.burst(e,s)}),a&&n.hud.spend(a),!0):(n.sound.play("no"),n.hud.toast(o===2?`Glass for the next sign costs ${Me(a)}. It can wait on the rack.`:o===3?`Only ${i.call("hang_limit")} signs can hang here. Tap one to swap it.`:"It won\u2019t hang there."),!1)}start(t,e){this.doing={what:t,from:e},this.pick=-1,this.game.hud.card(-1),this.game.hud.stale=!0}finish(t){let e=this.city,i=this.game,{what:n,from:s}=this.doing;if(t===s)return this.back();if(n==="move"){e.call("move",s,t)===1?(i.world.signs.syncStrokes(e),i.world.strike(t),i.sound.play("strike",{hook:t,gas:e.signs[t].gas}),this.doing=null,this.cursor=t,i.hud.stale=!0):i.sound.play("no");return}let a=e.call("link",s,t);a===1?(i.sound.play("link",{rate:1+Math.min(12,this.asked++)*.06}),this.doing.from=t,i.hud.stale=!0,e.signs[s].link||(this.doing=null)):(i.sound.play("no"),i.hud.toast(a===2?`Too far. A crowd can be thrown ${e.call("link_range")} tiles.`:a===3?"That would close the loop.":"There has to be a sign at both ends."))}back(){return this.doing||this.hand>=0||this.pick>=0?(this.clear(),this.game.hud.stale=!0,!0):!1}step(t,e){let i=this.game.world,n=i.street.shops.map(h=>({h:h.h,p:i.screen(...h.sign)})),s=n.find(h=>h.h===this.cursor)?.p??[i.width/2,i.height/2],a=-1,o=1e9;for(let{h,p:u}of n){if(h===this.cursor)continue;let d=u[0]-s[0],p=u[1]-s[1],f=d*t+p*e,v=Math.abs(d*e-p*t);if(f<8)continue;let m=f+v*2.2;m<o&&(o=m,a=h)}if(a<0)return;this.cursor=this.over=a,this.game.sound.play("tick"),this.pick>=0&&(this.pick=a,this.game.hud.card(this.empty(a)&&this.firstOnRack()<0?-1:a));let[l,c]=i.screen(...this.spot(a).sign);(l<i.width*.16||l>i.width*.84||c<i.height*.2||c>i.height*.8)&&i.camera.focus(this.spot(a).x,this.spot(a).z)}update(){let t=this.city,e=this.game.world,i=e.markers,n=["keys","pad"].includes(this.game.device);this.hand>=0&&!t.rack[this.hand].on&&(this.hand=-1),i.begin();let s=this.game.where==="street"&&t.mode!==1&&!this.game.photo,a=this.over>=0?this.over:n?this.cursor:this.pick;if(s){let o=this.hand>=0||this.doing?.what==="move",l=o||t.coins>=t.call("glass_cost")?this.best():-1;for(let c of e.street.shops){let h=c.h,[u,d,p]=c.sign,f=c.post?.9:1.25;this.doing?.what==="link"?t.signs[h].on&&t.hooks[h].kind!==U.BOARD&&i.put(u,d,p,f*1.5,h===this.doing.from?[1,.85,.4]:[.7,.75,1],h===this.doing.from?3:1):this.empty(h)?i.put(u,d,p,h===l?f*1.35:f,h===l?[1,.82,.42]:o?[1,.92,.74]:[.62,.56,.6],h===l?2:1):o&&t.hooks[h].kind!==U.BOARD&&i.put(u,d,p,f*1.5,[.62,.56,.6],1),(h===this.pick||n&&h===this.cursor||h===this.doing?.from)&&i.put(u,d,p,f*1.7,[1,.88,.55],3)}}i.end(e.view.near),e.wires.update(t,e.street,this.doing?.what==="link"||a>=0&&t.signs[a]?.link,this.doing?.what==="link"&&this.over>=0&&this.over!==this.doing.from&&t.signs[this.over]?.on?[this.doing.from,this.over]:null),!s||a<0?e.reach.show(t,null):this.hand>=0&&!(t.hooks[a].kind===U.BOARD&&t.hooks[a].grip>0)?e.reach.show(t,a,t.call("sign_reach",this.hand),t.rack[this.hand].gas):this.doing?.what==="move"?e.reach.show(t,a,t.signs[this.doing.from].reach,t.signs[this.doing.from].gas):t.signs[a].on?e.reach.show(t,a,t.signs[a].reach,t.signs[a].gas):e.reach.show(t,null)}};var Tl=class{constructor(t,e){this.game=t,this.canvas=e,this.touches=new Map,this.keys=new Set,this.pad={was:[],idle:0},e.addEventListener("pointerdown",i=>this.down(i)),e.addEventListener("pointermove",i=>this.move(i));for(let i of["pointerup","pointercancel"])e.addEventListener(i,n=>this.up(n,i==="pointercancel"));e.addEventListener("pointerleave",()=>{t.outside.over=-1}),e.addEventListener("contextmenu",i=>i.preventDefault()),e.addEventListener("wheel",i=>{i.preventDefault(),t.where==="street"&&t.world.camera.scale(Math.exp(-i.deltaY*(i.ctrlKey?.008:.0016)))},{passive:!1}),addEventListener("keydown",i=>this.key(i)),addEventListener("keyup",i=>this.keys.delete(i.code)),addEventListener("blur",()=>this.keys.clear()),addEventListener("pointerdown",i=>t.setDevice(i.pointerType==="touch"?"touch":"mouse"),!0),addEventListener("gamepadconnected",()=>t.setDevice("pad")),addEventListener("gamepaddisconnected",()=>{t.device==="pad"&&(t.setDevice("mouse"),t.hud.open("menu"),t.hud.toast("The controller has gone. The street will wait."))})}bench(t){let e=this.game.world.ray(t.clientX,t.clientY);return this.game.world.bench.pick(e)}down(t){let e=this.game;if(!(t.button>0)){if(this.canvas.setPointerCapture?.(t.pointerId),e.sound.unlock(),e.hud.panel&&e.hud.modal())return e.hud.close();this.touches.set(t.pointerId,{x:t.clientX,y:t.clientY,sx:t.clientX,sy:t.clientY,t:performance.now(),moved:!1}),!e.photo&&(e.where==="bench"&&this.touches.size===1&&e.bending.down(...this.bench(t),t.pointerType==="touch"),this.touches.size===2&&(this.spread=this.gap()))}}gap(){let[t,e]=[...this.touches.values()];return{d:Math.hypot(t.x-e.x,t.y-e.y),x:(t.x+e.x)/2,y:(t.y+e.y)/2}}move(t){let e=this.game,i=this.touches.get(t.pointerId);if(t.pointerType==="mouse"&&e.device!=="mouse"&&Math.abs(t.movementX)+Math.abs(t.movementY)>2&&e.setDevice("mouse"),e.where==="bench"&&!e.photo){if(this.touches.size<2)for(let l of t.getCoalescedEvents?.().slice(-6)??[t])e.bending.move(...this.bench(l));return}if(!i){t.pointerType==="mouse"&&(e.outside.over=e.world.hookAt(t.clientX,t.clientY,e.city));return}let n=t.clientX-i.x,s=t.clientY-i.y;i.x=t.clientX,i.y=t.clientY,Math.hypot(i.x-i.sx,i.y-i.sy)>(t.pointerType==="touch"?10:5)&&(i.moved=!0);let a=e.world.camera,o=a.metresPerPixel(e.world.height);if(this.touches.size===2){let l=this.gap(),c=this.spread;a.scale(l.d/Math.max(20,c.d)),a.move((c.x-l.x)*o,(c.y-l.y)*o/.75),this.spread=l;for(let h of this.touches.values())h.moved=!0}else i.moved&&(a.move(-n*o,-s*o/.75),e.outside.over=-1)}up(t,e){let i=this.game,n=this.touches.get(t.pointerId);if(this.touches.delete(t.pointerId),!!n){if(i.photo){!n.moved&&!e&&i.hud.photo(!1);return}if(i.where==="bench")return i.bending.up();!n.moved&&!e&&i.outside.choose(i.world.hookAt(t.clientX,t.clientY,i.city,t.pointerType==="touch"?44:30)),t.pointerType==="touch"&&(i.outside.over=-1)}}key(t){let e=this.game,i=/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName),n=document.activeElement?.type==="range";if(t.ctrlKey||t.metaKey||t.altKey||i&&!n&&document.activeElement.type!=="checkbox"&&t.code!=="Escape")return;e.setDevice("keys"),e.sound.unlock();let s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,-1],KeyS:[0,1]}[t.code];if(this.keys.add(t.code),s){if(n&&s[0])return;if(e.bending.how==="steer"&&e.bending.state==="bending"){t.preventDefault();return}t.preventDefault(),(!t.repeat||e.hud.panel)&&this.go(...s);return}if(t.repeat)return;if(t.code==="Enter"||t.code==="Space")return document.activeElement&&document.activeElement!==document.body&&document.activeElement!==this.canvas?void 0:(t.preventDefault(),this.confirm());let a={Escape:()=>this.cancel(),KeyB:()=>e.toggleBench(),KeyT:()=>e.hud.toggle("tools"),KeyP:()=>e.hud.photo(!e.photo),KeyM:()=>e.hud.mute(),KeyR:()=>e.bridge(),KeyO:()=>e.hud.toggle("menu"),KeyQ:()=>e.hud.turn(-1),KeyE:()=>e.hud.turn(1),Equal:()=>e.world.camera.scale(1.25),Minus:()=>e.world.camera.scale(.8)}[t.code];a&&(t.preventDefault(),a());let o=/^Digit([1-7])$/.exec(t.code);o&&e.where==="bench"?e.bending.fill(Number(o[1])-1):o&&e.where==="street"&&e.hud.rack(Number(o[1])-1)}go(t,e){let i=this.game;if(i.photo)return i.world.camera.move(t*3,e*3);if(i.hud.panel||i.hud.focused())return i.hud.focus(t,e);i.where==="bench"?e?i.hud.nextGas(e):i.hud.nextPattern(t):i.outside.step(t,e)}confirm(){let t=this.game;if(t.photo)return t.hud.photo(!1);if(document.activeElement?.click&&document.activeElement!==document.body&&document.activeElement!==this.canvas)return document.activeElement.click();t.hud.wait()||(t.where==="bench"?t.bending.press():t.outside.cursor>=0?t.outside.choose(t.outside.cursor):t.outside.step(1,0))}cancel(){let t=this.game;if(t.photo)return t.hud.photo(!1);if(t.hud.panel)return t.hud.close();if(t.hud.focused())return document.activeElement.blur();if(t.where==="bench"){t.bending.state==="bending"?t.bending.reset():t.bending.state==="idle"&&t.go("street");return}t.outside.back()||t.hud.open("menu")}update(t){let e=this.game,i=[0,0],n=a=>this.keys.has(a)?1:0;i[0]+=n("ArrowRight")+n("KeyD")-n("ArrowLeft")-n("KeyA"),i[1]+=n("ArrowUp")+n("KeyW")-n("ArrowDown")-n("KeyS");let s=[...navigator.getGamepads?.()??[]].find(a=>a?.connected&&a.mapping==="standard");if(s){let a=s.buttons.map(g=>g.pressed),o=this.pad.was,l=g=>a[g]&&!o[g],c=g=>Math.abs(g)<.22?0:g,[h,u,d,p]=s.axes.map(c);(a.some(Boolean)||h||u||d||p)&&(e.setDevice("pad"),a.some(Boolean)&&e.sound.unlock());let f=e.bending.state==="bending"&&e.bending.how==="steer";l(0)&&this.confirm(),l(1)&&this.cancel(),l(2)&&e.toggleBench(),l(3)&&e.hud.toggle("tools"),l(9)&&e.hud.toggle("menu"),l(8)&&e.hud.photo(!e.photo),l(4)&&e.hud.turn(-1),l(5)&&e.hud.turn(1),l(11)&&e.bridge();let v=(a[15]?1:0)-(a[14]?1:0),m=(a[13]?1:0)-(a[12]?1:0);if(!f&&!v&&!m&&Math.hypot(h,u)>.55&&(Math.abs(h)>Math.abs(u)?v=Math.sign(h):m=Math.sign(u)),v||m){this.pad.idle-=t;let g=this.pad.dir===`${v}${m}`;(!g||this.pad.idle<=0)&&(this.go(v,m),this.pad.idle=g?.13:.36,this.pad.dir=`${v}${m}`)}else this.pad.dir="";if(i[0]+=h,i[1]-=u,e.where==="street"&&!e.hud.panel){(d||p)&&e.world.camera.move(d*t*34,p*t*40);let g=s.buttons[7].value-s.buttons[6].value;Math.abs(g)>.1&&e.world.camera.scale(Math.exp(g*t*1.8))}this.pad.was=a}(i[0]||i[1])&&e.bending.steer(i[0]*t*1.9,i[1]*t*1.9)}};var oh=["open-late:save","open-late:save-b"],Al=class{constructor(t){this.game=t,this.turn=0,this.broken=!1}pack(){let t=this.game;return JSON.stringify({at:Date.now(),city:t.city.save(),heard:[...t.radio.heard],log:t.radio.log.slice(-80),seen:t.seen})}keep(){if(this.off)return!1;try{return localStorage.setItem(oh[this.turn],this.pack()),this.turn^=1,this.last=Date.now(),this.broken=!1,!0}catch{return this.broken=!0,!1}}load(){let t=[];for(let[e,i]of oh.entries())try{let n=JSON.parse(localStorage.getItem(i));n?.city&&t.push({...n,slot:e})}catch{}t.sort((e,i)=>(i.at||0)-(e.at||0));for(let e of t)if(this.apply(e))return this.turn=e.slot^1,Math.max(0,(Date.now()-e.at)/1e3)||0;return-1}apply(t){return!t||typeof t!="object"||!this.game.city.restore(t.city)?!1:(this.game.radio.heard=new Set(Array.isArray(t.heard)?t.heard.filter(e=>typeof e=="string"):[]),this.game.radio.log=Array.isArray(t.log)?t.log.filter(e=>typeof e=="string"):[],this.game.seen=t.seen&&typeof t.seen=="object"?{...t.seen}:{},!0)}export(){let t=btoa(unescape(encodeURIComponent(this.pack())));return`OPENLATE1.${Xd(t)}.${t}`}import(t){let[e,i,n]=String(t).trim().split(".");if(e!=="OPENLATE1"||!n||Xd(n)!==i)return!1;try{return this.apply(JSON.parse(decodeURIComponent(escape(atob(n)))))}catch{return!1}}wipe(){this.off=!0;for(let t of oh)try{localStorage.removeItem(t)}catch{}}},Xd=r=>{let t=2166136261;for(let e=0;e<r.length;e++)t=Math.imul(t^r.charCodeAt(e),16777619);return(t>>>0).toString(36)};var $d=["bass","vibes","drums","piano","clarinet","guitar","trumpet","accordion","hands"],lh={late:["vibes","trumpet","clarinet"],house:["trumpet","vibes","clarinet"],shore:["accordion","clarinet","vibes"],meter:["trumpet","vibes","clarinet"]},zx={bass:0,drums:.12,vibes:-.32,piano:.3,clarinet:-.14,guitar:.42,trumpet:.18,accordion:-.42,hands:-.05},Yd=["late","late","house","house","shore","shore","meter","meter"],Hx={barF3:53,barC4:60,barG4:67,barD5:74},Kd=26,cn=(r,t,e)=>Math.min(e,Math.max(t,r)),Rl=class{constructor(t,e){this.game=t,this.base=e,this.levels={music:.7,effects:.8,voice:.9,muted:!1},this.loops={},this.live=0,this.seconds={},this.took=[],this.tune=null,this.cycle=0,this.away=!1,this.ready=fetch(e+"desk.json").then(i=>i.json()).then(i=>{this.desk=i,this.seconds=i.voice}).catch(()=>{})}unlock(){this.ctx||this.build(),this.ctx.state!=="running"&&!this.away&&this.ctx.resume().catch(()=>{})}build(){let t=window.AudioContext??window.webkitAudioContext,e=this.ctx=new t({latencyHint:"interactive"}),i=(o,l=1)=>{let c=e.createGain();return c.gain.value=l,c.connect(o),c},n=(o,l,c,h=.7)=>{let u=e.createBiquadFilter();return u.type=l,u.frequency.value=c,u.Q.value=h,u.connect(o),u},s=e.createDynamicsCompressor();s.threshold.value=-9,s.knee.value=8,s.ratio.value=9,s.attack.value=.004,s.release.value=.18,s.connect(e.destination),this.master=i(s,0),this.music=i(this.master,0),this.duck=i(this.music),this.open=i(this.duck,0),this.small=i(this.duck,1);let a=n(this.small,"peaking",1500,.9);a.gain.value=5,this.band=e.createGain(),this.band.connect(this.open),this.band.connect(n(n(a,"lowpass",3400),"highpass",290)),this.effects=i(this.master,0),this.street=n(this.effects,"lowpass",18e3),this.voices=i(this.master,0),this.volume(this.levels),e.onstatechange=()=>{e.state==="running"&&this.volume(this.levels)},this.ready.then(async()=>{if(this.desk){this.hits=await this.load("hits");for(let[o,l]of this.waiting??[])this.play(o,l);this.waiting=null;for(let o of["torch","rain","crowd1","crowd2","hum"])this.loop(o)}})}async load(t){let e=await fetch(`${this.base}${t}.mp3`);if(!e.ok)throw new Error(t);let i=await e.arrayBuffer(),n=this.game.tier!=="high"&&window.OfflineAudioContext;try{return await(n?new OfflineAudioContext(1,1,32e3):this.ctx).decodeAudioData(i.slice(0))}catch{return this.ctx.decodeAudioData(i)}}volume(t){if(this.levels={music:t.music,effects:t.effects,voice:t.voice,muted:t.muted},!this.ctx)return;let e=this.ctx.currentTime,i=(s,a)=>{s.gain.cancelScheduledValues(e),s.gain.setTargetAtTime(a,e,.04)},n=s=>s*s;i(this.master,t.muted?0:1),i(this.music,n(t.music)*1.75),i(this.effects,n(t.effects)*1.5),i(this.voices,n(t.voice)*1.35)}sleep(t){this.away=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))}get on(){return this.ctx?.state==="running"&&!!this.hits}place(t){let e=this.game.world,i=e?.spot?.(t),n=e?.camera;if(!i)return[0,1];let s=Math.hypot(i.x-n.at.x,i.z-n.at.z),a=Math.max(8,n.eye.y);return[cn((i.x-n.at.x)/(a*.9),-.85,.85),cn(1.15-s/(a*2.2),.22,1)]}play(t,{gain:e=1,rate:i=1,wait:n=0,hook:s=-1,gas:a=0,quiet:o=!1}={}){if(this.ctx&&!this.hits){["strike","switch","seal"].includes(t)&&(this.waiting??=[]).push([t,{gain:e,rate:i,hook:s,gas:a}]);return}let l=this.desk?.hits[t];if(!l||!this.on||this.live>Kd)return;let c=this.ctx,h=c.currentTime+n;if(this.took[t]>h-.035)return;this.took[t]=h;let u=0,d=1;s>=0&&([u,d]=this.place(s)),a&&(i*=[1,1.06,.9,1.12,.84,.95,1.18,1.02][a%8]),o&&(e*=.5),this.fire(l,h,i*(1+(Math.random()-.5)*.03),e*d,u,s>=0?this.street:this.effects)}fire([t,e],i,n,s,a,o){let l=this.ctx,c=l.createBufferSource(),h=l.createGain(),u=l.createStereoPanner?.();c.buffer=this.hits,c.playbackRate.value=n,h.gain.value=s,c.connect(h),u?(u.pan.value=a,h.connect(u).connect(o)):h.connect(o),this.live++,c.onended=()=>{this.live--,h.disconnect(),u?.disconnect()},c.start(i,t,e)}coin(t,e){if(!this.on||this.live>Kd-6)return;let n=this.ctx.currentTime+.01,s=[2,5,9,0],a=Math.floor(n*5);if(this.tune){let{bpm:p,swing:f,length:v,chords:m}=this.tune,g=60/p,y=((n-this.began)%v+v)%v,b=Math.floor(y/g),w=y/g-b,A=w<f*.92?b+f:b+1;n+=Math.max(0,A*g-y),a=Math.round((n-this.began)/g*2);let S=(w<f?b+.5:b+1)%(v/g);s=m.findLast(x=>x[0]<=S+.01)?.[1]??s}this.slot!==a&&(this.slot=a,this.inSlot=new Set);let o=s[t%s.length],l=60+(o+12-60%12)%12+12*((t>>2)%2)+(e?12:0);if(this.inSlot.size>2||this.inSlot.has(l))return;this.inSlot.add(l);let[c,h]=Object.entries(Hx).reduce((p,f)=>Math.abs(p[1]-l)<=Math.abs(f[1]-l)?p:f),[u,d]=this.place(t);this.fire(this.desk.hits[c],n,2**((l-h)/12),(e?.62:.4)*d*(.8+Math.random()*.3)/Math.sqrt(this.inSlot.size),u,this.street)}async loop(t){if(this.loops[t])return this.loops[t];let e=this.ctx.createGain();e.gain.value=0,e.connect(["torch"].includes(t)?this.effects:this.street);let i=this.loops[t]={gain:e,to:0};try{let n=this.ctx.createBufferSource();n.buffer=await this.load(t),n.loop=!0,n.loopStart=this.desk.roll,n.loopEnd=this.desk.roll+this.desk.loops[t],n.connect(e),n.start(0,this.desk.roll+Math.random()*2),i.source=n}catch{delete this.loops[t]}return i}level(t,e,i=.5){let n=this.loops[t];if(!n){e>.02&&this.desk?.loops[t]&&this.loop(t);return}Math.abs(n.to-e)<.008&&e||n.to!==e&&(n.to=e,n.gain.gain.setTargetAtTime(e,this.ctx.currentTime,i))}torch(t,e=0){if(!this.on)return;this.level("torch",t?.55+e*.45:0,t?.05:.12);let i=this.loops.torch?.source;i&&t&&i.playbackRate.setTargetAtTime(.92+e*.16,this.ctx.currentTime,.1)}voice(t){let e=this.seconds[t];if(!e||!this.on||this.levels.muted||!this.levels.voice)return 0;this.hushVoice();let i=this.speaking={key:t};return this.duck.gain.setTargetAtTime(.34,this.ctx.currentTime,.12),this.load("voice/"+t).then(n=>{if(this.speaking!==i)return;let s=i.source=this.ctx.createBufferSource();s.buffer=n,s.connect(this.voices),s.start(),s.onended=()=>{this.speaking===i&&this.hushVoice()}}).catch(()=>{this.speaking===i&&this.hushVoice()}),e}hushVoice(){if(this.speaking){try{this.speaking.source?.stop()}catch{}this.speaking=null,this.duck.gain.setTargetAtTime(1,this.ctx.currentTime,.5)}}choose(t){if(t.mode===1)return"meter";if(t.mode===2)return["late","house","shore","meter"][(t.night+this.turn)%4];let e=Yd[cn(t.district,0,7)],i=[...new Set(Yd.slice(0,t.district+1))];return this.turn%3===2&&i.length>1?i[(this.turn+t.district)%i.length]:e}async start(t){if(!this.loading){this.loading=!0;try{let e=this.desk.tunes[t],i=this.ctx;if(this.parts?.name!==t){let s=await Promise.all(e.players.map(async a=>[a,await this.load(`${t}-${a}`)]));this.parts={name:t,buffers:Object.fromEntries(s)}}this.stop(1.2);let n=i.currentTime+(this.tune?1.6:.15);this.players={};for(let[s,a]of Object.entries(this.parts.buffers)){let o=i.createBufferSource(),l=i.createGain(),c=i.createStereoPanner?.();o.buffer=a,o.loop=!0,o.loopStart=e.roll,o.loopEnd=e.roll+e.length,l.gain.value=0,o.connect(l),c?(c.pan.value=zx[s],l.connect(c).connect(this.band)):l.connect(this.band),o.start(n,e.roll),this.players[s]={source:o,gain:l,to:0}}this.tune={...e,name:t},this.began=n,this.cycle=0,this.seat()}catch{this.failed=performance.now()}finally{this.loading=!1}}}stop(t){if(!this.players)return;let e=this.ctx.currentTime;for(let{source:i,gain:n}of Object.values(this.players))n.gain.setTargetAtTime(0,e,t/4),i.stop(e+t+.3);this.players=null}seat(){let t=this.size,e=this.tune.name,i=lh[e].filter(l=>$d.indexOf(l)<Math.max(t,2)||l===lh[e][0]),n=this.players,s=i[this.cycle%i.length],a=t>5&&this.cycle%2?i[(this.cycle+1)%i.length]:null,o=t>5?["guitar","accordion","piano",null][this.cycle%4]:null;$d.forEach((l,c)=>{if(!n[l])return;let h=lh[e].includes(l),d=(this.finale==="dawn"?["piano","clarinet","vibes"].includes(l):h?l===s||l===a||this.finale&&t>7:c<t&&l!==o)&&t?h&&l!==s?.72:1:0;n[l].to!==d&&(n[l].to=d,n[l].gain.gain.setTargetAtTime(d,this.ctx.currentTime,d?.5:.9))})}update(t,e){if(!this.on||!this.desk)return;let i=this.game.world.camera,n=this.ctx.currentTime,s=cn(i.mix,0,1),a=cn((i.zoom-.9)/1.6,0,1);if((this.tock=(this.tock??0)+e)<.1)return;this.tock=0,this.open.gain.setTargetAtTime((1-s)*.95,n,.12),this.small.gain.setTargetAtTime(s*.8,n,.12),this.street.frequency.setTargetAtTime(s>.5?850:18e3,n,.2);let o=0,l=0;for(let y=0;y<t.hook_count;y++)t.signs[y].on&&t.hooks[y].kind!==U.BOARD&&(o++,t.hooks[y].open>.5&&l++);let c=t.folk_count,h=cn(c/260,0,1),u=t.mode===1?t.dawn:0;this.level("crowd1",cn(c/40,0,1)*(.5+a*.5)*(1-h*.4)),this.level("crowd2",h*(.6+a*.5)),this.level("rain",t.rain*(s>.5?1:.8)),this.level("downpour",t.rain>.75&&t.storm>40?(t.rain-.6)*1.6:0),this.level("hum",o?s>.5?.5:a*.8:0),this.level("water",t.rules&U.DRAWBRIDGE||t.pylon_count?.7:0),this.level("kitchen",l?a*cn(l/6,.3,1):0),this.level("dawn",u>.35?cn((u-.35)*1.8,0,1):0,2);let d=t.mode===2?9:Math.min(9,4+t.district),p=o/Math.max(1,t.hook_count),f=o===0?this.tune?1:0:cn(2+Math.floor(p*9),2,d),v=t.mode!==1?"":t.won&&u>.8||t.dawn>=1?"dawn":"all";if((f!==this.size||v!==this.finale)&&(this.size=v?9:f,this.finale=v,this.players&&this.seat()),!this.levels.music)return;if(!this.tune){this.turn=this.turn??0,o&&!this.loading&&!(performance.now()-this.failed<15e3)&&this.start(this.choose(t));return}let m=Math.floor((n-this.began)/this.tune.length);if(m>this.cycle&&this.players){if(this.cycle=m,m%4===0){this.turn++;let y=this.choose(t);if(y!==this.tune.name)return void this.start(y)}this.seat()}let g=t.mode*100+t.district+t.night*1e3;if(this.where!==void 0&&this.where!==g&&!this.loading){this.turn=0;let y=this.choose(t);this.where=g,y!==this.tune.name&&this.start(y)}this.where??=g}};var Jd="open-late:settings",Zd=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Gx=typeof matchMedia=="function"&&matchMedia("(prefers-contrast: more)").matches,ch={quality:"auto",music:.7,effects:.8,voice:.9,muted:!1,captions:!0,motion:!Zd,steady:Zd,contrast:Gx,wants:!1,bend:"hand",easy:!1,big:!1,nosteal:!1};function jd(){let r={...ch};try{let t=JSON.parse(localStorage.getItem(Jd)??"{}");for(let e in ch)typeof t[e]==typeof ch[e]&&(r[e]=t[e])}catch{}for(let t of["music","effects","voice"])r[t]=Math.min(1,Math.max(0,Number(r[t])||0));return r}function Qd(r){try{localStorage.setItem(Jd,JSON.stringify(r))}catch{}}function hh(r){let t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency??4,i=r?.getExtension("WEBGL_debug_renderer_info"),n=i?String(r.getParameter(i.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software/i.test(n)?"low":t?e>=6?"medium":"low":/apple m\d|apple gpu|nvidia|radeon rx|geforce|arc\(/i.test(n)?"high":e>=8?"medium":"low"}var uh=new URL("./",document.baseURI).href,dh=class{async start(t,e,i){this.canvas=t,this.settings=jd(),this.query=new URLSearchParams(location.search);let n=document.createElement("canvas").getContext("webgl2");this.tier=this.query.get("tier")??(this.settings.quality==="auto"?hh(n):this.settings.quality),n?.getExtension("WEBGL_lose_context")?.loseContext(),i(.1),this.sound=new Rl(this,uh+"sound/");let[s,a]=await Promise.all([Vr.load(fetch(uh+"game.wasm")),gl.load(t,uh,this.tier,i)]);this.city=s,this.world=a,this.seen={},this.where="bench",this.photo=!1,this.device=matchMedia("(pointer: coarse)").matches?"touch":"mouse",this.outside=new El(this),this.bending=new _l(this),this.hud=new Sl(this,e),this.radio=new wl(this),this.saves=new Al(this),this.input=new Tl(this,t),this.paused=!1;let o=this.saves.load();o<0&&(s.call("new",1+Math.floor(Math.random()*2e9)),this.radio.say("start",{wait:1.2}));for(let l in this.settings)this.apply(l);this.resize(),addEventListener("resize",()=>this.resize());for(let l of["pointerdown","pointerup","touchend","keydown","click"])addEventListener(l,()=>this.sound.unlock(),{capture:!0,passive:!0});this.arrive(!0),o>60&&this.welcome(s.call("offline",o)),addEventListener("visibilitychange",()=>this.shown()),addEventListener("pagehide",()=>this.saves.keep()),this.last=performance.now(),this.loop=l=>{this.frame(l),requestAnimationFrame(this.loop)},this.query.has("hold")||requestAnimationFrame(this.loop)}go(t){if(this.where===t)return;this.where=t;let e=this.world.camera;e.goal=t==="bench"?1:0,t==="bench"&&(this.outside.clear(),this.bending.enter()),this.sound.play("whoosh",{gain:.35,rate:t==="bench"?1.15:.9}),this.hud.stale=!0}toggleBench(){this.photo||this.city.mode===1||(this.where==="bench"?this.bending.state==="idle"&&this.city.bends&&this.go("street"):(this.hud.close(),this.bending.ready()&&this.go("bench")))}watch(t,e=2.3,i=17){let n=this.world.spot(t),s=this.world.camera;s.focus(n.x+2,n.z-2.5,e),this.watching=i,this.home=s.zoomTo}unwatch(t){if(!this.watching)return;let e=this.world.camera;e.zoomTo!==this.home?this.watching=0:(this.watching-=t)<=0&&(this.watching=0,e.zoomTo=1,e.panTo.set(0,0))}bendFor(t){this.hud.close(),this.outside.clear(),this.where="",this.go("bench"),this.bending.enter(t)}arrive(t){let e=this.city;this.world.build(e),this.serial=e.serial,this.outside.clear(),this.outside.cursor=this.outside.over=-1;let i=!this.hung();return this.where="",this.go(t&&e.mode===0&&e.bends===0?"bench":"street"),this.world.camera.mix=this.where==="bench"?1:0,this.bending.enter(e.mode===0&&e.bends===0?this.outside.best():-1),this.hud.stale=!0,i}hung(){let t=0;for(let e=0;e<this.city.hook_count;e++)this.city.signs[e].on&&this.city.hooks[e].kind!==U.BOARD&&t++;return t}travel(t,e,i,n){this.travelling||(this.travelling=!0,this.radio.hush(),this.hud.close(),this.outside.clear(),this.sound.play("van"),this.hud.curtain(!0,e,i),setTimeout(()=>{t()===1?(this.arrive(!1),n?.()):this.sound.play("no"),this.saves.keep(),setTimeout(()=>{this.hud.curtain(!1),this.travelling=!1},1500)},1100))}moveOn(){let t=this.city.district+1;this.travel(()=>this.city.call("move_bench"),ln[t].name,ln[t].rule,()=>{for(let e of rh[t].arrive)this.radio.say(e,{wait:1.5})})}startNight(t,e){this.travel(()=>this.city.call("start_night",t,Math.max(1,Math.min(9999,Math.floor(e)))),`Night ${e}`,"A street nobody has lit before.",()=>this.radio.say("n1",{again:!0,wait:1.5}))}revisit(t){this.travel(()=>this.city.call("revisit",t),ln[t].name,"Dark again, for the fun of it.")}skyline(){this.city.call("skyline")&&(this.radio.hush(),this.go("street"),this.hud.stale=!0)}lightsOut(){this.city.call("lights_out")&&(this.hud.stale=!0)}bridge(){let t=this.city;t.rules&U.DRAWBRIDGE&&t.call("bridge",t.bridge_up?0:1)&&(this.hud.stale=!0)}bought(t){(t===U.GOLD_GAS||t===U.ARGON_GAS)&&(this.bending.gas=t===U.GOLD_GAS?1:2),this.world.signs.syncStrokes(this.city)}welcome(t){this.radio.say("away",{again:!0,wait:.8}),t>0&&this.hud.toast(`${Me(t)} taken while you were out.`)}reset(){this.saves.wipe(),location.reload()}set(t,e){this.settings[t]=e,Qd(this.settings),this.apply(t),t==="quality"&&(e==="auto"?hh(this.world.engine.renderer.getContext()):e)!==this.tier&&this.hud.toast("The picture will change next time you load the street.")}apply(t){let e=this.settings[t],i=document.body.classList;["music","effects","voice","muted"].includes(t)&&this.sound.volume(this.settings),t==="muted"&&this.hud.setMuted(e),t==="motion"&&(this.world.camera.calm=!e,i.toggle("still",!e)),t==="steady"&&(this.world.steady=e),t==="contrast"&&i.toggle("contrast",e),t==="big"&&i.toggle("big",e),t==="wants"&&(this.world.wishes.mesh.visible=e),t==="captions"&&!e&&this.hud.caption(null),this.hud.stale=!0}setDevice(t){this.device!==t&&(this.device=t,document.body.dataset.device=t,this.hud.stale=!0)}resize(){this.world.resize(innerWidth,innerHeight,devicePixelRatio||1),this.hud.pads()}shown(){if(document.hidden)this.leftAt=Date.now(),this.saves.keep(),this.sound.sleep(!0);else{this.sound.sleep(!1);let t=(Date.now()-(this.leftAt??Date.now()))/1e3;this.last=performance.now(),t>60&&this.welcome(this.city.call("offline",t))}}frame(t){let e=Math.min(.1,Math.max(0,(t-this.last)/1e3));this.last=t,this.step(e,!0),this.pace(e)}step(t,e){let i=this.city;if(this.input.update(t),!(this.hud.panel==="menu"||this.travelling))for(let s=t;s>1e-6;s-=1/30)i.tick(Math.min(s,1/30));this.hear(),this.unwatch(t),this.bending.update(t),this.outside.update(),this.radio.update(t),this.sound.update(i,t),e&&this.world.update(i,t),this.hud.update(t),Date.now()-(this.saves.last??0)>8e3&&this.saves.keep()}pace(t){this.settings.quality!=="auto"||document.hidden||this.query.has("tier")||(this.slow=(this.slow??0)+(t>1/36?t:-t*.7),this.slow<0&&(this.slow=0),this.slow>3.5&&(this.slow=0,this.world.engine.ease(),this.resize()))}hear(){let t=this.city,e=this.world,i=this.sound;for(t.serial-this.serial>64&&(this.serial=t.serial-64);this.serial<t.serial;this.serial++){let n=t.signals[this.serial%64],s=n.which,a=n.value;switch(n.kind){case U.EV_VISIT:{let o=s>=100&&s<200,l=s%100,c=s<200&&l<t.hook_count?e.spot(l):null,h=c?c.x:n.x*6,u=c?c.z+.6:e.street.at(n.z),d=c?3:2.2,p=o?"#fff0b8":"#ffc98a";e.coin(h,d,u,o),i.coin(l,o),a>0&&this.hud.float(h,d+1,u,`+${Me(a)}`,p),this.seen.visit||(this.seen.visit=1,this.radio.say("under"));break}case U.EV_OPEN:{let o=e.spot(s);i.play("shutter",{hook:s}),o&&e.glitter(o.x,2.2,o.z+1,We(a),46),this.radio.say(a===1?"gold":a===2?"calm":"open"),this.watching&&(this.watching=Math.min(this.watching,3.5)),this.settings.motion&&(e.camera.shake=.05);break}case U.EV_LEVEL:{let o=e.spot(s);i.play("level",{hook:s}),o&&e.glitter(o.x,o.H,o.z,[1,.75,.4],30);break}case U.EV_NIGHT:{this.radio.say("h4",{wait:1});let o=n.x*6,l=e.street.at(n.z);i.play("night",{quiet:!0}),e.star(o,2.6,l),this.hud.float(o,3.8,l,`full night +${Me(a)}`,"#ffe9a8");break}case U.EV_JACKPOT:{i.play("level"),this.hud.float(n.x*6,4,e.street.at(n.z),`last dance +${Me(a)}`,"#ffd23e");break}case U.EV_HANG:e.signs.syncStrokes(t),a>0&&(e.strike(s),i.play("hammer",{hook:s}),i.play("strike",{hook:s,gas:t.signs[s].gas,gain:.5})),this.seen.lit||(this.seen.lit=1,this.radio.say("lit",{wait:1.6,cut:!0})),this.hud.stale=!0;break;case U.EV_ARM:e.signs.syncStrokes(t),i.play("seal",{gain:.35}),this.hud.stale=!0;break;case U.EV_CREW:case U.EV_KEEPER:e.signs.syncStrokes(t),e.strike(s),i.play("hammer",{hook:s});break;case U.EV_KINK:this.where==="bench"&&i.play("crack",{gain:.3});break;case U.EV_WANT:i.play("ask",{hook:s});break;case U.EV_THANKS:{let o=e.spot(s);i.play("level",{hook:s}),o&&(this.hud.float(o.x,o.H+1,o.z,`just what they wanted +${Me(a)}`,"#ffe9a8"),e.glitter(o.x,o.H,o.z,[1,.5,.7],60));break}case U.EV_SHOW:i.play("applause",{hook:s});break;case U.EV_STORM:a&&(i.play("thunder"),this.radio.say("storm",{remark:!0,again:!this.seen.storm}),this.seen.storm=1);break;case U.EV_SAG:a?(i.play("sag"),this.radio.say("sag",{remark:!0,again:!this.seen.sag}),this.seen.sag=1):i.play("strike",{gain:.5});break;case U.EV_TRAM:i.play("tram",{gain:.6});break;case U.EV_BRIDGE:i.play("bridge");break;case U.EV_FERRY:i.play("ferry");break;case U.EV_BUS:i.play("bus"),e.traffic.callBus(s,t);break;case U.EV_BOARD:{let o=e.spot(s);i.play("crack"),i.play("level"),o&&e.glitter(o.x,5,o.z+1,[.8,.9,1],120),this.hud.toast("The white board\u2019s gone out. The bracket is yours.");break}case U.EV_SHAPE:break;case U.EV_FIZZ:i.play("fizz",{hook:s});break;case U.EV_STEP:{i.play("goal");for(let o of[rh[t.district].steps[s-1]??[]].flat())this.radio.say(o,{wait:.8});this.hud.stale=!0;break}case U.EV_READY:i.play("ready"),this.hud.stale=!0;break;case U.EV_PYLON:i.play("strike"),i.play("level");break;case U.EV_SKYLINE:i.play("switch");for(let[o,l]of[["sky",7],["boats",6],["dawn",26]])this.radio.say(o,{again:!0,wait:l});break;case U.EV_DAWN:this.radio.say("off",{again:!0,wait:.5});break;case U.EV_END:i.play("switch",{rate:.8}),this.radio.say("end",{again:!0,wait:1.5});break;case U.EV_MEDAL:i.play("ready"),this.radio.say("n2",{again:!0,wait:1});break}}}},tf=new dh,Vx=document.querySelector(".loading i"),Wx=r=>{console.error(r);let t=document.querySelector(".loading");t.innerHTML=r.message==="webgl2"?"<h1>Open Late</h1><p>This browser can\u2019t draw the street: it needs WebGL 2. A current Chrome, Firefox, Edge or Safari will.</p>":'<h1>Open Late</h1><p>The street didn\u2019t load. Check your connection and try again.</p><p><button onclick="location.reload()">Try again</button></p>',t.classList.remove("gone")};tf.start(document.querySelector("canvas"),document.querySelector("#hud"),r=>{Vx.style.transform=`scaleX(${r})`}).then(()=>{document.querySelector(".loading").classList.add("gone"),window.openLate=tf},Wx);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
