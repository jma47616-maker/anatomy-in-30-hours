ANAT.lesson({
  id: 'h22',
  hour: 22,
  module: 'abdomen',
  title: 'Abdominal wall, inguinal canal and testis',
  hook: 'The testis walked out through the abdominal wall and took a sleeve from every layer it passed. Learn the layers once and the hernias, the scrotum and the cord all fall out of it.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Picture the front of the abdomen as a <b>three-layer tent wall</b>: three sheets of muscle whose fibres run in three different directions, like plywood. In the middle the sheets turn into flat tendons and wrap a pair of vertical straps, the rectus muscles, in an envelope called the rectus sheath.</p>
<p>Before birth the testis leaves the back wall of the abdomen and <b>pushes out through the lower corner of the tent</b>. It does not tear a hole. It pushes each layer ahead of it like a finger pushing into a three-layered glove. The slanting tunnel it leaves is the <mark>inguinal canal</mark>, and the glove fingers become the coverings of the spermatic cord and the layers of the scrotum.</p>
<p>A tunnel through a wall is a weak spot. Bowel that follows the testis down the tunnel is an indirect hernia. Bowel that bursts straight through the back wall of the tunnel is a direct hernia.</p>` },

    { t: 'facts', title: 'Planes and landmarks to know cold',
      items: [
        `<b>Transpyloric plane (of Addison)</b>: midway between the suprasternal notch and the pubic symphysis, at the <mark>lower border of L1</mark>, through the tips of the 9th costal cartilages.`,
        `It cuts the <mark>pylorus, fundus of the gall bladder, neck of the pancreas, origin of the SMA, hila of the kidneys, duodenojejunal flexure and the end of the spinal cord</mark>. The portal vein also forms here.`,
        `<b>Subcostal plane</b>: L3 (lowest point of the 10th costal cartilage). <b>Transtubercular plane</b>: L5.`,
        `<b>Supracristal plane</b>: highest points of the iliac crests, <mark>L4</mark> spine. This is the guide for lumbar puncture and the level where the aorta divides.`,
        `Nine regions are made by two vertical midclavicular lines and two horizontal planes (subcostal and transtubercular).`,
        `<b>Umbilicus</b>: lies at the <mark>L3-L4 disc</mark> in a fit adult and its skin is the <mark>T10 dermatome</mark>. T7 is at the xiphoid, T12 just above the pubis, L1 in the groin.`,
        `<b>McBurney's point</b>: junction of the lateral one third and medial two thirds of the line from the right ASIS to the umbilicus.`
      ] },

    { t: 'facts', title: 'Skin to peritoneum: the fascia questions',
      items: [
        `Below the umbilicus the superficial fascia has two layers: fatty <b>Camper's fascia</b> and deeper membranous <b>Scarpa's fascia</b>.`,
        `Scarpa's fascia continues into the perineum as <mark>Colles' fascia</mark>, into the scrotum as the <mark>dartos</mark>, and over the penis as its superficial fascia.`,
        `In the thigh it fuses with the fascia lata along <mark>Holden's line</mark>, just below the inguinal ligament. So urine from a ruptured penile urethra fills the scrotum, penis and lower abdominal wall but <mark>cannot enter the thigh</mark>.`,
        `There is <mark>no deep fascia</mark> on the anterior abdominal wall. A deep fascia would stop the abdomen expanding after a meal or in pregnancy.`,
        `Three flat muscles from outside in: <b>external oblique</b> (fibres run down and forward, "hands in pockets"), <b>internal oblique</b> (up and forward) and <b>transversus abdominis</b> (horizontal).`,
        `The <mark>neurovascular plane</mark> lies between the internal oblique and transversus abdominis.`,
        `Deep to transversus lie the <b>fascia transversalis</b>, extraperitoneal fat and parietal peritoneum.`
      ] },

    { t: 'fig', title: 'Rectus sheath at three levels',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Rectus sheath: three cross-sections</text>
<text x="20" y="44" class="t-s t-soft">front of the body is at the top of each strip, the midline is on the right</text>
<g transform="translate(0,122)">
<text x="50" y="-48" class="t-b">A. Above the costal margin</text>
<g data-hs="eo"><rect x="50" y="-34" width="190" height="14" rx="5" class="f-muscle k-ink w1"/><path d="M240 -27 H370 Q470 -46 570 -22 L612 0" class="f-none k-A w4 rnd"/><text x="56" y="-23" class="lbl t-s">External oblique</text></g>
<g data-hs="rectus"><ellipse cx="470" cy="0" rx="85" ry="18" class="f-muscle2 k-ink w2"/><text x="470" y="4" text-anchor="middle" class="lbl t-inv">Rectus abdominis</text></g>
<g data-hs="cart"><rect x="392" y="24" width="48" height="16" rx="7" class="f-bone k-ink w1"/><rect x="446" y="24" width="48" height="16" rx="7" class="f-bone k-ink w1"/><rect x="500" y="24" width="48" height="16" rx="7" class="f-bone k-ink w1"/><text x="384" y="37" text-anchor="end" class="lbl">5th to 7th costal cartilages</text></g>
<g data-hs="alba"><rect x="606" y="-16" width="14" height="32" rx="4" class="f-grey k-ink w1"/><text x="628" y="4" class="lbl t-s">Linea alba</text></g>
</g>
<g transform="translate(0,272)">
<text x="50" y="-48" class="t-b">B. Costal margin to the arcuate line</text>
<g data-hs="eo"><rect x="50" y="-34" width="190" height="14" rx="5" class="f-muscle k-ink w1"/><path d="M240 -27 H370 Q470 -52 570 -24 L612 0" class="f-none k-A w4 rnd"/><text x="56" y="-23" class="lbl t-s">External oblique</text></g>
<g data-hs="io"><rect x="50" y="-7" width="190" height="14" rx="5" class="f-muscle k-ink w1"/><path d="M240 0 H345 L372 -20 Q470 -40 566 -18 L612 0 M345 0 L372 20 Q470 40 566 18 L612 0" class="f-none k-C w4 rnd"/><text x="56" y="4" class="lbl t-s">Internal oblique (splits)</text></g>
<g data-hs="ta"><rect x="50" y="20" width="190" height="14" rx="5" class="f-muscle k-ink w1"/><path d="M240 27 H365 Q470 56 570 24 L612 0" class="f-none k-B w4 rnd"/><text x="56" y="31" class="lbl t-s">Transversus abdominis</text></g>
<g data-hs="ft"><path d="M50 48 H360 Q470 72 630 40" class="f-none k-D w3 dash"/><text x="56" y="64" class="lbl t-s">Fascia transversalis</text></g>
<g data-hs="rectus"><ellipse cx="470" cy="0" rx="85" ry="18" class="f-muscle2 k-ink w2"/></g>
<g data-hs="epig"><circle cx="462" cy="10" r="5" class="f-art k-ink w1"/><circle cx="478" cy="10" r="5" class="f-vein k-ink w1"/><path d="M484 10 L640 -14" class="lead"/><text x="644" y="-20" class="lbl t-s">Epigastric</text><text x="644" y="-7" class="lbl t-s">vessels</text></g>
<g data-hs="alba"><rect x="606" y="-16" width="14" height="32" rx="4" class="f-grey k-ink w1"/></g>
</g>
<g transform="translate(0,424)">
<text x="50" y="-50" class="t-b">C. Below the arcuate line</text>
<g data-hs="eo"><rect x="50" y="-34" width="190" height="14" rx="5" class="f-muscle k-ink w1"/><path d="M240 -27 H370 Q470 -58 570 -26 L612 0" class="f-none k-A w4 rnd"/></g>
<g data-hs="io"><rect x="50" y="-7" width="190" height="14" rx="5" class="f-muscle k-ink w1"/><path d="M240 0 H335 L368 -22 Q470 -46 566 -20 L612 0" class="f-none k-C w4 rnd"/></g>
<g data-hs="ta"><rect x="50" y="20" width="190" height="14" rx="5" class="f-muscle k-ink w1"/><path d="M240 27 H318 L362 -15 Q470 -34 562 -13 L612 0" class="f-none k-B w4 rnd"/></g>
<g data-hs="rectus"><ellipse cx="470" cy="6" rx="85" ry="18" class="f-muscle2 k-ink w2"/></g>
<g data-hs="ft"><path d="M50 48 H330 Q470 26 630 36" class="f-none k-D w3 dash"/><text x="56" y="64" class="lbl t-s">Fascia transversalis only</text></g>
<g data-hs="alba"><rect x="606" y="-16" width="14" height="32" rx="4" class="f-grey k-ink w1"/></g>
<text x="392" y="64" class="t-s t-soft">all three aponeuroses pass in front</text>
</g>
</svg>`,
      hotspots: [
        { id: 'eo', label: 'External oblique aponeurosis', text: 'Always passes in front of the rectus, at every level. Its lower free border rolls under to form the inguinal ligament.' },
        { id: 'io', label: 'Internal oblique aponeurosis', text: 'Between the costal margin and the arcuate line it splits: the anterior lamina joins the external oblique in front, the posterior lamina joins the transversus behind. Below the arcuate line it does not split and passes wholly in front.' },
        { id: 'ta', label: 'Transversus abdominis aponeurosis', text: 'Lies behind the rectus above the arcuate line and in front of it below. The neurovascular plane lies between this muscle and the internal oblique.' },
        { id: 'rectus', label: 'Rectus abdominis', text: 'Pubic crest and symphysis to the 5th, 6th and 7th costal cartilages. Three tendinous intersections (xiphoid, umbilicus, and midway) are fused to the anterior wall of the sheath only.' },
        { id: 'cart', label: 'Costal cartilages 5 to 7', text: 'Above the costal margin the sheath has no posterior wall: the rectus rests directly on these cartilages. The anterior wall here is the external oblique aponeurosis alone.' },
        { id: 'ft', label: 'Fascia transversalis', text: 'Below the arcuate line of Douglas this is the only thing behind the rectus. The deep inguinal ring is an opening in this fascia, and it gives the internal spermatic fascia.' },
        { id: 'epig', label: 'Superior and inferior epigastric vessels', text: 'Lie inside the sheath behind the rectus and anastomose within the muscle: internal thoracic meets external iliac, a collateral route in coarctation of the aorta. The inferior epigastric enters the sheath in front of the arcuate line.' },
        { id: 'alba', label: 'Linea alba', text: 'Midline raphe where the aponeuroses of both sides interlace, from the xiphoid to the pubic symphysis. Nearly bloodless, so it is used for midline incisions. Wider above the umbilicus.' }
      ],
      caption: 'Three transverse sections of the anterior abdominal wall. Notice that the arcuate line is simply where the posterior wall stops, midway between the umbilicus and the pubis.' },

    { t: 'photo', title: 'The outer sheet: external oblique',
      file: 'Gray392.png',
      caption: `<p>Follow the fleshy fibres of the external oblique downward and forward until they become a broad aponeurosis. Its lower edge, stretched from the anterior superior iliac spine to the pubic tubercle, is the <b>inguinal ligament</b>. The small triangular gap just above the pubic tubercle is the <b>superficial inguinal ring</b>.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Atlas plate of the external oblique muscle and its aponeurosis on the left side of the trunk' },

    { t: 'facts', title: 'Gifts of the external oblique, and friends',
      items: [
        `From the external oblique aponeurosis: <mark>inguinal ligament (Poupart), lacunar ligament (Gimbernat), pectineal ligament (Cooper), reflected part of the inguinal ligament, superficial inguinal ring and external spermatic fascia</mark>.`,
        `<b>Lacunar ligament</b>: the crescent that forms the medial boundary of the femoral ring. It is cut to release a strangulated femoral hernia, where an abnormal obturator artery may lie on it.`,
        `<b>Conjoint tendon (falx inguinalis)</b>: fused lower fibres of the <mark>internal oblique and transversus abdominis</mark>, attached to the pubic crest and pectineal line. It strengthens the medial part of the posterior wall of the canal.`,
        `<b>Contents of the rectus sheath</b>: rectus abdominis, pyramidalis, superior and inferior epigastric vessels, and the ends of the lower five intercostal and subcostal nerves.`,
        `<b>Cremaster</b> comes from the internal oblique. <b>Pyramidalis</b> lies in front of the lower rectus, tenses the linea alba, is supplied by the subcostal nerve and is often absent.`,
        `<b>Linea semilunaris</b>: curved lateral border of the rectus, from the tip of the 9th costal cartilage to the pubic tubercle. A Spigelian hernia emerges along it, usually at the level of the arcuate line.`,
        `<b>Nerves</b>: T7 to T11 (thoracoabdominal), T12 (subcostal), and L1 (iliohypogastric and ilioinguinal). The rectus gets T7 to T12.`,
        `<b>Arteries</b>: superior epigastric (internal thoracic) and inferior epigastric (external iliac) in the sheath; deep circumflex iliac; lower intercostal and lumbar arteries in the neurovascular plane.`,
        `<b>Superficial veins and lymph have a watershed at the umbilicus</b>: above it to the <mark>axillary</mark> vein and nodes, below it to the great saphenous vein and <mark>superficial inguinal</mark> nodes.`
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'Dilated veins radiate from the umbilicus. How do you tell portal hypertension from inferior vena cava obstruction at the bedside?',
      a: `<p>Empty a vein below the umbilicus and watch it refill. In <b>portal hypertension</b> (caput medusae) blood flows away from the umbilicus, so veins below the umbilicus fill from above downward. In <b>IVC obstruction</b> all the veins carry blood upward towards the superior vena cava, so they fill from below. The thoracoepigastric vein, joining the superficial epigastric to the lateral thoracic vein, is the channel that dilates.</p>` },

    { t: 'fig', title: 'Inguinal canal: the four walls taken apart',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Right inguinal canal, opened out</text>
<text x="20" y="50" class="t-s t-soft">lateral (towards ASIS)</text><text x="700" y="50" text-anchor="end" class="t-s t-soft">medial (towards pubic tubercle)</text>
<g data-hs="roof"><path d="M110 190 Q360 80 610 190" class="f-none k-muscle w12 rnd"/><text x="360" y="112" text-anchor="middle" class="lbl">Roof: arching internal oblique + transversus</text></g>
<g data-hs="post"><rect x="110" y="205" width="500" height="90" class="f-b k-ink w2"/><text x="222" y="224" class="lbl t-s">Posterior wall: fascia transversalis</text></g>
<g data-hs="conj"><rect x="445" y="205" width="165" height="90" class="f-grey k-ink w2"/><text x="452" y="224" class="lbl t-s">Conjoint tendon</text><text x="452" y="268" class="lbl t-s">(medial third)</text></g>
<g data-hs="iev"><path d="M205 296 V203" class="f-none k-art w6 rnd"/><text x="214" y="198" class="lbl t-s t-art">Inf. epigastric vessels</text></g>
<g data-hs="cord"><path d="M150 245 H640" class="f-none k-E w12 rnd"/><text x="225" y="268" class="lbl t-s">Spermatic cord / round ligament</text><text x="648" y="240" class="t-s t-soft">to the</text><text x="648" y="253" class="t-s t-soft">scrotum</text></g>
<g data-hs="ilio"><path d="M392 138 L418 280 H628" class="f-none k-nerve w4 rnd"/><text x="430" y="198" class="lbl t-s t-nerve">Ilioinguinal n. (L1)</text></g>
<g data-hs="dring"><ellipse cx="150" cy="245" rx="14" ry="24" class="f-white k-ink w3"/><text x="20" y="250" class="lbl">Deep ring</text></g>
<g data-hs="floor"><rect x="110" y="305" width="500" height="18" class="f-ink k-ink w1"/><rect x="540" y="305" width="70" height="18" class="f-C k-ink w1"/><text x="120" y="318" class="lbl t-s t-inv">Floor: inguinal ligament (grooved upper surface)</text><text x="618" y="312" class="lbl t-s">Lacunar</text><text x="618" y="325" class="lbl t-s">ligament</text></g>
<text x="110" y="362" class="t-s t-soft">anterior wall, lifted off the front and laid below</text>
<g data-hs="ant"><rect x="110" y="370" width="500" height="70" class="f-a k-ink w2"/><rect x="110" y="370" width="167" height="70" class="f-muscle k-ink w2"/><text x="118" y="400" class="lbl t-s">Internal oblique</text><text x="118" y="414" class="lbl t-s">(lateral third)</text><text x="290" y="400" class="lbl">Anterior wall:</text><text x="290" y="418" class="lbl">external oblique aponeurosis</text></g>
<g data-hs="sring"><polygon points="562,384 600,428 536,428" class="f-white k-ink w3"/><text x="520" y="460" class="lbl">Superficial ring</text></g>
</svg>`,
      hotspots: [
        { id: 'roof', label: 'Roof', text: 'Arching lower fibres of the internal oblique and transversus abdominis. They start in front of the cord laterally, arch over it and end behind it medially as the conjoint tendon. When they contract the roof comes down like a shutter.' },
        { id: 'post', label: 'Posterior wall: fascia transversalis', text: 'Fascia transversalis along the whole length. It is weakest in the medial part, where a direct hernia pushes through.' },
        { id: 'conj', label: 'Conjoint tendon', text: 'Internal oblique plus transversus. Reinforces the medial third of the posterior wall and lies directly behind the superficial ring, guarding it. Supplied by the ilioinguinal and iliohypogastric nerves (L1).' },
        { id: 'iev', label: 'Inferior epigastric vessels', text: 'Branch of the external iliac artery. They run up immediately medial to the deep ring. The neck of an indirect hernia is lateral to them, a direct hernia is medial.' },
        { id: 'cord', label: 'Spermatic cord or round ligament', text: 'The main content of the canal: spermatic cord in the male, round ligament of the uterus in the female. It enters at the deep ring and leaves at the superficial ring.' },
        { id: 'ilio', label: 'Ilioinguinal nerve', text: 'L1. It does not pass through the deep ring: it pierces the internal oblique, enters the canal from the side and leaves through the superficial ring. It supplies the skin of the root of the penis, the anterior third of the scrotum and the upper medial thigh.' },
        { id: 'dring', label: 'Deep inguinal ring', text: 'An oval opening in the fascia transversalis, 1.25 cm above the midinguinal point, immediately lateral to the inferior epigastric vessels. It is covered in front by the fleshy internal oblique.' },
        { id: 'floor', label: 'Floor', text: 'The grooved upper surface of the inguinal ligament, with the lacunar ligament at the medial end.' },
        { id: 'ant', label: 'Anterior wall', text: 'External oblique aponeurosis along the whole length, reinforced in the lateral third by fleshy fibres of the internal oblique, which lie directly in front of the deep ring.' },
        { id: 'sring', label: 'Superficial inguinal ring', text: 'A triangular gap in the external oblique aponeurosis, above and lateral to the pubic tubercle. Its margins (crura) give the external spermatic fascia. A normal ring admits only the tip of the little finger.' }
      ],
      caption: 'The canal drawn as an opened box, about 4 cm long, running downward, forward and medially. Notice that each ring is guarded by a strong wall on its opposite side.' },

    { t: 'mnemonic', title: 'Walls of the canal',
      text: 'MALT: 2 Muscles, 2 Aponeuroses, 2 Ligaments, 2 Ts',
      expand: `<p><b>M</b>uscles form the roof: internal oblique and transversus abdominis.<br><b>A</b>poneuroses form the anterior wall: external oblique and internal oblique.<br><b>L</b>igaments form the floor: inguinal and lacunar.<br><b>T</b>s form the posterior wall: <b>T</b>ransversalis fascia and conjoint <b>T</b>endon.</p>` },

    { t: 'facts', title: 'Why we do not all have hernias',
      items: [
        `<b>Obliquity</b>: the two rings do not face each other, so raised pressure flattens the canal like a flap valve. In the newborn the rings are nearly superimposed.`,
        `<b>Each ring is backed by a strong wall</b>: internal oblique in front of the deep ring, conjoint tendon and reflected part behind the superficial ring.`,
        `<b>Shutter action</b> of the arching fibres, <b>ball-valve action</b> of the cremaster plugging the superficial ring, and <b>slit-valve action</b> of the crura of the external oblique.`,
        `<b>Contents</b>: spermatic cord (male) or round ligament (female), and the ilioinguinal nerve. The genital branch of the genitofemoral nerve travels inside the cord.`,
        `The canal is larger in the male, so inguinal hernia is far commoner in men. Femoral hernia is commoner in women than in men because of the wider pelvis and femoral ring.`,
        `<b>Midinguinal point</b> (midway between the ASIS and the pubic symphysis): femoral pulse, and the deep ring 1.25 cm above it. Some texts place the ring above the midpoint of the inguinal ligament instead, a point slightly more lateral.`
      ] },

    { t: 'fig', title: 'Hesselbach triangle and three hernias',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Right groin from the front: where each hernia comes out</text>
<g data-hs="tri"><polygon points="305,255 540,117 540,380" class="f-a k-A w2"/><text x="372" y="98" class="lbl">Hesselbach's triangle</text><path d="M452 104 L500 205" class="lead"/></g>
<g data-hs="rectus"><rect x="540" y="70" width="110" height="304" class="f-muscle k-ink w2"/><text x="595" y="180" text-anchor="middle" class="lbl">Rectus</text><text x="595" y="197" text-anchor="middle" class="lbl">abdominis</text><text x="595" y="216" text-anchor="middle" class="lbl t-s">(lateral border)</text></g>
<rect x="528" y="374" width="160" height="26" rx="8" class="f-bone k-ink w2"/>
<circle cx="70" cy="130" r="11" class="f-bone k-ink w2"/><text x="30" y="112" class="t-s">ASIS</text>
<circle cx="538" cy="381" r="9" class="f-bone2 k-ink w2"/><text x="560" y="422" class="t-s">Pubic tubercle</text><path d="M572 410 L542 388" class="lead"/>
<g data-hs="lig"><path d="M70 130 L538 380" class="f-none k-ink w6 rnd"/><text x="62" y="236" class="lbl">Inguinal ligament</text></g>
<g data-hs="fem"><path d="M290 100 L305 255 L318 470" class="f-none k-art w8 rnd"/><path d="M318 100 L331 270 L346 470" class="f-none k-vein w8 rnd"/><text x="168" y="462" class="lbl">Femoral vessels</text><path d="M276 456 L312 440" class="lead"/></g>
<g data-hs="iev"><path d="M305 255 L560 105" class="f-none k-art w6 rnd"/><text x="330" y="128" class="lbl t-s t-art">Inferior epigastric vessels</text></g>
<g data-hs="dring"><ellipse cx="262" cy="205" rx="15" ry="11" class="f-white k-ink w3"/><text x="188" y="180" class="lbl">Deep ring</text></g>
<g data-hs="indirect"><path d="M262 205 L496 331" class="f-none k-B w6 rnd dash"/><polygon points="500,334 480,332 490,317" class="f-B k-none"/><path d="M20 46 H52" class="f-none k-B w6 dash"/><text x="60" y="50" class="lbl t-s">Indirect: enters the deep ring, lateral to the vessels</text></g>
<g data-hs="direct"><circle cx="478" cy="242" r="21" class="f-C k-ink w2 o50"/><circle cx="36" cy="64" r="8" class="f-C k-ink w1 o50"/><text x="60" y="68" class="lbl t-s">Direct: bulges through the triangle, medial to the vessels</text></g>
<g data-hs="sring"><polygon points="494,347 520,347 508,322" class="f-white k-ink w3"/><text x="412" y="394" class="lbl">Superficial ring</text><path d="M486 382 L504 350" class="lead"/></g>
<g data-hs="femh"><ellipse cx="372" cy="316" rx="11" ry="14" class="f-white k-ink w3"/><path d="M374 332 L384 400" class="f-none k-D w4 dash"/><ellipse cx="388" cy="424" rx="27" ry="20" class="f-d k-D w2"/><text x="424" y="446" class="lbl">Femoral hernia</text><text x="424" y="462" class="lbl t-s">below and lateral to the tubercle</text></g>
</svg>`,
      hotspots: [
        { id: 'tri', label: `Hesselbach's (inguinal) triangle`, text: 'Medial: lateral border of the rectus abdominis. Lateral: inferior epigastric vessels. Inferior: inguinal ligament. Its floor is fascia transversalis, covered medially by the conjoint tendon. Direct hernias come through it.' },
        { id: 'rectus', label: 'Rectus abdominis (lateral border)', text: 'The linea semilunaris forms the medial boundary of the triangle.' },
        { id: 'lig', label: 'Inguinal ligament', text: 'Rolled lower border of the external oblique aponeurosis, from the ASIS to the pubic tubercle. Inguinal hernias appear above it, femoral hernias below it.' },
        { id: 'fem', label: 'External iliac becoming femoral vessels', text: 'The artery passes under the ligament at the midinguinal point, with the vein medial to it. The femoral canal is the most medial compartment of the femoral sheath, medial to the vein.' },
        { id: 'iev', label: 'Inferior epigastric vessels', text: 'The key landmark at operation. A sac whose neck is lateral to them is indirect, medial to them is direct. A sac on both sides of the vessels is a pantaloon (saddle-bag) hernia.' },
        { id: 'dring', label: 'Deep inguinal ring', text: 'Lateral to the inferior epigastric vessels. Pressure here with the patient coughing controls an indirect hernia but not a direct one: the ring occlusion test.' },
        { id: 'indirect', label: 'Indirect (oblique) inguinal hernia', text: 'Follows a patent processus vaginalis through the deep ring, along the canal and out of the superficial ring, often into the scrotum. Commonest hernia in both sexes, typical of the young, covered by all three coverings of the cord.' },
        { id: 'direct', label: 'Direct inguinal hernia', text: 'Pushes straight forward through the posterior wall in the triangle. Acquired, in older men with weak muscles, usually bilateral, wide neck so it rarely strangulates and rarely reaches the scrotum.' },
        { id: 'sring', label: 'Superficial inguinal ring', text: 'Above and medial to the pubic tubercle is where an inguinal hernia appears. Both types finally emerge here.' },
        { id: 'femh', label: 'Femoral ring and femoral hernia', text: 'Passes through the femoral ring, down the femoral canal and out of the saphenous opening. Its neck lies below and lateral to the pubic tubercle. Narrow rigid ring with the sharp lacunar ligament medially: the hernia most likely to strangulate.' }
      ],
      caption: 'Front view of the right groin. Notice that the single question "which side of the inferior epigastric vessels?" separates direct from indirect.' },

    { t: 'table', title: 'Indirect versus direct inguinal hernia',
      head: ['Feature', 'Indirect', 'Direct'],
      rows: [
        ['Cause', 'Patent processus vaginalis (congenital basis)', 'Weak posterior wall (acquired)'],
        ['Age', 'Children and young adults', 'Elderly men'],
        ['Neck and the inferior epigastric vessels', 'Lateral', 'Medial, through the Hesselbach triangle'],
        ['Route', 'Deep ring, canal, superficial ring', 'Straight through the posterior wall'],
        ['Coverings', 'All coverings of the cord', 'Fascia transversalis, conjoint tendon or cremasteric fascia, external spermatic fascia'],
        ['Reaches the scrotum', 'Often', 'Rarely'],
        ['Ring occlusion test', 'Controlled', 'Bulge still appears'],
        ['Strangulation', 'More likely (narrow neck)', 'Rare (wide neck)']
      ] },

    { t: 'fig', title: 'Scrotal layers are abdominal wall layers',
      svg: `<svg viewBox="0 0 720 440">
<text x="30" y="28" class="t-h">Abdominal wall layer</text><text x="430" y="28" class="t-h">What it becomes around the testis</text>
<text x="30" y="46" class="t-s t-soft">outside to inside, top to bottom</text>
<g data-hs="skin"><rect x="30" y="58" width="260" height="44" rx="8" class="f-skin k-ink w2"/><polygon points="290,62 430,62 430,98 290,98" class="f-skin k-none o50"/><rect x="430" y="58" width="260" height="44" rx="8" class="f-skin k-ink w2"/><text x="44" y="85" class="lbl">Skin</text><text x="444" y="85" class="lbl">Skin of the scrotum</text></g>
<g data-hs="dartos"><rect x="30" y="108" width="260" height="44" rx="8" class="f-fat k-ink w2"/><polygon points="290,112 430,112 430,148 290,148" class="f-fat k-none o50"/><rect x="430" y="108" width="260" height="44" rx="8" class="f-fat k-ink w2"/><text x="44" y="135" class="lbl">Superficial fascia (Scarpa)</text><text x="444" y="135" class="lbl">Dartos muscle and fascia</text></g>
<g data-hs="esf"><rect x="30" y="158" width="260" height="44" rx="8" class="f-a k-ink w2"/><polygon points="290,162 430,162 430,198 290,198" class="f-a k-none o50"/><rect x="430" y="158" width="260" height="44" rx="8" class="f-a k-ink w2"/><text x="44" y="185" class="lbl">External oblique aponeurosis</text><text x="444" y="185" class="lbl">External spermatic fascia</text></g>
<g data-hs="crem"><rect x="30" y="208" width="260" height="44" rx="8" class="f-c k-ink w2"/><polygon points="290,212 430,212 430,248 290,248" class="f-c k-none o50"/><rect x="430" y="208" width="260" height="44" rx="8" class="f-c k-ink w2"/><text x="44" y="235" class="lbl">Internal oblique</text><text x="444" y="235" class="lbl">Cremaster muscle and fascia</text></g>
<g data-hs="ta"><rect x="30" y="258" width="260" height="44" rx="8" class="f-grey k-ink w2"/><rect x="430" y="258" width="260" height="44" rx="8" class="f-white k-soft w2 dash"/><text x="44" y="285" class="lbl">Transversus abdominis</text><text x="444" y="285" class="lbl t-soft">No covering (arches over the cord)</text></g>
<g data-hs="isf"><rect x="30" y="308" width="260" height="44" rx="8" class="f-b k-ink w2"/><polygon points="290,312 430,312 430,348 290,348" class="f-b k-none o50"/><rect x="430" y="308" width="260" height="44" rx="8" class="f-b k-ink w2"/><text x="44" y="335" class="lbl">Fascia transversalis</text><text x="444" y="335" class="lbl">Internal spermatic fascia</text></g>
<g data-hs="tv"><rect x="30" y="358" width="260" height="44" rx="8" class="f-d k-ink w2"/><polygon points="290,362 430,362 430,398 290,398" class="f-d k-none o50"/><rect x="430" y="358" width="260" height="44" rx="8" class="f-d k-ink w2"/><text x="44" y="385" class="lbl">Peritoneum</text><text x="444" y="385" class="lbl">Tunica vaginalis (processus vaginalis)</text></g>
<text x="30" y="426" class="t-s t-soft">The cord has only the three spermatic fasciae. Skin and dartos belong to the scrotum.</text>
</svg>`,
      hotspots: [
        { id: 'skin', label: 'Skin', text: 'Thin, rugose and pigmented, with a median raphe. Anterior one third is supplied by L1 (ilioinguinal and genital branch of genitofemoral), posterior two thirds by S3 (posterior scrotal nerves and the perineal branch of the posterior cutaneous nerve of the thigh).' },
        { id: 'dartos', label: 'Dartos', text: 'Smooth muscle replacing the fatty layer, continuous with Scarpa and Colles fascia. Supplied by sympathetic fibres through the genital branch of the genitofemoral nerve. It wrinkles the scrotum in the cold.' },
        { id: 'esf', label: 'External spermatic fascia', text: 'From the margins of the superficial ring in the external oblique aponeurosis. The outermost covering of the cord.' },
        { id: 'crem', label: 'Cremasteric muscle and fascia', text: 'Loops of skeletal muscle from the internal oblique, supplied by the genital branch of the genitofemoral nerve (L1, L2). It is the efferent limb of the cremasteric reflex.' },
        { id: 'ta', label: 'Transversus abdominis', text: 'Contributes no covering of its own: its lower fibres arch over the cord and join the conjoint tendon.' },
        { id: 'isf', label: 'Internal spermatic fascia', text: 'From the fascia transversalis at the deep ring. The innermost covering of the cord, so it is the first covering an indirect hernia acquires.' },
        { id: 'tv', label: 'Tunica vaginalis', text: 'The lower end of the processus vaginalis, a peritoneal sac with parietal and visceral layers covering the front and sides of the testis. Fluid between the layers is a hydrocele.' }
      ],
      caption: 'Each abdominal wall layer on the left becomes the layer on its right. Notice that the transversus is the only layer that gives nothing.' },

    { t: 'photo', title: 'The scrotum opened layer by layer',
      file: 'Gray1143.png',
      caption: `<p>On one side only the superficial layers have been removed, so the looping fibres of the <b>cremaster</b> can be seen spreading over the cord and testis. On the other side the <b>tunica vaginalis</b> has been opened to show the testis and the head of the epididymis. Trace the cord upward to the superficial inguinal ring.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Atlas plate of the scrotum dissected to show the cremaster on one side and the opened tunica vaginalis with the testis on the other' },

    { t: 'facts', title: 'Spermatic cord and scrotum',
      items: [
        `<b>Contents of the cord</b>: vas deferens with its artery, testicular artery, pampiniform plexus of veins, cremasteric artery, genital branch of the genitofemoral nerve, sympathetic fibres, lymphatics, and the remains of the processus vaginalis.`,
        `The <b>artery to the vas</b> comes from a vesical artery, the <b>cremasteric artery</b> from the inferior epigastric. These two keep the testis alive if the testicular artery is tied.`,
        `<b>Cremasteric reflex</b>: stroke the upper medial thigh and the testis rises. Afferent: femoral branch of the genitofemoral (and ilioinguinal). Efferent: genital branch of the genitofemoral. Segments <mark>L1, L2</mark>. Lost early in torsion of the testis.`,
        `<b>Lymph</b>: scrotal skin drains to the <mark>superficial inguinal nodes</mark>; the testis drains to the <mark>para-aortic (pre-aortic and lateral aortic) nodes at L2</mark>. A testicular tumour biopsied through the scrotum can therefore seed a second lymph field.`,
        `<b>Pampiniform plexus</b>: cools arterial blood by countercurrent exchange, keeping the testis about 2 to 3 degrees below core temperature.`
      ] },

    { t: 'facts', title: 'Testis and epididymis',
      items: [
        `Three coats: <b>tunica vaginalis</b> (serous), <b>tunica albuginea</b> (dense fibrous, thickened behind as the mediastinum testis) and <b>tunica vasculosa</b>.`,
        `About 200 to 300 lobules, each with 2 to 3 seminiferous tubules, then straight tubules, <b>rete testis</b> in the mediastinum, 12 to 20 <b>efferent ductules</b>, and the single coiled duct of the epididymis (about 6 m long).`,
        `Epididymis: head (upper pole), body and tail, on the <mark>posterolateral</mark> side of the testis. The sinus of the epididymis is on the lateral side, which tells you right from left.`,
        `<b>Testicular artery</b>: from the abdominal aorta at <mark>L2</mark>, because the testis develops on the posterior abdominal wall.`,
        `<b>Veins</b>: the pampiniform plexus condenses to one testicular vein. The <mark>right drains into the IVC at an acute angle, the left into the left renal vein at a right angle</mark>.`,
        `<b>Nerves</b>: sympathetic T10, so testicular pain is felt around the umbilicus.`,
        `<b>Appendix of the testis</b> (upper pole): remnant of the paramesonephric duct. <b>Appendix of the epididymis</b>: remnant of the mesonephric duct.`
      ] },

    { t: 'steps', title: 'Descent of the testis',
      items: [
        { h: 'Starts on the posterior abdominal wall', p: 'The testis develops from the genital ridge at about the T10 to L2 level, retroperitoneally. Its artery, veins, lymph and nerves keep this address for life.' },
        { h: 'Gubernaculum', p: 'A mesenchymal cord from the lower pole of the testis through the future inguinal canal to the scrotal swelling. It does not pull: as the trunk grows and the gubernaculum fails to lengthen, then shortens, the testis is guided down. In the female it becomes the ovarian ligament and round ligament of the uterus.' },
        { h: 'Third month: iliac fossa', p: 'The testis reaches the iliac fossa by the end of the third month.' },
        { h: 'Fourth to sixth months: deep ring', p: 'It rests at the deep inguinal ring. The processus vaginalis, a finger of peritoneum, has already gone ahead through the canal.' },
        { h: 'Seventh month: through the canal', p: 'The testis passes along the canal behind the processus vaginalis, driven by androgens and intra-abdominal pressure.' },
        { h: 'Eighth month: superficial ring', p: 'It emerges from the superficial inguinal ring.' },
        { h: 'Ninth month: scrotum', p: 'It reaches the bottom of the scrotum at or just before birth. The processus vaginalis then closes off, leaving only the tunica vaginalis.' }
      ] },

    { t: 'photo', title: 'An indirect hernia on MRI',
      file: 'T2 weighted MRI of inguinal hernia (annotated).jpg',
      caption: `<p>A T2-weighted MRI of a 67 year old man with pain in the left groin. On the right side of the image (the patient's left) a tongue of bright fat leaves the abdomen through the inguinal canal: an <b>indirect inguinal hernia</b> containing fat. Compare it with the normal opposite side and picture the deep ring, lateral to the inferior epigastric vessels, as its doorway.</p>`,
      credit: 'Mikael Haggstrom, M.D., Wikimedia Commons, CC BY-SA 4.0',
      alt: 'Annotated T2-weighted MRI showing a left-sided indirect inguinal hernia containing fat' },

    { t: 'reveal', title: 'Think first',
      q: 'A man develops a left-sided varicocele that does not empty when he lies down. Which organ should you image, and why?',
      a: `<p>The <b>left kidney</b>. The left testicular vein drains into the left renal vein, so a renal tumour growing along the renal vein blocks it. Varicocele is in any case commoner on the left: the left vein is longer, joins the renal vein at a right angle, can be pressed on by a loaded sigmoid colon, and the left renal vein can be pinched between the SMA and the aorta.</p>` },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Undescended and ectopic testis', p: 'An undescended testis stops somewhere on the normal path, most often in the inguinal canal. An ectopic testis leaves the path: the commonest site is the superficial inguinal pouch, others are the femoral triangle, root of the penis and perineum. An undescended testis risks infertility, malignancy, torsion and an associated indirect hernia.' },
        { h: 'Processus vaginalis that fails to close', p: 'Fully patent: congenital indirect inguinal hernia, or congenital hydrocele when only fluid passes and the swelling empties on lying down. Patent in the middle only: encysted hydrocele of the cord. Closed above but patent to the deep ring: infantile hydrocele.' },
        { h: 'Torsion of the testis', p: 'When the tunica vaginalis surrounds the whole testis and epididymis, the testis hangs like a clapper in a bell and can twist on the cord. The cremasteric reflex is lost. Torsion of the appendix of the testis gives a tender blue dot at the upper pole.' },
        { h: 'Nerves at risk in groin surgery', p: 'The ilioinguinal nerve lies in the canal on the cord and is the nerve most often caught in hernia repair, giving numbness over the root of the penis and anterior scrotum. An appendicectomy incision can injure the iliohypogastric and ilioinguinal nerves, weakening the conjoint tendon and predisposing to a direct hernia.' }
      ] }
  ],
  cards: [
    { q: 'Vertebral level of the transpyloric plane?', a: 'Lower border of L1.' },
    { q: 'Dermatome of the umbilicus?', a: 'T10.' },
    { q: 'Scarpa fascia fuses with the fascia lata along which line?', a: `Holden's line, just below the inguinal ligament.` },
    { q: 'What lies behind the rectus below the arcuate line?', a: 'Only fascia transversalis (with extraperitoneal tissue and peritoneum).' },
    { q: 'Which two muscles form the conjoint tendon?', a: 'Internal oblique and transversus abdominis.' },
    { q: 'Where is the neurovascular plane of the abdominal wall?', a: 'Between internal oblique and transversus abdominis.' },
    { q: 'Deep inguinal ring is an opening in which layer?', a: 'Fascia transversalis.' },
    { q: 'Deep ring: relation to the inferior epigastric vessels?', a: 'Immediately lateral to them.' },
    { q: 'Boundaries of the Hesselbach triangle?', a: 'Rectus border medially, inferior epigastric vessels laterally, inguinal ligament below.' },
    { q: 'Which nerve travels in the inguinal canal without passing through the deep ring?', a: 'Ilioinguinal nerve (L1).' },
    { q: 'Source of the internal spermatic fascia?', a: 'Fascia transversalis.' },
    { q: 'Nerve and segments of the cremasteric reflex?', a: 'Genitofemoral nerve, L1 and L2.' },
    { q: 'Lymph drainage of the testis?', a: 'Para-aortic nodes at L2.' },
    { q: 'Lymph drainage of the scrotal skin?', a: 'Superficial inguinal nodes.' },
    { q: 'Left testicular vein drains into?', a: 'Left renal vein.' },
    { q: 'Neck of a femoral hernia relative to the pubic tubercle?', a: 'Below and lateral.' },
    { q: 'Commonest site of an ectopic testis?', a: 'Superficial inguinal pouch.' },
    { q: 'Appendix of the testis is a remnant of?', a: 'Paramesonephric (Mullerian) duct.' }
  ],
  quiz: [
    { q: 'All of the following lie in the transpyloric plane EXCEPT:', opts: ['Fundus of the gall bladder', 'Origin of the inferior mesenteric artery', 'Hilum of the kidney', 'Neck of the pancreas'], ans: 1, why: 'The inferior mesenteric artery arises at L3. The transpyloric plane (lower border of L1) passes through the origin of the superior mesenteric artery.' },
    { q: 'After a fall astride a bar, a man has swelling of the scrotum, penis and lower anterior abdominal wall, but the thighs are spared. The fluid is limited by attachment of the membranous fascia to the:', opts: ['Inguinal ligament', 'Pubic symphysis', 'Fascia lata', 'Fascia transversalis'], ans: 2, why: 'Scarpa fascia fuses with the fascia lata along Holden\'s line just below the inguinal ligament, so extravasated urine deep to it cannot track into the thigh.' },
    { q: 'Below the arcuate line, the posterior wall of the rectus sheath is formed by:', opts: ['Fascia transversalis only', 'Transversus abdominis aponeurosis', 'Posterior lamina of the internal oblique', 'Internal oblique and transversus aponeuroses'], ans: 0, why: 'Below the arcuate line all three aponeuroses pass in front of the rectus, leaving only fascia transversalis behind it.' },
    { q: 'Which of the following is NOT derived from the external oblique aponeurosis?', opts: ['Lacunar ligament', 'External spermatic fascia', 'Reflected part of the inguinal ligament', 'Conjoint tendon'], ans: 3, why: 'The conjoint tendon is formed by the internal oblique and transversus abdominis. The inguinal, lacunar and pectineal ligaments and the external spermatic fascia come from the external oblique.' },
    { q: 'The posterior wall of the inguinal canal in its medial third is formed by:', opts: ['Fascia transversalis and internal oblique muscle', 'Fascia transversalis and conjoint tendon', 'Lacunar ligament and conjoint tendon', 'External oblique aponeurosis and reflected ligament'], ans: 1, why: 'Fascia transversalis forms the whole posterior wall, reinforced medially by the conjoint tendon, which backs the superficial ring.' },
    { q: 'At operation a hernial sac is found with its neck lateral to the inferior epigastric artery. Which statement is correct?', opts: ['It has passed through the Hesselbach triangle', 'It is an acquired hernia of the elderly', 'It lies inside the internal spermatic fascia', 'It emerged below the inguinal ligament'], ans: 2, why: 'A neck lateral to the inferior epigastric vessels means an indirect hernia, which enters the deep ring and so lies within all coverings of the cord, the innermost being the internal spermatic fascia.' },
    { q: 'The ilioinguinal nerve enters the inguinal canal:', opts: ['Through the deep inguinal ring', 'By piercing the fascia transversalis medial to the inferior epigastric vessels', 'Within the internal spermatic fascia', 'By piercing the internal oblique, not through the deep ring'], ans: 3, why: 'The ilioinguinal nerve runs in the neurovascular plane, pierces the internal oblique and enters the canal from the side. It leaves through the superficial ring.' },
    { q: 'The cremaster muscle is supplied by the:', opts: ['Genital branch of the genitofemoral nerve', 'Ilioinguinal nerve', 'Femoral branch of the genitofemoral nerve', 'Posterior scrotal nerves'], ans: 0, why: 'The genital branch of the genitofemoral nerve (L1, L2) is the efferent limb of the cremasteric reflex. The femoral branch and ilioinguinal carry the afferent limb.' },
    { q: 'A seminoma of the testis spreads first to which lymph nodes?', opts: ['Superficial inguinal', 'Internal iliac', 'Para-aortic', 'External iliac'], ans: 2, why: 'The testis keeps the lymph drainage of its developmental site: para-aortic nodes at L2. Only the scrotal skin drains to the superficial inguinal nodes.' },
    { q: 'A swelling in the groin lies below and lateral to the pubic tubercle and does not reduce. It is most likely a:', opts: ['Direct inguinal hernia', 'Femoral hernia', 'Indirect inguinal hernia', 'Spigelian hernia'], ans: 1, why: 'A femoral hernia emerges through the saphenous opening, below and lateral to the pubic tubercle. Inguinal hernias appear above and medial to it.' },
    { q: 'The skin over the posterior two thirds of the scrotum is supplied by which spinal segment?', opts: ['L1', 'L2', 'S1', 'S3'], ans: 3, why: 'Posterior scrotal nerves (pudendal) and the perineal branch of the posterior cutaneous nerve of the thigh carry S3. The anterior third is L1.' },
    { q: 'Regarding descent of the testis, which is correct?', opts: ['It lies at the deep ring from the fourth to the sixth month', 'It traverses the inguinal canal in the third month', 'It reaches the scrotum by the sixth month', 'It reaches the iliac fossa in the seventh month'], ans: 0, why: 'Iliac fossa by the third month, deep ring from the fourth to sixth, canal in the seventh, superficial ring in the eighth and scrotum by the ninth month.' },
    { q: 'A newborn has a scrotal swelling that is transilluminant and disappears when he lies down for some time. The anatomical basis is:', opts: ['Persistent gubernaculum', 'Failure of fusion of the labioscrotal swellings', 'Completely patent processus vaginalis', 'Obstruction of the pampiniform plexus'], ans: 2, why: 'A congenital hydrocele communicates with the peritoneal cavity through a patent processus vaginalis, so fluid drains back on lying down. A wider communication admits bowel: an indirect hernia.' },
    { q: 'Varicocele is commoner on the left side because the left testicular vein:', opts: ['Drains into the inferior vena cava at an acute angle', 'Drains into the left renal vein at a right angle', 'Has more valves than the right', 'Is shorter than the right'], ans: 1, why: 'The left testicular vein is longer and joins the left renal vein perpendicularly. The right joins the IVC obliquely.' }
  ]
});
