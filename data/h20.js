ANAT.lesson({
  id: 'h20',
  hour: 20,
  module: 'thorax',
  title: 'The heart and its sac',
  hook: 'A twisted double pump in a tough bag, fed by two small arteries that fill while it rests. Learn which wall faces where and which artery feeds what.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Push your fist into a half-filled balloon. Your fist is the heart, the balloon skin touching it is the <b>visceral pericardium</b>, the outer skin is the <b>parietal pericardium</b>, and the thin film of fluid between lets the fist move without friction. Now put the whole thing inside a stiff leather pouch, the <b>fibrous pericardium</b>, that cannot stretch in a hurry.</p>
<p>The heart itself is a <mark>two-storey house with four rooms</mark>, but the house is rotated to the left. So the right rooms face the front, the left rooms face the back, and only the tip of the left ventricle peeps out as the apex.</p>
<p>The house has its own plumbing (two coronary arteries, one big drain called the coronary sinus) and its own wiring (the conducting system). Exams ask which pipe feeds which wire.</p>` },

    { t: 'fig', title: 'The heart from the front, with its arteries',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Sternocostal surface and the coronary arteries</text>
<rect x="205" y="60" width="38" height="110" class="f-vein k-ink w2"/><text x="224" y="52" text-anchor="middle" class="t-s t-soft">SVC</text>
<path d="M275 186 L275 105 C275 45 395 40 410 95 L378 104 C368 78 318 80 318 112 L318 186 Z" class="f-art k-ink w2"/><text x="340" y="46" text-anchor="middle" class="t-s t-soft">Aorta</text>
<path d="M330 196 C335 150 372 128 428 118 L436 146 C402 152 384 168 380 198 Z" class="f-vein k-ink w2"/><text x="444" y="112" class="t-s t-soft">Pulmonary trunk</text>
<g data-hs="rv"><path d="M215 160 C185 220 185 330 225 395 C300 425 400 440 495 440 C530 440 545 410 535 380 C520 290 480 210 430 165 C390 150 300 150 215 160 Z" class="f-c k-ink w2"/><text x="345" y="335" text-anchor="middle" class="lbl">Right ventricle</text></g>
<g data-hs="ra"><path d="M215 160 C185 220 185 330 225 395 C240 400 250 402 262 405 C245 330 255 240 297 178 C270 166 240 161 215 160 Z" class="f-b k-ink w1"/><text x="221" y="268" text-anchor="middle" class="lbl t-s">Right</text><text x="221" y="283" text-anchor="middle" class="lbl t-s">atrium</text></g>
<g data-hs="lv"><path d="M397 168 C420 250 450 350 470 438 C485 440 490 440 495 440 C530 440 545 410 535 380 C520 290 480 210 430 165 Z" class="f-a k-ink w1"/><text x="498" y="378" text-anchor="middle" class="lbl t-s">Left</text><text x="498" y="392" text-anchor="middle" class="lbl t-s">ventricle</text></g>
<g data-hs="rca"><path d="M300 174 C272 200 256 250 250 320 C248 360 252 390 264 404" class="f-none k-art w6 rnd"/><path d="M286 192 C262 184 246 176 236 164" class="f-none k-art w3 rnd"/><line x1="150" y1="330" x2="247" y2="334" class="lead"/><text x="8" y="334" class="lbl t-art">Right coronary artery</text></g>
<g data-hs="rmarg"><path d="M252 372 C300 408 380 426 450 430" class="f-none k-art w4 rnd"/><line x1="150" y1="466" x2="320" y2="416" class="lead"/><text x="60" y="482" class="lbl t-art">Right marginal a.</text></g>
<g data-hs="lca"><path d="M322 178 L394 172" class="f-none k-art w6 dash"/><line x1="501" y1="146" x2="396" y2="169" class="lead"/><text x="505" y="150" class="lbl t-art">Left coronary a. (stem)</text></g>
<g data-hs="cx"><path d="M395 172 C440 180 480 212 503 252" class="f-none k-art w6 rnd"/><path d="M494 232 C514 290 526 340 530 384" class="f-none k-art w4 rnd"/><line x1="561" y1="231" x2="507" y2="248" class="lead"/><text x="565" y="235" class="lbl t-art">Circumflex a.</text></g>
<ellipse cx="452" cy="190" rx="26" ry="14" class="f-b k-ink w2"/>
<g data-hs="lad"><path d="M395 172 C420 250 450 350 468 436" class="f-none k-art w6 rnd"/><line x1="470" y1="484" x2="468" y2="442" class="lead"/><text x="440" y="500" class="lbl t-art">Anterior interventricular a. (LAD)</text></g>
<g data-hs="diag"><path d="M424 268 C445 290 470 312 492 332" class="f-none k-art w4 rnd"/><line x1="571" y1="296" x2="496" y2="330" class="lead"/><text x="575" y="300" class="lbl t-art">Diagonal branch</text></g>
<text x="20" y="60" class="t-s t-soft">patient's right</text><text x="700" y="60" text-anchor="end" class="t-s t-soft">patient's left</text>
</svg>`,
      hotspots: [
        { id: 'rv', label: 'Right ventricle', text: 'Forms most of the sternocostal surface and most of the inferior border. It is the chamber most likely to be hit by a stab wound in the front of the chest.' },
        { id: 'ra', label: 'Right atrium', text: 'Forms the whole right border of the heart, between the SVC and IVC. The right coronary artery runs in the atrioventricular groove between it and the right ventricle.' },
        { id: 'lv', label: 'Left ventricle', text: 'Only a strip shows in front. It forms the apex, most of the left border and the left two thirds of the diaphragmatic surface. Apex beat: 5th left space just medial to the midclavicular line.' },
        { id: 'rca', label: 'Right coronary artery', text: 'From the anterior aortic sinus. Emerges between the pulmonary trunk and right auricle and runs in the coronary sulcus. Early branch: SA nodal artery (in about 60%). At the crux it gives the AV nodal artery.' },
        { id: 'rmarg', label: 'Right marginal artery', text: 'Runs along the inferior border towards the apex, with the small cardiac vein. Supplies the right ventricle.' },
        { id: 'lca', label: 'Left coronary artery', text: 'From the left posterior aortic sinus. A short, wide stem hidden behind the pulmonary trunk. It emerges between the trunk and the left auricle and divides into the anterior interventricular and circumflex arteries.' },
        { id: 'lad', label: 'Anterior interventricular artery (LAD)', text: 'Descends in the anterior interventricular groove with the great cardiac vein. Septal branches feed the anterior two thirds of the septum and the bundle branches. The artery most often blocked: the widow maker.' },
        { id: 'diag', label: 'Diagonal branch', text: 'One or more branches of the LAD that run over the anterior wall of the left ventricle.' },
        { id: 'cx', label: 'Circumflex artery', text: 'Winds round the left border in the coronary sulcus and gives the left (obtuse) marginal artery. It supplies the left atrium and the lateral wall of the left ventricle, and the SA node in about 40%.' }
      ],
      caption: 'Front view. The dashed red line is the left coronary stem hidden behind the pulmonary trunk. Notice how little of the left ventricle faces the front.' },

    { t: 'facts', title: 'The pericardium',
      items: [
        `Three layers of covering: <b>fibrous pericardium</b>, then serous pericardium in two layers, parietal and visceral (the <mark>epicardium</mark>).`,
        `The fibrous sac is fused below with the <mark>central tendon of the diaphragm</mark> and above with the coats of the great vessels.`,
        `<mark>Fibrous and parietal layers are supplied by the phrenic nerve</mark> and feel pain. The visceral layer is insensitive.`,
        `<mark>Transverse sinus</mark>: a tunnel between the arterial end (aorta and pulmonary trunk, in front) and the venous end (SVC and atria, behind). The surgeon passes a finger or clamp through it to control both great arteries.`,
        `<mark>Oblique sinus</mark>: a blind pocket <mark>behind the left atrium</mark>, bounded by the pulmonary veins and IVC. It lets the atrium expand.`,
        `<b>Pericardiocentesis</b>: through the left costoxiphoid angle, needle aimed upwards and backwards towards the left shoulder. Alternative: the left 5th or 6th space close to the sternum, through the bare area.`,
        `<mark>Cardiac tamponade</mark>: the stiff fibrous sac cannot stretch quickly, so even a small rapid bleed squeezes the heart. Beck's triad: low blood pressure, raised jugular venous pressure, muffled heart sounds.`
      ] },

    { t: 'table', title: 'Which chamber forms which face',
      head: ['Part of the heart', 'Formed by', 'Note'],
      rows: [
        ['Sternocostal surface', 'Mostly <mark>right ventricle</mark>', 'Also right atrium and a strip of left ventricle'],
        ['Diaphragmatic surface', 'Left two thirds left ventricle, right third right ventricle', 'Rests on the central tendon'],
        ['Base (posterior surface)', 'Mostly <mark>left atrium</mark>', 'Oesophagus lies directly behind it'],
        ['Apex', 'Left ventricle', '5th left space, just medial to the midclavicular line'],
        ['Right border', 'Right atrium', 'SVC above, IVC below'],
        ['Left border', 'Left ventricle and left auricle', 'Convex, oblique'],
        ['Inferior border', 'Right ventricle, left ventricle near the apex', 'Right marginal artery runs here'],
        ['Crux', 'Meeting of the coronary and posterior interventricular sulci', 'AV nodal artery arises here']
      ] },

    { t: 'photo', title: 'The heart shadow on a chest film',
      file: 'Mediastinal structures on chest X-ray, annotated.jpg',
      caption: `<p>Read the borders from above down. <b>Right border</b>: superior vena cava, then <mark>right atrium</mark>. <b>Left border</b>: aortic knuckle (arch), pulmonary trunk, left auricle, then <mark>left ventricle</mark>. The right ventricle forms no border on a frontal film because it faces forwards. The left atrium is hidden at the back, and when it enlarges it straightens the left border and splays the carina.</p>`,
      credit: 'Mikael Haggstrom, CC BY-SA 3.0',
      alt: 'Posteroanterior chest radiograph with the outlines of the mediastinal structures drawn on it' },

    { t: 'fig', title: 'Inside the right atrium',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="24" class="t-h">Right atrium opened from the right side</text>
<rect x="268" y="34" width="84" height="64" class="f-vein k-ink w2"/><text x="310" y="68" text-anchor="middle" class="t-b t-inv">SVC</text>
<rect x="250" y="436" width="92" height="62" class="f-vein k-ink w2"/><text x="296" y="476" text-anchor="middle" class="t-b t-inv">IVC</text>
<path d="M260 90 C200 130 190 380 250 440 L345 440 C420 468 560 468 592 380 C615 300 600 180 550 130 C500 85 400 82 350 90 Z" class="f-c k-ink w2"/>
<g data-hs="sinus"><path d="M262 92 C204 132 194 378 252 438 L288 438 C262 380 268 180 305 94 Z" class="f-b k-none"/><line x1="108" y1="224" x2="228" y2="240" class="lead"/><text x="8" y="222" class="lbl">Sinus venarum</text><text x="8" y="238" class="lbl t-s">(smooth part)</text></g>
<g data-hs="pectinate"><path d="M297 125 L520 125 M291 145 L548 145 M286 165 L562 165 M281 185 L572 185 M278 205 L580 205" class="f-none k-muscle w4 rnd"/><line x1="570" y1="76" x2="522" y2="122" class="lead"/><text x="585" y="70" text-anchor="middle" class="lbl">Musculi pectinati</text></g>
<g data-hs="crista"><path d="M305 96 C270 180 262 380 290 436" class="f-none k-muscle w8 rnd"/><line x1="122" y1="326" x2="264" y2="326" class="lead"/><text x="8" y="330" class="lbl">Crista terminalis</text></g>
<g data-hs="sanode"><ellipse cx="300" cy="110" rx="13" ry="8" class="f-nerve k-ink w2"/><line x1="70" y1="108" x2="286" y2="110" class="lead"/><text x="8" y="112" class="lbl">SA node</text></g>
<ellipse cx="535" cy="330" rx="60" ry="100" class="f-white k-ink w3"/><text x="542" y="350" text-anchor="middle" class="t-s t-soft">Tricuspid</text><text x="542" y="364" text-anchor="middle" class="t-s t-soft">orifice</text>
<g data-hs="limbus"><path d="M344 300 C338 234 422 234 418 300" class="f-none k-C w6 rnd"/><text x="382" y="228" text-anchor="middle" class="lbl">Limbus fossae ovalis</text></g>
<g data-hs="fossa"><ellipse cx="380" cy="294" rx="32" ry="40" class="f-white k-ink w2"/><text x="380" y="292" text-anchor="middle" class="lbl t-s">Fossa</text><text x="380" y="306" text-anchor="middle" class="lbl t-s">ovalis</text></g>
<g data-hs="koch"><polygon points="484,264 398,370 426,406 488,398 475,330" class="f-a k-ink w1"/><line x1="398" y1="370" x2="484" y2="264" class="f-none k-D w4 rnd"/><line x1="575" y1="498" x2="458" y2="386" class="lead"/><text x="530" y="512" class="lbl">Triangle of Koch</text></g>
<g data-hs="cs"><circle cx="412" cy="390" r="15" class="f-vein k-ink w2"/><line x1="410" y1="498" x2="412" y2="407" class="lead"/><text x="352" y="512" class="lbl">Coronary sinus opening</text></g>
<g data-hs="avnode"><circle cx="470" cy="293" r="7" class="f-nerve k-ink w2"/><line x1="611" y1="258" x2="478" y2="290" class="lead"/><text x="615" y="262" class="lbl">AV node</text></g>
<g data-hs="eust"><path d="M338 436 C348 412 364 404 384 402" class="f-none k-B w4 rnd"/><line x1="95" y1="420" x2="340" y2="430" class="lead"/><text x="8" y="424" class="lbl">Valve of IVC</text><text x="8" y="440" class="lbl t-s">(Eustachian)</text></g>
<text x="700" y="46" text-anchor="end" class="t-s t-soft">front of the heart is to the right</text>
</svg>`,
      hotspots: [
        { id: 'sinus', label: 'Sinus venarum', text: 'The smooth posterior part between the two caval openings. It develops from the right horn of the sinus venosus.' },
        { id: 'pectinate', label: 'Musculi pectinati', text: 'Comb-like ridges of the rough anterior part and auricle, which develop from the primitive atrium. They run forwards from the crista terminalis.' },
        { id: 'crista', label: 'Crista terminalis', text: 'A muscular ridge from the SVC opening to the IVC opening that separates smooth from rough. On the outside it is marked by the sulcus terminalis.' },
        { id: 'sanode', label: 'SA node', text: 'The pacemaker. Lies at the upper end of the crista terminalis, at the junction of the SVC and right atrium, just under the epicardium. Supplied by the right coronary artery in about 60%.' },
        { id: 'fossa', label: 'Fossa ovalis', text: 'The floor of the fossa is the septum primum. A probe-patent foramen ovale persists in a fair number of normal adults.' },
        { id: 'limbus', label: 'Limbus fossae ovalis', text: 'The raised upper and anterior margin of the fossa. It is the free edge of the septum secundum.' },
        { id: 'eust', label: 'Valve of the IVC (Eustachian)', text: 'A crescentic fold in front of the IVC opening. In the fetus it steers oxygenated IVC blood through the foramen ovale. The coronary sinus has its own small valve (Thebesian).' },
        { id: 'cs', label: 'Opening of the coronary sinus', text: 'Lies between the IVC opening and the tricuspid orifice. It forms the base of the triangle of Koch.' },
        { id: 'koch', label: 'Triangle of Koch', text: 'Bounded by the tendon of Todaro (green line), the attachment of the septal leaflet of the tricuspid valve, and the opening of the coronary sinus. It contains the AV node.' },
        { id: 'avnode', label: 'AV node', text: 'Lies at the apex of the triangle of Koch in the lower part of the interatrial septum. Supplied by the right coronary artery in about 80 to 90% of hearts (the dominant artery).' }
      ],
      caption: 'Schematic of the right atrium with its lateral wall removed. Notice that both nodes are right atrial structures: SA node at the top of the crista, AV node in the triangle of Koch.' },

    { t: 'photo', title: 'Gray\'s plate: right side of the heart',
      file: 'Gray493.png',
      caption: `<p>The real thing, opened. In the atrium find the oval depression of the <b>fossa ovalis</b> with its raised limbus, and the comb-like musculi pectinati. In the ventricle look for the rough <mark>trabeculae carneae</mark>, the papillary muscles tied to the tricuspid cusps by chordae tendineae, and the smooth funnel (infundibulum) leading up to the pulmonary valve.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of the interior of the right atrium and right ventricle' },

    { t: 'facts', title: 'Ventricles, left atrium and septum',
      items: [
        `<b>Right ventricle</b>: rough inflow part with trabeculae carneae, smooth outflow part called the <mark>infundibulum (conus arteriosus)</mark>. The <mark>supraventricular crest</mark> separates the two.`,
        `Right ventricle has <b>three papillary muscles</b>: anterior (largest), posterior and septal.`,
        `The <mark>septomarginal trabecula (moderator band)</mark> runs from the septum to the base of the anterior papillary muscle and <mark>carries the right bundle branch</mark>.`,
        `<b>Left atrium</b>: smooth walled, receives four pulmonary veins. Pectinate muscles only in its auricle. It forms the base of the heart and lies in front of the oesophagus.`,
        `<b>Left ventricle</b>: wall about <mark>three times thicker</mark> than the right, cavity circular in section, <b>two papillary muscles</b> (anterior and posterior). The smooth outflow part is the aortic vestibule.`,
        `Interventricular septum: thick muscular part and a small <mark>membranous part</mark> just below the aortic valve.`,
        `The <mark>septal cusp of the tricuspid valve is attached across the membranous septum</mark>. So the part above the cusp separates the left ventricle from the right atrium (atrioventricular part).`,
        `The posterior papillary muscle of the left ventricle has a single blood supply (posterior interventricular artery), so it is the one that ruptures after an inferior infarct.`
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'During bypass surgery the surgeon hooks a finger behind the aorta and pulmonary trunk. Which space is the finger in, and what lies behind the finger?',
      a: `<p>The <mark>transverse sinus of the pericardium</mark>. In front of the finger are the ascending aorta and pulmonary trunk (the arterial end of the heart tube). Behind it are the superior vena cava and the atria (the venous end). The sinus forms when the dorsal mesocardium breaks down.</p>` },

    { t: 'fig', title: 'Where the valves are and where you hear them',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Valves behind the sternum, sounds on the chest</text>
<text x="130" y="56" class="t-s t-soft">patient's right</text><text x="600" y="56" text-anchor="end" class="t-s t-soft">patient's left</text>
<g class="f-bone2 k-ink w1"><rect x="130" y="92" width="172" height="16" rx="6"/><rect x="130" y="147" width="172" height="16" rx="6"/><rect x="130" y="202" width="172" height="16" rx="6"/><rect x="130" y="257" width="172" height="16" rx="6"/><rect x="130" y="312" width="172" height="16" rx="6"/><rect x="418" y="92" width="182" height="16" rx="6"/><rect x="418" y="147" width="182" height="16" rx="6"/><rect x="418" y="202" width="182" height="16" rx="6"/><rect x="418" y="257" width="182" height="16" rx="6"/><rect x="418" y="312" width="182" height="16" rx="6"/></g>
<g class="t-s"><text x="138" y="104">2</text><text x="138" y="159">3</text><text x="138" y="214">4</text><text x="138" y="269">5</text><text x="138" y="324">6</text><text x="586" y="104">2</text><text x="586" y="159">3</text><text x="586" y="214">4</text><text x="586" y="269">5</text><text x="586" y="324">6</text></g>
<rect x="300" y="46" width="120" height="312" rx="14" class="f-bone k-ink w2"/>
<line x1="572" y1="68" x2="572" y2="352" class="f-none k-soft w2 dash"/><text x="572" y="372" text-anchor="middle" class="t-s t-soft">midclavicular line</text>
<g data-hs="angle"><line x1="300" y1="100" x2="420" y2="100" class="f-none k-ink w4"/><text x="292" y="84" text-anchor="end" class="lbl">Sternal angle, 2nd cartilage</text></g>
<g data-hs="aa"><line x1="350" y1="172" x2="294" y2="138" class="f-none k-C w2 dash"/><circle cx="282" cy="128" r="15" class="f-C k-ink w2"/><text x="260" y="133" text-anchor="end" class="lbl">Aortic area</text></g>
<g data-hs="pa"><circle cx="438" cy="128" r="15" class="f-B k-ink w2"/><text x="460" y="133" class="lbl">Pulmonary area</text></g>
<g data-hs="ta"><line x1="350" y1="296" x2="400" y2="293" class="f-none k-D w2 dash"/><circle cx="414" cy="292" r="15" class="f-D k-ink w2"/><text x="436" y="297" class="lbl">Tricuspid area</text></g>
<g data-hs="ma"><line x1="406" y1="238" x2="543" y2="286" class="f-none k-E w2 dash"/><circle cx="556" cy="292" r="15" class="f-E k-ink w2"/><text x="578" y="297" class="lbl">Mitral area</text></g>
<g data-hs="pv"><line x1="406" y1="150" x2="446" y2="140" class="f-none k-B w8 rnd"/><line x1="602" y1="186" x2="452" y2="148" class="lead"/><text x="606" y="190" class="lbl">Pulmonary valve</text></g>
<g data-hs="av"><line x1="350" y1="172" x2="392" y2="190" class="f-none k-C w8 rnd"/><line x1="95" y1="176" x2="346" y2="174" class="lead"/><text x="8" y="180" class="lbl">Aortic valve</text></g>
<g data-hs="mv"><line x1="366" y1="214" x2="406" y2="238" class="f-none k-E w8 rnd"/><line x1="602" y1="236" x2="410" y2="236" class="lead"/><text x="606" y="240" class="lbl">Mitral valve</text></g>
<g data-hs="tv"><line x1="322" y1="236" x2="352" y2="300" class="f-none k-D w8 rnd"/><line x1="118" y1="244" x2="322" y2="246" class="lead"/><text x="8" y="248" class="lbl">Tricuspid valve</text></g>
<text x="360" y="412" text-anchor="middle" class="t-s t-soft">thick bars = valves; circles = where each is heard; dashed lines = direction the sound is carried</text>
</svg>`,
      hotspots: [
        { id: 'angle', label: 'Sternal angle', text: 'Marks the second costal cartilage. The second spaces on either side of it are the aortic (right) and pulmonary (left) areas.' },
        { id: 'pv', label: 'Pulmonary valve', text: 'Highest and most superficial valve. Lies behind the sternal end of the left third costal cartilage. It has two anterior cusps and one posterior cusp.' },
        { id: 'av', label: 'Aortic valve', text: 'Behind the left half of the sternum at the level of the third intercostal space. One anterior and two posterior cusps. The coronary arteries arise from the anterior and left posterior sinuses of Valsalva.' },
        { id: 'mv', label: 'Mitral valve', text: 'Behind the left half of the sternum opposite the fourth costal cartilage. Two cusps, anterior (aortic) and posterior. Admits two fingers.' },
        { id: 'tv', label: 'Tricuspid valve', text: 'Behind the right half of the sternum opposite the fourth and fifth spaces. Three cusps: anterior, posterior and septal. Admits three fingers.' },
        { id: 'aa', label: 'Aortic area', text: 'Right second intercostal space at the sternal border. The sound is carried up the ascending aorta, which swings to the right.' },
        { id: 'pa', label: 'Pulmonary area', text: 'Left second intercostal space at the sternal border, almost directly over the pulmonary trunk.' },
        { id: 'ta', label: 'Tricuspid area', text: 'Lower end of the sternum, at the left lower sternal border (fourth and fifth spaces).' },
        { id: 'ma', label: 'Mitral area', text: 'At the apex beat: fifth left intercostal space just medial to the midclavicular line. Mitral murmurs are carried towards the apex, or to the axilla in regurgitation.' }
      ],
      caption: 'Front of the chest with the sternum and costal cartilages 2 to 6. Notice the order of the valves from above down spells P A M T, and that none except the pulmonary is heard directly over itself.' },

    { t: 'table', title: 'Valve position against listening post',
      head: ['Valve', 'Surface marking', 'Auscultation area'],
      rows: [
        ['Pulmonary', 'Sternal end of left 3rd costal cartilage', 'Left 2nd space, sternal border'],
        ['Aortic', 'Left half of sternum, 3rd space', 'Right 2nd space, sternal border'],
        ['Mitral', 'Left half of sternum, 4th cartilage', 'Apex: left 5th space, medial to midclavicular line'],
        ['Tricuspid', 'Right half of sternum, 4th and 5th spaces', 'Lower end of the sternum']
      ] },

    { t: 'facts', title: 'Valves, skeleton and wiring',
      items: [
        `Semilunar cusps have a central <b>nodule</b> and thin <b>lunules</b> on each side. Behind each aortic cusp is a <mark>sinus of Valsalva</mark>.`,
        `Aortic sinuses: <mark>anterior gives the right coronary artery, left posterior gives the left coronary artery</mark>, right posterior is the non-coronary sinus.`,
        `Atrioventricular cusps are held by chordae tendineae. Papillary muscles do not open the valves. They stop the cusps from everting in systole.`,
        `<b>Fibrous skeleton</b>: four fibrous rings and two trigones. It anchors the valves and <mark>electrically insulates atria from ventricles</mark>, so the impulse can pass only through the bundle of His.`,
        `Pathway: SA node, atrial muscle, AV node, <mark>bundle of His</mark> (pierces the right fibrous trigone, runs along the membranous septum), right and left bundle branches, Purkinje fibres.`,
        `<mark>SA node artery: right coronary in about 60%</mark>, circumflex in the rest.`,
        `<mark>AV node artery: right coronary in about 80 to 90%</mark> (from whichever artery is dominant, at the crux).`,
        `Bundle of His and the bundle branches: mainly <mark>septal branches of the LAD</mark>. An inferior infarct therefore gives AV nodal block, an anterior infarct gives bundle branch block.`
      ] },

    { t: 'table', title: 'Right against left coronary artery',
      head: ['', 'Right coronary', 'Left coronary'],
      rows: [
        ['Origin', 'Anterior aortic sinus', 'Left posterior aortic sinus'],
        ['Emerges between', 'Pulmonary trunk and right auricle', 'Pulmonary trunk and left auricle'],
        ['Main branches', 'SA nodal, right marginal, <mark>posterior interventricular</mark>, AV nodal', '<mark>Anterior interventricular (LAD)</mark> with diagonal and septal branches; circumflex with left marginal'],
        ['Chambers', 'Right atrium, most of right ventricle, part of the diaphragmatic left ventricle', 'Left atrium, most of left ventricle, a strip of right ventricle beside the groove'],
        ['Septum', 'Posterior one third', '<mark>Anterior two thirds</mark>'],
        ['Conducting tissue', 'SA node and AV node (usually)', 'Bundle branches']
      ] },

    { t: 'photo', title: 'A left coronary angiogram',
      file: 'Angiography coronary stenosis 01.jpg',
      caption: `<p>Contrast has been injected into the mouth of the <b>left coronary artery</b>. Trace the short stem as it divides into two: one branch runs down the front of the septum (the anterior interventricular artery) and the other curls around the left side in the atrioventricular groove (the circumflex). The arrows mark a critical narrowing of the stem and the circumflex. A block of the stem cuts off both branches at once.</p>`,
      credit: 'Maria A Pantaleo and colleagues, CC BY 2.0',
      alt: 'Coronary angiogram showing the left coronary artery and its branches with arrows on a narrowed segment' },

    { t: 'facts', title: 'Coronary facts examiners love',
      items: [
        `<mark>Dominance is decided by which artery gives the posterior interventricular artery</mark>. The right coronary does so in most hearts (right dominance).`,
        `The <mark>anterior interventricular artery is the most commonly occluded</mark>, then the right coronary, then the circumflex.`,
        `Coronaries are anatomically connected by small anastomoses but behave as <mark>functional end arteries</mark>. A sudden block causes infarction.`,
        `The coronary arteries <mark>fill mainly in diastole</mark>, when the myocardium relaxes and the aortic cusps close. Fast heart rates shorten diastole and starve the left ventricle.`,
        `Sympathetic supply: <mark>T1 to T5</mark>, through the cervical and upper thoracic ganglia and the cardiac plexuses. Parasympathetic: vagus (slows the heart, acts mainly on the nodes).`,
        `Pain fibres travel with the sympathetic nerves to T1 to T4 or T5, so <mark>angina is referred to the chest and the medial side of the left arm</mark> (T1, T2 through the intercostobrachial nerve).`,
        `The superficial cardiac plexus lies below the arch of the aorta. The deep plexus lies in front of the tracheal bifurcation.`
      ] },

    { t: 'fig', title: 'The veins, seen from behind',
      svg: `<svg viewBox="0 0 720 460">
<text x="20" y="26" class="t-h">Back of the heart: everything drains to the coronary sinus</text>
<path d="M180 170 C150 250 200 380 300 430 C340 445 380 420 430 380 C500 320 560 250 570 180 C575 120 520 80 440 80 L260 80 C210 90 190 130 180 170 Z" class="f-c k-ink w2"/>
<path d="M180 170 C190 130 210 90 260 80 L440 80 C520 80 575 120 570 180 L568 196 C440 224 300 224 182 196 Z" class="f-b k-ink w1"/>
<line x1="474" y1="82" x2="474" y2="210" class="f-none k-soft w2 dash"/>
<text x="345" y="150" text-anchor="middle" class="t-s t-soft t-b">LEFT ATRIUM</text><text x="505" y="140" text-anchor="middle" class="t-s t-soft t-b">RA</text>
<text x="250" y="300" text-anchor="middle" class="t-s t-soft t-b">LV</text><text x="482" y="290" text-anchor="middle" class="t-s t-soft t-b">RV</text>
<circle cx="232" cy="122" r="11" class="f-art k-ink w1"/><circle cx="238" cy="164" r="11" class="f-art k-ink w1"/><circle cx="420" cy="118" r="11" class="f-art k-ink w1"/><circle cx="426" cy="162" r="11" class="f-art k-ink w1"/>
<circle cx="528" cy="100" r="16" class="f-vein k-ink w2"/><circle cx="538" cy="170" r="18" class="f-vein k-ink w2"/>
<text x="528" y="104" text-anchor="middle" class="t-s t-inv">SVC</text><text x="538" y="174" text-anchor="middle" class="t-s t-inv">IVC</text>
<g data-hs="cs"><path d="M252 206 C320 222 420 222 500 202" class="f-none k-vein w12 rnd"/><text x="385" y="248" text-anchor="middle" class="lbl t-vein">Coronary sinus</text></g>
<g data-hs="gcv"><path d="M170 262 C176 226 205 206 252 206" class="f-none k-vein w6 rnd"/><line x1="138" y1="290" x2="170" y2="266" class="lead"/><text x="8" y="304" class="lbl t-vein">Great cardiac vein</text></g>
<g data-hs="oblique"><path d="M310 104 C300 150 282 186 262 204" class="f-none k-vein w4 rnd"/><line x1="196" y1="64" x2="306" y2="104" class="lead"/><text x="8" y="66" class="lbl t-vein">Oblique vein (of Marshall)</text></g>
<g data-hs="pvlv"><path d="M300 338 C300 290 318 246 338 218" class="f-none k-vein w4 rnd"/><line x1="125" y1="378" x2="298" y2="340" class="lead"/><text x="8" y="382" class="lbl t-vein">Posterior vein of</text><text x="8" y="398" class="lbl t-vein">left ventricle</text></g>
<g data-hs="mcv"><path d="M462 214 C442 292 392 382 326 428" class="f-none k-vein w6 rnd"/><line x1="541" y1="336" x2="420" y2="332" class="lead"/><text x="545" y="340" class="lbl t-vein">Middle cardiac vein</text></g>
<g data-hs="pda"><path d="M478 216 C458 296 408 388 342 434" class="f-none k-art w3 rnd"/><line x1="396" y1="440" x2="350" y2="431" class="lead"/><text x="400" y="446" class="lbl t-art">Posterior interventricular a.</text></g>
<g data-hs="scv"><path d="M572 216 C556 206 530 202 502 202" class="f-none k-vein w4 rnd"/><line x1="592" y1="226" x2="570" y2="214" class="lead"/><text x="590" y="240" class="lbl t-vein">Small cardiac vein</text></g>
<text x="20" y="446" class="t-s t-soft">posterior view: patient's left is on your left</text>
</svg>`,
      hotspots: [
        { id: 'cs', label: 'Coronary sinus', text: 'About 3 cm long, in the posterior part of the coronary sulcus between left atrium and left ventricle. Opens into the right atrium. It is the remnant of the left horn of the sinus venosus.' },
        { id: 'gcv', label: 'Great cardiac vein', text: 'Starts at the apex, ascends with the anterior interventricular artery, then turns left with the circumflex artery to become the coronary sinus.' },
        { id: 'oblique', label: 'Oblique vein of the left atrium', text: 'A tiny vein on the back of the left atrium. It is the remnant of the left common cardinal vein, as is the ligament of the left vena cava above it.' },
        { id: 'pvlv', label: 'Posterior vein of the left ventricle', text: 'Runs up the diaphragmatic surface of the left ventricle to the coronary sinus.' },
        { id: 'mcv', label: 'Middle cardiac vein', text: 'Runs in the posterior interventricular groove with the posterior interventricular artery and enters the right end of the sinus.' },
        { id: 'pda', label: 'Posterior interventricular artery', text: 'Its artery of origin defines dominance. Usually from the right coronary artery. Supplies the posterior third of the septum and the diaphragmatic surface.' },
        { id: 'scv', label: 'Small cardiac vein', text: 'Travels with the right marginal artery and then in the right part of the coronary sulcus to the sinus.' }
      ],
      caption: 'Posterior and inferior surfaces of the heart. Notice the pairings: great vein with the LAD, middle vein with the posterior interventricular artery, small vein with the right marginal artery.' },

    { t: 'reveal', title: 'Which veins skip the coronary sinus?',
      q: 'Name the veins of the heart that do not drain into the coronary sinus.',
      a: `<p>The <mark>anterior cardiac veins</mark> (three or four small veins on the front of the right ventricle) cross the coronary sulcus and open <b>directly into the right atrium</b>. The <mark>venae cordis minimae (Thebesian veins)</mark> open directly into all four chambers, mostly the right atrium and right ventricle.</p>` },

    { t: 'table', title: 'Congenital defects tied to anatomy',
      head: ['Defect', 'Anatomy', 'Remember'],
      rows: [
        ['Atrial septal defect', '<mark>Ostium secundum type is the commonest</mark>: septum primum resorbed too much or septum secundum too short', 'Defect at the fossa ovalis'],
        ['Ventricular septal defect', '<mark>Membranous part is the commonest site</mark>', 'Commonest congenital heart defect overall'],
        ['Patent ductus arteriosus', 'Left sixth arch artery stays open between the left pulmonary artery and the arch', 'Continuous machinery murmur; left recurrent laryngeal nerve hooks it'],
        ['Coarctation, preductal', 'Narrowing proximal to the ductus', 'Infantile type; lower body fed through the ductus'],
        ['Coarctation, postductal', 'Narrowing distal to the ductus', 'Adult type; collaterals; <mark>notching of ribs 3 to 8</mark>'],
        ['Tetralogy of Fallot', 'Pulmonary stenosis, overriding aorta, VSD, right ventricular hypertrophy', 'Infundibular septum displaced forwards; boot-shaped heart']
      ] },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Collaterals in coarctation', p: 'Blood bypasses the narrowing from the subclavian artery into the internal thoracic artery, then through anterior intercostal arteries into the posterior intercostal arteries, where it flows backwards into the descending aorta. The enlarged, tortuous posterior intercostal arteries notch the lower borders of the ribs. The first two ribs are spared because their arteries come from the costocervical trunk, not the aorta.' },
        { h: 'Inferior wall infarct with heart block', p: 'The right coronary artery supplies the diaphragmatic surface and, in most people, the AV node. Blocking it gives an inferior infarct with bradycardia or AV block.' },
        { h: 'Left atrial enlargement', p: 'The left atrium is the most posterior chamber. When it enlarges, as in mitral stenosis, it presses on the oesophagus (dysphagia), lifts the left bronchus and can stretch the left recurrent laryngeal nerve (hoarseness).' },
        { h: 'Pericarditis and the shoulder', p: 'The fibrous and parietal pericardium are supplied by the phrenic nerve (C3, 4, 5). Pericardial pain can therefore be felt at the shoulder and is eased by leaning forwards.' }
      ] }
  ],
  cards: [
    { q: 'Nerve supply of the fibrous and parietal pericardium?', a: 'Phrenic nerve.' },
    { q: 'Which pericardial sinus lies behind the left atrium?', a: 'The oblique sinus.' },
    { q: 'Which chamber forms most of the sternocostal surface?', a: 'Right ventricle.' },
    { q: 'Which chamber forms the base of the heart?', a: 'Mainly the left atrium.' },
    { q: 'Where is the apex beat?', a: 'Fifth left intercostal space, just medial to the midclavicular line.' },
    { q: 'What separates the smooth and rough parts of the right atrium?', a: 'Crista terminalis (sulcus terminalis outside).' },
    { q: 'Boundaries of the triangle of Koch?', a: 'Tendon of Todaro, septal leaflet of tricuspid, opening of coronary sinus.' },
    { q: 'Where is the SA node?', a: 'Upper end of the crista terminalis, at the SVC and right atrium junction.' },
    { q: 'What does the moderator band carry?', a: 'The right bundle branch.' },
    { q: 'From which aortic sinus does the right coronary artery arise?', a: 'Anterior aortic sinus.' },
    { q: 'What defines coronary dominance?', a: 'The artery that gives the posterior interventricular artery.' },
    { q: 'Most commonly occluded coronary artery?', a: 'Anterior interventricular artery (LAD).' },
    { q: 'Which vein accompanies the LAD?', a: 'Great cardiac vein.' },
    { q: 'Which vein accompanies the posterior interventricular artery?', a: 'Middle cardiac vein.' },
    { q: 'Where do the anterior cardiac veins open?', a: 'Directly into the right atrium.' },
    { q: 'Where is the aortic valve heard best?', a: 'Right second intercostal space at the sternal border.' },
    { q: 'Commonest type of atrial septal defect?', a: 'Ostium secundum.' },
    { q: 'Segmental sympathetic outflow to the heart?', a: 'T1 to T5.' }
  ],
  quiz: [
    { q: 'The sternocostal surface of the heart is formed mainly by the:',
      opts: ['Left ventricle', 'Right atrium', 'Right ventricle', 'Left atrium'],
      ans: 2, why: 'The heart is rotated to the left, so the right ventricle faces forwards. The left atrium forms the base and the left ventricle forms the apex and left border.' },
    { q: 'A surgeon passes a ligature through the transverse sinus of the pericardium. The ligature will surround the:',
      opts: ['Ascending aorta and pulmonary trunk', 'Superior and inferior venae cavae', 'Four pulmonary veins', 'Pulmonary trunk and superior vena cava'],
      ans: 0, why: 'The transverse sinus lies behind the aorta and pulmonary trunk and in front of the SVC and atria. The oblique sinus, behind the left atrium, is bounded by the pulmonary veins and IVC.' },
    { q: 'The AV node is located in the:',
      opts: ['Upper end of the crista terminalis', 'Membranous interventricular septum', 'Moderator band', 'Triangle of Koch'],
      ans: 3, why: 'The triangle of Koch is bounded by the tendon of Todaro, the septal tricuspid leaflet and the coronary sinus opening. The SA node, not the AV node, lies at the upper end of the crista.' },
    { q: 'The floor of the fossa ovalis is derived from the:',
      opts: ['Septum secundum', 'Septum primum', 'Septum spurium', 'Endocardial cushions'],
      ans: 1, why: 'The septum primum forms the floor of the fossa. The limbus (annulus) fossae ovalis is the free edge of the septum secundum.' },
    { q: 'Which statement about the right ventricle is FALSE?',
      opts: ['Its wall is about three times thicker than that of the left ventricle', 'It has three papillary muscles', 'The moderator band carries the right bundle branch', 'Its outflow part is the smooth infundibulum'],
      ans: 0, why: 'It is the left ventricular wall that is about three times thicker than the right. The other statements are true.' },
    { q: 'In a right dominant heart, the posterior interventricular artery arises from the:',
      opts: ['Circumflex artery', 'Anterior interventricular artery', 'Right coronary artery', 'Right marginal artery'],
      ans: 2, why: 'Dominance is named after the artery that gives the posterior interventricular artery. Right dominance is the usual pattern.' },
    { q: 'A 58-year-old man has an acute inferior wall myocardial infarction with complete heart block. The artery most likely occluded is the:',
      opts: ['Anterior interventricular artery', 'Right coronary artery', 'Left marginal artery', 'Diagonal artery'],
      ans: 1, why: 'The right coronary artery supplies the diaphragmatic surface and the AV node in about 80 to 90% of hearts. LAD occlusion gives an anterior infarct with bundle branch block.' },
    { q: 'The great cardiac vein accompanies the:',
      opts: ['Posterior interventricular artery', 'Right marginal artery', 'Right coronary artery', 'Anterior interventricular artery'],
      ans: 3, why: 'Great cardiac vein with the LAD, middle cardiac vein with the posterior interventricular artery, small cardiac vein with the right marginal artery.' },
    { q: 'All of the following drain into the coronary sinus EXCEPT:',
      opts: ['Anterior cardiac veins', 'Middle cardiac vein', 'Oblique vein of the left atrium', 'Posterior vein of the left ventricle'],
      ans: 0, why: 'The anterior cardiac veins open directly into the right atrium. The venae cordis minimae also bypass the sinus.' },
    { q: 'The mitral valve is best heard at the:',
      opts: ['Left second intercostal space', 'Left half of the sternum opposite the fourth cartilage', 'Left fifth intercostal space just medial to the midclavicular line', 'Lower end of the sternum'],
      ans: 2, why: 'The mitral valve lies behind the sternum at the fourth cartilage, but its sound is carried to the apex. The lower end of the sternum is the tricuspid area.' },
    { q: 'On a posteroanterior chest radiograph, the right border of the cardiac shadow is formed by the:',
      opts: ['Right ventricle', 'Right atrium', 'Left atrium', 'Ascending aorta and right ventricle'],
      ans: 1, why: 'Superior vena cava above and right atrium below. The right ventricle forms no border on a frontal film.' },
    { q: 'Rib notching in postductal coarctation of the aorta is produced by enlargement of the:',
      opts: ['Anterior intercostal veins', 'Internal thoracic arteries', 'Intercostal nerves', 'Posterior intercostal arteries'],
      ans: 3, why: 'Blood reaches the descending aorta by flowing backwards through dilated, tortuous posterior intercostal arteries, which erode the costal grooves of ribs 3 to 8.' },
    { q: 'Pain of angina pectoris is referred to the inner side of the left arm because cardiac pain afferents enter the spinal cord at:',
      opts: ['T1 to T4', 'C3 to C5', 'C5 to C7', 'T6 to T10'],
      ans: 0, why: 'Pain fibres run with the sympathetic nerves to the upper thoracic segments. T1 and T2 supply the medial arm (T2 through the intercostobrachial nerve).' },
    { q: 'The commonest site of a ventricular septal defect is the:',
      opts: ['Apical muscular septum', 'Infundibular septum', 'Membranous septum', 'Inlet septum'],
      ans: 2, why: 'The membranous part is formed last, by fusion of several components, so it is the commonest site of failure.' }
  ]
});
