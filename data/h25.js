ANAT.lesson({
  id: 'h25',
  hour: 25,
  module: 'abdomen',
  title: 'Kidneys, ureters, suprarenals and posterior wall',
  hook: 'The kidney climbed up the back wall and the testis climbed down it. Their vessels remember the journey, and the left side always takes the long way round.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Behind the gut lies the <b>back wall of the abdomen</b>, and running down its middle are two great pipes: the aorta on the left and the inferior vena cava on the right. Everything on the back wall is plumbed straight into them.</p>
<p>The kidneys are <b>two beans packed in fat, like fruit in a padded box</b>. They did not start here. Each began in the pelvis and climbed, taking a new artery from the aorta at every step and letting the old one go. That single idea explains extra renal arteries, the pelvic kidney and the horseshoe kidney that gets stuck.</p>
<p>Because the <b>IVC lies to the right</b>, everything on the left has further to travel: the left renal vein is long, crosses in front of the aorta, and collects the left gonadal and left suprarenal veins on its way. On the right those veins simply drain straight into the IVC.</p>` },

    { t: 'fig', title: 'What the kidney rests on',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Left kidney from behind: its posterior relations</text>
<text x="20" y="46" class="t-s t-soft">lateral</text><text x="700" y="46" text-anchor="end" class="t-s t-soft">medial (vertebral column)</text>
<path d="M340 85 Q450 80 462 190 Q466 235 440 262 Q466 290 462 340 Q450 445 340 440 Q240 435 236 262 Q240 90 340 85 Z" class="f-organ k-none"/>
<g data-hs="dia"><polygon points="170,60 500,60 500,120 430,120 428,165 300,200 170,235" class="f-e k-none o50"/><text x="180" y="92" class="lbl">Diaphragm</text><text x="180" y="108" class="lbl t-s">(pleura behind)</text></g>
<g data-hs="psoas"><polygon points="430,120 500,120 500,500 400,500" class="f-muscle2 k-none o50"/><text x="412" y="486" class="lbl">Psoas major</text></g>
<g data-hs="ql"><polygon points="300,200 428,165 400,500 280,500" class="f-muscle k-none o50"/><text x="288" y="486" class="lbl t-s">Quadratus lumborum</text></g>
<g data-hs="ta"><polygon points="170,235 300,200 280,500 170,500" class="f-a k-none"/><text x="176" y="474" class="lbl t-s">Transversus</text><text x="176" y="488" class="lbl t-s">abdominis</text></g>
<path d="M340 85 Q450 80 462 190 Q466 235 440 262 Q466 290 462 340 Q450 445 340 440 Q240 435 236 262 Q240 90 340 85 Z" class="f-none k-ink w3"/>
<text x="296" y="424" class="t-s">Left kidney</text><text x="446" y="266" class="t-s">hilum</text>
<g data-hs="rib"><polygon points="500,68 500,82 170,160 170,146" class="f-bone k-ink w1"/><polygon points="500,138 500,152 170,243 170,229" class="f-bone k-ink w1"/><text x="508" y="80" class="lbl">11th rib</text><text x="508" y="150" class="lbl">12th rib</text></g>
<text x="508" y="200" class="t-s t-soft">Right kidney is lower:</text><text x="508" y="214" class="t-s t-soft">related to the 12th rib only</text>
<g data-hs="subc"><path d="M480 172 L180 254" class="f-none k-nerve w4 rnd"/><text x="165" y="258" text-anchor="end" class="lbl">Subcostal (T12)</text></g>
<g data-hs="ilioh"><path d="M425 250 L180 340" class="f-none k-nerve w4 rnd"/><text x="165" y="344" text-anchor="end" class="lbl">Iliohypogastric (L1)</text></g>
<g data-hs="ilioi"><path d="M420 300 L180 395" class="f-none k-nerve w4 rnd"/><text x="165" y="399" text-anchor="end" class="lbl">Ilioinguinal (L1)</text></g>
</svg>`,
      hotspots: [
        { id: 'dia', label: 'Diaphragm', text: 'Behind the upper part of the kidney, with the costodiaphragmatic recess of the pleura behind that. A posterior approach above the 12th rib can open the pleura.' },
        { id: 'rib', label: '11th and 12th ribs', text: 'The left kidney is related to the 11th and 12th ribs, the lower right kidney to the 12th only. The angle between the 12th rib and the lateral border of erector spinae is the renal angle, where renal tenderness is tested.' },
        { id: 'psoas', label: 'Psoas major', text: 'Medial relation. Because the kidney lies on its slope, the hilum faces forward and medially and the long axis runs downward and laterally.' },
        { id: 'ql', label: 'Quadratus lumborum', text: 'Middle of the three muscles, behind the main part of the kidney. The three nerves run down across it.' },
        { id: 'ta', label: 'Transversus abdominis', text: 'Lateral relation: its aponeurotic origin lies behind the lateral border of the kidney.' },
        { id: 'subc', label: 'Subcostal nerve and vessels', text: 'T12. Passes behind the lateral arcuate ligament and then behind the kidney.' },
        { id: 'ilioh', label: 'Iliohypogastric nerve', text: 'L1. Emerges from the lateral border of psoas and crosses quadratus lumborum behind the kidney.' },
        { id: 'ilioi', label: 'Ilioinguinal nerve', text: 'L1. The lowest of the three. Renal pain can be felt along the distribution of these nerves, towards the groin.' }
      ],
      caption: 'The left kidney seen from behind with its bed drawn through it. Notice the order from medial to lateral: psoas, quadratus lumborum, transversus, and four structures from above down: diaphragm and three nerves.' },

    { t: 'facts', title: 'Kidney: position, coverings, hilum',
      items: [
        `Retroperitoneal, opposite <mark>T12 to L3</mark>. The <mark>right kidney is lower</mark> because of the liver. The hilum lies near the transpyloric plane (L1), 5 cm from the midline.`,
        `<b>Coverings from inside out</b>: fibrous capsule, perirenal fat, <mark>renal fascia of Gerota</mark>, pararenal fat.`,
        `The renal fascia also encloses the suprarenal, in its own compartment, so the suprarenal stays behind when a kidney drops or is removed. The fascial layers are fused above and laterally but open below, so a perinephric collection tracks downward.`,
        `<b>Hilum, from front to back</b>: renal <b>V</b>ein, renal <b>A</b>rtery, <b>P</b>elvis: <mark>VAP</mark>.`,
        `<b>Posterior relations</b>: diaphragm, psoas major, quadratus lumborum, transversus abdominis; subcostal vessels and nerve, iliohypogastric and ilioinguinal nerves.`,
        `<b>Renal angle</b>: between the 12th rib and the lateral border of erector spinae.`,
        `<b>Lymph</b>: lateral aortic nodes. <b>Nerves</b>: renal plexus, sympathetic <mark>T10 to L1</mark>.`
      ] },

    { t: 'table', title: 'Anterior relations of the kidneys',
      head: ['', 'Right kidney', 'Left kidney'],
      rows: [
        ['Upper pole', 'Right suprarenal', 'Left suprarenal'],
        ['Upper anterior surface', 'Liver (hepatorenal pouch between)', 'Stomach and spleen'],
        ['At the hilum', 'Second part of the duodenum', 'Body of pancreas and splenic vessels'],
        ['Lower lateral', 'Hepatic (right colic) flexure', 'Splenic flexure and descending colon'],
        ['Lower medial', 'Small intestine', 'Jejunum'],
        ['Touching without peritoneum', 'Suprarenal, duodenum, colon', 'Suprarenal, pancreas, colon']
      ] },

    { t: 'fig', title: 'Kidney cut open',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Coronal section of the kidney</text>
<g data-hs="cortex"><path d="M300 70 Q420 65 432 180 Q436 230 405 260 Q436 290 432 340 Q420 455 300 450 Q185 445 180 260 Q185 75 300 70 Z" class="f-organ k-ink w3"/><text x="165" y="124" text-anchor="end" class="lbl">Cortex</text><path d="M168 120 L214 132" class="lead"/></g>
<path d="M405 260 Q402 212 360 200 Q318 196 304 232 Q296 260 304 290 Q318 326 360 320 Q402 308 405 260 Z" class="f-fat k-none"/>
<g data-hs="pyr"><polygon points="268,100 345,98 322,192" class="f-muscle k-ink w1"/><polygon points="205,165 245,118 294,216" class="f-muscle k-ink w1"/><polygon points="192,235 192,290 296,262" class="f-muscle k-ink w1"/><polygon points="205,355 245,402 294,308" class="f-muscle k-ink w1"/><polygon points="268,420 345,422 322,328" class="f-muscle k-ink w1"/><text x="165" y="266" text-anchor="end" class="lbl">Pyramid (medulla)</text><path d="M168 262 L198 262" class="lead"/></g>
<g data-hs="col"><circle cx="226" cy="322" r="7" class="f-white k-ink w2"/><text x="165" y="334" text-anchor="end" class="lbl">Renal column</text><path d="M168 330 L219 324" class="lead"/></g>
<g data-hs="minor"><path d="M322 196 L345 236 M297 219 L345 236 M300 262 L384 260 M297 305 L345 286 M322 324 L345 286" class="f-none k-A w8 rnd"/><text x="470" y="120" class="lbl">Minor calyx</text><path d="M468 116 L330 204" class="lead"/></g>
<g data-hs="major"><path d="M345 236 L386 259 M345 286 L386 261" class="f-none k-nerve w8 rnd"/><text x="470" y="150" class="lbl">Major calyx</text><path d="M468 146 L362 244" class="lead"/></g>
<g data-hs="pap"><circle cx="322" cy="193" r="5" class="f-C k-ink w1"/><circle cx="295" cy="217" r="5" class="f-C k-ink w1"/><circle cx="297" cy="262" r="5" class="f-C k-ink w1"/><circle cx="295" cy="307" r="5" class="f-C k-ink w1"/><circle cx="322" cy="327" r="5" class="f-C k-ink w1"/><text x="165" y="204" text-anchor="end" class="lbl">Papilla</text><path d="M168 200 L289 216" class="lead"/></g>
<g data-hs="rv"><path d="M620 212 L412 238" class="f-none k-vein w8 rnd"/><text x="628" y="216" class="lbl t-vein">Renal vein</text></g>
<g data-hs="ra"><path d="M620 240 L410 250" class="f-none k-art w6 rnd"/><text x="628" y="244" class="lbl t-art">Renal artery</text></g>
<g data-hs="pelvis"><path d="M386 260 L470 264" class="f-none k-A w12 rnd"/><text x="512" y="294" class="lbl">Renal pelvis</text></g>
<g data-hs="ureter"><path d="M470 264 Q500 268 500 324 V494" class="f-none k-A w6 rnd"/><text x="512" y="420" class="lbl">Ureter</text></g>
<text x="330" y="494" text-anchor="middle" class="t-s t-soft">yellow space around the calyces: renal sinus, filled with fat</text>
</svg>`,
      hotspots: [
        { id: 'cortex', label: 'Cortex', text: 'The pale outer zone under the fibrous capsule. Contains the renal corpuscles and convoluted tubules.' },
        { id: 'pyr', label: 'Renal pyramid (medulla)', text: 'About ten in each kidney. Bases face the cortex, apices point to the sinus. A pyramid with the cortex capping it is one lobe. Contains loops of Henle and collecting ducts.' },
        { id: 'col', label: 'Renal column (of Bertin)', text: 'Cortical tissue dipping between the pyramids. The interlobar arteries run here.' },
        { id: 'pap', label: 'Renal papilla', text: 'Apex of a pyramid. The collecting ducts of Bellini open on it at the area cribrosa, into a minor calyx.' },
        { id: 'minor', label: 'Minor calyces', text: 'Seven to thirteen cups, each receiving one to three papillae.' },
        { id: 'major', label: 'Major calyces', text: 'Two or three, formed by the union of minor calyces. They join to form the renal pelvis.' },
        { id: 'pelvis', label: 'Renal pelvis', text: 'Funnel-shaped upper end of the ureter. It is the most posterior structure at the hilum. The pelviureteric junction is the first constriction of the ureter.' },
        { id: 'ureter', label: 'Ureter', text: '25 cm long, lined by transitional epithelium. Derived, like the pelvis, calyces and collecting ducts, from the ureteric bud.' },
        { id: 'rv', label: 'Renal vein', text: 'The most anterior structure at the hilum. The left is three times longer than the right, crosses in front of the aorta below the SMA, and receives the left suprarenal and left gonadal veins.' },
        { id: 'ra', label: 'Renal artery', text: 'From the aorta at L1 to L2. The right is longer and passes behind the IVC. It gives five segmental end arteries. Renal veins, unlike the arteries, communicate freely.' }
      ],
      caption: 'A coronal section of the kidney. Notice the sequence a drop of urine follows: papilla, minor calyx, major calyx, pelvis, ureter.' },

    { t: 'facts', title: 'Renal vessels the examiner loves',
      items: [
        `<b>Five segments</b>: apical, upper anterior, middle anterior, lower and posterior. Each has one segmental <mark>end artery</mark> with no anastomosis.`,
        `<mark>Brodel's avascular line</mark>: on the posterior surface just behind the lateral border, between the territories of the anterior and posterior divisions. The kidney is incised here.`,
        `<b>Accessory renal arteries</b>: persistent fetal arteries from the aorta, common, usually to a pole, and also end arteries. A lower polar artery crossing the pelviureteric junction can cause hydronephrosis.`,
        `<b>Left renal vein</b>: longer (so the left kidney is preferred for donation), passes <mark>in front of the aorta just below the SMA</mark>. Squeezed there it gives the <mark>nutcracker phenomenon</mark>: left flank pain, haematuria and a left varicocele.`,
        `Left renal vein receives the <mark>left suprarenal, left gonadal</mark> and left inferior phrenic veins. On the right these enter the IVC directly.`,
        `The <b>right renal artery</b> is longer and passes <mark>behind the IVC</mark>.`,
        `Arterial tree: renal, segmental, lobar, interlobar, arcuate, interlobular, afferent arteriole.`
      ] },

    { t: 'photo', title: 'The pinched left renal vein on CT',
      file: 'Nutcracker Syndrome.jpg',
      caption: `<p>A contrast CT at the level of the renal veins. The arrow marks the <b>left renal vein</b> squeezed in the narrow angle between the <b>superior mesenteric artery</b> in front and the <b>aorta</b> behind. Remember what drains into this vein on the left: the gonadal and suprarenal veins.</p>`,
      credit: 'James Heilman, MD, Wikimedia Commons, CC BY-SA 4.0',
      alt: 'CT showing compression of the left renal vein between the superior mesenteric artery and the aorta' },

    { t: 'steps', title: 'Three kidneys, one ascent',
      items: [
        { h: 'Pronephros', p: 'Appears in the cervical region in week 4. Never functions in humans and disappears.' },
        { h: 'Mesonephros', p: 'Thoracolumbar, functions briefly. Its duct (Wolffian) persists in the male as the epididymis, vas deferens and seminal vesicle, and gives off the ureteric bud.' },
        { h: 'Metanephros: two partners', p: 'The permanent kidney, from week 5. The ureteric bud forms the collecting system: ureter, pelvis, major and minor calyces and collecting ducts. The metanephric blastema forms the nephron: Bowman capsule, proximal tubule, loop of Henle and distal tubule.' },
        { h: 'Ascent', p: 'The kidney rises from the pelvis to the lumbar region, mainly by growth of the body below it. The hilum, first facing forward, turns to face medially.' },
        { h: 'Changing arteries', p: 'It is supplied in turn by branches of the common iliac and then of the aorta at higher and higher levels. Lower vessels normally vanish. Those that stay are accessory renal arteries.' },
        { h: 'When it goes wrong', p: 'Horseshoe kidney: lower poles fuse and the isthmus is caught under the inferior mesenteric artery, with the ureters passing in front of it. Pelvic kidney: failure of ascent. Renal agenesis: the ureteric bud fails to form or to reach the blastema.' },
        { h: 'Two ureters', p: 'Early splitting of the bud gives a bifid ureter, two buds give a double ureter. Weigert-Meyer rule: the ureter from the upper pole opens lower and more medially (ectopic, tends to obstruct), the one from the lower pole opens higher and laterally (tends to reflux).' }
      ] },

    { t: 'photo', title: 'The urinary tract outlined by contrast',
      file: 'Urograma Excretor 10 min.JPG',
      caption: `<p>An intravenous urogram about ten minutes after injection. Contrast fills the cup-shaped <b>minor calyces</b>, the <b>major calyces</b> and the <b>renal pelvis</b> on each side, then the ureters. Follow each ureter down: it runs along the tips of the lumbar transverse processes, crosses the sacroiliac joint and turns medially at the ischial spine to reach the bladder.</p>`,
      credit: 'SCiardullo, Wikimedia Commons, CC BY-SA 4.0',
      alt: 'Excretory urogram radiograph showing contrast in the calyces, renal pelves and ureters of both kidneys' },

    { t: 'facts', title: 'Ureter',
      items: [
        `25 cm long, retroperitoneal throughout: half in the abdomen, half in the pelvis.`,
        `<b>Three constrictions</b>, where stones lodge: <mark>pelviureteric junction, pelvic brim (crossing the iliac vessels) and the vesicoureteric junction</mark>. The last, in the bladder wall, is the <mark>narrowest</mark>.`,
        `<b>Course</b>: descends on psoas major in line with the tips of the lumbar transverse processes, in front of the genitofemoral nerve. It is <mark>crossed in front by the gonadal vessels</mark> and enters the pelvis in front of the bifurcation of the common iliac artery, at the sacroiliac joint.`,
        `<b>In front of the right ureter</b>: second part of the duodenum, right colic and ileocolic vessels, root of the mesentery and terminal ileum. <b>Left</b>: left colic vessels, sigmoid colon and the apex of the sigmoid mesocolon.`,
        `In the pelvis it is crossed above and in front by the <mark>vas deferens</mark> in the male and the <mark>uterine artery</mark> in the female, 2 cm lateral to the cervix: "water under the bridge".`,
        `<b>Blood supply</b> comes from the <mark>medial side in the abdomen</mark> (renal, gonadal, aorta, common iliac) and from the <mark>lateral side in the pelvis</mark> (branches of the internal iliac). So it is mobilised from its lateral side above and its medial side below.`,
        `<b>Nerves</b>: T11 to L2. Ureteric colic shoots from the <mark>loin to the groin</mark>, and to the scrotum or labium through the genitofemoral nerve.`
      ] },

    { t: 'table', title: 'Suprarenal glands',
      head: ['Feature', 'Right', 'Left'],
      rows: [
        ['Shape', 'Pyramidal (triangular)', 'Crescentic (semilunar)'],
        ['Anterior relations', 'IVC and bare area of the liver', 'Lesser sac and stomach, pancreas and splenic vessels'],
        ['Arteries (three each)', 'Superior from inferior phrenic, middle from aorta, inferior from renal', 'Same three sources'],
        ['Vein (one each)', 'Short, into the IVC', 'Longer, into the left renal vein'],
        ['Cortex', 'Mesoderm (coelomic epithelium): glomerulosa, fasciculata, reticularis', 'Same'],
        ['Medulla', 'Neural crest: chromaffin cells supplied by preganglionic sympathetic fibres', 'Same']
      ] },

    { t: 'fig', title: 'Abdominal aorta: a ladder of branches',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Abdominal aorta, T12 to L4</text>
<text x="480" y="58" class="t-s t-soft">circles: single branches from the front</text><text x="480" y="72" class="t-s t-soft">dashed: from the back</text>
<text x="30" y="94" class="t-b">T12</text><text x="30" y="154" class="t-b">L1</text><text x="30" y="229" class="t-b">L2</text><text x="30" y="304" class="t-b">L3</text><text x="30" y="384" class="t-b">L4</text>
<path d="M62 90 H90 M62 150 H90 M62 225 H90 M62 300 H90 M62 380 H90" class="f-none k-soft w2"/>
<g data-hs="iliac"><path d="M352 398 L270 470 M368 398 L450 470" class="f-none k-art w12 rnd"/><text x="470" y="424" class="lbl">Common iliacs (aorta ends at L4)</text></g>
<rect x="345" y="50" width="30" height="352" rx="6" class="f-art k-ink w2"/>
<g data-hs="phrenic"><path d="M345 70 L262 52 M375 70 L458 52" class="f-none k-art w4 rnd"/><text x="254" y="56" text-anchor="end" class="lbl">Inferior phrenic</text></g>
<g data-hs="coeliac"><circle cx="360" cy="90" r="11" class="f-A k-ink w2"/><path d="M371 90 H474" class="lead"/><text x="480" y="94" class="lbl">Coeliac trunk (T12)</text></g>
<g data-hs="suprarenal"><path d="M345 122 L270 116 M375 122 L450 116" class="f-none k-art w4 rnd"/><text x="262" y="120" text-anchor="end" class="lbl">Middle suprarenal</text></g>
<g data-hs="sma"><circle cx="360" cy="150" r="11" class="f-A k-ink w2"/><path d="M371 150 H474" class="lead"/><text x="480" y="154" class="lbl">Superior mesenteric (L1)</text></g>
<g data-hs="renal"><path d="M345 186 L240 192 M375 186 L480 192" class="f-none k-art w8 rnd"/><text x="232" y="196" text-anchor="end" class="lbl">Renal (L1 to L2)</text></g>
<g data-hs="gonadal"><path d="M345 226 L282 292 M375 226 L438 292" class="f-none k-art w4 rnd"/><text x="274" y="300" text-anchor="end" class="lbl">Gonadal (L2)</text></g>
<g data-hs="lumbar"><path d="M345 166 H308 M375 166 H412 M345 246 H308 M375 246 H412 M345 322 H308 M375 322 H412 M345 374 H308 M375 374 H412" class="f-none k-art w4 dash"/><text x="300" y="336" text-anchor="end" class="lbl">Four lumbar pairs</text></g>
<g data-hs="ima"><circle cx="360" cy="300" r="11" class="f-A k-ink w2"/><path d="M371 300 H474" class="lead"/><text x="480" y="304" class="lbl">Inferior mesenteric (L3)</text></g>
<g data-hs="msacral"><path d="M360 402 V464" class="f-none k-art w4 rnd"/><text x="360" y="486" text-anchor="middle" class="lbl">Median sacral</text></g>
</svg>`,
      hotspots: [
        { id: 'coeliac', label: 'Coeliac trunk', text: 'T12, first of the three unpaired ventral branches. Artery of the foregut.' },
        { id: 'sma', label: 'Superior mesenteric artery', text: 'L1, about 1 cm below the coeliac trunk, behind the neck of the pancreas. The left renal vein passes beneath its origin.' },
        { id: 'ima', label: 'Inferior mesenteric artery', text: 'L3, about 3 to 4 cm above the bifurcation. A horseshoe kidney is arrested under it.' },
        { id: 'phrenic', label: 'Inferior phrenic arteries', text: 'Paired parietal branches, the first branches of the abdominal aorta. Each gives the superior suprarenal arteries.' },
        { id: 'suprarenal', label: 'Middle suprarenal arteries', text: 'Paired visceral branches at L1. The suprarenal has three arteries but only one vein.' },
        { id: 'renal', label: 'Renal arteries', text: 'Paired visceral branches at L1 to L2, just below the SMA. The right is longer and passes behind the IVC.' },
        { id: 'gonadal', label: 'Gonadal (testicular or ovarian) arteries', text: 'Paired visceral branches at L2, a reminder that the gonads develop on the posterior abdominal wall. They cross in front of the ureter.' },
        { id: 'lumbar', label: 'Lumbar arteries', text: 'Four pairs of parietal branches from the back of the aorta, opposite L1 to L4. They pass behind the sympathetic trunk. The fifth pair comes from the median sacral.' },
        { id: 'iliac', label: 'Bifurcation into common iliac arteries', text: 'At L4, a little to the left of the midline, on the supracristal plane. The surface point is just below and to the left of the umbilicus.' },
        { id: 'msacral', label: 'Median sacral artery', text: 'A small unpaired branch from the back of the aorta just above the bifurcation, representing the continuation of the primitive dorsal aorta.' }
      ],
      caption: 'The abdominal aorta from the front. Notice the three kinds of branch: single in front for the gut, paired at the sides for the three paired glands, paired behind for the body wall.' },

    { t: 'facts', title: 'Inferior vena cava',
      items: [
        `Formed at <mark>L5</mark> by the two common iliac veins, <mark>behind the right common iliac artery</mark>. Pierces the central tendon of the diaphragm at <mark>T8</mark>.`,
        `<b>Tributaries</b>: common iliac, third and fourth lumbar, <b>right</b> gonadal, renal, <b>right</b> suprarenal, inferior phrenic and hepatic veins.`,
        `Left gonadal and left suprarenal veins end in the <mark>left renal vein</mark>.`,
        `<b>Development, from below up</b>: right posterior cardinal (sacrocardinal) vein, right supracardinal vein, the supracardinal-subcardinal anastomosis (renal segment), right subcardinal vein, and the hepatic segment from the right vitelline vein.`,
        `The <mark>left renal vein</mark> comes mainly from the anastomosis between the two subcardinal veins, which is why it crosses in front of the aorta.`,
        `<b>Collaterals in IVC obstruction</b>: superficial epigastric to lateral thoracic through the thoracoepigastric vein; inferior to superior epigastric; lumbar veins to the azygos system; and the vertebral venous plexus.`,
        `<b>Cisterna chyli</b>: in front of L1 and L2 between the aorta and the right crus. Receives the intestinal and two lumbar lymph trunks and continues as the thoracic duct through the aortic opening.`
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'A boy with spinal tuberculosis develops a soft swelling in the groin below the inguinal ligament. No bowel sounds, and it does not reduce like a hernia. How did pus from a lumbar vertebra get there?',
      a: `<p>The psoas major arises from the lumbar vertebral bodies and discs and is wrapped in a strong <b>psoas fascia</b>. Pus from the vertebra enters this sheath and tracks down inside it, under the inguinal ligament, to the insertion on the lesser trochanter. It points in the <b>femoral triangle</b> as a psoas abscess and can be mistaken for a femoral hernia or enlarged nodes.</p>` },

    { t: 'fig', title: 'Lumbar plexus: where each nerve leaves psoas',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Right lumbar plexus on psoas, front view</text>
<text x="20" y="46" class="t-s t-soft">lateral border: four nerves. Anterior surface: one. Medial border: two.</text>
<rect x="610" y="80" width="60" height="50" rx="6" class="f-bone k-ink w2"/><rect x="610" y="135" width="60" height="50" rx="6" class="f-bone k-ink w2"/><rect x="610" y="190" width="60" height="50" rx="6" class="f-bone k-ink w2"/><rect x="610" y="245" width="60" height="50" rx="6" class="f-bone k-ink w2"/><rect x="610" y="300" width="60" height="50" rx="6" class="f-bone k-ink w2"/>
<text x="648" y="110" text-anchor="middle" class="t-s">L1</text><text x="648" y="165" text-anchor="middle" class="t-s">L2</text><text x="648" y="220" text-anchor="middle" class="t-s">L3</text><text x="648" y="275" text-anchor="middle" class="t-s">L4</text><text x="648" y="330" text-anchor="middle" class="t-s">L5</text>
<polygon points="604,354 676,354 676,430 640,452 604,420" class="f-bone2 k-ink w2"/>
<g data-hs="ql"><polygon points="300,100 548,100 470,290 240,290" class="f-muscle k-ink w1"/><text x="310" y="124" class="lbl t-s">Quadratus lumborum</text></g>
<g data-hs="iliacus"><polygon points="150,310 452,292 366,468 312,468" class="f-organ k-ink w1"/><text x="262" y="430" class="lbl">Iliacus</text></g>
<g data-hs="psoas"><polygon points="560,70 610,70 610,300 480,470 360,470" class="f-muscle2 k-ink w2"/><text x="524" y="206" class="lbl t-inv">Psoas major</text></g>
<g data-hs="iliohyp"><path d="M520 150 L190 216" class="f-none k-nerve w4 rnd"/><text x="182" y="220" text-anchor="end" class="lbl">Iliohypogastric (L1)</text></g>
<g data-hs="ilioing"><path d="M497 196 L190 276" class="f-none k-nerve w4 rnd"/><text x="182" y="280" text-anchor="end" class="lbl">Ilioinguinal (L1)</text></g>
<g data-hs="lcnt"><path d="M460 270 L175 396" class="f-none k-nerve w4 rnd"/><text x="168" y="394" text-anchor="end" class="lbl">Lateral cutaneous n.</text><text x="168" y="409" text-anchor="end" class="lbl t-s">of thigh (L2, L3)</text></g>
<g data-hs="fem"><path d="M432 326 L366 460" class="f-none k-nerve w8 rnd"/><text x="140" y="498" class="lbl">Femoral nerve (L2, L3, L4)</text><path d="M318 492 L362 464" class="lead"/></g>
<g data-hs="gf"><path d="M556 232 L436 446" class="f-none k-nerve2 w4 rnd"/><text x="502" y="340" class="lbl t-s t-inv">Genitofemoral</text><text x="502" y="353" class="lbl t-s t-inv">(L1, L2)</text></g>
<g data-hs="obt"><path d="M562 362 L596 478" class="f-none k-nerve w4 rnd"/><text x="500" y="502" class="lbl">Obturator (L2, L3, L4)</text></g>
<g data-hs="lst"><path d="M612 336 L648 440" class="f-none k-nerve w4 rnd"/><text x="704" y="470" text-anchor="end" class="lbl t-s">Lumbosacral trunk</text><text x="704" y="483" text-anchor="end" class="lbl t-s">(L4, L5)</text></g>
</svg>`,
      hotspots: [
        { id: 'psoas', label: 'Psoas major', text: 'From the bodies, discs and transverse processes of T12 to L5 to the lesser trochanter. The lumbar plexus forms inside it. Supplied by direct branches of L1 to L3. Chief flexor of the hip.' },
        { id: 'ql', label: 'Quadratus lumborum', text: 'From the iliolumbar ligament and iliac crest to the 12th rib and lumbar transverse processes. It steadies the 12th rib in inspiration. Supplied by T12 to L4.' },
        { id: 'iliacus', label: 'Iliacus', text: 'From the iliac fossa, joining psoas to insert on the lesser trochanter. Supplied by the femoral nerve.' },
        { id: 'iliohyp', label: 'Iliohypogastric nerve', text: 'L1. Lateral border of psoas. Supplies the skin above the pubis and over the upper lateral gluteal region, and the internal oblique and transversus.' },
        { id: 'ilioing', label: 'Ilioinguinal nerve', text: 'L1. Lateral border of psoas, below the iliohypogastric. Runs through the inguinal canal to the skin of the anterior scrotum or labium and upper medial thigh.' },
        { id: 'lcnt', label: 'Lateral cutaneous nerve of the thigh', text: 'L2, L3, posterior divisions. Crosses iliacus and passes under or through the lateral end of the inguinal ligament near the ASIS. Compression there gives meralgia paraesthetica.' },
        { id: 'fem', label: 'Femoral nerve', text: 'L2, L3, L4, posterior divisions. Largest branch. Emerges low on the lateral border and lies in the groove between psoas and iliacus, outside the femoral sheath.' },
        { id: 'gf', label: 'Genitofemoral nerve', text: 'L1, L2. The only nerve to emerge on the anterior surface of psoas. Genital branch: cremaster and scrotal skin. Femoral branch: skin over the femoral triangle.' },
        { id: 'obt', label: 'Obturator nerve', text: 'L2, L3, L4, anterior divisions. Emerges from the medial border of psoas at the pelvic brim and runs on the side wall of the pelvis to the obturator canal.' },
        { id: 'lst', label: 'Lumbosacral trunk', text: 'L4 and L5. Emerges medial to psoas and descends over the ala of the sacrum to join the sacral plexus. L4 divides between the two plexuses, so it is called the nervus furcalis.' }
      ],
      caption: 'The right psoas from the front. Notice that only the genitofemoral nerve pierces the front of the muscle, and only the obturator and lumbosacral trunk leave its medial side.' },

    { t: 'mnemonic', title: 'Branches of the lumbar plexus',
      text: 'I, I Get Leftovers On Fridays',
      expand: `<p><b>I</b>liohypogastric (L1), <b>I</b>lioinguinal (L1), <b>G</b>enitofemoral (L1, L2), <b>L</b>ateral cutaneous nerve of thigh (L2, L3), <b>O</b>bturator (L2, L3, L4), <b>F</b>emoral (L2, L3, L4).</p><p>Femoral and lateral cutaneous come from <b>posterior</b> divisions, obturator from <b>anterior</b> divisions.</p>` },

    { t: 'photo', title: 'The plexus in a classic plate',
      file: 'Gray823.png',
      caption: `<p>Test yourself against the diagram. Find the two L1 nerves crossing quadratus lumborum, the <b>genitofemoral</b> nerve lying on the front of psoas, the <b>femoral</b> nerve in the gutter between psoas and iliacus, and the <b>obturator</b> nerve slipping out medially towards the pelvis.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Atlas plate of the lumbar plexus and its branches on the posterior abdominal wall' },

    { t: 'facts', title: 'Fascia, triangles and autonomics',
      items: [
        `<b>Thoracolumbar fascia</b> has three layers in the lumbar region: posterior (behind erector spinae), middle (between erector spinae and quadratus lumborum) and anterior (in front of quadratus lumborum).`,
        `<b>Inferior lumbar triangle of Petit</b>: iliac crest below, latissimus dorsi behind, external oblique in front. Floor: internal oblique.`,
        `<b>Superior lumbar triangle of Grynfeltt</b>: 12th rib above, quadratus lumborum medially, internal oblique laterally. Floor: transversus aponeurosis. The commoner site of a lumbar hernia.`,
        `<b>Lumbar sympathetic chain</b>: usually four ganglia along the medial border of psoas. The right chain lies behind the IVC, the left beside the aorta.`,
        `<b>Coeliac ganglia</b>: the largest autonomic ganglia, beside the coeliac trunk at L1. They receive the greater splanchnic nerves (T5 to T9). The lesser (T10, T11) and least (T12) splanchnics go to the aorticorenal ganglion and renal plexus.`,
        `<b>Superior hypogastric plexus</b> (presacral nerve): in front of the aortic bifurcation and L5.`
      ] },

    { t: 'table', title: 'Abdominal vertebral levels',
      head: ['Level', 'What happens there'],
      rows: [
        ['T8', 'IVC pierces the diaphragm'],
        ['T10', 'Oesophageal opening'],
        ['T12', 'Aortic opening, coeliac trunk'],
        ['L1', 'Transpyloric plane, SMA, hilum of kidneys, end of spinal cord'],
        ['L1 to L2', 'Renal arteries, cisterna chyli'],
        ['L2', 'Gonadal arteries, portal vein formation, duodenojejunal flexure'],
        ['L3', 'IMA, subcostal plane, third part of duodenum'],
        ['L4', 'Aorta divides, supracristal plane'],
        ['L5', 'IVC forms']
      ] },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Ureteric colic', p: 'A stone sticks at one of the three constrictions. Pain is referred through T11 to L2 from the loin to the groin, and along the genitofemoral nerve to the scrotum or labium majus.' },
        { h: 'Horseshoe kidney', p: 'The fused lower poles cannot pass the inferior mesenteric artery, so the kidney lies low, at L3 to L4. The ureters arch in front of the isthmus and drain poorly, predisposing to stones and infection.' },
        { h: 'Renal transplant', p: 'The left kidney is preferred from a living donor because of its longer vein. It is placed in the iliac fossa, retroperitoneally, with its vessels joined to the iliac vessels and its ureter implanted into the bladder.' },
        { h: 'Lumbar sympathectomy', p: 'The chain is found on the medial border of psoas. Removing the first lumbar ganglion on both sides can cause failure of ejaculation, so L1 is spared.' }
      ] }
  ],
  cards: [
    { q: 'Coverings of the kidney from inside out?', a: 'Fibrous capsule, perirenal fat, renal fascia (Gerota), pararenal fat.' },
    { q: 'Structures at the renal hilum from front to back?', a: 'Vein, artery, pelvis.' },
    { q: 'Which ribs are related to the left kidney?', a: '11th and 12th (right kidney: 12th only).' },
    { q: 'Where is the avascular line of Brodel?', a: 'Posterior surface, just behind the lateral border.' },
    { q: 'Left renal vein passes between which two arteries?', a: 'Aorta behind and superior mesenteric artery in front.' },
    { q: 'Which veins drain into the left renal vein?', a: 'Left suprarenal and left gonadal (and left inferior phrenic).' },
    { q: 'Ureteric bud forms what?', a: 'Ureter, pelvis, calyces and collecting ducts.' },
    { q: 'A horseshoe kidney is held down by which artery?', a: 'Inferior mesenteric artery.' },
    { q: 'Narrowest part of the ureter?', a: 'Vesicoureteric junction (intramural part).' },
    { q: 'Sources of the three suprarenal arteries?', a: 'Inferior phrenic, aorta and renal artery.' },
    { q: 'Embryological origin of the suprarenal medulla?', a: 'Neural crest.' },
    { q: 'Level of the aortic bifurcation?', a: 'L4.' },
    { q: 'Level at which the IVC is formed?', a: 'L5.' },
    { q: 'Which nerve emerges on the anterior surface of psoas?', a: 'Genitofemoral nerve (L1, L2).' },
    { q: 'Which nerve emerges from the medial border of psoas?', a: 'Obturator nerve (and the lumbosacral trunk).' },
    { q: 'Which spinal nerve is the nervus furcalis?', a: 'L4.' },
    { q: 'Floor of the lumbar triangle of Petit?', a: 'Internal oblique.' },
    { q: 'Right renal artery: relation to the IVC?', a: 'Passes behind it.' }
  ],
  quiz: [
    { q: 'The order of structures at the hilum of the kidney from anterior to posterior is:', opts: ['Artery, vein, pelvis', 'Vein, artery, pelvis', 'Pelvis, artery, vein', 'Vein, pelvis, artery'], ans: 1, why: 'Renal vein in front, artery in the middle and pelvis behind. The pelvis being posterior is why it is approached from the back.' },
    { q: 'All of the following are posterior relations of the kidney EXCEPT:', opts: ['Quadratus lumborum', 'Subcostal nerve', 'Ilioinguinal nerve', 'Genitofemoral nerve'], ans: 3, why: 'The genitofemoral nerve emerges on the front of psoas below the kidney and lies behind the ureter. The subcostal, iliohypogastric and ilioinguinal nerves lie behind the kidney.' },
    { q: 'Which structure is a direct (non-peritoneal) anterior relation of the left kidney?', opts: ['Body of the pancreas', 'Stomach', 'Spleen', 'Jejunum'], ans: 0, why: 'The pancreas with the splenic vessels, the suprarenal and the colon touch the left kidney without peritoneum between. Stomach, spleen and jejunum are separated by peritoneum.' },
    { q: 'A kidney is to be opened for removal of a staghorn calculus with least bleeding. The incision is made:', opts: ['Along the lateral convex border', 'On the anterior surface near the hilum', 'On the posterior surface just behind the lateral border', 'Transversely across the upper pole'], ans: 2, why: 'Brodel\'s line lies between the territories of the anterior and posterior divisions of the renal artery, slightly posterior to the lateral border. Segmental arteries are end arteries.' },
    { q: 'A thin young man has left flank pain, haematuria and a left-sided varicocele. Imaging is most likely to show compression of the left renal vein between the aorta and the:', opts: ['Coeliac trunk', 'Inferior mesenteric artery', 'Left renal artery', 'Superior mesenteric artery'], ans: 3, why: 'The left renal vein crosses in front of the aorta just below the origin of the SMA. Compression there is the nutcracker phenomenon, and the left gonadal vein backs up.' },
    { q: 'Which part of the nephron is NOT derived from the metanephric blastema?', opts: ['Collecting duct', 'Bowman capsule', 'Loop of Henle', 'Distal convoluted tubule'], ans: 0, why: 'The ureteric bud forms the collecting system from the collecting ducts to the ureter. The blastema forms the nephron from Bowman capsule to the distal tubule.' },
    { q: 'In a completely duplicated ureter, the ureter draining the upper pole of the kidney opens:', opts: ['Above and lateral to the other ureter', 'Below and medial to the other ureter', 'Into the same orifice', 'Into the opposite side of the trigone'], ans: 1, why: 'Weigert-Meyer rule: the upper pole ureter opens inferomedially and tends to be ectopic and obstructed. The lower pole ureter opens superolaterally and tends to reflux.' },
    { q: 'Regarding the ureter, which statement is FALSE?', opts: ['It is crossed anteriorly by the gonadal vessels', 'It enters the pelvis in front of the bifurcation of the common iliac artery', 'Its abdominal part receives its blood supply from the lateral side', 'Its narrowest part is at the vesicoureteric junction'], ans: 2, why: 'The abdominal ureter is supplied from its medial side (renal, gonadal, aortic branches). The pelvic ureter is supplied from its lateral side.' },
    { q: 'The left suprarenal vein drains into the:', opts: ['Inferior vena cava', 'Left inferior phrenic vein only', 'Left renal vein', 'Hemiazygos vein'], ans: 2, why: 'On the left both the suprarenal and gonadal veins join the left renal vein. On the right both enter the IVC directly.' },
    { q: 'Which of the following is an unpaired branch of the abdominal aorta?', opts: ['Median sacral artery', 'Middle suprarenal artery', 'Inferior phrenic artery', 'Gonadal artery'], ans: 0, why: 'The unpaired branches are the coeliac trunk, superior mesenteric, inferior mesenteric and median sacral arteries.' },
    { q: 'The inferior vena cava is formed at the level of:', opts: ['L3, in front of the aorta', 'L4, to the left of the aorta', 'S1, behind the left common iliac artery', 'L5, behind the right common iliac artery'], ans: 3, why: 'The common iliac veins unite at L5 behind the right common iliac artery. The aorta divides one vertebra higher, at L4.' },
    { q: 'A nerve is seen lying on the anterior surface of psoas major during a retroperitoneal operation. It is the:', opts: ['Femoral nerve', 'Genitofemoral nerve', 'Obturator nerve', 'Ilioinguinal nerve'], ans: 1, why: 'Only the genitofemoral nerve pierces the front of psoas. The femoral and ilioinguinal emerge laterally and the obturator medially.' },
    { q: 'After pelvic surgery a woman cannot adduct her thigh and has numbness on the medial thigh. The injured nerve arises from:', opts: ['Posterior divisions of L2, L3, L4', 'Anterior divisions of L4, L5, S1', 'Anterior divisions of L2, L3, L4', 'Posterior divisions of L4, L5, S1'], ans: 2, why: 'The obturator nerve comes from the anterior divisions of L2 to L4 and runs on the side wall of the pelvis, where it is at risk. The femoral nerve comes from the posterior divisions of the same roots.' },
    { q: 'The suprarenal medulla develops from:', opts: ['Neural crest cells', 'Intermediate mesoderm', 'Coelomic epithelium', 'Endoderm of the foregut'], ans: 0, why: 'Chromaffin cells are modified postganglionic sympathetic neurons of neural crest origin. The cortex comes from the coelomic epithelium (mesoderm).' }
  ]
});
