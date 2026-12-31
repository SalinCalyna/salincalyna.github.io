/* สติกเกอร์และลายกระดาษเพิ่มเติม โหลดก่อนสคริปต์หลักใน index.html */
const ART=(()=>{
const face=(x,y,s=1,m='u',e='#3a2418')=>`<g transform="translate(${x} ${y}) scale(${s})"><g stroke="none"><ellipse cx="-22" cy="0" rx="6.5" ry="8" fill="${e}"/><ellipse cx="22" cy="0" rx="6.5" ry="8" fill="${e}"/><circle cx="-20" cy="-3" r="2.6" fill="#fff"/><circle cx="24" cy="-3" r="2.6" fill="#fff"/><ellipse cx="-35" cy="12" rx="9" ry="6" fill="#ff8fa3" opacity=".65"/><ellipse cx="35" cy="12" rx="9" ry="6" fill="#ff8fa3" opacity=".65"/></g>${m==='o'?`<ellipse cx="0" cy="12" rx="5" ry="6" fill="#c9485b" stroke="${e}" stroke-width="3"/>`:m==='w'?`<path d="M-10 8q5 9 10 0q5 9 10 0" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>`:`<path d="M-8 9q8 9 16 0" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>`}</g>`;
const heart=(x,y,s,c='#f0476a')=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0 30C-44 2-36-32-15-32q11 0 15 12q4-12 15-12C36-32 44 2 0 30z"/>`;
const star=(x,y,r,c='#ffc93c')=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.48:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return`<path fill="${c}" d="${d}z"/>`};
const el=(x,y,a,b,c,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"${r?` transform="rotate(${r} ${x} ${y})"`:''}/>`;
const ln=(d,c,w=6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const P=(d,c)=>`<path fill="${c}" d="${d}"/>`;
const nose=(x,y,c='#4a2c20')=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="6" fill="${c}" stroke="none"/>`;
const S={
 /* สัตว์ */
 bear:['หมี',el(54,56,24,24,'#c98d56')+el(146,56,24,24,'#c98d56')+el(54,56,12,12,'#f3c9a0')+el(146,56,12,12,'#f3c9a0')+el(100,106,68,62,'#d79c64')+el(100,128,30,22,'#fbe6cc')+face(100,104,1.1)+nose(100,112)],
 bunny:['กระต่าย',el(72,48,17,42,'#fff7f2',-8)+el(128,48,17,42,'#fff7f2',8)+el(72,50,8,30,'#ffc2cc',-8)+el(128,50,8,30,'#ffc2cc',8)+el(100,120,62,54,'#fff7f2')+face(100,114,1.05,'w')+nose(100,117,'#f07a92')],
 shiba:['ชิบะ',P('M44 92l4-58 44 30zM156 92l-4-58-44 30z','#e59a4a')+P('M54 74l3-24 18 14zM146 74l-3-24-18 14z','#fbe3c8')+el(100,112,66,58,'#eda455')+P('M46 118q14 52 54 52t54-52q-26-8-54 6q-28-14-54-6z','#fff5e6')+el(80,86,8,6,'#fff5e6')+el(120,86,8,6,'#fff5e6')+face(100,106,1.05)+nose(100,116)],
 panda:['แพนด้า',el(54,54,24,24,'#38302f')+el(146,54,24,24,'#38302f')+el(100,106,68,62,'#fffdf8')+el(74,102,18,22,'#38302f',24)+el(126,102,18,22,'#38302f',-24)+`<g stroke="none"><circle cx="77" cy="101" r="7" fill="#fff"/><circle cx="123" cy="101" r="7" fill="#fff"/><circle cx="78" cy="102" r="4" fill="#111"/><circle cx="122" cy="102" r="4" fill="#111"/></g>`+nose(100,120,'#38302f')+ln('M90 132q10 9 20 0','#38302f',4)+el(56,126,10,7,'#ffb0bd')+el(144,126,10,7,'#ffb0bd')],
 chick:['ลูกเจี๊ยบ',P('M92 44q-6-22 8-26q-2 10 6 12q10-6 14 2q-12 0-14 14z','#ffb52e')+el(100,108,62,62,'#ffe169')+el(42,118,14,24,'#ffd23f',24)+el(158,118,14,24,'#ffd23f',-24)+face(100,98,1.05,'')+P('M86 106h28l-14 17z','#ff9330')+ln('M82 168v10M118 168v10','#ff9330',8)],
 frog:['กบ',el(66,60,24,24,'#8fcb6b')+el(134,60,24,24,'#8fcb6b')+el(100,112,70,54,'#8fcb6b')+el(66,58,14,14,'#fff')+el(134,58,14,14,'#fff')+`<g stroke="none"><circle cx="68" cy="60" r="8" fill="#2c2a1a"/><circle cx="132" cy="60" r="8" fill="#2c2a1a"/><circle cx="71" cy="57" r="3" fill="#fff"/><circle cx="135" cy="57" r="3" fill="#fff"/></g>`+ln('M68 112q32 28 64 0','#3c5a28',5)+el(52,112,11,7,'#ff9fae')+el(148,112,11,7,'#ff9fae')],
 penguin:['เพนกวิน',el(44,118,13,34,'#33456e',18)+el(156,118,13,34,'#33456e',-18)+el(100,104,56,70,'#3f5588')+P('M100 74q38-26 42 20q4 72-42 74q-46-2-42-74q4-46 42-20z','#fffdf8')+face(100,98,1,'')+P('M88 106h24l-12 14z','#ffa62e')+el(78,174,18,8,'#ffa62e')+el(122,174,18,8,'#ffa62e')+P('M52 134q48 20 96 0v14q-48 20-96 0z','#e5485c')],
 pig:['หมู',P('M48 70l4-36 34 20zM152 70l-4-36-34 20z','#f5a0b1')+el(100,108,68,60,'#ffc3ce')+face(100,98,1.1,'')+el(100,118,24,17,'#f79db0')+`<g stroke="none"><ellipse cx="91" cy="118" rx="4" ry="7" fill="#a84a60"/><ellipse cx="109" cy="118" rx="4" ry="7" fill="#a84a60"/></g>`+ln('M88 146q12 9 24 0','#a84a60',4)],
 koala:['โคอาลา',el(44,84,32,32,'#a9b4c2')+el(156,84,32,32,'#a9b4c2')+el(44,86,19,19,'#f6cfd6')+el(156,86,19,19,'#f6cfd6')+el(100,110,60,56,'#bac5d1')+face(100,108,1.05)+el(100,112,12,18,'#45495a')],
 hamster:['แฮมสเตอร์',el(58,56,18,18,'#e8b06a')+el(142,56,18,18,'#e8b06a')+el(100,112,70,58,'#f2c283')+P('M100 58q18 26 14 46q30 0 50 22q-10 44-64 44t-64-44q20-22 50-22q-4-20 14-46z','#fffaf0')+face(100,104,1.05,'w')+nose(100,107,'#e2798a')],
 fox:['จิ้งจอก',P('M36 92l4-62 48 34zM164 92l-4-62-48 34z','#ee7f3b')+P('M48 72l2-24 20 16zM152 72l-2-24-20 16z','#4b2c22')+P('M100 58q58 0 70 52q-22 46-70 60q-48-14-70-60q12-52 70-52z','#f3924c')+P('M34 114q34-10 66 24q32-34 66-24q-24 44-66 56q-42-12-66-56z','#fff7ee')+face(100,104,1.05,'')+nose(100,140)],
 goat:['แพะปีมะแม',P('M66 62q-34-6-30-42q22 6 46 30zM134 62q34-6 30-42q-22 6-46 30z','#caa673')+el(38,92,24,12,'#f4e3cd',22)+el(162,92,24,12,'#f4e3cd',-22)+el(100,110,54,60,'#fffaf0')+el(82,58,18,16,'#fff')+el(118,58,18,16,'#fff')+el(100,50,20,18,'#fff')+face(100,102,1,'w')+nose(100,108,'#e59a9f')+P('M88 164q12 26 24 0z','#f4e3cd')],
 elephant:['ช้าง',el(40,96,34,42,'#a7bfd9')+el(160,96,34,42,'#a7bfd9')+el(42,98,20,28,'#f7c9d3')+el(158,98,20,28,'#f7c9d3')+el(100,94,52,52,'#bcd0e6')+face(100,90,1,'')+P('M86 100h28q4 46 22 46q8 0 8-10h14q0 30-26 30q-44-2-46-66z','#bcd0e6')],
 cat2:['แมวขาว',P('M44 88l2-60 46 32zM156 88l-2-60-46 32z','#fffaf2')+P('M54 68l2-24 20 14zM146 68l-2-24-20 14z','#ffb9c4')+el(100,110,68,58,'#fffaf2')+face(100,106,1.1,'w')+nose(100,110,'#f07a92')+ln('M34 108l-20-4M34 120l-20 4M166 108l20-4M166 120l20 4','#6d5546',4)+P('M118 56C90 30 88 74 122 62zM126 56c28-26 30 18-4 6z','#f0476a')],
 /* ปีใหม่ */
 tree:['ต้นคริสต์มาส',P('M88 154h24v26H88z','#8d5a35')+P('M100 40l38 48h-18l32 38h-20l30 34H38l30-34H48l32-38H62z','#4f9a5c')+star(100,36,20)+`<g stroke="none"><circle cx="86" cy="86" r="7" fill="#f0476a"/><circle cx="116" cy="108" r="7" fill="#ffd45a"/><circle cx="78" cy="126" r="7" fill="#7fb6f2"/><circle cx="126" cy="144" r="7" fill="#f0476a"/></g>`+face(100,142,.6)],
 snowman:['ตุ๊กตาหิมะ',el(100,138,48,42,'#fff')+el(100,82,38,36,'#fff')+P('M66 50h68v10H66zM76 18h48v34H76z','#3f5588')+P('M76 42h48v10H76z','#e5485c')+face(100,78,.85,'')+P('M98 84l28 8-28 6z','#ff9330')+P('M66 104q34 16 68 0v13q-14 6-22 7l4 28h-16l-3-27q-18 0-31-8z','#e5485c')],
 champagne:['แชมเปญ',P('M58 34h40l-4 58q-16 18-32 0zM104 38l40-4 4 58q-14 20-32 4z','#fff3c9')+P('M60 62h36l-2 30q-16 18-32 0zM106 64l40-4 2 32q-14 20-32 4z','#ffcf57')+ln('M78 100v58M60 164h36M133 102l6 56M122 166l36-4','#b08d57',7)+star(100,20,12)+star(164,24,9,'#f0476a')+star(38,28,9,'#7fb6f2')],
 firework:['พลุ',ln('M100 100L100 30M100 100L150 50M100 100L170 100M100 100L150 150M100 100L100 170M100 100L50 150M100 100L30 100M100 100L50 50','#f0476a',9)+ln('M100 100l18-46M100 100l46-18M100 100l46 18M100 100l18 46M100 100l-18 46M100 100l-46 18M100 100l-46-18M100 100l-18-46','#ffc93c',7)+el(100,100,14,14,'#fff3c9')],
 disco:['ลูกบอลดิสโก้',ln('M100 18v26','#7a6a8a',6)+el(100,108,62,62,'#c8b8ee')+ln('M38 108h124M46 78h108M46 138h108M100 46v124M70 54q-26 54 0 108M130 54q26 54 0 108','#fff',4)+star(150,54,16)+star(52,150,12,'#ff9fb4')+face(100,106,.9)],
 hat:['หมวกปาร์ตี้',P('M100 40l52 122q-52 22-104 0z','#8fc3f5')+P('M84 78l32 0 12 28H72zM60 134h80l12 28q-52 22-104 0z','#ff9fb4')+el(100,36,17,17,'#ffd45a')+face(100,122,.8)],
 clock:['นาฬิกาเที่ยงคืน',P('M54 160l-12 20M146 160l12 20','#c9485b')+el(60,42,22,16,'#ffc93c',-35)+el(140,42,22,16,'#ffc93c',35)+el(100,106,66,66,'#ff9fb4')+el(100,106,52,52,'#fffaf0')+ln('M100 100V66M100 100V80','#4a2c20',7)+face(100,118,.8)],
 lantern:['โคมลอย',P('M62 40q38-18 76 0l16 104q-54 20-108 0z','#ffb35c')+P('M78 40q22-10 44 0l6 104q-28 8-56 0z','#ffd48a')+ln('M46 144q54 20 108 0','#b8642a',7)+P('M100 140q18 18 0 34q-18-16 0-34z','#ff6b3d')+face(100,96,.95)],
 angpao:['ซองอั่งเปา',P('M54 26h92v148H54z','#dd3344')+P('M54 26h92v34q-46 34-92 0z','#b81f33')+el(100,78,18,18,'#ffc93c')+face(100,124,.85,'u','#5a0f18')+P('M94 70h12v16H94z','#dd3344')],
 calendar:['ปฏิทิน 1 ม.ค.',P('M38 44h124v124H38z','#fffaf2')+P('M38 44h124v36H38z','#e5485c')+ln('M66 32v24M134 32v24','#5b4030',9)+P('M92 94l14-6v58H92z','#e5485c')+heart(142,146,.4)+heart(58,146,.4)],
 bell:['กระดิ่ง',el(100,158,14,13,'#d08a1c')+P('M100 40c44 0 46 46 48 78l14 26H38l14-26c2-32 4-78 48-78z','#ffcb48')+P('M96 44C64 14 50 28 54 48s24 12 42-4zM104 44c32-30 46-16 42 4s-24 12-42-4z','#e5485c')+face(100,106,.95)],
 /* ของกิน */
 boba:['ชานม',ln('M112 60l12-42','#f0476a',11)+P('M52 62h96l-12 108q-36 10-72 0z','#e8bd92')+P('M46 50h108v18H46z','#fff3e4')+`<g stroke="none" fill="#4a2c20"><circle cx="78" cy="156" r="8"/><circle cx="97" cy="160" r="8"/><circle cx="116" cy="157" r="8"/><circle cx="88" cy="142" r="8"/><circle cx="108" cy="144" r="8"/></g>`+face(100,104,.95)],
 berry:['สตรอว์เบอร์รี',P('M100 178C40 146 34 76 66 62q34-10 68 0c32 14 26 84-34 116z','#f0485c')+P('M100 66l-40 10 14-22-22-10 34-4 14-22 14 22 34 4-22 10 14 22z','#5fae5a')+`<g stroke="none" fill="#ffe28a"><ellipse cx="66" cy="92" rx="3" ry="5"/><ellipse cx="134" cy="92" rx="3" ry="5"/><ellipse cx="74" cy="138" rx="3" ry="5"/><ellipse cx="126" cy="138" rx="3" ry="5"/><ellipse cx="100" cy="156" rx="3" ry="5"/><ellipse cx="100" cy="88" rx="3" ry="5"/></g>`+face(100,112,.95)],
 cherry:['เชอร์รี',ln('M66 116q10-60 58-84M136 122q4-54-12-90','#5b8a3c',7)+P('M124 34q30-26 52 0q-26 20-52 0z','#6db35f')+el(62,132,34,34,'#e8364f')+el(138,140,34,34,'#e8364f')+face(62,132,.62)+face(138,140,.62)],
 donut:['โดนัท',el(100,104,66,64,'#dca365')+P('M100 44c44 0 62 26 60 58c-6 14-14 4-22 14s-20 16-30 8s-18 14-30 4s-22 0-30-10s-10-4-8-16c0-34 20-58 60-58z','#ffa9bd')+el(100,98,18,16,'#fffaf2')+ln('M62 80l8 6M88 60l8-4M124 64l8 6M142 92l2 9M56 104l8-4','#fff',6)+ln('M76 66l7 5M112 58l9 0M138 78l6-5','#7fb6f2',6)+face(100,136,.7)],
 icecream:['ไอศกรีม',P('M62 98h76l-38 84z','#e8b06a')+ln('M76 112l34 40M124 112l-34 40','#c98a45',4)+el(100,76,48,44,'#ffc3d2')+P('M52 82q8 34 24 16q10 26 24 6q14 20 24-6q16 18 24-16z','#ffc3d2')+el(100,30,11,11,'#e8364f')+face(100,78,.9)],
 toast:['ขนมปังปิ้ง',P('M48 62q-14-34 22-34h60q36 0 22 34v96q0 12-12 12H60q-12 0-12-12z','#dca365')+P('M60 66q-10-26 14-26h52q24 0 14 26v84q0 8-8 8H68q-8 0-8-8z','#ffeecb')+P('M82 56h36v24H82z','#ffd45a')+face(100,112,1)],
 egg:['ไข่ดาว',P('M100 34c36-10 44 20 58 40s10 60-22 66s-34 28-66 18s-20-36-34-54s20-62 64-70z','#fffdf6')+el(100,100,36,36,'#ffc02e')+face(100,98,.8)],
 peach:['ลูกพีช',P('M100 54c46-22 74 14 62 58s-40 58-62 58s-50-14-62-58s16-80 62-58z','#ffb59b')+ln('M100 54q-14 26-4 46','#ef8168',5)+P('M100 52q6-34 48-28q-8 32-48 28z','#6db35f')+face(100,118,1)],
 avocado:['อะโวคาโด',P('M100 24c26 0 26 34 40 62s18 88-40 88s-54-60-40-88s14-62 40-62z','#6d9a45')+P('M100 40c18 0 18 30 30 54s12 66-30 66s-42-42-30-66s12-54 30-54z','#e6efa6')+el(100,124,25,25,'#a8693a')+face(100,122,.58)+face(100,84,.6,'')],
 croissant:['ครัวซองต์',P('M24 128q-2-60 44-74q32-14 64 0q46 14 44 74q-24 6-34-18q-18-22-42-22t-42 22q-10 24-34 18z','#e3a050')+ln('M58 62q2 24 14 36M88 50q-2 18 4 36M118 52q0 18-6 34M146 66q-4 20-16 32','#b8742a',5)+face(100,72,.75)],
 melon:['แตงโม',P('M22 74h156q-8 88-78 88t-78-88z','#5fae5a')+P('M34 74h132q-8 74-66 74t-66-74z','#fff3e4')+P('M42 74h116q-8 64-58 64t-58-64z','#f7566a')+`<g stroke="none" fill="#3a2418"><ellipse cx="62" cy="88" rx="3" ry="5"/><ellipse cx="138" cy="88" rx="3" ry="5"/><ellipse cx="100" cy="126" rx="3" ry="5"/></g>`+face(100,98,.85)],
 coffee:['กาแฟ',ln('M80 46q-10-12 0-24M104 46q-10-12 0-24','#c9b49d',7)+`<path d="M142 84q36-4 32 24t-38 24" fill="none" stroke="#7fb6f2" stroke-width="13"/>`+P('M40 66h108v54q0 44-54 44t-54-44z','#a9d0f7')+el(94,66,54,13,'#8a5a3b')+heart(94,66,.24,'#fff3e4')+face(94,116,1)],
 shabu:['หม้อชาบู',ln('M72 48q-9-12 0-24M100 44q-9-12 0-24M128 48q-9-12 0-24','#c9b49d',6)+P('M16 92h168v16H16z','#5b4a52')+P('M34 78h132v44q-4 46-66 46t-66-46z','#e5485c')+el(100,78,66,17,'#ffd9a0')+el(74,76,13,8,'#fff')+el(106,72,16,7,'#f79a8a')+el(132,79,11,8,'#7cc06a')+face(100,128,1)],
 /* ความรัก */
 letter:['จดหมายรัก',P('M26 58h148v100H26z','#fff3ea')+ln('M28 156l52-46M172 156l-52-46','#d9b8a4',4)+P('M26 58h148l-74 62z','#ffd9dd')+heart(100,112,.62)],
 hearts:['หัวใจคู่',heart(72,92,1.35,'#ff8fa8')+heart(132,122,1.1,'#f0476a')+face(72,88,.6)+face(132,118,.5)],
 heartface:['หัวใจยิ้ม',heart(100,104,2.05,'#ff7d97')+face(100,96,1.05,'w')+ln('M52 66q6-14 20-14','#ffd3dc',7)],
 balloon:['ลูกโป่งหัวใจ',ln('M100 122q-18 28 0 58','#8a6a5a',4)+heart(100,82,1.9,'#f0476a')+P('M92 134h16l-8-12z','#c62f50')+ln('M58 50q6-12 18-12','#ffd3dc',8)],
 teddy:['หมีกอดหัวใจ',el(62,42,18,18,'#c98d56')+el(138,42,18,18,'#c98d56')+el(100,142,50,42,'#d79c64')+el(100,76,50,44,'#e0aa74')+el(100,90,20,14,'#fbe6cc')+face(100,74,.85)+nose(100,82)+heart(100,142,1.05)+el(58,138,15,20,'#c98d56',-30)+el(142,138,15,20,'#c98d56',30)],
 lock:['กุญแจหัวใจ',`<path d="M70 88V62q0-34 30-34t30 34v26" fill="none" stroke="#c79a45" stroke-width="13"/>`+heart(100,122,1.8,'#ffc93c')+el(100,112,10,10,'#8a5a1c')+P('M95 114h10l5 24H90z','#8a5a1c')],
 ring:['แหวน',`<circle cx="100" cy="122" r="44" fill="none" stroke="#e0ac3c" stroke-width="14"/>`+P('M70 40h60l18 22-48 40-48-40z','#a9dcf7')+ln('M52 62h96M84 62l16 38 16-38M84 62l-6-20M116 62l6-20','#fff',4)],
 kiss:['รอยจูบ',P('M20 96q36-38 62-42q12 0 18 10q6-10 18-10q26 4 62 42q-34 54-80 54t-80-54z','#e5364b')+P('M42 98q30-10 58-2q28-8 58 2q-28 16-58 10q-30 6-58-10z','#7c1220')+ln('M56 80l12-8M132 72l12 8M72 130l12 6M128 130l-12 6','#ff9fae',5)],
 cupid:['ธนูกามเทพ',ln('M22 160L176 34','#a8693a',8)+P('M176 34l-34 4 28 28zM22 160l4-30 14 16 20 8-14 12z','#ffb84a')+heart(100,100,1.55,'#f0476a')+face(100,94,.75)],
 bouq:['ช่อดอกไม้',ln('M100 110L70 60M100 110V52M100 110l30-50','#5fae5a',7)+el(66,58,24,24,'#ff9fb4')+el(134,58,24,24,'#ffd45a')+el(100,44,26,26,'#f0476a')+el(100,82,22,20,'#c8b0f0')+ln('M58 56q8-10 16 0M92 42q8-10 16 0M126 56q8-10 16 0M92 82q8-9 16 0','#fff',4)+P('M46 84q54 34 108 0l-42 94H88z','#ffe6d0')+P('M100 140C70 118 66 158 98 146zM100 140c30-22 34 18 2 6z','#f0476a')],
 /* ธรรมชาติ */
 cloud:['ก้อนเมฆ',P('M52 148a32 32 0 0 1-4-63a40 40 0 0 1 72-20a34 34 0 0 1 38 34a25 25 0 0 1-8 49z','#e8f4ff')+face(100,112,1.05)],
 sun:['พระอาทิตย์',ln('M100 20v18M100 162v18M20 100h18M162 100h18M43 43l13 13M144 144l13 13M43 157l13-13M144 56l13-13','#ffb02e',11)+el(100,100,50,50,'#ffd84f')+face(100,98,1.05)],
 rainbow:['รุ้ง',`<g fill="none" stroke-width="13"><path d="M34 138a66 66 0 0 1 132 0" stroke="#f7788c"/><path d="M47 138a53 53 0 0 1 106 0" stroke="#ffc65a"/><path d="M60 138a40 40 0 0 1 80 0" stroke="#8fcb6b"/><path d="M73 138a27 27 0 0 1 54 0" stroke="#7fb6f2"/></g>`+el(46,146,28,18,'#fff')+el(154,146,28,18,'#fff')+face(46,144,.45)+face(154,144,.45)],
 clover:['ใบโคลเวอร์',ln('M102 110q4 40 24 62','#4c8a45',8)+[0,90,180,270].map(a=>`<g transform="rotate(${a+45} 100 92)">${heart(100,58,.98,'#7cc46c')}</g>`).join('')+face(100,92,.7)],
 mushroom:['เห็ด',P('M74 102h52q-2 40 8 66q-34 12-68 0q10-26 8-66z','#fff1dc')+P('M24 108q4-76 76-76t76 76q-76 22-152 0z','#e8485a')+`<g stroke="none" fill="#fff"><circle cx="64" cy="76" r="12"/><circle cx="106" cy="56" r="13"/><circle cx="142" cy="86" r="10"/></g>`+face(100,136,.72)],
 butterfly:['ผีเสื้อ',P('M96 98C60 26 16 40 26 82s50 34 70 16zM104 98c36-72 80-58 70-16s-50 34-70 16z','#b59af0')+P('M96 102c-40-2-60 30-42 54s40-12 42-54zM104 102c40-2 60 30 42 54s-40-12-42-54z','#ffa9c6')+el(54,72,12,12,'#fff3c9')+el(146,72,12,12,'#fff3c9')+el(100,106,9,40,'#5b4030')+ln('M96 68q-6-22-20-26M104 68q6-22 20-26','#5b4030',4)],
 daisyface:['ดอกเดซี่ยิ้ม',[0,45,90,135,180,225,270,315].map(a=>el(100,46,19,30,'#fffdf8',0).replace('/>',` transform="rotate(${a} 100 100)"/>`)).join('')+el(100,100,36,36,'#ffcb3f')+face(100,98,.8)],
 snow:['เกล็ดหิมะ',ln([0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180,q=(l,b)=>`${(100+l*Math.cos(r+b)).toFixed(1)} ${(100+l*Math.sin(r+b)).toFixed(1)}`;return`M100 100L${q(72,0)}M${q(42,0)}L${q(62,.36)}M${q(42,0)}L${q(62,-.36)}`}).join(''),'#7fb9ee',11)+el(100,100,21,21,'#dff0ff')+face(100,98,.45)],
 cactus:['กระบองเพชร',P('M42 96q0-14 12-14t12 14v14h14V60q0-24 20-24t20 24v64h14v-16q0-14 12-14t12 14v20q0 14-14 14h-24v14H80v-22H56q-14 0-14-14z','#6db56a')+P('M60 142h80l-10 38H70z','#e58a5c')+el(100,34,12,10,'#ff8fa8')+face(100,96,.62)],
 shell:['ดาวทะเล',star(100,104,76,'#ffb07a')+face(100,104,.95)]};
/* หมวดในถาดสติกเกอร์ */
const CATS=[['น่ารัก',['cat','bear','bunny','shiba','panda','cat2','chick','frog','penguin','pig','koala','hamster','fox','goat','elephant']],
 ['ปีใหม่',['wreath','bauble','candle','cake','gift','pop','tree','snowman','champagne','firework','disco','hat','clock','lantern','angpao','calendar','bell','garland']],
 ['ความรัก',['heart','bow','letter','hearts','heartface','balloon','teddy','lock','ring','kiss','cupid','bouq']],
 ['ของกิน',['boba','berry','cherry','donut','icecream','toast','egg','peach','orange','avocado','croissant','melon','coffee','shabu']],
 ['ธรรมชาติ',['spark','star','moon','cloud','sun','rainbow','clover','mushroom','butterfly','daisyface','snow','cactus','shell']]];

/* ---------- ลายกระดาษ ---------- */
const rng=s=>()=>((s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),(s^s>>>14)>>>0)/4294967296);
const sp=(x,im,X,Y,h,r,a=1)=>{if(!im)return;const w=h*im.width/im.height;x.save();x.globalAlpha*=a;x.translate(X,Y);x.rotate(r);x.drawImage(im,-w/2,-h*.17,w,h);x.restore()};
const hrt=(x,X,Y,s,r=0)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);x.beginPath();x.moveTo(0,30);x.bezierCurveTo(-44,2,-36,-32,-15,-32);x.quadraticCurveTo(-4,-32,0,-20);x.quadraticCurveTo(4,-32,15,-32);x.bezierCurveTo(36,-32,44,2,0,30);x.fill();x.restore()};
const str=(x,X,Y,r,n=5,q=.46)=>{x.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,k=i%2?r*q:r;x.lineTo(X+k*Math.cos(a),Y+k*Math.sin(a))}x.closePath();x.fill()};
const each=(w,h,dx,dy,f)=>{for(let r=0,y=dy/2;y<h+dy/2;y+=dy,r++)for(let i=r%2?dx:dx/2;i<w+dx/2;i+=dx)f(i,y,r)};
const K={
 gingham(x,c,w,h){x.globalAlpha=.42;for(let i=0;i<w;i+=60)x.fillRect(i,0,30,h);for(let i=0;i<h;i+=60)x.fillRect(0,i,w,30);x.globalAlpha=1},
 tartan(x,c,w,h){for(const[o,t,q,a]of[[0,44,c[0],.55],[62,10,c[1],.9],[84,4,c[2],.9]]){x.fillStyle=q;x.globalAlpha=a*.7;for(let i=o;i<w;i+=120)x.fillRect(i,0,t,h);for(let i=o;i<h;i+=120)x.fillRect(0,i,w,t)}x.globalAlpha=1},
 hearts(x,c,w,h){const R=rng(5);each(w,h,74,62,(i,y,r)=>{x.fillStyle=c[(r+Math.round(i/74))%c.length];hrt(x,i,y,.36+R()*.14,(R()-.5)*.5)})},
 stars(x,c,w,h){const R=rng(9);for(let i=0;i<170;i++){x.fillStyle=c[i%c.length];const X=R()*w,Y=R()*h,r=R();x.globalAlpha=.55+R()*.45;r<.62?(x.beginPath(),x.arc(X,Y,1.5+r*3,0,7),x.fill()):r<.86?str(x,X,Y,7+R()*9,4,.3):str(x,X,Y,8+R()*7)}x.globalAlpha=1},
 snow(x,c,w,h){const R=rng(3);x.lineCap='round';each(w,h,104,86,(X,Y)=>{X+=(R()-.5)*36;Y+=(R()-.5)*30;const s=13+R()*13;x.globalAlpha=.5+R()*.5;x.lineWidth=2.6;x.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3,q=(l,b)=>[X+l*Math.cos(a+b),Y+l*Math.sin(a+b)];x.moveTo(X,Y);x.lineTo(...q(s,0));for(const b of[.4,-.4]){x.moveTo(...q(s*.55,0));x.lineTo(...q(s*.86,b))}}x.stroke()});x.globalAlpha=1},
 clouds(x,c,w,h){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#a9d3f5');g.addColorStop(.6,'#d6ebfb');g.addColorStop(1,'#ffe6e4');x.fillStyle=g;x.fillRect(0,0,w,h);const R=rng(21);x.fillStyle='#fff';each(w,h,250,120,(X,Y)=>{X+=(R()-.5)*90;Y+=(R()-.5)*40;const s=.6+R()*.6;x.globalAlpha=.82;x.beginPath();for(const[a,b,q]of[[-46,8,24],[-18,-8,32],[18,-14,36],[48,6,26],[0,12,30]]){x.moveTo(X+a*s+q*s,Y+b*s);x.arc(X+a*s,Y+b*s,q*s,0,7)}x.fill()});x.globalAlpha=1},
 marble(x,c,w,h){const R=rng(14);for(let i=0;i<26;i++){const X=R()*w,Y=R()*h,r=90+R()*190,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c[i%2]+'66');g.addColorStop(1,c[i%2]+'00');x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)}
  for(let i=0;i<9;i++){let X=R()*w,Y=-20,a=.9+R()*1.3;const gold=i%3===0;x.strokeStyle=gold?'#c9a35a':c[2];x.lineCap='round';while(Y<h+20&&X>-60&&X<w+60){a=Math.max(.35,Math.min(2.7,a+(R()-.5)*.7));const n=X+22*Math.cos(a),m=Y+22*Math.sin(a);x.globalAlpha=.25+R()*.45;x.lineWidth=gold?1+R()*3:.8+R()*2.6;x.beginPath();x.moveTo(X,Y);x.lineTo(n,m);x.stroke();X=n;Y=m}}x.globalAlpha=1},
 water(x,c,w,h){const R=rng(33);for(let i=0;i<46;i++){const X=R()*w,Y=R()*h,r=70+R()*170,q=c[i%c.length],g=x.createRadialGradient(X,Y,r*.2,X,Y,r);g.addColorStop(0,q+'3a');g.addColorStop(.82,q+'52');g.addColorStop(.9,q+'22');g.addColorStop(1,q+'00');x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r)}for(let i=0;i<90;i++){x.fillStyle=c[i%c.length];x.globalAlpha=.35;x.beginPath();x.arc(R()*w,R()*h,1+R()*4,0,7);x.fill()}x.globalAlpha=1},
 music(x,c,w,h){const R=rng(8);x.strokeStyle=x.fillStyle=c;x.lineWidth=1.6;for(let y=34;y<h;y+=118){x.beginPath();for(let i=0;i<5;i++){x.moveTo(24,y+i*13);x.lineTo(w-24,y+i*13)}for(let i=24;i<w;i+=238){x.moveTo(i,y);x.lineTo(i,y+52)}x.stroke();x.lineWidth=2.6;for(let i=62;i<w-50;i+=46+R()*26){const Y=y+6.5*Math.floor(R()*9),u=Y>y+26?-1:1;x.beginPath();x.ellipse(i,Y,8.5,6,-.35,0,7);x.fill();x.beginPath();x.moveTo(i-u*7.5,Y);x.lineTo(i-u*7.5,Y+u*40);if(R()>.6)x.quadraticCurveTo(i-u*7.5+16,Y+u*30,i-u*7.5+12,Y+u*16);x.stroke()}x.lineWidth=1.6}},
 lace(x,c,w,h){x.fillStyle=c;const q=(X,Y)=>{x.beginPath();x.arc(X,Y,27,0,7);x.fill()};for(let i=0;i<=w;i+=40){q(i,16);q(i,h-16)}for(let i=0;i<=h;i+=40){q(16,i);q(w-16,i)}x.fillRect(0,0,w,22);x.fillRect(0,h-22,w,22);x.fillRect(0,0,22,h);x.fillRect(w-22,0,22,h);x.globalCompositeOperation='source-atop';x.fillStyle='#0000001c';const d=(X,Y,r)=>{x.beginPath();x.arc(X,Y,r,0,7);x.fill()};for(let i=0;i<=w;i+=40)for(const Y of[27,h-27]){d(i,Y,5);d(i+20,Y>99?h-10:10,3.5);d(i-10,Y>99?h-20:20,2.4);d(i+10,Y>99?h-20:20,2.4)}for(let i=40;i<h;i+=40)for(const X of[27,w-27]){d(X,i,5);d(X>99?w-10:10,i+20,3.5)}x.globalCompositeOperation='source-over'},
 airmail(x,c,w,h){x.save();x.beginPath();x.rect(0,0,w,h);x.rect(26,26,w-52,h-52);x.clip('evenodd');for(let i=-h,k=0;i<w+h;i+=44,k++){x.fillStyle=k%2?'#c94a52':'#4a6fa8';x.beginPath();x.moveTo(i,h);x.lineTo(i+h,0);x.lineTo(i+h+24,0);x.lineTo(i+24,h);x.fill()}x.restore()},
 stk(x,c,w,h,im){const R=rng(17);let n=0;each(w,h,128,104,(X,Y)=>{const i=im['s_'+c[n++%c.length]];if(!i)return;x.save();x.translate(X,Y);x.rotate((R()-.5)*.7);x.drawImage(i,-39,-39,78,78);x.restore()})},
 ditsy(x,c,w,h,im){const R=rng(41);let n=0;each(w,h,118,150,(X,Y)=>sp(x,im['f_'+c[n++%c.length]],X+(R()-.5)*34,Y-26+(R()-.5)*26,150+R()*36,(R()-.5)*1.5,.92))},
 garden(){},
 corner(x,c,w,h){x.strokeStyle='#c9a35a';x.lineWidth=2.5;x.strokeRect(24,24,w-48,h-48);x.lineWidth=1;x.strokeRect(32,32,w-64,h-64)}};
/* ดอกไม้ที่วางทับขอบรูปได้ ด้านเขียนเว้นที่ให้ชื่อและข้อความ */
const OVER={
 garden(x,c,w,h,im,side){const R=rng(77),n=17;for(let i=0;i<n;i++){const X=(i+.5)*w/n+(R()-.5)*24,Y=h-85-R()*62,r=(R()-.5)*.34;if(!side||X>400)sp(x,im['f_'+c[i%c.length]],X,Y,205,r)}},
 corner(x,c,w,h,im,side){const b=(X,Y,a0,s)=>{for(let i=0;i<9;i++){const a=a0+(i-4)*.21,l=(i%2?150:215)*s;sp(x,im['f_'+c[i%c.length]],X+Math.sin(a)*l,Y-Math.cos(a)*l,330*s,a)}};b(w+18,h+18,-.79,side?.8:.86);if(!side)b(-18,-18,2.36,.86)}};
const PAPERS=[
 ['ช่อกุหลาบมุมการ์ด','#fdf8ef','corner',['rose','gypso','blush','euca','rosewhite']],
 ['สวนดอกไม้','#fbf6ea','garden',['cosmos','daisy','lavender','poppy','anemone','tulip','sunflower']],
 ['ดอกไม้ป่า','#fdf6e6','ditsy',['daisy','lavender','cosmos','gypso','tulipyellow'],1],
 ['กุหลาบวินเทจ','#f7e3e0','ditsy',['blush','rosewhite','euca','ranunculus'],1],
 ['ซากุระ','#e4f0f6','ditsy',['sakura'],1],
 ['สวนกลางคืน','#1f2a44','ditsy',['rosewhite','lavender','anemone','euca','roselilac'],1],
 ['หัวใจ','#fff1f2','hearts',['#f6a3b4','#ee7d93','#fbc9d2'],1],
 ['สก๊อตชมพู','#fff6f5','gingham','#f49bb0'],
 ['สก๊อตเขียว','#fbfaf0','gingham','#9cc19a'],
 ['ทาร์ทันแดง','#b3323b','tartan',['#7c1a26','#2f4a3a','#f1d38a'],1],
 ['ดาวทอง','#1f2b52','stars',['#f3d288','#fff3cf','#e0b25a'],1],
 ['หิมะ','#cfe2f2','snow','#ffffff'],
 ['ท้องฟ้า','#cfe6f8','clouds',['#a9d3f5','#ffffff']],
 ['สีน้ำพาสเทล','#fffaf5','water',['#f7b3c2','#b9d3f5','#f8dca4','#c9bdf0']],
 ['หินอ่อนทอง','#f8f5f1','marble',['#d8d2cc','#efe6df','#a9a29b']],
 ['โน้ตเพลง','#f6ead0','music','#a98a5c',1],
 ['ลูกไม้','#eec9cc','lace','#fffaf4'],
 ['จดหมายอากาศ','#fbf5e6','airmail',''],
 ['สตรอว์เบอร์รี','#fff0ee','stk',['berry','heart','berry','cherry'],1],
 ['แก๊งสัตว์','#eef5e2','stk',['bear','bunny','panda','shiba','cat2','chick','frog'],1],
 ['ขนมหวาน','#fdeef4','stk',['donut','icecream','boba','cake'],1],
 ['คริสต์มาส','#2f5b46','stk',['tree','snowman','gift','bell','star'],1]];
return{S,CATS,K,OVER,PAPERS,FL:{rosewhite:'กุหลาบขาว',roseyellow:'กุหลาบเหลือง',roselilac:'กุหลาบม่วง',sunflower:'ทานตะวัน',ranunculus:'รานังคูลัส',anemone:'แอนนีโมนี',carnation:'คาร์เนชัน',lily:'ลิลลี่',hydrangea:'ไฮเดรนเยีย',sakura:'ซากุระ',cosmos:'คอสมอส',poppy:'ป๊อปปี้',tulipyellow:'ทิวลิปเหลือง',gypso:'ยิปโซ',euca:'ยูคาลิปตัส'}}})();
