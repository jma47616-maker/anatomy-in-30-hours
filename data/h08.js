ANAT.lesson({
  id: 'h08',
  hour: 8,
  module: 'neuro',
  title: 'Cerebral cortex: the map and its arteries',
  hook: 'The cortex is a city map with numbered districts, and three arteries share it out. Know the map and the pipes, and every stroke localises itself.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Picture the cortex as a <b>city seen from a helicopter</b>. Each district does one job. The district just in front of the big central road moves the body. The district just behind it feels the body. The far back end watches television (vision), the side of the city under the Sylvian valley listens (hearing), and the front offices decide how a polite adult should behave.</p>
<p>The city gets water from <b>three mains</b>. The anterior cerebral artery waters the inner (medial) face, the middle cerebral artery waters the outer (lateral) face, and the posterior cerebral artery waters the back and the underside.</p>
<p>A stroke is one main bursting or blocking. So the exam question is always the same two steps: <mark>which district has stopped working, and which main feeds it</mark>.</p>` },

    { t: 'fig', title: 'Lateral surface: the functional districts',
      svg: `<svg viewBox="0 0 720 440">
<path d="M80 250 C60 170,130 80,260 62 C380 45,520 60,600 130 C650 175,665 240,640 290 C625 318,590 325,560 318 C540 345,470 370,400 372 C330 378,260 372,235 340 C225 322,232 300,250 290 C190 296,110 300,80 250 Z" class="f-bone k-ink w3"/>
<path d="M262 330 C340 335,440 312,520 270" class="f-none k-soft w2 dash"/>
<text x="28" y="255" class="t-s t-soft">front</text><text x="672" y="235" class="t-s t-soft">back</text>
<text x="20" y="428" class="t-h">Left hemisphere from the side</text>
<g data-hs="prefrontal"><ellipse cx="160" cy="200" rx="62" ry="58" class="f-e k-E w2"/><text x="160" y="198" text-anchor="middle" class="lbl">Prefrontal</text><text x="160" y="214" text-anchor="middle" class="lbl t-s">(9 to 12)</text></g>
<g data-hs="fef"><ellipse cx="262" cy="150" rx="21" ry="30" class="f-E k-ink w2"/><line x1="200" y1="58" x2="255" y2="132" class="lead"/><text x="170" y="52" text-anchor="middle" class="lbl">Frontal eye field (8)</text></g>
<g data-hs="premotor"><path d="M314 57 L353 56 C338 120,322 170,310 225 L272 232 C285 170,300 110,314 57 Z" class="f-c k-ink w2"/><line x1="305" y1="26" x2="318" y2="90" class="lead"/><text x="300" y="20" text-anchor="middle" class="lbl">Premotor (6)</text></g>
<g data-hs="motor"><path d="M353 56 L390 57 C375 120,350 190,335 262 L300 270 C314 190,338 120,353 56 Z" class="f-C k-ink w2"/><line x1="372" y1="46" x2="366" y2="90" class="lead"/><text x="372" y="42" text-anchor="middle" class="lbl">Motor (4)</text></g>
<g data-hs="sensory"><path d="M390 57 L427 60 C413 122,390 185,374 250 L335 262 C350 190,375 120,390 57 Z" class="f-B k-ink w2"/><ellipse cx="480" cy="110" rx="38" ry="26" class="f-b k-B w2"/><text x="480" y="114" text-anchor="middle" class="lbl t-s">5, 7</text><line x1="455" y1="26" x2="408" y2="90" class="lead"/><text x="470" y="20" text-anchor="middle" class="lbl">Sensory (3,1,2)</text></g>
<path d="M390 57 C375 120,350 190,335 262" class="f-none k-ink w4 rnd"/>
<path d="M250 292 C320 280,400 250,480 212" class="f-none k-ink w4 rnd"/>
<g data-hs="broca"><ellipse cx="266" cy="258" rx="28" ry="19" class="f-A k-ink w2"/><line x1="185" y1="332" x2="250" y2="266" class="lead"/><text x="150" y="346" text-anchor="middle" class="lbl">Broca (44,45)</text></g>
<g data-hs="auditory"><ellipse cx="378" cy="272" rx="20" ry="10" transform="rotate(-18 378 272)" class="f-d k-D w2"/><line x1="378" y1="392" x2="378" y2="280" class="lead"/><text x="380" y="406" text-anchor="middle" class="lbl">Primary auditory (41,42)</text></g>
<g data-hs="wernicke"><ellipse cx="440" cy="262" rx="34" ry="16" transform="rotate(-22 440 262)" class="f-D k-ink w2"/><line x1="515" y1="392" x2="450" y2="270" class="lead"/><text x="525" y="406" text-anchor="middle" class="lbl">Wernicke (22)</text></g>
<g data-hs="ipl"><ellipse cx="478" cy="188" rx="26" ry="22" class="f-a k-A w2"/><ellipse cx="530" cy="222" rx="26" ry="22" class="f-a k-A w2"/><line x1="575" y1="62" x2="492" y2="172" class="lead"/><line x1="640" y1="62" x2="540" y2="205" class="lead"/><text x="540" y="40" class="lbl">Inferior parietal lobule</text><text x="540" y="56" class="lbl t-s">40 supramarginal, 39 angular</text></g>
<g data-hs="visual"><ellipse cx="588" cy="250" rx="22" ry="38" class="f-c k-C w2"/><ellipse cx="626" cy="262" rx="16" ry="24" class="f-C k-ink w2"/><line x1="650" y1="340" x2="630" y2="280" class="lead"/><text x="712" y="354" text-anchor="end" class="lbl">Visual cortex</text><text x="712" y="370" text-anchor="end" class="lbl t-s">17 at the pole; 18, 19 in front</text></g>
</svg>`,
      hotspots: [
        { id: 'motor', label: 'Primary motor cortex (area 4)', text: 'Precentral gyrus. Contains the giant pyramidal cells of Betz in layer V. A lesion gives contralateral paralysis, the face and arm here on the lateral surface, the leg on the medial surface.' },
        { id: 'premotor', label: 'Premotor and supplementary motor (area 6)', text: 'Lies in front of area 4. It plans and sequences movement. The supplementary motor area is the part of area 6 on the medial surface.' },
        { id: 'fef', label: 'Frontal eye field (area 8)', text: 'Posterior part of the middle frontal gyrus. It drives both eyes to the opposite side, so a destructive lesion makes the eyes deviate towards the side of the lesion.' },
        { id: 'prefrontal', label: 'Prefrontal cortex (areas 9 to 12)', text: 'Personality, judgement, planning and social behaviour. Damage gives a disinhibited or apathetic patient with intact power and sensation.' },
        { id: 'broca', label: 'Broca motor speech area (44, 45)', text: 'Posterior part of the inferior frontal gyrus (pars opercularis and triangularis) of the dominant hemisphere. Lesion: non-fluent (expressive) aphasia with good comprehension. Supplied by the superior division of the MCA.' },
        { id: 'sensory', label: 'Somatosensory cortex (3,1,2) and areas 5, 7', text: 'Postcentral gyrus is the primary somatosensory area: a lesion gives contralateral loss of fine touch and position sense. Areas 5 and 7 in the superior parietal lobule are the association area: a lesion gives astereognosis.' },
        { id: 'ipl', label: 'Supramarginal (40) and angular (39) gyri', text: 'The supramarginal gyrus caps the end of the lateral sulcus, the angular gyrus caps the superior temporal sulcus. A dominant angular gyrus lesion gives Gerstmann syndrome, with alexia and agraphia.' },
        { id: 'wernicke', label: 'Wernicke sensory speech area (22)', text: 'Posterior part of the superior temporal gyrus of the dominant hemisphere. Lesion: fluent but meaningless speech with poor comprehension (word deafness). Supplied by the inferior division of the MCA.' },
        { id: 'auditory', label: 'Primary auditory cortex (41, 42)', text: 'Anterior transverse temporal gyri of Heschl, mostly hidden on the upper surface of the superior temporal gyrus. Each side hears both ears, so a unilateral lesion does not cause deafness.' },
        { id: 'visual', label: 'Visual cortex (17, 18, 19)', text: 'Area 17 (striate cortex) reaches the lateral surface only at the occipital pole, where the macula is represented. Areas 18 and 19 are visual association cortex: a lesion gives visual agnosia.' }
      ],
      caption: 'Lateral surface of the left hemisphere. The thick dark line between the red and blue strips is the central sulcus (Rolando) and the long dark line below is the lateral sulcus (Sylvius): motor in front, sensory behind, hearing and language around the Sylvian valley.' },

    { t: 'facts', title: 'Sulci and gyri the examiner likes',
      items: [
        'The <b>central sulcus (Rolando)</b> separates frontal from parietal lobe. It starts on the superomedial border a little behind its midpoint, runs downwards and forwards, and stops just short of the lateral sulcus.',
        'The <b>lateral sulcus (Sylvius)</b> has a stem and three rami: anterior horizontal, anterior ascending and posterior. The two anterior rami divide the inferior frontal gyrus into pars orbitalis, <mark>pars triangularis (45) and pars opercularis (44)</mark>.',
        'The <b>insula</b> lies buried in the floor of the lateral sulcus, covered by the frontal, parietal and temporal opercula. The MCA runs across it.',
        'A <b>complete sulcus</b> is deep enough to raise a bulge in the ventricle wall: <mark>calcarine sulcus → calcar avis</mark> (posterior horn) and <mark>collateral sulcus → collateral eminence</mark> (inferior horn).',
        'The <b>parieto-occipital sulcus</b> (medial surface) separates the precuneus from the cuneus. The <b>calcarine sulcus</b> separates the cuneus above from the lingual gyrus below.',
        'The <b>cingulate sulcus</b> runs above the cingulate gyrus and turns up behind the <b>paracentral lobule</b>, which wraps the medial end of the central sulcus.',
        'Area 17 is called <b>striate cortex</b> because of the visible white <mark>stria of Gennari</mark> in layer IV.',
        'The macula has a huge share of area 17 at the <b>occipital pole</b>. The upper lip of the calcarine sulcus (cuneus) sees the lower visual field, the lower lip (lingual gyrus) sees the upper field.'
      ] },

    { t: 'table', title: 'Brodmann numbers and what breaks',
      head: ['Area', 'Where', 'Job', 'Lesion'],
      rows: [
        ['3, 1, 2', 'Postcentral gyrus', 'Primary somatosensory', 'Contralateral loss of fine touch, position sense'],
        ['5, 7', 'Superior parietal lobule', 'Sensory association', 'Astereognosis'],
        ['4', 'Precentral gyrus', 'Primary motor (Betz cells)', 'Contralateral paralysis'],
        ['6', 'In front of area 4', 'Premotor, supplementary motor', 'Apraxia, poor sequencing'],
        ['8', 'Middle frontal gyrus', 'Frontal eye field', 'Eyes look towards the lesion'],
        ['41, 42', 'Heschl gyri', 'Primary auditory', 'No deafness if unilateral'],
        ['17', 'Lips of calcarine sulcus', 'Primary visual', 'Contralateral hemianopia, macula spared'],
        ['39, 40', 'Angular, supramarginal', 'Reading, writing, calculation', 'Gerstmann syndrome (dominant side)'],
        ['43', 'Lower end of postcentral gyrus', 'Taste', 'Impaired taste']
      ] },

    { t: 'photo', title: 'A real brain from the side',
      file: 'Human brain lateral view.JPG',
      caption: 'A fixed human brain seen from the left. Find the <b>lateral sulcus</b> first, the deep cleft above the temporal lobe. Then look for the long <b>central sulcus</b> running down towards it from the top: the gyrus in front is motor, the gyrus behind is sensory. Real sulci are untidy, which is why the exam uses numbers.',
      credit: 'John A Beal, PhD, Louisiana State University Health Sciences Center Shreveport, CC BY 2.5',
      alt: 'Photograph of the lateral surface of a human brain specimen showing gyri and sulci' },

    { t: 'table', title: 'The aphasias in one table',
      head: ['Aphasia', 'Lesion', 'Fluency', 'Comprehension', 'Repetition'],
      rows: [
        ['Broca (motor)', 'Areas 44, 45, inferior frontal gyrus', 'Non-fluent, effortful', 'Good', 'Poor'],
        ['Wernicke (sensory)', 'Area 22, superior temporal gyrus', 'Fluent, meaningless', 'Poor', 'Poor'],
        ['Conduction', 'Arcuate fasciculus', 'Fluent', 'Good', 'Very poor'],
        ['Global', 'Both areas (MCA stem)', 'Non-fluent', 'Poor', 'Poor']
      ] },

    { t: 'reveal', title: 'Think first: the face in a stroke',
      q: 'A patient with a left capsular stroke cannot smile on the right, yet wrinkles the forehead equally on both sides. Why is the upper face spared?',
      a: 'The part of the facial nucleus supplying the upper face receives corticonuclear fibres from <b>both</b> hemispheres, while the part supplying the lower face is fed only by the opposite hemisphere. An upper motor neuron lesion therefore weakens only the contralateral lower face. A lower motor neuron lesion (Bell palsy) paralyses the whole half of the face.' },

    { t: 'fig', title: 'Medial surface: who supplies what',
      svg: `<svg viewBox="0 0 720 440">
<g data-hs="aca"><path d="M70 240 C55 150,140 70,280 58 C400 45,540 62,610 130 C655 175,668 250,640 300 C600 330,520 340,470 335 C420 350,350 362,300 356 C262 352,222 335,235 292 C180 302,95 300,70 240 Z" class="f-c k-ink w3"/><text x="140" y="190" text-anchor="middle" class="lbl t-b t-art">Anterior cerebral</text><text x="140" y="206" text-anchor="middle" class="lbl t-b t-art">artery territory</text></g>
<g data-hs="pca"><path d="M566 98 C600 115,640 150,655 200 C668 250,655 285,640 300 C600 330,520 340,470 335 C420 350,350 362,300 356 C310 325,380 312,440 310 C470 300,490 280,500 258 L531 251 Z" class="f-b k-ink w2"/><line x1="560" y1="372" x2="548" y2="322" class="lead"/><text x="560" y="388" text-anchor="middle" class="lbl t-b">PCA territory</text><text x="560" y="404" text-anchor="middle" class="lbl t-s">occipital lobe, inferior temporal</text></g>
<g data-hs="mcapole"><path d="M300 356 C262 352,222 335,235 292 C262 300,292 320,300 356 Z" class="f-a k-ink w2"/><line x1="200" y1="378" x2="255" y2="335" class="lead"/><text x="150" y="392" text-anchor="middle" class="lbl">MCA: temporal pole</text></g>
<g data-hs="cingulate"><path d="M215 262 C190 200,250 135,340 128 C390 124,430 122,452 112 C490 130,520 160,530 200 L512 205 C480 165,400 160,330 164 C262 172,232 212,244 252 Z" class="f-d k-none"/><path d="M215 262 C190 200,250 135,340 128 C390 124,430 122,452 112 L464 64" class="f-none k-ink w2 dash"/><text x="335" y="148" text-anchor="middle" class="lbl t-s">Cingulate gyrus</text></g>
<g data-hs="paracentral"><path d="M391 55 L464 64 L452 112 C432 124,410 126,386 126 Z" class="f-C k-ink w2"/><path d="M432 59 L428 84" class="f-none k-ink w3 rnd"/><line x1="410" y1="42" x2="410" y2="80" class="lead"/><text x="428" y="20" text-anchor="middle" class="lbl">Paracentral lobule</text><text x="428" y="36" text-anchor="middle" class="lbl t-s">leg, foot, perineum</text></g>
<g data-hs="cc"><path d="M250 250 C235 215,260 180,330 172 C400 165,470 172,505 200 C520 215,520 240,500 244" class="f-none k-soft w12 rnd"/><text x="370" y="203" text-anchor="middle" class="lbl">Corpus callosum</text></g>
<path d="M262 300 C226 270,226 216,258 184 C300 156,400 154,485 176" class="f-none k-art w4 rnd"/>
<ellipse cx="390" cy="245" rx="70" ry="26" class="f-grey k-ink w2"/><text x="390" y="249" text-anchor="middle" class="t-s">thalamus</text>
<ellipse cx="440" cy="288" rx="28" ry="16" class="f-grey k-ink w2"/><text x="440" y="292" text-anchor="middle" class="t-s">midbrain</text>
<g data-hs="po"><path d="M566 98 L531 251" class="f-none k-ink w4 rnd"/><line x1="585" y1="76" x2="568" y2="98" class="lead"/><text x="545" y="70" class="lbl">Parieto-occipital sulcus</text></g>
<g data-hs="calcarine"><path d="M500 258 C540 240,600 262,651 270" class="f-none k-E w12 rnd o50"/><path d="M500 258 C540 240,600 262,651 270" class="f-none k-ink w3 rnd"/><text x="585" y="290" text-anchor="middle" class="lbl t-s">Calcarine sulcus</text><text x="585" y="304" text-anchor="middle" class="lbl t-s">visual area 17</text></g>
<text x="598" y="200" text-anchor="middle" class="t-s t-soft">cuneus</text>
<text x="22" y="245" class="t-s t-soft">front</text>
<text x="20" y="428" class="t-h">Medial surface of a hemisphere</text>
</svg>`,
      hotspots: [
        { id: 'aca', label: 'Anterior cerebral artery territory', text: 'The whole medial surface back to the parieto-occipital sulcus, plus a finger-wide strip of the lateral surface along the upper border. The red line is its pericallosal branch hugging the corpus callosum. Occlusion: contralateral leg weakness and sensory loss, urinary incontinence.' },
        { id: 'pca', label: 'Posterior cerebral artery territory', text: 'Occipital lobe (including the whole visual cortex) and the inferior surface of the temporal lobe except its pole. Occlusion: contralateral homonymous hemianopia with macular sparing.' },
        { id: 'mcapole', label: 'Temporal pole (middle cerebral artery)', text: 'The MCA mainly supplies the lateral surface, but it wraps round to the temporal pole and the lateral part of the orbital surface.' },
        { id: 'paracentral', label: 'Paracentral lobule', text: 'The motor and sensory strips fold over on to the medial surface here. It holds the leg, foot and perineum of the homunculus and the cortical centre for bladder and bowel control. Supplied by the ACA.' },
        { id: 'cingulate', label: 'Cingulate gyrus', text: 'Part of the limbic lobe, lying between the corpus callosum and the cingulate sulcus (dashed). The sulcus turns up behind the paracentral lobule as its marginal ramus.' },
        { id: 'cc', label: 'Corpus callosum', text: 'The largest commissure, with rostrum, genu, trunk and splenium. Most of it is supplied by the ACA, the splenium by the PCA.' },
        { id: 'po', label: 'Parieto-occipital sulcus', text: 'Separates the precuneus (parietal) from the cuneus (occipital). It is also the back limit of the ACA territory.' },
        { id: 'calcarine', label: 'Calcarine sulcus and area 17', text: 'Primary visual cortex lies on its lips and in its depth. It is a complete sulcus that raises the calcar avis in the posterior horn. Cuneus above, lingual gyrus below.' }
      ],
      caption: 'Medial surface with the front on the left. Notice that the leg area (paracentral lobule) sits in ACA territory, while the whole visual cortex sits in PCA territory.' },

    { t: 'steps', title: 'The corticospinal road, top to bottom',
      items: [
        { h: '1. Cortex', p: 'Fibres arise from area 4, area 6 and the parietal lobe (3,1,2). The Betz cells of area 4 give only a small share. Body map: leg medial, then trunk, arm, hand and face going down the lateral surface.' },
        { h: '2. Corona radiata', p: 'The fibres fan down through the white matter and converge on the internal capsule.' },
        { h: '3. Internal capsule', p: 'Corticonuclear (head and neck) fibres pass through the <mark>genu</mark>. Corticospinal fibres pass through the <mark>posterior limb</mark>. A tiny bleed here gives a dense contralateral hemiplegia.' },
        { h: '4. Midbrain', p: 'The fibres occupy the <mark>middle three fifths of the crus cerebri</mark>. The medial and lateral fifths carry frontopontine and temporopontine fibres.' },
        { h: '5. Pons', p: 'In the basilar part of the pons the tract is broken into scattered bundles by the pontine nuclei and transverse fibres.' },
        { h: '6. Medulla', p: 'The bundles reunite as the <b>pyramid</b>. At the lower medulla most fibres cross in the <mark>pyramidal decussation</mark> to form the lateral corticospinal tract. The uncrossed remainder is the anterior corticospinal tract.' }
      ] },

    { t: 'facts', title: 'Sensory and auditory roads in brief',
      items: [
        '<b>Fine touch, vibration, conscious proprioception:</b> 1st neuron in the dorsal root ganglion, ascending uncrossed in the posterior column. 2nd neuron in the nucleus gracilis or cuneatus, crossing in the medulla as the <mark>medial lemniscus</mark>. 3rd neuron in VPL of thalamus → posterior limb → areas 3,1,2.',
        '<b>Pain, temperature, crude touch:</b> 1st neuron in the dorsal root ganglion. 2nd neuron in the dorsal horn, crossing in the <mark>anterior white commissure</mark> within a segment or two to form the spinothalamic tract. 3rd neuron in VPL.',
        'Sensation from the <b>face</b> relays in <b>VPM</b>, not VPL.',
        'So a hemisection of the cord (Brown-Sequard) loses fine touch on the same side and pain on the opposite side.',
        '<b>Auditory pathway:</b> cochlear nuclei → trapezoid body and superior olivary nucleus → <mark>lateral lemniscus</mark> → inferior colliculus → <mark>medial geniculate body</mark> → auditory radiation in the <b>sublentiform</b> part of the internal capsule → areas 41, 42.',
        'Fibres cross at several levels, so each cortex hears both ears. That is why a <mark>unilateral cortical lesion does not cause deafness</mark>.',
        'Easy pairing: <b>M</b>edial geniculate for <b>M</b>usic, <b>L</b>ateral geniculate for <b>L</b>ight; inferior colliculus for hearing, superior colliculus for visual reflexes.'
      ] },

    { t: 'fig', title: 'Visual pathway: six cuts, six field defects',
      svg: `<svg viewBox="0 0 720 520">
<text x="150" y="28" text-anchor="middle" class="t-s t-soft">Left eye</text><text x="330" y="28" text-anchor="middle" class="t-s t-soft">Right eye</text>
<circle cx="150" cy="68" r="28" class="f-white k-ink w2"/><circle cx="330" cy="68" r="28" class="f-white k-ink w2"/>
<text x="136" y="74" text-anchor="middle" class="t-s">T</text><text x="165" y="74" text-anchor="middle" class="t-s">N</text><text x="315" y="74" text-anchor="middle" class="t-s">N</text><text x="344" y="74" text-anchor="middle" class="t-s">T</text>
<path d="M140 96 L222 186 L218 202 L130 284" class="f-none k-B w4 rnd"/>
<path d="M320 96 L244 184 L228 208 L138 290" class="f-none k-B w4 rnd"/>
<path d="M160 96 L236 184 L252 208 L342 290" class="f-none k-A w4 rnd"/>
<path d="M340 96 L258 186 L262 202 L350 284" class="f-none k-A w4 rnd"/>
<path d="M128 308 C130 360,170 410,196 448" class="f-none k-B w4 rnd"/>
<path d="M116 300 C40 290,30 400,170 452" class="f-none k-B w4 rnd"/>
<path d="M352 308 C350 360,310 410,284 448" class="f-none k-A w4 rnd"/>
<path d="M364 300 C440 290,450 400,310 452" class="f-none k-A w4 rnd"/>
<rect x="160" y="448" width="60" height="36" rx="10" class="f-b k-ink w2"/>
<text x="168" y="152" text-anchor="end" class="t-s t-soft">optic nerve</text>
<text x="240" y="238" text-anchor="middle" class="t-s t-soft">chiasma</text>
<text x="160" y="240" text-anchor="end" class="t-s t-soft">optic tract</text>
<text x="105" y="362" text-anchor="middle" class="t-s t-soft">Meyer's</text><text x="105" y="376" text-anchor="middle" class="t-s t-soft">loop</text>
<text x="240" y="404" text-anchor="middle" class="t-s t-soft">parietal fibres</text>
<text x="20" y="510" class="t-s t-soft">Yellow fibres carry the left half of the visual field, blue fibres the right half.</text>
<g data-hs="lgb"><ellipse cx="128" cy="296" rx="20" ry="12" class="f-D k-ink w2"/><ellipse cx="352" cy="296" rx="20" ry="12" class="f-D k-ink w2"/><text x="104" y="280" text-anchor="end" class="lbl">LGB</text></g>
<text x="470" y="30" class="t-h">What the patient cannot see</text>
<text x="535" y="52" text-anchor="middle" class="t-s t-soft">L eye</text><text x="590" y="52" text-anchor="middle" class="t-s t-soft">R eye</text>
<g data-hs="l1"><circle cx="292" cy="138" r="11" class="f-ink k-none"/><text x="292" y="143" text-anchor="middle" class="t-inv t-b">1</text><circle cx="490" cy="85" r="11" class="f-ink k-none"/><text x="490" y="90" text-anchor="middle" class="t-inv t-b">1</text><circle cx="535" cy="85" r="22" class="f-white k-ink w2"/><circle cx="590" cy="85" r="22" class="f-ink k-ink w2"/><text x="616" y="89" class="lbl t-s">Right eye blind</text></g>
<g data-hs="l2"><circle cx="240" cy="193" r="11" class="f-ink k-none"/><text x="240" y="198" text-anchor="middle" class="t-inv t-b">2</text><circle cx="490" cy="155" r="11" class="f-ink k-none"/><text x="490" y="160" text-anchor="middle" class="t-inv t-b">2</text><circle cx="535" cy="155" r="22" class="f-white k-ink w2"/><path d="M535 133 A22 22 0 0 0 535 177 Z" class="f-ink k-none"/><circle cx="590" cy="155" r="22" class="f-white k-ink w2"/><path d="M590 133 A22 22 0 0 1 590 177 Z" class="f-ink k-none"/><text x="616" y="152" class="lbl t-s">Bitemporal</text><text x="616" y="166" class="lbl t-s">hemianopia</text></g>
<g data-hs="l3"><circle cx="302" cy="246" r="11" class="f-ink k-none"/><text x="302" y="251" text-anchor="middle" class="t-inv t-b">3</text><circle cx="490" cy="225" r="11" class="f-ink k-none"/><text x="490" y="230" text-anchor="middle" class="t-inv t-b">3</text><circle cx="535" cy="225" r="22" class="f-white k-ink w2"/><path d="M535 203 A22 22 0 0 0 535 247 Z" class="f-ink k-none"/><circle cx="590" cy="225" r="22" class="f-white k-ink w2"/><path d="M590 203 A22 22 0 0 0 590 247 Z" class="f-ink k-none"/><text x="616" y="222" class="lbl t-s">Left homonymous</text><text x="616" y="236" class="lbl t-s">hemianopia</text></g>
<g data-hs="l4"><circle cx="418" cy="353" r="11" class="f-ink k-none"/><text x="418" y="358" text-anchor="middle" class="t-inv t-b">4</text><circle cx="490" cy="295" r="11" class="f-ink k-none"/><text x="490" y="300" text-anchor="middle" class="t-inv t-b">4</text><circle cx="535" cy="295" r="22" class="f-white k-ink w2"/><path d="M535 295 L535 273 A22 22 0 0 0 513 295 Z" class="f-ink k-none"/><circle cx="590" cy="295" r="22" class="f-white k-ink w2"/><path d="M590 295 L590 273 A22 22 0 0 0 568 295 Z" class="f-ink k-none"/><text x="616" y="292" class="lbl t-s">Left superior</text><text x="616" y="306" class="lbl t-s">quadrantanopia</text></g>
<g data-hs="l5"><circle cx="327" cy="383" r="11" class="f-ink k-none"/><text x="327" y="388" text-anchor="middle" class="t-inv t-b">5</text><circle cx="490" cy="365" r="11" class="f-ink k-none"/><text x="490" y="370" text-anchor="middle" class="t-inv t-b">5</text><circle cx="535" cy="365" r="22" class="f-white k-ink w2"/><path d="M535 365 L513 365 A22 22 0 0 0 535 387 Z" class="f-ink k-none"/><circle cx="590" cy="365" r="22" class="f-white k-ink w2"/><path d="M590 365 L568 365 A22 22 0 0 0 590 387 Z" class="f-ink k-none"/><text x="616" y="362" class="lbl t-s">Left inferior</text><text x="616" y="376" class="lbl t-s">quadrantanopia</text></g>
<g data-hs="l6"><rect x="260" y="448" width="60" height="36" rx="10" class="f-a k-ink w2"/><circle cx="290" cy="466" r="11" class="f-ink k-none"/><text x="290" y="471" text-anchor="middle" class="t-inv t-b">6</text><circle cx="490" cy="435" r="11" class="f-ink k-none"/><text x="490" y="440" text-anchor="middle" class="t-inv t-b">6</text><circle cx="535" cy="435" r="22" class="f-white k-ink w2"/><path d="M535 413 A22 22 0 0 0 535 457 Z" class="f-ink k-none"/><circle cx="535" cy="435" r="7" class="f-white k-none"/><circle cx="590" cy="435" r="22" class="f-white k-ink w2"/><path d="M590 413 A22 22 0 0 0 590 457 Z" class="f-ink k-none"/><circle cx="590" cy="435" r="7" class="f-white k-none"/><text x="616" y="432" class="lbl t-s">Left hemianopia,</text><text x="616" y="446" class="lbl t-s">macula spared</text></g>
</svg>`,
      hotspots: [
        { id: 'l1', label: '1. Optic nerve: blindness of that eye', text: 'Everything from one eye is lost. The direct light reflex is absent in that eye but the consensual reflex is present when the normal eye is lit.' },
        { id: 'l2', label: '2. Central chiasma: bitemporal hemianopia', text: 'The crossing fibres come from both nasal retinae, which see the two temporal fields. Classic cause: a pituitary tumour pushing up from below.' },
        { id: 'l3', label: '3. Optic tract: contralateral homonymous hemianopia', text: 'Behind the chiasma each side carries the opposite half of the visual field of both eyes. A right tract lesion loses the left half-field of each eye.' },
        { id: 'l4', label: '4. Meyer loop: superior quadrantanopia', text: 'Fibres from the lower retina loop forwards through the temporal lobe around the inferior horn. A temporal lobe lesion gives a contralateral upper quadrant defect, the "pie in the sky".' },
        { id: 'l5', label: '5. Parietal radiation: inferior quadrantanopia', text: 'Fibres from the upper retina run straight back through the parietal lobe. A lesion gives a contralateral lower quadrant defect, the "pie on the floor".' },
        { id: 'l6', label: '6. Visual cortex: hemianopia with macular sparing', text: 'PCA occlusion destroys area 17, but the occipital pole (macula) also receives blood from the MCA, so central vision survives.' },
        { id: 'lgb', label: 'Lateral geniculate body', text: 'Thalamic relay of the visual pathway, six layers. Crossed fibres end in layers 1, 4 and 6, uncrossed fibres in layers 2, 3 and 5. It sends the optic radiation through the retrolentiform part of the internal capsule.' }
      ],
      caption: 'The visual pathway seen from above, with the eyes at the top (T temporal retina, N nasal retina). Notice that only the nasal fibres cross, so every lesion behind the chiasma gives a defect on the opposite side in both eyes.' },

    { t: 'table', title: 'Field defects at a glance',
      head: ['Site of lesion', 'Field defect', 'Typical cause'],
      rows: [
        ['Optic nerve', 'Blindness of the same eye', 'Optic neuritis, trauma'],
        ['Chiasma, centre', 'Bitemporal hemianopia', 'Pituitary adenoma, craniopharyngioma'],
        ['Optic tract', 'Contralateral homonymous hemianopia', 'Anterior choroidal artery, tumour'],
        ['Meyer loop (temporal)', 'Contralateral superior quadrantanopia', 'Temporal lobe lesion, inferior MCA'],
        ['Parietal radiation', 'Contralateral inferior quadrantanopia', 'Parietal lobe lesion, superior MCA'],
        ['Area 17', 'Homonymous hemianopia, macula spared', 'PCA occlusion']
      ] },

    { t: 'fig', title: 'Circle of Willis',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="24" class="t-s t-soft">front of the brain at the top</text>
<text x="20" y="505" class="t-h">Circle of Willis from below</text>
<path d="M335 138 L385 162 M385 138 L335 162" class="f-none k-nerve2 w6 rnd"/><text x="360" y="130" text-anchor="middle" class="t-s t-soft">chiasma</text>
<circle cx="360" cy="185" r="6" class="f-organ k-ink w1"/><text x="360" y="208" text-anchor="middle" class="t-s t-soft">pituitary stalk</text>
<path d="M332 278 C296 268,270 250,266 186" class="f-none k-nerve w4 rnd"/><text x="256" y="216" text-anchor="end" class="t-s t-nerve">III nerve</text>
<g data-hs="mca"><path d="M285 165 C230 160,170 152,105 160" class="f-none k-art w8 rnd"/><path d="M435 165 C490 160,550 152,615 160" class="f-none k-art w8 rnd"/><path d="M480 160 L476 136 M498 158 L496 134 M516 157 L516 133" class="f-none k-art w2 rnd"/><text x="515" y="124" text-anchor="middle" class="t-s t-soft">lenticulostriate (Charcot)</text><text x="70" y="142" class="lbl">Middle cerebral</text></g>
<g data-hs="aca"><path d="M285 165 C300 135,320 118,338 106 C344 85,344 60,340 36" class="f-none k-art w6 rnd"/><path d="M435 165 C420 135,400 118,382 106 C376 85,376 60,380 36" class="f-none k-art w6 rnd"/><path d="M336 98 C305 96,280 112,262 138" class="f-none k-art w2 rnd"/><text x="268" y="104" text-anchor="end" class="t-s t-soft">recurrent a. of Heubner</text><line x1="322" y1="58" x2="340" y2="62" class="lead"/><text x="320" y="62" text-anchor="end" class="lbl">Anterior cerebral</text></g>
<g data-hs="acom"><path d="M338 106 L382 106" class="f-none k-art w6 rnd"/><line x1="360" y1="28" x2="360" y2="100" class="lead"/><text x="360" y="22" text-anchor="middle" class="lbl">Anterior communicating</text></g>
<g data-hs="pcom"><path d="M285 250 L285 178" class="f-none k-art w4 rnd"/><path d="M435 250 L435 178" class="f-none k-art w4 rnd"/><line x1="450" y1="221" x2="438" y2="216" class="lead"/><text x="452" y="226" class="lbl">Posterior communicating</text></g>
<g data-hs="ica"><circle cx="285" cy="165" r="14" class="f-art k-ink w2"/><circle cx="435" cy="165" r="14" class="f-art k-ink w2"/><text x="456" y="196" class="lbl">Internal carotid (cut)</text></g>
<g data-hs="pca"><path d="M360 270 C335 262,310 252,285 250 C240 248,190 262,150 280" class="f-none k-art w6 rnd"/><path d="M360 270 C385 262,410 252,435 250 C480 248,530 262,570 280" class="f-none k-art w6 rnd"/><text x="142" y="284" text-anchor="end" class="lbl">Posterior cerebral</text></g>
<g data-hs="cb"><path d="M360 290 C300 292,220 300,160 322" class="f-none k-art w4 rnd"/><path d="M360 290 C420 292,500 300,560 322" class="f-none k-art w4 rnd"/><path d="M360 385 C300 385,230 392,170 400" class="f-none k-art w4 rnd"/><path d="M360 385 C420 385,490 392,550 400" class="f-none k-art w4 rnd"/><text x="152" y="328" text-anchor="end" class="lbl">Superior cerebellar</text><text x="162" y="405" text-anchor="end" class="lbl">AICA</text></g>
<g data-hs="basilar"><path d="M360 400 L360 270" class="f-none k-art w8 rnd"/><path d="M332 320 H388 M332 340 H388 M332 360 H388" class="f-none k-art w2 rnd"/><text x="400" y="345" class="lbl">Basilar</text></g>
<g data-hs="vert"><path d="M320 500 L360 400 L400 500" class="f-none k-art w6 rnd"/><path d="M346 436 L360 466 L374 436 M360 466 L360 512" class="f-none k-art w2 rnd"/><text x="412" y="492" class="lbl">Vertebral</text></g>
<g data-hs="pica"><path d="M338 452 C300 430,280 470,250 450 C230 438,215 455,195 448" class="f-none k-art w4 rnd"/><path d="M382 452 C420 430,440 470,470 450 C490 438,505 455,525 448" class="f-none k-art w4 rnd"/><text x="187" y="453" text-anchor="end" class="lbl">PICA</text></g>
</svg>`,
      hotspots: [
        { id: 'acom', label: 'Anterior communicating artery', text: 'The single unpaired link joining the two anterior cerebral arteries in front of the chiasma. Its junction with the ACA is the commonest site of a berry aneurysm.' },
        { id: 'aca', label: 'Anterior cerebral artery', text: 'The smaller terminal branch of the internal carotid. Its recurrent artery of Heubner (medial striate artery, thin line) supplies the head of the caudate and the anterior limb of the internal capsule.' },
        { id: 'mca', label: 'Middle cerebral artery', text: 'The larger terminal branch and direct continuation of the internal carotid, so emboli prefer it. It is NOT part of the circle. Its lenticulostriate branches supply the internal capsule and basal ganglia; one of them is Charcot artery of cerebral haemorrhage.' },
        { id: 'ica', label: 'Internal carotid artery', text: 'Its cerebral part gives the ophthalmic, posterior communicating and anterior choroidal arteries, then ends as the anterior and middle cerebral arteries.' },
        { id: 'pcom', label: 'Posterior communicating artery', text: 'Joins the internal carotid to the posterior cerebral artery. The oculomotor nerve runs just lateral to it, so an aneurysm here gives a painful III nerve palsy with a dilated pupil.' },
        { id: 'pca', label: 'Posterior cerebral artery', text: 'Terminal branch of the basilar at the upper border of the pons. The oculomotor nerve emerges between it and the superior cerebellar artery.' },
        { id: 'basilar', label: 'Basilar artery', text: 'Formed by the two vertebrals at the lower border of the pons, runs in the basilar groove. Branches: pontine, labyrinthine, AICA, superior cerebellar and the two posterior cerebrals.' },
        { id: 'cb', label: 'Superior cerebellar artery and AICA', text: 'Both come from the basilar. The anterior inferior cerebellar artery supplies the lateral pons and often gives the labyrinthine artery to the internal ear.' },
        { id: 'pica', label: 'Posterior inferior cerebellar artery', text: 'The largest branch of the vertebral, with a tortuous course. Its occlusion gives the lateral medullary (Wallenberg) syndrome.' },
        { id: 'vert', label: 'Vertebral artery', text: 'Branch of the first part of the subclavian. Inside the skull it gives the anterior spinal artery (thin lines joining in the midline), the posterior spinal artery and PICA.' }
      ],
      caption: 'The arterial circle at the base of the brain, seen from below with the front at the top. Notice that the middle cerebral artery leaves the ring sideways and takes no part in it.' },

    { t: 'facts', title: 'Courses worth one mark each',
      items: [
        'The <b>internal carotid</b> gives no branch in the neck. It enters the skull through the <mark>carotid canal</mark> in the petrous temporal bone, then crosses the upper part of the <mark>foramen lacerum</mark> (it does not pass down through it).',
        'Four parts: <b>cervical, petrous, cavernous, cerebral</b>. The S-shaped bend of the cavernous and cerebral parts is the carotid siphon.',
        'Branches of the cerebral part: <mark>ophthalmic, posterior communicating, anterior choroidal, anterior cerebral, middle cerebral</mark>.',
        'The <b>vertebral artery</b> climbs through the <mark>foramina transversaria of C6 to C1</mark> (not C7), winds behind the lateral mass of the atlas on its posterior arch, pierces the posterior atlanto-occipital membrane and enters through the <b>foramen magnum</b>.',
        'The <b>circle of Willis</b> lies in the interpeduncular cistern: one anterior communicating, two anterior cerebrals, two internal carotids, two posterior communicating and two posterior cerebrals.',
        'Central (perforating) branches are <b>end arteries</b>. The <b>anterior choroidal artery</b> supplies the lower part of the posterior limb of the internal capsule, the optic tract and the choroid plexus of the inferior horn.',
        '<b>Watershed zones</b> are the borders between two territories (ACA with MCA, MCA with PCA). They infarct first in severe hypotension.'
      ] },

    { t: 'photo', title: 'The circle on an MR angiogram',
      file: 'Mra-mip.jpg',
      caption: 'A time-of-flight MR angiogram, no contrast needed. Trace the two <b>internal carotids</b> and the single <b>basilar</b> coming up, then the ring they form. The big vessels sweeping out sideways are the <b>middle cerebral arteries</b>: the direct continuation of each carotid, which is why emboli land there.',
      credit: 'SBarnes, Wikimedia Commons, CC BY-SA 3.0',
      alt: 'Magnetic resonance angiogram showing the circle of Willis and the major cerebral arteries' },

    { t: 'table', title: 'Three arteries, three strokes',
      head: ['Artery', 'Cortex supplied', 'Stroke picture'],
      rows: [
        ['Anterior cerebral', 'Medial surface to parieto-occipital sulcus, upper strip of lateral surface', 'Contralateral leg weakness and numbness, urinary incontinence, apathy'],
        ['Middle cerebral', 'Most of lateral surface, insula, temporal pole', 'Contralateral face and arm weakness more than leg, aphasia (dominant) or neglect (non-dominant), hemianopia'],
        ['Posterior cerebral', 'Occipital lobe, inferior temporal surface', 'Contralateral homonymous hemianopia with macular sparing'],
        ['Lenticulostriate (MCA)', 'Internal capsule, basal ganglia', 'Pure dense hemiplegia, hypertensive bleed'],
        ['Heubner (ACA)', 'Head of caudate, anterior limb', 'Contralateral face and arm weakness']
      ] },

    { t: 'photo', title: 'What an MCA and PCA infarct looks like',
      file: 'Right MCA and PCA territories infarct.jpg',
      caption: 'Axial CT of the head. Dead brain is darker (hypodense) than living brain. Here the dark area covers the <b>lateral part of one hemisphere (MCA)</b> and its <b>occipital lobe (PCA)</b>, while the strip beside the midline, the ACA territory, is preserved. Match this with the territory map you just tapped.',
      credit: 'Cerevisae, Wikimedia Commons, CC BY-SA 4.0',
      alt: 'Axial CT scan of the brain showing a large hypodense infarct in the right middle and posterior cerebral artery territories' },

    { t: 'reveal', title: 'Think first: one leg only',
      q: 'A man wakes with a weak, numb right leg and has wet the bed. His right hand and his speech are normal. Which artery, and why this pattern?',
      a: 'The <b>left anterior cerebral artery</b>. The leg and perineum are represented on the paracentral lobule of the medial surface, which is ACA territory, and the cortical bladder centre lies there too. The hand, face and speech areas are on the lateral surface, supplied by the MCA, so they escape.' },

    { t: 'facts', title: 'Veins of the brain',
      items: [
        'Cerebral veins have thin walls, <b>no muscle and no valves</b>. They drain into dural venous sinuses.',
        '<b>Superior cerebral veins</b> cross the subdural space as <mark>bridging veins</mark> to enter the superior sagittal sinus, opening against the direction of its flow.',
        'The <b>superficial middle cerebral vein</b> runs along the lateral sulcus to the <mark>cavernous sinus</mark>.',
        'It is linked to the superior sagittal sinus by the <mark>superior anastomotic vein of Trolard</mark> and to the transverse sinus by the <mark>inferior anastomotic vein of Labbe</mark>.',
        'The <b>internal cerebral vein</b> forms at the <mark>interventricular foramen</mark> by union of the thalamostriate, choroidal and septal veins, and runs back in the roof of the third ventricle.',
        'The <b>basal vein of Rosenthal</b> forms at the anterior perforated substance from the anterior cerebral, deep middle cerebral and striate veins, and winds round the midbrain.',
        'The two internal cerebral veins join below the splenium to form the <b>great cerebral vein of Galen</b>, which receives the basal veins and ends in the <mark>straight sinus</mark>.'
      ] },

    { t: 'clinical', title: 'Where anatomy meets the ward',
      items: [
        { h: 'Berry aneurysm', p: 'Saccular aneurysms form at branch points of the circle of Willis, most often at the anterior communicating junction. Rupture bleeds into the subarachnoid space. A posterior communicating aneurysm compresses the oculomotor nerve: ptosis, eye down and out, dilated pupil.' },
        { h: 'Pterion and extradural haematoma', p: 'The pterion is the H-shaped meeting of the frontal, parietal, squamous temporal and greater wing of sphenoid. The anterior division of the middle meningeal artery lies just deep to it, so a blow here tears the artery and blood collects between skull and dura.' },
        { h: 'Subdural haematoma', p: 'When the brain moves inside the skull, the bridging superior cerebral veins tear where they enter the superior sagittal sinus. Venous blood spreads slowly between dura and arachnoid, typically in the elderly.' },
        { h: 'Hypertensive capsular bleed', p: 'The lenticulostriate branches leave the MCA at a right angle and take the full arterial pressure. Rupture of Charcot artery destroys the internal capsule and gives a dense contralateral hemiplegia.' }
      ] }
  ],
  cards: [
    { q: 'Which cells mark the primary motor cortex?', a: 'Giant pyramidal cells of Betz in layer V of area 4.' },
    { q: 'Brodmann areas of Broca area, and its gyrus?', a: '44 and 45, posterior inferior frontal gyrus of the dominant hemisphere.' },
    { q: 'Lesion of area 8 on the right: where do the eyes look?', a: 'To the right, towards the side of the lesion.' },
    { q: 'Which sulci are "complete" and what do they raise?', a: 'Calcarine raises calcar avis; collateral raises collateral eminence.' },
    { q: 'What is the stria of Gennari?', a: 'The white band in layer IV of the primary visual cortex (area 17).' },
    { q: 'Components of Gerstmann syndrome?', a: 'Agraphia, acalculia, finger agnosia, left-right confusion: dominant angular gyrus.' },
    { q: 'Aphasia from a lesion of the arcuate fasciculus?', a: 'Conduction aphasia: fluent, good comprehension, very poor repetition.' },
    { q: 'Field defect of a Meyer loop lesion?', a: 'Contralateral superior homonymous quadrantanopia ("pie in the sky").' },
    { q: 'Why is the macula spared in PCA occlusion?', a: 'The occipital pole also receives blood from the middle cerebral artery.' },
    { q: 'Which thalamic nucleus relays hearing?', a: 'Medial geniculate body.' },
    { q: 'Where do corticospinal fibres lie in the midbrain?', a: 'Middle three fifths of the crus cerebri.' },
    { q: 'Which artery is the direct continuation of the internal carotid?', a: 'Middle cerebral artery, which is not part of the circle of Willis.' },
    { q: 'Largest branch of the vertebral artery?', a: 'Posterior inferior cerebellar artery (PICA).' },
    { q: 'Commonest site of a berry aneurysm?', a: 'Junction of the anterior communicating and anterior cerebral arteries.' },
    { q: 'Which artery lies deep to the pterion?', a: 'Anterior division of the middle meningeal artery.' },
    { q: 'What forms the internal cerebral vein, and where?', a: 'Thalamostriate, choroidal and septal veins, at the interventricular foramen.' },
    { q: 'Great cerebral vein of Galen drains into?', a: 'The straight sinus.' },
    { q: 'Artery of the paracentral lobule?', a: 'Anterior cerebral artery.' }
  ],
  quiz: [
    { q: 'A 60-year-old right-handed man speaks in short, effortful phrases and is frustrated by it, but follows commands well. The lesion is most likely in the:',
      opts: ['Posterior part of the superior temporal gyrus', 'Posterior part of the inferior frontal gyrus', 'Angular gyrus', 'Arcuate fasciculus'], ans: 1,
      why: 'Non-fluent speech with preserved comprehension is Broca aphasia, areas 44 and 45 in the posterior inferior frontal gyrus. The superior temporal gyrus lesion (Wernicke) gives fluent speech with poor comprehension.' },
    { q: 'A destructive lesion of the left frontal eye field causes the eyes to deviate:',
      opts: ['To the left', 'To the right', 'Upwards', 'Downwards'], ans: 0,
      why: 'Each frontal eye field (area 8) drives the eyes to the opposite side. When the left one is destroyed the right one acts unopposed and pushes the eyes to the left, towards the lesion.' },
    { q: 'A unilateral lesion of the primary auditory cortex does not produce deafness because:',
      opts: ['The cochlear nuclei project only to the same side', 'The medial geniculate body can substitute for the cortex', 'Each auditory cortex receives input from both ears', 'Hearing is perceived at the inferior colliculus'], ans: 2,
      why: 'Auditory fibres cross at several levels (trapezoid body, lateral lemniscus, colliculi), so both ears are represented in each hemisphere.' },
    { q: 'All of the following form part of the circle of Willis EXCEPT:',
      opts: ['Anterior communicating artery', 'Posterior communicating artery', 'Posterior cerebral artery', 'Middle cerebral artery'], ans: 3,
      why: 'The middle cerebral artery is the direct continuation of the internal carotid and leaves the ring laterally. It is the classic exclusion.' },
    { q: 'A patient has weakness and sensory loss of the left leg with urinary incontinence. Face and arm are normal. The artery occluded is the:',
      opts: ['Right middle cerebral', 'Right anterior cerebral', 'Right posterior cerebral', 'Left anterior cerebral'], ans: 1,
      why: 'The leg and perineum lie on the paracentral lobule, supplied by the anterior cerebral artery of the opposite side. MCA occlusion affects face and arm more than leg.' },
    { q: 'A pituitary adenoma growing upwards typically produces:',
      opts: ['Bitemporal hemianopia', 'Binasal hemianopia', 'Left homonymous hemianopia', 'Central scotoma in one eye'], ans: 0,
      why: 'It presses on the centre of the chiasma, where the fibres from both nasal retinae cross. These fibres see the temporal fields.' },
    { q: 'A right temporal lobe tumour damages the optic radiation. The expected field defect is:',
      opts: ['Right superior quadrantanopia', 'Left inferior quadrantanopia', 'Left superior quadrantanopia', 'Left homonymous hemianopia with macular sparing'], ans: 2,
      why: 'Meyer loop carries fibres from the lower retina, which see the upper field. A right-sided lesion gives a left upper quadrant defect. The inferior quadrant defect comes from parietal lesions.' },
    { q: 'In the internal capsule, corticonuclear fibres to the cranial nerve nuclei pass through the:',
      opts: ['Anterior limb', 'Retrolentiform part', 'Sublentiform part', 'Genu'], ans: 3,
      why: 'Corticonuclear fibres occupy the genu and corticospinal fibres the posterior limb. The sublentiform part carries the auditory radiation and the retrolentiform part the optic radiation.' },
    { q: 'A woman presents with sudden severe headache, right ptosis, a dilated right pupil and the right eye turned down and out. The aneurysm is most likely on the:',
      opts: ['Anterior communicating artery', 'Posterior communicating artery', 'Middle cerebral bifurcation', 'Posterior inferior cerebellar artery'], ans: 1,
      why: 'The oculomotor nerve runs beside the posterior communicating artery. Compression catches the superficial pupillary fibres early, so the pupil is dilated.' },
    { q: 'Regarding the vertebral artery, which statement is correct?',
      opts: ['It ascends through the foramina transversaria of C7 to C1', 'It enters the skull through the jugular foramen', 'Its largest branch is the posterior inferior cerebellar artery', 'It arises from the second part of the subclavian artery'], ans: 2,
      why: 'PICA is its largest branch. The artery arises from the first part of the subclavian, skips the C7 foramen, climbs through C6 to C1 and enters through the foramen magnum.' },
    { q: 'The recurrent artery of Heubner is a branch of the:',
      opts: ['Anterior cerebral artery', 'Middle cerebral artery', 'Internal carotid artery', 'Posterior cerebral artery'], ans: 0,
      why: 'It is the medial striate branch of the ACA, supplying the head of the caudate and the anterior limb of the internal capsule. The lateral striate (lenticulostriate) arteries come from the MCA.' },
    { q: 'The internal cerebral vein is formed by the union of all of the following EXCEPT:',
      opts: ['Thalamostriate vein', 'Choroidal vein', 'Septal vein', 'Deep middle cerebral vein'], ans: 3,
      why: 'The deep middle cerebral vein joins the anterior cerebral and striate veins to form the basal vein of Rosenthal. The internal cerebral vein forms at the interventricular foramen from the other three.' },
    { q: 'A young cricketer is struck on the side of the head, recovers, then becomes drowsy an hour later. CT shows a biconvex collection. The vessel torn lies deep to the junction of all these bones EXCEPT:',
      opts: ['Frontal', 'Parietal', 'Zygomatic', 'Greater wing of sphenoid'], ans: 2,
      why: 'The pterion is formed by the frontal, parietal, squamous temporal and greater wing of sphenoid. The anterior division of the middle meningeal artery lies deep to it. The zygomatic bone takes no part.' },
    { q: 'A patient cannot name an object placed in his hand with eyes closed, although touch and power are normal. The lesion is in Brodmann areas:',
      opts: ['5 and 7', '3, 1 and 2', '41 and 42', '18 and 19'], ans: 0,
      why: 'Astereognosis with intact primary sensation points to the sensory association cortex, areas 5 and 7 of the superior parietal lobule. Areas 3,1,2 would give loss of the primary sensation itself.' }
  ]
});
