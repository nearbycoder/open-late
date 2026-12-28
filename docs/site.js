var gi={Sign:[["on","u64",0,0],["gas","u64",0,8],["bright","u64",0,16],["link","u64",0,24],["owner","u64",0,32],["shape","u64",0,40],["stamp","u64",0,48],["visits","u64",0,56],["clean","f64",0,64],["length","f64",0,72],["turns","f64",0,80],["age","f64",0,88],["wear","f64",0,96],["lit","f64",0,104],["lure","f64",0,112],["reach","f64",0,120],["watts","f64",0,128],["crowd","f64",0,136],["idle","f64",0,144]],Hook:[["kind","u64",0,0],["tile","u64",0,8],["house","u64",0,16],["face","u64",0,24],["level","u64",0,32],["patrons","u64",0,40],["inside","u64",0,48],["waiting","u64",0,56],["open","f64",0,64],["trade","u64",0,72],["takings","f64",0,80],["x","f64",0,88],["z","f64",0,96],["y","f64",0,104],["grip","f64",0,112],["show","f64",0,120],["fit","u64",0,128]],Signal:[["kind","u64",0,0],["x","f64",0,8],["z","f64",0,16],["value","f64",0,24],["which","u64",0,32]],City:[["version","u64",0,0],["seed","u64",0,8],["clock","f64",0,16],["mode","u64",0,24],["district","u64",0,32],["furthest","u64",0,40],["won","u64",0,48],["rules","u64",0,56],["night","u64",0,64],["plan_number","u64",0,72],["medals","u64",0,80],["coins","f64",0,88],["earned","f64",0,96],["lifetime","f64",0,104],["regulars","u64",0,112],["regulars_ever","u64",0,120],["income","f64",0,128],["tools","u64",96,136],["charter","u64",24,904],["build","u64",0,1096],["ranks","u64",5,1104],["shapes","u64",24,1144],["step","u64",0,1336],["mark","u64",0,1344],["ready","u64",0,1352],["nights","u64",0,1360],["nights_ever","u64",0,1368],["visits","u64",0,1376],["opened","u64",0,1384],["best_walk","u64",0,1392],["bends","u64",0,1400],["glass","u64",0,1408],["buzz","f64",0,1416],["supply","f64",0,1424],["demand","f64",0,1432],["footfall","f64",0,1440],["share","f64",0,1448],["truth","u64",0,1456],["rain","f64",0,1464],["storm","f64",0,1472],["sag","f64",0,1480],["sag_clock","f64",0,1488],["arm","f64",0,1496],["arm_on","u64",0,1504],["arm_stamp","u64",0,1512],["crew","f64",0,1520],["crew_on","u64",0,1528],["crew_hook","u64",0,1536],["keeper","f64",0,1544],["want_hook","u64",0,1552],["want_shape","u64",0,1560],["want_gas","u64",0,1568],["want_clock","f64",0,1576],["wants_done","u64",0,1584],["tram","f64",2,1592],["tram_wait","f64",2,1608],["tram_load","u64",2,1624],["rides","u64",0,1640],["stops","u64",8,1648],["stop_count","u64",0,1712],["bridge_up","u64",0,1720],["bridge_lift","f64",0,1728],["ferry","f64",0,1736],["ferry_load","u64",0,1744],["bus","f64",0,1752],["busker","u64",0,1760],["listening","u64",0,1768],["listened","u64",0,1776],["parade_rest","f64",0,1784],["parade_at","u64",0,1792],["paraded","u64",0,1800],["fog","f64",0,1808],["fog_clock","f64",0,1816],["fog_nights","u64",0,1824],["lease_rest","f64",0,1832],["held","f64",0,1840],["fuse","u64",0,1848],["fuse_nights","u64",0,1856],["pylons","u64",12,1864],["pylon_charge","f64",12,1960],["pylon_count","u64",0,2056],["pylon_lit","u64",0,2064],["dawn","f64",0,2072],["bending","u64",0,2080],["tip_x","f64",0,2088],["tip_y","f64",0,2096],["aim_x","f64",0,2104],["aim_y","f64",0,2112],["heat","f64",0,2120],["dots","u64",0,2128],["run","f64",0,2136],["strain","f64",0,2144],["kinks","u64",0,2152],["in_hand","u64",0,2160],["wide","u64",0,2168],["tall","u64",0,2176],["hook_count","u64",0,2184],["gate_count","u64",0,2192],["folk_count","u64",0,2200],["pulse","f64",0,2208],["serial","u64",0,2216],["made","f64",0,2224],["made_clock","f64",0,2232],["signs","Sign",48,2240],["rack","Sign",8,9536],["stamps","Sign",8,10752],["hooks","Hook",48,11968],["gates","u64",10,18496],["gate_clock","f64",10,18576],["gate_pull","f64",10,18656],["signals","Signal",64,18736],["strokes","f32",8192,21296],["raw_x","f32",512,54064],["raw_y","f32",512,56112],["raw_heat","f32",512,58160],["raw_strain","f32",512,60208],["px","f32",640,62256],["pz","f32",640,64816],["vx","f32",640,67376],["vz","f32",640,69936],["stride","f32",640,72496],["timer","f32",640,75056],["lane","f32",640,77616],["state","u32",640,80176],["want","u32",640,82736],["goal","u32",640,85296],["next","u32",640,87856],["walk","u32",640,90416],["streak","u32",640,92976],["tastes","u32",640,95536],["look","u32",640,98096],["hop","u32",640,100656],["chased","u32",640,103216],["extra","u32",640,105776],["seen","u64",640,108336],["head","u32",416,113456],["after","u32",640,115120],["tiles","u8",416,117680],["steps","u8",24128,118096]]},Mn={Sign:152,Hook:136,Signal:40,City:142224},tt={W:26,H:16,TILES:416,HOOKS:48,FOLK:640,GATES:10,RACK:8,STAMPS:8,TOOLS:96,CHARTER:24,RANKS:5,DOTS:64,SHAPES:24,DISTRICTS:8,PYLONS:12,FAR:255,CAP:1e18,NEON:0,GOLD:1,ARGON:2,ROSE:3,EMBER:4,TIDE:5,VIOLET:6,WALL:0,STREET:1,ARCADE:2,WATER:3,BRIDGE:4,STOP:5,GATE:6,FERRY:7,SHOP:8,HOUSE:9,VENUE:1,POST:2,THEATRE:3,BOARD:4,RAIN:1,SHOWS:2,TRAMS:4,DRAWBRIDGE:8,RIVAL:16,BROWNOUT:32,SKYLINE:64,NO_GRID:128,FEW_SIGNS:256,HARD_RAIN:512,RUSH:1024,BUSKERS:2048,FITTINGS:4096,PARADES:8192,FOG:16384,LEASES:32768,FUSEBOARD:65536,EV_VISIT:1,EV_OPEN:2,EV_LEVEL:3,EV_NIGHT:4,EV_HANG:5,EV_BUY:6,EV_ARRIVE:7,EV_WANT:8,EV_THANKS:9,EV_SHOW:10,EV_STORM:11,EV_SAG:12,EV_TRAM:13,EV_BRIDGE:14,EV_FERRY:15,EV_BUS:16,EV_BOARD:17,EV_STEP:18,EV_READY:19,EV_ARM:20,EV_CREW:21,EV_KEEPER:22,EV_KINK:23,EV_PYLON:24,EV_SKYLINE:25,EV_DAWN:26,EV_END:27,EV_SHAPE:28,EV_JACKPOT:29,EV_MEDAL:30,EV_FIZZ:31,EV_BUSKER:32,EV_FIT:33,EV_PARADE:34,EV_FOG:35,EV_LEASE:36,WALKING:1,STANDING:2,HOMEWARD:3,QUEUEING:4,ABOARD:5,STARING:6,INDOORS:7,PAIRED:256,DOG:512,FERRIED:1024,EDGE_X:1.7,EDGE_Y:1.1,BENDS:8,LISTENING:8,HEARD:2048,MARCHING:4096,HABIT_STEP:4,COUNTER:1,LOUNGE:2,PARADE_LENGTH:3,PARADE_REST:75,TRAM_ROOM:60,FERRY_PASS:7,ASK_SIGNS:1,ASK_SHOPS:2,ASK_NIGHTS:3,ASK_WALK:4,ASK_TOOL:5,ASK_CHASE:6,ASK_BOARDS:7,ASK_SAGS:8,ASK_FERRIES:9,ASK_PYLONS:10,ASK_GROWN:11,ASK_WISHES:12,ASK_RIDES:13,ASK_LISTENED:14,ASK_FITTED:15,ASK_PARADED:16,ASK_FOGGED:17,ASK_HELD:18,ASK_FUSED:19,ASK_TALL:20,STEPS:7,PYLON_FILL:45,DAWN_LENGTH:75,MEDALS:6,RIBBON:0,STEADY:1,LONG:2,DOUBLE:3,PUMP:4,PATTERN:5,ANNEAL:6,COBALT:7,TWIN_TORCH:8,TRIPLE:9,STAMP:10,HANDS:11,GOLD_GAS:12,ARGON_GAS:13,MANIFOLD:14,RICH_NEON:15,RICH_GOLD:16,RICH_ARGON:17,ROSE_MIX:18,EMBER_MIX:19,TIDE_MIX:20,VIOLET_MIX:21,PHOSPHOR:22,AFTERGLOW:23,WORD:24,FRIEND:25,SHOES:26,HANDBILLS:27,UMBRELLAS:28,BUS:29,SONG:30,COUPLES:31,DOGS:32,DANCERS:33,LETTERS:34,FAMILIES:35,OIL:36,TABLES:37,TIPS:38,STOREY:39,WINDOWS:40,KITCHENS:41,BANDS:42,ROOFS:43,LOYALTY:44,MARKET:45,SPECIAL:46,ROAD:47,ARM:48,LADDER:49,CAM:50,CHART:51,POLISH:52,TRACING:53,KEEPERS:54,FOREMAN:55,VAN:56,GANG:57,SECOND_ARM:58,BOARD_OP:59,FUSES:60,ELECTRODES:61,TAP:62,COPPER:63,RELAY:64,QUICK:65,LONG_RELAY:66,CAPACITORS:67,PLATES:68,DYNAMO:69,BRAKES:70,CIRCUIT:71,HOODS:72,PUDDLES:73,LANTERNS:74,STAGE:75,BILL:76,TRAM_TWO:77,CONDUCTOR:78,BRIDGEKEEPER:79,FERRY_LAMPS:80,SHOULDER:81,HECKLER:82,FAR_SHORE:83,HAT:84,FIDDLE:85,HATCH:86,CHAIRS:87,DRUM:88,STREAMERS:89,FOG_LAMPS:90,FOGHORN:91,TENANTS:92,SIT_IN:93,SPARE_FUSE:94,CANDLES:95,M_BIG:0,M_GRAVITY:1,M_ROOM:2,M_BEACON:3,M_ENCORE:4,M_LANDMARK:5,M_SPECTACLE:6,M_MONUMENT:7,C_RUNNING:0,C_MOMENTUM:1,C_SLIPSTREAM:2,C_FUSE:3,C_ROUND:4,C_DYNAMO:5,C_AFTERIMAGE:6,C_LAST:7,N_COMPANY:0,N_SMALL:1,N_FENCE:2,N_POTLUCK:3,N_PARTY:4,N_USUAL:5,N_STRING:6,N_KNOWS:7,R_PULL:0,R_PAY:1,R_POWER:2,R_CROWD:3,R_REACH:4,NONE:255},qh=[{key:"RIBBON",name:"Ribbon Burner",note:"A wider flame. Tight curves stay clean at twice the speed."},{key:"STEADY",name:"Steady Rest",note:"A leather pad for your wrist. The wobble goes out of every stroke."},{key:"LONG",name:"Long Glass",note:"Tubes half as long again, and signs seen two streets further away."},{key:"DOUBLE",name:"Double Outline",note:"A second tube around every sign. Pull up 60%."},{key:"PUMP",name:"Quick Pump",note:"New signs burst alight: double pull for their first minute."},{key:"PATTERN",name:"Pattern Light",note:"The right picture in the right gas pulls twice as hard."},{key:"ANNEAL",name:"Annealing Oven",note:"Signs settle in. Pull grows as they stay up, to +60%."},{key:"COBALT",name:"Cobalt Goggles",note:"Bends over 90% clean are masterpieces. People pay double beneath them."},{key:"TWIN_TORCH",name:"Second Torch",note:"Every bend makes two signs."},{key:"TRIPLE",name:"Triple Outline",note:"A third tube. Pull up another 60%."},{key:"STAMP",name:"Signature Stamp",note:"Each copy of a signature makes the others pull 8% harder, to +80%."},{key:"HANDS",name:"Mother's Hands",note:"No sign on the street is less than 90% clean, whoever bent it."},{key:"GOLD_GAS",name:"Gold Gas",note:"Gold makes people dance. Opens dance halls."},{key:"ARGON_GAS",name:"Argon Gas",note:"Blue calms people down. Opens tea rooms, and finishes a full night."},{key:"MANIFOLD",name:"Gas Manifold",note:"Change the gas in a hanging sign for nothing, and the shop keeps its trade."},{key:"RICH_NEON",name:"Rich Neon",note:"Hungry people order twice. Food pays double."},{key:"RICH_GOLD",name:"Rich Gold",note:"Dancing spills outdoors and draws a crowd: gold pulls 50% harder."},{key:"RICH_ARGON",name:"Rich Argon",note:"A rested person forgets where they've been and starts the night again."},{key:"ROSE_MIX",name:"Rose Mix",note:"A gas that feeds and calms at once."},{key:"EMBER_MIX",name:"Ember Mix",note:"A gas that feeds and dances at once."},{key:"TIDE_MIX",name:"Tide Mix",note:"A gas that dances and calms at once, and holds twice the crowd."},{key:"VIOLET_MIX",name:"Violet Mix",note:"Seen from anywhere on the block. Nobody spends a thing under it."},{key:"PHOSPHOR",name:"Phosphor Coat",note:"Tubes store light. Signs hold most of their glow when the grid sags."},{key:"AFTERGLOW",name:"Afterglow",note:"People carry the colour with them. Every stop in tune adds 45%, not 25%."},{key:"WORD",name:"Word of Mouth",note:"Half as many people again turn up."},{key:"FRIEND",name:"Bring a Friend",note:"One in three arrives with somebody."},{key:"SHOES",name:"Good Shoes",note:"Everybody makes two more stops before bed."},{key:"HANDBILLS",name:"Handbills",note:"People at the edge of the block notice signs three tiles further in."},{key:"UMBRELLAS",name:"Umbrella Stand",note:"Nobody goes home because of the rain."},{key:"BUS",name:"Night Bus",note:"A bus drops ten people at a corner every half minute."},{key:"SONG",name:"Walking Song",note:"The whole street hums it. People walk 35% faster."},{key:"COUPLES",name:"Table for Two",note:"People who came together pay 60% more."},{key:"DOGS",name:"Dog Walkers",note:"One in eight has a dog, and a dog never wants to go home."},{key:"DANCERS",name:"Street Dancers",note:"Three stops in tune and they dance as they walk, paying as they go."},{key:"LETTERS",name:"Letters Home",note:"Every full night is worth half a regular more."},{key:"FAMILIES",name:"Whole Families",note:"They come in fours."},{key:"OIL",name:"Shutter Oil",note:"One person at the door is enough to roll it up, not three."},{key:"TABLES",name:"Pavement Tables",note:"Six more seats outside every shop."},{key:"TIPS",name:"Tip Jar",note:"Stops in tune pay half as much again."},{key:"STOREY",name:"Second Storey",note:"Shops can grow to a third level, with the lights on upstairs."},{key:"WINDOWS",name:"Warm Windows",note:"An open shop glows. Its sign is seen two tiles further."},{key:"KITCHENS",name:"Shared Kitchens",note:"Next door to a different trade, a shop takes 35% more."},{key:"BANDS",name:"House Bands",note:"Dance halls hire musicians at level two and pull 60% harder."},{key:"ROOFS",name:"Roof Gardens",note:"A fourth level, with twice the seats and trees on top."},{key:"LOYALTY",name:"Loyalty Card",note:"Three stops elsewhere and people are ready to come back."},{key:"MARKET",name:"Night Market",note:"Every signpost becomes a stall that takes money."},{key:"SPECIAL",name:"House Special",note:"Each level of a shop adds 40% to what it takes."},{key:"ROAD",name:"One for the Road",note:"Everyone stops once more on the way home."},{key:"ARM",name:"Burner Arm",note:"A machine that repeats your favourite bend."},{key:"LADDER",name:"Ladder Crew",note:"Two people and a ladder hang whatever is on the rack."},{key:"CAM",name:"Sharper Cam",note:"The arm bends twice as fast."},{key:"CHART",name:"Colour Chart",note:"The crew hangs whichever gas that corner is missing."},{key:"POLISH",name:"Polishers",note:"They wipe the rain off so you don't have to. Signs stop fizzing."},{key:"TRACING",name:"Tracing Paper",note:"The arm copies your bend perfectly instead of three-quarters as well."},{key:"KEEPERS",name:"Keepers' Ladder",note:"Shopkeepers of level two hang signs on the empty hooks near them."},{key:"FOREMAN",name:"Night Foreman",note:"The crew takes down the weakest sign when it has a better one."},{key:"VAN",name:"Bigger Van",note:"Room for eight signs on the rack, not four."},{key:"GANG",name:"Cable Gang",note:"The crew joins signs into chases by itself."},{key:"SECOND_ARM",name:"Second Arm",note:"Two bends at a time, alternating your signatures."},{key:"BOARD_OP",name:"Switchboard",note:"Dims signs nobody is near and brightens the busy ones."},{key:"FUSES",name:"New Fuses",note:"Forty more watts from the old grid."},{key:"ELECTRODES",name:"Cold Electrodes",note:"Every sign draws a quarter less."},{key:"TAP",name:"Bright Tap",note:"Turn any sign up: three more tiles of reach and 60% more pull for double the watts."},{key:"COPPER",name:"Copper Main",note:"The grid carries 60% more."},{key:"RELAY",name:"Chase Relay",note:"Join signs so they fire in turn and carry a crowd down the line."},{key:"QUICK",name:"Quick Relay",note:"A crowd on a chase moves at twice the pace."},{key:"LONG_RELAY",name:"Long Relay",note:"Every link along a chase pays 12% more than the last."},{key:"CAPACITORS",name:"Capacitor Bank",note:"Brownouts bite half as deep."},{key:"PLATES",name:"Pavement Plates",note:"Every footstep makes twice the power."},{key:"DYNAMO",name:"Dance Floor Dynamo",note:"Dancers make six times what walkers do."},{key:"BRAKES",name:"Tram Brakes",note:"Every tram that stops puts sixty watts back for a while."},{key:"CIRCUIT",name:"Open Circuit",note:"Power you don't use turns into pull, up to double."},{key:"HOODS",name:"Rain Hoods",note:"Rain no longer cuts how far a sign is seen."},{key:"PUDDLES",name:"Puddle Light",note:"Rain makes signs reach four tiles further. Let it pour."},{key:"LANTERNS",name:"Storm Lanterns",note:"Storms bring people out: arrivals up by half while it rains."},{key:"STAGE",name:"Stage Door",note:"Shows let out twice the crowd, already in tune."},{key:"BILL",name:"Double Bill",note:"Shows run twice as often."},{key:"TRAM_TWO",name:"Second Tram",note:"Another car on the line."},{key:"CONDUCTOR",name:"Conductor's Bell",note:"Riders step off in tune with whatever comes next."},{key:"BRIDGEKEEPER",name:"Bridge Keeper",note:"The bridges open for the ferry and close behind it by themselves."},{key:"FERRY_LAMPS",name:"Ferry Lamps",note:"The ferry brings twice as many."},{key:"SHOULDER",name:"Warm Shoulder",note:"People who tire of a white board look for one of your signs, not a bed."},{key:"HECKLER",name:"Heckler's Corner",note:"White boards lose their grip twice as fast."},{key:"FAR_SHORE",name:"Letters to the Far Shore",note:"Ferries come twice as often, and everyone aboard pays double."},{key:"HAT",name:"Bigger Hat",note:"People who stop for the busker tip three times as much."},{key:"FIDDLE",name:"Second Fiddle",note:"The busker plays to twice the crowd, and is heard two tiles away."},{key:"HATCH",name:"Hatch and Bell",note:"A counter serves people in half the time again."},{key:"CHAIRS",name:"Deep Armchairs",note:"A lounge sends people out with two more stops in them, not one."},{key:"DRUM",name:"Big Drum",note:"A parade gathers people from twice as far away."},{key:"STREAMERS",name:"Paper Streamers",note:"Everybody who finishes a parade pays double for it."},{key:"FOG_LAMPS",name:"Fog Lamps",note:"Fog takes a fifth off how far a cool colour is seen, not half."},{key:"FOGHORN",name:"Foghorn",note:"In fog the ferry finds its way twice as fast."},{key:"TENANTS",name:"Tenants' Club",note:"Halcyon has to wait twice as long before it can rent a quiet corner."},{key:"SIT_IN",name:"Sit-In",note:"A corner won back from Halcyon opens again already busy."},{key:"SPARE_FUSE",name:"Spare Fuse",note:"Two colours stay lit through a brownout, not one."},{key:"CANDLES",name:"Candlelight",note:"During a brownout everything costs double, and nobody minds."}];var Xh={f64:[Float64Array,8],u64:[BigUint64Array,8],f32:[Float32Array,4],u32:[Uint32Array,4],u8:[Uint8Array,1]};function Yh(s,t,e){let n={};for(let[i,r,a,o]of gi[t]){if(a)continue;let l=(e+o)/8;r==="f64"?Object.defineProperty(n,i,{get:()=>s.f64[l],set:c=>{s.f64[l]=c},enumerable:!0}):Object.defineProperty(n,i,{get:()=>Number(s.u64[l]),set:c=>{s.u64[l]=BigInt(c)},enumerable:!0})}return n}var la=class s{static async load(t){let{instance:e}=t instanceof ArrayBuffer||ArrayBuffer.isView(t)?await WebAssembly.instantiate(t,{}):await WebAssembly.instantiateStreaming(t,{}).catch(async()=>WebAssembly.instantiate(await(await t).clone().arrayBuffer(),{}));return new s(e.exports)}constructor(t){this.wasm=t,t.__wasm_call_ctors?.(),this.at=t.blood_alloc(Mn.City,16)>>>0,this.spare=t.blood_alloc(Mn.City,16)>>>0,this.scratch=t.blood_alloc(1024,16)>>>0,this.views(),new Uint8Array(t.memory.buffer,this.at,Mn.City).fill(0),Object.defineProperties(this,Object.getOwnPropertyDescriptors(Yh(this,"City",this.at)));for(let[e,n,i,r]of gi.City)i&&Mn[n]&&(this[e]=Array.from({length:i},(a,o)=>Yh(this,n,this.at+r+o*Mn[n])));this.outlines=new Map}views(){let t=this.wasm.memory.buffer;if(this.buffer!==t){this.buffer=t,this.f64=new Float64Array(t),this.u64=new BigUint64Array(t);for(let[e,n,i,r]of gi.City)i&&Xh[n]&&(this[e]=new Xh[n][0](t,this.at+r,i))}}call(t,...e){let n=Df[t]??"",i=this.wasm["game_"+t](this.at,...e.map((r,a)=>n[a]==="f"?r:BigInt(r)));return this.views(),typeof i=="bigint"?Number(i):i}pure(t,...e){let n=this.wasm["game_"+t](...e.map(i=>BigInt(i)));return typeof n=="number"?n:Number(n)}tick(t){this.wasm.game_step(this.at,t),this.views()}has(t){return this.tools[t]===1n}outline(t){return this.outlines.has(t)||(this.wasm.game_outline(BigInt(t),this.scratch,128),this.views(),this.outlines.set(t,new Float32Array(this.buffer,this.scratch,128).slice())),this.outlines.get(t)}stroke(t){return this.strokes.subarray(t*128,t*128+128)}figures(t,e){new Uint8Array(this.buffer).copyWithin(this.spare,this.at,this.at+Mn.City);let i=a=>t.map(o=>this.wasm.game_figure(a,BigInt(o)));this.wasm.game_rewire(this.spare);let r=i(this.spare);return e(this.spare,new BigUint64Array(this.buffer,this.spare,Mn.City/8)),t.map((a,o)=>({id:a,before:r[o],after:i(this.spare)[o]}))}offset(t){return gi.City.find(e=>e[0]===t)[3]}save(){let t={game:"open-late",version:1};for(let[e,n,i]of gi.City)Kh.has(e)||(Mn[n]?t[e]=this[e].map(r=>Object.values(r)):e==="strokes"?t[e]=Lf(this.strokes):t[e]=i?Array.from(this[e],Number):this[e]);return t}restore(t){if(!t||t.game!=="open-late"||t.version!==1)return!1;let e=new Uint8Array(this.buffer,this.at,Mn.City).slice(),n=()=>(new Uint8Array(this.wasm.memory.buffer,this.at,Mn.City).set(e),this.views(),!1);new Uint8Array(this.buffer,this.at,Mn.City).fill(0);try{for(let[i,r,a]of gi.City){if(Kh.has(i)||!(i in t))continue;let o=t[i];if(Mn[r]){let l=gi[r].map(c=>c[0]);if(!Array.isArray(o)||o.length!==a)return n();o.forEach((c,h)=>{if(c.length!==l.length)throw Error("row");l.forEach((u,d)=>{this[i][h][u]=oa(c[d],gi[r][d][1])})})}else if(i==="strokes")Nf(o,this.strokes);else if(a){if(!Array.isArray(o)||o.length!==a)return n();let l=r==="u64";o.forEach((c,h)=>{this[i][h]=l?BigInt(oa(c,r)):oa(c,r)})}else this[i]=oa(o,r)}}catch{return n()}return this.call("restore")===1||n()}},oa=(s,t)=>{if(typeof s!="number"||!Number.isFinite(s)||t!=="f64"&&t!=="f32"&&(!Number.isSafeInteger(s)||s<0))throw Error("number");return s};function Lf(s){let t="";for(let e=0;e<s.length;e+=2){let n=Math.round((s[e]+1)*2047)<<12|Math.round((s[e+1]+1)*2047);t+=String.fromCharCode(n>>16&255,n>>8&255,n&255)}return btoa(t)}function Nf(s,t){let e=atob(s);if(e.length!==t.length/2*3)throw Error("strokes");for(let n=0;n<t.length/2;n++){let i=e.charCodeAt(n*3)<<16|e.charCodeAt(n*3+1)<<8|e.charCodeAt(n*3+2);t[n*2]=(i>>12)/2047-1,t[n*2+1]=(i&4095)/2047-1}}var Kh=new Set(["signals","raw_x","raw_y","raw_heat","raw_strain","px","pz","vx","vz","stride","timer","lane","state","want","goal","next","walk","streak","tastes","look","hop","chased","seen","head","after","tiles","steps","gates","stops","pylons","gate_clock","gate_pull","folk_count","bending","dots","serial","tram_load"]),Df={bend_start:"ff",bend_aim:"ff",bend_step:"f",guide_aim:"uff",step:"f",offline:"f"};var Ru=0,Tc=1,Cu=2;var Br=1,Pu=2,Ks=3,oi=0,Ye=1,we=2,ds=0,Zs=1,li=2,Ac=3,kr=4,$s=5;var wi=100,Iu=101,Lu=102,Nu=103,Du=104,Uu=200,Gi=201,Fu=202,Ou=203,Rc=204,Cc=205,Bu=206,ku=207,Hu=208,Gu=209,zu=210,Vu=211,Wu=212,qu=213,Xu=214,Oa=0,Ba=1,ka=2,Fs=3,Ha=4,Ga=5,za=6,Va=7,Pc=0,Yu=1,Ku=2,Un=0,Ic=1,Lc=2,Nc=3,Dc=4,Uc=5,Fc=6,Oc=7;var Bc=300,Ei=301,zi=302,Hr=303,Gr=304,Os=1e3,ei=1001,Wa=1002,fe=1003,_o=1004;var kc=1005;var ue=1006,Zu=1007;var Xn=1008;var Pe=1009,Hc=1010,Gc=1011,Js=1012,yo=1013,vn=1014,We=1015,un=1016,Mo=1017,So=1018,fs=1020,zc=35902,Vc=35899,Wc=1021,qc=1022,Ae=1023,ii=1026,ci=1027,js=1028,bo=1029,hi=1030,wo=1031;var Eo=1033,zr=33776,Vr=33777,Wr=33778,qr=33779,To=35840,Ao=35841,Ro=35842,Co=35843,Po=36196,Io=37492,Lo=37496,No=37488,Do=37489,Xr=37490,Uo=37491,Fo=37808,Oo=37809,Bo=37810,ko=37811,Ho=37812,Go=37813,zo=37814,Vo=37815,Wo=37816,qo=37817,Xo=37818,Yo=37819,Ko=37820,Zo=37821,$o=36492,Jo=36494,jo=36495,Qo=36283,tl=36284,Yr=36285,el=36286;var _r=2300,qa=2301,Ua=2302,_c=2303,yc=2400,Mc=2401,Sc=2402;var $u=3200;var Xc=0,Ju=1,Yn="",ln="srgb",as="srgb-linear",yr="linear",le="srgb";var Fa=7680;var ju=519,Qu=512,td=513,ed=514,Yc=515,nd=516,id=517,Kc=518,Zc=519,$c=35044,Kn=35048;var $t="300 es",Ln=2e3,Mr=2001;function Uf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Ff={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ff.Float16Array=Float16Array);function Of(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sd(){let s=Sr("canvas");return s.style.display="block",s}var Zh={},Bs=null;function br(...s){let t="THREE."+s.shift();Bs?Bs("log",t,...s):console.log(t,...s)}function rd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=rd(s);let t="THREE."+s.shift();if(Bs)Bs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Nt(...s){s=rd(s);let t="THREE."+s.shift();if(Bs)Bs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ni(...s){let t=s.join(" ");t in Zh||(Zh[t]=!0,Dt(...s))}function ad(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var od={[Oa]:Oa,[ka]:za,[Ha]:Ha,[Fs]:Ga,[Ba]:Ba,[za]:ka,[Va]:Va,[Ga]:Fs},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,mr=Math.PI/180,ks=180/Math.PI;function Vi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[s&255]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function Jc(s,t){return(s%t+t)%t}function Bf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function kf(s,t,e){return s!==t?(e-s)/(t-s):0}function gr(s,t,e){return(1-e)*s+e*t}function Hf(s,t,e,n){return gr(s,t,1-Math.exp(-e*n))}function Gf(s,t=1){return t-Math.abs(Jc(s,t*2)-t)}function zf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Vf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Wf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function qf(s,t){return s+Math.random()*(t-s)}function Xf(s){return s*(.5-Math.random())}function Yf(s){s!==void 0&&($h=s);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kf(s){return s*mr}function Zf(s){return s*ks}function $f(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Jf(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Kr(s){return Math.pow(2,Math.floor(Math.log2(s)))}function jf(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),f=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*h,o*c);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function nl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Qc(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ke={DEG2RAD:mr,RAD2DEG:ks,generateUUID:Vi,clamp:Kt,euclideanModulo:Jc,mapLinear:Bf,inverseLerp:kf,lerp:gr,damp:Hf,pingpong:Gf,smoothstep:zf,smootherstep:Vf,randInt:Wf,randFloat:qf,randFloatSpread:Xf,seededRandom:Yf,degToRad:Kf,radToDeg:Zf,isPowerOfTwo:$f,ceilPowerOfTwo:Jf,floorPowerOfTwo:Kr,setQuaternionFromProperEuler:jf,normalize:Qc,denormalize:jc},yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*x;m<0&&(d=-d,p=-p,f=-f,x=-x,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),y=Math.sin(S);g=Math.sin(g*S)/y,o=Math.sin(o*S)/y,l=l*g+d*o,c=c*g+p*o,h=h*g+f*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+f*o,u=u*g+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-o*p,t[e+2]=c*f+h*p+o*d-l*u,t[e+3]=h*f-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zl.copy(this).projectOnVector(t),this.sub(Zl)}reflect(t){return this.sub(Zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new C,Jh=new cn,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],x=i[0],m=i[3],g=i[6],S=i[1],y=i[4],_=i[7],T=i[2],M=i[5],v=i[8];return r[0]=a*x+o*S+l*T,r[3]=a*m+o*y+l*M,r[6]=a*g+o*_+l*v,r[1]=c*x+h*S+u*T,r[4]=c*m+h*y+u*M,r[7]=c*g+h*_+u*v,r[2]=d*x+p*S+f*T,r[5]=d*m+p*y+f*M,r[8]=d*g+p*_+f*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=e*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new Ht,jh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qf(){let s={enabled:!0,workingColorSpace:as,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(i.r=Us(i.r),i.g=Us(i.g),i.b=Us(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?yr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[as]:{primaries:t,whitePoint:n,transfer:yr,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:le,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),s}var ee=Qf();function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Us(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ms,Xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=Sr("canvas")),Ms.width=t.width,Ms.height=t.height;let i=Ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Si(e[n]/255)*255):e[n]=Si(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tp=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Jl(i[a].image)):r.push(Jl(i[a]))}else r=Jl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var ep=0,jl=new C,mn=class s extends si{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ei,i=ei,r=ue,a=Xn,o=Ae,l=Pe,c=s.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Vi(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jl).x}get height(){return this.source.getSize(jl).y}get depth(){return this.source.getSize(jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Bc;mn.DEFAULT_ANISOTROPY=1;var se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(p+1)/2,T=(g+1)/2,M=(h+d)/4,v=(u+x)/4,E=(f+m)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=v/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=E/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=E/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-f)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Se=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},os=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fe,this.minFilter=fe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fe,this.minFilter=fe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d+x*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(np,t,ip)}lookAt(t,e,n){let i=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Pi.crossVectors(n,Sn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Pi.crossVectors(n,Sn)),Pi.normalize(),ca.crossVectors(Sn,Pi),i[0]=Pi.x,i[4]=ca.x,i[8]=Sn.x,i[1]=Pi.y,i[5]=ca.y,i[9]=Sn.y,i[2]=Pi.z,i[6]=ca.z,i[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],S=n[3],y=n[7],_=n[11],T=n[15],M=i[0],v=i[4],E=i[8],P=i[12],R=i[1],D=i[5],F=i[9],N=i[13],O=i[2],V=i[6],Z=i[10],H=i[14],Q=i[3],q=i[7],j=i[11],_t=i[15];return r[0]=a*M+o*R+l*O+c*Q,r[4]=a*v+o*D+l*V+c*q,r[8]=a*E+o*F+l*Z+c*j,r[12]=a*P+o*N+l*H+c*_t,r[1]=h*M+u*R+d*O+p*Q,r[5]=h*v+u*D+d*V+p*q,r[9]=h*E+u*F+d*Z+p*j,r[13]=h*P+u*N+d*H+p*_t,r[2]=f*M+x*R+m*O+g*Q,r[6]=f*v+x*D+m*V+g*q,r[10]=f*E+x*F+m*Z+g*j,r[14]=f*P+x*N+m*H+g*_t,r[3]=S*M+y*R+_*O+T*Q,r[7]=S*v+y*D+_*V+T*q,r[11]=S*E+y*F+_*Z+T*j,r[15]=S*P+y*N+_*H+T*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15],S=l*p-c*d,y=o*p-c*u,_=o*d-l*u,T=a*p-c*h,M=a*d-l*h,v=a*u-o*h;return e*(x*S-m*y+g*_)-n*(f*S-m*T+g*M)+i*(f*y-x*T+g*v)-r*(f*_-x*M+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],S=e*o-n*a,y=e*l-i*a,_=e*c-r*a,T=n*l-i*o,M=n*c-r*o,v=i*c-r*l,E=h*x-u*f,P=h*m-d*f,R=h*g-p*f,D=u*m-d*x,F=u*g-p*x,N=d*g-p*m,O=S*N-y*F+_*D+T*R-M*P+v*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*N-l*F+c*D)*V,t[1]=(i*F-n*N-r*D)*V,t[2]=(x*v-m*M+g*T)*V,t[3]=(d*M-u*v-p*T)*V,t[4]=(l*R-a*N-c*P)*V,t[5]=(e*N-i*R+r*P)*V,t[6]=(m*_-f*v-g*y)*V,t[7]=(h*v-d*_+p*y)*V,t[8]=(a*F-o*R+c*E)*V,t[9]=(n*R-e*F-r*E)*V,t[10]=(f*M-x*_+g*S)*V,t[11]=(u*_-h*M-p*S)*V,t[12]=(o*P-a*D-l*E)*V,t[13]=(e*D-n*P+i*E)*V,t[14]=(x*y-f*T-m*S)*V,t[15]=(h*T-u*y+d*S)*V,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,x=a*h,m=a*u,g=o*u,S=l*c,y=l*h,_=l*u,T=n.x,M=n.y,v=n.z;return i[0]=(1-(x+g))*T,i[1]=(p+_)*T,i[2]=(f-y)*T,i[3]=0,i[4]=(p-_)*M,i[5]=(1-(d+g))*M,i[6]=(m+S)*M,i[7]=0,i[8]=(f+y)*v,i[9]=(m-S)*v,i[10]=(1-(d+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ss.set(i[0],i[1],i[2]).length(),o=Ss.set(i[4],i[5],i[6]).length(),l=Ss.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,u=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Ln,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===Ln)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Mr)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Ln,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),p=-(n+i)/(n-i),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===Ln)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===Mr)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new C,Gn=new Xt,np=new C(0,0,0),ip=new C(1,1,1),Pi=new C,ca=new C,Sn=new C,tu=new Xt,eu=new cn,Di=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sp=0,nu=new C,bs=new cn,vi=new Xt,ha=new C,cr=new C,rp=new C,ap=new cn,iu=new C(1,0,0),su=new C(0,1,0),ru=new C(0,0,1),au={type:"added"},op={type:"removed"},ws={type:"childadded",child:null},Ql={type:"childremoved",child:null},tc=!0,ec=!0,ri=class s extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Di,n=new cn,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Ht}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=tc,this.matrixWorldAutoUpdate=ec,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(cr,ha,this.up):vi.lookAt(ha,cr,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(vi),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),ws.child=t,this.dispatchEvent(ws),ws.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec=t}};ri.DEFAULT_UP=new C(0,1,0);var ie=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},lp={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},es={h:0,s:0,l:0};function nc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Jc(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=nc(a,r,t+1/3),this.g=nc(a,r,t),this.b=nc(a,r,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ee.workingToColorSpace(Qe.copy(this),t),Math.round(Kt(Qe.r*255,0,255))*65536+Math.round(Kt(Qe.g*255,0,255))*256+Math.round(Kt(Qe.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,i=Qe.g,r=Qe.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=ln){ee.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,i=Qe.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(es),zn.s===0&&(zn.h=es.h),es.s===0&&(es.h=zn.h);let n=gr(zn.h,es.h,e),i=gr(zn.s,es.s,e),r=gr(zn.l,es.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ut;Ut.NAMES=ld;var Ui=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new C,xi=new C,ic=new C,_i=new C,Es=new C,Ts=new C,ou=new C,sc=new C,rc=new C,ac=new C,oc=new se,lc=new se,cc=new se,wr=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Vn.subVectors(t,e),i.cross(Vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Vn.subVectors(i,e),xi.subVectors(n,e),ic.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(xi),l=Vn.dot(ic),c=xi.dot(xi),h=xi.dot(ic),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return oc.setScalar(0),lc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(t,e),lc.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(oc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(cc,r.z),a}static isFrontFacing(t,e,n,i){return Vn.subVectors(n,e),xi.subVectors(t,e),Vn.cross(xi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Vn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Es.subVectors(i,n),Ts.subVectors(r,n),sc.subVectors(t,n);let l=Es.dot(sc),c=Ts.dot(sc);if(l<=0&&c<=0)return e.copy(n);rc.subVectors(t,i);let h=Es.dot(rc),u=Ts.dot(rc);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);ac.subVectors(t,r);let p=Es.dot(ac),f=Ts.dot(ac);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Ts,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return ou.subVectors(r,i),o=(u-h)/(u-h+(p-f)),e.copy(i).addScaledVector(ou,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),da.subVectors(this.max,hr),As.subVectors(t.a,hr),Rs.subVectors(t.b,hr),Cs.subVectors(t.c,hr),!hc(cp,As,Rs,Cs,da)))return!1;Ii.subVectors(Rs,As),Li.subVectors(Cs,Rs),ns.subVectors(As,Cs);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-ns.z,ns.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,ns.z,0,-ns.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-ns.y,ns.x,0];return hc(e,As,Rs,Cs,da)?(fa.crossVectors(Ii,Li),e=[fa.x,fa.y,fa.z],hc(e,As,Rs,Cs,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new C,new C,new C,new C,new C,new C,new C,new C],Wn=new C,ua=new ai,As=new C,Rs=new C,Cs=new C,Ii=new C,Li=new C,ns=new C,hr=new C,da=new C,fa=new C,is=new C,cp=[1,0,0,0,1,0,0,0,1];function hc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){is.fromArray(s,r);let o=i.x*Math.abs(is.x)+i.y*Math.abs(is.y)+i.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ue=new C,pa=new yt,hp=0,It=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=We,this.version=0,this._normalizationScale=t!==void 0?nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qc(t,this.array)}};var Er=class extends It{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tr=class extends It{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends It{constructor(t,e,n){super(new Float32Array(t),e,n)}},up=new ai,ur=new C,uc=new C,Fi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):up.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ur,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(uc)),this.expandByPoint(ur.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dp=0,In=new Xt,dc=new ri,Ps=new C,bn=new ai,dr=new ai,Qn=new C,ma=new C,ga=new C,be=class s extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uf(t)?Tr:Er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return dc.lookAt(t),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,bn.min),ga.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(ma.addVectors(bn.min,dr.min),ga.addVectors(bn.max,dr.max),bn.expandByPoint(ma),bn.expandByPoint(ga)):(bn.expandByPoint(dr.min),bn.expandByPoint(dr.max))}bn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qn.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),Qn.add(Ps)),i=Math.max(i,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new C,l[P]=new C;let h=new C,u=new C,d=new C,p=new yt,f=new yt,x=new yt,m=new C,g=new C;function S(P,R,D){c[P]=c[R]=c[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let F=1/(f.x*x.y-x.x*f.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(F),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(F),o[P].add(m),o[R].add(m),o[D].add(m),l[P].add(g),l[R].add(g),l[D].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,R=y.length;P<R;++P){let D=y[P],F=D.start,N=D.count;for(let O=F,V=Math.min(t.count,F+N);O<V;O+=3)S(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new C,T=new C,M=new C,v=new C;function E(P){M.fromBufferAttribute(i,P),v.copy(M);let R=o[P];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),T.crossVectors(v,R);let F=T.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,F)}for(let P=0,R=n.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new It(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new It(d,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Vi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var on=new C,Vs=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?nl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new It(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qc(t,this.data.array)}},fc=new C,fp=new C,pp=new Ht,qn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=fc.subVectors(n,e).cross(fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(fc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),i=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mp=0,ls=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Zs,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mi=new C,pc=new C,va=new C,xa=new C,Ar=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){pc.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(va),o=xa.dot(this.direction),l=-xa.dot(va),c=xa.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(pc).addScaledVector(va,d),p}intersectSphere(t,e){if(t.radius<0)return null;Mi.subVectors(t.center,this.origin);let n=Mi.dot(this.direction),i=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,f=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,S=n.y-a.y,y=n.z-a.z,_=Math.abs(l),T=Math.abs(c),M=Math.abs(h),v,E,P,R,D,F,N,O,V,Z,H,Q;if(_>=T&&_>=M?(P=l,F=u,V=f,Q=g,l>=0?(v=c,E=h,R=d,D=p,N=x,O=m,Z=S,H=y):(v=h,E=c,R=p,D=d,N=m,O=x,Z=y,H=S)):T>=M?(P=c,F=d,V=x,Q=S,c>=0?(v=h,E=l,R=p,D=u,N=m,O=f,Z=y,H=g):(v=l,E=h,R=u,D=p,N=f,O=m,Z=g,H=y)):(P=h,F=p,V=m,Q=y,h>=0?(v=l,E=c,R=u,D=d,N=f,O=x,Z=g,H=S):(v=c,E=l,R=d,D=u,N=x,O=f,Z=S,H=g)),P===0)return null;let q=v/P,j=E/P,_t=1/P,Mt=R-q*F,Jt=D-j*F,$=N-q*V,gt=O-j*V,bt=Z-q*Q,Lt=H-j*Q,vt=bt*gt-Lt*$,zt=Mt*Lt-Jt*bt,Ne=$*Jt-gt*Mt;if(i){if(vt<0||zt<0||Ne<0)return null}else if((vt<0||zt<0||Ne<0)&&(vt>0||zt>0||Ne>0))return null;let Ft=vt+zt+Ne;if(Ft===0)return null;let ce=_t*(vt*F+zt*V+Ne*Q);return(Ft>0?ce<0:ce>0)?null:this.at(ce/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$a=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cu=new Xt,ss=new Ar,_a=new Fi,hu=new C,ya=new C,Ma=new C,Sa=new C,uu=new C,du=new C,fu=new C,ba=new yt,wa=new yt,Ea=new yt,mc=new se,Ta=new se,pu=new C,Aa=new C,Pt=class extends ri{constructor(t=new be,e=new $a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ta.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(mc.fromBufferAttribute(a[c],e),o?Ta.addScaledVector(mc,u):Ta.addScaledVector(mc.sub(n),u))}n.add(Ta)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(_a.containsPoint(ss.origin)===!1&&(ss.intersectSphere(_a,hu)===null||ss.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),ss.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,T=y;_<T;_+=3){let M=o.getX(_),v=o.getX(_+1),E=o.getX(_+2);i=Ra(this,g,t,n,c,h,u,M,v,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let S=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=Ra(this,a,t,n,c,h,u,S,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,T=y;_<T;_+=3){let M=_,v=_+1,E=_+2;i=Ra(this,g,t,n,c,h,u,M,v,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let S=m,y=m+1,_=m+2;i=Ra(this,a,t,n,c,h,u,S,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function gp(s,t,e,n,i,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===oi,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Aa);return c<e.near||c>e.far?null:{distance:c,point:Aa.clone(),object:s}}function Ra(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,ya),s.getVertexAttribute("position",l,Ma),s.getVertexAttribute("position",c,Sa);let h=gp(s,t,e,n,ya,Ma,Sa,pu);if(h){let u=new C;wr.getBarycoord(pu,ya,Ma,Sa,u),i&&(s.getVertexAttribute("uv",o,ba),s.getVertexAttribute("uv",l,wa),s.getVertexAttribute("uv",c,Ea),h.uv=new yt().addScaledVector(ba,u.x).addScaledVector(wa,u.y).addScaledVector(Ea,u.z)),r&&(s.getVertexAttribute("uv1",o,ba),s.getVertexAttribute("uv1",l,wa),s.getVertexAttribute("uv1",c,Ea),h.uv1=new yt().addScaledVector(ba,u.x).addScaledVector(wa,u.y).addScaledVector(Ea,u.z)),a&&(s.getVertexAttribute("normal",o,uu),s.getVertexAttribute("normal",l,du),s.getVertexAttribute("normal",c,fu),h.normal=new C().addScaledVector(uu,u.x).addScaledVector(du,u.y).addScaledVector(fu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new C,materialIndex:0};wr.getNormal(ya,Ma,Sa,d.normal),h.face=d,h.barycoord=u}return h}var gn=class extends mn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=fe,h=fe,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ve=class extends It{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new Xt,mu=new Xt,Ca=[],gu=new ai,vp=new Xt,fr=new Pt,pr=new Fi,en=class extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ve(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),gu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),pr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Is),mu.multiplyMatrices(n,Is),fr.matrixWorld=mu,fr.raycast(t,Ca);for(let a=0,o=Ca.length;a<o;a++){let l=Ca[a];l.instanceId=r,l.object=this,e.push(l)}Ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ve(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gn(new Float32Array(i*this.count),i,this.count,js,We));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rs=new Fi,xp=new yt(.5,.5),Pa=new C,cs=class{constructor(t=new qn,e=new qn,n=new qn,i=new qn,r=new qn,a=new qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],x=r[9],m=r[10],g=r[11],S=r[12],y=r[13],_=r[14],T=r[15];if(i[0].setComponents(c-a,p-h,g-f,T-S).normalize(),i[1].setComponents(c+a,p+h,g+f,T+S).normalize(),i[2].setComponents(c+o,p+u,g+x,T+y).normalize(),i[3].setComponents(c-o,p-u,g-x,T-y).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,p-d,g-m,T-_).normalize();else if(i[4].setComponents(c-l,p-d,g-m,T-_).normalize(),e===Ln)i[5].setComponents(c+l,p+d,g+m,T+_).normalize();else if(e===Mr)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=xp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Pa.x=i.normal.x>0?t.max.x:t.min.x,Pa.y=i.normal.y>0?t.max.y:t.min.y,Pa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new Xt,Ja=class s{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new cs),n[i].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new cs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Rr=class extends mn{constructor(t=[],e=Ei,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Nn=class extends mn{constructor(t,e,n=vn,i,r,a,o=fe,l=fe,c,h=ii,u=1){if(h!==ii&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cr=class extends Nn{constructor(t,e=vn,n=Ei,i,r,a=fe,o=fe,l,c=ii){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ws=class s extends be{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,i,a,2),f("x","z","y",1,-1,t,n,-e,i,a,3),f("x","y","z",1,-1,t,e,n,i,r,4),f("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function f(x,m,g,S,y,_,T,M,v,E,P){let R=_/v,D=T/E,F=_/2,N=T/2,O=M/2,V=v+1,Z=E+1,H=0,Q=0,q=new C;for(let j=0;j<Z;j++){let _t=j*D-N;for(let Mt=0;Mt<V;Mt++){let Jt=Mt*R-F;q[x]=Jt*S,q[m]=_t*y,q[g]=O,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(Mt/v),u.push(1-j/E),H+=1}}for(let j=0;j<E;j++)for(let _t=0;_t<v;_t++){let Mt=d+_t+V*j,Jt=d+_t+V*(j+1),$=d+(_t+1)+V*(j+1),gt=d+(_t+1)+V*j;l.push(Mt,Jt,gt),l.push(Jt,$,gt),Q+=6}o.addGroup(p,Q,P),p+=Q,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ir=class s extends be{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],m=n/2,g=0;S(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2));function S(){let _=new C,T=new C,M=0,v=(e-t)/n;for(let E=0;E<=r;E++){let P=[],R=E/r,D=R*(e-t)+t;for(let F=0;F<=i;F++){let N=F/i,O=N*l+o,V=Math.sin(O),Z=Math.cos(O);T.x=D*V,T.y=-R*n+m,T.z=D*Z,u.push(T.x,T.y,T.z),_.set(V,v,Z).normalize(),d.push(_.x,_.y,_.z),p.push(N,1-R),P.push(f++)}x.push(P)}for(let E=0;E<i;E++)for(let P=0;P<r;P++){let R=x[P][E],D=x[P+1][E],F=x[P+1][E+1],N=x[P][E+1];(t>0||P!==0)&&(h.push(R,D,N),M+=3),(e>0||P!==r-1)&&(h.push(D,F,N),M+=3)}c.addGroup(g,M,0),g+=M}function y(_){let T=f,M=new yt,v=new C,E=0,P=_===!0?t:e,R=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),f++;let D=f;for(let F=0;F<=i;F++){let O=F/i*l+o,V=Math.cos(O),Z=Math.sin(O);v.x=P*Z,v.y=m*R,v.z=P*V,u.push(v.x,v.y,v.z),d.push(0,R,0),M.x=V*.5+.5,M.y=Z*.5*R+.5,p.push(M.x,M.y),f++}for(let F=0;F<i;F++){let N=T+F,O=D+F;_===!0?h.push(O,O+1,N):h.push(O+1,O,N),E+=3}c.addGroup(g,E,_===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,p=(a-h)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new yt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],r=[],a=[],o=new C,l=new Xt;for(let p=0;p<=t;p++){let f=p/t;i[p]=this.getTangentAt(f,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Kt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Kt(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Dn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ja=class extends Lr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var xu=new C,_u=new C,gc=new th,vc=new th,xc=new th,qs=class extends Dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(_u.subVectors(i[0],i[1]).add(i[0]),c=_u);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(xu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),gc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,x,m),vc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,x,m),xc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),xc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(gc.calc(l),vc.calc(l),xc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yu(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function _p(s,t){let e=1-s;return e*e*t}function yp(s,t){return 2*(1-s)*s*t}function Mp(s,t){return s*s*t}function vr(s,t,e,n){return _p(s,t)+yp(s,e)+Mp(s,n)}function Sp(s,t){let e=1-s;return e*e*e*t}function bp(s,t){let e=1-s;return 3*e*e*s*t}function wp(s,t){return 3*(1-s)*s*s*t}function Ep(s,t){return s*s*s*t}function xr(s,t,e,n,i){return Sp(s,t)+bp(s,e)+wp(s,n)+Ep(s,i)}var Qa=class extends Dn{constructor(t=new yt,e=new yt,n=new yt,i=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,i.x,r.x,a.x,o.x),xr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends Dn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xr(t,i.x,r.x,a.x,o.x),xr(t,i.y,r.y,a.y,o.y),xr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends Dn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Dn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Dn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,i.x,r.x,a.x),vr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends Dn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(vr(t,i.x,r.x,a.x),vr(t,i.y,r.y,a.y),vr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(yu(o,l.x,c.x,h.x,u.x),yu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new yt().fromArray(i))}return this}},Tp=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:qs,CubicBezierCurve:Qa,CubicBezierCurve3:to,EllipseCurve:Lr,LineCurve:eo,LineCurve3:no,QuadraticBezierCurve:io,QuadraticBezierCurve3:Nr,SplineCurve:so});var hs=class s extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let S=g*d-a;for(let y=0;y<c;y++){let _=y*u-r;f.push(_,-S,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let y=S+c*g,_=S+c*(g+1),T=S+1+c*(g+1),M=S+1+c*g;p.push(y,_,M),p.push(_,T,M)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var us=class s extends be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let S=[],y=g/n,_=a+y*o,T=t*Math.cos(_),M=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let P=E/e,R=i+P*r;u.x=-M*Math.cos(R),u.y=T,u.z=M*Math.sin(R),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+v,1-y),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let y=h[g][S+1],_=h[g][S],T=h[g+1][S],M=h[g+1][S+1];(g!==0||a>0)&&p.push(y,_,M),(g!==n-1||l<Math.PI)&&p.push(_,T,M)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class s extends be{constructor(t=new Nr(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new yt,h=new C,u=[],d=[],p=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(p,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),S(),g()}function m(y){h=t.getPointAt(y/e,h);let _=a.normals[y],T=a.binormals[y];for(let M=0;M<=i;M++){let v=M/i*Math.PI*2,E=Math.sin(v),P=-Math.cos(v);l.x=P*_.x+E*T.x,l.y=P*_.y+E*T.y,l.z=P*_.z+E*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){let T=(i+1)*(y-1)+(_-1),M=(i+1)*y+(_-1),v=(i+1)*y+_,E=(i+1)*(y-1)+_;f.push(T,M,E),f.push(M,v,E)}}function S(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Tp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ps(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Mu(i))i.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Mu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function nn(s){let t={};for(let e=0;e<s.length;e++){let n=ps(s[e]);for(let i in n)t[i]=n[i]}return t}function Mu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ap(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var cd={clone:ps,merge:nn},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new se().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oi=class extends Vt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ro=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ia(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Bi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends Bi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,o=2*e-n;break;case Sc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:a=t,l=2*n-e;break;case Sc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(i-e),x=f*f,m=x*f,g=-d*m+2*d*x-d*f,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*x+.5*f,_=p*m-p*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+S*a[c+T]+y*a[l+T]+_*a[u+T];return r}},lo=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},co=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ho=class extends Bi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-e)/(i-e),x=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*f;return r}let d=o*2,p=t-1;for(let f=0;f!==o;++f){let x=a[c+f],m=a[l+f],g=p*d+f*2,S=u[g],y=u[g+1],_=t*d+f*2,T=h[_],M=h[_+1],v=Ip(n,e,S,T,i);r[f]=hd(v,x,y,M,m)}return r}};function hd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Pp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Ip(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=hd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Pp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ia(t.settings)&&(n.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case qa:e=this.InterpolantFactoryMethodLinear;break;case Ua:e=this.InterpolantFactoryMethodSmooth;break;case _c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ia(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ia(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Of(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ia(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Su(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function bu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=qa;var ki=class extends wn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=_r;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends wn{constructor(t,e,n,i){super(t,e,n,i)}};uo.prototype.ValueTypeName="color";var fo=class extends wn{constructor(t,e,n,i){super(t,e,n,i)}};fo.prototype.ValueTypeName="number";var po=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ur=class extends wn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends wn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=_r;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends wn{constructor(t,e,n,i){super(t,e,n,i)}};mo.prototype.ValueTypeName="vector";var go=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new go,vo=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=new C,Na=new cn,ti=new C,bi=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(La,Na,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(La,Na,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Na,ti.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ni=new C,wu=new yt,Eu=new yt,tn=class extends bi{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Eu),e.subVectors(Eu,wu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xs=class extends bi{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var hn=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Fr=class extends Za{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Ns=-90,Ds=1,Ys=class extends ri{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(Ns,Ds,t,e);i.layers=this.layers,this.add(i);let r=new tn(Ns,Ds,t,e);r.layers=this.layers,this.add(r);let a=new tn(Ns,Ds,t,e);a.layers=this.layers,this.add(a);let o=new tn(Ns,Ds,t,e);o.layers=this.layers,this.add(o);let l=new tn(Ns,Ds,t,e);l.layers=this.layers,this.add(l);let c=new tn(Ns,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},xo=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",Lp=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Np="[^"+nh.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",ih),Up=/(WCOD+)?/.source.replace("WCOD",Np),Fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),Bp=new RegExp("^"+Dp+Up+Fp+Op+"$"),kp=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],bc=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(t){let e=Bp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);kp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(e.objectIndex)||Da.includes(i)||Da.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=bc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rx=new Float32Array(1);var Tu=new Xt,Or=class{constructor(t,e,n=0,i=1/0){this.ray=new Ar(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Nt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,n=[]){return wc(t,this,n,e),n.sort(Au),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)wc(t[i],this,n,e);return n.sort(Au),n}};function Au(s,t){return s.distance-t.distance}function wc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)wc(r[a],t,e,!0)}}var Ec=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function sh(s,t,e,n){let i=Hp(n);switch(e){case Wc:return s*t;case js:return s*t/i.components*i.byteLength;case bo:return s*t/i.components*i.byteLength;case hi:return s*t*2/i.components*i.byteLength;case wo:return s*t*2/i.components*i.byteLength;case qc:return s*t*3/i.components*i.byteLength;case Ae:return s*t*4/i.components*i.byteLength;case Eo:return s*t*4/i.components*i.byteLength;case zr:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Co:return Math.max(s,16)*Math.max(t,8)/4;case To:case Ro:return Math.max(s,8)*Math.max(t,8)/2;case Po:case Io:case No:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Xr:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case $o:case Jo:case jo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Qo:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yr:case el:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hp(s){switch(s){case Pe:case Hc:return{byteLength:1,components:1};case Js:case Gc:case un:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case vn:case yo:case We:return{byteLength:4,components:1};case zc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function zp(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let p=0;for(let f=1;f<d.length;f++){let x=d[p],m=d[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,x=d.length;f<x;f++){let m=d[f];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,$p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jp=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ANISOTROPY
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Hm=`uniform sampler2D dfgLUT;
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
}`,Gm=`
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n0=`#if defined( USE_MORPHCOLORS )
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
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`#ifdef USE_MORPHTARGETS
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
#endif`,r0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform float backgroundBlurriness;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,cg=`#define NORMAL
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
}`,hg=`#define PHONG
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
}`,ug=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,pg=`#define TOON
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
}`,mg=`#define TOON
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
}`,gg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Vp,alphahash_pars_fragment:Wp,alphamap_fragment:qp,alphamap_pars_fragment:Xp,alphatest_fragment:Yp,alphatest_pars_fragment:Kp,aomap_fragment:Zp,aomap_pars_fragment:$p,batching_pars_vertex:Jp,batching_vertex:jp,begin_vertex:Qp,beginnormal_vertex:tm,bsdfs:em,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:am,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:dm,defaultnormal_vertex:fm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:vm,colorspace_fragment:xm,colorspace_pars_fragment:_m,envmap_fragment:ym,envmap_common_pars_fragment:Mm,envmap_pars_fragment:Sm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:wm,fog_vertex:Em,fog_pars_vertex:Tm,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Lm,lights_pars_begin:Nm,lights_toon_fragment:Um,lights_toon_pars_fragment:Fm,lights_phong_fragment:Om,lights_phong_pars_fragment:Bm,lights_physical_fragment:km,lights_physical_pars_fragment:Hm,lights_fragment_begin:Gm,lights_fragment_maps:zm,lights_fragment_end:Vm,lightprobes_pars_fragment:Wm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:Km,map_fragment:Zm,map_pars_fragment:$m,map_particle_fragment:Jm,map_particle_pars_fragment:jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:t0,morphinstance_vertex:e0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:s0,morphtarget_vertex:r0,normal_fragment_begin:a0,normal_fragment_maps:o0,normal_pars_fragment:l0,normal_pars_vertex:c0,normal_vertex:h0,normalmap_pars_fragment:u0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:v0,premultiplied_alpha_fragment:x0,project_vertex:_0,dithering_fragment:y0,dithering_pars_fragment:M0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:E0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:R0,skinning_pars_vertex:C0,skinning_vertex:P0,skinnormal_vertex:I0,specularmap_fragment:L0,specularmap_pars_fragment:N0,tonemapping_fragment:D0,tonemapping_pars_fragment:U0,transmission_fragment:F0,transmission_pars_fragment:O0,uv_pars_fragment:B0,uv_pars_vertex:k0,uv_vertex:H0,worldpos_vertex:G0,background_vert:z0,background_frag:V0,backgroundCube_vert:W0,backgroundCube_frag:q0,cube_vert:X0,cube_frag:Y0,depth_vert:K0,depth_frag:Z0,distance_vert:$0,distance_frag:J0,equirect_vert:j0,equirect_frag:Q0,linedashed_vert:tg,linedashed_frag:eg,meshbasic_vert:ng,meshbasic_frag:ig,meshlambert_vert:sg,meshlambert_frag:rg,meshmatcap_vert:ag,meshmatcap_frag:og,meshnormal_vert:lg,meshnormal_frag:cg,meshphong_vert:hg,meshphong_frag:ug,meshphysical_vert:dg,meshphysical_frag:fg,meshtoon_vert:pg,meshtoon_frag:mg,points_vert:gg,points_frag:vg,shadow_vert:xg,shadow_frag:_g,sprite_vert:yg,sprite_frag:Mg},Jr=class extends Se{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ws(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ds});r.uniforms.tEquirect.value=e;let a=new Pt(i,r),o=e.minFilter;return e.minFilter===Xn&&(e.minFilter=ue),new Ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},rl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new Pt(new Ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ei||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function al(s,t,e){return new Jr(s,{minFilter:Xn,generateMipmaps:t,type:un,colorSpace:as,depthBuffer:e})}function tr(s,t,e){return new Vt({name:s,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Ye,blending:ds,depthTest:!1,depthWrite:!1})}function dd(s){return tr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fd(s){return tr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Sg=256,pd=256,bg=512,oh=class{constructor(t){this._cubeMapGenerator=new rl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Kr(6/r),16),Sg),o=Math.min(2*a,pd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=al(a,!1,!1),n.texture.minFilter=ue);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ei||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Kr(i),pd),bg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=al(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wg(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},di={basic:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:nn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:nn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:nn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:nn([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:nn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:nn([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:nn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:nn([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:nn([mt.common,mt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:nn([mt.lights,mt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};di.physical={uniforms:nn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var il={r:0,b:0,g:0},Eg=new Xt,Dd=new Ht;Dd.set(-1,0,0,0,1,0,0,0,1);function Tg(s,t,e,n,i,r){let a=new Ut(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function x(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Ei||v===zi||v===Hr||v===Gr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,v=p.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(T,v));let E=T.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==E){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;f===null&&(f=new oh(s)),v.renderTarget=f.fromTexture(M,E,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function g(T){let M=!1,v=x(T);v===null?y(a,o):v&&v.isColor&&(y(v,1),M=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(T,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new Pt(new Ws(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:ps(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dd),c.material.toneMapped=ee.getTransfer(v.colorSpace)!==le,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Pt(new hs(2,2),new Vt({name:"BackgroundMaterial",uniforms:ps(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ee.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,M){T.getRGB(il,eh(s)),e.buffers.color.setClear(il.r,il.g,il.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:g,addToRenderList:S,dispose:_}}function Ag(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(D,F,N,O,V){let Z=!1,H=u(D,O,N,F);r!==H&&(r=H,c(r.object)),Z=p(D,O,N,V),Z&&f(D,O,N,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,_(D,F,N,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,F,N,O){let V=O.wireframe===!0,Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);let H=D.isInstancedMesh===!0?D.id:0,Q=Z[H];Q===void 0&&(Q={},Z[H]=Q);let q=Q[N.id];q===void 0&&(q={},Q[N.id]=q);let j=q[V];return j===void 0&&(j=d(l()),q[V]=j),j}function d(D){let F=[],N=[],O=[];for(let V=0;V<e;V++)F[V]=0,N[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:O,object:D,attributes:{},index:null}}function p(D,F,N,O){let V=r.attributes,Z=F.attributes,H=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let _t=V[q],Mt=Z[q];if(Mt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(Mt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(Mt=D.instanceColor)),_t===void 0||_t.attribute!==Mt||Mt&&_t.data!==Mt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function f(D,F,N,O){let V={},Z=F.attributes,H=0,Q=N.getAttributes();for(let q in Q)if(Q[q].location>=0){let _t=Z[q];_t===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(_t=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(_t=D.instanceColor));let Mt={};Mt.attribute=_t,_t&&_t.data&&(Mt.data=_t.data),V[q]=Mt,H++}r.attributes=V,r.attributesNum=H,r.index=O}function x(){let D=r.newAttributes;for(let F=0,N=D.length;F<N;F++)D[F]=0}function m(D){g(D,0)}function g(D,F){let N=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;N[D]=1,O[D]===0&&(s.enableVertexAttribArray(D),O[D]=1),V[D]!==F&&(s.vertexAttribDivisor(D,F),V[D]=F)}function S(){let D=r.newAttributes,F=r.enabledAttributes;for(let N=0,O=F.length;N<O;N++)F[N]!==D[N]&&(s.disableVertexAttribArray(N),F[N]=0)}function y(D,F,N,O,V,Z,H){H===!0?s.vertexAttribIPointer(D,F,N,V,Z):s.vertexAttribPointer(D,F,N,O,V,Z)}function _(D,F,N,O){x();let V=O.attributes,Z=N.getAttributes(),H=F.defaultAttributeValues;for(let Q in Z){let q=Z[Q];if(q.location>=0){let j=V[Q];if(j===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let _t=j.normalized,Mt=j.itemSize,Jt=t.get(j);if(Jt===void 0)continue;let $=Jt.buffer,gt=Jt.type,bt=Jt.bytesPerElement,Lt=gt===s.INT||gt===s.UNSIGNED_INT||j.gpuType===yo;if(j.isInterleavedBufferAttribute){let vt=j.data,zt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Ne=j.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ft=0;Ft<q.locationSize;Ft++)g(q.location+Ft,vt.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ft=0;Ft<q.locationSize;Ft++)m(q.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Ft=0;Ft<q.locationSize;Ft++)y(q.location+Ft,Mt/q.locationSize,gt,_t,zt*bt,(Ne+Mt/q.locationSize*Ft)*bt,Lt)}else{if(j.isInstancedBufferAttribute){for(let vt=0;vt<q.locationSize;vt++)g(q.location+vt,j.meshPerAttribute);D.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<q.locationSize;vt++)m(q.location+vt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let vt=0;vt<q.locationSize;vt++)y(q.location+vt,Mt/q.locationSize,gt,_t,Mt*bt,Mt/q.locationSize*vt*bt,Lt)}}else if(H!==void 0){let _t=H[Q];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(q.location,_t);break;case 3:s.vertexAttrib3fv(q.location,_t);break;case 4:s.vertexAttrib4fv(q.location,_t);break;default:s.vertexAttrib1fv(q.location,_t)}}}}S()}function T(){P();for(let D in n){let F=n[D];for(let N in F){let O=F[N];for(let V in O){let Z=O[V];for(let H in Z)h(Z[H].object),delete Z[H];delete O[V]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let N in F){let O=F[N];for(let V in O){let Z=O[V];for(let H in Z)h(Z[H].object),delete Z[H];delete O[V]}}delete n[D.id]}function v(D){for(let F in n){let N=n[F];for(let O in N){let V=N[O];if(V[D.id]===void 0)continue;let Z=V[D.id];for(let H in Z)h(Z[H].object),delete Z[H];delete V[D.id]}}}function E(D){for(let F in n){let N=n[F],O=D.isInstancedMesh===!0?D.id:0,V=N[O];if(V!==void 0){for(let Z in V){let H=V[Z];for(let Q in H)h(H[Q].object),delete H[Q];delete V[Z]}delete N[O],Object.keys(N).length===0&&delete n[F]}}}function P(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Rg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Cg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==Ae&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Pe&&v!==We&&!E&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:M}}function Pg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new qn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||f===null||f.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,y=S*4,_=g.clippingState||null;l.value=_,_=h(f,d,y,p);for(let T=0;T!==y;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=p;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(S,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var md=256,Ig=3,Lg=20,Ud=256,Fd=16,Ng=3,Dg=new C,Ug=new Ut,ol=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Dg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ug));let m=new Ys(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(md,Kr(t))}_fromTexture(t,e){t.mapping===Ei||t.mapping===zi?this._setSize(t.image.length===0?md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=al(t,!1,!1),n=Math.log2(t)-Ig;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=al(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fg(),this._integrationMaterial=Og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fd);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ng)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ud*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Bg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Fg(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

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
	`)}function Og(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fd}},`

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
	`)}function Bg(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lg}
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
	`)}function kg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Hr||p===Gr)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Jr(f.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Hr||p===Gr,x=p===Ei||p===zi;if(f||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ol(s)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return f&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new ol(s)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Hr?d.mapping=Ei:p===Gr&&(d.mapping=zi),d}function l(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Hg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ni("WebGLRenderer: "+n+" extension not supported."),i}}}function Gg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(f=>delete i[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let S=x!==null?x.count:m.count-1,y=m.count>=65535?Tr:Er,_=new y(Math.ceil(S/3)*6,1),T=_.array;if(x!==null){let v=x.array;g=x.version;for(let E=0,P=0;E<S;E+=3){let R=v[E+0],D=v[E+1],F=v[E+2];T[P++]=R,T[P++]=D,T[P++]=D,T[P++]=F,T[P++]=F,T[P++]=R}}else{g=m.version;for(let v=0,E=0;v<S;v+=3){let P=v+0,R=v+1,D=v+2;T[E++]=P,T[E++]=R,T[E++]=R,T[E++]=D,T[E++]=D,T[E++]=P}}_.version=g;let M=r.get(f);M&&t.remove(M),r.set(f,_)}function d(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in i){let x=i[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function zg(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Vg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Wg(s,t,e){let n=new WeakMap,i=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],y=0;p===!0&&(y=1),f===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*u),v=new os(M,_,T,u);v.type=We,v.needsUpdate=!0;let E=y*4;for(let R=0;R<u;R++){let D=m[R],F=g[R],N=S[R],O=_*T*4*R;for(let V=0;V<D.count;V++){let Z=V*E;p===!0&&(i.fromBufferAttribute(D,V),M[O+Z+0]=i.x,M[O+Z+1]=i.y,M[O+Z+2]=i.z,M[O+Z+3]=0),f===!0&&(i.fromBufferAttribute(F,V),M[O+Z+4]=i.x,M[O+Z+5]=i.y,M[O+Z+6]=i.z,M[O+Z+7]=0),x===!0&&(i.fromBufferAttribute(N,V),M[O+Z+8]=i.x,M[O+Z+9]=i.y,M[O+Z+10]=i.z,M[O+Z+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new yt(_,T)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function qg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Xg={[Ic]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Dc]:"ACES_FILMIC_TONE_MAPPING",[Fc]:"AGX_TONE_MAPPING",[Oc]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};function Yg(s,t,e,n,i,r){let a=new Se(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let u=new Oi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pt(h,u),p=new Xs(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,S=null,y=[],_=!1,T=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let E=0;E<y.length;E++){let P=y[E];P.setSize&&P.setSize(M,v)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;let v=a.width,E=a.height;y.length>0&&o===null&&(o=new Se(v,E,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new Se(v,E,{type:un,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&y.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Nn(v,E),r===!0&&(c.format=ci,c.type=fs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<y.length;R++){let D=y[R];D.setSize&&D.setSize(v,E),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,v){if(m||M.toneMapping===Un&&y.length===0)return!1;if(S=v,v!==null){let E=v.width,P=v.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return _===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Un,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),E=(v-T)/1e3;T=v;let P=a,R=o;for(let D=0;D<y.length;D++){let F=y[D];F.enabled!==!1&&(F.render(M,R,P,E),F.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(f!==M.outputColorSpace||x!==M.toneMapping){f=M.outputColorSpace,x=M.toneMapping,u.defines={},ee.getTransfer(f)===le&&(u.defines.SRGB_TRANSFER="");let D=Xg[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(S),M.render(d,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Od=new mn,Bd=new Nn(1,1),kd=new Cr(1),Hd=new os,Gd=new Ka,zd=new Rr,gd=[],vd=[],xd=new Float32Array(16),_d=new Float32Array(9),yd=new Float32Array(4);function er(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=gd[i];if(r===void 0&&(r=new Float32Array(i),gd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function He(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function cl(s,t){let e=vd[t];e===void 0&&(e=new Int32Array(t),vd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Kg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function jg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;yd.set(n),s.uniformMatrix2fv(this.addr,!1,yd),Ge(e,n)}}function Qg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;_d.set(n),s.uniformMatrix3fv(this.addr,!1,_d),Ge(e,n)}}function tv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;xd.set(n),s.uniformMatrix4fv(this.addr,!1,xd),Ge(e,n)}}function ev(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function nv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function iv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function sv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function rv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function ov(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function lv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function hl(s){return s.version===0&&(s.compareFunction=Zc,s.needsUpdate=!0),s}function cv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hl(Bd):r=Od,e.setTexture2D(t||r,i)}function hv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Gd,i)}function uv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hl(kd):r=zd,e.setTextureCube(t||r,i)}function dv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hd,i)}function fv(s){switch(s){case 5126:return Kg;case 35664:return Zg;case 35665:return $g;case 35666:return Jg;case 35674:return jg;case 35675:return Qg;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}function pv(s,t){s.uniform1fv(this.addr,t)}function mv(s,t){let e=er(t,this.size,2);s.uniform2fv(this.addr,e)}function gv(s,t){let e=er(t,this.size,3);s.uniform3fv(this.addr,e)}function vv(s,t){let e=er(t,this.size,4);s.uniform4fv(this.addr,e)}function xv(s,t){let e=er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _v(s,t){let e=er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function yv(s,t){let e=er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Mv(s,t){s.uniform1iv(this.addr,t)}function Sv(s,t){s.uniform2iv(this.addr,t)}function bv(s,t){s.uniform3iv(this.addr,t)}function wv(s,t){s.uniform4iv(this.addr,t)}function Ev(s,t){s.uniform1uiv(this.addr,t)}function Tv(s,t){s.uniform2uiv(this.addr,t)}function Av(s,t){s.uniform3uiv(this.addr,t)}function Rv(s,t){s.uniform4uiv(this.addr,t)}function Cv(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=hl(Bd):a=Od;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Pv(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Gd,r[a])}function Iv(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=hl(kd):a=zd;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function Lv(s,t,e){let n=this.cache,i=t.length,r=cl(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Hd,r[a])}function Nv(s){switch(s){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return vv;case 35674:return xv;case 35675:return _v;case 35676:return yv;case 5124:case 35670:return Mv;case 35667:case 35671:return Sv;case 35668:case 35672:return bv;case 35669:case 35673:return wv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}var lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fv(e.type)}},ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nv(e.type)}},hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function Md(s,t){s.seq.push(t),s.map[t.id]=t}function Dv(s,t,e){let n=s.name,i=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),a=rh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Md(e,c===void 0?new lh(o,s,t):new ch(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new hh(o),Md(e,u)),e=u}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Dv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Sd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Uv=37297,Fv=0;function Ov(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bd=new Ht;function Bv(s){ee._getMatrix(bd,ee.workingColorSpace,s);let t=`mat3( ${bd.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case yr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function wd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ov(s.getShaderSource(t),o)}else return r}function kv(s,t){let e=Bv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hv={[Ic]:"Linear",[Lc]:"Reinhard",[Nc]:"Cineon",[Dc]:"ACESFilmic",[Fc]:"AgX",[Oc]:"Neutral",[Uc]:"Custom"};function Gv(s,t){let e=Hv[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sl=new C;function zv(){ee.getLuminanceCoefficients(sl);let s=sl.x.toFixed(4),t=sl.y.toFixed(4),e=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function Wv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function $r(s){return s!==""}function Ed(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Td(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(s){return s.replace(Xv,Yv)}function Yv(s,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uh(e)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(s){return s.replace(Kv,Zv)}function Zv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var $v={[Br]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function Jv(s){return $v[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jv={[zi]:"ENVMAP_MODE_REFRACTION"};function Qv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":jv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var t1={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function e1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":t1[s.combine]||"ENVMAP_BLENDING_NONE"}function n1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qv(e),u=e1(e),d=Vv(e),p=Wv(r),f=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($r).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter($r).join(`
`),m.length>0&&(m+=`
`)):(x=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),m=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Un?Gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,kv("linearToOutputTexel",e.outputColorSpace),zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),a=uh(a),a=Ed(a,e),a=Td(a,e),o=uh(o),o=Ed(o,e),o=Td(o,e),a=Ad(a),o=Ad(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===$t?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$t?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+x+a,y=g+m+o,_=Sd(i,i.VERTEX_SHADER,S),T=Sd(i,i.FRAGMENT_SHADER,y);i.attachShader(f,_),i.attachShader(f,T),e.index0AttributeName!==void 0?i.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(f,0,"position"),i.linkProgram(f);function M(R){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(f)||"",F=i.getShaderInfoLog(_)||"",N=i.getShaderInfoLog(T)||"",O=D.trim(),V=F.trim(),Z=N.trim(),H=!0,Q=!0;if(i.getProgramParameter(f,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,f,_,T);else{let q=wd(i,_,"vertex"),j=wd(i,T,"fragment");Nt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(f,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+q+`
`+j)}else O!==""?Dt("WebGLProgram: Program Info Log:",O):(V===""||Z==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:V,prefix:x},fragmentShader:{log:Z,prefix:m}})}i.deleteShader(_),i.deleteShader(T),v=new Qs(i,f),E=qv(i,f)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(f,Uv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=T,this}var i1=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fh(t),e.set(t,n)),n}},fh=class{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}};function s1(s){return s===hi||s===Xr||s===Yr}function r1(s,t,e,n,i,r){let a=new Gs,o=new dh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,E,P,R,D,F){let N=R.fog,O=D.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||V,Z),Q=d[v.type],q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Dt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_t=j!==void 0?j.length:0,Mt=0;O.morphAttributes.position!==void 0&&(Mt=1),O.morphAttributes.normal!==void 0&&(Mt=2),O.morphAttributes.color!==void 0&&(Mt=3);let Jt,$,gt,bt;if(Q){let pt=di[Q];Jt=pt.vertexShader,$=pt.fragmentShader}else{Jt=v.vertexShader,$=v.fragmentShader;let pt=o.getVertexShaderStage(v),qt=o.getFragmentShaderStage(v);o.update(v,pt,qt),gt=pt.id,bt=qt.id}let Lt=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),zt=D.isInstancedMesh===!0,Ne=D.isBatchedMesh===!0,Ft=!!v.map,ce=!!v.matcap,ge=!!H,Qt=ge&&H.isPMREMTexture===!0,qe=!!v.aoMap,Ee=!!v.lightMap,An=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,Bn=!!v.displacementMap,Xe=!!v.emissiveMap,yn=!!v.metalnessMap,Rn=!!v.roughnessMap,Cn=v.anisotropy>0,U=v.clearcoat>0,Pn=v.diffuseRoughness>0,xe=v.dispersion>0,_e=v.retroreflectivity>0,lt=v.iridescence>0,Oe=v.sheen>0,Ot=v.transmission>0,Gt=Cn&&!!v.anisotropyMap,A=U&&!!v.clearcoatMap,b=U&&!!v.clearcoatNormalMap,B=U&&!!v.clearcoatRoughnessMap,et=Pn&&!!v.diffuseRoughnessMap,J=lt&&!!v.iridescenceMap,at=lt&&!!v.iridescenceThicknessMap,ct=Oe&&!!v.sheenColorMap,Y=Oe&&!!v.sheenRoughnessMap,K=!!v.specularMap,ot=!!v.specularColorMap,St=!!v.specularIntensityMap,I=Ot&&!!v.transmissionMap,X=Ot&&!!v.thicknessMap,nt=!!v.gradientMap,st=!!v.alphaMap,dt=v.alphaTest>0,ft=!!v.alphaHash,Bt=!!v.extensions,it=Un;v.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=s.toneMapping);let Wt=Qt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Rt={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Jt,fragmentShader:$,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Ne,batchingColor:Ne&&D._colorsTexture!==null,instancing:zt,instancingColor:zt&&D.instanceColor!==null,instancingMorph:zt&&D.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ft,matcap:ce,envMap:ge,envMapMode:ge&&H.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Wt.length-1:null,envMapSize:Qt?Wt[0].width:null,aoMap:qe,lightMap:Ee,bumpMap:An,normalMap:ve,displacementMap:Bn,emissiveMap:Xe,normalMapObjectSpace:ve&&v.normalMapType===Ju,normalMapTangentSpace:ve&&v.normalMapType===Xc,packedNormalMap:ve&&v.normalMapType===Xc&&s1(v.normalMap.format),metalnessMap:yn,roughnessMap:Rn,anisotropy:Cn,anisotropyMap:Gt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Pn,diffuseRoughnessMap:et,dispersion:xe,retroreflection:_e,iridescence:lt,iridescenceMap:J,iridescenceThicknessMap:at,sheen:Oe,sheenColorMap:ct,sheenRoughnessMap:Y,specularMap:K,specularColorMap:ot,specularIntensityMap:St,transmission:Ot,transmissionMap:I,thicknessMap:X,gradientMap:nt,opaque:v.transparent===!1&&v.blending===Zs&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:ft,combine:v.combine,mapUv:Ft&&p(v.map.channel),aoMapUv:qe&&p(v.aoMap.channel),lightMapUv:Ee&&p(v.lightMap.channel),bumpMapUv:An&&p(v.bumpMap.channel),normalMapUv:ve&&p(v.normalMap.channel),displacementMapUv:Bn&&p(v.displacementMap.channel),emissiveMapUv:Xe&&p(v.emissiveMap.channel),metalnessMapUv:yn&&p(v.metalnessMap.channel),roughnessMapUv:Rn&&p(v.roughnessMap.channel),anisotropyMapUv:Gt&&p(v.anisotropyMap.channel),clearcoatMapUv:A&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(v.sheenRoughnessMap.channel),specularMapUv:K&&p(v.specularMap.channel),specularColorMapUv:ot&&p(v.specularColorMap.channel),specularIntensityMapUv:St&&p(v.specularIntensityMap.channel),transmissionMapUv:I&&p(v.transmissionMap.channel),thicknessMapUv:X&&p(v.thicknessMap.channel),alphaMapUv:st&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ve||Cn),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(Ft||st),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Mt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Ft&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:Xe&&v.emissiveMap.isVideoTexture===!0&&ee.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===we,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Bt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&v.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){let E=d[v.type],P;if(E){let R=di[E];P=cd.clone(R.uniforms)}else P=v.uniforms;return P}function y(v,E){let P=h.get(E);return P!==void 0?++P.usedTimes:(P=new n1(s,E,v,i),c.push(P),h.set(E,P)),P}function _(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function M(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:S,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:M}}function a1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function o1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Cd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,x,m,g){let S=s[t];return S===void 0?(S={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=S):(S.id=d.id,S.object=d,S.geometry=p,S.material=f,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=m,S.group=g),t++,S}function l(d,p,f,x,m,g,S){S.reversedDepth===!0&&(m=-m);let y=o(d,p,f,x,m,g);f.transmission>0?n.push(y):f.transparent===!0?i.push(y):e.push(y)}function c(d,p,f,x,m,g){let S=o(d,p,f,x,m,g);f.transmission>0?n.unshift(S):f.transparent===!0?i.unshift(S):e.unshift(S)}function h(d,p){e.length>1&&e.sort(d||o1),n.length>1&&n.sort(p||Cd),i.length>1&&i.sort(p||Cd)}function u(){for(let d=t,p=s.length;d<p;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function l1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Pd,s.set(n,[a])):i>=r.length?(a=new Pd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function c1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Ut};break;case"SpotLight":e={position:new C,direction:new C,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function h1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var u1=0;function d1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function f1(s){let t=new c1,e=h1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new C,r=new Xt,a=new Xt;function o(c){let h=0,u=0,d=0,p=0,f=0,x=0,m=0,g=0,S=0,y=0,_=0,T=0,M=0,v=0,E=0,P=0;c.sort(d1);for(let D=0,F=c.length;D<F;D++){let N=c[D],O=N.color,V=N.intensity,Z=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===hi?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=O.r*V,u+=O.g*V,d+=O.b*V;else if(N.isSunLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,j=e.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[f]=j,n.sunShadowMap[f]=H;let _t=q.getViewportCount();for(let Mt=0;Mt<_t;Mt++)n.sunShadowMatrix[x+Mt]=q.getMatrix(Mt),n.sunShadowCascade[x+Mt]=q._cascadeData[Mt];x+=_t,f++}n.sun[p]=Q,p++}else if(N.isDirectionalLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,j=e.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=Q,m++}else if(N.isSpotLight){let Q=t.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(O).multiplyScalar(V),Q.distance=Z,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[S]=Q;let q=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,q.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[S]=q.matrix,N.castShadow){let j=e.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=H,v++}S++}else if(N.isRectAreaLight){let Q=t.get(N);Q.color.copy(O).multiplyScalar(V),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=Q,y++}else if(N.isPointLight){let Q=t.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let q=N.shadow,j=e.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=N.shadow.matrix,M++}n.point[g]=Q,g++}else if(N.isHemisphereLight){let Q=t.get(N);Q.skyColor.copy(N.color).multiplyScalar(V),Q.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[_]=Q,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==S||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==f||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,R.sunLength=p,R.directionalLength=m,R.pointLength=g,R.spotLength=S,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=f,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=E,n.version=u1++)}function l(c,h){let u=0,d=0,p=0,f=0,x=0,m=0,g=h.matrixWorldInverse;for(let S=0,y=c.length;S<y;S++){let _=c[S];if(_.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),d++}else if(_.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Id(s){let t=new f1(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function p1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Id(s),t.set(i,[o])):r>=a.length?(o=new Id(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var m1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g1=`uniform sampler2D shadow_pass;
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
}`,v1=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],x1=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Ld=new Xt,Zr=new C,ah=new C;function _1(s,t,e){let n=new cs,i=new yt,r=new yt,a=new se,o=new ro,l=new ao,c={},h=e.maxTextureSize,u={[oi]:Ye,[Ye]:oi,[we]:we},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:m1,fragmentShader:g1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new be;f.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let g=this.type;this.render=function(M,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Pu&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ds),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=g!==this.type;N&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=M.length;O<V;O++){let Z=M[O],H=Z.shadow;if(H===void 0){Dt("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let Q=H.getFrameExtents();i.multiply(Q),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,H.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ks){if(Z.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Se(i.x,i.y,{format:hi,type:un,minFilter:ue,magFilter:ue,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new Nn(i.x,i.y,We),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=ii,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fe,H.map.depthTexture.magFilter=fe}else Z.isPointLight?(H.map=new Jr(i.x),H.map.depthTexture=new Cr(i.x,vn)):(H.map=new Se(i.x,i.y),H.map.depthTexture=new Nn(i.x,i.y,vn)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=ii,this.type===Br?(H.map.depthTexture.compareFunction=q?Kc:Yc,H.map.depthTexture.minFilter=ue,H.map.depthTexture.magFilter=ue):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fe,H.map.depthTexture.magFilter=fe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,E);let _t=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let Mt=0;Mt<j;Mt++){let Jt=H.getCamera(Mt);if(Z.isPointLight){let $=H.camera,gt=H.matrix,bt=Z.distance||$.far;bt!==$.far&&($.far=bt,$.updateProjectionMatrix()),Zr.setFromMatrixPosition(Z.matrixWorld),$.position.copy(Zr),ah.copy($.position),ah.add(v1[Mt]),$.up.copy(x1[Mt]),$.lookAt(ah),$.updateMatrixWorld(),gt.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Ld.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ld,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Mt),s.clear();else{Mt===0&&(s.setRenderTarget(H.map),s.clear());let $=H.getViewport(Mt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}n=H.getFrustum(Mt),_(v,E,Jt,Z,_t,this.type)}H.isPointLightShadow!==!0&&this.type===Ks&&S(H,E),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,R,D)};function S(M,v){let E=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Se(i.x,i.y,{format:hi,type:un}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(v,null,E,d,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(v,null,E,p,x,null)}function y(M,v,E,P){let R=null,D=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=R.uuid,N=v.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let V=O[N];V===void 0&&(V=R.clone(),O[N]=V,v.addEventListener("dispose",T)),R=V}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Ks?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=E}return R}function _(M,v,E,P,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ks)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let O=t.update(M),V=M.material;if(Array.isArray(V)){let Z=O.groups;for(let H=0,Q=Z.length;H<Q;H++){let q=Z[H],j=V[q.materialIndex];if(j&&j.visible){let _t=y(M,j,P,D);M.onBeforeShadow(s,M,v,E,O,_t,q),s.renderBufferDirect(E,null,O,_t,M,q),M.onAfterShadow(s,M,v,E,O,_t,q)}}}else if(V.visible){let Z=y(M,V,P,D);M.onBeforeShadow(s,M,v,E,O,Z,null),s.renderBufferDirect(E,null,O,Z,M,null),M.onAfterShadow(s,M,v,E,O,Z,null)}}let N=M.children;for(let O=0,V=N.length;O<V;O++)_(N[O],v,E,P,R,D)}function T(M){M.target.removeEventListener("dispose",T);for(let E in c){let P=c[E],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function y1(s,t){function e(){let I=!1,X=new se,nt=null,st=new se(0,0,0,0);return{setMask:function(dt){nt!==dt&&!I&&(s.colorMask(dt,dt,dt,dt),nt=dt)},setLocked:function(dt){I=dt},setClear:function(dt,ft,Bt,it,Wt){Wt===!0&&(dt*=it,ft*=it,Bt*=it),X.set(dt,ft,Bt,it),st.equals(X)===!1&&(s.clearColor(dt,ft,Bt,it),st.copy(X))},reset:function(){I=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let I=!1,X=!1,nt=null,st=null,dt=null;return{setReversed:function(ft){if(X!==ft){let Bt=t.get("EXT_clip_control");ft?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),X=ft;let it=dt;dt=null,this.setClear(it)}},getReversed:function(){return X},setTest:function(ft){ft?vt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(ft){nt!==ft&&!I&&(s.depthMask(ft),nt=ft)},setFunc:function(ft){if(X&&(ft=od[ft]),st!==ft){switch(ft){case Oa:s.depthFunc(s.NEVER);break;case Ba:s.depthFunc(s.ALWAYS);break;case ka:s.depthFunc(s.LESS);break;case Fs:s.depthFunc(s.LEQUAL);break;case Ha:s.depthFunc(s.EQUAL);break;case Ga:s.depthFunc(s.GEQUAL);break;case za:s.depthFunc(s.GREATER);break;case Va:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=ft}},setLocked:function(ft){I=ft},setClear:function(ft){dt!==ft&&(dt=ft,X&&(ft=1-ft),s.clearDepth(ft))},reset:function(){I=!1,nt=null,st=null,dt=null,X=!1}}}function i(){let I=!1,X=null,nt=null,st=null,dt=null,ft=null,Bt=null,it=null,Wt=null;return{setTest:function(Rt){I||(Rt?vt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(Rt){X!==Rt&&!I&&(s.stencilMask(Rt),X=Rt)},setFunc:function(Rt,pt,qt){(nt!==Rt||st!==pt||dt!==qt)&&(s.stencilFunc(Rt,pt,qt),nt=Rt,st=pt,dt=qt)},setOp:function(Rt,pt,qt){(ft!==Rt||Bt!==pt||it!==qt)&&(s.stencilOp(Rt,pt,qt),ft=Rt,Bt=pt,it=qt)},setLocked:function(Rt){I=Rt},setClear:function(Rt){Wt!==Rt&&(s.clearStencil(Rt),Wt=Rt)},reset:function(){I=!1,X=null,nt=null,st=null,dt=null,ft=null,Bt=null,it=null,Wt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],x=null,m=!1,g=null,S=null,y=null,_=null,T=null,M=null,v=null,E=new Ut(0,0,0),P=0,R=!1,D=null,F=null,N=null,O=null,V=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=Q>=2);let j=null,_t={},Mt=s.getParameter(s.SCISSOR_BOX),Jt=s.getParameter(s.VIEWPORT),$=new se().fromArray(Mt),gt=new se().fromArray(Jt);function bt(I,X,nt,st){let dt=new Uint8Array(4),ft=s.createTexture();s.bindTexture(I,ft),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<nt;Bt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(X+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ft}let Lt={};Lt[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(Fs),ve(!1),Bn(Tc),vt(s.CULL_FACE),Ee(ds);function vt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function zt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Ne(I,X){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===X&&d[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),d[s.DRAW_FRAMEBUFFER]=X,d[s.READ_FRAMEBUFFER]=X,!0):d[I]===X?!1:(s.bindFramebuffer(I,X),d[I]=X,!0)}function Ft(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function ce(I,X){let nt=f,st=!1;if(I){nt=p.get(X),nt===void 0&&(nt=[],p.set(X,nt));let dt=I.textures;if(nt.length!==dt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Bt=dt.length;ft<Bt;ft++)nt[ft]=s.COLOR_ATTACHMENT0+ft;nt.length=dt.length,st=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,st=!0);st&&s.drawBuffers(nt)}function ge(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let Qt={[wi]:s.FUNC_ADD,[Iu]:s.FUNC_SUBTRACT,[Lu]:s.FUNC_REVERSE_SUBTRACT};Qt[Nu]=s.MIN,Qt[Du]=s.MAX;let qe={[Uu]:s.ZERO,[Gi]:s.ONE,[Fu]:s.SRC_COLOR,[Rc]:s.SRC_ALPHA,[zu]:s.SRC_ALPHA_SATURATE,[Hu]:s.DST_COLOR,[Bu]:s.DST_ALPHA,[Ou]:s.ONE_MINUS_SRC_COLOR,[Cc]:s.ONE_MINUS_SRC_ALPHA,[Gu]:s.ONE_MINUS_DST_COLOR,[ku]:s.ONE_MINUS_DST_ALPHA,[Vu]:s.CONSTANT_COLOR,[Wu]:s.ONE_MINUS_CONSTANT_COLOR,[qu]:s.CONSTANT_ALPHA,[Xu]:s.ONE_MINUS_CONSTANT_ALPHA};function Ee(I,X,nt,st,dt,ft,Bt,it,Wt,Rt){if(I===ds){m===!0&&(zt(s.BLEND),m=!1);return}if(m===!1&&(vt(s.BLEND),m=!0),I!==$s){if(I!==g||Rt!==R){if((S!==wi||T!==wi)&&(s.blendEquation(s.FUNC_ADD),S=wi,T=wi),Rt)switch(I){case Zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case li:s.blendFunc(s.ONE,s.ONE);break;case Ac:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kr:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",I);break}else switch(I){case Zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case li:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ac:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kr:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",I);break}y=null,_=null,M=null,v=null,E.set(0,0,0),P=0,g=I,R=Rt}return}dt=dt||X,ft=ft||nt,Bt=Bt||st,(X!==S||dt!==T)&&(s.blendEquationSeparate(Qt[X],Qt[dt]),S=X,T=dt),(nt!==y||st!==_||ft!==M||Bt!==v)&&(s.blendFuncSeparate(qe[nt],qe[st],qe[ft],qe[Bt]),y=nt,_=st,M=ft,v=Bt),(it.equals(E)===!1||Wt!==P)&&(s.blendColor(it.r,it.g,it.b,Wt),E.copy(it),P=Wt),g=I,R=!1}function An(I,X){I.side===we?zt(s.CULL_FACE):vt(s.CULL_FACE);let nt=I.side===Ye;X&&(nt=!nt),ve(nt),I.blending===Zs&&I.transparent===!1?Ee(ds):Ee(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let st=I.stencilWrite;o.setTest(st),st&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),yn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(I){D!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),D=I)}function Bn(I){I!==Ru?(vt(s.CULL_FACE),I!==F&&(I===Tc?s.cullFace(s.BACK):I===Cu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),F=I}function Xe(I){I!==N&&(H&&s.lineWidth(I),N=I)}function yn(I,X,nt){I?(vt(s.POLYGON_OFFSET_FILL),(O!==X||V!==nt)&&(O=X,V=nt,a.getReversed()&&(X=-X,nt=-nt),s.polygonOffset(X,nt))):zt(s.POLYGON_OFFSET_FILL)}function Rn(I){I?vt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function Cn(I){I===void 0&&(I=s.TEXTURE0+Z-1),j!==I&&(s.activeTexture(I),j=I)}function U(I,X,nt){nt===void 0&&(j===null?nt=s.TEXTURE0+Z-1:nt=j);let st=_t[nt];st===void 0&&(st={type:void 0,texture:void 0},_t[nt]=st),(st.type!==I||st.texture!==X)&&(j!==nt&&(s.activeTexture(nt),j=nt),s.bindTexture(I,X||Lt[I]),st.type=I,st.texture=X)}function Pn(){let I=_t[j];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function xe(){try{s.compressedTexImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function _e(){try{s.compressedTexImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function lt(){try{s.texSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Oe(){try{s.texSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Ot(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function b(){try{s.texStorage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function B(){try{s.texImage2D(...arguments)}catch(I){Nt("WebGLState:",I)}}function et(){try{s.texImage3D(...arguments)}catch(I){Nt("WebGLState:",I)}}function J(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function at(I,X){u[I]!==X&&(s.pixelStorei(I,X),u[I]=X)}function ct(I){$.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function Y(I){gt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function K(I,X){let nt=c.get(X);nt===void 0&&(nt=new WeakMap,c.set(X,nt));let st=nt.get(I);st===void 0&&(st=s.getUniformBlockIndex(X,I.name),s.uniformBlockBinding(X,st,st),nt.set(I,st))}function ot(I,X,nt){let dt=c.get(X).get(I);l[dt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,dt,nt),l[dt]=nt)}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,_t={},d={},l={},p=new WeakMap,f=[],x=null,m=!1,g=null,S=null,y=null,_=null,T=null,M=null,v=null,E=new Ut(0,0,0),P=0,R=!1,D=null,F=null,N=null,O=null,V=null,$.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:zt,bindFramebuffer:Ne,getBoundFramebuffer:Ft,drawBuffers:ce,useProgram:ge,setBlending:Ee,setMaterial:An,setFlipSided:ve,setCullFace:Bn,setLineWidth:Xe,setPolygonOffset:yn,setScissorTest:Rn,activeTexture:Cn,bindTexture:U,unbindTexture:Pn,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:B,texImage3D:et,pixelStorei:at,getParameter:J,updateUBOMapping:K,uniformBlockBinding:ot,texStorage2D:A,texStorage3D:b,texSubImage2D:lt,texSubImage3D:Oe,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Gt,scissor:ct,viewport:Y,reset:St}}function M1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(A=>f.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return m?new OffscreenCanvas(A,b):Sr("canvas")}function S(A,b,B){let et=1,J=Gt(A);if((J.width>B||J.height>B)&&(et=B/Math.max(J.width,J.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(et*J.width),ct=Math.floor(et*J.height);d===void 0&&(d=g(at,ct));let Y=b?g(at,ct):d;return Y.width=at,Y.height=ct,Y.getContext("2d").drawImage(A,0,0,at,ct),Dt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+at+"x"+ct+")."),Y}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function y(A){return A.type===We&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function _(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,b,B,et,J,at=!1){if(A!==null){if(s[A]!==void 0)return s[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=b;if(b===s.RED&&(B===s.FLOAT&&(Y=s.R32F),B===s.HALF_FLOAT&&(Y=s.R16F),B===s.UNSIGNED_BYTE&&(Y=s.R8),B===s.UNSIGNED_SHORT&&ct&&(Y=ct.R16_EXT),B===s.SHORT&&ct&&(Y=ct.R16_SNORM_EXT)),b===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.R8UI),B===s.UNSIGNED_SHORT&&(Y=s.R16UI),B===s.UNSIGNED_INT&&(Y=s.R32UI),B===s.BYTE&&(Y=s.R8I),B===s.SHORT&&(Y=s.R16I),B===s.INT&&(Y=s.R32I)),b===s.RG&&(B===s.FLOAT&&(Y=s.RG32F),B===s.HALF_FLOAT&&(Y=s.RG16F),B===s.UNSIGNED_BYTE&&(Y=s.RG8),B===s.UNSIGNED_SHORT&&ct&&(Y=ct.RG16_EXT),B===s.SHORT&&ct&&(Y=ct.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RG8UI),B===s.UNSIGNED_SHORT&&(Y=s.RG16UI),B===s.UNSIGNED_INT&&(Y=s.RG32UI),B===s.BYTE&&(Y=s.RG8I),B===s.SHORT&&(Y=s.RG16I),B===s.INT&&(Y=s.RG32I)),b===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),B===s.UNSIGNED_INT&&(Y=s.RGB32UI),B===s.BYTE&&(Y=s.RGB8I),B===s.SHORT&&(Y=s.RGB16I),B===s.INT&&(Y=s.RGB32I)),b===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),B===s.UNSIGNED_INT&&(Y=s.RGBA32UI),B===s.BYTE&&(Y=s.RGBA8I),B===s.SHORT&&(Y=s.RGBA16I),B===s.INT&&(Y=s.RGBA32I)),b===s.RGB&&(B===s.UNSIGNED_SHORT&&ct&&(Y=ct.RGB16_EXT),B===s.SHORT&&ct&&(Y=ct.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),b===s.RGBA){let K=at?yr:ee.getTransfer(J);B===s.FLOAT&&(Y=s.RGBA32F),B===s.HALF_FLOAT&&(Y=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Y=K===le?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ct&&(Y=ct.RGBA16_EXT),B===s.SHORT&&ct&&(Y=ct.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(A,b){let B;return A?b===null||b===vn||b===fs?B=s.DEPTH24_STENCIL8:b===We?B=s.DEPTH32F_STENCIL8:b===Js&&(B=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vn||b===fs?B=s.DEPTH_COMPONENT24:b===We?B=s.DEPTH_COMPONENT32F:b===Js&&(B=s.DEPTH_COMPONENT16),B}function E(A,b){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==fe&&A.minFilter!==ue?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function P(A){let b=new WeakRef(A);n.get(A).__ref=b,f.add(b),x.register(A,b,b)}function R(A){let b=n.get(A).__ref;b!==void 0&&(f.delete(b),x.unregister(b))}function D(A){N(A.target)}function F(A){O(A.target)}function N(A){A.removeEventListener("dispose",D),R(A),Z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function O(A){A.removeEventListener("dispose",F),R(A),Q(A)}function V(){for(let A of f){let b=A.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):N(b))}f.clear(),u.clear()}function Z(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,et=p.get(B);if(et){let J=et[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(A),Object.keys(et).length===0&&p.delete(B)}n.remove(A)}function H(A){let b=n.get(A);s.deleteTexture(b.__webglTexture);let B=A.source,et=p.get(B);delete et[b.__cacheKey],a.memory.textures--}function Q(A){let b=n.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&N(B),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let at=0;at<b.__webglFramebuffer[J].length;at++)s.deleteFramebuffer(b.__webglFramebuffer[J][at]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let et=A.textures;for(let J=0,at=et.length;J<at;J++){let ct=n.get(et[J]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(et[J])}n.remove(A)}let q=0;function j(){q=0}function _t(){return q}function Mt(A){q=A}function Jt(){let A=q;return A>=i.maxTextures&&Dt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,A}function $(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function gt(A,b){let B=n.get(A);if(A.isVideoTexture&&Oe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let et=A.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(B,A,b);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+b)}function bt(A,b){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ee(B,A,b);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+b)}function Lt(A,b){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Ee(B,A,b);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+b)}function vt(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){An(B,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+b)}let zt={[Os]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Wa]:s.MIRRORED_REPEAT},Ne={[fe]:s.NEAREST,[_o]:s.NEAREST_MIPMAP_NEAREST,[kc]:s.NEAREST_MIPMAP_LINEAR,[ue]:s.LINEAR,[Zu]:s.LINEAR_MIPMAP_NEAREST,[Xn]:s.LINEAR_MIPMAP_LINEAR},Ft={[Qu]:s.NEVER,[Zc]:s.ALWAYS,[td]:s.LESS,[Yc]:s.LEQUAL,[ed]:s.EQUAL,[Kc]:s.GEQUAL,[nd]:s.GREATER,[id]:s.NOTEQUAL};function ce(A,b){let B=b.magFilter,et=b.minFilter;if(b.type===We&&b.format!==ii&&b.format!==ci&&t.has("OES_texture_float_linear")===!1&&((B!==fe||et!==fe&&et!==_o)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=fe,et=et!==fe&&et!==ue&&b.mipmaps.length>0?_o:fe),s.texParameteri(A,s.TEXTURE_WRAP_S,zt[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,zt[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,zt[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Ne[B]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Ne[et]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ft[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fe||b.minFilter!==kc&&b.minFilter!==Xn||b.type===We&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ge(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",D),P(b));let et=b.source,J=p.get(et);J===void 0&&(J={},p.set(et,J));let at=$(b);if(at!==A.__cacheKey){J[at]===void 0&&(J[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[at].usedTimes++;let ct=J[A.__cacheKey];ct!==void 0&&(J[A.__cacheKey].usedTimes--,ct.usedTimes===0&&H(b)),A.__cacheKey=at,A.__webglTexture=J[at].texture}return B}function Qt(A,b,B){return Math.floor(Math.floor(A/B)/b)}function qe(A,b,B,et){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,B,et,b.data);else{at.sort((St,I)=>St.start-I.start);let ct=0;for(let St=1;St<at.length;St++){let I=at[ct],X=at[St],nt=I.start+I.count,st=Qt(X.start,b.width,4),dt=Qt(I.start,b.width,4);X.start<=nt+1&&st===dt&&Qt(X.start+X.count-1,b.width,4)===st?I.count=Math.max(I.count,X.start+X.count-I.start):(++ct,at[ct]=X)}at.length=ct+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let St=0,I=at.length;St<I;St++){let X=at[St],nt=Math.floor(X.start/4),st=Math.ceil(X.count/4),dt=nt%b.width,ft=Math.floor(nt/b.width),Bt=st,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(s.TEXTURE_2D,0,dt,ft,Bt,it,B,et,b.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function Ee(A,b,B){let et=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=s.TEXTURE_3D);let J=ge(A,b),at=b.source;e.bindTexture(et,A.__webglTexture,s.TEXTURE0+B);let ct=n.get(at);if(at.version!==ct.__version||J===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let it=ee.getPrimaries(ee.workingColorSpace),Wt=b.colorSpace===Yn?null:ee.getPrimaries(b.colorSpace),Rt=b.colorSpace===Yn||it===Wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let K=S(b.image,!1,i.maxTextureSize);K=Ot(b,K);let ot=r.convert(b.format,b.colorSpace),St=r.convert(b.type),I=M(b.internalFormat,ot,St,b.normalized,b.colorSpace,b.isVideoTexture);ce(et,b);let X,nt=b.mipmaps,st=b.isVideoTexture!==!0,dt=ct.__version===void 0||J===!0,ft=at.dataReady,Bt=E(b,K);if(b.isDepthTexture)I=v(b.format===ci,b.type),dt&&(st?e.texStorage2D(s.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,I,K.width,K.height,0,ot,St,null));else if(b.isDataTexture)if(nt.length>0){st&&dt&&e.texStorage2D(s.TEXTURE_2D,Bt,I,nt[0].width,nt[0].height);for(let it=0,Wt=nt.length;it<Wt;it++)X=nt[it],st?ft&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,X.width,X.height,ot,St,X.data):e.texImage2D(s.TEXTURE_2D,it,I,X.width,X.height,0,ot,St,X.data);b.generateMipmaps=!1}else st?(dt&&e.texStorage2D(s.TEXTURE_2D,Bt,I,K.width,K.height),ft&&qe(b,K,ot,St)):e.texImage2D(s.TEXTURE_2D,0,I,K.width,K.height,0,ot,St,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,I,nt[0].width,nt[0].height,K.depth);for(let it=0,Wt=nt.length;it<Wt;it++)if(X=nt[it],b.format!==Ae)if(ot!==null)if(st){if(ft)if(b.layerUpdates.size>0){let Rt=sh(X.width,X.height,b.format,b.type);for(let pt of b.layerUpdates){let qt=X.data.subarray(pt*Rt/X.data.BYTES_PER_ELEMENT,(pt+1)*Rt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,pt,X.width,X.height,1,ot,qt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,K.depth,ot,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,I,X.width,X.height,K.depth,0,X.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,K.depth,ot,St,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,I,X.width,X.height,K.depth,0,ot,St,X.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(s.TEXTURE_2D,Bt,I,nt[0].width,nt[0].height);for(let it=0,Wt=nt.length;it<Wt;it++)X=nt[it],b.format!==Ae?ot!==null?st?ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,X.width,X.height,ot,X.data):e.compressedTexImage2D(s.TEXTURE_2D,it,I,X.width,X.height,0,X.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?ft&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,X.width,X.height,ot,St,X.data):e.texImage2D(s.TEXTURE_2D,it,I,X.width,X.height,0,ot,St,X.data)}else if(b.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,I,K.width,K.height,K.depth),ft)if(b.layerUpdates.size>0){let it=sh(K.width,K.height,b.format,b.type);for(let Wt of b.layerUpdates){let Rt=K.data.subarray(Wt*it/K.data.BYTES_PER_ELEMENT,(Wt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Wt,K.width,K.height,1,ot,St,Rt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,St,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,ot,St,K.data);else if(b.isData3DTexture)st?(dt&&e.texStorage3D(s.TEXTURE_3D,Bt,I,K.width,K.height,K.depth),ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,St,K.data)):e.texImage3D(s.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,ot,St,K.data);else if(b.isFramebufferTexture){if(dt)if(st)e.texStorage2D(s.TEXTURE_2D,Bt,I,K.width,K.height);else{let it=K.width,Wt=K.height;for(let Rt=0;Rt<Bt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,I,it,Wt,0,ot,St,null),it>>=1,Wt>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),u.add(b),it.onpaint=qt=>{let De=qt.changedElements;for(let kn of u)De.includes(kn.image)&&(kn.needsUpdate=!0)},it.requestPaint();return}let Wt;try{Wt=it.getElementImageDefaultSize(K)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;it.requestPaint();return}let Rt=Math.ceil(Wt.width),pt=Math.ceil(Wt.height);if(Rt===0||pt===0)return;(dt||A.__width!==Rt||A.__height!==pt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,pt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=Rt,A.__height=pt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Rt,height:pt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&dt){let it=Gt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Bt,I,it.width,it.height)}for(let it=0,Wt=nt.length;it<Wt;it++)X=nt[it],st?ft&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ot,St,X):e.texImage2D(s.TEXTURE_2D,it,I,ot,St,X);b.generateMipmaps=!1}else if(st){if(dt){let it=Gt(K);e.texStorage2D(s.TEXTURE_2D,Bt,I,it.width,it.height)}ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,St,K)}else e.texImage2D(s.TEXTURE_2D,0,I,ot,St,K);y(b)&&b.mipmapsAutoUpdate===!0&&_(et),ct.__version=at.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function An(A,b,B){if(b.image.length!==6)return;let et=ge(A,b),J=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);let at=n.get(J);if(J.version!==at.__version||et===!0){e.activeTexture(s.TEXTURE0+B);let ct=ee.getPrimaries(ee.workingColorSpace),Y=b.colorSpace===Yn?null:ee.getPrimaries(b.colorSpace),K=b.colorSpace===Yn||ct===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ot=b.isCompressedTexture||b.image[0].isCompressedTexture,St=b.image[0]&&b.image[0].isDataTexture,I=[];for(let pt=0;pt<6;pt++)!ot&&!St?I[pt]=S(b.image[pt],!0,i.maxCubemapSize):I[pt]=St?b.image[pt].image:b.image[pt],I[pt]=Ot(b,I[pt]);let X=I[0],nt=r.convert(b.format,b.colorSpace),st=r.convert(b.type),dt=M(b.internalFormat,nt,st,b.normalized,b.colorSpace),ft=b.isVideoTexture!==!0,Bt=at.__version===void 0||et===!0,it=J.dataReady,Wt=E(b,X);ce(s.TEXTURE_CUBE_MAP,b);let Rt;if(b.isDepthTexture){if(dt=v(b.format===ci,b.type),Bt)if(ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,dt,X.width,X.height);else for(let pt=0;pt<6;pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,X.width,X.height,0,nt,st,null)}else if(ot){ft&&Bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,dt,X.width,X.height);for(let pt=0;pt<6;pt++){Rt=I[pt].mipmaps;for(let qt=0;qt<Rt.length;qt++){let De=Rt[qt];b.format!==Ae?nt!==null?ft?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,De.width,De.height,nt,De.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,dt,De.width,De.height,0,De.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,0,0,De.width,De.height,nt,st,De.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt,dt,De.width,De.height,0,nt,st,De.data)}}}else{if(Rt=b.mipmaps,ft&&Bt){Rt.length>0&&Wt++;let pt=Gt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,dt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(St){ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,I[pt].width,I[pt].height,nt,st,I[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,I[pt].width,I[pt].height,0,nt,st,I[pt].data);for(let qt=0;qt<Rt.length;qt++){let kn=Rt[qt].image[pt].image;ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,kn.width,kn.height,nt,st,kn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,dt,kn.width,kn.height,0,nt,st,kn.data)}}else{ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,nt,st,I[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,dt,nt,st,I[pt]);for(let qt=0;qt<Rt.length;qt++){let De=Rt[qt];ft?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,0,0,nt,st,De.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,qt+1,dt,nt,st,De.image[pt])}}}y(b)&&b.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),at.__version=J.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ve(A,b,B,et,J,at){let ct=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),K=M(B.internalFormat,ct,Y,B.normalized,B.colorSpace),ot=n.get(b),St=n.get(B);if(St.__renderTarget=b,!ot.__hasExternalTextures){let I=Math.max(1,b.width>>at),X=Math.max(1,b.height>>at);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,at,K,I,X,b.depth,0,ct,Y,null):e.texImage2D(J,at,K,I,X,0,ct,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),lt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,J,St.__webglTexture,0,_e(b)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,J,St.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bn(A,b,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){let et=b.depthTexture,J=et&&et.isDepthTexture?et.type:null,at=v(b.stencilBuffer,J),ct=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(b),at,b.width,b.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(b),at,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,at,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,A)}else{let et=b.textures;for(let J=0;J<et.length;J++){let at=et[J],ct=r.convert(at.format,at.colorSpace),Y=r.convert(at.type),K=M(at.internalFormat,ct,Y,at.normalized,at.colorSpace);lt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(b),K,b.width,b.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(b),K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xe(A,b,B){let et=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(b.depthTexture);J.__renderTarget=b;let at=et?b.depthTexture.image[0]:b.depthTexture.image;(!J.__webglTexture||at.width!==b.width||at.height!==b.height)&&(at.width=b.width,at.height=b.height,b.depthTexture.needsUpdate=!0),et?vt(b.depthTexture,0):gt(b.depthTexture,0);let ct=J.__webglTexture,Y=_e(b),K=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,ot=b.depthTexture.format===ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===ii)lt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,K,ct,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ot,K,ct,0);else if(b.depthTexture.format===ci)lt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,K,ct,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ot,K,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",J)};et.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=et}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)Xe(b.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?Xe(b.__webglFramebuffer[0],A,0):Xe(b.__webglFramebuffer,A,0);else if(B){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=s.createRenderbuffer(),Bn(b.__webglDepthbuffer[et],A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Bn(b.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rn(A,b,B){let et=n.get(A);b!==void 0&&ve(et.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&yn(A)}function Cn(A){let b=A.texture,B=n.get(A),et=n.get(b);A.addEventListener("dispose",F),P(A);let J=A.textures,at=A.isWebGLCubeRenderTarget===!0,ct=J.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=b.version,a.memory.textures++),at){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let K=0;K<b.mipmaps.length;K++)B.__webglFramebuffer[Y][K]=s.createFramebuffer()}else B.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)B.__webglFramebuffer[Y]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ct)for(let Y=0,K=J.length;Y<K;Y++){let ot=n.get(J[Y]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<J.length;Y++){let K=J[Y];B.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let ot=r.convert(K.format,K.colorSpace),St=r.convert(K.type),I=M(K.internalFormat,ot,St,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),X=_e(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Bn(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),ce(s.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ve(B.__webglFramebuffer[Y][K],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else ve(B.__webglFramebuffer[Y],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(b)?_(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Y=0,K=J.length;Y<K;Y++){let ot=J[Y],St=n.get(ot),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,St.__webglTexture),ce(I,ot),ve(B.__webglFramebuffer,A,ot,s.COLOR_ATTACHMENT0+Y,I,0),y(ot)&&_(I)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,et.__webglTexture),ce(Y,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ve(B.__webglFramebuffer[K],A,b,s.COLOR_ATTACHMENT0,Y,K);else ve(B.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,Y,0);y(b)?_(Y):b.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&yn(A)}function U(A){let b=A.textures;for(let B=0,et=b.length;B<et;B++){let J=b[B];if(y(J)&&J.mipmapsAutoUpdate===!0){let at=T(A),ct=n.get(J).__webglTexture;e.bindTexture(at,ct),_(at),e.unbindTexture()}}}let Pn=[];function xe(A){if(A.samples>0){if(lt(A)===!1){let b=A.textures,B=A.width,et=A.height,J=s.COLOR_BUFFER_BIT,at=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=n.get(A),Y=b.length>1;if(Y)for(let ot=0;ot<b.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<b.length;ot++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let St=n.get(b[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,St,0)}s.blitFramebuffer(0,0,B,et,0,0,B,et,J,s.NEAREST),l===!0&&(Pn.length=0,Pn.push(s.COLOR_ATTACHMENT0+ot),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Pn.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ot=0;ot<b.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let St=n.get(b[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,St,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function _e(A){return Math.min(i.maxSamples,A.samples)}function lt(A){let b=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Oe(A){let b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Ot(A,b){let B=A.colorSpace,et=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==as&&B!==Yn&&(ee.getTransfer(B)===le?(et!==Ae||J!==Pe)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",B)),b}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=j,this.getTextureUnits=_t,this.setTextureUnits=Mt,this.setTexture2D=gt,this.setTexture2DArray=bt,this.setTexture3D=Lt,this.setTextureCube=vt,this.rebindTextures=Rn,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=lt,this.dispose=V}function S1(s,t){function e(n,i=Yn){let r,a=ee.getTransfer(i);if(n===Pe)return s.UNSIGNED_BYTE;if(n===Mo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===So)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return s.BYTE;if(n===Gc)return s.SHORT;if(n===Js)return s.UNSIGNED_SHORT;if(n===yo)return s.INT;if(n===vn)return s.UNSIGNED_INT;if(n===We)return s.FLOAT;if(n===un)return s.HALF_FLOAT;if(n===Wc)return s.ALPHA;if(n===qc)return s.RGB;if(n===Ae)return s.RGBA;if(n===ii)return s.DEPTH_COMPONENT;if(n===ci)return s.DEPTH_STENCIL;if(n===js)return s.RED;if(n===bo)return s.RED_INTEGER;if(n===hi)return s.RG;if(n===wo)return s.RG_INTEGER;if(n===Eo)return s.RGBA_INTEGER;if(n===zr||n===Vr||n===Wr||n===qr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Ao||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Io||n===Lo||n===No||n===Do||n===Xr||n===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Io)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xr)return r.COMPRESSED_RG11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fo||n===Oo||n===Bo||n===ko||n===Ho||n===Go||n===zo||n===Vo||n===Wo||n===qo||n===Xo||n===Yo||n===Ko||n===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===Jo||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===tl||n===Yr||n===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w1=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Vt({vertexShader:b1,fragmentShader:w1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pt(new hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends si{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=typeof XRWebGLBinding<"u",m=new ph,g={},S=e.getContextAttributes(),y=null,_=null,T=[],M=[],v=new yt,E=null,P=null,R=new tn;R.viewport=new se;let D=new tn;D.viewport=new se;let F=[R,D],N=new xo,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let gt=T[$];return gt===void 0&&(gt=new zs,T[$]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function($){let gt=T[$];return gt===void 0&&(gt=new zs,T[$]=gt),gt.getGripSpace()},this.getHand=function($){let gt=T[$];return gt===void 0&&(gt=new zs,T[$]=gt),gt.getHandSpace()};function Z($){let gt=M.indexOf($.inputSource);if(gt===-1)return;let bt=T[gt];bt!==void 0&&(bt.update($.inputSource,$.frame,c||a),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Q);for(let $=0;$<T.length;$++){let gt=M[$];gt!==null&&(M[$]=null,T[$].disconnect(gt))}O=null,V=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(y),p=null,d=null,u=null,i=null,_=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(v.width,v.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Lt=null,vt=null;S.depth&&(vt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=S.stencil?ci:ii,Lt=S.stencil?fs:vn);let zt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(zt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Se(d.textureWidth,d.textureHeight,{format:Ae,type:Pe,depthTexture:new Nn(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Se(p.framebufferWidth,p.framebufferHeight,{format:Ae,type:Pe,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q($){for(let gt=0;gt<$.removed.length;gt++){let bt=$.removed[gt],Lt=M.indexOf(bt);Lt>=0&&(M[Lt]=null,T[Lt].disconnect(bt))}for(let gt=0;gt<$.added.length;gt++){let bt=$.added[gt],Lt=M.indexOf(bt);if(Lt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=M.length){M.push(bt),Lt=zt;break}else if(M[zt]===null){M[zt]=bt,Lt=zt;break}if(Lt===-1)break}let vt=T[Lt];vt&&vt.connect(bt)}}function q($,gt){gt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(gt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let gt=$.near,bt=$.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),N.near=D.near=R.near=gt,N.far=D.far=R.far=bt,(O!==N.near||V!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,V=N.far),N.layers.mask=$.layers.mask|6,R.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Lt=$.parent,vt=N.cameras;q(N,Lt);for(let zt=0;zt<vt.length;zt++)q(vt[zt],Lt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),j($,N,Lt)};function j($,gt,bt){bt===null?$.matrix.copy(gt.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(gt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(gt.projectionMatrix),$.projectionMatrixInverse.copy(gt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ks*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return g[$]};let _t=null;function Mt($,gt){if(h=gt.getViewerPose(c||a),f=gt,h!==null){let bt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Lt=!1;bt.length!==N.cameras.length&&(N.cameras.length=0,Lt=!0);for(let Ft=0;Ft<bt.length;Ft++){let ce=bt[Ft],ge=null;if(p!==null)ge=p.getViewport(ce);else{let qe=u.getViewSubImage(d,ce);ge=qe.viewport,Ft===0&&(t.setRenderTargetTextures(_,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(_))}let Qt=F[Ft];Qt===void 0&&(Qt=new tn,Qt.layers.enable(Ft),Qt.viewport=new se,F[Ft]=Qt),Qt.matrix.fromArray(ce.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ce.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ge.x,ge.y,ge.width,ge.height),Ft===0&&(N.matrix.copy(Qt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Lt===!0&&N.cameras.push(Qt)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ft=u.getDepthInformation(bt[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,i.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Ft=0;Ft<bt.length;Ft++){let ce=bt[Ft].camera;if(ce){let ge=g[ce];ge||(ge=new Pr,g[ce]=ge);let Qt=u.getCameraImage(ce);ge.sourceTexture=Qt}}}}for(let bt=0;bt<T.length;bt++){let Lt=M[bt],vt=T[bt];Lt!==null&&vt!==void 0&&vt.update(Lt,gt,c||a)}_t&&_t($,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),f=null}let Jt=new Nd;Jt.setAnimationLoop(Mt),this.setAnimationLoop=function($){_t=$},this.dispose=function(){}}},E1=new Xt,Vd=new Ht;Vd.set(-1,0,0,0,1,0,0,0,1);function T1(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,eh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,S,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ye&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ye&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function A1(s,t,e,n){let i={},r={};function a(S,y){let _=y.program;n.uniformBlockBinding(S,_,i[S.id])}function o(S,y){let _=i[S.id];_===void 0&&(f(S),_=l(S),i[S.id]=_,S.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(S,T);let M=t.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let y=s.createBuffer(),_=S.__size,T=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,T),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(S){let y=i[S.id],_=S.uniforms,T=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,v=_.length;M<v;M++){let E=_[M];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)h(E[P],M,P,T);else h(E,M,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(S,y,_,T){if(d(S,y,_,T)===!0){let M=S.__offset,v=S.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){let R=v[P],D=x(R,!0);u(R,S.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,S.__data)}}function u(S,y,_){typeof S=="number"||typeof S=="boolean"?y[_]=S:S.isMatrix3?(y[_]=S.elements[0],y[_+1]=S.elements[1],y[_+2]=S.elements[2],y[_+3]=0,y[_+4]=S.elements[3],y[_+5]=S.elements[4],y[_+6]=S.elements[5],y[_+7]=0,y[_+8]=S.elements[6],y[_+9]=S.elements[7],y[_+10]=S.elements[8],y[_+11]=0):ArrayBuffer.isView(S)?y.set(S.subarray(0,y.length-_),_):S.toArray(y,_)}function d(S,y,_,T){let M=S.value,v=y+"_"+_;if(Array.isArray(M)){T[v]===void 0&&(T[v]=[]);let E=T[v],P=!1;for(let R=0;R<M.length;R++)p(M[R],E,R)===!0&&(P=!0);return P}return p(M,T,v)}function p(S,y,_){if(y[_]===void 0)return typeof S=="number"||typeof S=="boolean"?y[_]=S:ArrayBuffer.isView(S)?y[_]=S.slice():y[_]=S.clone(),!0;{let T=y[_];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return y[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function f(S){let y=S.uniforms,_=0,T=16;for(let v=0,E=y.length;v<E;v++){let P=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,D=P.length;R<D;R++){let F=P[R],N=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(y[v])||Array.isArray(F.value),V=_;for(let H=0,Q=N.length;H<Q;H++){let q=N[H],j=x(q,O),_t=_%T,Mt=_t%j.boundary,Jt=_t+Mt;_+=Mt,Jt!==0&&T-Jt<j.storage&&(_+=T-Jt),H===0&&(V=_),_+=j.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((_-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let M=_%T;return M>0&&(_+=T-M),S.__size=_,S.__cache={},this}function x(S,y){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",S),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(S){let y=S.target;y.removeEventListener("dispose",m),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:a,update:o,dispose:g}}var R1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function C1(){return ui===null&&(ui=new gn(R1,16,16,hi,un),ui.name="DFG_LUT",ui.minFilter=ue,ui.magFilter=ue,ui.wrapS=ei,ui.wrapT=ei,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var ll=class{constructor(t={}){let{canvas:e=sd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Pe}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=p,m=new Set([Eo,wo,bo]),g=new Set([Pe,vn,Js,fs,Mo,So]),S=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,v=[],E=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,N=null,O=null,V=null;this._outputColorSpace=ln;let Z=0,H=0,Q=null,q=-1,j=null,_t=new se,Mt=new se,Jt=null,$=new Ut(0),gt=0,bt=e.width,Lt=e.height,vt=1,zt=null,Ne=null,Ft=new se(0,0,bt,Lt),ce=new se(0,0,bt,Lt),ge=!1,Qt=new cs,qe=new Ja,Ee=!1,An=!1,ve=new Xt,Bn=new C,Xe=new se,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rn=!1;function Cn(){return Q===null?vt:1}let U=n;function Pn(w,L){return e.getContext(w,L)}let xe,_e,lt,Oe,Ot,Gt,A,b,B,et,J,at,ct,Y,K,ot,St,I,X,nt,st,dt,ft;try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){let L="webgl2";if(U=Pn(L,w),U===null)throw Pn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(w){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt("WebGLRenderer: "+w.message),w}function Bt(){xe=new Hg(U),xe.init(),st=new S1(U,xe),_e=new Cg(U,xe,t,st),lt=new y1(U,xe),_e.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),N=U.createFramebuffer(),O=U.createFramebuffer(),V=U.createFramebuffer(),Oe=new Vg(U),Ot=new a1,Gt=new M1(U,xe,lt,Ot,_e,st,Oe),A=new kg(R),b=new zp(U),dt=new Ag(U,b),B=new Gg(U,b,Oe,dt),et=new qg(U,B,b,dt,Oe),I=new Wg(U,_e,Gt),K=new Pg(Ot),J=new r1(R,A,xe,_e,dt,K),at=new T1(R,Ot),ct=new l1,Y=new p1(xe),St=new Tg(R,A,lt,et,f,l),ot=new _1(R,et,_e),ft=new A1(U,Oe,_e,lt),X=new Rg(U,xe,Oe),nt=new zg(U,xe,Oe),Oe.programs=J.programs,R.capabilities=_e,R.extensions=xe,R.properties=Ot,R.renderLists=ct,R.shadowMap=ot,R.state=lt,R.info=Oe}x!==Pe&&(P=new Yg(x,e.width,e.height,o,i,r));let it=new mh(R,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(w){w===void 0||w===vt||(vt=w,this.setSize(bt,Lt,!1))},this.getSize=function(w){return w.set(bt,Lt)},this.setSize=function(w,L,W=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=w,Lt=L,e.width=Math.floor(w*vt),e.height=Math.floor(L*vt),W===!0&&(e.style.width=w+"px",e.style.height=L+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(bt*vt,Lt*vt).floor()},this.setDrawingBufferSize=function(w,L,W){bt=w,Lt=L,vt=W,e.width=Math.floor(w*W),e.height=Math.floor(L*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,L)},this.setEffects=function(w){if(x===Pe){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(_t)},this.getViewport=function(w){return w.copy(Ft)},this.setViewport=function(w,L,W,k){w.isVector4?Ft.set(w.x,w.y,w.z,w.w):Ft.set(w,L,W,k),lt.viewport(_t.copy(Ft).multiplyScalar(Cn()).round())},this.getScissor=function(w){return w.copy(ce)},this.setScissor=function(w,L,W,k){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,L,W,k),lt.scissor(Mt.copy(ce).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(w){lt.setScissorTest(ge=w)},this.setOpaqueSort=function(w){zt=w},this.setTransparentSort=function(w){Ne=w},this.getClearColor=function(w){return w.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,W=!0){let k=0;if(w){let G=!1;if(Q!==null){let ht=Q.texture.format;G=m.has(ht)}if(G){let ht=Q.texture.type,wt=g.has(ht),ut=St.getClearColor(),xt=St.getClearAlpha(),Ct=ut.r,kt=ut.g,te=ut.b;wt?(S[0]=Ct,S[1]=kt,S[2]=te,S[3]=xt,U.clearBufferuiv(U.COLOR,0,S)):(y[0]=Ct,y[1]=kt,y[2]=te,y[3]=xt,U.clearBufferiv(U.COLOR,0,y))}else k|=U.COLOR_BUFFER_BIT}L&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),P!==null&&P.dispose(),St.dispose(),ct.dispose(),Y.dispose(),Gt.dispose(),Ot.dispose(),A.dispose(),et.dispose(),B.dispose(),dt.dispose(),ft.dispose(),J.dispose(),it.dispose(),it.removeEventListener("sessionstart",Uh),it.removeEventListener("sessionend",Fh),ji.stop()};function Wt(w){w.preventDefault(),br("WebGLRenderer: Context Lost."),D=!0}function Rt(){br("WebGLRenderer: Context Restored."),D=!1;let w=Oe.autoReset,L=ot.enabled,W=ot.autoUpdate,k=ot.needsUpdate,G=ot.type;Bt(),Oe.autoReset=w,ot.enabled=L,ot.autoUpdate=W,ot.needsUpdate=k,ot.type=G}function pt(w){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){let L=w.target;L.removeEventListener("dispose",qt),De(L)}function De(w){kn(w),Ot.remove(w)}function kn(w){let L=Ot.get(w).programs;L!==void 0&&(L.forEach(function(W){J.releaseProgram(W)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,L,W,k,G,ht){L===null&&(L=yn);let wt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ut=Cf(w,L,W,k,G);lt.setMaterial(k,wt);let xt=W.index,Ct=1;if(k.wireframe===!0){if(xt=B.getWireframeAttribute(W),xt===void 0)return;Ct=2}let kt=W.drawRange,te=W.attributes.position,At=kt.start*Ct,Zt=(kt.start+kt.count)*Ct;ht!==null&&(At=Math.max(At,ht.start*Ct),Zt=Math.min(Zt,(ht.start+ht.count)*Ct)),xt!==null?(At=Math.max(At,0),Zt=Math.min(Zt,xt.count)):te!=null&&(At=Math.max(At,0),Zt=Math.min(Zt,te.count));let Te=Zt-At;if(Te<0||Te===1/0)return;dt.setup(G,k,ut,W,xt);let de,he=X;if(xt!==null&&(de=b.get(xt),he=nt,he.setIndex(de)),G.isMesh)k.wireframe===!0?(lt.setLineWidth(k.wireframeLinewidth*Cn()),he.setMode(U.LINES)):he.setMode(U.TRIANGLES);else if(G.isLine){let $e=k.linewidth;$e===void 0&&($e=1),lt.setLineWidth($e*Cn()),G.isLineSegments?he.setMode(U.LINES):G.isLineLoop?he.setMode(U.LINE_LOOP):he.setMode(U.LINE_STRIP)}else G.isPoints?he.setMode(U.POINTS):G.isSprite&&he.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let $e=G._multiDrawStarts,Et=G._multiDrawCounts,an=G._multiDrawCount,oe=xt?b.get(xt).bytesPerElement:1,Qi=Ot.get(k).currentProgram.getUniforms();for(let Je=0;Je<an;Je++)Qi.setValue(U,"_gl_DrawID",Je),he.render($e[Je]/oe,Et[Je])}else if(G.isInstancedMesh)he.renderInstances(At,Te,G.count);else if(W.isInstancedBufferGeometry){let $e=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,$e);he.renderInstances(At,Te,Et)}else he.render(At,Te)};function Dh(w,L,W,k){F!==null&&w.isNodeMaterial&&F.setObject(k,w),Ee===!0&&K.setState(w,W,!1),w.transparent===!0&&w.side===we&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,lr(w,L,k),w.side=oi,w.needsUpdate=!0,lr(w,L,k),w.side=we):lr(w,L,k)}this.compile=function(w,L,W=null){W===null&&(W=w),F!==null&&F.renderStart(w,L,W),M=Y.get(W),M.init(L),E.push(M),W.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),w!==W&&w.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),An=this.localClippingEnabled,Ee=K.init(this.clippingPlanes,An),Ee===!0&&K.setGlobalState(this.clippingPlanes,L),F!==null&&ot.render(M.state.shadowsArray,W,L);let k=new Set;return w.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ht=G.material;if(ht)if(Array.isArray(ht))for(let wt=0;wt<ht.length;wt++){let ut=ht[wt];Dh(ut,W,L,G),k.add(ut)}else Dh(ht,W,L,G),k.add(ht)}),M=E.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(w,L,W=null){let k=this.compile(w,L,W);return new Promise(G=>{function ht(){if(k.forEach(function(wt){let xt=Ot.get(wt).currentProgram;(xt===void 0||xt.isReady())&&k.delete(wt)}),k.size===0){G(w);return}setTimeout(ht,10)}xe.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Yl=null;function Af(w){Yl&&Yl(w)}function Uh(){ji.stop()}function Fh(){ji.start()}let ji=new Nd;ji.setAnimationLoop(Af),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(w){Yl=w,it.setAnimationLoop(w),w===null?ji.stop():ji.start()},it.addEventListener("sessionstart",Uh),it.addEventListener("sessionend",Fh),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(w,L);let W=it.enabled===!0&&it.isPresenting===!0,k=P!==null&&(Q===null||W)&&P.begin(R,Q);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(L),L=it.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,L,Q),M=Y.get(w,E.length),M.init(L),M.state.textureUnits=Gt.getTextureUnits(),E.push(M),ve.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?qe.setFromArrayCamera(L):Qt.setFromProjectionMatrix(ve,Ln,L.reversedDepth),An=this.localClippingEnabled,Ee=K.init(this.clippingPlanes,An),T=ct.get(w,v.length),T.init(),v.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&Kl(wt,L,-1/0,R.sortObjects)}Kl(w,L,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(zt,Ne),Rn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Rn&&St.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&K.beginShadows();let G=M.state.shadowsArray;if(ot.render(G,w,L),Ee===!0&&K.endShadows(),(k&&P.hasRenderPass())===!1){let wt=T.opaque,ut=T.transmissive;if(M.setupLights(),L.isArrayCamera){let xt=L.cameras;if(ut.length>0)for(let Ct=0,kt=xt.length;Ct<kt;Ct++){let te=xt[Ct];Bh(wt,ut,w,te)}Rn&&St.render(w);for(let Ct=0,kt=xt.length;Ct<kt;Ct++){let te=xt[Ct];Oh(T,w,te,te.viewport)}}else ut.length>0&&Bh(wt,ut,w,L),Rn&&St.render(w),Oh(T,w,L)}Q!==null&&H===0&&(Gt.updateMultisampleRenderTarget(Q),Gt.updateRenderTargetMipmap(Q)),k&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,L),dt.resetDefaultState(),q=-1,j=null,E.pop(),E.length>0?(M=E[E.length-1],Gt.setTextureUnits(M.state.textureUnits),Ee===!0&&K.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function Kl(w,L,W,k){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(L);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let wt=L.isArrayCamera?qe:Qt;if(!w.frustumCulled||w.intersectsFrustum(wt)){k&&Xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ve);let ut=et.update(w),xt=w.material;xt.visible&&T.push(w,ut,xt,W,Xe.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){let wt=L.isArrayCamera?qe:Qt;if(!w.frustumCulled||w.intersectsFrustum(wt)){let ut=et.update(w),xt=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xe.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Xe.copy(ut.boundingSphere.center)),Xe.applyMatrix4(w.matrixWorld).applyMatrix4(ve)),Array.isArray(xt)){let Ct=ut.groups;for(let kt=0,te=Ct.length;kt<te;kt++){let At=Ct[kt],Zt=xt[At.materialIndex];Zt&&Zt.visible&&T.push(w,ut,Zt,W,Xe.z,At,L)}}else xt.visible&&T.push(w,ut,xt,W,Xe.z,null,L)}}}let ht=w.children;for(let wt=0,ut=ht.length;wt<ut;wt++)Kl(ht[wt],L,W,k)}function Oh(w,L,W,k){let{opaque:G,transmissive:ht,transparent:wt}=w;M.setupLightsView(W),Ee===!0&&K.setGlobalState(R.clippingPlanes,W),k&&lt.viewport(_t.copy(k)),G.length>0&&ra(G,L,W),ht.length>0&&ra(ht,L,W),wt.length>0&&ra(wt,L,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Bh(w,L,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[k.id]===void 0){let At=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[k.id]=new Se(1,1,{generateMipmaps:!0,type:At?un:Pe,minFilter:Xn,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ht=M.state.transmissionRenderTarget[k.id],wt=k.viewport||_t;ht.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),xt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(ht),R.getClearColor($),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),Rn&&St.render(W);let kt=R.toneMapping;R.toneMapping=Un;let te=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),M.setupLightsView(k),Ee===!0&&K.setGlobalState(R.clippingPlanes,k),ra(w,W,k),Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht),xe.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Zt=0,Te=L.length;Zt<Te;Zt++){let de=L[Zt],{object:he,geometry:$e,material:Et,group:an}=de;if(Et.side===we&&he.layers.test(k.layers)){let oe=Et.side;Et.side=Ye,Et.needsUpdate=!0,kh(he,W,k,$e,Et,an),Et.side=oe,Et.needsUpdate=!0,At=!0}}At===!0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht))}R.setRenderTarget(ut,xt,Ct),R.setClearColor($,gt),te!==void 0&&(k.viewport=te),R.toneMapping=kt}function ra(w,L,W){let k=L.isScene===!0?L.overrideMaterial:null;for(let G=0,ht=w.length;G<ht;G++){let wt=w[G],{object:ut,geometry:xt,group:Ct}=wt,kt=wt.material;kt.allowOverride===!0&&k!==null&&(kt=k),ut.layers.test(W.layers)&&kh(ut,L,W,xt,kt,Ct)}}function kh(w,L,W,k,G,ht){F!==null&&G.isNodeMaterial&&F.setObject(w,G),w.onBeforeRender(R,L,W,k,G,ht),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),G.onBeforeRender(R,L,W,k,w,ht),G.transparent===!0&&G.side===we&&G.forceSinglePass===!1?(G.side=Ye,G.needsUpdate=!0,R.renderBufferDirect(W,L,k,G,w,ht),G.side=oi,G.needsUpdate=!0,R.renderBufferDirect(W,L,k,G,w,ht),G.side=we):R.renderBufferDirect(W,L,k,G,w,ht),w.onAfterRender(R,L,W,k,G,ht)}function Hh(w){let L=0;for(let W of w)W.texture!==null&&L++;return L}function lr(w,L,W){L.isScene!==!0&&(L=yn);let k=Ot.get(w),G=M.state.lights,ht=M.state.shadowsArray,wt=G.state.version,ut=J.getParameters(w,G.state,ht,L,W,M.state.lightProbeGridArray),xt=J.getProgramCacheKey(ut),Ct=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let kt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=A.get(w.envMap||k.environment,kt),k.envMapRotation=k.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",qt),Ct=new Map,k.programs=Ct,k.programVariants=new Map);let te=Ct.get(xt);if(te!==void 0){if(k.currentProgram===te&&k.lightsStateVersion===wt)return zh(w,ut),te}else ut.uniforms=J.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,W,ut),w.onBeforeCompile(ut,R),te=J.acquireProgram(ut,xt),Ct.set(xt,te),k.uniforms=ut.uniforms;let At=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=K.uniform),zh(w,ut),k.needsLights=If(w),k.lightsStateVersion=wt,k.needsLights&&(At.ambientLightColor.value=G.state.ambient,At.sunLights.value=G.state.sun,At.sunLightShadows.value=G.state.sunShadow,At.directionalLights.value=G.state.directional,At.directionalLightShadows.value=G.state.directionalShadow,At.spotLights.value=G.state.spot,At.spotLightShadows.value=G.state.spotShadow,At.rectAreaLights.value=G.state.rectArea,At.ltc_1.value=G.state.rectAreaLTC1,At.ltc_2.value=G.state.rectAreaLTC2,At.pointLights.value=G.state.point,At.pointLightShadows.value=G.state.pointShadow,At.hemisphereLights.value=G.state.hemi,At.sunShadowMatrix.value=G.state.sunShadowMatrix,At.sunShadowCascade.value=G.state.sunShadowCascade,At.directionalShadowMatrix.value=G.state.directionalShadowMatrix,At.spotLightMatrix.value=G.state.spotLightMatrix,At.spotLightMap.value=G.state.spotLightMap,At.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=Hh(M.state.lightProbeGridArray),k.currentProgram=te,k.uniformsList=null,te}function Rf(w,L,W,k,G){let ht=Ot.get(w),wt=ht.currentProgram.id+","+k+","+G,ut=ht.programVariants.get(wt);return ut===void 0?(ut=lr(w,L,W),ht.programVariants.set(wt,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=k,ht.toneMapping=G),ut}function Gh(w){if(w.uniformsList===null){let L=w.currentProgram.getUniforms();w.uniformsList=Qs.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function zh(w,L){let W=Ot.get(w);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function Cf(w,L,W,k,G){L.isScene!==!0&&(L=yn),Gt.resetTextureUnits();let ht=L.fog,wt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,ut=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ee.workingColorSpace,xt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ct=A.get(k.envMap||wt,xt),kt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,te=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),At=!!W.morphAttributes.position,Zt=!!W.morphAttributes.normal,Te=!!W.morphAttributes.color,de=Un;k.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(de=R.toneMapping);let he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$e=he!==void 0?he.length:0,Et=Ot.get(k),an=M.state.lights;if(Ee===!0&&(An===!0||w!==j)){let pe=w===j&&k.id===q;K.setState(k,w,pe)}let oe=!1,Qi=!1;k.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==an.state.version||G.isBatchedMesh&&Et.batching===!1||!G.isBatchedMesh&&Et.batching===!0||G.isBatchedMesh&&Et.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Et.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Et.instancing===!1||!G.isInstancedMesh&&Et.instancing===!0||G.isSkinnedMesh&&Et.skinning===!1||!G.isSkinnedMesh&&Et.skinning===!0||G.isInstancedMesh&&Et.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Et.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Et.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Et.instancingMorph===!1&&G.morphTexture!==null||Et.envMap!==Ct||k.fog===!0&&Et.fog!==ht||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==kt||Et.vertexTangents!==te||Et.morphTargets!==At||Et.morphNormals!==Zt||Et.morphColors!==Te||Et.morphTargetsCount!==$e||Et.numLightProbeGrids!==Hh(M.state.lightProbeGridArray)?oe=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==de)&&(Qi=!0):(oe=!0,Et.__version=k.version);let Je=Et.currentProgram;(oe===!0||Qi===!0)&&(Je=Qi===!0?Rf(k,L,G,ut,de):lr(k,L,G),F&&k.isNodeMaterial&&F.onUpdateProgram(k,Je,Et));let aa=!1,Ci=!1,ts=!1,re=Je.getUniforms(),ze=Et.uniforms;if(lt.useProgram(Je.program)&&(aa=!0,Ci=!0,ts=!0),k.id!==q&&(q=k.id,Ci=!0),aa||j!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),re.setValue(U,"projectionMatrix",w.projectionMatrix),re.setValue(U,"viewMatrix",w.matrixWorldInverse);let Be=re.map.cameraPosition;Be!==void 0&&Be.setValue(U,Bn.setFromMatrixPosition(w.matrixWorld)),_e.logarithmicDepthBuffer&&re.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&re.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,Ci=!0,ts=!0)}if(Et.needsLights&&(an.state.sunShadowMap.length>0&&re.setValue(U,"sunShadowMap",an.state.sunShadowMap,Gt),an.state.directionalShadowMap.length>0&&re.setValue(U,"directionalShadowMap",an.state.directionalShadowMap,Gt),an.state.spotShadowMap.length>0&&re.setValue(U,"spotShadowMap",an.state.spotShadowMap,Gt),an.state.pointShadowMap.length>0&&re.setValue(U,"pointShadowMap",an.state.pointShadowMap,Gt)),G.isSkinnedMesh){re.setOptional(U,G,"bindMatrix"),re.setOptional(U,G,"bindMatrixInverse");let pe=G.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),re.setValue(U,"boneTexture",pe.boneTexture,Gt))}G.isBatchedMesh&&(re.setOptional(U,G,"batchingTexture"),re.setValue(U,"batchingTexture",G._matricesTexture,Gt),re.setOptional(U,G,"batchingIdTexture"),re.setValue(U,"batchingIdTexture",G._indirectTexture,Gt),re.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&re.setValue(U,"batchingColorTexture",G._colorsTexture,Gt));let Hn=W.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&I.update(G,W,Je),(Ci||Et.receiveShadow!==G.receiveShadow)&&(Et.receiveShadow=G.receiveShadow,re.setValue(U,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(ze.envMapIntensity.value=L.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=C1()),Ci){if(re.setValue(U,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&Pf(ze,ts),ht&&k.fog===!0&&at.refreshFogUniforms(ze,ht),at.refreshMaterialUniforms(ze,k,vt,Lt,M.state.transmissionRenderTarget[w.id]),Et.needsLights&&Et.numLightProbeGrids>0){let pe=_,Be=0;for(let jn of M.state.lightProbeGridArray)jn.texture!==null&&(pe.textures[Be]=jn.texture,pe.min[Be]=jn.boundingBox.min,pe.max[Be]=jn.boundingBox.max,pe.resolution[Be]=jn.resolution,pe.intensity[Be]=jn.intensity,Be++);for(let jn in pe)pe[jn].length=Be;ze.probesSH.value=pe.textures,ze.probesMin.value=pe.min,ze.probesMax.value=pe.max,ze.probesResolution.value=pe.resolution,ze.probesIntensity.value=pe.intensity}Qs.upload(U,Gh(Et),ze,Gt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Qs.upload(U,Gh(Et),ze,Gt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&re.setValue(U,"center",G.center),re.setValue(U,"modelViewMatrix",G.modelViewMatrix),re.setValue(U,"normalMatrix",G.normalMatrix),re.setValue(U,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let pe=k.uniformsGroups;for(let Be=0,jn=pe.length;Be<jn;Be++){let Wh=pe[Be];ft.update(Wh,Je),ft.bind(Wh,Je)}}return Je}function Pf(w,L){w.ambientLightColor.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function If(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(w,L,W){let k=Ot.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ot.get(w.texture).__webglTexture=L,Ot.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){let W=Ot.get(w);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,W=0){Q=w,Z=L,H=W;let k=null,G=!1,ht=!1;if(w){let ut=Ot.get(w);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(U.FRAMEBUFFER,ut.__webglFramebuffer),_t.copy(w.viewport),Mt.copy(w.scissor),Jt=w.scissorTest,lt.viewport(_t),lt.scissor(Mt),lt.setScissorTest(Jt),q=-1;return}else if(ut.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(ut.__hasExternalTextures)Gt.rebindTextures(w,Ot.get(w.texture).__webglTexture,Ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let kt=w.depthTexture;if(ut.__boundDepthTexture!==kt){if(kt!==null&&Ot.has(kt)&&(w.width!==kt.image.width||w.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}let xt=w.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ht=!0);let Ct=Ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ct[L])?k=Ct[L][W]:k=Ct[L],G=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?k=Ot.get(w).__webglMultisampledFramebuffer:Array.isArray(Ct)?k=Ct[W]:k=Ct,_t.copy(w.viewport),Mt.copy(w.scissor),Jt=w.scissorTest}else _t.copy(Ft).multiplyScalar(vt).round(),Mt.copy(ce).multiplyScalar(vt).round(),Jt=ge;if(W!==0&&(k=N),lt.bindFramebuffer(U.FRAMEBUFFER,k)&&lt.drawBuffers(w,k),lt.viewport(_t),lt.scissor(Mt),lt.setScissorTest(Jt),G){let ut=Ot.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ut.__webglTexture,W)}else if(ht){let ut=L;for(let xt=0;xt<w.textures.length;xt++){let Ct=Ot.get(w.textures[xt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,W,ut)}}else if(w!==null&&W!==0){let ut=Ot.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ut.__webglTexture,W)}q=-1};function Vh(w){let L=Ot.get(w);return(L.__readFormat!==w.format||L.__readType!==w.type)&&(L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=_e.textureFormatReadable(w.format),L.__typeReadable=_e.textureTypeReadable(w.type)),L}this.readRenderTargetPixels=function(w,L,W,k,G,ht,wt,ut=0){if(!(w&&w.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(xt=xt[wt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Ct=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,xt);try{let kt=w.textures[ut],te=kt.format,At=kt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ut);let Zt=Vh(kt);if(Zt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=w.width-k&&W>=0&&W<=w.height-G&&U.readPixels(L,W,k,G,st.convert(te),st.convert(At),ht)}finally{lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,L,W,k,G,ht,wt,ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0&&(xt=xt[wt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(L>=0&&L<=w.width-k&&W>=0&&W<=w.height-G){let Ct=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,xt);let kt=w.textures[ut],te=kt.format,At=kt.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ut);let Zt=Vh(kt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(L,W,k,G,st.convert(te),st.convert(At),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ct);let de=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ad(U,de,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Te),U.deleteSync(de),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,W=0){let k=Math.pow(2,-W),G=Math.floor(w.image.width*k),ht=Math.floor(w.image.height*k),wt=L!==null?L.x:0,ut=L!==null?L.y:0;Gt.setTexture2D(w,0),lt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,wt,ut,G,ht),lt.unbindTexture()},this.copyTextureToTexture=function(w,L,W=null,k=null,G=0,ht=0){let wt,ut,xt,Ct,kt,te,At,Zt,Te,de=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(W!==null)wt=W.max.x-W.min.x,ut=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,kt=W.min.y,te=W.isBox3?W.min.z:0;else{let re=Math.pow(2,-G);wt=Math.floor(w.width*re),ut=Math.floor(w.height*re),w.isDataArrayTexture?xt=de.depth:w.isData3DTexture?xt=Math.floor(de.depth*re):xt=1,Ct=0,kt=0,te=0}k!==null?(At=k.x,Zt=k.y,Te=k.z):(At=0,Zt=0,Te=0);let he=st.convert(L.format),$e=st.convert(L.type),Et;L.isData3DTexture?(Gt.setTexture3D(L,0),Et=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Gt.setTexture2DArray(L,0),Et=U.TEXTURE_2D_ARRAY):(Gt.setTexture2D(L,0),Et=U.TEXTURE_2D),lt.activeTexture(U.TEXTURE0),lt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),lt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),lt.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let an=lt.getParameter(U.UNPACK_ROW_LENGTH),oe=lt.getParameter(U.UNPACK_IMAGE_HEIGHT),Qi=lt.getParameter(U.UNPACK_SKIP_PIXELS),Je=lt.getParameter(U.UNPACK_SKIP_ROWS),aa=lt.getParameter(U.UNPACK_SKIP_IMAGES);lt.pixelStorei(U.UNPACK_ROW_LENGTH,de.width),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de.height),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),lt.pixelStorei(U.UNPACK_SKIP_ROWS,kt),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,te);let Ci=w.isDataArrayTexture||w.isData3DTexture,ts=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){let re=Ot.get(w),ze=Ot.get(L),Hn=Ot.get(re.__renderTarget),pe=Ot.get(ze.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,Hn.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Be=0;Be<xt;Be++)Ci&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.get(w).__webglTexture,G,te+Be),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.get(L).__webglTexture,ht,Te+Be)),U.blitFramebuffer(Ct,kt,Ct+wt,kt+ut,At,Zt,At+wt,Zt+ut,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||w.isRenderTargetTexture||Ot.has(w)){let re=Ot.get(w),ze=Ot.get(L);lt.bindFramebuffer(U.READ_FRAMEBUFFER,O),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,V);for(let Hn=0;Hn<xt;Hn++)Ci?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,re.__webglTexture,G,te+Hn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,re.__webglTexture,G),ts?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.__webglTexture,ht,Te+Hn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ze.__webglTexture,ht),G!==0?U.blitFramebuffer(Ct,kt,Ct+wt,kt+ut,At,Zt,At+wt,Zt+ut,U.COLOR_BUFFER_BIT,U.NEAREST):ts?U.copyTexSubImage3D(Et,ht,At,Zt,Te+Hn,Ct,kt,wt,ut):U.copyTexSubImage2D(Et,ht,At,Zt,Ct,kt,wt,ut);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ts?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Et,ht,At,Zt,Te,wt,ut,xt,he,$e,de.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,ht,At,Zt,Te,de.width,de.height,xt,he,de.data):U.texSubImage3D(Et,ht,At,Zt,Te,wt,ut,xt,he,$e,de):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ht,At,Zt,wt,ut,he,$e,de.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ht,At,Zt,de.width,de.height,he,de.data):U.texSubImage2D(U.TEXTURE_2D,ht,At,Zt,wt,ut,he,$e,de);lt.pixelStorei(U.UNPACK_ROW_LENGTH,an),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Qi),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Je),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,aa),ht===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Et),lt.unbindTexture()},this.initRenderTarget=function(w){Ot.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){Z=0,H=0,Q=null,lt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Wd=160,P1=`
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
}`,I1=`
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
}`,ul=class{constructor(t,e,n){this.renderer=t,this.tile=e,this.uniforms={uFieldA:{value:null},uFieldB:{value:null},uField:{value:new se},uSlices:{value:new C(.9,4.2,9)}},this.data=new Float32Array(Wd*3*8);let i=new hn;i.setAttribute("position",new It(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),this.buffer=new Fr(this.data,8),this.buffer.setUsage(Kn),i.setAttribute("aPos",new Vs(this.buffer,4,0)),i.setAttribute("aColor",new Vs(this.buffer,4,4)),this.material=new Oi({glslVersion:$t,vertexShader:"precision highp float;"+P1,fragmentShader:I1,uniforms:{uField:this.uniforms.uField,uSlices:this.uniforms.uSlices,uHeights:{value:null},uHeightMap:{value:new se},uSteps:{value:n.fieldSteps}},blending:$s,blendSrc:Gi,blendDst:Gi,blendEquation:wi,depthTest:!1,depthWrite:!1,side:we,transparent:!0}),this.mesh=new Pt(i,this.material),this.mesh.frustumCulled=!1,this.scene=new Ui,this.scene.add(this.mesh),this.camera=new bi,this.count=0,this.texels=n.fieldTexels}fit({texture:t,x:e,z:n,wide:i,tall:r}){let a=this.tile;this.uniforms.uField.value.set(e,n,1/i,1/r),this.material.uniforms.uHeights.value=t,this.material.uniforms.uHeightMap.value.set(e,n,1/i,1/r),this.target?.dispose(),this.target=new Se(Math.round(i/a*this.texels),Math.round(r/a*this.texels)*3,{count:2,type:un,format:Ae,minFilter:ue,magFilter:ue,depthBuffer:!1}),this.uniforms.uFieldA.value=this.target.textures[0],this.uniforms.uFieldB.value=this.target.textures[1]}begin(){this.count=0,this.dim??=1}add(t,e,n,i,r,a,o,l=3){if(!(this.count>=Wd||r+a+o<.004)){for(let c=0;c<3;c++){let h=(this.count*3+c)*8,u=this.data;u[h]=t,u[h+1]=e,u[h+2]=n,u[h+3]=i,u[h+4]=r*this.dim,u[h+5]=a*this.dim,u[h+6]=o*this.dim,u[h+7]=l}this.count++}}render(){let t=this.renderer,e=t.getRenderTarget(),n=t.autoClear;this.mesh.geometry.instanceCount=this.count*3,this.buffer.clearUpdateRanges(),this.buffer.addUpdateRange(0,this.count*24),this.buffer.needsUpdate=!0,t.setRenderTarget(this.target),t.setClearColor(0,0),t.autoClear=!0,t.render(this.scene,this.camera),t.autoClear=n,t.setRenderTarget(e)}};var Ie=`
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
`,ye=`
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
`,Ze=`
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
    vec2 o = r * vec2(cos(b), sin(b)) * sqrt(t) * 2.6 * px;
    sum += step(q.z - .0016, texture(uShadow, q.xy + o).r);
  }
  return sum / 8.;
}
vec3 fogged(vec3 c, vec3 p) {
  float d = distance(p, cameraPosition);
  float h = exp(-max(p.y, 0.) / uFogTop);
  float f = 1. - exp(-d * uFogDensity * (.35 + .65 * h));
  // Towards a low sun the air itself lights up.
  vec3 air = uFogColor + uSunHaze * pow(max(dot(p - cameraPosition, uSunDir) / d, 0.), 5.);
  return mix(c, air, f);
}
`,Wi=`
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
`;var Me=6,qd={low:{name:"low",scale:.8,maxPixels:1e6,msaa:0,mirror:.34,fieldTexels:3,fieldSteps:6,fogSteps:0,bloom:4,rain:500,shadow:1024,ao:!1,folkDetail:0},medium:{name:"medium",scale:1,maxPixels:21e5,msaa:2,mirror:.5,fieldTexels:4,fieldSteps:9,fogSteps:10,bloom:5,rain:1400,shadow:2048,ao:!1,folkDetail:1},high:{name:"high",scale:1.5,maxPixels:46e5,msaa:4,mirror:.6,fieldTexels:5,fieldSteps:12,fogSteps:18,bloom:6,rain:2600,shadow:4096,ao:!0,folkDetail:1}},L1="in vec3 position; out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",nr={type:un,format:Ae,minFilter:ue,magFilter:ue,depthBuffer:!1},dl=class{constructor(t,e){let n=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!1});if(!n)throw new Error("webgl2");this.renderer=new ll({canvas:t,context:n,antialias:!1}),this.renderer.outputColorSpace=as,this.renderer.toneMapping=Un,this.renderer.autoClear=!0,this.renderer.info.autoReset=!1,this.floatTargets=!!n.getExtension("EXT_color_buffer_float")||!!n.getExtension("EXT_color_buffer_half_float"),this.canvas=t,this.scene=new Ui,this.scene.matrixWorldAutoUpdate=!0,this.camera=new tn(34,1,.3,420),this.mirrorCamera=new tn,this.shadowCamera=new Xs(-60,60,60,-60,1,260),this.tier=e,this.field=new ul(this.renderer,Me,e),this.shared={...this.field.uniforms,uTime:{value:0},uRain:{value:.25},uWet:{value:1},uSunDir:{value:new C(-.4,.8,.3).normalize()},uSunColor:{value:new Ut(.2,.19,.36)},uAwake:{value:0},uSkyUp:{value:new Ut(.13,.095,.22)},uSkyDown:{value:new Ut(.055,.034,.085)},uFogColor:{value:new Ut(.06,.03,.092)},uFogDensity:{value:.0055},uSunHaze:{value:new Ut(0,0,0)},uFogTop:{value:13},uShadow:{value:null},uShadowMatrix:{value:new Xt},uShadowOn:{value:0},uMirror:{value:null},uMirrorMatrix:{value:new Xt},uScreen:{value:new yt(1,1)},uAlbedo:{value:null},uNormal:{value:null},uClip:{value:0}},this.mirrorHidden=[],this.shadowDirty=!0,this.exposure=1.5,this.flash=0,this.passScene=new Ui,this.passCamera=new bi;let i=new be;i.setAttribute("position",new It(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.passMesh=new Pt(i),this.passMesh.frustumCulled=!1,this.passScene.add(this.passMesh),this.build()}pass(t,e,n={}){return new Oi({glslVersion:$t,vertexShader:"precision highp float;"+L1,fragmentShader:"precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 o;"+t,uniforms:e,depthTest:!1,depthWrite:!1,...n})}run(t,e){this.passMesh.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.passScene,this.passCamera)}build(){this.down=this.pass(`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uFirst;
      vec3 get(vec2 u) { vec3 c = min(texture(uTex, u).rgb, vec3(24.)); if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.55, 1.7, l); } return c; }
      void main() {
        vec3 c = get(vUv) * 4.;
        c += get(vUv + uPx * vec2(-1, -1)) + get(vUv + uPx * vec2(1, -1)) + get(vUv + uPx * vec2(-1, 1)) + get(vUv + uPx);
        c += (get(vUv + uPx * vec2(-2, 0)) + get(vUv + uPx * vec2(2, 0)) + get(vUv + uPx * vec2(0, 2)) + get(vUv + uPx * vec2(0, -2))) * .5;
        o = vec4(c / 10., 1.);
      }`,{uTex:{value:null},uPx:{value:new yt},uFirst:{value:0}}),this.up=this.pass(`
      uniform sampler2D uTex; uniform vec2 uPx; uniform float uGain;
      void main() {
        vec3 c = texture(uTex, vUv).rgb * 4.;
        c += (texture(uTex, vUv + uPx * vec2(1, 0)).rgb + texture(uTex, vUv - uPx * vec2(1, 0)).rgb + texture(uTex, vUv + uPx * vec2(0, 1)).rgb + texture(uTex, vUv - uPx * vec2(0, 1)).rgb) * 2.;
        c += texture(uTex, vUv + uPx).rgb + texture(uTex, vUv - uPx).rgb + texture(uTex, vUv + uPx * vec2(1, -1)).rgb + texture(uTex, vUv + uPx * vec2(-1, 1)).rgb;
        o = vec4(c / 16. * uGain, 1.);
      }`,{uTex:{value:null},uPx:{value:new yt},uGain:{value:1}},{blending:$s,blendSrc:Gi,blendDst:Gi,transparent:!0}),this.fog=this.pass(ye+Ie+`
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
      }`,{...N1(this.shared,"uFieldA","uFieldB","uField","uSlices","uTime","uSkyUp"),uDepth:{value:null},uUnproject:{value:new Xt},uEye:{value:new C},uThick:{value:.026},uSteps:{value:this.tier.fogSteps}}),this.blurFog=this.pass(`uniform sampler2D uTex; uniform vec2 uPx;
      void main() { vec4 c = vec4(0.); float n = 0.; for (int x = -1; x <= 2; x++) for (int y = -1; y <= 2; y++) { c += texture(uTex, vUv + (vec2(x, y) - .5) * uPx); n++; } o = c / n; }`,{uTex:{value:null},uPx:{value:new yt}}),this.aoPass=this.pass(ye+`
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
      }`,{uDepth:{value:null},uPx:{value:new yt},uClipRange:{value:new yt},uSpread:{value:1.6}}),this.final=this.pass(ye+`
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
      }`,{uTex:{value:null},uBloom:{value:null},uFog:{value:null},uAo:{value:null},uPx:{value:new yt},uExposure:{value:1},uBloomGain:{value:.16},uTime:this.shared.uTime,uHasFog:{value:0},uHasAo:{value:0},uGrain:{value:.028},uVignette:{value:.5},uFade:{value:0},uWarm:{value:0},uLean:{value:new C(1.02,.985,1.045)}}),this.depthMaterial=new Vt({glslVersion:$t,vertexShader:"void main() { vec4 p = vec4(position, 1.); gl_Position = projectionMatrix * modelViewMatrix * p; }",fragmentShader:"out vec4 o; void main() { o = vec4(1.); }",side:we})}haze(t){this.fog.uniforms.uThick.value=.026+t*.03,this.shared.uFogDensity.value=.0055+t*.0045}ease(){this.dynamic=Math.max(.5,(this.dynamic??1)*.84)}resize(t,e,n){let i=this.tier,r=Math.min(n,i.scale),a=t*e*r*r;a>i.maxPixels&&(r*=Math.sqrt(i.maxPixels/a)),r*=this.dynamic??1;let o=Math.max(2,Math.round(t*r)),l=Math.max(2,Math.round(e*r));if(this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),o===this.w&&l===this.h)return;this.w=o,this.h=l,this.renderer.setSize(o,l,!1),this.shared.uScreen.value.set(o,l);for(let u of["main","mirror","fogTarget","fogBlurred","ao"])this[u]?.dispose();this.chain?.forEach(u=>u.dispose()),this.main=new Se(o,l,{...nr,depthBuffer:!0,samples:i.msaa,depthTexture:new Nn(o,l,vn)});let c=Math.max(2,Math.round(o*i.mirror)),h=Math.max(2,Math.round(l*i.mirror));if(this.mirror=new Se(c,h,{...nr,depthBuffer:!0,generateMipmaps:!0,minFilter:Xn}),this.shared.uMirror.value=this.mirror.texture,i.fogSteps){let u=Math.round(o/4),d=Math.round(l/4);this.fogTarget=new Se(u,d,nr),this.fogBlurred=new Se(u,d,nr)}i.ao&&(this.ao=new Se(Math.round(o/2),Math.round(l/2),{...nr,type:Pe})),this.chain=[];for(let u=0,d=o>>1,p=l>>1;u<i.bloom&&d>4&&p>4;u++,d>>=1,p>>=1)this.chain.push(new Se(d,p,nr))}castShadow(t,e){this.shadowTarget??=new Se(this.tier.shadow,this.tier.shadow,{minFilter:fe,magFilter:fe,depthTexture:new Nn(this.tier.shadow,this.tier.shadow,vn)});let n=this.shadowCamera;n.left=n.bottom=-e,n.right=n.top=e,n.position.copy(t).addScaledVector(this.shared.uSunDir.value,120),n.up.set(0,1,0),n.lookAt(t),n.updateProjectionMatrix(),n.updateMatrixWorld();let i=[];this.scene.traverse(r=>{r.isMesh&&!r.userData.caster&&r.visible&&(r.visible=!1,i.push(r))}),this.scene.overrideMaterial=this.depthMaterial,this.renderer.setRenderTarget(this.shadowTarget),this.renderer.setClearColor(16777215,1),this.renderer.render(this.scene,n),this.scene.overrideMaterial=null,i.forEach(r=>{r.visible=!0}),this.shared.uShadow.value=this.shadowTarget.depthTexture,this.shared.uShadowMatrix.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this.shared.uShadowOn.value=1}drawMirror(){let t=this.camera,e=this.mirrorCamera;t.updateMatrixWorld();let n=new Xt().makeScale(1,-1,1);e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.matrixWorld.multiplyMatrices(n,t.matrixWorld).multiply(n),e.matrixWorldInverse.copy(e.matrixWorld).invert(),this.shared.uMirrorMatrix.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let i=this.mirrorHidden.filter(r=>r.visible);i.forEach(r=>{r.visible=!1}),this.shared.uClip.value=1,this.renderer.setRenderTarget(this.mirror),this.renderer.setClearColor(this.shared.uFogColor.value,1),this.renderer.render(this.scene,e),this.shared.uClip.value=0,i.forEach(r=>{r.visible=!0})}render(){let t=this.renderer,e=this.tier;t.info.reset(),this.field.render(),this.drawMirror(),t.setRenderTarget(this.main),t.setClearColor(this.shared.uFogColor.value,1),t.render(this.scene,this.camera);let n=this.final.uniforms;if(this.fogTarget){let l=this.fog.uniforms;l.uDepth.value=this.main.depthTexture,l.uUnproject.value.multiplyMatrices(this.camera.matrixWorld,this.camera.projectionMatrixInverse),l.uEye.value.copy(this.camera.position),this.run(this.fog,this.fogTarget),this.blurFog.uniforms.uTex.value=this.fogTarget.texture,this.blurFog.uniforms.uPx.value.set(1/this.fogTarget.width,1/this.fogTarget.height),this.run(this.blurFog,this.fogBlurred),n.uFog.value=this.fogBlurred.texture}if(n.uHasFog.value=this.fogTarget?1:0,this.ao){let l=this.aoPass.uniforms;l.uDepth.value=this.main.depthTexture,l.uPx.value.set(1/this.w,1/this.h),l.uClipRange.value.set(this.camera.near,this.camera.far),this.run(this.aoPass,this.ao),n.uAo.value=this.ao.texture}n.uHasAo.value=this.ao?1:0;let i=this.main.texture,r=this.w,a=this.h;this.chain.forEach((l,c)=>{this.down.uniforms.uTex.value=i,this.down.uniforms.uPx.value.set(1/r,1/a),this.down.uniforms.uFirst.value=c?0:1,this.run(this.down,l),i=l.texture,r=l.width,a=l.height});let o=t.autoClear;t.autoClear=!1;for(let l=this.chain.length-1;l>0;l--)this.up.uniforms.uTex.value=this.chain[l].texture,this.up.uniforms.uPx.value.set(1/this.chain[l].width,1/this.chain[l].height),this.run(this.up,this.chain[l-1]);t.autoClear=o,n.uTex.value=this.main.texture,n.uBloom.value=this.chain[0].texture,n.uPx.value.set(1/this.w,1/this.h),n.uExposure.value=this.exposure,this.run(this.final,null)}},N1=(s,...t)=>Object.fromEntries(t.map(e=>[e,s[e]]));var fl=["brick","asphalt","tin","tar","plaster","wood","sidewalk","leather"],z=Object.fromEntries(fl.map((s,t)=>[s,t]));async function D1(s,t){let e=new Image;e.src=s,await e.decode();let n=document.createElement("canvas");n.width=n.height=t;let i=n.getContext("2d",{willReadFrequently:!0});return i.drawImage(e,0,0,t,t),i.getImageData(0,0,t,t).data}async function Xd(s,t,e){let n=async(a,o)=>{let l=new Uint8Array(t*t*4*fl.length);await Promise.all(fl.map(async(h,u)=>l.set(await D1(`${s}${h}${a}.webp`,t),u*t*t*4)));let c=new os(l,t,t,fl.length);return c.format=Ae,c.type=Pe,c.colorSpace=o?ln:Yn,c.wrapS=c.wrapT=Os,c.minFilter=Xn,c.magFilter=ue,c.generateMipmaps=!0,c.anisotropy=e,c.needsUpdate=!0,c},[i,r]=await Promise.all([n("",!0),n("-n",!1)]);return{albedo:i,normal:r}}var ae=class{constructor(){this.p=[],this.n=[],this.u=[],this.m=[],this.t=[],this.i=[],this.frame()}frame(t=0,e=0,n=0,i=0,r=1,a=1){return this.w=r,this.d=a,this.o=[t,e,n],this.c=Math.cos(i),this.s=Math.sin(i),this}root(t,e,n,i){return this.r=[t,e,n,i],this.frame()}unroot(){return this.r=null,this.frame()}place(t,e,n){t*=this.w,n*=this.d;let i=this.o[0]+t*this.c+n*this.s,r=this.o[1]+e,a=this.o[2]-t*this.s+n*this.c,o=this.r;return o?[o[0]+i*o[3],o[1]+r*o[3],o[2]+a*o[3]]:[i,r,a]}turn(t,e,n){return[t*this.c+n*this.s,e,-t*this.s+n*this.c]}quad(t,e,n,i,r,a,o,l=[1,1,1,1]){let c=this.p.length/3,h=this.turn(...r),u=a.scale??.4;return[t,e,n,i].forEach((p,f)=>{this.p.push(...this.place(...p)),this.n.push(...h);let x=o?o[f]:Math.abs(r[1])>.7?[p[0],p[2]]:Math.abs(r[0])>.7?[p[2],p[1]]:[p[0],p[1]];this.u.push(x[0]*u+(a.shift??0),x[1]*u+(a.shift??0)*.37),this.m.push(a.layer??0,a.rough??1,a.metal??0,a.glow??0);let m=a.tint??[1,1,1];this.t.push(m[0],m[1],m[2],l[f])}),this.i.push(c,c+1,c+2,c,c+2,c+3),this}box(t,e,n,i,r,a,o,l="fblrt",c=1){let h=c,u=[h,h,1,1];return l.includes("f")&&this.quad([t,e,a],[i,e,a],[i,r,a],[t,r,a],[0,0,1],o,null,u),l.includes("b")&&this.quad([i,e,n],[t,e,n],[t,r,n],[i,r,n],[0,0,-1],o,null,u),l.includes("l")&&this.quad([t,e,n],[t,e,a],[t,r,a],[t,r,n],[-1,0,0],o,null,u),l.includes("r")&&this.quad([i,e,a],[i,e,n],[i,r,n],[i,r,a],[1,0,0],o,null,u),l.includes("t")&&this.quad([t,r,a],[i,r,a],[i,r,n],[t,r,n],[0,1,0],o),l.includes("d")&&this.quad([t,e,n],[i,e,n],[i,e,a],[t,e,a],[0,-1,0],o,null,[.6,.6,.6,.6]),this}tube(t,e,n,i,r,a=8,o=!1){let l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=Math.hypot(...l),h=l.map(x=>x/c),u=Math.abs(h[1])>.9?[1,0,0]:[0,1,0],d=U1(Yd(u,h)),p=Yd(h,d),f=(x,m,g)=>{let S=g/a*Math.PI*2,y=Math.sin(S),_=Math.cos(S);return[x[0]+(d[0]*_+p[0]*y)*m,x[1]+(d[1]*_+p[1]*y)*m,x[2]+(d[2]*_+p[2]*y)*m]};for(let x=0;x<a;x++){let m=x/a*Math.PI*2,g=(x+1)/a*Math.PI*2,S=this.p.length/3;for(let[y,_,T,M]of[[t,n,0,m],[t,n,0,g],[e,i,c,g],[e,i,c,m]]){let v=Math.sin(M),E=Math.cos(M),P=[d[0]*E+p[0]*v,d[1]*E+p[1]*v,d[2]*E+p[2]*v];this.p.push(...this.place(y[0]+P[0]*_,y[1]+P[1]*_,y[2]+P[2]*_)),this.n.push(...this.turn(...P)),this.u.push(M/6.283*Math.max(1,Math.round(_*8))*.5,T*(r.scale??.4)),this.m.push(r.layer??0,r.rough??1,r.metal??0,r.glow??0);let R=r.tint??[1,1,1];this.t.push(R[0],R[1],R[2],1)}if(this.i.push(S,S+1,S+2,S,S+2,S+3),o){let y=[h[0],h[1],h[2]];this.quad(f(e,i,x),f(e,i,x+1),e,e,y,r)}}return this}get empty(){return!this.i.length}geometry(){let t=new be;return t.setAttribute("position",new It(new Float32Array(this.p),3)),t.setAttribute("normal",new It(new Float32Array(this.n),3)),t.setAttribute("uv",new It(new Float32Array(this.u),2)),t.setAttribute("aMat",new It(new Float32Array(this.m),4)),t.setAttribute("aTint",new It(new Float32Array(this.t),4)),t.setIndex(this.p.length/3>65535?new It(new Uint32Array(this.i),1):new It(new Uint16Array(this.i),1)),t.computeBoundingSphere(),t}},Yd=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],U1=s=>{let t=Math.hypot(...s)||1;return s.map(e=>e/t)};var Kd=`
mat3 cotangent(vec3 n, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p); vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 a = cross(dp2, n), b = cross(n, dp1);
  vec3 t = a * du1.x + b * du2.x, bt = a * du1.y + b * du2.y;
  float m = inversesqrt(max(max(dot(t, t), dot(bt, bt)), 1e-12));
  return mat3(t * m, bt * m, n);
}`,gh="precision highp float; precision highp sampler2DArray;";function qi(s,t={}){return new Vt({glslVersion:$t,uniforms:{...s,uGlow:{value:1},uTintAll:{value:new Ut(1,1,1)},uKey:{value:new C},uKeyColor:{value:new Ut(0,0,0)},uFlame:{value:new se},...t.uniforms},defines:t.defines??{},side:t.side??oi,vertexShader:`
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
      }`,fragmentShader:gh+ye+Ie+Ze+jr+Kd+Wi+`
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
      }`})}function Zd(s){return new Vt({glslVersion:$t,uniforms:{...s,uPaths:{value:null},uPathOn:{value:0},uPathTint:{value:new C(1,1,1)},uPathSize:{value:new yt(26,16)}},vertexShader:`in vec4 aMat; in vec4 aTint; in vec2 aTile; out vec2 vTile; out vec3 vP; out vec3 vN; out vec2 vUv; flat out float vLayer; out float vWater; out vec4 vTint;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vUv = uv; vLayer = aMat.x; vWater = aMat.w; vTint = aTint; vTile = aTile; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:gh+ye+Ie+Ze+jr+Kd+Wi+`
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
        // Open water draws a light out into a long broken streak.
        if (vWater > .5) { float away = smoothstep(18., 90., distance(vP, cameraPosition)); drag += .045 * away; lod += 1.2 * away; off *= mix(1., .45, away); }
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
      }`})}function $d(s){return new Vt({glslVersion:$t,uniforms:{...s,uDaylight:{value:0}},vertexShader:`
      in vec4 aShop;   // open, trade, people 0..1, seed
      in vec2 aSize;
      out vec3 vP, vR, vN; out vec2 vL; flat out vec4 vShop; flat out vec2 vSize; out vec3 vEye;
      void main() {
        mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position.xy * vec2(aSize.x, aSize.y), 0., 1.);
        vP = w.xyz; vR = normalize(m[0].xyz); vN = normalize(m[2].xyz);
        vL = position.xy * aSize; vShop = aShop; vSize = aSize;
        vec3 e = vP - cameraPosition; vEye = vec3(dot(e, vR), e.y, -dot(e, vN));
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:gh+ye+Ie+Ze+Wi+`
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
}`;var jt={layer:z.tar,tint:[.42,.4,.46],metal:.7,rough:.62,scale:.6},vh=(s,t,e)=>(t=(t%1+1)%1,t<e?{layer:z.plaster,tint:s,glow:-(.04+t/e*.9),scale:.3}:{layer:z.tin,tint:s.map(n=>.1+n*.05),rough:.25,scale:.08}),ne=(s,t=2.4)=>({layer:z.plaster,tint:s,glow:t,scale:.3}),En=(...s)=>({layer:z.brick,tint:s,scale:.36}),Le=(...s)=>({layer:z.plaster,tint:s,scale:.2}),fi=(...s)=>({layer:z.tin,tint:s,scale:.3,metal:.35}),Fn=(...s)=>({layer:z.wood,tint:s,scale:.4}),dn={layer:z.plaster,tint:[.95,.62,.24],metal:.5,scale:.3},ml=[{name:"terraces",roof:"gable",tiles:[[.62,.46,.56],[.52,.44,.6],[.7,.46,.46]],walls:[En(1.1,.74,.66),En(1,.66,.72),En(1.15,.86,.7)],window:[1,.56,.24],lamp:"post",light:[1,.5,.17],air:[[.066,.03,.086],[.14,.095,.21],[.06,.034,.08]],lean:[1.03,.98,1.05]},{name:"market",roof:"barrel",tiles:[[.22,.62,.56],[.26,.54,.46],[.34,.6,.42]],walls:[Le(.42,.6,.56),Le(.66,.52,.4),Fn(.62,.46,.34)],window:[1,.62,.26],lamp:"paper",light:[1,.34,.12],air:[[.018,.056,.07],[.06,.15,.165],[.02,.05,.062]],lean:[.95,1.02,1.03]},{name:"theatres",roof:"mansard",tiles:[[.44,.26,.34],[.34,.3,.42],[.52,.24,.28]],walls:[Le(1.02,.72,.56),Le(.94,.5,.46),Le(1.05,.84,.66)],window:[1,.7,.36],lamp:"globes",light:[1,.74,.42],air:[[.07,.024,.05],[.175,.085,.13],[.074,.032,.054]],lean:[1.04,.98,1]},{name:"railway",roof:"saw",tiles:[[.62,.72,.8],[.72,.74,.74],[.54,.66,.72]],walls:[En(.6,.62,.72),En(.72,.64,.6),fi(.42,.5,.54)],window:[.74,1,.74],lamp:"arc",light:[.62,1,.7],air:[[.03,.07,.08],[.105,.19,.21],[.044,.07,.082]],lean:[.96,1.02,1]},{name:"wharves",roof:"shed",tiles:[[.78,.3,.24],[.26,.42,.66],[.74,.7,.62],[.24,.5,.5]],walls:[Fn(.8,.36,.28),Fn(.34,.48,.68),Fn(.84,.8,.72),Fn(.36,.56,.54)],window:[1,.72,.38],lamp:"wharf",light:[.62,.86,1],air:[[.028,.046,.08],[.075,.12,.19],[.028,.042,.07]],lean:[.96,1,1.05]},{name:"paragon",roof:"deck",tiles:[[.86,.9,1],[.78,.84,.94]],walls:[Le(1.1,1.14,1.22),Le(.92,.98,1.08),Le(1.2,1.2,1.24)],window:[.7,.88,1.1],lamp:"tube",light:[.78,.92,1.1],air:[[.056,.066,.096],[.155,.18,.24],[.066,.076,.104]],lean:[.98,1,1.05]},{name:"works",roof:"saw",tiles:[[.4,.26,.24],[.46,.3,.24],[.34,.26,.28]],walls:[En(.92,.46,.36),En(.7,.4,.36),En(.82,.52,.4)],window:[1,.38,.1],lamp:"brazier",light:[1,.3,.06],air:[[.074,.028,.024],[.15,.078,.066],[.066,.03,.028]],lean:[1.08,.97,.93]}],F1=(s,t)=>Math.floor((Math.sin(s*12.9+t*78.2)*43758.5%1+1)%1*7);function pi(s,t,e){return s.mode===3?ml[(s.plan_number+s.step)%7]:s.district<7?ml[s.district]:ml[F1(Math.floor(t/5),Math.floor(e/4))]}function ef(s,t){let e=t.mode!==3&&t.district===7?[[.04,.034,.092],[.105,.105,.215],[.04,.036,.08]]:pi(t,0,0).air,n=(i,r)=>i.value.setRGB(...r);return n(s.uFogColor,e[0]),n(s.uSkyUp,e[1]),n(s.uSkyDown,e[2]),t.district===7?[1,.99,1.05]:pi(t,0,0).lean}function ms(s,t,e,n,i,r,a,o,l,c=0){let h=Math.hypot(r-n,a-i),u=n>r,d=Math.abs(r-n)/h,p=(a-i)/h*(u?1:-1),f=.07;for(let x=0;x<o;x++){let m=x/o,g=(x+1)/o,S=(F,N)=>[n+(r-n)*F+p*N,i+(a-i)*F+d*N],[y,_]=S(m,f),[T,M]=S(g,0),[v,E]=S(m,-.01),P=c*m,R=c*g,D={...l,tint:l.tint.map(F=>F*(.86+x*7%5*.07))};u?(s.quad([t+P,_,y],[e-P,_,y],[e-R,M,T],[t+R,M,T],[0,d,p],D),s.quad([t+P,E,v],[e-P,E,v],[e-P,_,y],[t+P,_,y],[0,0,1],D,null,[.5,.5,1,1])):s.quad([e-P,_,y],[t+P,_,y],[t+R,M,T],[e-R,M,T],[0,d,p],D)}}var O1={gable(s,t,e,n,i,r,a){let o=Math.min(2.3,e*.36),l={layer:z.wood,tint:n,scale:.55,rough:.8};ms(s,-.12,t+.12,e+.3,-.12,e/2,o,6,l),ms(s,-.12,t+.12,-.3,-.12,e/2,o,4,l),s.quad([0,0,0],[0,0,e],[0,o,e/2],[0,o,e/2],[-1,0,0],i),s.quad([t,0,e],[t,0,0],[t,o,e/2],[t,o,e/2],[1,0,0],i),s.box(-.14,o-.03,e/2-.13,t+.14,o+.13,e/2+.13,{...l,tint:n.map(h=>h*.7)},"fblrt");let c=h=>{s.box(h,o-1.1,e/2-.45,h+.85,o+1.15,e/2+.35,En(.86,.56,.52)),s.box(h-.08,o+1.1,e/2-.53,h+.93,o+1.27,e/2+.43,{layer:z.sidewalk,tint:[.56,.48,.5]},"fblrtd");for(let u of[.2,.62])s.tube([h+u,o+1.27,e/2-.05],[h+u,o+1.75,e/2-.05],.14,.11,{layer:z.leather,tint:[.86,.42,.28]},7)};c(.35),t>9&&r>.4&&c(t-1.3),r>.35&&Jd(s,t*(r>.7?.5:.32)+.2,e*.74,o*.32,1.2,a,r*1.9%1,l,i)},barrel(s,t,e,n,i,r,a){let c={layer:z.tin,tint:n,scale:.5,metal:.25,rough:.7},h=u=>{let d=u/8*Math.PI;return[e/2+Math.cos(d)*(e/2+.1),Math.sin(d)*1.75]};for(let u=0;u<8;u++){let[d,p]=h(u),[f,x]=h(u+1),m=u===3||u===4,g=(u+.5)/8*Math.PI,S=[0,Math.sin(g),Math.cos(g)*.8],y=Math.hypot(S[1],S[2]),_=m?vh(a.window,r*7.7,.45):c;s.quad([0,p,d],[t,p,d],[t,x,f],[0,x,f],S.map(T=>T/y),_);for(let T=0;T<=t+.01;T+=t/Math.round(t/1.5))s.quad([T-.05,p+.05,d+S[2]*.06],[T+.05,p+.05,d+S[2]*.06],[T+.05,x+.05,f+S[2]*.06],[T-.05,x+.05,f+S[2]*.06],S.map(v=>v/y),{...c,tint:n.map(v=>v*(m?.7:1.35))})}for(let[u,d]of[[0,-1],[t,1]])for(let p=0;p<8;p++){let[f,x]=h(d<0?p+1:p),[m,g]=h(d<0?p:p+1);s.quad([u,0,f],[u,0,m],[u,g,m],[u,x,f],[d,0,0],i)}s.box(-.06,-.12,e,t+.06,.1,e+.3,{...c,tint:[.86,.6,.3]},"fblrtd")},mansard(s,t,e,n,i,r,a){let c={layer:z.wood,tint:n,scale:.7,rough:.7};ms(s,0,t,e,0,e-1,1.9,6,c,1),ms(s,0,t,0,0,1,1.9,3,c,1),s.quad([0,0,0],[0,0,e],[1,1.9,e-1],[1,1.9,1],[-.88,.47,0],c),s.quad([t,0,e],[t,0,0],[t-1,1.9,1],[t-1,1.9,e-1],[.88,.47,0],c),s.quad([1,1.9,e-1],[t-1,1.9,e-1],[t-1,1.9,1],[1,1.9,1],[0,1,0],{layer:z.sidewalk,tint:[.4,.32,.38],scale:.2}),s.box(-.12,-.16,e-.1,t+.12,.1,e+.22,dn,"fblrtd"),s.box(1-.05,1.9,e-1-.06,t-1+.05,1.9+.12,e-1+.08,dn,"fblrt");for(let h=1;h<t-1;h+=.55)s.box(h,1.9+.12,e-1-.03,h+.1,1.9+.46,e-1+.03,dn,"fblrt");for(let h=1.6,u=0;h<t-1;h+=2.7,u++)Jd(s,h,e-.15,.25,1.05,a,(r*3.7+u*.29)%1,c,dn)},saw(s,t,e,n,i,r,a){let o=Math.max(2,Math.round(e/2.9)),l=e/o,c=1.45,h={layer:z.tin,tint:n,scale:.45,metal:.2,rough:.8};for(let u=0;u<o;u++){let d=e-u*l,p=d-l,f=(r*5.3+u*.37)%1;for(let x=0;x<t-.1;x+=1.5)s.quad([x+.06,.2,d-.02],[x+1.44,.2,d-.02],[x+1.44,c-.08,d-.3],[x+.06,c-.08,d-.3],[0,.2,.98],vh(a.window.map(m=>m*.7),f,.34));s.box(0,0,d-.12,t,.2,d,i,"ft");for(let x=0;x<=t;x+=1.5)s.quad([x-.06,.2,d+0],[x+.06,.2,d+0],[x+.06,c,d-.28],[x-.06,c,d-.28],[0,.2,.98],jt);ms(s,0,t,p+.02,.02,d-.3,c,2,h),s.box(-.04,c-.06,d-.42,t+.04,c+.06,d-.22,{...h,tint:n.map(x=>x*1.3)},"fblrt"),s.quad([0,0,p],[0,0,d],[0,c,d-.3],[0,c,d-.3],[-1,0,0],i),s.quad([t,0,d],[t,0,p],[t,c,d-.3],[t,c,d-.3],[1,0,0],i)}},shed(s,t,e,n,i,r,a,o){let l=Math.max(1,Math.round(t/7)),c=t/l;for(let h=0;h<l;h++){let u=h*c,d=c*.34,p=u+c/2,f={layer:z.tin,tint:n,scale:.5,metal:.15,rough:.75};o(Math.PI/2,u,e),ms(s,-.35,e+.3,c+.2,-.1,c/2,d,5,f),ms(s,-.35,e+.3,-.2,-.1,c/2,d,5,f),o(),s.quad([u,0,e],[u+c,0,e],[p,d,e],[p,d,e],[0,0,1],i),s.box(p-.5,d*.22,e,p+.5,d*.22+.95,e+.05,ne(a.window,-(.1+r*.8)),"f"),s.box(p-.03,d*.22,e,p+.03,d*.22+.95,e+.09,Fn(.4,.3,.3),"flr"),s.box(p-.5,d*.22+.44,e,p+.5,d*.22+.5,e+.09,Fn(.4,.3,.3),"ftd"),s.box(p-.1,d-.45,e,p+.1,d-.25,e+1.2,jt,"fblrtd"),s.tube([p,d-.45,e+1.05],[p,d-1.5,e+1.05],.02,.02,jt,4)}},deck(s,t,e,n,i,r,a){let o={layer:z.sidewalk,tint:n.map(h=>h*.74),scale:.16,rough:1};s.quad([0,.02,e],[t,.02,e],[t,.02,0],[0,.02,0],[0,1,0],o);for(let[h,u,d,p]of[[0,e-.3,t,e],[0,0,t,.3],[0,0,.3,e],[t-.3,0,t,e]])s.box(h,0,u,d,.62,p,{...i,scale:.3},"fblrt");s.box(0,.62,e-.06,t,.68,e+.02,ne(a.window,.55),"ft");let l=Math.floor(t/2.6),c=e>6?2:1;if(r>.25)for(let h=0;h<l;h++)for(let u=0;u<c;u++){let d=(h+.5)*t/l-.8,p=(u+.5)*e/c-.75;s.box(d,.02,p,d+1.6,.34,p+1.4,{...i,scale:.3},"fblr"),s.quad([d+.1,.345,p+1.3],[d+1.5,.345,p+1.3],[d+1.5,.345,p+.1],[d+.1,.345,p+.1],[0,1,0],vh(a.window,r*7+h*.31+u*.17,.42))}}};function Jd(s,t,e,n,i,r,a,o,l){s.box(t,n,e-1.4,t+i,n+1.25,e,l,"flr"),s.quad([t+.16,n+.15,e+.015],[t+i-.16,n+.15,e+.015],[t+i-.16,n+1.25-.12,e+.015],[t+.16,n+1.25-.12,e+.015],[0,0,1],a>.82?{layer:z.tin,tint:[.1,.12,.17],rough:.22,scale:.05}:ne(r.window,-(.02+a))),s.box(t+i/2-.03,n+.15,e,t+i/2+.03,n+1.25-.12,e+.05,Fn(.34,.28,.3),"flr"),s.quad([t-.12,n+1.25,e+.16],[t+i/2,n+1.25+.5,e+.16],[t+i/2,n+1.25+.5,e-1.5],[t-.12,n+1.25,e-1.5],[-.64,.77,0],o),s.quad([t+i/2,n+1.25+.5,e+.16],[t+i+.12,n+1.25,e+.16],[t+i+.12,n+1.25,e-1.5],[t+i/2,n+1.25+.5,e-1.5],[.64,.77,0],o),s.quad([t-.1,n+1.25,e+.1],[t+i+.1,n+1.25,e+.1],[t+i/2,n+1.25+.46,e+.1],[t+i/2,n+1.25+.46,e+.1],[0,0,1],l)}function vl(s,t,e,n,i,r,a,o,l){let c=(h=0,u=0,d=0)=>s.frame(e+u,n,i+d,h);c(),O1[t.roof](s,r,a,t.tiles[Math.floor(o*997)%t.tiles.length],l,o,t,c),s.frame()}function nf(s,t,e,n,i,r){let[a,o,l]=t.light,c=(h,u,d,p=0,f=0)=>r.push([e+f,h,n+p,u,a*d,o*d,l*d]);if(t.lamp==="post"&&(s.tube([e,0,n],[e,3.1,n],.07,.045,jt,6),s.box(e-.14,3.05,n-.14,e+.14,3.45,n+.14,ne(t.light,3),"fblr"),s.box(e-.2,3.45,n-.2,e+.2,3.55,n+.2,jt),c(3.2,10,3)),t.lamp==="globes"){s.tube([e,0,n],[e,3.6,n],.11,.06,{...dn,tint:[.5,.34,.22]},8),s.tube([e,0,n],[e,.5,n],.24,.14,dn,8);for(let[h,u]of[[-.5,3.2],[.5,3.2],[0,3.75]])s.tube([e,3,n],[e+h,u-.1,n],.03,.03,dn,5),Xi(s,e+h,u+.12,n,.23,ne([1,.84,.58],3.4));c(3.6,12,4.4)}if(t.lamp==="arc"&&(s.tube([e,0,n],[e,5.6,n],.1,.06,jt,6),s.tube([e,5.5,n],[e,5.9,n+(i?-1.4:1.4)],.045,.04,jt,5),s.tube([e,5.7,n+(i?-1.5:1.5)],[e,5.45,n+(i?-1.5:1.5)],.12,.34,jt,9),s.tube([e,5.4,n+(i?-1.5:1.5)],[e,5.46,n+(i?-1.5:1.5)],.3,.3,ne(t.light,4),9,!0),c(4.8,13,3.8,i?-1.5:1.5)),t.lamp==="wharf"&&(s.tube([e,0,n],[e,2.6,n],.15,.12,Fn(.5,.42,.38),7,!0),s.tube([e,2.5,n],[e,3.1,n+(i?-.6:.6)],.035,.035,jt,5),s.tube([e,2.92,n+(i?-.7:.7)],[e,3.12,n+(i?-.7:.7)],.28,.1,fi(.3,.5,.6),9),Xi(s,e,2.86,n+(i?-.7:.7),.14,ne(t.light,5)),c(2.7,10,3.4,i?-.7:.7)),t.lamp==="tube"&&(s.box(e-.09,0,n-.09,e+.09,4.6,n+.09,Le(.9,.94,1)),s.box(e-.05,1.2,n+.09,e+.05,4.5,n+.13,ne(t.light,4),"flr"),c(3.2,11,4)),t.lamp==="brazier"){for(let h of[0,2.1,4.2])s.tube([e+Math.cos(h)*.3,0,n+Math.sin(h)*.3],[e+Math.cos(h)*.2,.8,n+Math.sin(h)*.2],.03,.03,jt,4);s.tube([e,.62,n],[e,1.02,n],.22,.36,{...jt,tint:[.5,.22,.14]},9),s.tube([e,.98,n],[e,1.03,n],.32,.32,ne([1,.34,.06],5),9,!0);for(let[h,u]of[[-.12,.3],[.1,.42],[0,.2]])s.tube([e+h,1,n+h*.4],[e+h*.6,1+u,n],.11,.01,ne([1,.5,.1],6),5);c(1.6,10,4.6)}if(t.lamp==="paper"){for(let h of[0]){s.tube([e,0,n],[e,4.4,n],.08,.05,Fn(.6,.3,.22),6),s.box(e-.5,4.2,n-.04,e+.5,4.3,n+.04,Fn(.6,.3,.22),"fblrtd");for(let u of[-.42,.42])sf(s,e+u,3.72,n,.24,.5,t.light)}c(3.6,10,3.4)}}function Xi(s,t,e,n,i,r,a=5){for(let o=0;o<a;o++){let l=-Math.PI/2+o/a*Math.PI,c=-Math.PI/2+(o+1)/a*Math.PI;s.tube([t,e+Math.sin(l)*i,n],[t,e+Math.sin(c)*i,n],Math.cos(l)*i+.001,Math.cos(c)*i+.001,r,10)}}function sf(s,t,e,n,i,r,a){let o=ne(a,2.8);s.tube([t,e-r/2,n],[t,e-r/4,n],i*.5,i,o,9),s.tube([t,e-r/4,n],[t,e+r/4,n],i,i,o,9),s.tube([t,e+r/4,n],[t,e+r/2,n],i,i*.5,o,9),s.tube([t,e+r/2,n],[t,e+r/2+.08,n],i*.4,i*.4,jt,8,!0)}function rf(s,t,e,n,i,r,a,o,l){let h=u=>[e+(i-e)*u,a-Math.sin(u*Math.PI)*1,n+(r-n)*u];for(let u=0;u<9;u++)s.tube(h(u/9),h((u+1)/9),.02,.02,jt,3);if(t.lamp==="paper"){for(let d=1;d<9;d++){let[p,f,x]=h(d/9),m=d%3===0?[1,.78,.34]:d%3===1?[1,.26,.12]:[1,.46,.16];sf(s,p,f-.3,x,.23,.46,m)}let u=h(.5);o.push([u[0],u[1]-.4,u[2],11,3.8,1.5,.5])}else if(t.lamp==="globes"){for(let d=1;d<18;d++){let[p,f,x]=h(d/9/2);s.box(p-.06,f-.16,x-.06,p+.06,f-.03,x+.06,ne([1,.8,.5],3.6),"fblrd")}let u=h(.5);o.push([u[0],u[1],u[2],10,3,2,.9])}}var jd=(s,t,e,n,i,r,a,o=jt,l=2.2)=>{let c=Math.round((i-e)/l),h=d=>{let p=d/c;return[e+(i-e)*p,r+(a-r)*p]},u=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let[d,p]of u)s.tube([t+d*r,e,n+p*r],[t+d*a,i,n+p*a],.13,.08,o,5);for(let d=0;d<c;d++){let[p,f]=h(d),[x,m]=h(d+1);u.forEach(([g,S],y)=>{let[_,T]=u[(y+1)%4];s.tube([t+g*f,p,n+S*f],[t+_*m,x,n+T*m],.045,.045,o,4),s.tube([t+g*m,x,n+S*m],[t+_*m,x,n+T*m],.045,.045,o,4)})}},Qd=(s,t,e,n,i,r,a,o)=>{for(let h=0;h<7;h++){let u=h/7*Math.PI/2,d=(h+1)/7*Math.PI/2;s.tube([t,e+Math.sin(u)*i*1.05,n],[t,e+Math.sin(d)*i*1.05,n],Math.cos(u)*i,Math.cos(d)*i+.01,o&&h<6?o:r,20);for(let p=0;p<a;p++){let f=p/a*Math.PI*2,x=Math.cos(f),m=Math.sin(f);s.tube([t+x*Math.cos(u)*i*1.02,e+Math.sin(u)*i*1.07,n+m*Math.cos(u)*i*1.02],[t+x*Math.cos(d)*i*1.02,e+Math.sin(d)*i*1.07,n+m*Math.cos(d)*i*1.02],.1,.1,r,4)}}},pl=(s,t,e,n,i,r,a,o,l,c,h=2.4,u=1.5)=>{s.box(t,e,n,i,r,a,o,"fblrt");for(let d=e+1,p=0;d+u<r;d+=h,p++)for(let f=t+.8,x=0;f+1.2<i;f+=h,x++)s.quad([f,d,a+.03],[f+1.2,d,a+.03],[f+1.2,d+u,a+.03],[f,d+u,a+.03],[0,0,1],ne(c,-(.02+(x*37+p*61+l)%97/97*.95)))},af={mast(s,t,e,n){pl(s,t-6,0,e-4,t+6,10,e+4,En(.9,.58,.6),3,[1,.56,.24]),s.box(t-6.3,10,e-4.3,t+6.3,10.4,e+4.3,{layer:z.sidewalk,tint:[.5,.44,.5]},"fblrtd"),s.box(t-2.4,10.4,e-1.5,t+2.4,13.2,e+2.6,En(1,.7,.62)),s.box(t-1.9,11.1,e+2.6,t+1.9,12.7,e+2.66,ne([1,.7,.3],3.2),"f");for(let i of[-1.9,-.65,.6,1.85])s.box(t+i-.05,11,e+2.6,t+i+.05,12.8,e+2.74,Fn(.3,.22,.24),"flr");s.tube([t+.15,11.1,e+2.69],[t+.15,11.75,e+2.69],.34,.26,{layer:z.leather,tint:[.05,.03,.05]},8),Xi(s,t+.15,11.98,e+2.69,.2,{layer:z.leather,tint:[.05,.03,.05]}),s.box(t-2.8,13.2,e-1.9,t+2.8,13.5,e+3.1,fi(.5,.4,.5),"fblrtd"),jd(s,t,13.5,e,33,1.7,.25,{...jt,tint:[.78,.3,.3]});for(let[i,r]of[[20,1],[26.5,1],[33.2,1.6]])Xi(s,t,i,e+.3,.3*r,ne([1,.1,.1],6)),n.push([t,i,e+1.5,9,5,.5,.5]);for(let i of[-1,1])s.tube([t,30,e],[t+i*15,8,e-2],.03,.03,jt,3),s.tube([t,24,e],[t+i*9,9,e+2],.03,.03,jt,3);n.push([t,12,e+6,15,9,5,1.8])},hall(s,t,e,n){let i=fi(.24,.56,.48),r=ne([1,.62,.26],1.25);for(let a of[-1,1])pl(s,t+a*12-5.5,0,e-4,t+a*12+5.5,8,e+4,Le(.44,.6,.54),9,[1,.62,.26]),vl(s,ml[1],t+a*12-5.5,8,e-4,11,8,.3,Le(.44,.6,.54));s.tube([t,0,e],[t,9.5,e],7.2,7.2,Le(.52,.66,.58),20);for(let a=0;a<20;a++){let o=a/20*Math.PI*2;s.tube([t+Math.cos(o)*7.3,0,e+Math.sin(o)*7.3],[t+Math.cos(o)*7.3,9.5,e+Math.sin(o)*7.3],.22,.22,i,5)}s.tube([t,5.2,e],[t,8.8,e],7.26,7.26,r,20),s.tube([t,9.5,e],[t,10.1,e],7.7,7.7,dn,20),Qd(s,t,10.1,e,7.1,i,16,r),s.tube([t,17.4,e],[t,19.8,e],1.2,1.1,r,10),s.tube([t,19.8,e],[t,21.6,e],1.6,.08,i,10),Xi(s,t,22,e,.45,ne([1,.3,.12],5)),n.push([t,12,e+9,20,13,6.5,2.4],[t,21,e+3,10,6,2,.8])},palace(s,t,e,n,i){let r=Le(1.15,.88,.68),a=Le(.62,.16,.22),o=8.2,l=i;s.box(t-o,0,e-9,t+o,l+6.5,e-.6,r,"fblrt"),s.box(t-o-.4,l+6.5,e-9.3,t+o+.4,l+7.1,e-.1,dn,"fblrtd");for(let c=0;c<6;c++){let h=t-o+1+c*(o*2-2)/5;s.tube([h,l+.6,e-.3],[h,l+6.3,e-.3],.42,.36,r,12),s.box(h-.6,l+6.1,e-.8,h+.6,l+6.5,e+.2,dn,"fblrtd"),s.box(h-.6,l+.2,e-.8,h+.6,l+.6,e+.2,dn,"fblrtd")}for(let c=0;c<5;c++){let h=t-o+1+(c+.5)*(o*2-2)/5;s.box(h-.75,l+1,e-.6,h+.75,l+4.4,e-.54,ne([1,.6,.26],1.7),"f");for(let u=0;u<5;u++){let d=u/5*Math.PI,p=(u+1)/5*Math.PI;s.quad([h,l+4.4,e-.54],[h+Math.cos(d)*.75,l+4.4+Math.sin(d)*.75,e-.54],[h+Math.cos(p)*.75,l+4.4+Math.sin(p)*.75,e-.54],[h,l+4.4,e-.54],[0,0,1],ne([1,.6,.26],1.7))}s.box(h-.8,l+1,e-.54,h-.5,l+4.6,e-.46,a,"f"),s.box(h+.5,l+1,e-.54,h+.8,l+4.6,e-.46,a,"f")}s.quad([t-o,l+7.1,e-.2],[t+o,l+7.1,e-.2],[t,l+10.6,e-.2],[t,l+10.6,e-.2],[0,0,1],r);for(let c of[-1,1])s.tube([t+c*o,l+7.2,e-.1],[t,l+10.8,e-.1],.22,.22,dn,6),B1(s,t+c*1.25,l+8.4,e-.05,c);Qd(s,t,l+7.1,e-5.4,4.6,{...dn,tint:[.42,.62,.52]},14),s.tube([t,l+12,e-5.4],[t,l+13.8,e-5.4],.9,.8,ne([1,.7,.34],2.6),10),s.tube([t,l+13.8,e-5.4],[t,l+15.6,e-5.4],1.1,.05,dn,10);for(let c of[-1,1]){s.box(t+c*(o+.9)-.55,l-1.4,e-.7,t+c*(o+.9)+.55,l+9.4,e+.2,a);for(let h=0;h<13;h++)s.box(t+c*(o+.9)-.36,l-1+h*.78,e+.2,t+c*(o+.9)+.36,l-.5+h*.78,e+.28,ne(h%2?[1,.74,.34]:[1,.22,.26],3),"f");n.push([t+c*(o+.9),l+4,e+2.2,11,7,2.6,1.6])}for(let c=0;c<=22;c++)s.box(t-o+c*o/11-.08,l+6.72,e-.1,t-o+c*o/11+.08,l+6.9,e+.02,ne([1,.82,.5],4),"f");n.push([t-4,l+3,e+3,14,10,6.2,2.8],[t+4,l+3,e+3,14,10,6.2,2.8],[t,l+9,e+3,12,8,5,2.2])},station(s,t,e,n){let i=En(.66,.68,.8),r=t+21;for(let a=0;a<14;a++){let o=a/14*Math.PI*2,l=(a+1)/14*Math.PI*2,c=10,h=[r+Math.cos(o)*c,e-5+Math.sin(o)*c],u=[r+Math.cos(l)*c,e-5+Math.sin(l)*c];s.tube([h[0],0,h[1]],[h[0],19,h[1]],.3,.22,{...jt,tint:[.44,.62,.62]},6);for(let d of[6.4,12.7,19])s.tube([h[0],d,h[1]],[u[0],d,u[1]],.14,.14,{...jt,tint:[.44,.62,.62]},4);for(let d of[6.4,12.7])s.tube([h[0],d,h[1]],[u[0],d+6.3,u[1]],.05,.05,jt,3),s.tube([u[0],d,u[1]],[h[0],d+6.3,h[1]],.05,.05,jt,3);a%2===0&&Xi(s,h[0],19.4,h[1],.22,ne([.5,1,.6],4))}s.tube([r,0,e-5],[r,10,e-5],9.3,9.3,fi(.42,.56,.58),26);for(let a=0;a<4;a++)s.tube([r,10+a*.5,e-5],[r,10.5+a*.5,e-5],9.3*Math.cos(a*.28),9.3*Math.cos((a+1)*.28),fi(.46,.6,.62),26);s.tube([r,11.9,e-5],[r,12,e-5],4.1,.01,fi(.46,.6,.62),26),pl(s,t-3,0,e-3,t+3,18,e+3,i,5,[.74,1,.74],3.1,1.8),s.box(t-3.5,18,e-3.5,t+3.5,18.6,e+3.5,{layer:z.sidewalk,tint:[.7,.74,.76]},"fblrtd"),s.box(t-3,18.6,e-3,t+3,24,e+3,i),tf(s,t,21.3,e+3.05,2.3),s.frame(t+3.05,0,e,Math.PI/2),tf(s,0,21.3,0,2.3),s.frame(),s.box(t-3.4,24,e-3.4,t+3.4,24.6,e+3.4,{layer:z.sidewalk,tint:[.7,.74,.76]},"fblrtd");for(let[a,o,l,c]of[[[-3.2,3.2],[3.2,3.2],0,1],[[3.2,3.2],[3.2,-3.2],1,0],[[3.2,-3.2],[-3.2,-3.2],0,-1],[[-3.2,-3.2],[-3.2,3.2],-1,0]])s.quad([t+a[0],24.6,e+a[1]],[t+o[0],24.6,e+o[1]],[t,31,e],[t,31,e],[l*.9,.44,c*.9],fi(.34,.52,.52));n.push([t,21,e+6,15,8,11,8],[t+5,21,e+1,11,5,7,5],[r,14,e+7,16,3,5,3.6])},harbour(s,t,e,n){let i=Le(1.1,1.12,1.16),r=Le(.86,.2,.16);for(let a=0;a<6;a++)s.tube([t,a*3.4,e],[t,(a+1)*3.4,e],3.1-a*.24,3.1-(a+1)*.24,a%2?r:i,18);s.tube([t,20.4,e],[t,20.8,e],2.5,2.5,jt,16,!0);for(let a=0;a<14;a++){let o=a/14*Math.PI*2;s.tube([t+Math.cos(o)*2.3,20.8,e+Math.sin(o)*2.3],[t+Math.cos(o)*2.3,21.8,e+Math.sin(o)*2.3],.04,.04,jt,4)}s.tube([t,20.8,e],[t,23.2,e],1.35,1.35,ne([.9,.96,1],5),12),s.tube([t,23.2,e],[t,25,e],1.8,.1,r,14),Xi(s,t,25.2,e,.25,jt),n.push([t,22,e+3,18,11,13,16]);for(let[a,o]of[[t-17,1],[t-40,-1]]){jd(s,a,0,e+1,14,2.4,1.3,{...jt,tint:[.86,.56,.16]}),s.box(a-2,14,e-.8,a+2,16.6,e+2.6,fi(.92,.58,.16)),s.box(a-1.4,14.8,e+2.6,a+1.4,16.2,e+2.66,ne([1,.72,.38],1.8),"f");let l=[a+o*15,27,e+3];for(let[c,h]of[[-.7,0],[.7,0],[0,1.1]])s.tube([a+c*.4,16.4+h,e+1+c],[l[0],l[1]+h*.3,l[2]+c*.3],.1,.07,{...jt,tint:[.86,.56,.16]},5);for(let c=0;c<11;c++){let h=c/11,u=(c+1)/11,d=(p,f,x)=>[a+(l[0]-a)*p,16.4+x*(1-p*.7)+(l[1]-16.4)*p,e+1+f*(1-p*.7)+2*p];s.tube(d(h,-.7,0),d(u,0,1.1),.045,.045,jt,3),s.tube(d(u,.7,0),d(h,0,1.1),.045,.045,jt,3)}s.tube(l,[l[0],12,l[2]],.035,.035,jt,4),s.box(l[0]-.35,11.2,l[2]-.35,l[0]+.35,12.1,l[2]+.35,fi(.92,.58,.16)),s.tube([a,16.6,e],[a-o*1.5,22,e],.1,.1,jt,5),s.tube([a-o*1.5,22,e],l,.035,.035,jt,3),Xi(s,l[0],l[1]+.5,l[2],.25,ne([1,.16,.1],6)),n.push([l[0],l[1],l[2]+1,8,5,.8,.6],[a,15.5,e+4.5,11,5,3.4,1.6])}},tower(s,t,e,n){let i=Le(1,1.06,1.16);s.box(t-6,0,e-4,t+6,33,e+4,i,"fblrt");for(let r=1.4;r<31.5;r+=2.1)s.quad([t-5.6,r,e+4.03],[t+5.6,r,e+4.03],[t+5.6,r+1.35,e+4.03],[t-5.6,r+1.35,e+4.03],[0,0,1],ne([.7,.9,1.15],.95)),s.quad([t+6.03,r,e+3.7],[t+6.03,r,e-3.7],[t+6.03,r+1.35,e-3.7],[t+6.03,r+1.35,e+3.7],[1,0,0],ne([.7,.9,1.15],.7)),s.quad([t-6.03,r,e-3.7],[t-6.03,r,e+3.7],[t-6.03,r+1.35,e+3.7],[t-6.03,r+1.35,e-3.7],[-1,0,0],ne([.7,.9,1.15],.7));for(let r=-5.6;r<=5.7;r+=1.6)s.box(t+r-.09,0,e+4,t+r+.09,33,e+4.16,i,"flr");s.box(t-6.5,33,e-4.5,t+6.5,33.7,e+4.5,i,"fblrtd");for(let r of[-5,5])s.box(t+r-.15,33.7,e+1.8,t+r+.15,35.4,e+2.1,i);s.box(t-6,35,e+1.7,t+6,40,e+2.2,ne([.86,.95,1.1],1.7),"fblrtd");for(let r of[-1,1]){pl(s,t+r*14-7,0,e-4,t+r*14+7,11,e+4,Le(1.05,1.08,1.14),4,[.7,.88,1.1],2.2,1.2);for(let a=0;a<8;a++)s.tube([t+r*14-6.3+a*1.8,0,e+5],[t+r*14-6.3+a*1.8,9.6,e+5],.42,.36,Le(1.2,1.2,1.24),12);s.box(t+r*14-7.4,9.6,e+3.9,t+r*14+7.4,11.2,e+5.9,Le(1.2,1.2,1.24),"fblrtd")}n.push([t,9,e+9,20,10,13,17],[t,30,e+8,18,8,11,15],[t-14,7,e+8,14,5,6.4,8],[t+14,7,e+8,14,5,6.4,8])},power(s,t,e,n,i,r=14.6,a=9){let o=En(.98,.46,.34),l=ne([1,.42,.1],2.2);for(let c=0;c<5;c++){let h=t-r+(c+.5)*r*2/5;s.box(h-1.5,1.2,e+a/2+.02,h+1.5,i-2.4,e+a/2+.08,l,"f");for(let u=0;u<6;u++){let d=u/6*Math.PI,p=(u+1)/6*Math.PI;s.quad([h,i-2.4,e+a/2+.08],[h+Math.cos(d)*1.5,i-2.4+Math.sin(d)*1.3,e+a/2+.08],[h+Math.cos(p)*1.5,i-2.4+Math.sin(p)*1.3,e+a/2+.08],[h,i-2.4,e+a/2+.08],[0,0,1],l)}for(let u of[-.75,0,.75])s.box(h+u-.06,1.2,e+a/2+.08,h+u+.06,i-1.3,e+a/2+.16,jt,"flr");for(let u=2.2;u<i-2.4;u+=1.1)s.box(h-1.5,u,e+a/2+.08,h+1.5,u+.08,e+a/2+.15,jt,"ftd");n.push([h,2.4,e+a/2+2.6,12,9,3,.6])}for(let c of[-.72,-.26,.26,.72]){let h=t+c*r,u=25;s.box(h-1.5,i,e-2.4,h+1.5,i+1.6,e+.6,o),s.tube([h,i+1.6,e-.9],[h,u,e-.9],1.25,.86,o,14);for(let d of[u-2.4,u-1.4])s.tube([h,d,e-.9],[h,d+.5,e-.9],.98,.98,Le(.95,.8,.7),14);s.tube([h,u,e-.9],[h,u+.5,e-.9],1.08,1.02,o,14),s.tube([h,u+.46,e-.9],[h,u+.5,e-.9],.8,.8,ne([1,.36,.08],4),12,!0),n.push([h,u+1.6,e-.2,9,7,2.2,.5])}}};function B1(s,t,e,n,i){let r=dn,a=14;for(let o=0;o<a;o++){let l=o/a*Math.PI*2,c=(o+1)/a*Math.PI*2,h=u=>[t+Math.cos(u)*.92,e+Math.sin(u)*1.05*(Math.sin(u)<0?1.15:1),n];s.quad([t,e,n+.3],h(l),h(c),[t,e,n+.3],[0,0,1],r)}for(let o of[-1,1])s.box(t+o*.36-.17,e+.18,n+.22,t+o*.36+.17,e+.36,n+.32,ne([1,.5,.2],2.4),"f");for(let o=0;o<6;o++){let l=-.5+o/5;s.box(t+l*.9-.1,e-.45+(i>0?1:-1)*(l*l*1.2-.15),n+.2,t+l*.9+.1,e-.28+(i>0?1:-1)*(l*l*1.2-.15),n+.32,ne([1,.5,.2],2.4),"f")}}function tf(s,t,e,n,i){let r=ne([.9,1,.84],2),a=24;for(let o=0;o<a;o++){let l=o/a*Math.PI*2,c=(o+1)/a*Math.PI*2;s.quad([t,e,n],[t+Math.cos(l)*i,e+Math.sin(l)*i,n],[t+Math.cos(c)*i,e+Math.sin(c)*i,n],[t,e,n],[0,0,1],r),s.quad([t+Math.cos(l)*i,e+Math.sin(l)*i,n+.1],[t+Math.cos(l)*i*1.12,e+Math.sin(l)*i*1.12,n+.1],[t+Math.cos(c)*i*1.12,e+Math.sin(c)*i*1.12,n+.1],[t+Math.cos(c)*i,e+Math.sin(c)*i,n+.1],[0,0,1],jt)}for(let o=0;o<12;o++){let l=o/12*Math.PI*2,c=Math.sin(l),h=Math.cos(l);s.tube([t+c*i*.8,e+h*i*.8,n+.06],[t+c*i*.94,e+h*i*.94,n+.06],.06,.06,jt,4)}s.tube([t,e,n+.1],[t+Math.sin(.92)*i*.5,e+Math.cos(.92)*i*.5,n+.1],.12,.06,jt,5),s.tube([t,e,n+.12],[t-i*.76,e,n+.12],.09,.05,jt,5)}var gl=class{constructor(t){this.group=new ie;let e=new Ir(1,.06,1,20,1,!0);e.translate(0,.5,0),this.material=n=>new Vt({glslVersion:$t,transparent:!0,depthWrite:!1,side:we,blending:li,uniforms:{uTint:{value:new C(...n)}},vertexShader:"out vec3 vN, vV; out float vA; void main() { vec4 w = modelMatrix * vec4(position, 1.); vA = position.y; vN = normalize(mat3(modelMatrix) * vec3(normal.x, 0., normal.z)); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"in vec3 vN, vV; in float vA; out vec4 o; uniform vec3 uTint; void main() { float k = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); o = vec4(uTint * k * pow(1. - vA, 1.7), 1.); }"}),this.cone=e,this.list=[]}clear(){this.group.clear(),this.list=[]}add(t,e,n,i,r,a,o){let l=new Pt(this.cone,this.material(a));l.position.set(t,e,n),l.scale.set(r,i,r),l.frustumCulled=!1,l.userData.caster=!1,this.group.add(l),this.list.push({m:l,move:o})}update(t){for(let{m:e,move:n}of this.list)n(e,t)}};var xl=tt.W,rt=Me,k1=6,H1=16,xn=(s,t,e=0)=>{let n=Math.imul(s*374761393+t*668265263+e*1274126177|0,1103515245);return n^=n>>>13,n=Math.imul(n,1540483477),((n^n>>>15)>>>0)/4294967296},sn=s=>s===tt.STREET||s===tt.ARCADE||s===tt.STOP||s===tt.GATE||s===tt.FERRY||s===tt.BRIDGE,of=[[1,.075,.2],[1,.5,.045],[.09,.42,1],[1,.16,.62],[1,.26,.04],[.1,.95,.62],[.52,.13,1]],rn=s=>of[s],_l=class{constructor(t,e){this.shared=t,this.quality=e,this.group=new ie,this.solid=qi(t),this.ground=Zd(t),this.inside=$d(t),this.lamps=[],this.beams=new gl(t)}tile(t,e){return t<0||e<0||t>=this.wide||e>=this.tall?-1:this.city.tiles[e*xl+t]}lay(){let t=this.pad=12;this.edges=[0];let e=i=>{if(i<0||i>=this.tall)return 6;let r=0;for(let a=0;a<this.wide;a++)sn(this.tile(a,i))&&r++;return r>this.wide*.4?8.6:this.tile(0,i)===tt.WATER?7:i===this.tall-1?6.4:5};for(let i=-t;i<this.tall+t;i++)this.edges.push(this.edges.at(-1)+e(i));let n=this.edges[t];this.edges=this.edges.map(i=>i-n),this.length=this.edges[t+this.tall]}at(t){let e=t+this.pad,n=Math.max(0,Math.min(this.edges.length-2,Math.floor(e)));return this.edges[n]+(this.edges[n+1]-this.edges[n])*(e-n)}tileAt(t){let e=this.edges,n=0;for(;n<e.length-2&&e[n+1]<=t+1e-4;)n++;return n-this.pad+(t-e[n])/(e[n+1]-e[n])}deep(t){return this.edges[t+this.pad+1]-this.edges[t+this.pad]}yard(t,e){if(this.city.district!==3||this.city.mode===3||this.tile(t,e)!==tt.WALL||e<1||e>=this.tall-1||t<1||t>=this.wide-1)return!1;for(let n=-1;n<2;n++)for(let i=-1;i<2;i++)if(sn(this.tile(t+n,e+i))||this.tile(t+n,e+i)===tt.SHOP)return!1;return!0}tracks(t,e){let n=t*rt,i=this.at(e),r=this.deep(e),a=this.walls.frame(),o=xn(t,e,61),l={...Tt,tint:[.8,.8,.86],rough:.35};this.floor.frame().quad([n,0,i+r],[n+rt,0,i+r],[n+rt,0,i],[n,0,i],[0,1,0],{layer:z.tar,tint:[.9,.84,.86],scale:.2});for(let c of r>7?[1.6,4.4,7.2]:[1.3,3.8]){for(let h=0;h<7;h++)a.box(n+h*rt/7+.1,0,i+c-.85,n+h*rt/7+.5,.08,i+c+.85,{layer:z.wood,tint:[.42,.36,.36],scale:.5},"fblrt");for(let h of[-.52,.52])a.box(n,.08,i+c+h-.05,n+rt,.2,i+c+h+.05,l,"fbt")}if(o<.34){let c=i+1.3,h={layer:o<.17?z.wood:z.tin,tint:o<.1?[.75,.34,.28]:o<.22?[.42,.5,.5]:[.62,.5,.34],scale:.3};a.box(n+.3,.55,c-.85,n+5.2,2.5,c+.85,h),a.box(n+.2,2.5,c-.95,n+5.3,2.62,c+.95,{layer:z.tin,tint:[.5,.46,.5],metal:.4,scale:.4},"fblrt");for(let u of[1.2,4.3])a.tube([n+u,.4,c-.7],[n+u,.4,c+.7],.3,.3,Tt,9)}if(o>.62){let c=n+5.3,h=i+r*.52,u=o>.84?[.12,1,.5]:[1,.12,.08];a.tube([c,0,h],[c,3,h],.06,.05,Tt,5),a.box(c-.2,2.5,h-.12,c+.2,3.3,h+.1,Tt),a.box(c-.1,2.95,h+.1,c+.1,3.15,h+.16,{layer:z.plaster,tint:u,glow:5},"f"),this.lamps.push([c,2.6,h+.8,7,...u.map(d=>d*1.8)])}if(o>.44&&o<.62){let c=n+3,h=i+r*.5;a.tube([c,0,h],[c,4.4,h],.08,.05,Tt,6),a.box(c-.7,4.3,h-.1,c+.7,4.4,h+.1,Tt);for(let u of[-.6,.6])a.box(c+u-.14,4.08,h-.14,c+u+.14,4.3,h+.14,{layer:z.plaster,tint:[.8,.9,1],glow:3},"fblrd");this.lamps.push([c,4,h,11,1.5,1.7,2.1])}}bare(t){return Math.abs((t+.5)*rt-this.shopX)<9.1}height(t,e){let n=this.tile(t,e);return sn(n)||n===tt.WATER||this.yard(t,e)?0:this.heights.get(t+","+e)??0}build(t){this.city=t,this.wide=t.wide,this.tall=t.tall,this.group.traverse(h=>h.geometry?.dispose()),this.group.clear(),this.lamps=[],this.shops=[],this.beams.clear(),this.group.add(this.beams.group),this.lay();let e=1;for(let h=0;h<this.tall;h++)for(let u=0;u<this.wide;u++)sn(this.tile(u,h))&&(e=Math.max(e,h));this.near=this.at(e+1)+1.2,this.far=this.at(1)-5.5;let n=[];for(let h=0;h<this.wide;h++)this.tile(h,this.tall-1)===tt.SHOP&&n.push(h);this.shopX=(n[0]+n.at(-1)+1)/2*rt,this.shopZ=this.at(this.tall-1)+2.6,this.roofY=4.2,this.shopHalf=n.length*rt/2,this.plan();let i=this.walls=new ae,r=this.floor=new ae;for(let h=0;h<this.tall;h++)for(let u=0;u<this.wide;u++){let d=this.tile(u,h);sn(d)?this.pavement(u,h,d):d===tt.WATER?this.canal(u,h):this.yard(u,h)?this.tracks(u,h):this.building(u,h,d)}this.roofs(),this.fronts(),this.landmark(),this.beyond();let a=(h,u,d)=>{if(h.empty)return null;let p=new Pt(h.geometry(),u);return p.userData.caster=d,p.matrixAutoUpdate=!1,this.group.add(p),p};a(i,this.solid,!0),this.floorMesh=a(r,this.ground,!1);let o=this.floorMesh.geometry,l=o.attributes.position,c=new Float32Array(l.count*2);for(let h=0;h<l.count;h++)c[h*2]=l.getX(h)/rt,c[h*2+1]=this.tileAt(l.getZ(h));return o.setAttribute("aTile",new It(c,2)),this.heightMap()}plan(){this.heights=new Map,this.kinds=new Map;let t=this.city,e=new Map;for(let n=0;n<t.hook_count;n++)t.hooks[n].kind!==tt.POST&&e.set(t.hooks[n].house,n);for(let n=0;n<this.tall;n++)for(let i=0;i<this.wide;i++){let r=this.tile(i,n);if(sn(r)||r===tt.WATER)continue;let a=sn(this.tile(i,n-1)),o=Math.floor(i/2),l=xn(o,n,1),c=a?2.7+l*.5:5+l*2.4;n===0&&(c=5.6+l*2.6),n>=this.tall-1&&(c=2.4+l*.5),r===tt.SHOP&&(c=this.bare(i)?4.2:2.9);let h=e.get(n*xl+i);h!==void 0&&t.hooks[h].face===0&&(c=a?3.9:7.6),h!==void 0&&t.hooks[h].kind===tt.THEATRE&&(c=a?5:9.2),t.district===6&&t.mode!==3&&i>7&&i<13&&n>2&&n<6&&(c=7.6),this.heights.set(i+","+n,c)}}heightMap(){let e=H1,n=Math.ceil((this.wide*rt+e*2)/1),i=Math.ceil((this.length+e*2)/1),r=new Uint8Array(n*i),a=-this.pad;for(let l=0;l<i;l++){let c=(l+.5)*1-e;for(;this.edges[a+this.pad+1]<c;)a++;for(let h=0;h<n;h++){let u=Math.floor(((h+.5)*1-e)/rt);r[l*n+h]=Math.min(255,(this.tile(u,a)>=0?this.height(u,a):6)/20*255)}}this.heightTexture?.dispose();let o=this.heightTexture=new gn(r,n,i,js,Pe);return o.unpackAlignment=1,o.magFilter=o.minFilter=ue,o.needsUpdate=!0,{texture:o,x:-e,z:-e,wide:n*1,tall:i*1}}pavement(t,e,n){if(n===tt.BRIDGE)return this.canal(t,e,!0);let i=this.floor.frame(),r=t*rt,a=this.at(e),o=this.deep(e),l=(v,E)=>{let P=this.tile(t+v,e+E);return P!==-1&&!sn(P)&&P!==tt.WATER},c=l(0,-1),h=l(0,1),u=l(-1,0),d=l(1,0),p=(v,E)=>v&&E?.45:v||E?.6:1,f=n===tt.ARCADE?{layer:z.sidewalk,tint:[.72,.68,.66],scale:.22}:{layer:z.asphalt,scale:.115};i.quad([r,0,a+o],[r+rt,0,a+o],[r+rt,0,a],[r,0,a],[0,1,0],f,null,[p(h,u),p(h,d),p(c,d),p(c,u)].map(v=>.4+v*.6));let x=1.15,m=.13,g={layer:z.sidewalk,tint:[.85,.82,.86],scale:.24},S=(v,E,P,R)=>{let D=[.55,.55,.55,.55];i.quad([v,m,R],[P,m,R],[P,m,E],[v,m,E],[0,1,0],g,null,P-v>R-E?E===a?[.95,.95,.5,.5]:[.5,.5,.95,.95]:v===r?[.5,.95,.95,.5]:[.95,.5,.5,.95]),this.walls.frame().box(v,0,E,P,m,R,{layer:z.sidewalk,tint:[.6,.58,.62],scale:.24},"fblr")};c&&S(r,a,r+rt,a+x),h&&S(r,a+o-x,r+rt,a+o),u&&S(r,a+(c?x:0),r+x,a+o-(h?x:0)),d&&S(r+rt-x,a+(c?x:0),r+rt,a+o-(h?x:0)),n===tt.ARCADE&&this.arcade(r,a,t,o);let y=xn(t,e,5),_=this.walls.frame();y<.3&&n===tt.STREET&&_.tube([r+2.2+y*4,0,a+3+y],[r+2.2+y*4,.035,a+3+y],.48,.46,{layer:z.tin,tint:[.35,.34,.36],metal:.8,rough:.8},14,!0),y>.56&&(c||h)&&t%2===0&&nf(_,pi(this.city,t,e),r+.5,c?a+x-.1:a+o-x+.1,!c,this.lamps);let T=pi(this.city,t,e),M=T.lamp==="paper"?2:T.lamp==="globes"?3:0;M&&n===tt.STREET&&t%M===1&&e>0&&this.tile(t,e-1)!==-1&&!sn(this.tile(t,e-1))&&!sn(this.tile(t,e+1))&&rf(_,T,r,a+.1,r+1.5,a+o-.1,5.6,this.lamps,y),n===tt.STOP&&this.stop(r,a,o),n===tt.FERRY&&this.pier(r,a,t,o)}arcade(t,e,n,i){let r=this.walls.frame();for(let a of[0,rt/2,rt])r.box(t+a-.05,4,e,t+a+.05,4.14,e+i,Tt,"lrtd");for(let a of[.15,i-.15])r.box(t,4,e+a-.06,t+rt,4.18,e+a+.06,Tt);for(let[a,o]of[[.2,.25],[.2,i-.25]])n%2===0&&r.tube([t+a,0,e+o],[t+a,4,e+o],.09,.07,{...Tt,tint:[.22,.28,.3]},8);for(let a=0;a<3;a++){let o=t+1+a*2;r.box(o-.12,3.45,e+i/2-.12,o+.12,3.72,e+i/2+.12,{layer:z.plaster,tint:[1,.5,.22],glow:1.6},"fblrd"),r.box(o-.01,3.72,e+i/2-.01,o+.01,4,e+i/2+.01,Tt)}this.lamps.push([t+rt/2,3.5,e+i/2,7,1.5,.7,.3])}stop(t,e,n){let i=this.walls.frame();i.box(t+.4,0,e+.3,t+.55,5.2,e+.45,Tt),i.box(t+rt-.55,0,e+.3,t+rt-.4,5.2,e+.45,Tt),i.box(t,5.1,e+.1,t+rt,5.25,e+2.6,{layer:z.tin,tint:[.5,.42,.34],metal:.5,scale:.3}),i.box(t+1.4,.5,e+.5,t+rt-1.4,.6,e+1,{layer:z.wood,scale:.5}),i.box(t+1.2,4.86,e+2.4,t+rt-1.2,5.06,e+2.5,{layer:z.plaster,tint:[1,.72,.3],glow:1.9},"fd"),this.lamps.push([t+rt/2,4.6,e+2.2,9,2.4,1.5,.6])}pier(t,e,n,i){let r=this.walls.frame(),a=n===0?-1:1,o=n===0?t-5:t+rt;r.box(o,-.25,e+1,o+5,.02,e+i-1,{layer:z.wood,tint:[.6,.5,.45],scale:.3});for(let l of[.3,2.5,4.7])for(let c of[1.1,i-1.1])r.tube([o+l,-1.6,e+c],[o+l,.7,e+c],.14,.12,{layer:z.wood,tint:[.4,.34,.3],scale:.6},7,!0);this.lamps.push([o+(a<0?.5:4.5),1.6,e+1.2,8,2.2,1.1,.4])}canal(t,e,n){let i=this.floor.frame(),r=t*rt,a=this.at(e),o=this.deep(e);i.quad([r,-1.1,a+o],[r+rt,-1.1,a+o],[r+rt,-1.1,a],[r,-1.1,a],[0,1,0],{layer:z.tar,glow:1});let l=this.walls.frame(),c={layer:z.brick,tint:[.55,.52,.56],scale:.36};this.tile(t,e-1)!==tt.WATER&&this.tile(t,e-1)!==tt.BRIDGE&&(l.quad([r,-1.6,a],[r+rt,-1.6,a],[r+rt,0,a],[r,0,a],[0,0,1],c),n||this.railing(r,a-.15,r+rt,a-.15)),this.tile(t,e+1)!==tt.WATER&&this.tile(t,e+1)!==tt.BRIDGE&&(l.quad([r+rt,-1.6,a+o],[r,-1.6,a+o],[r,0,a+o],[r+rt,0,a+o],[0,0,-1],c),n||this.railing(r,a+o+.15,r+rt,a+o+.15))}railing(t,e,n,i){let r=this.walls.frame();for(let a of[.55,1])r.tube([t,a,e],[n,a,i],.04,.04,Tt,5);for(let a=0;a<=3;a++)r.tube([t+(n-t)*a/3,0,e],[t+(n-t)*a/3,1.05,e],.05,.05,Tt,5)}building(t,e,n){let i=t*rt,r=this.at(e),a=this.deep(e),o=this.height(t,e),l=this.walls.frame(),c=Math.floor(t/2),h=xn(c,e,2),u=xn(t,e,3),d=pi(this.city,t,e),p=this.skin(t,e),f=n===tt.SHOP&&this.bare(t),x=[[0,1,0,i,r+a],[0,-1,Math.PI,i+rt,r],[1,0,Math.PI/2,i+rt,r+a],[-1,0,-Math.PI/2,i,r]];for(let[m,g,S,y,_]of x){let T=this.height(t+m,e+g),M=this.tile(t+m,e+g);if(T>=o)continue;let v=M===-1?0:T;l.frame(y,0,_,S,m?a/rt:1),l.quad([0,v,0],[rt,v,0],[rt,o,0],[0,o,0],[0,0,1],p,null,[.5,.5,1,1]),f&&(l.quad([0,o,0],[rt,o,0],[rt,o+.55,0],[0,o+.55,0],[0,0,1],p),l.quad([rt,o,-.32],[0,o,-.32],[0,o+.55,-.32],[rt,o+.55,-.32],[0,0,-1],p,null,[.5,.5,.9,.9]),l.box(-.05,o+.55,-.4,rt+.05,o+.55+.14,.1,{layer:z.sidewalk,tint:[.5,.46,.52],scale:.3},"fblrtd")),this.pane=d.window,sn(M)&&n!==tt.HOUSE?this.sideWall(l,o,u,g===1):sn(M)&&g!==1?this.sideWall(l,o,u,!1):o-v>2.6&&xn(t,e,m*3+g+9)>.5&&this.windowAt(l,1.4,v+1.1,xn(t,e,31+m)*.98+.01)}l.frame(),f&&l.quad([i,o,r+a],[i+rt,o,r+a],[i+rt,o,r],[i,o,r],[0,1,0],{layer:z.tar,scale:.16,tint:[.95,.92,1.05],shift:u})}skin(t,e){let n=pi(this.city,t,e).walls,i=Math.floor(t/2);return{...n[Math.floor(xn(i,e,7)*n.length)],shift:xn(i,e,9)*3}}roofs(){let t=this.walls;for(let e=0;e<this.tall;e++)for(let n=0;n<this.wide;){let i=this.height(n,e),r=this.tile(n,e),a=pi(this.city,n,e),o=n+1,l=c=>this.tile(c,e)===tt.SHOP&&this.bare(c);if(i>0&&!l(n)){for(;o<this.wide&&o-n<4&&!l(o)&&Math.abs(this.height(o,e)-i)<.001&&pi(this.city,o,e)===a;)o++;vl(t,a,n*rt,i,this.at(e),(o-n)*rt,this.deep(e),xn(n,e,23),this.skin(n,e))}n=o}}landmark(){let t=this.city,e=this.walls,n=o=>this.at(o);if(t.mode===3)return;let i=(o,l,c,h,u,...d)=>{let p=[];e.root(l,c,h,u),af[o](e,0,0,p,...d),e.unroot();for(let f of p)this.lamps.push([l+f[0]*u,c+f[1]*u,h+f[2]*u,f[3]*Math.max(.8,u),...f.slice(4).map(x=>x*u)])},r=(o,l,c,h,u,d,p)=>this.beams.add(o,l,c,h,u,d,p),a=this.shops.find(o=>o.theatre&&Math.abs(o.x/rt-9.5)<1);if(t.district===0&&i("mast",6.5*rt,1,n(1)+1,.64),t.district===1&&i("hall",7.5*rt,.3,n(1)-.5,.74),t.district===2&&a){i("palace",a.x,0,a.z,1,a.H);for(let o of[-1,1])r(a.x+o*7,a.H+7,a.z-4,46,5,[.34,.27,.17],(l,c)=>l.rotation.set(-.35+Math.sin(c*.21+o)*.22,0,-o*.28+Math.sin(c*.16+o*2)*.42))}if(t.district===3&&i("station",7.2*rt,0,n(1)-.5,.66),t.district===4){let o=17.9*rt,l=n(1)-1;i("harbour",o,0,l,.74);for(let c of[0,Math.PI])r(o,16.3,l,74,6,[.2,.27,.34],(h,u)=>{h.rotation.order="YXZ",h.rotation.set(Math.PI/2-.02,u*.32+c,0)})}if(t.district===5&&i("tower",11*rt,0,n(1)-2.5,.66),t.district===6){let o=n(3),l=n(6);i("power",10.5*rt,0,(o+l)/2,1,7.6,14.6,l-o)}t.district===7&&(i("mast",9.5*rt,1,n(1),.6),i("hall",17.5*rt,.3,n(1)-.5,.6),i("station",2*rt,0,n(1)-1.5,.5))}windowAt(t,e,n,i,r=1.15,a=1.5){let o={layer:z.wood,tint:[.36,.33,.36],scale:.8},l=i?{layer:z.plaster,tint:i>.95?[.42,.62,1]:(this.pane??[1,.56,.24]).map((c,h)=>c*(h?.92+i*.16:1)),glow:-i,scale:.3}:{layer:z.tin,tint:[.1,.12,.17],rough:.22,scale:.05};t.quad([e,n,.015],[e+r,n,.015],[e+r,n+a,.015],[e,n+a,.015],[0,0,1],l),t.box(e-.08,n-.08,0,e,n+a+.08,.09,o),t.box(e+r,n-.08,0,e+r+.08,n+a+.08,.09,o),t.box(e,n+a,0,e+r,n+a+.09,.09,o),t.box(e+r/2-.025,n,0,e+r/2+.025,n+a,.05,o,"flr"),t.box(e,n+a*.55,0,e+r,n+a*.55+.05,.05,o,"ftd"),t.box(e-.16,n-.2,0,e+r+.16,n-.07,.2,{layer:z.sidewalk,tint:[.6,.56,.6],scale:.4})}sideWall(t,e,n,i){let r=a=>{let o=xn(Math.floor(n*997),a,4);return o>.86?0:.02+o*1.1};e>5&&(this.windowAt(t,1,3.5,r(1)),this.windowAt(t,3.7,3.5,r(2))),n<.4?(t.box(1.1,.1,0,3.9,2.7,.05,{layer:z.tin,tint:[.42,.4,.46],metal:.6,scale:.55},"f",.6),t.box(.95,2.7,0,4.05,3,.28,{layer:z.tin,tint:[.3,.28,.33],metal:.5},"fblrtd")):n<.7?(this.windowAt(t,1.1,1,r(3),1.3,1.4),this.windowAt(t,3.6,1,r(4),1.3,1.4)):(t.box(2.2,.1,0,3.4,2.4,.06,{layer:z.wood,tint:[.42,.3,.32],scale:.45},"f",.6),t.box(2.05,.1,0,2.2,2.55,.12,{layer:z.wood,tint:[.3,.26,.3]}),t.box(3.4,.1,0,3.55,2.55,.12,{layer:z.wood,tint:[.3,.26,.3]}),t.box(2.05,2.4,0,3.55,2.55,.14,{layer:z.wood,tint:[.3,.26,.3]})),t.tube([5.55,.1,.12],[5.55,e+.2,.12],.09,.09,{layer:z.tin,tint:[.4,.36,.38],metal:.7},6);for(let a of[1.4,3.4])a<e&&t.box(5.42,a,0,5.68,a+.1,.22,Tt);i&&n>.5&&(t.box(.3,e-1.2,0,1.2,e-.5,.5,{layer:z.tin,tint:[.6,.6,.62],metal:.5,scale:.8}),t.tube([.75,e-.85,.5],[.75,e-.85,.53],.28,.28,{...Tt,tint:[.1,.1,.1]},10,!0))}fronts(){let t=this.city,e=this.walls,n=[...Array(t.hook_count).keys()].sort((i,r)=>(t.hooks[i].kind===tt.POST)-(t.hooks[r].kind===tt.POST));for(let i of n){let r=t.hooks[i],a=r.house%xl,o=Math.floor(r.house/xl);if(r.kind===tt.POST){this.post(i,a,o);continue}let l=[0,Math.PI/2,-Math.PI/2][r.face],c=(a+.5)*rt+(r.face===1?rt/2:r.face===2?-rt/2:0),h=r.face===0?this.at(o+1):this.at(o+.5),u=this.height(a,o),d=r.kind===tt.THEATRE?4.9:4.2,p=r.kind===tt.THEATRE,f={h:i,x:c,z:h,angle:l,H:u,wide:d,tall:p?3.5:3.05,theatre:p,board:!1,face:r.face,house:[(a+.5)*rt,this.at(o+(r.face?.5:1))],y:0};e.frame(c,0,h,l);let x=d/2,m={layer:z.wood,tint:[.42,.3,.32],scale:.6},g={layer:z.sidewalk,tint:[.52,.47,.53],scale:.3};e.box(-x-.3,.1,0,-x,f.tall+.3,.3,m),e.box(x,.1,0,x+.3,f.tall+.3,.3,m),e.box(-x-.3,f.tall+.1,0,x+.3,f.tall+.62,.42,m,"fblrtd"),e.box(-x,.1,0,x,.42,.24,g),e.box(-x-.42,f.tall+.62,0,x+.42,f.tall+.74,.52,g,"fblrtd");for(let _ of[-1,1])e.box(_*(x+.15)-.05,2.05,.3,_*(x+.15)+.05,2.12,.62,Tt),e.box(_*(x+.15)-.02,1.95,.54,_*(x+.15)+.02,2.1,.58,Tt);let S=p?7:r.face===0?u>6?5.75:u+1.75:4.6,y=r.face>0&&[...Array(t.hook_count).keys()].some(_=>t.hooks[_].face&&t.hooks[_].face!==r.face&&t.hooks[_].kind!==tt.POST&&t.hooks[_].house===r.house+(r.face===1?2:-2));if(f.size=y?2.15:void 0,f.sign=r.face===0?[c,S,h+.5]:[c+(r.face===1?1:-1)*(y?1.35:1.85),S+(y&&r.face===2?.9:0),h+.2],r.face===0&&u<=6){for(let _ of[-1.5,1.5])e.box(_-.06,u,.14,_+.06,u+3.5,.26,Tt),e.tube([_,u+2.6,.2],[_,u+.5,-1.6],.045,.045,Tt,5);for(let _ of[.35,3.4])e.box(-1.56,u+_,.15,1.56,u+_+.1,.25,Tt)}else if(r.face===0){for(let _ of[-1,1])for(let T of[-.7,.7])e.tube([_*1.2,S+T,0],[_*1.2,S+T,.42],.035,.035,Tt,5);e.box(-x-.3,u-.75,0,x+.3,u-.55,.16,g,"fblrtd")}else{let _=r.face===1?1:-1;e.frame(),e.box(Math.min(c,c+_*(y?2.6:3.6)),S+1.62,h+.05,Math.max(c,c+_*(y?2.6:3.6)),S+1.74,h+.17,Tt,"fblrtd"),e.tube([c,S+2.5,h+.11],[c+_*2.8,S+1.7,h+.11],.03,.03,Tt,4);for(let T of[.8,2.9])e.tube([c+_*T,S+1.62,h+.11],[c+_*T,S+1.2,h+.13],.02,.02,Tt,4)}p&&this.marquee(e.frame(c,0,h,l),f),f.hung=f.sign,this.shops.push(f),r.kind===tt.BOARD&&this.lease(i,!0)}this.instances()}post(t,e,n){let i=this.walls.frame(),r=this.city.hooks[t],a=this.at(n)+.95,o=(u,d,p)=>[u,d*.74-p*.67],l=u=>{let[d,p]=o(u+.15,3.35,a);return Math.min(...this.shops.map(f=>{let[x,m]=o(...f.sign);return Math.hypot(d-x,(p-m)*1.1)}),9)},c=u=>{let d=Math.floor(u/rt);return sn(this.tile(d,n))&&d===Math.floor(r.x)||u%rt<.01&&sn(this.tile(d,n))&&sn(this.tile(d-1,n))},h=[0,2.2,-1.6,3,-3].map(u=>r.x*rt+u).filter(c).reduce((u,d)=>l(d)>l(u)+.3&&l(u)<3.1?d:u,r.x*rt);i.tube([h-1.2,0,a],[h-1.2,4.9,a],.11,.08,Tt,8),i.tube([h-1.2,0,a],[h-1.2,.5,a],.2,.15,Tt,8),i.box(h-1.25,4.75,a-.05,h+1.35,4.85,a+.05,Tt,"fblrtd"),i.tube([h-1.2,3.9,a],[h-.2,4.75,a],.035,.035,Tt,4);for(let u of[-.6,1])i.tube([h+u,4.75,a],[h+u,4.4,a+.02],.018,.018,Tt,4);this.shops.push({h:t,x:h,z:a,post:!0,angle:0,H:0,sign:[h+.15,3.35,a+.08]})}marquee(t,e){let n=e.wide/2+.5,i={layer:z.plaster,tint:[.85,.55,.25],metal:.5,scale:.3},r=e.tall+.8;t.box(-n,r,0,n,r+.75,1.9,{layer:z.plaster,tint:[.5,.1,.16],scale:.3},"fblrtd"),t.box(-n-.08,r+.75,0,n+.08,r+.9,2,i,"fblrtd"),t.box(-n-.08,r-.1,0,n+.08,r,2,i,"fblrtd");for(let a=0;a<=11;a++)t.box(-n+a*n/5.5-.06,r+.3,1.9,-n+a*n/5.5+.06,r+.42,2,{layer:z.plaster,tint:[1,.7,.3],glow:2.6},"f");for(let a of[-n+.2,n-.2])t.box(a-.25,.1,.2,a+.25,r,.6,i),t.box(a-.22,r+.9,0,a+.22,e.H+.8,.3,{layer:z.plaster,tint:[.42,.14,.2]}),t.box(a-.06,r+1.1,.3,a+.06,e.H+.5,.36,{layer:z.plaster,tint:[1,.24,.16],glow:1.5},"f");for(let a=0;a<4;a++)t.box(-1.9+a*.45,e.H+a*.42,-.5,1.9-a*.45,e.H+.42+a*.42,.25,a%2?i:{layer:z.plaster,tint:[.46,.3,.36]});this.lamps.push([e.x+Math.sin(e.angle)*2.4,r+.2,e.z+Math.cos(e.angle)*2.4,11,5,2.6,.9])}scaffold(){let t=new ae,e=1.4,n={layer:z.tin,tint:[.7,.72,.78],metal:.7,scale:.4};for(let i of[-2.6,-.9,.9,2.6])t.box(i-.07,0,-.6,i+.07,e+4.1,-.46,n),t.tube([i,e+2.4,-.5],[i,0,-2.2],.05,.05,n,4);t.box(-3,e-.16,-.45,3,e,.12,n,"fblrtd"),t.box(-3,e+3.9,-.45,3,e+4.06,.12,n,"fblrtd");for(let i of[-2,0,2])t.box(i-.25,e+4.1,.5,i+.25,e+4.25,.9,n,"fblrtd");return t.geometry()}lease(t,e){let n=this.shops.find(i=>i.h===t);n&&(n.board=e,n.sign=e?[n.house[0],n.H+3.35,n.house[1]+.05]:n.hung,this.boarded=!0)}instances(){let t=this.shops.filter(y=>!y.post),e=t.length;this.fronted=t;let n=(y,_,T,M)=>new Xt().makeRotationY(y.angle).setPosition(y.x+_*Math.cos(y.angle)+M*Math.sin(y.angle),T,y.z-_*Math.sin(y.angle)+M*Math.cos(y.angle)),i=new hn;i.setAttribute("position",new It(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),i.setIndex([0,1,2,0,2,3]),this.shopData=new Ve(new Float32Array(e*4),4),this.shopData.setUsage(Kn),i.setAttribute("aShop",this.shopData),i.setAttribute("aSize",new Ve(new Float32Array(t.flatMap(y=>[y.wide,y.tall])),2)),this.rooms=new en(i,this.inside,e);let r=new ae;for(let y=0;y<13;y++){let _=y/13;r.quad([-.5,_,0],[.5,_,0],[.5,_+.058,.035],[-.5,_+.058,.035],[0,-.45,.9],{layer:z.tin,tint:[.62,.6,.7],metal:.55,scale:1.3}),r.quad([-.5,_+.058,.035],[.5,_+.058,.035],[.5,_+1/13,0],[-.5,_+1/13,0],[0,.6,.8],{layer:z.tin,tint:[.5,.48,.58],metal:.55,scale:1.3})}r.box(-.5,-.02,-.01,.5,.03,.06,{...Tt,tint:[.3,.3,.34]}),this.shutters=new en(r.geometry(),this.solid,e);let a=new ae,o=8;for(let y=0;y<o;y++){let _=-.5+y/o,T=_+1/o,M={layer:z.leather,tint:y%2?[.95,.9,.86]:[1,1,1],scale:.5},v=y%2?.55:1;M.tint=M.tint.map(E=>E*v*1.5),a.quad([_,0,.8],[T,0,.8],[T,.5,0],[_,.5,0],[0,.85,.53],M),a.quad([T,0,.8],[_,0,.8],[_,.5,0],[T,.5,0],[0,-.85,-.53],{...M,tint:M.tint.map(E=>E*.8)},null,[.8,.8,.5,.5]),a.quad([_,-.2,.82],[T,-.2,.82],[T,0,.8],[_,0,.8],[0,0,1],M)}this.awnings=new en(a.geometry(),this.solid,e),this.awnings.instanceColor=new Ve(new Float32Array(e*3).fill(.15),3);let l=new ae,c={layer:z.plaster,tint:[1,.66,.34],glow:2.4,scale:.5};l.tube([0,-.26,0],[0,-.1,0],.1,.24,c,10),l.tube([0,-.1,0],[0,.1,0],.24,.24,c,10),l.tube([0,.1,0],[0,.26,0],.24,.1,c,10,!0),this.lanterns=new en(l.geometry(),this.solid,e*2),this.lanterns.instanceColor=new Ve(new Float32Array(e*6).fill(.1),3);let h=new ae,u={layer:z.wood,tint:[.8,.6,.5],scale:.8};h.tube([0,.1,0],[0,.78,0],.05,.05,Tt,6),h.tube([0,.78,0],[0,.84,0],.44,.44,u,14,!0),h.tube([0,.1,0],[0,.14,0],.26,.22,Tt,10,!0);for(let y of[-1,1])h.tube([y*.78,.1,.1],[y*.78,.52,.1],.04,.04,Tt,5),h.tube([y*.78,.52,.1],[y*.78,.58,.1],.22,.22,u,10,!0);h.tube([0,.84,0],[0,.98,0],.035,.035,{layer:z.plaster,tint:[1,.7,.35],glow:3},6,!0),this.tables=new en(h.geometry(),this.solid,e*2);let d=new ae,p={layer:z.plaster,tint:[1,.6,.26],glow:1.15,scale:.4};for(let y of[-1.35,0,1.35]){d.quad([y-.42,0,.1],[y+.42,0,.1],[y+.42,1.25,.1],[y-.42,1.25,.1],[0,0,1],p);for(let _ of[-.42,0,.42])d.box(y+_-.03,0,.1,y+_+.03,1.25,.16,{layer:z.wood,tint:[.3,.22,.25]});d.box(y-.5,-.1,0,y+.5,0,.3,{layer:z.sidewalk,tint:[.6,.55,.6]}),d.box(y-.45,-.02,.16,y+.45,.16,.36,{layer:z.wood,tint:[.4,.28,.25]});for(let _=0;_<6;_++)d.box(y-.38+_*.14,.14,.18,y-.3+_*.14,.3+_*37%5*.03,.3,{layer:z.leather,tint:[.35,.95,.4],rough:1})}this.upstairs=new en(d.geometry(),this.solid,e);let f=new ae;for(let[y,_,T]of[[-1.9,-1.4,1],[1.8,-1.2,1.2],[.2,-2.8,.9]]){f.box(y-.4,0,_-.4,y+.4,.5,_+.4,{layer:z.wood,tint:[.5,.36,.3]}),f.tube([y,.5,_],[y,1.3*T,_],.06,.04,{layer:z.wood,tint:[.4,.3,.25]},5);for(let M=0;M<9;M++){let v=M*2.4,E=.34*T;f.tube([y+Math.cos(v)*E,1.1*T+M*.1,_+Math.sin(v)*E],[y+Math.cos(v)*E*.5,1.6*T+M*.1,_+Math.sin(v)*E*.5],.34*T,.08,{layer:z.leather,tint:[.3,.8,.36],rough:1.2},6,!0)}}for(let y=0;y<9;y++){let _=-2.6+y*.65;f.box(_-.07,2.35-Math.sin(y/8*3.14)*.35,-.55,_+.07,2.5-Math.sin(y/8*3.14)*.35,-.42,{layer:z.plaster,tint:[1,.7,.35],glow:2.6},"fblrt")}f.box(-2.7,0,-.55,-2.62,2.6,-.47,Tt),f.box(2.62,0,-.55,2.7,2.6,-.47,Tt),this.gardens=new en(f.geometry(),this.solid,e),this.scaffolds=new en(this.scaffold(),this.solid,8),this.boarded=!0;let x=new ae,m={layer:z.tin,tint:[1,.72,.3],metal:.8,rough:.4};x.box(-1.75,.1,1,1.75,1.02,1.3,{layer:z.wood,tint:[.75,.32,.26],scale:.5}),x.box(-1.9,1.02,.9,1.9,1.12,1.5,{layer:z.wood,tint:[.95,.7,.5],scale:.6},"fblrtd"),x.tube([-1.2,1.12,1.2],[-1.2,1.26,1.2],.13,.03,m,10,!0);for(let y of[-.5,.2,.9])x.tube([y,1.12,1.2],[y,1.24,1.2],.13,.18,{layer:z.plaster,tint:[.9,.9,.85]},10),x.tube([y,1.22,1.2],[y,1.25,1.2],.15,.15,{layer:z.plaster,tint:[1,.6,.25],glow:1.2},10,!0);for(let y of[-1.6,1.6])x.tube([y,1.1,1],[y,2.2,1],.035,.035,m,6),x.tube([y,2,1],[y,2.2,1],.2,.06,{layer:z.plaster,tint:[1,.7,.34],glow:3.4},10);this.counters=new en(x.geometry(),this.solid,e);let g=new ae,S={layer:z.leather,tint:[.35,.5,.95],rough:.9,scale:.6};g.box(-1.9,.1,.75,1.9,.15,2.15,{layer:z.leather,tint:[.75,.2,.28],scale:.5},"fblrt"),g.box(-1.75,.15,.9,1.75,.165,2,{layer:z.leather,tint:[.95,.7,.4],scale:.5},"t");for(let y of[-1.15,1.15]){g.box(y-.5,.2,1.05,y+.5,.58,1.85,S,"fblrt"),g.box(y-.5,.58,1,y+.5,1.2,1.22,S,"fblrt");for(let _ of[-.5,.38])g.box(y+_,.55,1.05,y+_+.12,.8,1.8,{...S,tint:[.28,.4,.8]},"fblrt")}g.tube([0,.15,1.15],[0,1.9,1.15],.035,.03,m,6),g.tube([0,.15,1.15],[0,.2,1.15],.2,.18,m,10,!0),g.tube([0,1.75,1.15],[0,2.15,1.15],.36,.2,{layer:z.plaster,tint:[1,.62,.34],glow:2.8},12),this.lounges=new en(g.geometry(),this.solid,e),t.forEach((y,_)=>{this.rooms.setMatrixAt(_,n(y,0,.42,.06)),this.awnings.setMatrixAt(_,n(y,0,y.tall+(y.theatre?-9:.02),.42).scale(new C(y.wide+.5,1,1)));for(let[T,M]of[-1,1].entries())this.lanterns.setMatrixAt(_*2+T,n(y,M*(y.wide/2+.15),1.72,.58));y.matrix=n});for(let y of[this.rooms,this.shutters,this.awnings,this.lanterns,this.tables,this.upstairs,this.gardens,this.counters,this.lounges,this.scaffolds])y.frustumCulled=!1,y.userData.caster=y===this.awnings||y===this.shutters,this.group.add(y);this.last=t.map(()=>""),this.colors=t.map(()=>[.12,.11,.14])}update(t,e,n,i){let r=new Xt().makeScale(0,0,0),a=this.shopData.array,o=!1;if(this.fronted.forEach((l,c)=>{let h=t.hooks[l.h],u=t.signs[l.h],d=h.kind===tt.BOARD?0:h.open,p=h.trade,f=Math.max(1,t.call("seats",l.h)),x=Math.min(1,h.inside/Math.min(f,14));a[c*4]=d,a[c*4+1]=p,a[c*4+2]+=(x-a[c*4+2])*Math.min(1,e*2),a[c*4+3]=l.h*.618%1;let m=`${d.toFixed(2)} ${p} ${h.level} ${i} ${h.fit}`,g=p>0&&d>0?of[p-1].map(_=>.16+_*.75):[.12,.11,.14],S=this.colors[c];for(let _=0;_<3;_++)S[_]+=(g[_]-S[_])*Math.min(1,e*2);this.awnings.instanceColor.setXYZ(c,...S);let y=Math.max(.06,d);for(let _ of[0,1])this.lanterns.instanceColor.setXYZ(c*2+_,y,y,y);if(m!==this.last[c]){this.last[c]=m,o=!0;let _=1-d*.93;this.shutters.setMatrixAt(c,l.matrix(l,0,.42+l.tall*(1-_),.12).scale(new C(l.wide,l.tall*_,1)));for(let M of[0,1])this.tables.setMatrixAt(c*2+M,d>=1&&!l.theatre&&!h.fit&&(h.level>=2||i&&M===0)?l.matrix(l,M?1.35:-1.35,.04,1.65):r);this.counters.setMatrixAt(c,h.fit===1&&d>.5?l.matrix(l,0,0,0):r),this.lounges.setMatrixAt(c,h.fit===2&&d>.5?l.matrix(l,0,0,.5):r);let T=l.H>6?null:l.H+.2;this.upstairs.setMatrixAt(c,h.level>=3?T===null?l.matrix(l,0,5.9>l.H-1.4?l.H-1.75:5.9,.02).scale(new C(1,.8,1)):l.matrix(l,0,3,.02).scale(new C(1,.45,1)):r),this.gardens.setMatrixAt(c,h.level>=4?l.matrix(l,0,l.H,0):r)}if(d>.02){let _=Math.sin(l.angle),T=Math.cos(l.angle),M=d*(.75+.25*h.level)*5;n.add(l.x+_*1.4,1.5,l.z+T*1.4,9,M,M*.52,M*.2,2.4),h.level>=3&&n.add(l.x+_,l.H-.5,l.z+T,7,2.6,1.4,.55,2)}}),this.boarded){this.boarded=!1;let l=this.shops.filter(c=>c.board).slice(0,8);l.forEach((c,h)=>this.scaffolds.setMatrixAt(h,new Xt().setPosition(c.house[0],c.H,c.house[1]))),this.scaffolds.count=l.length,this.scaffolds.instanceMatrix.needsUpdate=!0}if(this.shopData.needsUpdate=!0,this.awnings.instanceColor.needsUpdate=this.lanterns.instanceColor.needsUpdate=!0,o)for(let l of[this.shutters,this.tables,this.upstairs,this.gardens,this.counters,this.lounges])l.instanceMatrix.needsUpdate=!0;for(let l of this.lamps)n.add(...l,2)}sea(t,e){let n=this.length,i={layer:z.brick,tint:[.55,.52,.56],scale:.36},r=-40*rt,a=(this.wide+40)*rt;for(let o=0;o<12;o++)for(let l=0;l<8;l++){let c=r+(a-r)*o/12,h=r+(a-r)*(o+1)/12,u=n+4+l*40;e.quad([c,-1.1,u+40],[h,-1.1,u+40],[h,-1.1,u],[c,-1.1,u],[0,1,0],{layer:z.tar,glow:1})}t.box(r,-2,n,a,.02,n+4,{layer:z.sidewalk,tint:[.6,.56,.62],scale:.24},"ft");for(let o=-8;o<this.wide+8;o++)if(t.tube([o*rt+1,0,n+3.5],[o*rt+1,.75,n+3.5],.2,.16,Tt,8,!0),o%3===0){let l=o*rt+4;t.tube([l,0,n+3],[l,3.6,n+3],.08,.05,Tt,6),t.box(l-.16,3.5,n+2.84,l+.16,3.9,n+3.16,{layer:z.plaster,tint:[1,.55,.2],glow:2.6},"fblr"),o>=0&&o<this.wide&&this.lamps.push([l,3.6,n+3,9,2.4,1.2,.4])}}beyond(){let t=this.walls.frame(),e=k1,n=this.floor.frame(),i=this.city.pylon_count>0;i&&this.sea(t,n);for(let r=-e-4;r<(i?this.tall:this.tall+3);r++)for(let a=-e-3;a<this.wide+e+3;a++){if(a>=0&&a<this.wide&&r>=0&&r<this.tall)continue;let o=a*rt,l=this.at(r),c=this.deep(r),h=r>=0&&r<this.tall?this.tile(a<0?0:this.wide-1,r):-1;if(h===tt.WATER||h===tt.FERRY){n.quad([o,-1.1,l+c],[o+rt,-1.1,l+c],[o+rt,-1.1,l],[o,-1.1,l],[0,1,0],{layer:z.tar,glow:1});continue}if(h===tt.GATE||a>=-1&&a<=this.wide&&h!==-1&&sn(h)){n.quad([o,0,l+c],[o+rt,0,l+c],[o+rt,0,l],[o,0,l],[0,1,0],{layer:z.asphalt,scale:.115});continue}let u=r<0?-r:0,d=xn(a>>1,r,41),p=xn(a,r,42);if(p<.12&&u>1)continue;let f=u?5+d*5+Math.min(u,7)*d*2.4:r>=this.tall?1.6+d*1.4:4+d*4;u>3&&d>.8&&(f+=9);let x=Math.max(0,Math.min(this.wide-1,a)),m=Math.max(0,Math.min(this.tall-1,r)),g=pi(this.city,x,m),S=g.walls[Math.floor(d*2.99)],y={...S,tint:S.tint.map(_=>_*.72),shift:d*5};if(t.quad([o,0,l+c],[o+rt,0,l+c],[o+rt,f,l+c],[o,f,l+c],[0,0,1],y,null,[.35,.35,1,1]),t.quad([o,0,l],[o,0,l+c],[o,f,l+c],[o,f,l],[-1,0,0],y,null,[.35,.35,1,1]),t.quad([o+rt,0,l+c],[o+rt,0,l],[o+rt,f,l],[o+rt,f,l+c],[1,0,0],y,null,[.35,.35,1,1]),vl(t,g,o,f,l,rt,c,p,y),u)for(let _=1.6;_<f-1.4;_+=2.5)for(let T of[.9,3.6]){let M=xn(a*7+T,r,Math.round(_*3))>.93;t.quad([o+T,_,l+c+.03],[o+T+1.3,_,l+c+.03],[o+T+1.3,_+1.4,l+c+.03],[o+T,_+1.4,l+c+.03],[0,0,1],M?{layer:z.plaster,tint:g.window,glow:.8}:{layer:z.tin,tint:[.09,.1,.15],rough:.3,scale:.05})}}}},Tt={layer:z.tar,tint:[.42,.4,.46],metal:.7,rough:.62,scale:.6};var xh=96,Ai=8,lf=190,G1=`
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
}`;function z1(){let s=[],t=[];for(let e=0;e<=xh;e++)for(let n=0;n<Ai;n++)s.push(e/xh,n/Ai*Math.PI*2,0);for(let e=0;e<xh;e++)for(let n=0;n<Ai;n++){let i=e*Ai+n,r=e*Ai+(n+1)%Ai;t.push(i,r,i+Ai,r,r+Ai,i+Ai)}return[new Float32Array(s),t]}var yl=class{constructor(t){this.strokes=new gn(new Float32Array(4224*2),64,66,hi,We),this.strokes.needsUpdate=!0;let[e,n]=z1(),i=this.geometry=new hn;i.setAttribute("position",new It(e,3)),i.setIndex(n);let r=(a,o)=>{let l=new Ve(new Float32Array(lf*o),o);return l.setUsage(Kn),i.setAttribute(a,l),l};this.where=r("aWhere",4),this.what=r("aWhat",4),this.gas=r("aGas",4),this.material=new Vt({glslVersion:$t,uniforms:{...t,uStrokes:{value:this.strokes}},vertexShader:G1+`
        in vec4 aWhere, aWhat, aGas; out vec3 vP, vN; flat out vec3 vGas; out float vLit; out float vAlong;
        void main() {
          vec3 p, n; bendTube(aWhat.x, position.x, position.y, aWhat.w / aWhere.w, aWhat.z, p, n);
          // The last stretch at each end is painted black where the electrodes sit.
          float tip = min(position.x, 1. - position.x) * 63.;
          vLit = aWhat.y * smoothstep(.25, .8, tip);
          p *= aWhere.w; float s = sin(aGas.w), c = cos(aGas.w); p.xz = vec2(p.x * c + p.z * s, -p.x * s + p.z * c); n.xz = vec2(n.x * c + n.z * s, -n.x * s + n.z * c);
          vec4 w = modelMatrix * vec4(p + aWhere.xyz, 1.); vP = w.xyz; vN = n; vGas = aGas.rgb; vAlong = position.x;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:"precision highp float;"+ye+Ie+Ze+ir+`
        in vec3 vP, vN; flat in vec3 vGas; in float vLit; in float vAlong; out vec4 o; uniform float uClip;
        void main() { if (uClip > .5 && vP.y < 0.) discard; vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v, rgb, dir); o = vec4(fogged(tube(n, v, vGas, vLit, rgb), vP), 1.); }`}),this.mesh=new Pt(i,this.material),this.mesh.frustumCulled=!1,this.boards=new en(new hs(5.7,3.8),new Vt({glslVersion:$t,uniforms:t,vertexShader:"in vec3 instanceColorX; out vec3 vP; out vec2 vU; flat out float vG; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.); vP = w.xyz; vU = uv; vG = instanceColorX.x; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float;"+ye+Ie+Ze+"in vec3 vP; in vec2 vU; flat in float vG; out vec4 o; void main() { float bar = .97 + .03 * step(.5, fract(vU.y * 60.)); vec2 e = smoothstep(vec2(0.), vec2(.02), vU) * smoothstep(vec2(0.), vec2(.02), 1. - vU); vec3 c = vec3(.80, .93, 1.12) * 1.9 * vG * bar * (.75 + .25 * vU.y) + vec3(.03, .035, .05); o = vec4(fogged(c * mix(.3, 1., e.x * e.y), vP), 1.); }"}),8),this.grip=new Ve(new Float32Array(24),3),this.boards.geometry.setAttribute("instanceColorX",this.grip),this.boards.count=0,this.boards.frustumCulled=!1,this.group=new ie,this.group.add(this.mesh,this.boards),this.tubes=0}syncStrokes(t){this.strokes.image.data.set(t.strokes),this.strokes.needsUpdate=!0}begin(){this.tubes=0,this.boardCount=0}put(t,e,n,i,r,a,o,l,c=0,h=1){let u=typeof a=="number"?rn(a):a;for(let d=0;d<l&&this.tubes<lf;d++){let p=this.tubes++;this.where.setXYZW(p,e,n,i,r),this.what.setXYZW(p,t,o,d*.062*(d===2?-1:1)/(d===2?2:1)*(d===2?2:1),(d?.055:.085)*h),this.gas.setXYZW(p,u[0],u[1],u[2],c)}}update(t,e,n,i){this.begin();let r=i.layers,a=i.big;for(let o of e.shops){let l=t.signs[o.h],c=t.hooks[o.h];if(!l.on||i.hide===o.h)continue;let[h,u,d]=o.sign;if(c.kind===tt.BOARD){let y=this.boardCount++,_=l.lit;this.boards.setMatrixAt(y,new Xt().setPosition(h,u,d)),this.grip.setXYZ(y,_,_,_),n.add(h,u-.5,d+2,19,22*_,26*_,32*_,6);continue}let p=(o.size??(o.post?2.1:o.theatre?3.4:2.9))*a,f=l.lit*i.wake(o.h,l);i.chase&&(f*=i.chase(o.h,t));let x=a>1?(a-1)*p*.28:0;this.put(o.h,h,u+x,d,p,l.gas,f,o.post?Math.min(r,2):r);let m=rn(l.gas),g=l.gas===tt.GOLD||l.gas===tt.EMBER||l.gas===tt.TIDE||l.gas===tt.VIOLET,S=(g?1:1-t.fog*.45)*f*(o.post?15:21)*(a>1?1.9:1);n.add(h,u+x,d+.9,(o.post?13:16)*(a>1?1.35:1),m[0]*S,m[1]*S,m[2]*S,3)}this.finish()}finish(){this.geometry.instanceCount=this.tubes;for(let t of[this.where,this.what,this.gas,this.grip])t.needsUpdate=!0;this.boards.count=this.boardCount,this.boards.instanceMatrix.needsUpdate=!0}};var yh=[[1,.16,.34],[1,.6,.1],[.16,.5,1]],V1=[[.62,.52,.4],[.18,.22,.36],[.5,.3,.16],[.36,.16,.24],[.32,.36,.34],[.72,.64,.56],[.14,.13,.18],[.22,.34,.36],[.58,.4,.14],[.42,.38,.5]],W1=[[.86,.62,.48],[.62,.4,.27],[.36,.21,.14],[.95,.73,.6],[.48,.3,.2]],q1=[[.07,.05,.05],[.24,.12,.06],[.42,.24,.1],[.55,.53,.52],[.3,.08,.05]],cf=0,hf=1,X1=2,Y1=3,K1=4,Z1=5,$1=6,J1=7,uf=160,_h=class{constructor(){this.p=[],this.n=[],this.a=[],this.i=[]}turn(t,e,n,i,r=0,a=0,o=0,l=0){let c=this.p.length/3;t.forEach(([u,d,p=d,f=0],x)=>{let m=t[Math.max(0,x-1)],g=t[Math.min(t.length-1,x+1)],S=(m[1]-g[1])/Math.max(.001,Math.abs(g[0]-m[0]))*Math.sign(g[0]-m[0]||1);for(let y=0;y<=e;y++){let _=y/e*Math.PI*2,T=Math.cos(_),M=Math.sin(_),v=Math.hypot(1,S);this.p.push(o+T*d,u,l+f+M*p),this.n.push(T/v,S/v,M/v),this.a.push(n,i,r,a)}});let h=e+1;for(let u=0;u<t.length-1;u++)for(let d=0;d<e;d++){let p=c+u*h+d;this.i.push(p,p+h,p+1,p+1,p+h,p+h+1)}return this}geometry(){let t=new hn;return t.setAttribute("position",new It(new Float32Array(this.p),3)),t.setAttribute("normal",new It(new Float32Array(this.n),3)),t.setAttribute("aPart",new It(new Float32Array(this.a),4)),t.setIndex(this.i),t}};function j1(s){let t=new _h,e=s?10:6;for(let r of[-1,1])t.turn([[.05,.062,.075],[.42,.075,.08],[.82,.1,.11]],s?7:5,Y1,1,.8,r,r*.1),t.turn([[0,.01,.01,.04],[.005,.065,.12,.04],[.07,.06,.11,.035],[.1,.05,.05]],s?7:5,$1,1,.8,r,r*.1),t.turn([[.74,.045],[.98,.055],[1.22,.072],[1.32,.05]],s?7:5,cf,2,1.28,r,r*.235),t.turn([[.66,.02],[.7,.045],[.75,.035]],5,hf,2,1.28,r,r*.235);t.turn([[.5,.27,.24],[.62,.255,.22],[.92,.185,.155],[1.18,.215,.15],[1.31,.17,.12],[1.38,.07,.07]],e,cf,0),t.turn([[1.3,.1,.1],[1.36,.115,.115],[1.42,.085,.085]],e,J1,0),t.turn([[1.38,.05],[1.42,.105,.11],[1.52,.13,.135],[1.62,.115,.12],[1.69,.05]],e,hf,3),t.turn([[1.44,.128,.12,-.03],[1.54,.15,.15,-.025],[1.65,.135,.14,-.02],[1.73,.07,.07,-.015],[1.745,.001,.001,-.015]],e,X1,3);let n=[],i=s?5:3;for(let r=0;r<=i;r++){let a=r/i*1.12;n.push([1.72+Math.cos(a)*.46,Math.sin(a)*.7+.001])}return t.turn(n.reverse(),s?16:8,K1,4),t.turn([[.86,.016],[2.24,.012]],4,Z1,4),t.geometry()}var Q1=`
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
}`,Ml=class{constructor(t,e){this.group=new ie;let n=this.geometry=j1(e),i=tt.FOLK+80+uf,r=(c,h)=>{let u=new Ve(new Float32Array(i*h),h);return u.setUsage(Kn),n.setAttribute(c,u),u};this.spot=r("aSpot",4),this.kind=r("aKind",4),this.mood=r("aMood",4);let a=(c,h)=>`const vec3 ${c}[${h.length}] = vec3[${h.length}](${h.map(u=>`vec3(${u.map(d=>d.toFixed(3)).join(",")})`).join(",")});`;this.uniforms={...t,uShine:{value:1}};let o=new Vt({glslVersion:$t,uniforms:this.uniforms,side:we,vertexShader:Q1+a("COATS",V1)+a("SKINS",W1)+a("HAIRS",q1)+a("WANTS",yh)+`
        out vec3 vP, vN, vC, vL; flat out float vSlot; flat out float vWant;
        void main() {
          vec3 n = normal; vec3 p = pose(position, n);
          float slot = aPart.x, h = aKind.w; vec3 c;
          if (slot < .5) c = COATS[int(aKind.x)] * .8; else if (slot < 1.5) c = SKINS[int(h * 4.99)]; else if (slot < 2.5) c = HAIRS[int(fract(h * 7.7) * 4.99)];
          else if (slot < 3.5) c = vec3(.06, .06, .085) + fract(h * 5.) * .06; else if (slot < 4.5) c = WANTS[int(aKind.y)]; else if (slot < 6.5) c = vec3(.05); else c = WANTS[int(aKind.y)] * .8;
          vP = p; vN = n; vC = c; vSlot = slot; vWant = aKind.y; vL = position;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
        }`,fragmentShader:"precision highp float;"+ye+Ie+Ze+Wi+`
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
        }`});this.mesh=new Pt(n,o),this.mesh.frustumCulled=!1;let l=this.shadows=new hn;l.setAttribute("position",new It(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1]),3)),l.setIndex([0,2,1,0,3,2]),l.setAttribute("aSpot",this.spot),l.setAttribute("aMood",this.mood),this.shade=new Pt(l,new Vt({glslVersion:$t,uniforms:t,transparent:!0,depthWrite:!1,blending:kr,premultipliedAlpha:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"precision highp float;"+Ie+`in vec4 aSpot, aMood; out vec2 vU; out float vK;
        void main() { vec3 rgb, dir; readField(vec3(aSpot.x, 1., aSpot.y), rgb, dir); vec2 l = -dir.xz; float m = length(l); l = m > 1e-4 ? l / m : vec2(0., 1.);
          float far = 1. + 2.2 * clamp(m / (dot(rgb, vec3(.35, .5, .15)) + .02), 0., 1.);
          vec2 q = position.xz * .42; q = l * (q.y * far + (far - 1.) * .36) + vec2(l.y, -l.x) * q.x;
          vU = position.xz; vK = .8; vec4 w = vec4(aSpot.x + q.x, .15 + aMood.w, aSpot.y + q.y, 1.); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"in vec2 vU; in float vK; out vec4 o; void main() { float d = length(vU); o = vec4(vec3(1. - vK * smoothstep(1., .15, d) * mix(1., .45, vU.y * .5 + .5)), 1.); }"})),this.shade.frustumCulled=!1,this.group.add(this.mesh,this.shade),this.angle=new Float32Array(tt.FOLK),this.pace=new Float32Array(tt.FOLK),this.dancing=new Float32Array(tt.FOLK),this.count=0}update(t,e,n,i){let{px:r,pz:a,vx:o,vz:l,stride:c,state:h,want:u,look:d,goal:p}=t,f=this.spot.array,x=this.kind.array,m=this.mood.array,g=1-Math.exp(-n*9),S=0,y=0,_=t.busker?[(t.busker-1)%26+.5,Math.floor((t.busker-1)/26)+.4]:null,T=(M,v,E,P,R,D,F,N,O,V,Z)=>{let H=S++*4;f[H]=M,f[H+1]=v,f[H+2]=P,f[H+3]=R,x[H]=D,x[H+1]=F,x[H+2]=N*7.13%1,x[H+3]=N,m[H]=O,m[H+1]=V,m[H+2]=Z,m[H+3]=E};for(let M=0;M<tt.FOLK&&S<tt.FOLK+78;M++){let v=h[M];if(v===0||v===5||v===7)continue;let E=Math.hypot(o[M],l[M]),P=this.angle[M];if(E>.08)P=Math.atan2(o[M],l[M]);else if(p[M]<t.hook_count&&(v===2||v===6)){let j=t.hooks[p[M]];P=Math.atan2(j.house%26+.5-r[M],Math.floor(j.house/26)+.5-a[M])}v===8&&_&&(P=Math.atan2(_[0]-r[M],_[1]-a[M]));let R=(d[M]&4096)!==0,D=P-this.angle[M];D-=Math.round(D/6.2832)*6.2832,this.angle[M]+=D*g,this.pace[M]+=(Math.min(1,E*1.4)-this.pace[M])*g;let F=v===2&&p[M]<t.hook_count?t.signs[p[M]]:null;this.dancing[M]+=((F&&(F.gas===tt.GOLD||F.gas===tt.VIOLET)&&E<.3?1:R?.55:v===8?.3:0)-this.dancing[M])*g;let N=r[M]*Me,O=e.at(a[M]),V=d[M],Z=(V&255)/256,H=(V&255)%10,Q=(V>>3)%10<7&&v!==8&&!this.dry?1-this.dancing[M]*.96:0;R&&M%9===0&&y++<10&&i.add(N,2.4,O,7,4.2,2.5,.9,1.5);let q=e.lift?e.lift(r[M],a[M]):.02;if(T(N,O,q,this.angle[M],c[M],H,u[M],Z,this.pace[M],Q,this.dancing[M]),V&256){let j=this.angle[M];T(N+Math.cos(j)*.55,O-Math.sin(j)*.55,q,j,c[M]+.5,(H+3)%10,u[M],(Z+.37)%1,this.pace[M],0,this.dancing[M])}}if(this.extras)for(let[M,v,E,P,R]of this.extras){if(S>=tt.FOLK+78+uf)break;T(M,v,E,P+Math.sin(performance.now()/2600+R*40)*.12,R*9,Math.floor(R*9.9),Math.floor(R*29)%3,R,0,0,R>.8?.25:0)}this.count=S,this.geometry.instanceCount=this.shadows.instanceCount=S;for(let M of[this.spot,this.kind,this.mood])M.clearUpdateRanges(),M.addUpdateRange(0,S*4),M.needsUpdate=!0}};async function df(s){let t=await(await fetch(s)).arrayBuffer(),e=new DataView(t).getUint32(0,!0),{parts:n}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),i={};for(let r of n){let a=4+e+r.at,o=new be,l=16,c=new Float32Array(r.vertices*3),h=new Int8Array(r.vertices*3),u=new Uint8Array(r.vertices*2),d=new Uint8Array(r.vertices*3),p=new DataView(t,a,r.vertices*l);for(let f=0;f<r.vertices;f++){for(let x=0;x<3;x++)c[f*3+x]=p.getUint16(f*l+x*2,!0)*r.scale+r.low[x],h[f*3+x]=p.getInt8(f*l+8+x),d[f*3+x]=p.getUint8(f*l+12+x);u[f*2]=p.getUint8(f*l+6),u[f*2+1]=p.getUint8(f*l+7)}o.setAttribute("position",new It(c,3)),o.setAttribute("normal",new It(h,3,!0)),o.setAttribute("aRgb",new It(d,3,!0)),o.setAttribute("aStuff",new It(u,2)),o.setIndex(new It(new Uint16Array(t.slice(a+r.vertices*l,a+r.vertices*l+r.indices*2)),1)),i[r.name]=o}return i}function ff(s){return new Vt({glslVersion:$t,uniforms:{...s,uKey:{value:new C},uKeyColor:{value:new Ut(0,0,0)},uRim:{value:new Ut(1,.15,.42)},uBounce:{value:new Ut(0,0,0)},uFlame:{value:new se(0,0,0,0)},uCrease:{value:1}},vertexShader:`in vec3 aRgb; in vec2 aStuff; out vec3 vP, vN, vL, vM, vC; flat out float vStuff; out float vRough;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; vL = position; vM = normal; vC = aRgb * aRgb; vStuff = aStuff.x; vRough = aStuff.y / 255.; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"precision highp float; precision highp sampler2DArray;"+ye+Ie+Ze+jr+Wi+`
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
      }`})}function tx(s){return[-1,1].map(t=>{let e=new us(.0365,28,10,0,Math.PI*2,0,.8);e.rotateX(Math.PI/2),e.translate(0,0,-.0255),e.scale(1,1,.7);let n=e.attributes.position.count;e.setAttribute("aRgb",new It(new Float32Array(n*3).fill(1),3)),e.setAttribute("aStuff",new It(new Float32Array(n*2).map((r,a)=>a%2?23:5),2));let i=new Pt(e,s);return i.position.set(t*.0385,.012,.1025),i.rotation.set(4*Math.PI/180,t*16*Math.PI/180,0,"YXZ"),i})}var _n=new C,Mh=new C,ex=new C,nx=new Xt,Sh=new cn,_S=new C(0,-1,0),Sl=class{constructor(t,e){let n=i=>{let r=new Pt(t[i],e);return r.userData.caster=!1,r};this.material=e,this.root=new ie,this.hips=new ie,this.hips.position.y=.985,this.waist=new ie,this.neck=new ie,this.neck.position.set(0,.625,-.014),this.bun=new ie,this.bun.position.set(0,.135,-.085),this.root.add(this.hips),this.hips.add(n("legs"),this.waist),this.waist.add(n("torso"),this.neck),this.head=new ie,this.head.position.y=.065,this.head.scale.setScalar(1.12),this.neck.add(this.head),this.head.add(n("head"),this.bun,...tx(e)),this.bun.add(n("bun")),this.arms=[-1,1].map(i=>{let r=new ie,a=new ie,o=new ie;r.position.set(i*.158,.428,-.012),a.position.y=-.27,o.position.y=-.25;let l=n("hand");return i>0&&(l.scale.x=-1),r.add(n("upper"),a),a.add(n("fore"),o),o.add(l),this.waist.add(r),{side:i,shoulder:r,elbow:a,wrist:o,target:new C(i*.3,.9,.3),grip:new cn,at:new C(i*.3,.9,.3)}}),this.look=new C(0,1.2,2),this.gaze=this.look.clone(),this.sway=new C,this.swing=new C,this.last=new C,this.lean=0,this.leanTo=0,this.nod=0,this.t=0}update(t){this.t+=t;let e=this.t,n=o=>1-Math.exp(-t*o);this.lean+=(this.leanTo-this.lean)*n(5),this.gaze.lerp(this.look,n(7));let i=Math.sin(e*1.5)*.006;this.waist.rotation.set(this.lean+i,0,Math.sin(e*.7)*.008),this.root.updateMatrixWorld(!0),this.waist.worldToLocal(_n.copy(this.gaze)),_n.sub(this.neck.position);let r=Math.atan2(_n.x,_n.z),a=Math.atan2(-_n.y+.06,Math.hypot(_n.x,_n.z));this.waist.rotation.y=ke.clamp(r,-1,1)*.22,this.neck.rotation.set(ke.clamp(a,-.5,.75)*.26,ke.clamp(r,-1.1,1.1)*.3,0,"YXZ"),this.head.rotation.set(ke.clamp(a,-.5,.75)*.34+this.nod,ke.clamp(r,-1.1,1.1)*.42,Math.sin(e*.9)*.015+r*-.06,"YXZ"),this.root.updateMatrixWorld(!0),this.bun.getWorldPosition(_n),this.last.lengthSq()===0&&this.last.copy(_n),Mh.copy(_n).sub(this.last).divideScalar(Math.max(t,.004)),this.last.copy(_n),this.swing.addScaledVector(this.sway,-70*t).addScaledVector(Mh,-t*6).multiplyScalar(Math.exp(-t*6)),this.sway.addScaledVector(this.swing,t).clampLength(0,.35),this.bun.rotation.set(-this.sway.z+Math.sin(e*1.5)*.01,0,this.sway.x);for(let o of this.arms)this.reach(o,n(16));this.root.updateMatrixWorld(!0)}reach(t,e){t.at.lerp(t.target,e);let n=this.root.scale.x,i=.27,r=.25;this.waist.worldToLocal(_n.copy(t.at)).sub(t.shoulder.position);let a=.088,o=Math.min(_n.length(),i+r+a-.004),l=r+a*.9,c=ke.clamp(o,Math.abs(i-l)+.01,i+l-.002),h=_n.normalize(),u=(i*i+c*c-l*l)/(2*i*c),d=Math.acos(ke.clamp(u,-1,1)),p=Mh.set(t.side*.8,this.over?.42:-.75,this.over?.1:-.35).normalize(),f=ex.crossVectors(h,p).normalize(),x=h.clone().applyAxisAngle(f,d),m=x.clone().multiplyScalar(i),g=h.clone().multiplyScalar(c).sub(m).normalize();this.aim(t.shoulder,x,f),Sh.copy(t.shoulder.quaternion).invert(),this.aim(t.elbow,g.applyQuaternion(Sh),f.clone().applyQuaternion(Sh)),t.wrist.quaternion.slerp(t.grip,e)}aim(t,e,n){let i=e.clone().negate(),r=n.clone().addScaledVector(i,-n.dot(i)).normalize(),a=new C().crossVectors(r,i);t.quaternion.setFromRotationMatrix(nx.makeBasis(r,i,a))}};var Zn=.42,wl=48*Math.PI/180,gs=new C(0,Math.sin(wl),-Math.cos(wl)),Yi=new C(0,Math.cos(wl),Math.sin(wl)),bl=new C(0,1.14,0),pf=[0,1,2,0,2,3],El=class s{constructor(t,e){this.shared=t,this.group=new ie,this.lamp={uKey:{value:new C},uKeyColor:{value:new Ut(2.1,1.38,.8)},uFlame:{value:new se}},this.material=qi(t,{defines:{LAMP:1,DRY:1},uniforms:this.lamp}),this.skin=ff(t),Object.assign(this.skin.uniforms,this.lamp),this.dot=new Sl(e,this.skin),this.dot.root.scale.setScalar(1.2),this.group.add(this.dot.root),this.furniture(),this.torch(),this.soft(),this.chalk(),this.heatNow=0,this.busy=0,this.step=0,this.tip=new C}static async load(t,e){return new s(t,await df(e))}place(t,e,n){this.group.position.set(t,e,n),this.group.updateMatrixWorld(!0),this.lamp.uKey.value.set(t+.62,e+2.52,n+.12)}local(t,e,n=new C,i=.045){return n.copy(bl).addScaledVector(gs,e*Zn).addScaledVector(Yi,i).setX(t*Zn)}world(t,e,n,i){return this.local(t,e,n,i).add(this.group.position)}pick(t){let e=t.origin.clone().sub(this.group.position).sub(bl),n=(.045-e.dot(Yi))/t.direction.dot(Yi);return e.addScaledVector(t.direction,n),[e.x/Zn,e.dot(gs)/Zn]}furniture(){let t=new ae,e={layer:z.wood,tint:[.66,.6,.56],scale:1.7},n={layer:z.wood,tint:[.36,.33,.34],scale:1.6},i={layer:z.plaster,tint:[.8,.5,.2],metal:.9,rough:.45,scale:.6};for(let f=0;f<30;f++)t.box(-4.5+f*.3,-.02,-2,-4.5+f*.3+.285,.05,2.2,{...n,shift:f*.37,tint:[.36+f%3*.04,.33+f%3*.03,.34]},"ft");let r=(f,x,m)=>[f,bl.y+gs.y*x+Yi.y*m,bl.z+gs.z*x+Yi.z*m],a=f=>[f[0],gs.y*f[1]+Yi.y*f[2],gs.z*f[1]+Yi.z*f[2]],o=(f,x,m,g,S,y,_,T=1)=>{let M=(v,E,P,R,D)=>t.quad(r(...v),r(...E),r(...P),r(...R),a(D),_,[[v[0],v[1]],[E[0],E[1]],[P[0],P[1]],[R[0],R[1]]].map(F=>[F[0]*T,F[1]*T]));M([f,x,y],[g,x,y],[g,S,y],[f,S,y],[0,0,1]),M([f,S,y],[g,S,y],[g,S,m],[f,S,m],[0,1,0]),M([g,x,y],[g,x,m],[g,S,m],[g,S,y],[1,0,0]),M([f,x,m],[f,x,y],[f,S,y],[f,S,m],[-1,0,0]),M([f,x,m],[g,x,m],[g,x,y],[f,x,y],[0,-1,0])},l=.8,c=.54;o(-l,-c,-.03,l,c,0,{layer:z.plaster,tint:[.105,.115,.145],rough:.85,scale:.8}),o(-l-.07,c,-.05,l+.07,c+.075,.035,e),o(-l-.07,-c-.1,-.05,l+.07,-c,.035,e),o(-l-.07,-c,-.05,-l,c,.035,e),o(l,-c,-.05,l+.07,c,.035,e),o(-l-.07,-c-.16,0,l+.07,-c-.1,.14,e);for(let f of[-l-.03,l+.03])for(let x of[-c-.06,c+.03])o(f-.022,x-.022,.035,f+.022,x+.022,.046,i);for(let f of[-1,1])t.tube([f*.74,.05,.52],[f*.7,.92,.12],.035,.035,n,8),t.tube([f*.74,.05,-.42],[f*.7,1.22,-.3],.035,.035,n,8),t.tube([f*.74,.35,.42],[f*.74,.35,-.38],.022,.022,n,6);let h=(f,x=.09)=>r(f,-c-.095,x);{let[f,x,m]=h(.58);t.tube([f-.12,x+.02,m],[f+.1,x+.02,m+.01],.012,.012,i,6,!0),t.tube([f-.06,x+.02,m+.035],[f+.14,x+.02,m+.03],.009,.009,Tt,6,!0)}t.box(-1.95,.78,-.35,-1.15,.84,.35,e,"fblrt");for(let f of[-1.9,-1.2])for(let x of[-.3,.3])t.box(f-.03,.05,x-.03,f+.03,.78,x+.03,n);t.box(-1.86,.84,-.16,-1.24,1.24,.14,{layer:z.wood,tint:[.62,.44,.34],scale:1.8,rough:.55}),t.box(-1.88,1.24,-.18,-1.22,1.27,.16,{layer:z.wood,tint:[.46,.32,.26],scale:1.8,rough:.55},"fblrt"),t.quad([-1.8,.9,.145],[-1.52,.9,.145],[-1.52,1.18,.145],[-1.8,1.18,.145],[0,0,1],{layer:z.leather,tint:[.9,.66,.42],scale:3});for(let f=0;f<7;f++)t.box(-1.8,.915+f*.037,.145,-1.52,.925+f*.037,.155,n,"ft");t.quad([-1.47,1.04,.145],[-1.29,1.04,.145],[-1.29,1.17,.145],[-1.47,1.17,.145],[0,0,1],{layer:z.plaster,tint:[1,.62,.22],glow:1.5}),t.box(-1.36,1.04,.145,-1.352,1.17,.152,{layer:z.plaster,tint:[.8,.1,.05],glow:.8},"f");for(let f of[-1.43,-1.33])t.tube([f,.96,.14],[f,.96,.19],.028,.024,i,12,!0);t.tube([-1.28,1.27,-.1],[-1.05,1.95,-.3],.006,.004,i,4),t.tube([-1.72,.84,.24],[-1.72,.95,.24],.04,.045,{layer:z.plaster,tint:[.8,.3,.25]},12),t.tube([-1.72,.945,.24],[-1.72,.946,.24],.04,.04,{layer:z.tar,tint:[.3,.15,.1]},12,!0);for(let f of[1.55,2.95])t.box(f-.035,.05,-1.05,f+.035,2.25,-.98,n);for(let f of[1.55,2.95])t.box(f-.035,.05,-.62,f+.035,2.25,-.55,n);for(let f of[.62,1.18,1.74])t.box(1.5,f,-1.08,3,f+.05,-.52,e,"fblrtd");this.bottles=[];for(let f=0;f<7;f++){let x=1.68+f%4*.34,m=f<4?.05:.67,g=-.7,S=rn(f).map(_=>.1+_*.75),y={layer:z.plaster,tint:S,metal:.35,rough:.7,scale:.8};t.tube([x,m,g],[x,m+.42,g],.085,.085,y,14),t.tube([x,m+.42,g],[x,m+.5,g],.085,.03,y,14),t.tube([x,m+.5,g],[x,m+.56,g],.022,.022,i,8,!0),t.tube([x-.035,m+.535,g],[x+.035,m+.535,g],.009,.009,i,5),t.tube([x,m+.3,g],[x,m+.34,g],.0865,.0865,{layer:z.plaster,tint:[.9,.86,.78]},14)}t.tube([1.35,.05,-.35],[1.35,2.75,-.35],.032,.026,Tt,8),t.tube([1.35,2.75,-.35],[.95,2.98,-.1],.024,.022,Tt,7),t.tube([.95,2.98,-.1],[.62,2.86,.12],.022,.018,Tt,7),t.tube([.62,2.56,.12],[.62,2.74,.12],.25,.07,{layer:z.tin,tint:[.16,.28,.24],metal:.5,rough:.7,scale:.8},20),t.tube([.62,2.74,.12],[.62,2.86,.12],.07,.03,{layer:z.tin,tint:[.16,.28,.24],metal:.5,scale:.8},14),t.tube([.62,2.56,.12],[.62,2.555,.12],.21,.21,{layer:z.plaster,tint:[1,.74,.38],glow:4.5},18,!0);for(let f=0;f<=10;f++)t.tube([-4.5+f*.9,0,-2],[-4.5+f*.9,.98,-2],.025,.025,Tt,6);for(let f of[.5,.98])t.tube([-4.5,f,-2],[4.5,f,-2],.025,.025,Tt,6);for(let f of[-3.1,2.5]){t.box(f-.7,.05,-1.9,f+.7,.38,-1.55,e);for(let x=0;x<26;x++){let m=f-.62+x*.05,g=.42+x*37%11*.034;t.tube([m,.36,-1.72+(x%3-1)*.09],[m+(x*13%7-3)*.03,g,-1.72+(x%3-1)*.13],.055,.008,{layer:z.leather,tint:[.24+x%4*.05,.62,.26],rough:1.1},5)}}for(let f of[-4.3,4.3])t.tube([f,0,-1.9],[f,2.9,-1.9],.035,.03,Tt,6);this.bulbs=[];for(let f=1;f<16;f++){let x=-4.3+f*.5375,m=2.85-Math.sin(f/16*Math.PI)*.42;t.tube([x,m-.05,-1.9],[x,m-.12,-1.9],.012,.034,{layer:z.plaster,tint:[1,.62,.26],glow:2.6},8,!0),this.bulbs.push([x,m])}for(let f=0;f<16;f++){let x=m=>[-4.3+m*.5375,2.85-Math.sin(m/16*Math.PI)*.42,-1.9];t.tube(x(f),x(f+1),.007,.007,Tt,3)}t.tube([-3.9,2.12,-1.35],[-1.1,2.12,-1.35],.022,.022,i,7);for(let f of[-3.9,-1.1])t.tube([f,.05,-1.35],[f,2.12,-1.35],.028,.024,Tt,7);let u=new Pt(t.geometry(),this.material);u.userData.caster=!0,this.group.add(u);let d=new ae,p={layer:z.plaster,tint:[.6,.8,.85]};for(let f=0;f<9;f++)d.tube([1.66+f*.045,1.24,-.66-f%3*.05],[1.62+f*.05,1.68+f%4*.02,-.74-f%3*.05],.014,.014,p,7,!0);for(let f=0;f<6;f++){let x=.15-f%3*.012,m=1.81+f%3*.04,g=1.85+Math.floor(f/3)*.42;for(let S=0;S<20;S++){let y=S/20*6.2832,_=(S+1)/20*6.2832;d.tube([g+Math.cos(y)*x,m,-.78+Math.sin(y)*x],[g+Math.cos(_)*x,m,-.78+Math.sin(_)*x],.015,.015,p,6)}}for(let f=0;f<5;f++)d.tube([2.45+f*.1,1.24,-.8],[2.45+f*.1,1.42+f%2*.08,-.8],.035,.03,p,10);this.glass=new Pt(d.geometry(),this.clear()),this.group.add(this.glass)}clear(){return new Vt({glslVersion:$t,uniforms:{...this.shared,...this.lamp},transparent:!0,depthWrite:!1,vertexShader:"out vec3 vP, vN; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float;"+ye+Ie+"in vec3 vP, vN; out vec4 o; uniform vec3 uKey; void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v * .3, rgb, dir); float f = pow(1. - abs(dot(n, v)), 2.); vec3 h = normalize(normalize(uKey - vP) + v); o = vec4((vec3(.5, .75, .85) * .35 + rgb * .5) * f + pow(max(dot(n, h), 0.), 90.) * vec3(1., .8, .5) * 1.6, 1.); o.a = .12 + f * .5; }"})}torch(){let t=new ae,e={layer:z.plaster,tint:[.85,.52,.2],metal:.95,rough:.4,scale:1};t.tube([0,.14,0],[0,-.1,0],.02,.018,{layer:z.leather,tint:[.5,.3,.25],scale:3},10,!0),t.tube([0,-.1,0],[0,-.3,0],.012,.01,e,10),t.tube([0,-.3,0],[0,-.4,0],.016,.013,e,12),t.tube([0,-.085,0],[0,-.115,0],.025,.025,e,12),this.wand=new Pt(t.geometry(),this.material),this.group.add(this.wand);let n=new be;n.setAttribute("position",new It(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),n.setIndex(pf),this.flame=new Pt(n,new Vt({glslVersion:$t,transparent:!0,depthWrite:!1,blending:li,side:we,uniforms:{...this.shared,uFrom:{value:new C},uTo:{value:new C},uForce:{value:0}},vertexShader:"uniform vec3 uFrom, uTo; out vec2 vU; void main() { vec3 d = uTo - uFrom, s = normalize(cross(d, cameraPosition - uFrom)); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(uFrom + d * position.y * 1.55 + s * position.x * .085, 1.); }",fragmentShader:"precision highp float;"+ye+"in vec2 vU; out vec4 o; uniform float uTime, uForce; void main() { float y = vU.y, n = vnoise(vec2(vU.x * 3., y * 4. - uTime * 11.)) - .5, x = abs(vU.x + n * .5 * y); float w = .34 * (1. - y) + .10 + .18 * smoothstep(.45, .8, y) * (1. - y); float body = smoothstep(w, w * .25, x) * smoothstep(1., .55, y); float core = smoothstep(.15 * (1. - y / .55), 0., x) * step(y, .55); o = vec4((vec3(.10, .30, 1.) * body * 1.5 + vec3(.5, .8, 1.) * core * 1.6 + vec3(1., .42, .10) * body * smoothstep(.45, .9, y) * 2.) * uForce, 1.); }"})),this.flame.frustumCulled=!1,this.group.add(this.flame)}soft(){this.raw=new gn(new Float32Array(512*4),512,1,Ae,We);let t=new be;t.setAttribute("position",new It(new Float32Array(360*10*3),3));let e=360,n=10,i=t.attributes.position.array,r=[];for(let a=0;a<e;a++)for(let o=0;o<n;o++)i.set([a/(e-1),o/n*6.28318,0],(a*n+o)*3);for(let a=0;a<e-1;a++)for(let o=0;o<n;o++){let l=a*n+o,c=a*n+(o+1)%n;r.push(l,c,l+n,c,c+n,l+n)}t.setIndex(r),this.tube=new Pt(t,new Vt({glslVersion:$t,uniforms:{...this.shared,...this.lamp,uRaw:{value:this.raw},uDots:{value:0},uGas:{value:new C(1,.1,.2)},uFill:{value:0},uLit:{value:0},uFade:{value:1}},vertexShader:`uniform highp sampler2D uRaw; uniform float uDots; out vec3 vP, vN; out float vHeat, vA;
        vec4 at(float i) { i = clamp(i, 0., uDots - 1.); float lo = floor(i); return mix(texelFetch(uRaw, ivec2(int(lo), 0), 0), texelFetch(uRaw, ivec2(int(min(lo + 1., uDots - 1.)), 0), 0), i - lo); }
        void main() { float i = position.x * (uDots - 1.); vec4 a = at(i - 1.6), b = at(i + 1.6), m = at(i - .8), n = at(i + .8), c = at(i);
          vec2 q = c.xy * .36 + (m.xy + n.xy) * .22 + (a.xy + b.xy) * .10; vec2 t = normalize(b.xy - a.xy + 1e-6); vec2 s = vec2(-t.y, t.x);
          float r = .055 * (1. + .10 * c.z) * step(.0005, position.x) * step(position.x, .9995);
          vec3 l = vec3(s * cos(position.y), sin(position.y)); vec3 e = vec3(q, 0.) + l * r;
          vHeat = c.z; vA = position.x; vec4 w = modelMatrix * vec4(e, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * l); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:"precision highp float;"+ye+Ie+Ze+ir+`in vec3 vP, vN; in float vHeat, vA; out vec4 o; uniform vec3 uKey, uKeyColor, uGas; uniform float uFill, uLit;
        void main() { vec3 v = normalize(cameraPosition - vP), n = normalize(vN), rgb, dir; readField(vP + v * .4, rgb, dir);
          float f = max(dot(n, v), 0.), rim = pow(1. - f, 2.2); vec3 h = normalize(normalize(uKey - vP) + v);
          vec3 glass = vec3(.035, .052, .062) + rgb * .05 + (vec3(.30, .46, .54) + rgb * .3) * rim * .7 + pow(max(dot(n, h), 0.), 110.) * vec3(1.6, 1.3, .9) + vec3(.10, .15, .17) * smoothstep(.80, .97, f);
          float t = clamp(vHeat, 0., 1.); vec3 hot = mix(vec3(.9, .08, .005), vec3(1.7, .62, .10), smoothstep(.35, 1., t)) * smoothstep(.02, .75, t) * (.5 + .7 * f);
          vec3 c = glass + hot;
          float in_ = smoothstep(uFill + .015, uFill - .015, vA) * step(.001, uFill);
          c = mix(c, tube(n, v, uGas, uLit, rgb) + glass * (1. - uLit) * .7 + uGas * .10 * (1. - uLit), in_);
          o = vec4(fogged(c, vP), 1.); }`})),this.tube.frustumCulled=!1,this.sheet=new ie,this.sheet.matrixAutoUpdate=!1,this.sheet.matrix.makeBasis(new C(Zn,0,0),gs.clone().multiplyScalar(Zn),Yi.clone().multiplyScalar(Zn)).setPosition(this.local(0,0)),this.sheet.add(this.tube),this.group.add(this.sheet)}chalk(){this.line=new gn(new Float32Array(256),64,1,Ae,We);let t=256,e=new Float32Array(t*6),n=[];for(let a=0;a<t;a++)if(e.set([a/(t-1),-1,0,a/(t-1),1,0],a*6),a<t-1){let o=a*2;n.push(o,o+1,o+2,o+1,o+3,o+2)}let i=new be;i.setAttribute("position",new It(e,3)),i.setIndex(n),this.ghost=new Pt(i,new Vt({glslVersion:$t,transparent:!0,depthWrite:!1,side:we,uniforms:{...this.shared,uLine:{value:this.line},uSize:{value:1.9},uShow:{value:0},uDone:{value:0}},vertexShader:`uniform highp sampler2D uLine; uniform float uSize; out vec2 vU; vec2 at(float i) { i = clamp(i, 0., 63.); float lo = floor(i); return mix(texelFetch(uLine, ivec2(int(lo), 0), 0).xy, texelFetch(uLine, ivec2(int(min(lo + 1., 63.)), 0), 0).xy, i - lo); }
        void main() { float i = position.x * 63.; vec2 a = at(i - .7), b = at(i + .7), t = normalize(b - a + 1e-6); vec2 p = at(i) * uSize + vec2(-t.y, t.x) * position.y * .036; vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, -.085, 1.); }`,fragmentShader:"precision highp float;"+ye+"in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float grain = vnoise(vec2(vU.x * 460., vU.y * 5.)) * .6 + vnoise(gl_FragCoord.xy * .7) * .4; float dash = smoothstep(.06, .16, abs(fract(vU.x * 26. - uTime * .35) - .5)); float ahead = smoothstep(.16, 0., abs(vU.x - uDone - .07)); float start = smoothstep(.03, .0, vU.x) * step(uDone, .001); float a = smoothstep(1., .55, abs(vU.y)) * smoothstep(.18, .55, grain) * dash; vec3 c = mix(vec3(.80, .78, .72), vec3(1., .85, .5), ahead); o = vec4(c * (.75 + ahead * .8), a * uShow * mix(.62, 1., ahead) * mix(1., .25, step(vU.x, uDone))); }"})),this.ghost.frustumCulled=!1,this.sheet.add(this.ghost);let r=new be;r.setAttribute("position",new It(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),r.setIndex(pf),this.dotMark=new Pt(r,new Vt({glslVersion:$t,transparent:!0,depthWrite:!1,uniforms:{uTime:this.shared.uTime,uShow:this.ghost.material.uniforms.uShow,uDone:this.ghost.material.uniforms.uDone},vertexShader:"out vec2 vU; void main() { vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * .20, 0., 1.); }",fragmentShader:"in vec2 vU; out vec4 o; uniform float uTime, uShow, uDone; void main() { float r = length(vU), p = fract(uTime * .55); float a = smoothstep(.05, .0, abs(r - .32)) + smoothstep(.10, 0., abs(r - .32 - p * .6)) * (1. - p) * .7 + smoothstep(.16, .08, r); o = vec4(1., .82, .45, a * uShow * step(uDone, .0005)); }"})),this.sheet.add(this.dotMark)}setGhost(t){let e=this.line.image.data;if(this.outline=t,!!t){for(let n=0;n<64;n++)e[n*4]=t[n*2],e[n*4+1]=t[n*2+1];this.line.needsUpdate=!0,this.dotMark.position.set(t[0]*1.9,t[1]*1.9,-.05)}}readTube(t){let e=this.raw.image.data,n=t.dots;for(let i=0;i<n;i++)e[i*4]=t.raw_x[i],e[i*4+1]=t.raw_y[i],e[i*4+2]=t.raw_heat[i],e[i*4+3]=t.raw_strain[i];this.raw.needsUpdate=!0,this.tube.material.uniforms.uDots.value=n,this.tube.visible=n>1}update(t,e,n,i){let r=t.bending===1,a=this.group.position,o=this.v??=new C,l=this.w??=new C,c=this.dot,h=this.ghost.material.uniforms;h.uShow.value+=((n.ghost?1:0)-h.uShow.value)*Math.min(1,e*6),h.uDone.value=n.done??0,c.over=!0;let u=r?t.tip_x:n.aim?n.aim[0]:.3,d=r?t.tip_y:n.aim?n.aim[1]:-.2;this.local(u,d,o,.05),this.tip.lerp(o,r?1:1-Math.exp(-e*9)),this.heatNow+=((r?.75+.35*t.heat:n.near>.5&&!n.done1?.32:.12)-this.heatNow)*Math.min(1,e*8),this.step+=(ke.clamp(this.tip.x*.8+.1,-.55,.75)-this.step)*(1-Math.exp(-e*4)),c.root.position.set(this.step,0,-.8),c.leanTo=r?.34+(.2-d)*.1:n.pose==="switch"?.1:n.near>.5?.24:.04,n.look?c.look.copy(n.look):c.look.copy(this.tip).add(a);let p=c.arms[0],f=c.arms[1];l.set(this.step-.1,1.8,-.34).sub(this.tip).normalize();let x=o.copy(this.tip).addScaledVector(l,.47);n.pose==="wave"&&x.set(this.step-.45,1.95+Math.sin(c.t*7)*.04,-.45),p.target.copy(x).add(a),p.grip.setFromUnitVectors(ix,rx.copy(l).applyQuaternion(this.q??=new cn)),r&&t.dots>4&&t.raw_x[0]*Zn>this.tip.x+.26?this.local(ke.clamp(t.raw_x[0],this.step/Zn-.3,this.step/Zn+1.4),Math.max(t.raw_y[0],.2),o,.06):this.local((this.step+.34)/Zn,1.36,o,.06),f.target.copy(o).add(a),c.update(e),p.wrist.updateWorldMatrix(!0,!1),o.set(0,-.082,.03).applyMatrix4(p.wrist.matrixWorld).sub(a),this.wand.position.copy(o),l.copy(this.tip).sub(o);let m=l.length();l.normalize(),this.wand.quaternion.setFromUnitVectors(sx,l);let g=this.flame.material.uniforms;g.uFrom.value.copy(o).addScaledVector(l,.4).add(a),g.uTo.value.copy(m>.42?this.tip:o.addScaledVector(l,.52)).add(a),g.uForce.value=this.heatNow;let S=1+Math.sin(c.t*23)*.05+Math.sin(c.t*37)*.04;this.lamp.uFlame.value.set(a.x+this.tip.x,a.y+this.tip.y+.05,a.z+this.tip.z+.16,this.heatNow*.16*S),i.add(a.x+.62,a.y+2.4,a.z+.3,8,1.5,.92,.46,1.5),i.add(a.x+this.tip.x,a.y+this.tip.y+.2,a.z+.3,3.5,.5*this.heatNow,.24*this.heatNow,.15*this.heatNow,.8);for(let y of[-3,0,3])i.add(a.x+y,a.y+2.4,a.z-1.9,6,.8,.44,.2,1.5)}},ix=new C(1,0,0),sx=new C(0,-1,0),rx=new C;var Qr=Math.PI/180,mf=s=>s*s*s*(s*(s*6-15)+10),Tl=class{constructor(t){this.camera=t,this.mix=1,this.goal=1,this.pan=new yt,this.panTo=new yt,this.zoom=1,this.zoomTo=1,this.shake=0,this.calm=!1,this.eye=new C,this.at=new C,this.a={eye:new C,at:new C},this.b={eye:new C,at:new C},this.pad={left:0,right:0,top:0,bottom:0},this.special=null,this.lens=34,this.centre=0}fit(t,e){this.street=t,this.bench=e,this.panTo.set(0,0),this.pan.set(0,0),this.zoom=this.zoomTo=1}frame(){let t=this.street,e=17*Qr,n=t.wide*Me,i=this.camera.aspect,r=t.near-t.far,a=n*.98/(2*Math.tan(e)*i),o=r*.8/(2*Math.tan(e)),l=Math.max(a,o),c=Math.min(a,o)*(i<1?1.06:1);return{far:i<1?Math.min(l,c*1.18):l*.93,whole:l,W:n,tall:r,half:e,aspect:i}}limits(){let t=this.frame(),e=t.far/this.zoomTo,n=e*Math.tan(t.half)*t.aspect,i=e*Math.tan(t.half)/.74;return[Math.max(this.short?n*.6:0,t.W/2-n*.86),Math.max(this.short?i*.7:0,t.tall/2-i*.72)+(this.zoomTo>1.05?6:0)]}move(t,e){let[n,i]=this.limits();this.panTo.set(ke.clamp(this.panTo.x+t,-n,n),ke.clamp(this.panTo.y+e,-i,i))}scale(t){let e=this.frame();this.zoomTo=ke.clamp(this.zoomTo*t,Math.min(1,e.far/Math.min(e.whole*1.02,Math.max(e.far,130))),3.4),this.move(0,0)}focus(t,e,n){n&&(this.zoomTo=n);let i=this.street;this.panTo.set(t-i.wide*Me/2,e-this.centre),this.move(0,0)}metresPerPixel(t){let e=this.frame();return 2*e.far/this.zoom*Math.tan(e.half)/t}update(t,e,n){this.short=n<520;let i=this.camera,r=this.street,a=this.bench.group.position,o=1-Math.exp(-t*7),l=this.calm?1.1:.62;this.mix+=ke.clamp(this.goal-this.mix,-t*l,t*l),this.pan.lerp(this.panTo,o),this.zoom+=(this.zoomTo-this.zoom)*o;let c=17*Qr,h=i.aspect,u=1-(this.pad.left+this.pad.right)/e,d=1-(this.pad.top+this.pad.bottom)/n,p=Math.max(1.98/(2*Math.tan(c)*h*u),2.02/(2*Math.tan(c)*d)),f=25*Qr;this.a.at.set(a.x,a.y+1.46,a.z-.18),this.a.eye.set(a.x,this.a.at.y+Math.sin(f)*p,this.a.at.z+Math.cos(f)*p);let x=this.frame(),m=42*Qr,g=Math.atan((n/2-this.pad.bottom+(this.pad.bottom-this.pad.top)*.3)/(n/2)*Math.tan(c)),S=r.near-1-Math.cos(m)*x.far+(1.5+Math.sin(m)*x.far)/Math.tan(m+g);this.centre=this.placed===r.length?this.centre+(S-this.centre)*o:S,this.placed=r.length;let y=ke.lerp(42,35,ke.clamp((this.zoom-1)/2,0,1))*Qr,_=x.far/this.zoom;this.b.at.set(r.wide*Me/2+this.pan.x,1.5,this.centre+this.pan.y),this.b.eye.set(this.b.at.x,this.b.at.y+Math.sin(y)*_,this.b.at.z+Math.cos(y)*_);let T=mf(1-this.mix);if(this.eye.lerpVectors(this.a.eye,this.b.eye,T),this.at.lerpVectors(this.a.at,this.b.at,mf(Math.min(1,(1-this.mix)*1.15))),this.eye.y+=Math.sin(T*Math.PI)*3,this.special&&this.special(this,t),i.fov!==this.lens&&(i.fov=this.lens,i.updateProjectionMatrix()),i.position.copy(this.eye),this.shake>.001){this.shake*=Math.exp(-t*7);let E=performance.now()/1e3;i.position.x+=Math.sin(E*51)*this.shake,i.position.y+=Math.sin(E*43)*this.shake}i.up.set(0,1,0),i.lookAt(this.at);let M=this.mix>.5?1:0,v=this.special?0:1;this.ox=(this.ox??0)+((this.pad.right-this.pad.left)/2*(M?1:.8)*v-(this.ox??0))*o,this.oy=(this.oy??0)+((this.pad.bottom-this.pad.top)/2*(M?1:.6)*v-(this.oy??0))*o,i.setViewOffset(e,n,this.ox,this.oy,e,n)}};var Fe=6.7,Ki=tt.W,$n={layer:z.plaster,tint:[1.15,.95,.7],scale:.4,glow:.34},sr={layer:z.tin,tint:[.16,.62,.5],metal:.2,rough:.6,scale:.25,glow:.3},Al={layer:z.wood,tint:[.62,.52,.46],scale:.5},On=(s,t=[1,.68,.32])=>({layer:z.plaster,tint:t,glow:s,scale:.3}),Rl=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s)),Cl=class{constructor(t){this.shared=t,this.group=new ie,this.solid=qi(t),this.boatParts=this.boat(),this.tramParts=this.tram(),this.busParts=this.bus(),this.cars=[0,1].map(()=>this.part(this.tramParts)),this.ferry=this.part(this.boatParts),this.coach=this.part(this.busParts),this.lift=0,this.busAt=-1,this.sign=null}part(t){let e=new Pt(t,this.solid);return e.visible=!1,e.userData.caster=!1,e}build(t,e){this.street=e;for(let i of this.group.children)i.userData.built&&i.geometry.dispose();this.group.clear(),this.group.add(...this.cars,this.ferry,this.coach);for(let i of[...this.cars,this.ferry,this.coach])i.visible=!1;this.leaves=[],this.busAt=-1,this.sign=null,this.rowers=null,this.stops=Array.from({length:t.stop_count},(i,r)=>this.spot(Number(t.stops[r]))),this.stops.length>1&&this.line();let n=[];for(let i=0;i<Ki*tt.H;i++)t.tiles[i]===tt.BRIDGE&&this.bridge(i%Ki,Math.floor(i/Ki)),t.tiles[i]===tt.WATER&&n.push(Math.floor(i/Ki));this.canal=n.length?e.at(n[0]+.5):null,e.ferryAt=this.canal===null?null:[1,3.5,this.canal],t.pylon_count&&this.skyline(t)}fixed(t,e=!0){let n=new Pt(t.geometry(),this.solid);return n.userData.built=!0,n.userData.caster=e,this.group.add(n),n}spot(t){return[(t%Ki+.5)*Me,this.street.at(Math.floor(t/Ki)+.5),t]}line(){let t=new ae,e=this.stops.length,n={...Tt,tint:[.5,.62,.62],glow:.1};this.bulbs=[],this.stops.forEach(([i,r],a)=>{let[o,l]=this.stops[(a+1)%e],c=Math.hypot(o-i,l-r);if(!(e===2&&a===1)){t.frame(i,0,r,Math.atan2(-(l-r),o-i));for(let h of[-.95,.95])t.box(-.5,Fe-.62,h-.09,c+.5,Fe-.12,h+.09,n,"fblrtd"),t.box(-.5,Fe-.12,h*.72-.05,c+.5,Fe,h*.72+.05,{...Tt,tint:[.8,.8,.85],rough:.4},"fbt");for(let h=0;h<c;h+=.95)t.box(h,Fe-.2,-1.15,h+.3,Fe-.1,1.15,{...Al,tint:[.34,.3,.32]},"fblrtd");for(let h=3.2,u=0;h<c-2;h+=7.2,u++){for(let d of[-1,1])t.tube([h,0,d*1.5],[h,Fe-.6,d*.95],.15,.12,n,7),t.tube([h,0,d*1.5],[h,.5,d*1.5],.3,.22,n,7);t.tube([h,2.4,-1.3],[h,Fe-1.1,1.05],.05,.05,n,4),t.tube([h,2.4,1.3],[h,Fe-1.1,-1.05],.05,.05,n,4),t.box(h-.12,Fe-.9,-1.2,h+.12,Fe-.62,1.2,n,"fblrtd");for(let d of[-1,1])t.tube([h,Fe-.15,d*1.12],[h,Fe+.5,d*1.12],.03,.03,n,4),t.box(h-.09,Fe+.42,d*1.12-.09,h+.09,Fe+.62,d*1.12+.09,On(3.2,[1,.62,.26]),"fblrt");if(u%2===0){let d=h/c;this.bulbs.push([i+(o-i)*d,Fe+.2,r+(l-r)*d])}}}});for(let[i,r]of this.stops){t.frame();let a=Fe-.15;t.box(i-2.9,a-.2,r-3.3,i+2.9,a,r-1.25,Al,"fblrtd");for(let o of[-2.6,2.6])t.tube([i+o,0,r-3],[i+o,a,r-3],.12,.12,n,7),t.tube([i+o,a,r-3],[i+o,a+2.7,r-3],.07,.06,n,6);t.quad([i-3.1,a+2.5,r-1.1],[i+3.1,a+2.5,r-1.1],[i+3.1,a+2.95,r-3.5],[i-3.1,a+2.95,r-3.5],[0,.98,.18],sr),t.quad([i+3.1,a+2.46,r-1.1],[i-3.1,a+2.46,r-1.1],[i-3.1,a+2.9,r-3.5],[i+3.1,a+2.9,r-3.5],[0,-.98,-.18],$n),t.box(i-3.1,a+2.3,r-1.16,i+3.1,a+2.55,r-1.04,$n);for(let o of[-1.8,0,1.8])t.box(i+o-.3,a+2.2,r-2.2,i+o+.3,a+2.3,r-2,On(2.4),"fblrd");for(let o=0;o<11;o++)t.box(i+2.9+o*.34,a-.2-(o+1)*(a/11.6),r-3.2,i+3.3+o*.34,a-(o+1)*(a/11.6),r-2.1,{...Tt,tint:[.36,.4,.42]},"fblrt")}this.fixed(t)}tram(){let t=new ae,e=3.3,n=1;t.box(-e,.25,-n,e,1.05,n,sr,"fblr"),t.box(-e-.02,1,-n-.03,e+.02,1.1,n+.03,$n),t.box(-e,.62,-n-.02,e,.68,n+.02,{...$n,tint:[1.1,.7,.3]}),t.box(-e,1.1,-n+.04,e,1.92,n-.04,On(1.5),"fblr");for(let i=0;i<=8;i++)for(let r of[-1,1])t.box(-e+i*e/4-.06,1.1,r>0?n-.06:-n,-e+i*e/4+.06,1.94,r>0?n:-n+.06,sr);t.box(-e-.08,1.92,-n-.06,e+.08,2.08,n+.06,$n,"fblrtd"),t.box(-e+.5,2.08,-n*.62,e-.5,2.34,n*.62,{...sr,tint:[.24,.5,.44]});for(let i of[-1,1])t.box(i*e-(i<0?.3:0),.3,-n*.7,i*e+(i>0?.3:0),1,n*.7,sr,"fblrt"),t.box(i*(e+.3)-.03,.6,-.16,i*(e+.3)+.03,.86,.16,On(5,[1,.86,.56]),"lr"),t.tube([i*2.1,.2,-n*.8],[i*2.1,.2,n*.8],.22,.22,Tt,9);return t.tube([0,2.3,0],[-.9,3,0],.03,.03,Tt,4),t.tube([-.9,3,0],[0,3.6,0],.03,.03,Tt,4),t.geometry()}bus(){let t=new ae,e=3.2,n=1.05,i={layer:z.tin,tint:[1,.2,.16],metal:.2,rough:.55,scale:.25,glow:.3};t.box(-e,.4,-n,e,1.3,n,i,"fblrt"),t.box(-e,1.3,-n+.03,e-.1,2.15,n-.03,On(1.3),"fblr"),t.box(-e-.03,1.22,-n-.03,e+.03,1.33,n+.03,$n);for(let r=0;r<=6;r++)for(let a of[-1,1])t.box(-e+r*e/3-.07,1.3,a>0?n-.05:-n,-e+r*e/3+.07,2.18,a>0?n:-n+.05,i);t.box(-e-.04,2.15,-n-.04,e+.04,2.5,n+.04,i,"fblrtd");for(let[r,a]of[[-2,-n],[-2,n],[2,-n],[2,n]])t.tube([r,.42,a-.12],[r,.42,a+.12],.42,.42,{layer:z.tar,tint:[.3,.3,.34]},14,!0);for(let r of[-.7,.7])t.box(e-.01,.62,r-.15,e+.05,.86,r+.15,On(6,[1,.86,.6]),"r"),t.box(-e-.05,.62,r-.12,-e+.01,.8,r+.12,On(3,[1,.08,.04]),"l");return t.geometry()}boat(){let t=new ae,e={layer:z.tin,tint:[.14,.34,.62],metal:.1,rough:.6,scale:.3,glow:.3},n=10,i=[],r=[];for(let a=0;a<=n;a++){let o=a/n,l=-3.8+o*8,c=1.45*Math.pow(Math.sin(Math.min(1,.28+o*.72)*Math.PI/1.02*(o>.5,1)),.55)*(o>.86?(1-o)/.14*.86+.06:1);i.push([l,.75+o*o*.5,c]),r.push([l*.92,-.3,c*.7])}for(let a=0;a<n;a++)for(let o of[1,-1]){let l=[r[a][0],r[a][1],r[a][2]*o],c=[r[a+1][0],r[a+1][1],r[a+1][2]*o],h=[i[a+1][0],i[a+1][1],i[a+1][2]*o],u=[i[a][0],i[a][1],i[a][2]*o];o>0?t.quad(l,c,h,u,[0,.3,.95],e):t.quad(c,l,u,h,[0,.3,-.95],e);let d=p=>[p[0],p[1]+.16,p[2]];o>0?t.quad(u,h,d(h),d(u),[0,0,1],$n):t.quad(h,u,d(u),d(h),[0,0,-1],$n)}for(let a=0;a<n;a++)t.quad([i[a][0],i[a][1],i[a][2]],[i[a+1][0],i[a+1][1],i[a+1][2]],[i[a+1][0],i[a+1][1],-i[a+1][2]],[i[a][0],i[a][1],-i[a][2]],[0,1,0],Al);t.quad([i[0][0],i[0][1],-i[0][2]],[r[0][0],r[0][1],-r[0][2]],[r[0][0],r[0][1],r[0][2]],[i[0][0],i[0][1],i[0][2]],[-1,0,0],e),t.box(-2.6,.8,-.95,1.2,1.2,.95,$n),t.box(-2.55,1.2,-.9,1.15,1.9,.9,On(1.7),"fblr");for(let a=0;a<=6;a++)for(let o of[-1,1])t.box(-2.6+a*.63-.05,1.2,o*.92-.05,-2.6+a*.63+.05,1.92,o*.92+.05,$n);t.box(-2.75,1.9,-1.08,1.35,2.02,1.08,{...e,tint:[.5,.16,.14]},"fblrtd"),t.box(-.2,2.02,-.6,1,2.75,.6,$n),t.box(.98,2.3,-.5,1.02,2.66,.5,On(1.5),"lr"),t.box(-.3,2.75,-.7,1.1,2.85,.7,{...e,tint:[.5,.16,.14]},"fblrtd"),t.tube([-1.3,2.02,0],[-1.4,3.2,0],.27,.24,{...e,tint:[.7,.3,.14]},10),t.tube([-1.4,3.2,0],[-1.42,3.4,0],.25,.25,Tt,10,!0),t.tube([2.4,1.2,0],[2.4,3.6,0],.04,.03,Tt,5);for(let a=1;a<9;a++){let o=a/9;t.box(2.4-o*5.6-.05,3.5-Math.sin(o*3.14)*.5-.05,-.05,2.4-o*5.6+.05,3.5-Math.sin(o*3.14)*.5+.05,.05,On(3.5),"fblrtd")}return t.box(3.7,1.45,-.1,3.9,1.65,.1,On(6,[1,.9,.7]),"fblrt"),t.geometry()}bridge(t,e){let n=(t+.5)*Me,i=this.street.at(e),r=this.street.deep(e),a=r/2+.06,o=new ae,l={...Tt,tint:[.42,.5,.52]};for(let u=0;u<9;u++)o.box(-2.2,-.08,u*a/9,2.2,.06,(u+.92)*a/9,{...Al,tint:[.6+u%3*.06,.5,.44]},"fblrtd");for(let u of[-2.25,2.25]){o.box(u-.1,-.5,0,u+.1,.12,a,l,"fblrtd");for(let d of[.62,1.1])o.tube([u,d,.1],[u,d,a],.05,.05,l,5);for(let d=0;d<4;d++)o.tube([u,.1,.2+d*(a-.3)/3],[u,1.12,.2+d*(a-.3)/3],.05,.05,l,5)}let c=o.geometry();for(let u of[0,1]){let d=new Pt(c,this.solid);d.userData.built=!0,d.userData.caster=!1,d.position.set(n,0,u?i+r+.03:i-.03),d.rotation.order="YXZ",d.rotation.y=u?Math.PI:0,this.group.add(d),this.leaves.push(d)}let h=new ae;for(let u of[-2.75,2.75])for(let d of[i-.35,i+r+.35])h.box(n+u-.28,0,d-.28,n+u+.28,2,d+.28,{layer:z.brick,tint:[.7,.6,.66],scale:.4}),h.box(n+u-.36,2,d-.36,n+u+.36,2.16,d+.36,{layer:z.sidewalk,tint:[.6,.56,.6],scale:.4},"fblrtd"),h.box(n+u-.13,2.16,d-.13,n+u+.13,2.5,d+.13,On(3,[1,.3,.12]),"fblrt");this.fixed(h)}plane(t){return 15+(1-t/this.street.length)*46}skyline(t){let e=this.street,n=t.stroke(tt.HOOKS+tt.RACK),i=d=>{let p=(n[d*2]*Math.min(t.wide-3,18)+t.wide/2)*Me,f=e.at((.5-n[d*2+1])*(t.tall-3)+1.5);return new C(p,this.plane(f),f)},r=new qs(Array.from({length:64},(d,p)=>i(p))),a=new Dr(r,420,.62,10),o=a.attributes.position.count,l=new Float32Array(o);for(let d=0;d<o;d++)l[d]=a.attributes.uv.getX(d);a.setAttribute("aAlong",new It(l,1)),this.sign=new Pt(a,new Vt({glslVersion:$t,uniforms:{...this.shared,uGas:{value:new C(...rn(t.stamps[0].gas))},uCharge:{value:new Float32Array(12)},uAll:{value:0},uReach:{value:0},uMorning:{value:0}},vertexShader:"in float aAlong; out vec3 vP, vN; out float vA; void main() { vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; vA = aAlong; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:"precision highp float;"+ye+Ie+Ze+ir+"in vec3 vP, vN; in float vA; out vec4 o; uniform vec3 uGas; uniform float uCharge[12], uAll, uReach, uClip, uMorning; void main() { if (uClip > .5 && vP.y < .02) discard; vec3 n = normalize(vN), v = normalize(cameraPosition - vP), rgb = vec3(.02); float k = vA * 11., f = smoothstep(.96, 1., uCharge[int(k + .5)]); float on = uAll * smoothstep(uReach, uReach - .012, vA) * step(.0001, uReach), tip = on * smoothstep(uReach - .05, uReach, vA) * step(uReach, .999); vec3 c = tube(n, v, uGas, max(f * .16 * step(uReach, .0), on), rgb); c *= 1. + on * .8 + tip * 1.6; c += (1. - on) * uMorning * (vec3(.42, .36, .36) + uGas * .10) * (.35 + .65 * pow(1. - max(dot(n, v), 0.), 1.5) + .25 * max(n.y, 0.)); o = vec4(c, 1.); }"})),this.sign.userData.built=!0,this.sign.userData.caster=!1,this.group.add(this.sign);let c=new ae,h={...Tt,tint:[.46,.48,.56]},u={layer:z.plaster,tint:[1,.22,.12],glow:3};this.supports=Array.from({length:t.pylon_count},(d,p)=>{let[f,x]=this.spot(Number(t.pylons[p])),m=i(Math.round(p*63/11)),g=m.y+2.2,S=Math.round(g/3.2),y=T=>1.7-.9*T/g;c.frame();for(let[T,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.tube([m.x+T*y(0),0,m.z-1.6+M*y(0)],[m.x+T*y(g),g,m.z-1.6+M*y(g)],.12,.08,h,5);for(let T=0;T<S;T++){let M=T*g/S,v=(T+1)*g/S,E=y(M),P=y(v),R=m.z-1.6;for(let D of[-1,1])c.tube([m.x-E,M,R+D*E],[m.x+P,v,R+D*P],.045,.045,h,3),c.tube([m.x+E,M,R+D*E],[m.x-P,v,R+D*P],.045,.045,h,3),c.tube([m.x-P,v,R+D*P],[m.x+P,v,R+D*P],.05,.05,h,3),c.tube([m.x+D*E,M,R-E],[m.x+D*P,v,R+P],.045,.045,h,3)}c.box(m.x-.16,g,m.z-1.76,m.x+.16,g+.34,m.z-1.44,u,"fblrt");for(let T of[-1,1])c.tube([m.x+T*.5,m.y,m.z-1],[m.x+T*.5,m.y,m.z-.3],.08,.08,h,4);c.box(f-.55,0,x-.4,f+.55,1.5,x+.4,{...sr,glow:.12},"fblrt"),c.box(f-.14,1.5,x-.14,f+.14,1.95,x+.14,u,"fblrt");let _=null;for(let T=0;T<=8;T++){let M=T/8,v=[f+(m.x-f)*M,1.5+(m.y*.45-1.5)*M-Math.sin(M*Math.PI)*2.2,x+(m.z-1.6-x)*M];_&&c.tube(_,v,.05,.05,h,3),_=v}return{x:m.x,y:m.y,z:m.z}}),this.fixed(c,!1)}update(t,e,n,i){let r=this.street,a=t.wide*Me,o=this.stops.length>1?t.has(tt.TRAM_TWO)?2:1:0,l=this.stops.length;this.cars.forEach((c,h)=>{if(c.visible=h<o,!c.visible)return;let u=t.tram[h],d=Math.min(l-1,Math.floor(u)),p=this.stops[d],f=this.stops[(d+1)%l],x=Rl(u-d),m=p[0]+(f[0]-p[0])*x,g=p[1]+(f[1]-p[1])*x,S=Math.atan2(-(f[1]-p[1]),f[0]-p[0]),y=S-c.rotation.y;y-=Math.round(y/Math.PI)*Math.PI,c.rotation.y+=y*(1-Math.exp(-e*3.5)),c.position.set(m,Fe-.02+Math.sin(i*9+h)*.008,g),n.add(m,Fe+1.2,g,13,5,3.1,1.3,2)});for(let[c,h]of this.stops)n.add(c,Fe+1.6,h-1.5,8,3.4,2,.8,1.5);if(this.stops.length>1)for(let[c,h,u]of this.bulbs)n.add(c,h,u,9,1.5,.85,.34,2);if(this.leaves.length){let c=t.bridge_lift;this.lift+=(c-this.lift)*Math.min(1,e*6);for(let h of this.leaves)h.rotation.x=-this.lift*this.lift*(3-2*this.lift)*1.12}if(this.canal!==null&&t.mode!==1){let c=(t.has(tt.FAR_SHORE)?20:40)-t.ferry,h=this.ferry,u=null;t.ferry_load&&c<tt.FERRY_PASS+1.5?u=-5+Rl(c/(tt.FERRY_PASS+1.5))*(a+40):t.ferry<9&&(u=-40+Rl(1-t.ferry/9)*35),h.visible=u!==null,u!==null&&(h.position.set(u,-.85+Math.sin(i*1.4)*.06,this.canal),h.rotation.set(Math.sin(i*1.1)*.03,0,Math.sin(i*.9)*.012),n.add(u-.5,1.6,this.canal,10,3.2,1.9,.8,1.5),n.add(u+4,1,this.canal,9,2,1.7,1.2,1))}else t.mode===1&&(this.ferry.visible=!1);if(this.busAt>=0){this.busAt+=e;let c=this.busAt,[h,u,d]=this.busGate,p=this.coach,f=1.9;p.visible=c<11;let x,m,g;if(c<3)x=-26+(1-Math.pow(1-c/3,2))*23,m=f,g=0;else if(c<5.4)x=-3,m=f,g=0;else if(c<7.6){let S=Rl((c-5.4)/2.2)*Math.PI;x=-3+Math.sin(S)*f*1.4,m=Math.cos(S)*f,g=S}else{let S=(c-7.6)/3.4;x=-3-S*S*26,m=-f,g=Math.PI}p.position.set(h+x*d,0,u+m),p.rotation.y=d>0?g:Math.PI-g,p.visible?n.add(p.position.x+Math.cos(p.rotation.y)*4.5,1,p.position.z-Math.sin(p.rotation.y)*4.5,8,4,3.2,2,1):this.busAt=-1}if(this.sign){let c=this.sign.material.uniforms,h=c.uGas.value;for(let u=0;u<t.pylon_count;u++){let d=c.uCharge.value[u]=t.pylon_charge[u]/tt.PYLON_FILL,p=this.supports[u],f=Math.max(d>=1&&!this.glow?.1:0,(this.glow??0)>u/11?this.glow*1.5:0);f&&n.add(p.x,Math.min(16,p.y*.5),p.z,26,h.x*6*f,h.y*6*f,h.z*6*f,6)}}}callBus(t,e){let n=Number(e.gates[t]),i=n%Ki,r=i<e.wide/2?1:-1;i!==0&&i!==e.wide-1||(this.busGate=[r>0?0:e.wide*Me,this.street.at(Math.floor(n/Ki)+.5),r],this.busAt=0)}};var vs={layer:z.leather,tint:[.3,.46,.34],scale:.6,rough:1},Pl={layer:z.plaster,tint:[.8,.56,.42],scale:.3},bh={layer:z.wood,tint:[.95,.46,.2],scale:.8,rough:.5},rr={layer:z.leather,tint:[.14,.12,.16],scale:.6},Il=class{constructor(t){this.group=new ie,this.group.visible=!1;let e=qi(t),n=o=>{let l=new Pt(o.geometry(),e);return l.userData.caster=!1,this.group.add(l),l},i=new ae;i.box(-.62,0,-.4,.62,.34,.4,{layer:z.wood,tint:[.72,.52,.38],scale:.7}),i.box(-.75,0,.75,.35,.13,1.2,rr),i.box(-.7,.131,.8,.3,.14,1.15,{layer:z.leather,tint:[.75,.12,.22],scale:.6},"t"),i.quad([-.75,.13,.75],[.35,.13,.75],[.35,.52,.6],[-.75,.52,.6],[0,.3,.95],{layer:z.leather,tint:[.6,.1,.18],scale:.6});for(let o=0;o<9;o++){let l=-.6+o*37%80/100,c=.86+o*53%24/100;i.tube([l,.14,c],[l,.155,c],.045,.045,{layer:z.tin,tint:[1,.75,.3],metal:.8,glow:.5},8,!0)}i.tube([1.05,0,.1],[1.05,1.5,.1],.035,.03,Tt,6),i.box(.93,1.42,-.02,1.17,1.74,.22,{layer:z.plaster,tint:[1,.66,.3],glow:4},"fblr"),i.box(.89,1.74,-.06,1.21,1.8,.26,Tt,"fblrtd"),n(i);let r=this.body=new ae;for(let o of[-1,1])r.tube([o*.13,.34,0],[o*.12,1.15,0],.1,.13,rr,8),r.box(o*.13-.08,.34,-.08,o*.13+.08,.44,.2,rr);r.tube([0,.92,0],[0,1.3,0],.33,.25,vs,12),r.tube([0,1.3,0],[0,1.8,0],.25,.25,vs,12),r.tube([0,1.8,0],[0,1.93,0],.25,.09,vs,12),r.tube([0,1.9,0],[0,1.98,0],.13,.13,{layer:z.leather,tint:[1,.66,.2],scale:.5},10),r.tube([.03,1.96,.02],[.03,2.08,.02],.1,.16,Pl,12),r.tube([.03,2.08,.02],[.03,2.24,.02],.16,.15,Pl,12),r.tube([.03,2.2,.02],[.03,2.24,.02],.3,.3,rr,14,!0),r.tube([.03,2.24,.02],[.03,2.42,.02],.17,.15,rr,14,!0),r.tube([-.1,1.83,.18],[-.34,1.8,.3],.1,.13,bh,10,!0),r.tube([-.34,1.8,.3],[-.46,1.79,.36],.13,.1,bh,10,!0),r.tube([-.44,1.8,.36],[-.84,1.8,.56],.025,.02,rr,6),r.tube([-.24,1.72,.02],[-.52,1.52,.26],.085,.07,vs,7),r.tube([-.52,1.52,.26],[-.76,1.76,.5],.07,.05,vs,7),r.tube([-.76,1.74,.5],[-.78,1.84,.54],.055,.04,Pl,7,!0),this.player=n(r);let a=new ae;a.tube([0,0,0],[.2,-.16,.22],.085,.07,vs,7),a.tube([.2,-.16,.22],[-.02,.02,.42],.07,.05,vs,7),a.tube([-.02,.02,.42],[-.06,.04,.46],.05,.04,Pl,7,!0),a.tube([-.04,.06,.45],[-.72,.12,.34],.012,.01,bh,5),this.arm=n(a),this.arm.position.set(.25,1.74,.02),this.group.scale.setScalar(1.14),this.time=0}update(t,e,n){if(this.group.visible=t.busker>0&&t.mode!==1&&t.call("habit",tt.BUSKERS)===1,!this.group.visible)return;this.time+=n;let i=t.busker-1;if(this.at!==i||this.street!==e.plan){this.at=i,this.street=e.plan;let c=e.street.shops.find(d=>t.hooks[d.h].tile===i),h=(i%tt.W+.5)*Me,u=e.street.at(Math.floor(i/tt.W)+.5);c?c.post?this.group.position.set(c.x+1.7,.15,c.z+.1):c.face?this.group.position.set(c.x+(c.face===1?1.2:-1.2),.15,c.z+2.3):this.group.position.set(c.x+2.35,.15,c.z+1.5):this.group.position.set(h,.02,u),this.group.rotation.y=c?.face===1?.5:c?.face===2?-.5:-.12,e.glitter(this.group.position.x,1.6,this.group.position.z,[1,.7,.35],24)}let r=Math.min(1,t.listening/8),a=this.time*(3.6+r);this.arm.rotation.set(0,Math.sin(a)*.34,Math.sin(a*.5)*.08),this.player.rotation.z=Math.sin(a*.5)*.045,this.player.position.y=Math.abs(Math.sin(a*.5))*.03*r;let o=this.group.position,l=1+r*.8;e.engine.field.add(o.x+1.1,1.8,o.z+.5,10,6.5*l,3.9*l,1.5*l,1.6),t.listening&&Math.random()<n*3*r&&e.sparks.add({x:o.x-.4,y:2.3,z:o.z+.4,vx:(Math.random()-.5)*.7,vy:1.1,vz:0,rgb:[2,1.5,.5],size:.05,life:1.3,g:.3})}};var Eh=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),Ri=(s,t,e)=>(e=Eh((e-s)/(t-s)),e*e*(3-2*e)),Ll=tt.DAWN_LENGTH,wh=[1.6,10.5],ta=[36,62],gf=["uSunColor","uSkyUp","uSkyDown","uFogColor"],ax={uSunColor:[3.3,1.95,1.08],uSkyUp:[.6,.64,.86],uSkyDown:[.4,.3,.29],uFogColor:[.5,.4,.46]},vf=15,ox=`
in vec3 vP; out vec4 o; uniform float uDay, uSign, uClip; uniform vec3 uGas;
uniform vec3 uEast;
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
float ridge(float az, float k, float seed) { return vnoise(vec2(az * k, seed)) * .6 + vnoise(vec2(az * k * 2.7, seed + 3.)) * .28 + vnoise(vec2(az * k * 9., seed + 5.)) * .09 + vnoise(vec2(az * k * 31., seed + 7.)) * .03; }
void main() {
  vec3 d = normalize(vP - cameraPosition); if (uClip > .5) d.y = abs(d.y);
  float az = atan(d.x, -d.z), up = max(d.y, 0.), toSun = max(dot(d, normalize(vec3(uEast.x, uEast.y - (1. - uDay) * .22, uEast.z))), 0.), side = max(dot(normalize(vec2(d.x, d.z)), normalize(uEast.xz)), 0.);
  vec3 night = mix(vec3(.095, .046, .135), vec3(.020, .017, .062), smoothstep(0., .5, up));
  vec3 low = mix(vec3(.62, .40, .50), vec3(1.65, .80, .34), pow(side, 3.)), mid = mix(vec3(.46, .46, .66), vec3(1.0, .68, .52), pow(side, 4.));
  vec3 day = mix(mix(low, mid, smoothstep(0., .20, up)), vec3(.17, .27, .52), smoothstep(.10, .62, up));
  vec3 c = mix(night, day, uDay);
  // Stars, for as long as it is dark.
  vec2 g = vec2(az * 60., up * 90.), i = floor(g); float s = hash21(i + 2.);
  c += vec3(.8, .85, 1.) * step(.972, s) * smoothstep(.16, .02, length(fract(g) - .5 - (vec2(hash21(i), hash21(i + 9.)) - .5) * .6)) * smoothstep(.08, .3, up) * (1. - uDay) * (.4 + .6 * hash21(i + 5.));
  // Cloud, lit from beneath: by the sign at night, by the sun in the morning.
  vec2 q = d.xz / (up + .13); float w = uTime * .012, f = fbm(q * vec2(.55, 1.15) + vec2(w, 3.)), f2 = fbm(q * vec2(.55, 1.15) + vec2(w + .10, 3.16));
  float cover = smoothstep(.44, .74, f) * smoothstep(.02, .14, up), under = clamp((f - f2) * 5. + .45, 0., 1.);
  float near = exp(-az * az * 2.6) * exp(-up * up * 7.);
  vec3 dark = vec3(.050, .034, .085) + uGas * near * uSign * (.16 + .30 * under), warm = mix(vec3(.50, .40, .50), mix(vec3(1.3, .58, .42), vec3(2.1, 1.05, .42), side), under);
  c = mix(c, mix(dark, warm, uDay), cover * mix(.85, .72, uDay));
  c += uGas * near * uSign * .045;
  // The sun itself, and the air around it.
  c += uDay * (vec3(9., 5.6, 2.6) * smoothstep(.99972, .99982, toSun) + vec3(1.5, .72, .26) * pow(toSun, 60.) * .8 + vec3(.9, .42, .2) * pow(toSun, 9.) * .35);
  // Hills across the back of the city, one behind another, with somebody still up here and there.
  for (int k = 0; k < 3; k++) {
    float fk = float(k), h = (.150 - fk * .034) * (.45 + ridge(az + fk * 1.7, 2.1 + fk * .8, fk * 9. + 1.)) + .012;
    if (d.y < h) {
      float in_ = clamp((h - d.y) / h, 0., 1.);
      vec3 nightHill = mix(vec3(.050, .030, .088), vec3(.030, .017, .052), fk * .5) + uGas * near * uSign * .05 * (1. - in_), dayHill = mix(mix(vec3(.46, .36, .46), vec3(.95, .55, .38), side * .8), mix(vec3(.24, .19, .27), vec3(.46, .28, .24), side * .7), fk * .5);
      c = mix(mix(nightHill, dayHill, uDay), mix(vec3(.085, .040, .115), vec3(.80, .52, .44), uDay), in_ * .55);
      vec2 r = vec2(az * (190. + fk * 40.), d.y * (330. + fk * 60.)), e = floor(r), b = abs(fract(r) - .5); float lit = hash21(e + fk * 31.);
      float busy = smoothstep(.35, .75, vnoise(e * .11 + fk * 5.));
      c += vec3(1.5, .72, .24) * step(1. - .20 * busy, lit) * step(b.x, .22) * step(b.y, .28) * smoothstep(.02, .10, in_) * (.35 + lit * lit) * (1. - uDay * .85) * (.55 + fk * .25);
    }
  }
  o = vec4(c, 1.);
}`,Nl=class{constructor(t){this.shared=t,this.group=new ie,this.group.visible=!1,this.uniforms={...t,uDay:{value:0},uSign:{value:0},uGas:{value:new C(2,.3,.7)},uEast:{value:new C(.46,.19,-.86).normalize()}},this.dome=new Pt(new us(400,48,24),new Vt({glslVersion:$t,side:Ye,depthWrite:!1,uniforms:this.uniforms,vertexShader:"out vec3 vP; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"precision highp float;"+ye+Ze+ox})),this.dome.frustumCulled=!1,this.dome.renderOrder=-5,this.group.add(this.dome),this.day=0,this.running=!1,this.rung=new Float32Array(vf)}build(t,e){this.world=e,this.running=!1,this.day=0,this.group.visible=!1,this.off=-1,this.moved=!1;for(let r of this.group.children)r.userData.built&&r.geometry.dispose();if(this.group.clear(),this.group.add(this.dome),this.boats=[],this.crowd=[],!t.pylon_count)return;this.night=Object.fromEntries(gf.map(r=>[r,this.shared[r].value.clone()])),this.nightSun=this.shared.uSunDir.value.clone(),this.nightLean=e.engine.final.uniforms.uLean.value.clone(),this.sunDir=this.uniforms.uEast.value;let n=t.wide*Me,i=e.street.length;this.cx=n/2,this.quay=i,this.shore=i+78,this.shoreline(),this.fleet()}shoreline(){let t=new ae,e=this.shore,n=this.cx,i={layer:z.brick,tint:[.7,.6,.66],scale:.4},r={layer:z.sidewalk,tint:[.72,.64,.7],scale:.3},a={layer:z.tar,tint:[.5,.46,.5],metal:.6},o={layer:z.wood,tint:[.62,.46,.4],scale:.5};t.box(n-90,-2,e-.6,n+90,2,e+.5,i,"fbt"),t.box(n-90,2,e-.75,n+90,2.22,e+.65,r,"fbt"),t.box(n-90,-2,e+.5,n+90,1.3,e+40,r,"t");for(let u of[-1,1]){t.box(n+u*15-1.4,.1,e-13,n+u*15+1.4,.3,e-.6,o,"fblrt");for(let d=0;d<5;d++)for(let p of[-1.3,1.3])t.tube([n+u*15+p,-1.6,e-1.5-d*2.7],[n+u*15+p,.85,e-1.5-d*2.7],.14,.12,o,7,!0)}this.lanterns=[];let l=(u,d,p)=>{t.tube([u,d<0?.3:2.2,e+d],[u,p,e+d],.07,.05,a,6),t.box(u-.17,p-.55,e+d-.17,u+.17,p-.05,e+d+.17,{layer:z.plaster,tint:[1,.58,.22],glow:11},"fblr"),t.box(u-.22,p-.05,e+d-.22,u+.22,p+.06,e+d+.22,a,"fblrt"),this.lanterns.push([u,p,e+d])};for(let u=-5;u<=5;u++)u&&l(n+u*7.5,.1,5.2);for(let u of[-1,1])l(n+u*13.8,-12.6,3.2);for(let u=-5;u<5;u++)for(let d=1;d<9;d++){let p=d/9,f=n+(u+p)*7.5,x=5.2-Math.sin(p*Math.PI)*.8;t.box(f-.06,x-.06,e+.04,f+.06,x+.06,e+.16,{layer:z.plaster,tint:[1,.66,.3],glow:8},"fblrtd")}let c=new Pt(t.geometry(),this.world.traffic.solid);c.userData.built=!0,this.group.add(c);let h=u=>Math.abs(Math.sin(u*91.7)*4375.5)%1;for(let u=0;u<62;u++){let d=h(u),p=u%3;this.crowd.push([n+(d-.5)*74+(h(u+50)-.5)*2,e+(p===0?1.2:p===1?2.2:3.4)+h(u+9)*.5,1.3,Math.PI+(h(u+3)-.5)*.7,h(u+7)])}for(let u=0;u<18;u++)this.crowd.push([n+(u%2?1:-1)*(2.2+h(u+80)*15),e+13+h(u+90)*8,1.3,Math.PI+(h(u+95)-.5)*.5,h(u+99)]);this.morning=[];for(let u=0;u<38;u++){let d=n-38+u%19*4.1+h(u)*2,p=this.quay+1.5+(u>18?1.1:0)+h(u+60)*.5,f=3+u%2;for(let x=0;x<f;x++){let m=x/f*6.283+h(u+5)*6;this.morning.push([d+Math.sin(m)*.8,p+Math.cos(m)*.55,.02,x===0?h(u)-.5:m+Math.PI+(h(u*7+x)-.5)*.8,h(u*11+x)])}}for(let u of[-1,1])for(let d=0;d<5;d++)this.crowd.push([n+u*15+(h(d+20+u)-.5)*1.8,e-4-d*1.8,.3,Math.PI+(h(d+30)-.5)*.9,h(d+40+u)])}fleet(){let t=this.world.traffic;for(let e=0;e<vf;e++){let n=new Pt(t.boatParts,t.solid);n.visible=!1,this.group.add(n);let i=Math.abs(Math.sin(e*37.3)*999)%1;this.boats.push({m:n,x:(e%5-2)*21+(i-.5)*15,start:13+e*2.5+i*2,pace:2.2+i*.9,r:i,ring:9})}}get holding(){return this.running&&!this.free}get far(){return this.running&&this.t>15&&this.t<ta[1]+1}ring(t,e){if(!this.far)return-1;let n=-1,i=60;if(this.boats.forEach((r,a)=>{if(!r.m.visible)return;if(t===void 0){r.ring>1.2&&(n<0||r.ring>this.boats[n].ring)&&(n=a);return}let[o,l]=this.world.screen(r.m.position.x,1.5,r.m.position.z),c=Math.hypot(t-o,e-l);c<i&&(i=c,n=a)}),n>=0){let r=this.boats[n],a=r.m.position;r.ring=0,this.world.sparks.burst(a.x,3.4,a.z,26,[2.2,1.5,.6],4,{size:.12,streak:.05,g:-3,life:1.1})}return n}path(t){let e=this.cx,n=this.quay,i=this.shore,r=t?1:0;return[[0,null],[5.5,[e-26,25+r*8,n+52+r*40],[e-8,33,n*.45]],[11,[e-14,17,n+78+r*50],[e-2,31,n*.45]],[21,[e-4,4.4+r*.8,i+11+r*17],[e,18+r*9,n*.45]],[36,[e+2,4.3+r*.8,i+10.4+r*17],[e+1,18+r*9,n*.45]],[50,[e+5,4.8+r*.8,i+9+r*17],[e+3,18.5+r*8,n*.45]],[61,[e+1,11,n+42+r*22],[e+6,14,n*.5]],[Ll-3,[e-5,5.6+r*2,n+23+r*22],[e+4,8.4+r*3,n-20]],[Ll+999,[e-5,5.6+r*2,n+23+r*22],[e+4,8.4+r*3,n-20]]]}camera(t,e){let n=this.t,i=t.camera,r=i.aspect<1,a=this.path(r);if(this.from??={eye:t.eye.clone(),at:t.at.clone()},a[0]=[0,this.from.eye.toArray(),this.from.at.toArray()],t.calm){let o=n<11?a[2]:n<61?a[4]:a[7];t.eye.set(...o[1]),t.at.set(...o[2]),this.fade=Math.max(1-Math.abs(n-.4)/.7,1-Math.abs(n-11)/.7,1-Math.abs(n-61)/.7)}else{this.fade=0;let o=0;for(;o<a.length-2&&n>=a[o+1][0];)o++;let l=a[Math.max(0,o-1)],c=a[o],h=a[o+1],u=a[Math.min(a.length-1,o+2)],d=h[0]-c[0],p=Eh((n-c[0])/d),f=(x,m)=>{let g=o?(h[x][m]-l[x][m])/(h[0]-l[0])*d:0,S=u===h?0:(u[x][m]-c[x][m])/(u[0]-c[0])*d,y=p*p,_=y*p;return(2*_-3*y+1)*c[x][m]+(_-2*y+p)*g+(3*y-2*_)*h[x][m]+(_-y)*S};t.eye.set(f(1,0),f(1,1),f(1,2)),t.at.set(f(2,0),f(2,1),f(2,2))}t.lens=r?34+40*Ri(0,10,n)-16*Ri(54,70,n):34+7*Ri(0,8,n)}begin(t){if(this.running=!0,this.from=null,this.fade=0,this.free=!1,t)return this.release();this.world.camera.special=(e,n)=>this.camera(e,n)}release(){this.free=!0,this.fade=0,this.world.camera.special=null,this.world.camera.lens=34}end(){this.running&&(this.running=!1,this.world.camera.special=null,this.world.camera.lens=34,this.group.visible=!1,this.world.rain.mesh.visible=!0,this.shared.uSunHaze.value.setRGB(0,0,0))}update(t,e,n){let i=this.world;if(!(t.pylon_count>0&&(t.mode===1||t.mode===2&&t.district===7))){this.running&&this.end();return}this.running||this.begin(t.mode===2),this.t=t.mode===1?t.dawn:Ll,t.mode===2&&(this.off=Math.max(0,this.off)+e);let a=this.t,o=Ri(wh[0],wh[1],a),l=this.day=Ri(ta[0],ta[1],a),c=t.mode===2?this.lit?1-Ri(0,1.8,this.off):0:1,h=i.engine,u=this.shared;t.mode===1&&(this.lit=!0);let d=o*c*(1-l);this.group.visible=!0,this.dome.position.copy(h.camera.position),this.uniforms.uDay.value=l,this.uniforms.uSign.value=o*c*(1-l*.75);let p=Ri(44,ta[1]+4,a),f=1-Ri(30,43,a),x=a>43.5;x!==this.up&&(this.up=x,u.uSunDir.value.copy(x?this.sunDir:this.nightSun),h.castShadow(new C(this.cx,0,this.quay/2),Math.hypot(this.cx*2,this.quay)*.55));for(let S of gf){let y=u[S].value,_=this.night[S],T=ax[S];S==="uSunColor"?y.setRGB(...x?T.map(M=>M*p):[_.r*f,_.g*f,_.b*f]):(y.setRGB(_.r+(T[0]-_.r)*l,_.g+(T[1]-_.g)*l,_.b+(T[2]-_.b)*l),S==="uSkyUp"&&y.setRGB(y.r+this.uniforms.uGas.value.x*d*.05,y.g+this.uniforms.uGas.value.y*d*.05,y.b+this.uniforms.uGas.value.z*d*.05))}if(this.settled=this.free?Math.min(1,(this.settled??1)+e*.4):0,this.settled)for(let[S,y]of[["uSkyUp",[1.12,.8,.62]],["uSkyDown",[.56,.36,.3]],["uFogColor",[.62,.42,.36]]])u[S].value.lerp(cx.setRGB(...y),this.settled*l);h.final.uniforms.uLean.value.copy(this.nightLean).lerp(lx,l),h.final.uniforms.uFade.value=Eh(this.fade),u.uSunHaze.value.setRGB(.72*p,.36*p,.16*p),u.uFogDensity.value=.0026-l*4e-4,h.fog.uniforms.uThick.value=.014*(1-l*.85),h.exposure=1.5-l*.42,u.uRain.value+=((1-Ri(8,24,a))*.25-u.uRain.value)*Math.min(1,e*1.5),u.uAwake.value=1;let m=i.traffic.sign.material.uniforms,g=m.uGas.value;this.uniforms.uGas.value.copy(g),m.uMorning.value=l,m.uReach.value=a<wh[0]?0:o,m.uAll.value=c*(1-l*.35),i.traffic.glow=o*c*(1-l*.8),i.rain.mesh.visible=a<24;for(let S of this.boats){let y=a-S.start;if(S.m.visible=y>0&&a<Ll+1,S.ring+=e,!S.m.visible)continue;let _=Math.min(y*S.pace,this.shore-this.quay-9-S.r*9),T=this.shore-6-_,M=S.ring<1.5?Math.sin(S.ring*11)*.1*(1.5-S.ring):0;S.m.position.set(this.cx+S.x*(1-_/260)+Math.sin(y*.25+S.r*9)*.8,-.85+Math.sin(i.time*1.3+S.r*20)*.07,T),S.m.rotation.set(Math.sin(i.time*1.1+S.r*9)*.035+M,Math.PI/2+(S.r-.5)*.5,Math.sin(i.time*.8+S.r*5)*.015)}i.folk.extras=a>58?this.morning:a>10?this.crowd:null,i.folk.dry=l>.25||a>12&&a<ta[1],i.folk.morning=l,n.dim=1-l*.82}},lx=new C(1,1,1),cx=new Ut;var mi=tt.W,Hl=()=>{let s=new hn;return s.setAttribute("position",new It(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]),s},Zi=(s,t,e,n)=>{let i=new Ve(new Float32Array(e*n),n);return i.setUsage(Kn),s.setAttribute(t,i),i},Dl=class{constructor(t,e){let n=Hl(),i=new Float32Array(e*4);for(let r=0;r<e*4;r++)i[r]=Math.random();n.setAttribute("aSeed",new Ve(i,4)),n.instanceCount=e,this.mesh=new Pt(n,new Vt({glslVersion:$t,transparent:!0,depthWrite:!1,blending:li,uniforms:{...t,uCentre:{value:new C},uSpan:{value:40}},vertexShader:"precision highp float;"+Ie+`in vec4 aSeed; uniform vec3 uCentre; uniform float uSpan, uTime, uRain; out vec2 vU; out vec3 vC;
        void main() { float on = step(aSeed.w, .12 + uRain); vec3 p; p.xz = uCentre.xz + (fract(aSeed.xy + uCentre.xz / uSpan * -1.) - .5) * uSpan; float fall = fract(aSeed.z - uTime * (1.25 + aSeed.w * .4)); p.y = fall * 17.; p.x += p.y * .06;
          vec3 rgb, dir; readField(p, rgb, dir); vC = rgb * .16 + vec3(.040, .042, .065); vec3 side = normalize(cross(vec3(.06, 1., 0.), cameraPosition - p));
          float far = distance(cameraPosition, p); vec3 w = p + side * position.x * (.0035 + far * .00042) + vec3(.06, 1., 0.) * position.y * (.42 + aSeed.w * .3); vU = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); gl_Position.z += (1. - on) * 1e6; }`,fragmentShader:"in vec2 vU; in vec3 vC; out vec4 o; void main() { o = vec4(vC * (1. - abs(vU.y)) * (1. - abs(vU.x)) * 1.5, 1.); }"})),this.mesh.frustumCulled=!1}update(t,e){this.mesh.material.uniforms.uCentre.value.copy(t),this.mesh.material.uniforms.uSpan.value=Math.max(12,Math.min(95,e*1.25))}},Ul=class{constructor(t,e=420){this.max=e,this.list=[];let n=this.g=Hl();this.where=Zi(n,"aWhere",e,4),this.what=Zi(n,"aWhat",e,4),this.go=Zi(n,"aGo",e,4),this.mesh=new Pt(n,new Vt({glslVersion:$t,transparent:!0,depthWrite:!1,blending:li,uniforms:t,vertexShader:"in vec4 aWhere, aWhat, aGo; out vec2 vU; out vec4 vC; flat out float vK; void main() { vec3 p = aWhere.xyz; vec3 up = aGo.xyz * aGo.w; vec3 e = normalize(cameraPosition - p); vec3 a = length(up) > .001 ? up : vec3(0., aWhere.w, 0.); vec3 s = normalize(cross(a, e)) * aWhere.w; if (length(up) <= .001) a = normalize(cross(e, s)) * aWhere.w; vU = position.xy; vC = aWhat; vK = length(up); gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.x + a * position.y, 1.); }",fragmentShader:"in vec2 vU; in vec4 vC; flat in float vK; out vec4 o; void main() { float r = length(vU); float a = vC.a > 1.5 ? smoothstep(1., .8, r) * (.55 + .45 * smoothstep(.62, .74, r)) : smoothstep(1., 0., r); o = vec4(vC.rgb * a * a, 1.); }"})),this.mesh.frustumCulled=!1}add(t){this.list.length>=this.max&&this.list.shift(),this.list.push({life:1,age:0,g:-6,drag:.5,size:.03,streak:0,coin:0,...t})}burst(t,e,n,i,r,a=2.4,o={}){for(let l=0;l<i;l++){let c=Math.random()*6.28,h=Math.random()*1.6-.3,u=a*(.4+Math.random());this.add({x:t,y:e,z:n,vx:Math.cos(c)*Math.cos(h)*u,vy:Math.sin(h)*u+a*.4,vz:Math.sin(c)*Math.cos(h)*u,rgb:r,life:.35+Math.random()*.5,streak:.025,...o})}}update(t){let e=0;this.list=this.list.filter(n=>(n.age+=t)<n.life);for(let n of this.list){n.vy+=n.g*t;let i=Math.exp(-t*n.drag);n.vx*=i,n.vy*=i,n.vz*=i,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.y<.05&&n.g<0&&(n.y=.05,n.vy*=-.35);let r=1-n.age/n.life,a=Math.min(1,r*2.2);this.where.setXYZW(e,n.x,n.y,n.z,n.size),this.what.setXYZW(e,n.rgb[0]*a,n.rgb[1]*a,n.rgb[2]*a,n.coin?2:1),this.go.setXYZW(e,n.vx,n.vy,n.vz,n.streak),e++}this.g.instanceCount=e;for(let n of[this.where,this.what,this.go])n.needsUpdate=!0}},Fl=class{constructor(t){let e=this.g=Hl(),n=tt.HOOKS+4;this.where=Zi(e,"aWhere",n,4),this.what=Zi(e,"aWhat",n,4),this.mesh=new Pt(e,new Vt({glslVersion:$t,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTime:t.uTime},vertexShader:"in vec4 aWhere, aWhat; out vec2 vU; out vec4 vC; void main() { vU = position.xy; vC = aWhat; vec4 v = viewMatrix * vec4(aWhere.xyz, 1.); v.xy += position.xy * aWhere.w; gl_Position = projectionMatrix * v; }",fragmentShader:`in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime; void main() { float r = length(vU), a = atan(vU.y, vU.x), k = vC.a, w = fwidth(r) * 1.4, ring = 0., fill = 0.;
        if (k < 1.5) { ring = smoothstep(w, 0., abs(r - .62)) * step(.42, abs(fract(a * 1.9098593 + uTime * .08) - .5) + .18); fill = smoothstep(.62, .0, r) * .10; }         // free
        else if (k < 2.5) { float p = fract(uTime * .6); ring = smoothstep(w * 1.6, 0., abs(r - .62)) + smoothstep(w * 2., 0., abs(r - .62 - p * .34)) * (1. - p); fill = smoothstep(.62, 0., r) * .22; } // the best of them
        else { float c = abs(abs(fract(a / 1.5708) - .5) - .0); ring = smoothstep(w * 1.8, 0., abs(r - .78)) * step(.24, c); fill = smoothstep(.12, .0, abs(r - .7)) * .08; }              // chosen
        o = vec4(vC.rgb, clamp(ring + fill, 0., 1.)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20}begin(){this.n=0}put(t,e,n,i,r,a){let o=this.n++;this.where.setXYZW(o,t,e,n,i),this.what.setXYZW(o,...r,a)}end(t){this.g.instanceCount=t>.5?0:this.n,this.where.needsUpdate=this.what.needsUpdate=!0}},Ol=class{constructor(t){let n=this.g=new hn,i=[],r=[];for(let a=0;a<=28;a++)if(i.push(a/28,-1,0,a/28,1,0),a<28){let o=a*2;r.push(o,o+1,o+2,o+1,o+3,o+2)}n.setAttribute("position",new It(new Float32Array(i),3)),n.setIndex(r),this.from=Zi(n,"aFrom",tt.HOOKS+1,4),this.to=Zi(n,"aTo",tt.HOOKS+1,4),this.tint=Zi(n,"aTint",tt.HOOKS+1,4),this.mesh=new Pt(n,new Vt({glslVersion:$t,transparent:!0,depthWrite:!1,side:we,uniforms:{uTime:t.uTime,uShow:{value:1}},vertexShader:"in vec4 aFrom, aTo, aTint; out vec2 vU; out vec4 vC; uniform float uShow; vec3 at(float t) { vec3 m = (aFrom.xyz + aTo.xyz) * .5; m.y = min(aFrom.y, aTo.y) - 1.2 + max(aFrom.y, aTo.y) * .25; m.y = max(m.y, 3.4); return mix(mix(aFrom.xyz, m, t), mix(m, aTo.xyz, t), t); } void main() { float t = position.x; vec3 p = at(t), d = at(min(1., t + .02)) - at(max(0., t - .02)); vec3 s = normalize(cross(d, cameraPosition - p)); float w = mix(.035, .10, uShow); vU = position.xy; vC = aTint; gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.y * w, 1.); }",fragmentShader:"in vec2 vU; in vec4 vC; out vec4 o; uniform float uTime, uShow; void main() { float d = abs(vU.y), p = fract(vU.x * 1. - vC.a); float swell = smoothstep(.30, .0, min(p, 1. - p)); float arrow = smoothstep(.2, .0, abs(fract(vU.x * 5. - uTime * .5) - .5 + d * .25)) * uShow; o = vec4(vC.rgb * (.35 + swell * 1.8 + arrow * 1.2), (1. - d * d) * mix(.45, .95, max(uShow, swell))); }"})),this.mesh.frustumCulled=!1}update(t,e,n,i){let r=0,a=!n||n.length>1,o=c=>e.shops.find(h=>h.h===c)?.sign,l=(c,h,u,d)=>{this.from.setXYZW(r,...c,0),this.to.setXYZW(r,...h,0);let p=rn(u);this.tint.setXYZW(r,...p.map(f=>.15+f),d),r++};for(let c=0;c<t.hook_count;c++){let h=t.signs[c].link;t.signs[c].on&&h&&(!n||n.length<2||n.includes(c))&&l(o(c),o(h-1),t.signs[h-1].gas,t.pulse%1)}i&&l(o(i[0]),o(i[1]),t.signs[i[1]].gas,t.pulse%1),this.g.instanceCount=r,this.mesh.material.uniforms.uShow.value+=((a?1:0)-this.mesh.material.uniforms.uShow.value)*.12;for(let c of[this.from,this.to,this.tint])c.needsUpdate=!0}},Bl=class{constructor(t){this.ground=t.uniforms,this.data=new Uint8Array(mi*tt.H*4),this.texture=new gn(this.data,mi,tt.H,Ae,Pe),this.texture.magFilter=this.texture.minFilter=ue,this.ground.uPaths.value=this.texture,this.goal=0,this.key=""}show(t,e,n,i){if(e===null){this.goal=0;return}this.goal=1;let r=rn(i);this.ground.uPathTint.value.set(...r);let a=`${e} ${n.toFixed(1)} ${t.district} ${t.mode}`;if(a===this.key)return;this.key=a;let o=this.data,l=e*mi*tt.H,c=t.steps;for(let h=0;h<mi*tt.H;h++){let u=c[l+h],d=u<250;o[h*4]=d?Math.min(255,u*8):0,o[h*4+1]=d&&u<=n?255*(.35+.65*(1-u/(n+1))):0}for(let h=0;h<mi*tt.H;h++)if(c[l+h]>=250){let u=0,d=0;for(let p of[h-1,h+1,h-mi,h+mi])p>=0&&p<mi*tt.H&&c[l+p]<250&&(d+=c[l+p],u++);o[h*4]=u?Math.min(255,d/u*8):0,u&&(o[h*4+1]=Math.max(...[h-1,h+1,h-mi,h+mi].map(p=>c[l+p]<250?o[p*4+1]:0))*.8)}this.texture.needsUpdate=!0}update(t){let e=this.ground.uPathOn;e.value+=(this.goal-e.value)*Math.min(1,t*8)}},kl=class{constructor(t,e){let n=this.g=Hl();n.setAttribute("aSpot",e.spot),n.setAttribute("aKind",e.kind),n.setAttribute("aMood",e.mood),this.folk=e,this.mesh=new Pt(n,new Vt({glslVersion:$t,transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`in vec4 aSpot, aKind, aMood; out vec2 vU; flat out float vW; flat out vec3 vC; const vec3 C[3] = vec3[3](${yh.map(i=>`vec3(${i.join(",")})`)}); void main() { vU = position.xy; vW = aKind.y; vC = C[int(aKind.y)]; vec4 v = viewMatrix * vec4(aSpot.x, 3.45 + aMood.w, aSpot.y, 1.); v.xy += position.xy * .52; gl_Position = projectionMatrix * v; }`,fragmentShader:`in vec2 vU; flat in float vW; flat in vec3 vC; out vec4 o; void main() { vec2 p = vU * 1.25; float d; if (vW < .5) { d = max(length(p - vec2(0., .25)) - .75, p.y - .25); d = min(d, max(abs(p.x + p.y * .3 - .35) - .07, abs(p.y - .5) - .35)); } else if (vW < 1.5) { float a = atan(p.x, p.y), k = 6.2832 / 5.; a = mod(a + k * .5, k) - k * .5; vec2 q = length(p) * vec2(sin(abs(a)), cos(a)); vec2 e = vec2(.18, .25) - vec2(0., .85); d = (e.y * (q.x) - e.x * (q.y - .85)) / length(e); } else { d = max(length(p) - .8, .62 - length(p - vec2(.38, .18))); }
        float w = fwidth(d); float a = smoothstep(w, -w, d - .12); float i = smoothstep(w, -w, d); o = vec4(mix(vec3(.02, .01, .03), vC * 1.3 + .12, i), a * .95); }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}update(){this.g.instanceCount=this.folk.count}};var Gl=class s{static async load(t,e,n,i=()=>{}){let r=new dl(t,qd[n]),a=await Xd(e+"tex/",n==="low"?512:1024,n==="high"?8:4);i(.6),r.shared.uAlbedo.value=a.albedo,r.shared.uNormal.value=a.normal;let o=await El.load(r.shared,e+"dot.bin");return i(.9),new s(r,o)}constructor(t,e){let n=t.shared;this.engine=t,this.bench=e,this.street=new _l(n),this.signs=new yl(n),this.folk=new Ml(n,t.tier.folkDetail),this.rain=new Dl(n,t.tier.rain),this.sparks=new Ul(n),this.markers=new Fl(n),this.wires=new Ol(n),this.reach=new Bl(this.street.ground),this.wishes=new kl(n,this.folk),this.camera=new Tl(t.camera),this.traffic=new Cl(n),this.busker=new Il(n),this.finale=new Nl(n),this.time=0,this.kick=new Float32Array(tt.HOOKS),this.look={layers:1,big:1,hide:-1,wake:(i,r)=>this.wake(i,r),chase:null},this.steady=!1,t.scene.add(this.traffic.group,this.street.group,this.signs.group,this.folk.group,this.busker.group,e.group,this.finale.group,this.rain.mesh,this.sparks.mesh,this.wires.mesh,this.markers.mesh,this.wishes.mesh),t.mirrorHidden.push(this.folk.shade,this.rain.mesh,this.markers.mesh,this.wires.mesh,this.sparks.mesh,this.wishes.mesh,e.group),this.view={near:1,ghost:!0,done:0,aim:null,look:null,pose:""},this.fly=null}build(t){this.engine.field.fit(this.street.build(t)),this.traffic.build(t,this.street),this.engine.mirrorHidden=this.engine.mirrorHidden.filter(e=>e!==this.floor),this.floor=this.street.floorMesh,this.engine.mirrorHidden.push(this.floor),this.bench.place(this.street.shopX,this.street.roofY,this.street.shopZ),this.finale.end(),this.camera.fit(this.street,this.bench),this.engine.exposure=1.5,this.engine.field.dim=1,this.engine.final.uniforms.uFade.value=0,this.folk.extras=null,this.folk.dry=!1,this.folk.morning=0,this.engine.shared.uSunDir.value.set(-.4,.8,.3).normalize(),this.engine.shared.uSunColor.value.setRGB(.2,.19,.36),this.traffic.glow=0,this.engine.final.uniforms.uLean.value.set(...ef(this.engine.shared,t)),this.engine.castShadow(new C(t.wide*Me/2,0,this.street.length/2),Math.hypot(t.wide*Me,this.street.length)*.55),this.finale.build(t,this),this.signs.syncStrokes(t),this.kick.fill(9),this.reach.key="",this.plan=`${t.district} ${t.mode} ${t.plan_number}`}wake(t){let e=this.kick[t];return e>1.5||this.steady?Math.min(1,e*2):e<.28?Math.sin(e/.28*Math.PI)*.55:e<.5?.06:e<.85?.06+Math.sin((e-.5)/.35*Math.PI)*.75:Math.min(1,.15+(e-.85)*1.6)}strike(t){this.kick[t]=0}coin(t,e,n,i){for(let r=0;r<(i?3:1);r++)this.sparks.add({x:t+(Math.random()-.5)*.8,y:e,z:n,vx:(Math.random()-.5)*1.6,vy:3.4+Math.random(),vz:.8,rgb:i?[2.2,1.7,.6]:[1.9,1.1,.4],size:.13,coin:1,life:.85,g:-9})}glitter(t,e,n,i,r){this.sparks.burst(t,e,n,r,i.map(a=>.3+a*2),5,{size:.05,streak:.035,life:.5+Math.random()*.5,g:-7})}star(t,e,n){this.sparks.burst(t,e,n,9,[2,1.6,.7],2.6,{size:.05,streak:.02,g:-2,life:.7})}burst(t,e){let n=this.spot(t);n&&this.glitter(...n.sign,rn(e),40)}puff(t,e){let n=this.spot(t);n&&this.sparks.burst(...n.sign,24,e,2.6,{size:.04,streak:.03})}lease(t,e){this.street.lease(e,t.hooks[e].kind===tt.BOARD)}spot(t){return this.street.shops.find(e=>e.h===t)}carry(t,e,n,i){let r=this.spot(e),a=this.bench.world(0,0),o=new C(...r.sign);this.fly={slot:t,hook:e,gas:n,t:0,a,b:o,scale:r.size??(r.post?2.1:r.theatre?3.4:2.9),done:i},this.look.hide=e}screen(t,e,n){let i=new C(t,e,n).project(this.engine.camera);return[(i.x+1)/2*this.width,(1-i.y)/2*this.height,i.z]}ray(t,e){let n=new Or;return this.engine.camera.updateMatrixWorld(),n.setFromCamera(new yt(t/this.width*2-1,1-e/this.height*2),this.engine.camera),n.ray}hookAt(t,e,n,i=34){let r=-1,a=1e9;for(let o of this.street.shops){let[l,c,h]=this.screen(...o.sign);if(h>1)continue;let[,u]=this.screen(o.sign[0],o.sign[1]+1.4,o.sign[2]),[d,p]=this.screen(o.x,1.2,o.z+.4),f=Math.max(i,Math.abs(c-u)*1.05),x=Math.min(Math.hypot(t-l,e-c),o.post?1e9:Math.hypot(t-d,e-p)*1.15);x<f&&x<a&&(a=x,r=o.h)}return r}resize(t,e,n){this.width=t,this.height=e,this.engine.resize(t,e,n)}update(t,e){this.time+=e,this.dt=e;let n=this.engine,i=n.field,r=this.camera,a=this.view;n.shared.uTime.value=this.time,this.finale.running||(n.shared.uRain.value+=(Math.max(.1,t.rain)-n.shared.uRain.value)*Math.min(1,e));for(let u=0;u<tt.HOOKS;u++)this.kick[u]+=e;let o=this.street.shops.filter(u=>!u.post).length||1,l=t.mode===1?1:.04+.9*Math.min(1,t.opened/o);this.finale.running||(n.shared.uAwake.value+=(l-n.shared.uAwake.value)*Math.min(1,e*.8)),r.update(e,this.width,this.height),a.near=r.mix,i.begin(),this.look.layers=t.has(ar.TRIPLE)?3:t.has(ar.DOUBLE)?2:1,this.look.big=t.build===1&&t.charter[0]===1n?1.7:1,this.look.chase=t.has(ar.RELAY)?(u,d)=>{if(!d.signs[u].link&&!hx(d,u))return 1;let f=this.order(d,u);return this.steady?1:.72+.38*Math.max(0,Math.cos((d.pulse*.8-f*.22)*Math.PI*2))}:null,this.signs.begin(),this.signs.update(t,this.street,i,this.look),this.waiting(t,i),this.extra&&i.add(...this.extra),this.street.update(t,e,i,t.has(ar.TABLES)),this.traffic.update(t,e,i,this.time),this.street.beams.update(this.time),this.folk.update(t,this.street,e,i),this.busker.update(t,this,e),n.haze(t.mode===1?0:t.fog),this.finale.update(t,e,i),this.wires.mesh.visible=this.markers.mesh.visible=!this.finale.holding,this.wishes.update(),(t.bending||t.dots!==this.dots||a.tube)&&this.bench.readTube(t),this.dots=t.dots,this.bench.update(t,e,a,i),this.sparks.update(e),this.reach.update(e);let c=r.at,h=r.eye.distanceTo(r.at);this.rain.update(c,h),n.render()}waiting(t,e){let n=this.bench.group.position;for(let r=0;r<tt.RACK;r++){let a=t.rack[r];!a.on||this.fly&&this.fly.slot===r||this.view.slot===r||this.signs.put(tt.HOOKS+r,n.x-3.55+r%4*.68,n.y+1.72-Math.floor(r/4)*.72,n.z-1.33,.55,a.gas,0,1,0,.28)}let i=this.fly;if(i){i.t+=this.dt/1.75;let r=Math.min(1,i.t),a=r*r*r*(r*(r*6-15)+10),o=this.width<this.height,l=Math.sin(Math.min(1,r*1.25)**.6*Math.PI),c=Math.sin(r*Math.PI),h=rn(i.gas),u=l*(o?.72:1.25),d=i.a.x+(i.b.x-i.a.x)*a+u,p=i.a.y+(i.b.y-i.a.y)*a+l*(o?1.35:1)+c*a*2,f=i.a.z+(i.b.z-i.a.z)*a+c*.5;this.signs.put(i.row??tt.HOOKS+i.slot,d,p,f,.85+(i.scale*this.look.big-.85)*a,i.gas,.35*(1-a),1,Math.sin(r*Math.PI)*-.5,.3+.7*a),e.add(d,p,f,10,h[0]*5,h[1]*5,h[2]*5,2),r>=1&&(this.fly=null,this.look.hide=-1,i.done?.())}if(this.sketch){let r=this.sketch,a=rn(r.gas),o=r.lit*14;this.signs.put(r.row,r.x,r.y,r.z,r.scale,r.gas,r.lit,1),e.add(r.x,r.y,r.z+.9,14,a[0]*o,a[1]*o,a[2]*o,3)}this.signs.finish()}order(t,e){return this.chain(t,e).indexOf(e)}chain(t,e){let n=a=>{for(let o=0;o<t.hook_count;o++)if(t.signs[o].on&&t.signs[o].link===a+1)return o;return-1},i=e;for(let a=0;a<tt.HOOKS;a++){let o=n(i);if(o<0||o===e)break;i=o}let r=[i];for(let a=t.signs[i].link-1;a>=0&&!r.includes(a)&&t.signs[a].on;a=t.signs[a].link-1)r.push(a);return r}heads(t){let e=[],n=new Set;for(let i=0;i<t.hook_count;i++)if(t.signs[i].on&&t.signs[i].link&&!n.has(i)){let r=this.chain(t,i);r.forEach(a=>n.add(a)),e.some(a=>a.h===r[0])||e.push({h:r[0],n:r.length})}return e}glitterAt(t){let e=this.spot(t);e&&this.glitter(e.x,2.6,e.z+1,[1,.75,.4],40)}},hx=(s,t)=>{for(let e=0;e<s.hook_count;e++)if(s.signs[e].on&&s.signs[e].link===t+1)return!0;return!1},ar=Object.fromEntries(qh.map((s,t)=>[s.key,t]));var pb=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,mb=typeof matchMedia=="function"&&matchMedia("(prefers-contrast: more)").matches;function xf(s){let t=matchMedia("(pointer: coarse)").matches,e=navigator.hardwareConcurrency??4,n=s?.getExtension("WEBGL_debug_renderer_info"),i=n?String(s.getParameter(n.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software/i.test(i)?"low":t?e>=6?"medium":"low":/apple m\d|apple gpu|nvidia|radeon rx|geforce|arc\(/i.test(i)?"high":e>=8?"medium":"low"}var _f=["Fish","Moon","Star","Bowl","Heart","Wave","Bird","Shoe","Cup","Cat","Flower","Umbrella","Key","Bolt","Spiral","Crown","House","Note","Arrow","Boat","Glass","Eye","Butterfly","Ring"];var ea={owl:"The Night Owl",dot:"Dot",mum:"Mum\u2019s tape",abel:"Abel, noodles",ines:"In\xE9s, dance hall",maud:"Maud, tea room",rep:"Halcyon Outdoor",skip:"The ferry"};var na={start:["owl","Twenty past nine on Harrow Street. This is the Night Owl, talking to nobody. Same as every night for eleven years."],lit:["owl","Hold on. Is that a light?"],under:["owl","There\u2019s somebody under it. There\u2019s somebody out."],open:["abel","I only came down to see what the noise was. Suppose I could put some water on."],h1:["dot","It was Mum\u2019s shop. I\u2019m only here to empty it. I\u2019ll just use up the glass first."],gold:["ines","Gold? Oh, I know what gold\u2019s for. Mind the floor. It hasn\u2019t been danced on since I was thirty."],h2:["owl","They\u2019re fed, and they\u2019re dancing. Would somebody give those poor people somewhere to sit down?"],calm:["maud","I\u2019ve had the same kettle on for eleven years, dear. It\u2019s about ready."],h3:["owl","That\u2019s one whole side of the street. There\u2019s enough light in this booth to see my hands."],h4:["owl","A full night. Supper, a dance, and a sit down. I\u2019d forgotten people did all three."],h5:["owl","Harrow Street is open. I\u2019d like to say that again. Harrow Street is open."],tape1:["mum","Dot. If you\u2019re hearing this, you\u2019ve found the good torch. The glass goes where your hand goes. So mind where your hand goes."],a1:["owl","It\u2019s raining on Lantern Arcade. I only mention it because there\u2019s somebody there to get wet."],a2:["dot","I put a note in the window saying I was closed. They can read it now. That\u2019s the trouble."],a3:["abel","My nephew\u2019s taking the corner unit. He can\u2019t cook. You\u2019d better hang him something good."],a4:["owl","You can hear them from up here. Eleven years I\u2019ve been playing records to cover the quiet."],a5:["dot","There\u2019s a dark bit two streets over. Just that bit. Then I\u2019ll pack."],b1:["owl","Somebody\u2019s turned up with a fiddle. Eleven years in the case. Find them a corner, would you?"],b2:["maud","I came out for milk, dear. I\u2019ve been standing here an hour. I\u2019d forgotten the second verse."],tape2:["mum","Never bend for the building, love. Bend for whoever is walking past it with their head down."],t1:["owl","Theatre Mile. The last show here was called off for lack of a second person."],t2:["ines","Give them one light to follow, and they\u2019ll follow it. Give them five in a row, and they\u2019ll run."],t3:["owl","I watched one lad make seven stops tonight. Seven. I had to have a lie down."],t4:["dot","The meter\u2019s wrong. I\u2019ve hung twice as many signs, and it says there\u2019s more left than when I started."],t5:["owl","Curtain\u2019s up. House is full. Somebody\u2019s selling oranges."],f1:["maud","Do you want them in and out, dear, or do you want them to stay? You can\u2019t have both in one room."],f2:["abel","No chairs. In, soup, out. My mother would have had something to say about it. Mostly how much money it makes."],tape3:["mum","Thirty years I\u2019ve been up a ladder on these streets. Folk think I put the lights up. I only ever pointed them out."],c1:["owl","The trams are running. Nobody\u2019s paid them in eleven years. They say they were just waiting for a fare."],c2:["maud","That\u2019s my sister, getting off at the cross. She lives four streets away. I haven\u2019t seen her since the lights went."],c3:["dot","I told the buyer I needed another week."],c4:["owl","It\u2019s quarter to two in the morning and there\u2019s a queue. I\u2019ve missed queues."],c5:["dot","I told the buyer no."],g1:["ines","They\u2019re walking in a line already. All it wants is somebody at the front. Let me."],g2:["owl","A parade. Right past my window. I waved. Somebody waved back."],tape4:["mum","The first one you ever bent is over my bed. It\u2019s terrible. I say goodnight to it."],d1:["skip","Harrow side, this is the ferry. We saw a light. We\u2019d stopped looking, to be honest with you."],d2:["owl","That\u2019s the far shore, on the radio. They\u2019ve a radio. All this time, they\u2019ve had a radio."],d3:["skip","Forty aboard, and they\u2019ve all got their good coats on. Where do you want them?"],d4:["dot","Every boat that lands, there\u2019s more in the grid. That isn\u2019t how a grid works."],d5:["owl","The Docks are open. It smells of fish and somebody\u2019s perfume. Best night of my life, and I\u2019m stuck in a box."],k1:["skip","Fog\u2019s down. We can see the yellow ones from out here. The rest might as well be off."],k2:["dot","Mum had one gold sign on every corner. I thought she just liked gold."],tape5:["mum","Your gran used to say a street\u2019s like a stove. You don\u2019t ask who lit it. You just keep putting something on."],p1:["rep","Halcyon Outdoor is delighted to be lighting your community. Please remain where you are."],p2:["owl","It is very bright, that billboard. But nobody under it is talking."],p3:["rep","We have noticed a decline in dwell time. Kindly stop giving people somewhere else to go."],p4:["abel","I stood in front of that white thing for an hour. Couldn\u2019t tell you what it was selling. Then I smelled my own soup."],p5:["rep","Halcyon Outdoor is withdrawing from this area. Our boards have no power left. We do not know where it went."],l1:["rep","Halcyon Outdoor will be pleased to rent any corner that nobody is using. Our staff will be watching the quiet ones."],l2:["maud","The billboard people wanted my window. I told them it was taken, dear. All six tables."],tape6:["mum","They\u2019ll tell you the lights went out and the people went home. I was there, Dot. I was up the ladder. It was the other way about."],r1:["owl","This is Cinder Row, where the old grid comes up out of the ground. Mind the lamps."],r2:["owl","I\u2019ve got the old meter book here. The needle didn\u2019t drop the night the power failed. It dropped the winter everyone stayed in."],r3:["dot","So we\u2019re not using it up."],r4:["owl","They\u2019re making it, Dot. With their feet. They always were. Nothing broke. We just stopped going out."],r5:["dot","Then I know how big to build the next one."],s1:["owl","There\u2019s a fuse board behind the machine hall. Three circuits, and only ever enough for one. Choose, and they\u2019ll follow it."],s2:["ines","The whole street went dark except the gold. So we danced. What else would you do?"],tape7:["mum","You\u2019ll want to stop when it\u2019s good enough. Don\u2019t. Stop when it\u2019s light out."],w1:["dot","It\u2019s the first thing I bent. The one from the first night. I\u2019m going to put it over the whole city."],w2:["skip","We can see the frame from here. The whole shore\u2019s out on the wall with blankets."],w3:["ines","You need them standing under it? Give me a drum and ten minutes."],w4:["owl","I would like somebody to come and fetch me. I haven\u2019t been outside in eleven years. I\u2019d like to see it."],w5:["dot","That\u2019s all of it. Everybody\u2019s out. Somebody get the Owl a coat."],sky:["owl","Oh. Oh, look at that. It\u2019s got a wobble in it. It\u2019s perfect."],boats:["skip","Far shore, to anyone listening. We\u2019re coming over. All of us."],dawn:["owl","That\u2019s the sun. And they\u2019re all still here."],off:["dot","Go on, then. We don\u2019t need it now."],end:["owl","This was the Night Owl. I\u2019m going out."],n1:["owl","There\u2019s always another dark street. Pick a number."],n2:["owl","That\u2019s that one lit. They\u2019ll be talking about it all morning."],storm:["owl","Bit of weather coming in. Wipe your signs."],sag:["owl","The grid\u2019s going down. Keep them walking."],away:["owl","You\u2019re back. I kept an eye on things. I\u2019ve had practice."]};var Th=[3,4,5,2],yf=65,xs=1.9,ux=1.7,dx=1.1,zl=class s{static async open(t,e,n){let i=document.createElement("canvas").getContext("webgl2");if(!i)throw new Error("No WebGL2");let r=new URLSearchParams(location.search).get("tier")??xf(i);i.getExtension("WEBGL_lose_context")?.loseContext();let[a,o]=await Promise.all([la.load(fetch(e+"game.wasm")),Gl.load(t,e,r)]);return new s(t,a,o,n)}constructor(t,e,n,i){this.canvas=t,this.city=e,this.world=n,this.tell=i,e.call("new",5);for(let r of["GOLD_GAS","ARGON_GAS","HANDBILLS","WORD","OIL"])e.tools[ar[r]]=1n;e.coins=1e12,n.build(e),n.camera.mix=n.camera.goal=0,n.camera.lens=34,n.engine.camera.near=6.4,n.engine.camera.updateProjectionMatrix(),this.at=0,this.x=n.spot(Th[0]).x,this.state="dark",this.gas=0,this.t=0,this.look=[0,0],this.still=matchMedia("(prefers-reduced-motion: reduce)").matches,n.steady=this.still,n.camera.calm=this.still,n.camera.special=(r,a)=>this.stand(r,a),this.resize(),this.serial=e.serial}get hook(){return Th[this.at]}resize(t){t&&(this.area=t);let e=this.canvas.getBoundingClientRect();this.world.resize(e.width,e.height,Math.min(2,devicePixelRatio||1))}stand(t,e){let n=this.world.spot(this.hook),i=this.world.width<this.world.height*.95,r=this.still?1:1-Math.exp(-e*1.6);this.x+=(n.x-this.x)*r,this.look[0]+=((this.lean??0)-this.look[0])*Math.min(1,e*2);let a=i?0:-3.1,o=i?15.5:14.2;t.lens=i?40:34,t.eye.set(this.x+a+this.look[0]*.5,2.5,n.z+o),t.at.set(this.x+a,i?2.75:3.3,n.z)}onWall(t,e){let n=this.world.ray(t,e),i=this.world.spot(this.hook).sign[2]+1.2,r=(i-n.origin.z)/n.direction.z;return[n.origin.x+n.direction.x*r,n.origin.y+n.direction.y*r,i]}room(){let[t,e,n,i]=this.area,[r,a,o]=this.onWall(t,e),[l,c]=this.onWall(t+n,e+i);return{x:(r+l)/2,y:(a+c)/2,z:o,size:Math.max((l-r)/(2*ux),(a-c)/(2*dx))*xs}}inGlass(t,e){let[n,i]=this.onWall(t,e),r=this.bed;return[(n-r.x)/r.size*xs,(i-r.y)/r.size*xs]}begin(t,e){this.state==="bending"||this.state==="catching"||(this.state==="lit"&&this.next(),this.bed=this.room(),this.start(...this.inGlass(t,e)),this.how="hand")}start(t,e){this.city.call("bend_start",t,e),this.state="bending",this.t=0,this.tell("bending")}move(t,e){this.state==="bending"&&this.how==="hand"&&this.city.call("bend_aim",...this.inGlass(t,e))}guide(t){this.state==="lit"&&this.next(),this.state==="dark"&&(this.bed=this.home(),this.how="guide",this.shape=t,this.along=0,this.city.call("guide_aim",t,0,0),this.state="bending",this.t=0,this.tell("bending"))}home(){let t=this.world.spot(this.hook),[e,n,i]=t.sign;return{x:e,y:n,z:i,size:t.size??2.9}}next(){this.at=(this.at+1)%Th.length,this.state="dark",this.t=0,this.world.sketch=null}end(){if(this.state!=="bending")return;let t=this.city,e=t.call("bend_clean"),n=this.points(),i=t.call("seal",this.gas,this.how==="guide"?this.shape+1:0);if(!i)return this.state="dark",this.world.sketch=null,t.dots=0,this.tell("short");let r=t.rack[i-1];this.from=n,this.to=[...t.stroke(tt.HOOKS+i-1)],this.name=r.shape?_f[r.shape-1]:"",this.clean=e,this.shapeOf=r.shape-1,t.call("hang",i-1,this.hook),this.world.look.hide=this.hook,this.state="catching",this.t=0,t.dots=0,this.tell("sealed",{stroke:this.to,name:this.name,clean:e,gas:this.gas})}fill(t){this.gas=t;let e=this.city;this.state==="lit"&&(e.call("refill",this.hook,t),this.world.strike(this.hook),this.tell("gas",{gas:t,stroke:this.to}))}points(){let t=this.city,e=t.dots,n=[];for(let i=0;i<64;i++){let r=i/63*(e-1),a=Math.floor(r),o=Math.min(e-1,a+1),l=r-a;n.push((t.raw_x[a]*(1-l)+t.raw_x[o]*l)/xs,(t.raw_y[a]*(1-l)+t.raw_y[o]*l)/xs)}return n}lay(t,e,n,i){let r=this.world.signs.strokes;r.image.data.set(t,yf*128),r.needsUpdate=!0,this.world.sketch={row:yf,x:i.x,y:i.y,z:i.z,scale:i.size,gas:n,lit:e}}update(t){let e=this.city,n=this.world;if(this.t+=t,this.state==="bending"){this.how==="guide"&&(this.along+=t/2.6,e.call("guide_aim",this.shape,Math.min(1,this.along),0));let i=e.call("bend_step",Math.min(.05,t));e.dots>2&&this.lay(this.points(),.45+.3*e.heat,4,this.bed);let r=this.bed;Math.random()<t*30&&n.sparks.burst(r.x+e.tip_x/xs*r.size,r.y+e.tip_y/xs*r.size,r.z+.25,2,[2,1,.35],1.6,{size:.02,streak:.03,life:.4}),(!i||this.along>1.05)&&(this.along=0,this.end())}else if(this.state==="catching"){let i=Math.min(1,this.t/.55),r=i*i*(3-2*i),a=this.t-.75,o=this.still?Math.max(0,Math.min(1,a*2)):a<0?.04:a<.22?Math.sin(a/.22*Math.PI)*.5:a<.42?.05:a<.68?.05+Math.sin((a-.42)/.26*Math.PI)*.7:Math.min(1,.2+(a-.68)*3),l=this.bed,c=this.home(),h={};for(let u in l)h[u]=l[u]+(c[u]-l[u])*r;this.lay(this.from.map((u,d)=>u+(this.to[d]-u)*r),o,this.gas,h),a>1&&(n.signs.syncStrokes(e),n.sketch=null,n.look.hide=-1,e.signs[this.hook].lit=1,n.kick[this.hook]=9,n.burst(this.hook,this.gas),this.state="lit",this.t=0,this.tell("lit",{stroke:this.to,name:this.name,shape:this.shapeOf,clean:this.clean,gas:this.gas,n:this.at}))}for(let i=t;i>1e-6;i-=1/30)e.tick(Math.min(i,1/30));for(e.serial-this.serial>64&&(this.serial=e.serial-64);this.serial<e.serial;this.serial++){let i=e.signals[this.serial%64],r=i.which<100?n.spot(i.which):null;if(i.kind===tt.EV_VISIT){let a=i.which%100,o=i.which<200?n.spot(a):null;o&&n.coin(o.x,3,o.z+.6,i.which>=100),this.tell("visit")}i.kind===tt.EV_OPEN&&r&&(n.glitter(r.x,2.6,r.z+1,[1,.75,.4],40),this.tell("open")),i.kind===tt.EV_NIGHT&&this.tell("night")}n.view.near=0,n.update(e,t)}static colour(t){return rn(t)}};var Re=s=>document.querySelector(s),Ih=document.body,Lh=document.documentElement,Jn=Re(".street"),sa=Re(".wall"),ia=Re(".caption"),Ch=["#ff3d74","#ffb02e","#4aa8ff"],fx=matchMedia("(prefers-reduced-motion: reduce)").matches,px="M-.5 .3L-.15 -.02C.05 -.2 .3 -.25 .5 -.02C.3 .22 .05 .2 -.15 .02L-.5 -.3L-.42 0",mx=s=>{let t="";for(let e=0;e<64;e++)t+=`${e?"L":"M"}${s[e*2].toFixed(3)} ${(-s[e*2+1]).toFixed(3)}`;return t},ys=px,Ji=0;function Ph(){for(let s of document.querySelectorAll(".mark path, .yours path"))s.setAttribute("d",ys);Lh.style.setProperty("--gas",Ch[Ji]),Re("#icon").href="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-.66 -.66 1.32 1.32"><rect x="-.66" y="-.66" width="1.32" height="1.32" rx=".26" fill="#160c22"/><path d="${ys}" fill="none" stroke="${Ch[Ji]}" stroke-width=".13" stroke-linecap="round" stroke-linejoin="round"/><path d="${ys}" fill="none" stroke="#fff" stroke-width=".04" stroke-linecap="round" stroke-linejoin="round"/></svg>`)}for(let s of document.querySelectorAll(".mark path, .yours path"))s.setAttribute("d",ys);var gx=["A fish. Abel\u2019s already got the pan out.","A moon. Maud says the kettle\u2019s on.","A star. In\xE9s says somebody\u2019s going to have to dance under that.","A bowl of something. There\u2019ll be a queue.","A heart. Well. Good for you.","A wave. The skipper sends his regards.","A bird. The Owl is trying not to take it personally.","A shoe. Mind the floor.","A cup. Two sugars, Maud says, and she\u2019s not asking.","A cat. It\u2019ll be fed by somebody within the hour.","A flower. That\u2019s a lot of glass.","An umbrella. Bit late, but thank you.","A key. Nobody on this street has locked a door in years.","A bolt. The grid would like a word.","A spiral. Somebody\u2019s going to walk into a lamp post.","A crown. Get you.","A house. Nobody\u2019s in it. They\u2019re all out here.","A note. The fiddler wants to know which one.","An arrow. They\u2019ll go that way, you know. They always do.","A boat. Far shore, are you getting this?","A glass. The Glass Slipper\u2019s been shut since the lights went. Not any more.","An eye. Now everybody\u2019s looking back.","A butterfly. Dot\u2019s mum could only do half of one.","A ring. Simple. You can see it from anywhere."],Wl=0;function Tn(s,t,e=6.5){if(ia.innerHTML="",t){let n=document.createElement("b");n.textContent=t,ia.append(n)}ia.append(s),Wl=performance.now()+e*1e3}var Ah=Re(".radio"),Mf=["lit","start","c4","p1","g2","tape3","k2","r4","tape1"],$i=!1,vx=0,fn=null,Rh=null;function xx(s){let[t,e]=na[s];if(!$i)return Tn(e,ea[t]);fn?.pause(),fn=new Audio(`play/sound/voice/${s}.mp3`),fn.volume=.9,fn.onloadedmetadata=()=>Tn(e,ea[t],fn.duration+1.2),fn.play().catch(()=>Tn(e,ea[t]))}Ah.addEventListener("click",()=>{$i&&fn&&!fn.ended&&!fn.paused?($i=!1,fn.pause(),Rh.pause()):($i=!0,Rh??=Object.assign(new Audio("play/sound/rain.mp3"),{loop:!0,volume:.28}),Rh.play().catch(()=>{}),xx(Mf[vx++%Mf.length])),Ah.setAttribute("aria-pressed",$i),Ah.querySelector("span").textContent=$i?"Radio on":"Radio off"});var pn=null,_x=0,yx=0;function or(s,t){if(s==="bending"&&(Jn.dataset.state="bending",Re(".draw").textContent="Bending",ia.textContent=""),s==="short"&&(Jn.dataset.state="dark",Re(".draw").textContent="Draw one for me",Tn("Too short to hold gas. Keep going round.")),s==="sealed"&&(Jn.dataset.state="sealed",ys=mx(t.stroke),Ji=t.gas),s==="lit"){Jn.dataset.state="lit",Ph(),Ih.classList.add("drawn"),Lh.style.setProperty("--lit",1),Re(".draw").textContent="Draw me another",Re(".gases").hidden=!1;try{localStorage.setItem("open-late:wall",JSON.stringify({mine:ys,gas:Ji}))}catch{}if($i){let e=new Audio("play/sound/voice/lit.mp3");t.n===0&&(fn?.pause(),fn=e,e.play().catch(()=>{}))}t.shape>=0?Tn(gx[t.shape],"The Night Owl"):Tn(t.n?"That one\u2019s all yours. They\u2019re coming over to look.":na.lit[1],"The Night Owl")}s==="gas"&&(Ji=t.gas,Ph(),Tn(["Neon. They\u2019re hungry.","Gold. They\u2019re dancing.","Argon. They\u2019re sitting down."][Ji])),s==="visit"&&++_x===1&&Tn(na.under[1],"The Night Owl"),s==="open"&&++yx===1&&Tn(na.open[1],ea.abel)}var ql=s=>{let t=Jn.getBoundingClientRect();return[s.clientX-t.left,s.clientY-t.top]},Xl=null,_s=[];sa.addEventListener("pointerdown",s=>{s.button||(sa.setPointerCapture(s.pointerId),pn?pn.begin(...ql(s)):Jn.dataset.state==="flat"&&(_s=[ql(s)],Xl=s.pointerId))});sa.addEventListener("pointermove",s=>{if(pn){for(let t of s.getCoalescedEvents?.()??[s])pn.move(...ql(t));pn.lean=fx?0:s.clientX/innerWidth-.5}else Xl===s.pointerId&&_s.push(ql(s))});for(let s of["pointerup","pointercancel"])sa.addEventListener(s,()=>{pn?.how==="hand"?pn.end():Xl!==null&&(Xl=null,Sx())});var Mx=0;Re(".draw").addEventListener("click",()=>{let s=[0,4,9,6,15,8,16,3][Mx++%8];pn?pn.guide(s):Jn.dataset.state==="flat"&&or("lit",{shape:0,n:0})});Re(".gases").addEventListener("click",s=>{let t=s.target.closest("button");if(t){for(let e of Re(".gases").children)e.setAttribute("aria-pressed",e===t);pn?pn.fill(+t.dataset.gas):or("gas",{gas:+t.dataset.gas})}});function Sx(){let s=_s.map(a=>a[0]),t=_s.map(a=>a[1]),e=Math.max(Math.max(...s)-Math.min(...s),Math.max(...t)-Math.min(...t));if(_s.length<6||e<40)return or("short");let n=(Math.max(...s)+Math.min(...s))/2,i=(Math.max(...t)+Math.min(...t))/2,r=[];for(let a=0;a<64;a++){let o=_s[Math.round(a/63*(_s.length-1))];r.push((o[0]-n)/e,-(o[1]-i)/e)}or("sealed",{stroke:r,gas:Ji}),or("lit",{shape:-1,n:0})}var Sf=0,wf=!0;new IntersectionObserver(([s])=>{wf=s.isIntersecting}).observe(Jn);function Ef(s){let t=Math.min(.05,(s-Sf)/1e3||.016);Sf=s,pn&&wf&&!document.hidden&&pn.update(t),Wl&&s>Wl&&(Wl=0,ia.textContent=""),requestAnimationFrame(Ef)}requestAnimationFrame(Ef);var Tf=()=>{let s=Jn.getBoundingClientRect(),t=sa.getBoundingClientRect();pn?.resize([t.left-s.left,t.top-s.top,t.width,t.height])};addEventListener("resize",Tf);var bf=()=>zl.open(Re(".street canvas"),new URL("play/",document.baseURI).href,or).then(s=>{pn=s,Tf(),Jn.dataset.state="dark",window.openWall=s;let t=new Date().getHours();t>=5&&t<10?Tn("It\u2019s light out where you are. This works better at night, but I\u2019m not going anywhere.","The Night Owl",9):t>=1&&t<5&&Tn("You\u2019re up late. Good. So are we.","The Night Owl",9)}).catch(()=>{Jn.dataset.state="flat"});"requestIdleCallback"in window?requestIdleCallback(bf,{timeout:900}):setTimeout(bf,200);var bx=Re(".clock"),wx=[...document.querySelectorAll(".night li")];function Nh(){Ih.classList.toggle("down",scrollY>innerHeight*.7);let s=innerHeight*.6,t=[[0,1280],...wx.map(l=>{let[c,h]=l.dataset.at.split(":").map(Number);return[l.getBoundingClientRect().top+scrollY-s,(c<12?c+24:c)*60+h]}),[Lh.scrollHeight-innerHeight,1790]],e=0;for(;e<t.length-2&&scrollY>t[e+1][0];)e++;let[n,i]=t[e],[r,a]=t[e+1],o=Math.round(i+(a-i)*Math.min(1,Math.max(0,(scrollY-n)/Math.max(1,r-n))))%1440;bx.textContent=`${String(Math.floor(o/60)).padStart(2,"0")}:${String(o%60).padStart(2,"0")}`}addEventListener("scroll",Nh,{passive:!0});addEventListener("resize",Nh);Nh();Re(".off").addEventListener("click",()=>{let s=Re(".dawn"),t=s.classList.toggle("out");Re(".dawn .line").hidden=t,Re(".bye").hidden=!t,Re(".off").textContent=t?"Or leave it on":"Switch it off",$i&&(fn?.pause(),fn=new Audio(`play/sound/voice/${t?"end":"lit"}.mp3`),fn.play().catch(()=>{}))});var Vl="";addEventListener("keydown",s=>{let t=Re(".halcyon");if(!t.hidden){t.hidden=!0,Tn("We have noticed a decline in dwell time.","Halcyon Outdoor"),Vl="";return}s.key.length===1&&(Vl=(Vl+s.key.toLowerCase()).slice(-7)),Vl==="halcyon"&&(t.hidden=!1)});Re(".halcyon").addEventListener("click",()=>{Re(".halcyon").hidden=!0,Tn("We have noticed a decline in dwell time.","Halcyon Outdoor")});try{let s=JSON.parse(localStorage.getItem("open-late:wall"));/^M[-\d. LM]+$/.test(s?.mine)&&Ch[s.gas]&&(ys=s.mine,Ji=s.gas,Ph(),Ih.classList.add("drawn"))}catch{}console.log("%cHello. If you can read this, you\u2019ve found the fuse board. Type halcyon on the page, if you dare.","color:#ffb347;font:16px sans-serif");
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
