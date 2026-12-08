ANAT.lesson({
  id: 'h01',
  hour: 1,
  module: 'embryology',
  title: 'From one cell to three layers',
  hook: 'Three weeks turn one cell into a three-layered disc. Every organ you will ever be asked about is cut from one of those three sheets.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Think of a baker. On day 0 she has <b>one lump of dough</b> (the zygote). She keeps cutting it into smaller lumps without adding flour, so the pile stays the same size: that is <b>cleavage</b>. By day 3 it looks like a mulberry, the <b>morula</b>. Fluid seeps in and it becomes a hollow ball with a small lump stuck inside: the <b>blastocyst</b>. The shell will make the placenta. The lump inside will make the baby.</p>
<p>In week 2 the lump flattens into a <b>two-layer sandwich</b>. In week 3 the top slice pours cells through a groove to make a <b>three-layer sandwich</b>. Then the sandwich rolls up into a tube within a tube. That is all of early embryology: <mark>cut, hollow, flatten, layer, roll</mark>.</p>` },

    { t: 'steps', title: 'Making the gametes: where meiosis pauses',
      items: [
        { h: 'Germ cells arrive', p: 'Primordial germ cells arise from the <b>epiblast</b>, park in the wall of the <mark>yolk sac</mark>, and migrate along the dorsal mesentery to the gonads by week 5 to 6.' },
        { h: 'Oogenesis starts before birth', p: 'All oogonia enter meiosis I in fetal life and become primary oocytes. They stop in <mark>prophase I (diplotene)</mark> and wait there until puberty, some for 40 years or more.' },
        { h: 'Ovulation: the second pause', p: 'Just before ovulation the LH surge completes meiosis I, giving a secondary oocyte and the first polar body. Meiosis II begins and stops in <mark>metaphase II</mark>.' },
        { h: 'Fertilisation releases the brake', p: 'Meiosis II is completed <b>only if a sperm enters</b>. The second polar body is thrown out and the two pronuclei meet.' },
        { h: 'Spermatogenesis is different', p: 'It begins only at puberty, never pauses, and takes about <mark>74 days</mark>. Primary spermatocyte (46, 4N) → secondary spermatocyte (23, 2N) → spermatid (23, 1N). <b>Spermiogenesis</b> is the reshaping of a spermatid into a sperm, with no division.' },
        { h: 'Getting ready to fertilise', p: '<b>Capacitation</b> happens in the female tract (about 7 hours). The <b>acrosome reaction</b> follows binding to the zona pellucida. The <b>zona reaction</b> by cortical granules then blocks polyspermy.' }
      ] },

    { t: 'fig', title: 'Week 1: a seven-day trip to the uterus',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Week 1: the journey down the tube</text>
<text x="20" y="46" class="t-s t-soft">time runs from right (ovary) to left (uterus)</text>
<path d="M250 135 C200 92 90 92 60 150 C38 205 70 330 120 410 L205 410 C218 335 236 265 250 215 Z" class="f-muscle2 k-ink w2"/>
<path d="M250 158 C205 140 130 142 108 168 C112 240 138 330 152 400 L180 400 C188 322 216 244 250 200" class="f-c k-soft w2"/>
<path d="M250 158 C340 128 480 120 600 135 C625 138 645 130 660 118 L672 150 L660 172 L674 196 L660 228 C645 214 625 208 600 210 C480 188 340 190 250 200" class="f-c k-muscle w4 rnd"/>
<text x="160" y="430" text-anchor="middle" class="t-s t-soft">uterus (cut open)</text>
<text x="300" y="222" class="t-s t-soft">isthmus</text>
<text x="500" y="232" class="t-s t-soft">ampulla</text>
<g data-hs="ovary"><ellipse cx="652" cy="335" rx="44" ry="30" class="f-a k-ink w2"/><circle cx="630" cy="328" r="8" class="f-white k-ink w1"/><circle cx="672" cy="345" r="5" class="f-white k-ink w1"/><text x="652" y="385" text-anchor="middle" class="lbl">Ovary</text></g>
<g data-hs="oocyte"><circle cx="662" cy="172" r="10" class="f-A k-ink w2"/><path d="M662 240 V184" class="lead"/><text x="712" y="256" text-anchor="end" class="lbl">Ovulated oocyte</text><text x="712" y="270" text-anchor="end" class="lbl t-s">metaphase II arrest</text></g>
<g data-hs="fert"><circle cx="570" cy="170" r="14" class="f-A k-ink w2"/><circle cx="590" cy="156" r="3" class="f-ink k-none"/><path d="M592 154 q8 -8 14 -2 q5 6 12 -2" class="f-none k-ink w1"/><path d="M566 100 V155" class="lead"/><text x="566" y="78" text-anchor="middle" class="lbl">Fertilisation</text><text x="566" y="93" text-anchor="middle" class="lbl t-s">ampulla, day 0</text></g>
<g data-hs="cleave"><circle cx="470" cy="160" r="14" class="f-A k-ink w2"/><path d="M470 146 V174" class="f-none k-ink w2"/><path d="M470 100 V145" class="lead"/><text x="470" y="78" text-anchor="middle" class="lbl">2 cells</text><text x="470" y="93" text-anchor="middle" class="lbl t-s">about 30 hours</text></g>
<g data-hs="morula"><circle cx="350" cy="166" r="16" class="f-white k-ink w2"/><circle cx="343" cy="159" r="5" class="f-A k-ink w1"/><circle cx="356" cy="158" r="5" class="f-A k-ink w1"/><circle cx="350" cy="167" r="5" class="f-A k-ink w1"/><circle cx="341" cy="172" r="5" class="f-A k-ink w1"/><circle cx="359" cy="172" r="5" class="f-A k-ink w1"/><circle cx="350" cy="177" r="4" class="f-A k-ink w1"/><path d="M347 100 V149" class="lead"/><text x="345" y="78" text-anchor="middle" class="lbl">Morula: 16 cells</text><text x="345" y="93" text-anchor="middle" class="lbl t-s">day 3, in uterus by day 4</text></g>
<g data-hs="blast"><circle cx="200" cy="180" r="17" class="f-white k-B w3"/><ellipse cx="208" cy="172" rx="7" ry="6" class="f-B k-none"/><path d="M150 88 L192 165" class="lead"/><text x="130" y="66" text-anchor="middle" class="lbl">Blastocyst</text><text x="130" y="81" text-anchor="middle" class="lbl t-s">day 4 to 5, zona lost</text></g>
<g data-hs="implant"><ellipse cx="100" cy="246" rx="10" ry="16" class="f-C k-none"/><circle cx="114" cy="246" r="15" class="f-white k-B w3"/><ellipse cx="106" cy="246" rx="5" ry="8" class="f-B k-none"/><path d="M286 292 L132 250" class="lead"/><text x="290" y="296" class="lbl">Implantation: day 6 to 7</text><text x="290" y="311" class="lbl t-s">posterior wall of body, near fundus</text></g>
</svg>`,
      hotspots: [
        { id: 'ovary', label: 'Ovary', text: 'Primary oocytes wait here in prophase I (diplotene) from fetal life. Meiosis I finishes just before ovulation, under the LH surge.' },
        { id: 'oocyte', label: 'Ovulated secondary oocyte', text: 'Arrested in metaphase of meiosis II. It is surrounded by the zona pellucida and corona radiata, and stays fertilisable for about 24 hours.' },
        { id: 'fert', label: 'Fertilisation in the ampulla', text: 'The ampulla is the widest part of the tube and the normal site of fertilisation. It is also the commonest site of ectopic pregnancy.' },
        { id: 'cleave', label: 'Cleavage (2-cell stage)', text: 'Mitotic divisions inside the zona pellucida. Cells (blastomeres) get smaller each time, so the total size does not increase. Two cells by about 30 hours.' },
        { id: 'morula', label: 'Morula', text: 'A solid ball of 12 to 16 cells at about day 3. It enters the uterine cavity around day 4. Inner cells form the inner cell mass, outer cells the trophoblast.' },
        { id: 'blast', label: 'Blastocyst', text: 'Fluid creates the blastocoele. Embryoblast (inner cell mass) makes the embryo, trophoblast makes the placenta. The zona pellucida is shed on about day 5 so that implantation can begin.' },
        { id: 'implant', label: 'Implantation', text: 'Begins on day 6 to 7 and is complete by about day 11 to 12. Normal site: upper posterior wall of the body of the uterus. Implantation near the internal os gives placenta praevia.' }
      ],
      caption: 'Schematic of the right uterine tube and the opened uterus. Notice that the embryo is still a free-floating morula when it reaches the uterine cavity.' },

    { t: 'photo', title: 'A real day-5 blastocyst',
      file: 'Blastocyst, day 5.JPG',
      caption: 'A living human blastocyst under the microscope. Find the <b>fluid-filled cavity</b> (blastocoele), the thin outer shell of <b>trophoblast</b> that will build the placenta, and the clump of cells on one side, the <b>inner cell mass</b>, that will build the embryo.',
      credit: 'Ekem, courtesy of RWJMS IVF Program, Wikimedia Commons, public domain',
      alt: 'Light micrograph of a human blastocyst five days after fertilisation showing the cavity, outer trophoblast and inner cell mass' },

    { t: 'facts', title: 'Week 1 and implantation: one-liners',
      items: [
        'Fertilisation occurs in the <mark>ampulla</mark> of the uterine tube, usually within 24 hours of ovulation.',
        'The <mark>morula has 16 cells</mark> (12 to 16) and forms at about day 3. Compaction begins at the 8-cell stage.',
        'The blastocyst sheds its zona pellucida (hatching) before it can implant. Implantation starts on <mark>day 6 to 7</mark>.',
        'Normal implantation site: <mark>posterior wall of the body of the uterus</mark>, near the fundus. The embryo embeds completely: interstitial implantation.',
        'Commonest site of ectopic pregnancy: the uterine tube, and within it the <mark>ampulla</mark>.',
        'Tubal ectopics in the narrow <b>isthmus</b> rupture earliest. Those in the <b>interstitial (intramural)</b> part rupture late and bleed heavily.',
        'Commonest site of an abdominal ectopic pregnancy: the <mark>rectouterine pouch (pouch of Douglas)</mark>.',
        '<b>hCG</b> is made by the <mark>syncytiotrophoblast</mark> and keeps the corpus luteum alive. It is the basis of pregnancy tests from the end of week 2.'
      ] },

    { t: 'fig', title: 'Week 2: the two-layered disc',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Week 2: an embryo hung inside its shell</text>
<text x="20" y="46" class="t-s t-soft">about day 12 to 13, fully buried in endometrium</text>
<g data-hs="syn"><circle cx="270" cy="240" r="180" class="f-muscle2 k-ink w2"/><ellipse cx="125" cy="170" rx="9" ry="6" class="f-art k-none"/><ellipse cx="118" cy="300" rx="9" ry="6" class="f-art k-none"/><ellipse cx="190" cy="385" rx="9" ry="6" class="f-art k-none"/><ellipse cx="350" cy="390" rx="9" ry="6" class="f-art k-none"/><ellipse cx="425" cy="300" rx="9" ry="6" class="f-art k-none"/><ellipse cx="200" cy="88" rx="9" ry="6" class="f-art k-none"/><ellipse cx="345" cy="90" rx="9" ry="6" class="f-art k-none"/><path d="M496 76 L412 128" class="lead"/><text x="500" y="80" class="lbl">Syncytiotrophoblast</text></g>
<g data-hs="cyt"><circle cx="270" cy="240" r="154" class="f-b k-B w2"/><path d="M496 111 L402 180" class="lead"/><text x="500" y="115" class="lbl">Cytotrophoblast</text></g>
<g data-hs="eem"><circle cx="270" cy="240" r="138" class="f-a k-soft w1"/><path d="M496 146 L400 213" class="lead"/><text x="500" y="150" class="lbl">Extraembryonic mesoderm</text></g>
<g data-hs="coelom"><circle cx="270" cy="240" r="122" class="f-white k-soft w1"/><path d="M496 366 L332 326" class="lead"/><text x="500" y="370" class="lbl">Chorionic cavity</text><text x="500" y="385" class="lbl t-s">(extraembryonic coelom)</text></g>
<g data-hs="stalk"><rect x="255" y="118" width="30" height="50" class="f-a k-soft w1"/><path d="M496 181 L288 140" class="lead"/><text x="500" y="185" class="lbl">Connecting stalk</text></g>
<g data-hs="amnion"><ellipse cx="270" cy="197" rx="52" ry="32" class="f-csf k-B w2"/><path d="M496 216 L318 200" class="lead"/><text x="500" y="220" class="lbl">Amniotic cavity</text></g>
<g data-hs="yolk"><ellipse cx="270" cy="291" rx="46" ry="42" class="f-a k-A w2"/><path d="M496 326 L314 296" class="lead"/><text x="500" y="330" class="lbl">Primary yolk sac</text></g>
<g data-hs="epi"><rect x="222" y="227" width="96" height="14" class="f-B k-ink w1"/><path d="M496 251 L320 234" class="lead"/><text x="500" y="255" class="lbl">Epiblast (columnar)</text></g>
<g data-hs="hypo"><rect x="222" y="241" width="96" height="8" class="f-A k-ink w1"/><path d="M496 286 L320 246" class="lead"/><text x="500" y="290" class="lbl">Hypoblast (cuboidal)</text></g>
<text x="20" y="430" class="t-s t-soft">red dots: lacunae filling with maternal blood</text>
</svg>`,
      hotspots: [
        { id: 'syn', label: 'Syncytiotrophoblast', text: 'Outer, multinucleate, no cell boundaries, no mitoses. It invades the endometrium, opens maternal sinusoids into its lacunae (uteroplacental circulation begins) and secretes hCG.' },
        { id: 'cyt', label: 'Cytotrophoblast', text: 'Inner layer of single cells with clear boundaries. These are the dividing cells: they feed new nuclei into the syncytium.' },
        { id: 'eem', label: 'Extraembryonic mesoderm', text: 'Loose tissue that fills the space between trophoblast and the embryo. Cavities in it join to form the chorionic cavity, splitting it into somatic and splanchnic layers.' },
        { id: 'coelom', label: 'Chorionic cavity', text: 'Also called the extraembryonic coelom. It surrounds the embryo, amnion and yolk sac everywhere except at the connecting stalk.' },
        { id: 'stalk', label: 'Connecting stalk', text: 'The only bridge of extraembryonic mesoderm between embryo and trophoblast. With its vessels it becomes the umbilical cord.' },
        { id: 'amnion', label: 'Amniotic cavity', text: 'Appears within the epiblast on about day 8. Its floor is the epiblast, so the amnion is always on the ectoderm (dorsal) side.' },
        { id: 'yolk', label: 'Yolk sac', text: 'Lined by cells from the hypoblast. Its roof is the hypoblast. It is the first site of blood formation and the temporary home of the primordial germ cells.' },
        { id: 'epi', label: 'Epiblast', text: 'Tall columnar cells facing the amniotic cavity. The epiblast gives rise to all three germ layers of the embryo.' },
        { id: 'hypo', label: 'Hypoblast', text: 'Small cuboidal cells facing the yolk sac. It forms no adult tissue. A thickening at its cranial end is the prechordal plate.' }
      ],
      caption: 'Section through an implanted conceptus at the end of week 2. Notice that the embryo proper is just the two small bars in the middle; everything else is support tissue.' },

    { t: 'mnemonic', title: 'Week 2 is the week of twos',
      text: 'Week 2 = twos. Week 3 = threes.',
      expand: `<ul>
<li><b>Two trophoblast layers:</b> cytotrophoblast and syncytiotrophoblast.</li>
<li><b>Two embryoblast layers:</b> epiblast and hypoblast (the bilaminar disc).</li>
<li><b>Two cavities:</b> amniotic cavity and yolk sac.</li>
<li><b>Two layers of extraembryonic mesoderm:</b> somatic and splanchnic, split by the chorionic cavity.</li>
<li><b>Week 3:</b> three germ layers (gastrulation), and three new midline structures: primitive streak, notochord, neural plate.</li>
</ul>` },

    { t: 'reveal', title: 'Think first',
      q: 'The bilaminar disc has two layers. Which one builds the ectoderm, the mesoderm and the endoderm of the embryo?',
      a: '<p>The <mark>epiblast</mark> alone. During gastrulation epiblast cells dive through the primitive streak. The first wave pushes the hypoblast aside and becomes definitive <b>endoderm</b>. The next wave spreads between the layers as <b>mesoderm</b>. The cells that stay on top become <b>ectoderm</b>. The hypoblast contributes nothing to the adult.</p>' },

    { t: 'fig', title: 'Week 3: gastrulation through the streak',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Gastrulation: two layers become three</text>
<text x="130" y="52" text-anchor="middle" class="t-s t-soft">CRANIAL</text>
<text x="130" y="428" text-anchor="middle" class="t-s t-soft">CAUDAL</text>
<path d="M130 62 C215 62 232 150 212 245 C198 322 172 392 130 404 C88 392 62 322 48 245 C28 150 45 62 130 62 Z" class="f-b k-B w3"/>
<g data-hs="prechordal"><ellipse cx="130" cy="100" rx="17" ry="10" class="f-E k-ink w2"/><path d="M148 98 L226 96" class="lead"/><text x="230" y="100" class="lbl">Prechordal plate</text></g>
<g data-hs="noto"><path d="M130 122 V226" class="f-none k-A w8 rnd"/><path d="M135 170 L226 150" class="lead"/><text x="230" y="154" class="lbl">Notochord</text></g>
<g data-hs="node"><circle cx="130" cy="240" r="11" class="f-C k-ink w2"/><path d="M142 238 L226 218" class="lead"/><text x="230" y="222" class="lbl">Primitive node</text></g>
<g data-hs="streak"><path d="M130 254 V352" class="f-none k-ink w12 o25 rnd"/><path d="M130 254 V352" class="f-none k-ink w4 rnd"/><path d="M137 300 L226 290" class="lead"/><text x="230" y="294" class="lbl">Primitive streak</text></g>
<g data-hs="cloacal"><ellipse cx="130" cy="376" rx="11" ry="8" class="f-E k-ink w2"/><path d="M142 376 L226 368" class="lead"/><text x="230" y="372" class="lbl">Cloacal membrane</text></g>
<text x="550" y="96" text-anchor="middle" class="t-b">Section across the streak</text>
<path d="M130 300 H60" class="f-none k-soft w1 dash"/>
<g data-hs="epi"><rect x="410" y="150" width="118" height="26" class="f-B k-ink w1"/><rect x="572" y="150" width="118" height="26" class="f-B k-ink w1"/><text x="410" y="140" class="lbl">Epiblast (becomes ectoderm)</text></g>
<path d="M500 146 C530 150 545 170 546 200 C546 215 520 222 480 222" class="f-none k-ink w2"/><polygon points="480,217 470,222 480,227" class="f-ink k-none"/>
<path d="M600 146 C570 150 555 170 554 200 C554 215 580 222 620 222" class="f-none k-ink w2"/><polygon points="620,217 630,222 620,227" class="f-ink k-none"/>
<path d="M550 180 V246" class="f-none k-ink w2 dash"/>
<g data-hs="meso"><circle cx="430" cy="212" r="7" class="f-C k-ink w1"/><circle cx="452" cy="226" r="7" class="f-C k-ink w1"/><circle cx="455" cy="205" r="7" class="f-C k-ink w1"/><circle cx="645" cy="205" r="7" class="f-C k-ink w1"/><circle cx="648" cy="226" r="7" class="f-C k-ink w1"/><circle cx="670" cy="212" r="7" class="f-C k-ink w1"/><path d="M445 300 L448 236" class="lead"/><text x="410" y="316" class="lbl">Mesoderm</text></g>
<g data-hs="endo"><rect x="432" y="250" width="236" height="12" class="f-A k-ink w1"/><rect x="410" y="250" width="22" height="12" class="f-grey k-ink w1"/><rect x="668" y="250" width="22" height="12" class="f-grey k-ink w1"/><path d="M600 300 L590 264" class="lead"/><text x="545" y="316" class="lbl">Definitive endoderm</text></g>
<text x="410" y="344" class="t-s t-soft">grey ends: hypoblast being pushed aside</text>
<text x="550" y="386" text-anchor="middle" class="t-b">All three layers come from the epiblast</text>
</svg>`,
      hotspots: [
        { id: 'prechordal', label: 'Prechordal plate', text: 'A patch at the cranial end where ectoderm and endoderm stay stuck together with no mesoderm between. It marks the future mouth (oropharyngeal membrane) and tells you which end is the head.' },
        { id: 'noto', label: 'Notochord', text: 'A midline rod laid down by cells passing through the primitive node and moving cranially as far as the prechordal plate. It induces the overlying ectoderm to form the neural plate. Adult remnant: nucleus pulposus.' },
        { id: 'node', label: 'Primitive node (Hensen)', text: 'The raised cranial end of the streak, around the primitive pit. Cells entering here form the notochord.' },
        { id: 'streak', label: 'Primitive streak', text: 'Appears at about day 15 at the caudal end of the epiblast. Its appearance marks the start of gastrulation and fixes the body axes. It normally disappears by the end of week 4; remnants give a sacrococcygeal teratoma.' },
        { id: 'cloacal', label: 'Cloacal membrane', text: 'Caudal patch of ectoderm fused to endoderm with no mesoderm. It marks the future anus and urogenital openings.' },
        { id: 'epi', label: 'Epiblast', text: 'Cells move to the streak, detach and slip beneath. Whatever stays on the surface is now called ectoderm.' },
        { id: 'meso', label: 'Intraembryonic mesoderm', text: 'The second wave of epiblast cells spreads between the two layers. It reaches everywhere except the prechordal plate and the cloacal membrane.' },
        { id: 'endo', label: 'Definitive endoderm', text: 'The first wave of epiblast cells displaces the hypoblast and replaces it. So even the gut lining is epiblast in origin.' }
      ],
      caption: 'Left: the disc seen from above (dorsal view) at about day 16 to 18. Right: a slice across the streak. Notice the streak is at the tail end and the notochord grows towards the head.' },

    { t: 'facts', title: 'Streak and notochord: one-liners',
      items: [
        'Gastrulation begins with the <mark>primitive streak</mark> at about day 15. It is the first sign of the embryonic axis.',
        '<mark>The epiblast is the source of all three germ layers.</mark>',
        'The <mark>prechordal plate</mark> marks the cranial end and the site of the future mouth.',
        'Two places have no mesoderm: the <b>oropharyngeal membrane</b> (ruptures in week 4) and the <b>cloacal membrane</b> (ruptures in week 7).',
        'Persistent streak remnants: <mark>sacrococcygeal teratoma</mark>, the commonest tumour of the newborn, with tissue from all three layers.',
        'Notochord remnants in the adult: <mark>nucleus pulposus</mark> of the intervertebral disc and the <mark>apical ligament of the dens</mark>.',
        'Tumour of notochord remnants: <b>chordoma</b>, typically at the clivus or the sacrococcygeal region.',
        'Too little caudal mesoderm gives <b>caudal dysgenesis (sirenomelia)</b>, classically linked to maternal diabetes.'
      ] },

    { t: 'steps', title: 'Neurulation: zipping up the neural tube',
      items: [
        { h: 'Day 18: neural plate', p: 'The notochord signals the ectoderm above it to thicken into the <b>neural plate</b>. This ectoderm is now called neuroectoderm.' },
        { h: 'Day 20: groove and folds', p: 'The edges of the plate rise as <b>neural folds</b> with a <b>neural groove</b> between them.' },
        { h: 'Day 22: first fusion', p: 'The folds meet and fuse first in the <mark>cervical region</mark> (near the 5th somite). Closure then runs both ways, like two zips.' },
        { h: 'Day 25: cranial end closes', p: 'The <mark>anterior (cranial) neuropore closes on day 25</mark>. Failure gives <b>anencephaly</b>.' },
        { h: 'Day 27 to 28: caudal end closes', p: 'The <mark>posterior (caudal) neuropore closes on day 27 to 28</mark>. Failure gives <b>spina bifida</b>, commonest in the lumbosacral region.' },
        { h: 'Crest cells leave', p: 'As the folds fuse, cells at their crests detach and migrate away. These are the <b>neural crest</b> cells, sometimes called the fourth germ layer.' }
      ] },

    { t: 'fig', title: 'Cross-section: tube, crest and three mesoderms',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Week 4: what lies where</text>
<text x="360" y="505" text-anchor="middle" class="t-s t-soft">transverse section, dorsal side at the top</text>
<g data-hs="ecto"><path d="M170 420 C190 220 290 90 360 90 C430 90 530 220 550 420" class="f-none k-B w4 rnd"/><path d="M126 196 L226 216" class="lead"/><text x="12" y="200" class="lbl">Surface ectoderm</text></g>
<g data-hs="gut"><ellipse cx="360" cy="320" rx="70" ry="55" class="f-a k-A w3"/><path d="M360 456 V376" class="lead"/><text x="360" y="472" text-anchor="middle" class="lbl">Gut endoderm</text></g>
<g data-hs="splanchnic"><path d="M250 248 C245 330 300 400 360 400 C420 400 475 330 470 248" class="f-none k-C w6 rnd"/><path d="M566 336 L466 306" class="lead"/><text x="570" y="340" class="lbl">Splanchnic layer</text><text x="570" y="355" class="lbl t-s">lateral plate (visceral)</text></g>
<g data-hs="somatic"><path d="M246 230 C225 260 205 330 195 420" class="f-none k-muscle w6 rnd"/><path d="M474 230 C495 260 515 330 525 420" class="f-none k-muscle w6 rnd"/><path d="M112 306 L212 306" class="lead"/><text x="12" y="310" class="lbl">Somatic layer</text><text x="12" y="325" class="lbl t-s">lateral plate (parietal)</text></g>
<g data-hs="coelom"><ellipse cx="238" cy="362" rx="19" ry="38" class="f-csf k-none"/><ellipse cx="482" cy="362" rx="19" ry="38" class="f-csf k-none"/><path d="M140 386 L224 368" class="lead"/><text x="12" y="390" class="lbl t-s">Intraembryonic coelom</text></g>
<g data-hs="inter"><ellipse cx="262" cy="235" rx="16" ry="14" class="f-D k-ink w2"/><ellipse cx="458" cy="235" rx="16" ry="14" class="f-D k-ink w2"/><path d="M144 250 L246 238" class="lead"/><text x="12" y="254" class="lbl t-s">Intermediate mesoderm</text></g>
<g data-hs="somite"><rect x="285" y="150" width="43" height="65" rx="12" class="f-muscle k-ink w2"/><rect x="392" y="150" width="43" height="65" rx="12" class="f-muscle k-ink w2"/><path d="M566 172 L437 182" class="lead"/><text x="570" y="170" class="lbl">Somite</text><text x="570" y="185" class="lbl t-s">paraxial mesoderm</text></g>
<g data-hs="tube"><ellipse cx="360" cy="165" rx="24" ry="36" class="f-b k-B w3"/><ellipse cx="360" cy="165" rx="6" ry="18" class="f-white k-B w1"/><path d="M360 68 V128" class="lead"/><text x="360" y="62" text-anchor="middle" class="lbl">Neural tube</text></g>
<g data-hs="crest"><circle cx="322" cy="126" r="6" class="f-E k-ink w1"/><circle cx="312" cy="136" r="6" class="f-E k-ink w1"/><circle cx="326" cy="140" r="5" class="f-E k-ink w1"/><circle cx="398" cy="126" r="6" class="f-E k-ink w1"/><circle cx="408" cy="136" r="6" class="f-E k-ink w1"/><circle cx="394" cy="140" r="5" class="f-E k-ink w1"/><path d="M566 106 L414 130" class="lead"/><text x="570" y="110" class="lbl">Neural crest</text></g>
<g data-hs="noto"><circle cx="360" cy="230" r="12" class="f-A k-ink w2"/><path d="M566 286 L372 236" class="lead"/><text x="570" y="290" class="lbl">Notochord</text></g>
</svg>`,
      hotspots: [
        { id: 'ecto', label: 'Surface ectoderm', text: 'Forms epidermis, hair, nails, skin glands and the mammary gland. Also the lens, the inner ear (otic placode), the anterior pituitary (Rathke pouch) and tooth enamel.' },
        { id: 'tube', label: 'Neural tube (neuroectoderm)', text: 'Forms the brain and spinal cord, including neurons, astrocytes, oligodendrocytes and ependyma. Also the retina, pineal gland and posterior pituitary.' },
        { id: 'crest', label: 'Neural crest', text: 'Cells from the lips of the closing neural folds. They migrate widely: ganglia, Schwann cells, adrenal medulla, melanocytes, facial skeleton and the aorticopulmonary septum.' },
        { id: 'noto', label: 'Notochord', text: 'The rod around which the vertebral bodies form. It persists only as the nucleus pulposus.' },
        { id: 'somite', label: 'Somite (paraxial mesoderm)', text: 'Each somite splits into sclerotome (vertebrae and ribs), myotome (skeletal muscle) and dermatome (dermis of the back). First pair appears on about day 20; 42 to 44 pairs form.' },
        { id: 'inter', label: 'Intermediate mesoderm', text: 'Forms the urogenital system: kidneys, gonads and their ducts. Remember it as the urogenital ridge.' },
        { id: 'somatic', label: 'Somatic (parietal) lateral plate', text: 'Lies against the ectoderm. Forms the parietal layer of the serous membranes, and the bones and connective tissue of the limbs and body wall.' },
        { id: 'splanchnic', label: 'Splanchnic (visceral) lateral plate', text: 'Lies against the endoderm. Forms the visceral serous membranes, the smooth muscle and connective tissue of the gut, and the heart and blood vessels.' },
        { id: 'coelom', label: 'Intraembryonic coelom', text: 'The split inside the lateral plate. It becomes the pericardial, pleural and peritoneal cavities.' },
        { id: 'gut', label: 'Gut tube (endoderm)', text: 'Forms the epithelium of the gut and airways, plus the liver, pancreas, thyroid follicles, parathyroids, thymic epithelium and the lining of the bladder.' }
      ],
      caption: 'Schematic transverse section of a 4-week embryo. Notice the three blocks of mesoderm in order from the midline: paraxial, intermediate, lateral plate.' },

    { t: 'table', title: 'Neural crest: the list examiners love',
      head: ['Group', 'Neural crest derivatives'],
      rows: [
        ['Ganglia', '<mark>Dorsal root ganglia</mark>, sensory ganglia of cranial nerves, sympathetic and parasympathetic ganglia, enteric plexuses'],
        ['Glia', '<mark>Schwann cells</mark>, satellite cells of ganglia'],
        ['Endocrine', '<mark>Adrenal medulla</mark> (chromaffin cells), <mark>parafollicular C cells</mark> of the thyroid'],
        ['Pigment', '<mark>Melanocytes</mark>'],
        ['Meninges', '<mark>Leptomeninges</mark>: pia and arachnoid (dura is mesoderm)'],
        ['Head and neck', '<mark>Facial skeleton</mark> and pharyngeal arch cartilages, <mark>odontoblasts</mark> (dentine), dermis of the face'],
        ['Heart', '<mark>Aorticopulmonary (spiral) septum</mark> and the cushions of the outflow tract'],
        ['Common traps: NOT crest', 'Microglia and adrenal cortex (mesoderm), enamel and anterior pituitary (surface ectoderm), oligodendrocytes and retina (neural tube)']
      ] },

    { t: 'table', title: 'Germ layer derivatives at a glance',
      head: ['Layer', 'Key derivatives'],
      rows: [
        ['Surface ectoderm', 'Epidermis, hair, nails, sweat, sebaceous and mammary glands, lens, inner ear, anterior pituitary, enamel, parotid gland, anal canal below the pectinate line'],
        ['Neuroectoderm', 'Brain, spinal cord, retina, optic nerve, pineal, posterior pituitary, astrocytes, oligodendrocytes, ependyma'],
        ['Neural crest', 'See the table above'],
        ['Paraxial mesoderm', 'Somites: vertebrae, ribs, skeletal muscle, dermis of the back'],
        ['Intermediate mesoderm', 'Kidneys, ureters, gonads, genital ducts'],
        ['Lateral plate mesoderm', 'Serous membranes, heart, vessels, blood, spleen, limb skeleton, smooth muscle of gut'],
        ['Endoderm', 'Epithelium of gut, airways, bladder and urethra; liver, pancreas, thyroid follicular cells, parathyroids, thymus; lining of middle ear and auditory tube']
      ] },

    { t: 'facts', title: 'Folding and the chorionic villi',
      items: [
        '<b>Folding</b> happens in week 4. Head and tail folds are driven by the growing brain; lateral folds by the growing somites.',
        'The heart and septum transversum start <b>cranial</b> to the mouth. The head fold swings them to the ventral side, caudal to the mouth.',
        'Folding pinches the yolk sac: the part taken inside becomes the gut, the neck becomes the <b>vitelline duct</b>.',
        '<mark>Primary villus</mark>: cytotrophoblast core covered by syncytiotrophoblast (about day 13).',
        '<mark>Secondary villus</mark>: extraembryonic <b>mesoderm</b> grows into the core.',
        '<mark>Tertiary villus</mark>: fetal <b>capillaries</b> appear in the mesoderm (end of week 3). The heart starts beating early in week 4.',
        'The placenta has a fetal part, the <mark>chorion frondosum</mark>, and a maternal part, the <mark>decidua basalis</mark>.',
        'The human placenta is <b>haemochorial</b>: maternal blood bathes the chorionic villi directly.'
      ] },

    { t: 'photo', title: 'A tertiary villus in section',
      file: 'Gray37.png',
      caption: 'Look for the <b>fetal vessels inside the mesodermal core</b> of each villus: that is what makes a villus tertiary. Maternal blood fills the intervillous space outside. The trophoblast between the two bloods is the placental barrier.',
      credit: 'Gray\'s Anatomy (1918), fig. 37, modified from Bryce, public domain',
      alt: 'Diagram of tertiary chorionic villi containing fetal blood vessels and projecting into the maternal blood space' },

    { t: 'table', title: 'Placental barrier: early versus late',
      head: ['', 'Up to about 4 months', 'After 4 months'],
      rows: [
        ['Layers', '4', '2 (plus thin basement membranes)'],
        ['1', 'Syncytiotrophoblast', 'Syncytiotrophoblast'],
        ['2', 'Cytotrophoblast', 'Mostly disappears'],
        ['3', 'Villous connective tissue (mesoderm)', 'Thins out'],
        ['4', 'Endothelium of fetal capillary', 'Endothelium of fetal capillary'],
        ['Result', 'Thicker, slower exchange', 'Thin vasculosyncytial membrane, faster exchange']
      ] },

    { t: 'facts', title: 'Cord, fluid and twins: one-liners',
      items: [
        'Umbilical cord contents: <mark>two umbilical arteries, one umbilical vein (the left)</mark>, Wharton jelly, and remnants of the allantois and vitelline duct. It is covered by amnion.',
        'The <b>right</b> umbilical vein disappears. A single umbilical artery is associated with cardiac and renal anomalies.',
        '<mark>Polyhydramnios</mark> (over 2 litres): the fetus cannot swallow or absorb. Think oesophageal or duodenal atresia and anencephaly; also maternal diabetes.',
        '<mark>Oligohydramnios</mark>: the fetus cannot pass urine. Think bilateral renal agenesis and posterior urethral valves. It causes pulmonary hypoplasia and limb deformities (Potter sequence).',
        '<b>Dizygotic twins</b> are always dichorionic and diamniotic.',
        '<b>Monozygotic twins</b>: the later the split, the more is shared. The commonest type is <mark>monochorionic diamniotic</mark> (split at the blastocyst stage, days 4 to 8).',
        'Split at days 1 to 3: dichorionic diamniotic. Days 8 to 12: monochorionic monoamniotic. After about day 13: <mark>conjoined twins</mark>.',
        'Teratogens: weeks 1 to 2 are <b>all or none</b>. <mark>Weeks 3 to 8</mark> (organogenesis) are the most sensitive. From week 9 the effects are mainly on growth and function.'
      ] },

    { t: 'photo', title: 'The placenta in real life',
      file: 'Human placenta both sides.jpg',
      caption: 'One side is shiny, covered by amnion, with vessels radiating from the cord: the <b>fetal surface</b>. The other is rough and divided into lobes called cotyledons: the <b>maternal surface</b>, which was attached to the decidua basalis.',
      credit: 'Habj and Ravedave, combined by Hairy Dude, Wikimedia Commons, public domain',
      alt: 'Photograph of a delivered human placenta showing the smooth fetal side with the cord and the lobulated maternal side' },

    { t: 'clinical', title: 'When the first three weeks go wrong',
      items: [
        { h: 'Sacrococcygeal teratoma', p: 'The primitive streak should vanish by the end of week 4. Leftover pluripotent streak cells at the tail end grow into a tumour with all three germ layers. It is the commonest tumour of the newborn and is more frequent in girls.' },
        { h: 'Neural tube defects', p: 'Failure of the anterior neuropore gives anencephaly (with polyhydramnios); failure of the posterior neuropore gives spina bifida. Open defects leak fetal protein, so <b>alpha-fetoprotein</b> is raised in maternal serum and amniotic fluid, with acetylcholinesterase in the fluid. Periconceptional <b>folic acid</b> (400 micrograms daily) reduces the risk; valproate increases it.' },
        { h: 'Ruptured tubal ectopic', p: 'A blastocyst that implants in the tube has no decidua to hold back the syncytiotrophoblast. It erodes the tubal wall and its vessels. Blood collects in the lowest point of the peritoneal cavity, the rectouterine pouch.' },
        { h: 'Hirschsprung disease', p: 'Neural crest cells fail to migrate to the distal gut, so the enteric ganglia of the myenteric and submucosal plexuses are absent. The aganglionic segment cannot relax and the bowel above it dilates.' }
      ] }
  ],

  cards: [
    { q: 'Where does fertilisation normally occur?', a: 'Ampulla of the uterine tube.' },
    { q: 'In which stage is the ovulated oocyte arrested?', a: 'Metaphase of meiosis II.' },
    { q: 'In which stage do primary oocytes wait from fetal life to puberty?', a: 'Prophase I (diplotene).' },
    { q: 'How many cells in a morula, and on which day?', a: '16 cells (12 to 16), about day 3.' },
    { q: 'When does implantation begin?', a: 'Day 6 to 7 after fertilisation.' },
    { q: 'Commonest site of ectopic pregnancy?', a: 'Ampulla of the uterine tube.' },
    { q: 'Which cells secrete hCG?', a: 'Syncytiotrophoblast.' },
    { q: 'Which layer gives rise to all three germ layers?', a: 'Epiblast.' },
    { q: 'What marks the cranial end of the embryonic disc?', a: 'Prechordal plate.' },
    { q: 'Adult remnants of the notochord?', a: 'Nucleus pulposus and apical ligament of the dens.' },
    { q: 'Where does neural tube closure begin?', a: 'Cervical region, near the 5th somite.' },
    { q: 'Closure days of the anterior and posterior neuropores?', a: 'Anterior day 25; posterior day 27 to 28.' },
    { q: 'Tumour from persistent primitive streak?', a: 'Sacrococcygeal teratoma.' },
    { q: 'Which mesoderm forms the kidneys and gonads?', a: 'Intermediate mesoderm.' },
    { q: 'What defines a tertiary chorionic villus?', a: 'Fetal capillaries within its mesodermal core.' },
    { q: 'Layers of the late placental barrier?', a: 'Syncytiotrophoblast and fetal capillary endothelium.' },
    { q: 'Contents of the umbilical cord?', a: 'Two arteries, one (left) vein, Wharton jelly.' },
    { q: 'Commonest type of monozygotic twinning?', a: 'Monochorionic diamniotic.' }
  ],

  quiz: [
    { q: 'A secondary oocyte completes its second meiotic division:',
      opts: ['At the LH surge', 'At the time of ovulation', 'Only at fertilisation', 'In fetal life'],
      ans: 2,
      why: 'Meiosis II is arrested in metaphase and is completed only when a sperm penetrates. The LH surge completes meiosis I, not meiosis II.' },
    { q: 'All of the following are derived from the neural crest EXCEPT:',
      opts: ['Adrenal cortex', 'Schwann cells', 'Melanocytes', 'Odontoblasts'],
      ans: 0,
      why: 'The adrenal cortex is mesodermal. The adrenal medulla, not the cortex, is neural crest.' },
    { q: 'The intraembryonic mesoderm is derived from the:',
      opts: ['Hypoblast', 'Epiblast', 'Cytotrophoblast', 'Yolk sac endoderm'],
      ans: 1,
      why: 'Epiblast cells migrate through the primitive streak to form mesoderm and definitive endoderm. The hypoblast forms no tissue of the embryo proper.' },
    { q: 'A newborn girl has a large mass attached to the coccyx containing hair, teeth and gut-like tissue. It arises from remnants of the:',
      opts: ['Notochord', 'Neurenteric canal', 'Cloacal membrane', 'Primitive streak'],
      ans: 3,
      why: 'Sacrococcygeal teratoma comes from persistent pluripotent cells of the primitive streak. Notochord remnants give a chordoma, which does not contain all three germ layers.' },
    { q: 'The posterior neuropore closes on about day:',
      opts: ['27 to 28', '18', '22', '25'],
      ans: 0,
      why: 'Fusion starts in the cervical region around day 22. The anterior neuropore closes on day 25 and the posterior on day 27 to 28.' },
    { q: 'The nucleus pulposus of the intervertebral disc is a remnant of the:',
      opts: ['Sclerotome', 'Neural crest', 'Notochord', 'Primitive streak'],
      ans: 2,
      why: 'The notochord regresses within the vertebral bodies and persists only as the nucleus pulposus. The annulus fibrosus and vertebral bodies come from the sclerotome.' },
    { q: 'In the bilaminar germ disc, the epiblast cells are:',
      opts: ['Cuboidal and face the yolk sac', 'Columnar and face the amniotic cavity', 'Squamous and face the chorionic cavity', 'Multinucleate and face the endometrium'],
      ans: 1,
      why: 'Epiblast cells are tall columnar and form the floor of the amniotic cavity. Hypoblast cells are small cuboidal and face the yolk sac.' },
    { q: 'A woman with 6 weeks of amenorrhoea presents with sudden lower abdominal pain and shock. Blood from a ruptured tubal pregnancy will first collect in the:',
      opts: ['Vesicouterine pouch', 'Right paracolic gutter', 'Hepatorenal pouch', 'Rectouterine pouch'],
      ans: 3,
      why: 'The rectouterine pouch (pouch of Douglas) is the most dependent part of the female peritoneal cavity in the upright position.' },
    { q: 'Which of the following is NOT a layer of the placental barrier in the first trimester?',
      opts: ['Decidua basalis', 'Cytotrophoblast', 'Syncytiotrophoblast', 'Fetal capillary endothelium'],
      ans: 0,
      why: 'The early barrier is syncytiotrophoblast, cytotrophoblast, villous mesoderm and fetal endothelium. The decidua basalis is the maternal part of the placenta, not part of the barrier.' },
    { q: 'Monozygotic twins who share one chorion but have separate amnions result from splitting at the:',
      opts: ['Two-cell stage', 'Morula stage', 'Blastocyst stage, by division of the inner cell mass', 'Bilaminar disc stage'],
      ans: 2,
      why: 'Division of the inner cell mass inside one blastocyst gives one chorion and two amnions, the commonest monozygotic arrangement. Splitting of the bilaminar disc gives a single amnion as well.' },
    { q: 'Oligohydramnios is most characteristically associated with:',
      opts: ['Oesophageal atresia', 'Bilateral renal agenesis', 'Anencephaly', 'Duodenal atresia'],
      ans: 1,
      why: 'Fetal urine is the main source of amniotic fluid in later pregnancy, so renal agenesis causes oligohydramnios. The other three impair swallowing or absorption and cause polyhydramnios.' },
    { q: 'The embryo is most susceptible to structural malformations from teratogens during:',
      opts: ['Weeks 1 to 2', 'Weeks 9 to 12', 'Weeks 20 to 24', 'Weeks 3 to 8'],
      ans: 3,
      why: 'Weeks 3 to 8 are the period of organogenesis. In the first two weeks an insult usually either kills the conceptus or has no effect.' },
    { q: 'The vertebral column and ribs are derived from the:',
      opts: ['Sclerotome', 'Dermatome', 'Myotome', 'Intermediate mesoderm'],
      ans: 0,
      why: 'The ventromedial part of each somite, the sclerotome, surrounds the notochord and neural tube to form the vertebrae and ribs.' },
    { q: 'Which statement about chorionic villi is correct?',
      opts: ['Primary villi contain a mesodermal core', 'Secondary villi contain fetal capillaries', 'Tertiary villi contain fetal capillaries', 'Tertiary villi lack syncytiotrophoblast'],
      ans: 2,
      why: 'Primary: cytotrophoblast core. Secondary: mesoderm enters the core. Tertiary: vessels form in that mesoderm, by the end of week 3.' }
  ]
});
