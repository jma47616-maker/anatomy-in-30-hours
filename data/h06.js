ANAT.lesson({
  id: 'h06',
  hour: 6,
  module: 'neuro',
  title: 'Brainstem and the twelve cranial nerves\' addresses',
  hook: 'Three floors, ten nerves, and one rule: motor sits near the midline, sensory sits to the side. With that rule every brainstem stroke can be worked out from first principles.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Picture a narrow <b>three-storey building</b> between the brain and the spinal cord. The top floor is the midbrain, the middle floor is the pons, the ground floor is the medulla. Every long cable between brain and body runs through its stairwell, so the building is tiny but nothing is spare.</p>
<p>On each floor some cranial nerves have their <b>offices</b> (nuclei) and their <b>front doors</b> (the point where the nerve leaves). Offices are arranged in a strict pattern: motor offices sit close to the central corridor, sensory offices sit out towards the side walls. Each floor also has its own artery for the middle and another for the side. So a small stroke takes out one nerve on that side plus the long cables next to it, which have yet to cross. That is why brainstem lesions are <mark>crossed</mark>: face on one side, limbs on the other.</p>` },

    { t: 'fig', title: 'Front doors: where each nerve leaves',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Brainstem from the front</text>
<text x="20" y="46" class="t-s t-soft">nerves drawn on one side only</text>
<path d="M300,140 L352,140 L330,40 L250,40 Z" class="f-bone2 k-ink w2"/>
<path d="M368,140 L420,140 L470,40 L390,40 Z" class="f-bone2 k-ink w2"/>
<line x1="440" y1="95" x2="496" y2="97" class="lead"/><text x="500" y="101">Crus cerebri</text>
<g data-hs="fossa"><path d="M330,40 L390,40 L368,140 L352,140 Z" class="f-a k-ink w1"/><circle cx="348" cy="56" r="9" class="f-bone k-ink w1"/><circle cx="372" cy="56" r="9" class="f-bone k-ink w1"/><line x1="374" y1="82" x2="496" y2="50" class="lead"/><text x="500" y="54" class="lbl">Interpeduncular fossa</text></g>
<path d="M246,178 L198,166 L198,246 L246,236 Z" class="f-bone2 k-ink w2"/>
<path d="M474,178 L522,166 L522,246 L474,236 Z" class="f-bone2 k-ink w2"/>
<text x="530" y="202">Middle cerebellar</text><text x="530" y="217">peduncle</text>
<rect x="240" y="140" width="240" height="130" rx="45" class="f-bone k-ink w2"/>
<line x1="360" y1="152" x2="360" y2="260" class="f-none k-soft w3"/>
<text x="418" y="212" text-anchor="middle" class="t-b">PONS</text>
<path d="M290,270 L430,270 L402,480 L318,480 Z" class="f-bone k-ink w2"/>
<g data-hs="pyr"><ellipse cx="346" cy="345" rx="12" ry="68" class="f-c k-ink w1"/><ellipse cx="374" cy="345" rx="12" ry="68" class="f-c k-ink w1"/><line x1="384" y1="392" x2="496" y2="402" class="lead"/><text x="500" y="406" class="lbl">Pyramid</text></g>
<g data-hs="olive"><ellipse cx="316" cy="330" rx="10" ry="30" class="f-A k-ink w1"/><ellipse cx="404" cy="330" rx="10" ry="30" class="f-A k-ink w1"/><line x1="414" y1="330" x2="496" y2="332" class="lead"/><text x="500" y="336" class="lbl">Olive</text></g>
<path d="M348,426 L372,456 M372,426 L348,456" class="f-none k-ink w3 rnd"/>
<line x1="374" y1="444" x2="496" y2="454" class="lead"/><text x="500" y="458">Pyramidal decussation</text>
<g data-hs="n3"><path d="M346,114 L240,90" class="f-none k-nerve w6 rnd"/><text x="232" y="94" text-anchor="end" class="lbl">III oculomotor</text></g>
<g data-hs="n4"><path d="M292,128 C276,120 262,114 240,116" class="f-none k-nerve w4 rnd"/><text x="232" y="122" text-anchor="end" class="lbl">IV trochlear</text></g>
<g data-hs="n5"><path d="M252,208 L186,208" class="f-none k-nerve w8 rnd"/><path d="M254,194 L196,190" class="f-none k-nerve w3 rnd"/><text x="178" y="212" text-anchor="end" class="lbl">V trigeminal</text></g>
<g data-hs="n6"><path d="M344,272 L338,238" class="f-none k-nerve w6 rnd"/><line x1="334" y1="242" x2="236" y2="257" class="lead"/><text x="232" y="263" text-anchor="end" class="lbl">VI (most medial)</text></g>
<g data-hs="n78"><path d="M300,272 L262,300" class="f-none k-nerve w4 rnd"/><path d="M284,270 L238,280" class="f-none k-nerve w6 rnd"/><text x="230" y="288" text-anchor="end" class="lbl">VIII (most lateral)</text><text x="252" y="312" text-anchor="end" class="lbl">VII facial</text></g>
<g data-hs="n9"><path d="M297,318 L246,332" class="f-none k-nerve w4 rnd"/><path d="M300,341 L246,355" class="f-none k-nerve w6 rnd"/><path d="M303,364 L246,378" class="f-none k-nerve w4 rnd"/><text x="238" y="337" text-anchor="end" class="lbl">IX glossopharyngeal</text><text x="238" y="360" text-anchor="end" class="lbl">X vagus</text><text x="238" y="383" text-anchor="end" class="lbl">XI (cranial root)</text></g>
<g data-hs="n12"><path d="M331,318 C328,350 322,385 286,414" class="f-none k-nerve w4 rnd"/><text x="278" y="424" text-anchor="end" class="lbl">XII hypoglossal</text></g>
<text x="20" y="500" class="t-s t-soft">I and II attach to the forebrain, not the brainstem</text>
</svg>`,
      hotspots: [
        { id: 'fossa', label: 'Interpeduncular fossa', text: 'The hollow between the two crura. Bounded in front by the optic chiasma and tracts, at the sides by the crura cerebri and behind by the pons. Contains the tuber cinereum with the infundibulum, the mammillary bodies, the posterior perforated substance and the oculomotor nerves.' },
        { id: 'n3', label: 'Oculomotor nerve (III)', text: 'Leaves from the medial side of the crus into the interpeduncular fossa, then passes between the posterior cerebral and superior cerebellar arteries. An aneurysm of the posterior communicating artery compresses it here.' },
        { id: 'n4', label: 'Trochlear nerve (IV)', text: 'The only cranial nerve to emerge from the dorsal surface, just below the inferior colliculus. It winds round the crus to reach the front. Thinnest nerve, longest intracranial course, and it decussates completely.' },
        { id: 'n5', label: 'Trigeminal nerve (V)', text: 'Attached to the side of the pons where it becomes the middle cerebellar peduncle. A large sensory root and a small motor root, the motor root lying superomedially.' },
        { id: 'n6', label: 'Abducens nerve (VI)', text: 'Emerges at the pontomedullary junction just above the pyramid, the most medial of the three nerves there. It then climbs on the clivus, where raised intracranial pressure can stretch it: a false localising sign.' },
        { id: 'n78', label: 'Facial (VII) and vestibulocochlear (VIII) nerves', text: 'Leave at the cerebellopontine angle. VII is medial, VIII is lateral, and the nervus intermedius lies between them. An acoustic neuroma at this angle hits VIII first, then VII and V.' },
        { id: 'n9', label: 'Nerves IX, X and cranial XI', text: 'A vertical row of rootlets in the groove behind the olive (posterolateral sulcus), IX highest. All three leave the skull through the jugular foramen.' },
        { id: 'n12', label: 'Hypoglossal nerve (XII)', text: 'Rootlets emerge between the pyramid and the olive (anterolateral sulcus), in line with the ventral roots of spinal nerves. It leaves through the hypoglossal canal.' },
        { id: 'olive', label: 'Olive', text: 'Oval swelling made by the inferior olivary nucleus, the source of climbing fibres to the opposite cerebellar hemisphere. XII leaves in front of it, and IX, X and XI behind it.' },
        { id: 'pyr', label: 'Pyramid', text: 'Carries the corticospinal fibres. At the lower end of the medulla most of them cross in the pyramidal decussation to form the lateral corticospinal tract.' }
      ],
      caption: 'Ventral view of the midbrain, pons and medulla. Notice the 2, 4, 4 pattern: two nerves from the midbrain, four from the pons and its lower border, four from the medulla.' },

    { t: 'facts', title: 'Attachment facts that get asked',
      items: [
        '<mark>Trochlear nerve</mark>: only nerve to emerge dorsally, the thinnest, the longest intracranial course, the only one that decussates fully. Each nucleus therefore supplies the <b>contralateral superior oblique</b>.',
        'Midbrain gives III and IV. Pons gives V. The pontomedullary junction gives VI, VII and VIII from medial to lateral. Medulla gives IX, X, cranial XI and XII.',
        'XII and VI emerge in line with the pyramid, close to the midline, like ventral roots. V, VII, IX, X and XI emerge further laterally: these are the nerves of the pharyngeal arches.',
        'The spinal root of XI arises from C1 to C5, climbs through the foramen magnum, and leaves through the jugular foramen.',
        'The dorsal midbrain is the <b>tectum</b>: superior colliculi (visual reflexes, linked to the lateral geniculate body by the superior brachium) and inferior colliculi (hearing, linked to the medial geniculate body by the inferior brachium).',
        'The <b>crus cerebri</b> carries descending fibres only: frontopontine in the medial fifth, corticospinal and corticonuclear in the middle three fifths, temporo-parieto-occipito-pontine in the lateral fifth.'
      ] },

    { t: 'photo', title: 'A real brainstem from the front',
      file: 'Human brainstem anterior view description.JPG',
      caption: `A fixed human brainstem with the cerebellum removed, seen from the front. Start at the optic chiasma at the top and find the two <b>mammillary bodies</b> sitting in the <mark>interpeduncular fossa</mark> between the crura. Then follow the bulging pons with its midline basilar groove down to the pyramids and the olives of the medulla. The numbers on the image are from the original uploader's key.`,
      credit: 'John A Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5',
      alt: 'Photograph of a human brainstem specimen in anterior view showing optic chiasma, mammillary bodies, pons, pyramids and olives' },

    { t: 'fig', title: 'Offices: the nuclear columns',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="22" class="t-h">Cranial nerve nuclei seen from behind</text>
<text x="268" y="42" text-anchor="middle" class="t-s t-b">MOTOR (medial)</text><text x="460" y="42" text-anchor="middle" class="t-s t-b">SENSORY (lateral)</text>
<path d="M250,50 L470,50 L500,170 C520,220 520,280 495,320 L450,485 L270,485 L225,320 C200,280 200,220 220,170 Z" class="f-bone k-ink w2"/>
<line x1="360" y1="50" x2="360" y2="485" class="f-none k-soft w2 dash"/>
<line x1="205" y1="170" x2="712" y2="170" class="f-none k-soft w1 dash"/><line x1="205" y1="320" x2="712" y2="320" class="f-none k-soft w1 dash"/>
<text x="712" y="64" text-anchor="end" class="t-s t-soft">MIDBRAIN</text><text x="712" y="186" text-anchor="end" class="t-s t-soft">PONS</text><text x="712" y="336" text-anchor="end" class="t-s t-soft">MEDULLA</text>
<g data-hs="gse"><ellipse cx="337" cy="92" rx="9" ry="17" class="f-art k-ink w1"/><circle cx="337" cy="142" r="8" class="f-art k-ink w1"/><circle cx="337" cy="268" r="10" class="f-art k-ink w1"/><ellipse cx="337" cy="395" rx="8" ry="45" class="f-art k-ink w1"/>
<line x1="328" y1="94" x2="196" y2="92" class="lead"/><text x="190" y="96" text-anchor="end" class="lbl">III nucleus</text>
<line x1="329" y1="142" x2="196" y2="140" class="lead"/><text x="190" y="144" text-anchor="end" class="lbl">IV nucleus</text>
<line x1="327" y1="264" x2="196" y2="256" class="lead"/><text x="190" y="260" text-anchor="end" class="lbl">VI nucleus</text>
<line x1="329" y1="364" x2="196" y2="360" class="lead"/><text x="190" y="364" text-anchor="end" class="lbl">XII nucleus</text></g>
<g data-hs="gve"><circle cx="310" cy="72" r="7" class="f-E k-ink w1"/><circle cx="300" cy="297" r="7" class="f-E k-ink w1"/><circle cx="300" cy="337" r="7" class="f-E k-ink w1"/><ellipse cx="305" cy="412" rx="7" ry="28" class="f-E k-ink w1"/>
<line x1="303" y1="70" x2="196" y2="64" class="lead"/><text x="190" y="68" text-anchor="end" class="lbl">Edinger-Westphal</text>
<line x1="293" y1="299" x2="196" y2="308" class="lead"/><text x="190" y="312" text-anchor="end" class="lbl">Superior salivatory</text>
<line x1="293" y1="337" x2="196" y2="334" class="lead"/><text x="190" y="338" text-anchor="end" class="lbl">Inferior salivatory</text>
<line x1="303" y1="440" x2="252" y2="494" class="lead"/><text x="246" y="506" text-anchor="end" class="lbl">Dorsal nucleus of vagus</text></g>
<g data-hs="sve"><circle cx="262" cy="215" r="11" class="f-muscle k-ink w1"/><circle cx="262" cy="285" r="10" class="f-muscle k-ink w1"/><ellipse cx="268" cy="412" rx="7" ry="44" class="f-muscle k-ink w1"/>
<line x1="251" y1="215" x2="196" y2="213" class="lead"/><text x="190" y="217" text-anchor="end" class="lbl">Motor V</text>
<line x1="252" y1="285" x2="196" y2="283" class="lead"/><text x="190" y="287" text-anchor="end" class="lbl">Motor VII</text>
<line x1="261" y1="416" x2="196" y2="418" class="lead"/><text x="190" y="422" text-anchor="end" class="lbl">Nucleus ambiguus</text></g>
<g data-hs="nts"><ellipse cx="395" cy="385" rx="8" ry="55" class="f-D k-ink w1"/><line x1="398" y1="440" x2="428" y2="496" class="lead"/><text x="385" y="510" class="lbl">Nucleus tractus solitarius</text></g>
<g data-hs="mes"><ellipse cx="425" cy="125" rx="6" ry="60" class="f-b k-ink w1"/><line x1="431" y1="118" x2="526" y2="108" class="lead"/><text x="530" y="108" class="lbl">Mesencephalic V</text><text x="530" y="123" class="lbl t-s">proprioception</text></g>
<g data-hs="prin"><circle cx="450" cy="220" r="13" class="f-B k-ink w1"/><line x1="463" y1="220" x2="526" y2="220" class="lead"/><text x="530" y="220" class="lbl">Principal sensory V</text><text x="530" y="235" class="lbl t-s">fine touch</text></g>
<g data-hs="spin"><ellipse cx="446" cy="360" rx="8" ry="118" class="f-vein k-ink w1"/><line x1="454" y1="398" x2="526" y2="398" class="lead"/><text x="530" y="398" class="lbl">Spinal nucleus of V</text><text x="530" y="413" class="lbl t-s">pain and temperature</text></g>
<g data-hs="viii"><ellipse cx="484" cy="300" rx="11" ry="26" class="f-A k-ink w1"/><line x1="495" y1="296" x2="526" y2="288" class="lead"/><text x="530" y="286" class="lbl">Vestibular and cochlear</text><text x="530" y="301" class="lbl t-s">special somatic (VIII)</text></g>
</svg>`,
      hotspots: [
        { id: 'gse', label: 'Somatic motor column (GSE)', text: 'Nearest the midline: III and IV in the midbrain, VI in the pons, XII in the medulla. They supply muscles from somites: eye muscles and tongue. Memory aid: these are the nerves whose numbers divide into 12, leaving out I and II.' },
        { id: 'sve', label: 'Branchial motor column (SVE)', text: 'Motor V (muscles of mastication), motor VII (facial expression) and nucleus ambiguus (IX, X and cranial XI: pharynx, larynx, soft palate). The column has sunk ventrolaterally, which is why facial fibres must loop back round the abducens nucleus.' },
        { id: 'gve', label: 'Parasympathetic column (GVE)', text: 'Edinger-Westphal (III, to ciliary ganglion), superior salivatory and lacrimatory (VII, to pterygopalatine and submandibular ganglia), inferior salivatory (IX, to otic ganglion), dorsal nucleus of vagus (X, to thoracic and abdominal viscera).' },
        { id: 'nts', label: 'Nucleus of the tractus solitarius', text: 'Just lateral to the sulcus limitans. Its upper part receives taste from VII, IX and X (SVA). Its lower part receives general visceral input, such as the carotid sinus and body through IX (GVA).' },
        { id: 'mes', label: 'Mesencephalic nucleus of V', text: 'Proprioception from the muscles of mastication, teeth and jaw joint. Unique: it holds first-order sensory cell bodies inside the brain. It is the afferent limb of the jaw jerk.' },
        { id: 'prin', label: 'Principal (chief) sensory nucleus of V', text: 'In the pons. Receives fine touch and pressure from the face. It is the facial equivalent of the gracile and cuneate nuclei.' },
        { id: 'spin', label: 'Spinal nucleus of V', text: 'Runs from the pons down to C2. Receives pain and temperature from the face through V, and from the ear region through VII, IX and X. Damaged on the same side in the lateral medullary syndrome.' },
        { id: 'viii', label: 'Vestibular and cochlear nuclei (SSA)', text: 'Most lateral of all, at the pontomedullary junction. Four vestibular nuclei lie under the vestibular area of the fourth ventricle, and two cochlear nuclei sit on the inferior cerebellar peduncle.' }
      ],
      caption: 'Dorsal view with motor nuclei drawn on the left half and sensory nuclei on the right half. Notice that the trigeminal sensory column stretches through all three floors.' },

    { t: 'table', title: 'Seven columns, medial to lateral',
      head: ['Column', 'Nuclei', 'Nerves', 'Supplies or receives'],
      rows: [
        ['GSE', 'Oculomotor, trochlear, abducens, hypoglossal', 'III, IV, VI, XII', 'Extraocular muscles and tongue'],
        ['SVE', 'Motor V, motor VII, nucleus ambiguus', 'V, VII, IX, X, XI', 'Muscles of the pharyngeal arches'],
        ['GVE', 'Edinger-Westphal, salivatory, lacrimatory, dorsal vagal', 'III, VII, IX, X', 'Smooth muscle and glands'],
        ['GVA', 'Tractus solitarius (lower part)', 'IX, X', 'Viscera, carotid sinus and body'],
        ['SVA', 'Tractus solitarius (upper part)', 'VII, IX, X', 'Taste'],
        ['GSA', 'Mesencephalic, principal and spinal nuclei of V', 'V (also VII, IX, X)', 'Skin of face, proprioception'],
        ['SSA', 'Cochlear and vestibular', 'VIII (and II)', 'Hearing, balance, vision']
      ] },

    { t: 'facts', title: 'Nuclei one-liners',
      items: [
        'In the embryo the motor basal plate lies in front of the sensory alar plate. When the fourth ventricle opens like a book the alar plates swing sideways, so <mark>motor nuclei lie medial and sensory nuclei lateral</mark>, with the sulcus limitans between.',
        'The trigeminal nerve has <mark>four nuclei</mark>: three sensory (mesencephalic, principal, spinal) and one motor. Midbrain for proprioception, pons for touch, medulla for pain.',
        'The <b>nucleus ambiguus</b> is shared by IX, X and cranial XI. A lesion gives a drooping palate with the uvula pulled to the normal side, hoarseness and dysphagia.',
        'The <b>nucleus tractus solitarius</b> is shared by VII, IX and X. Taste from the anterior two thirds of the tongue arrives by VII, the posterior third by IX, the epiglottis by X.',
        'The facial nerve borrows from four columns: motor VII (SVE), superior salivatory (GVE), tractus solitarius (SVA) and spinal nucleus of V (GSA).',
        'The upper half of the facial motor nucleus receives corticonuclear fibres from <b>both</b> hemispheres, the lower half only from the opposite one. So an upper motor neuron facial palsy spares the forehead.',
        'The hypoglossal nucleus gets mainly contralateral cortical input for genioglossus. In a lower motor neuron lesion the tongue deviates <mark>towards the side of the lesion</mark>.'
      ] },

    { t: 'photo', title: 'Floor of the fourth ventricle, for real',
      file: 'Human caudal brainstem posterior view description.JPG',
      caption: `The cerebellum has been cut away to show the diamond-shaped <b>rhomboid fossa</b>. Find the median sulcus, and beside it in the upper half the rounded <mark>facial colliculus</mark>. Lower down the white striae medullares cross the floor, and below them the hypoglossal and vagal triangles point towards the obex. The numbers on the image are from the original uploader's key.`,
      credit: 'John A Beal, PhD, LSU Health Sciences Center Shreveport, CC BY 2.5',
      alt: 'Photograph of the posterior surface of the human pons and medulla showing the floor of the fourth ventricle' },

    { t: 'facts', title: 'Rhomboid fossa landmarks',
      items: [
        'The floor is formed by the back of the pons (upper triangle) and the open part of the medulla (lower triangle), divided by the <b>striae medullares</b>.',
        '<mark>Facial colliculus</mark> = fibres of the facial nerve looping round the <b>abducens nucleus</b> (internal genu). A lesion here gives a lower motor neuron facial palsy with failure of abduction or lateral gaze on the same side.',
        'The <b>sulcus limitans</b> separates the medial eminence (motor) from the vestibular area (sensory). Its upper end is the superior fovea, with the bluish <b>locus coeruleus</b> (noradrenergic cells) above.',
        'Below the striae, from medial to lateral: <b>hypoglossal triangle</b>, <b>vagal triangle</b>, vestibular area.',
        'The <mark>area postrema</mark> lies at the lower end of the floor just above the obex. It has no blood-brain barrier and acts as the chemoreceptor trigger zone for vomiting.',
        'CSF leaves the ventricle by three openings: the median foramen of Magendie and the two lateral foramina of Luschka.',
        'The roof is tent-shaped: superior medullary velum above (the trochlear nerves decussate in it) and inferior medullary velum with choroid plexus below.'
      ] },

    { t: 'table', title: 'What to find in each slice',
      head: ['Level', 'Nucleus', 'Other landmarks'],
      rows: [
        ['Midbrain, superior colliculus', 'Oculomotor and Edinger-Westphal', 'Red nucleus, substantia nigra, crus cerebri'],
        ['Midbrain, inferior colliculus', 'Trochlear', 'Decussation of superior cerebellar peduncles, lateral lemniscus'],
        ['Upper pons', 'Motor and principal sensory V', 'Superior cerebellar peduncles, locus coeruleus'],
        ['Lower pons, facial colliculus', 'Abducens, facial, vestibular', 'Trapezoid body, transverse pontine fibres, MLF'],
        ['Medulla, mid-olive (open)', 'Hypoglossal, dorsal vagal, solitarius, ambiguus', 'Inferior olivary nucleus, inferior cerebellar peduncle'],
        ['Medulla, sensory decussation', 'Gracile and cuneate nuclei', 'Internal arcuate fibres forming the medial lemniscus'],
        ['Medulla, pyramidal decussation', 'Spinal nucleus of V, accessory', 'Crossing corticospinal fibres']
      ] },

    { t: 'fig', title: 'Top floor: midbrain slice and its strokes',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">Midbrain at the superior colliculus</text>
<text x="20" y="44" class="t-s t-soft">structures named on the left, lesions shaded on the right</text>
<path d="M300,78 C285,62 235,62 222,95 C190,120 150,200 150,260 C150,320 185,372 235,368 C270,366 292,345 300,318 C308,345 330,366 365,368 C415,372 450,320 450,260 C450,200 410,120 378,95 C365,62 315,62 300,78 Z" class="f-bone k-ink w2"/>
<ellipse cx="342" cy="92" rx="38" ry="20" class="f-a k-ink w1"/>
<circle cx="338" cy="225" r="24" class="f-c k-ink w1"/>
<ellipse cx="358" cy="285" rx="48" ry="11" transform="rotate(-30 358 285)" class="f-ink k-none"/>
<ellipse cx="380" cy="320" rx="62" ry="26" transform="rotate(-30 380 320)" class="f-b k-ink w1"/>
<ellipse cx="309" cy="166" rx="7" ry="10" class="f-nerve k-ink w1"/>
<path d="M310,174 C318,220 314,290 310,338 L316,398" class="f-none k-nerve w4 rnd"/>
<g data-hs="sc"><ellipse cx="258" cy="92" rx="38" ry="20" class="f-a k-ink w1"/><line x1="226" y1="84" x2="140" y2="70" class="lead"/><text x="136" y="74" text-anchor="end" class="lbl">Superior colliculus</text></g>
<g data-hs="pag"><circle cx="300" cy="130" r="22" class="f-grey k-ink w1"/><circle cx="300" cy="130" r="6" class="f-csf k-ink w1"/><line x1="279" y1="128" x2="140" y2="118" class="lead"/><text x="136" y="122" text-anchor="end" class="lbl">Aqueduct in grey</text></g>
<g data-hs="n3"><ellipse cx="291" cy="166" rx="7" ry="10" class="f-nerve k-ink w1"/><line x1="284" y1="166" x2="140" y2="162" class="lead"/><text x="136" y="166" text-anchor="end" class="lbl">III nucleus</text></g>
<g data-hs="red"><circle cx="262" cy="225" r="24" class="f-c k-ink w1"/><line x1="238" y1="224" x2="140" y2="212" class="lead"/><text x="136" y="216" text-anchor="end" class="lbl">Red nucleus</text></g>
<g data-hs="sn"><ellipse cx="242" cy="285" rx="48" ry="11" transform="rotate(30 242 285)" class="f-ink k-none"/><line x1="204" y1="264" x2="140" y2="260" class="lead"/><text x="136" y="264" text-anchor="end" class="lbl">Substantia nigra</text></g>
<g data-hs="crus"><ellipse cx="220" cy="320" rx="62" ry="26" transform="rotate(30 220 320)" class="f-b k-ink w1"/><line x1="172" y1="302" x2="140" y2="318" class="lead"/><text x="136" y="324" text-anchor="end" class="lbl">Crus cerebri</text></g>
<g data-hs="nerve"><path d="M290,174 C282,220 286,290 290,338 L284,398" class="f-none k-nerve w4 rnd"/><text x="276" y="416" text-anchor="end" class="lbl">Oculomotor nerve</text></g>
<g data-hs="parinaud"><ellipse cx="342" cy="90" rx="46" ry="25" class="f-A k-A w2 dash o50"/><line x1="386" y1="86" x2="476" y2="76" class="lead"/><text x="480" y="76" class="lbl">Parinaud</text><text x="480" y="91" class="lbl t-s">dorsal midbrain, tectum</text></g>
<g data-hs="benedikt"><circle cx="330" cy="232" r="36" class="f-E k-E w2 dash o50"/><line x1="366" y1="230" x2="476" y2="224" class="lead"/><text x="480" y="224" class="lbl">Benedikt</text><text x="480" y="239" class="lbl t-s">III fibres + red nucleus</text></g>
<g data-hs="weber"><ellipse cx="355" cy="328" rx="66" ry="32" transform="rotate(-30 355 328)" class="f-C k-C w2 dash o50"/><line x1="412" y1="318" x2="476" y2="338" class="lead"/><text x="480" y="340" class="lbl">Weber</text><text x="480" y="355" class="lbl t-s">III fibres + crus cerebri</text></g>
</svg>`,
      hotspots: [
        { id: 'sc', label: 'Superior colliculus', text: 'Part of the tectum. A centre for visual reflexes and the start of the tectospinal tract. The pretectal area for the light reflex and the vertical gaze centre lie just in front of it.' },
        { id: 'pag', label: 'Cerebral aqueduct and periaqueductal grey', text: 'The aqueduct joins the third and fourth ventricles and is the narrowest part of the CSF pathway, a common site of block. The grey around it is part of the pain-suppressing system.' },
        { id: 'n3', label: 'Oculomotor nucleus with Edinger-Westphal', text: 'Lies in the floor of the periaqueductal grey at this level. The Edinger-Westphal part is dorsal and sends parasympathetic fibres to the sphincter pupillae and ciliary muscle.' },
        { id: 'red', label: 'Red nucleus', text: 'Receives the opposite cerebellar hemisphere through the superior cerebellar peduncle and gives the rubrospinal tract. Damage gives a coarse tremor and ataxia of the opposite limbs.' },
        { id: 'sn', label: 'Substantia nigra', text: 'Pigmented band between tegmentum and crus. Its pars compacta sends dopamine to the striatum. Degeneration causes Parkinsonism.' },
        { id: 'crus', label: 'Crus cerebri', text: 'Corticospinal and corticonuclear fibres in its middle three fifths, not yet crossed. A lesion gives hemiplegia of the opposite side with an upper motor neuron facial weakness.' },
        { id: 'nerve', label: 'Oculomotor fibres', text: 'They run forward through the red nucleus and leave medial to the crus. This path explains why one small lesion can pair a third nerve palsy with tremor or with hemiplegia.' },
        { id: 'weber', label: 'Weber syndrome', text: 'Ventral midbrain, paramedian branches of the posterior cerebral artery. Same-side III palsy (eye down and out, ptosis, dilated pupil) with opposite hemiplegia.' },
        { id: 'benedikt', label: 'Benedikt syndrome', text: 'Tegmental lesion catching III fibres and the red nucleus: same-side III palsy with tremor and involuntary movements of the opposite limbs. Claude syndrome is similar with prominent opposite cerebellar ataxia.' },
        { id: 'parinaud', label: 'Parinaud syndrome', text: 'Pressure on the dorsal midbrain, classically from a pineal tumour. Paralysis of upward gaze, pupils that react to near but not to light, convergence-retraction nystagmus and lid retraction.' }
      ],
      caption: 'Transverse section of the midbrain, dorsal side up. Notice how the third nerve threads past the red nucleus and the crus, which is the whole anatomy of Benedikt and Weber syndromes.' },

    { t: 'fig', title: 'Ground floor: medulla slice and its strokes',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">Medulla at the level of the olive</text>
<text x="20" y="44" class="t-s t-soft">dorsal (fourth ventricle) is at the top</text>
<g transform="translate(90,0)">
<path d="M300,105 C330,98 375,95 410,112 C455,132 472,180 470,235 C468,290 452,330 425,355 C415,395 385,425 345,428 C322,430 306,418 300,395 C294,418 278,430 255,428 C215,425 185,395 175,355 C148,330 132,290 130,235 C128,180 145,132 190,112 C225,95 270,98 300,105 Z" class="f-bone k-ink w2"/>
<ellipse cx="330" cy="385" rx="24" ry="32" class="f-c k-ink w1"/>
<rect x="304" y="290" width="12" height="60" class="f-B k-ink w1"/><rect x="284" y="290" width="12" height="60" class="f-B k-ink w1"/>
<text x="300" y="282" text-anchor="middle" class="t-s">ML</text>
<ellipse cx="315" cy="128" rx="12" ry="8" class="f-art k-ink w1"/>
<path d="M317,136 C324,230 338,300 356,350 L368,418" class="f-none k-nerve w3 rnd"/>
<ellipse cx="392" cy="325" rx="26" ry="34" class="f-a k-ink w1 dash"/>
<ellipse cx="415" cy="150" rx="22" ry="14" class="f-A k-ink w1"/>
<ellipse cx="442" cy="195" rx="18" ry="28" class="f-d k-ink w1"/>
<ellipse cx="428" cy="250" rx="16" ry="18" class="f-vein k-ink w1"/>
<circle cx="385" cy="255" r="9" class="f-muscle k-ink w1"/>
<ellipse cx="435" cy="300" rx="14" ry="16" class="f-E k-ink w1"/>
<ellipse cx="345" cy="135" rx="11" ry="8" class="f-e k-ink w1"/><ellipse cx="255" cy="135" rx="11" ry="8" class="f-e k-ink w1"/>
<circle cx="372" cy="150" r="9" class="f-D k-ink w1"/><circle cx="228" cy="150" r="9" class="f-D k-ink w1"/>
<g data-hs="hyp"><ellipse cx="285" cy="128" rx="12" ry="8" class="f-art k-ink w1"/><path d="M283,136 C276,230 262,300 244,350 L232,418" class="f-none k-nerve w4 rnd"/><line x1="285" y1="120" x2="285" y2="76" class="lead"/><text x="285" y="70" text-anchor="middle" class="lbl">Hypoglossal nucleus and nerve</text></g>
<g data-hs="vest"><ellipse cx="185" cy="150" rx="22" ry="14" class="f-A k-ink w1"/><line x1="164" y1="148" x2="122" y2="132" class="lead"/><text x="118" y="134" text-anchor="end" class="lbl">Vestibular nuclei</text></g>
<g data-hs="icp"><ellipse cx="158" cy="195" rx="18" ry="28" class="f-d k-ink w1"/><line x1="140" y1="195" x2="122" y2="192" class="lead"/><text x="118" y="196" text-anchor="end" class="lbl">Inf. cerebellar peduncle</text></g>
<g data-hs="spv"><ellipse cx="172" cy="250" rx="16" ry="18" class="f-vein k-ink w1"/><line x1="156" y1="250" x2="122" y2="247" class="lead"/><text x="118" y="251" text-anchor="end" class="lbl">Spinal tract, nucleus of V</text></g>
<g data-hs="amb"><circle cx="215" cy="255" r="9" class="f-muscle k-ink w1"/><text x="200" y="238" class="lbl t-s">N. ambiguus</text></g>
<g data-hs="stt"><ellipse cx="165" cy="300" rx="14" ry="16" class="f-E k-ink w1"/><line x1="151" y1="300" x2="122" y2="298" class="lead"/><text x="118" y="302" text-anchor="end" class="lbl">Spinothalamic tract</text></g>
<g data-hs="oliv"><ellipse cx="208" cy="325" rx="26" ry="34" class="f-a k-ink w1 dash"/><line x1="184" y1="338" x2="122" y2="346" class="lead"/><text x="118" y="350" text-anchor="end" class="lbl">Inferior olivary nucleus</text></g>
<g data-hs="pyr"><ellipse cx="270" cy="385" rx="24" ry="32" class="f-c k-ink w1"/><line x1="248" y1="398" x2="122" y2="402" class="lead"/><text x="118" y="406" text-anchor="end" class="lbl">Pyramid</text></g>
<g data-hs="wall"><path d="M392,116 L452,138 C474,200 470,280 450,326 L418,322 L372,262 L384,170 Z" class="f-C k-C w2 dash o50"/><line x1="468" y1="210" x2="480" y2="204" class="lead"/><text x="484" y="204" class="lbl">Wallenberg</text><text x="484" y="219" class="lbl t-s">PICA or vertebral</text></g>
<g data-hs="dej"><path d="M302,112 L330,116 L338,300 L360,360 L356,420 L330,430 L302,405 Z" class="f-E k-E w2 dash o50"/><line x1="356" y1="404" x2="480" y2="410" class="lead"/><text x="484" y="412" class="lbl">Dejerine</text><text x="484" y="427" class="lbl t-s">anterior spinal artery</text></g>
</g>
</svg>`,
      hotspots: [
        { id: 'hyp', label: 'Hypoglossal nucleus and nerve', text: 'The nucleus lies under the hypoglossal triangle next to the midline. Its fibres run forward beside the medial lemniscus and leave between pyramid and olive. All three are caught together in the medial medullary syndrome.' },
        { id: 'vest', label: 'Vestibular nuclei', text: 'Under the vestibular area in the lateral floor. Damage gives vertigo, vomiting and nystagmus.' },
        { id: 'icp', label: 'Inferior cerebellar peduncle', text: 'Carries the dorsal spinocerebellar, cuneocerebellar and olivocerebellar fibres into the cerebellum. Damage gives ataxia of the limbs on the same side.' },
        { id: 'spv', label: 'Spinal tract and nucleus of V', text: 'Pain and temperature from the same side of the face, not yet crossed. Damage gives loss of pain and temperature over the face on the side of the lesion.' },
        { id: 'amb', label: 'Nucleus ambiguus', text: 'Motor cells for the muscles of palate, pharynx and larynx (IX, X, cranial XI). Damage gives dysphagia, hoarseness and a palate that fails to rise on that side. This is the sign that marks a lateral medullary lesion.' },
        { id: 'stt', label: 'Spinothalamic tract', text: 'Pain and temperature from the opposite half of the body, already crossed in the cord. Descending sympathetic fibres run close by, so Horner syndrome appears on the side of the lesion.' },
        { id: 'oliv', label: 'Inferior olivary nucleus', text: 'A crumpled bag of grey matter opening medially. It sends climbing fibres across the midline to the opposite cerebellar cortex through the inferior peduncle.' },
        { id: 'pyr', label: 'Pyramid', text: 'Corticospinal fibres above their decussation. Damage here gives hemiplegia of the opposite arm and leg, with the face spared.' },
        { id: 'wall', label: 'Lateral medullary (Wallenberg) syndrome', text: 'Same side: facial pain and temperature loss, Horner syndrome, ataxia, palatal and vocal cord paralysis, vertigo and nystagmus. Opposite side: pain and temperature loss in the body. No weakness, because the pyramid is spared.' },
        { id: 'dej', label: 'Medial medullary (Dejerine) syndrome', text: 'Same side: tongue paralysis and wasting, tongue deviates to the lesion. Opposite side: hemiplegia sparing the face, and loss of vibration and position sense from the medial lemniscus.' }
      ],
      caption: 'Transverse section of the open medulla. Notice that the medial wedge contains only M structures (motor pathway, medial lemniscus, motor nucleus) and the lateral wedge only S structures.' },

    { t: 'mnemonic', title: 'The rule of 4 for brainstem strokes',
      text: '4 in the Midline start with M, 4 on the Side start with S, 4 nerves per floor.',
      expand: `<ul><li><b>4 medial (M)</b>: <b>M</b>otor pathway (corticospinal), <b>M</b>edial lemniscus, <b>M</b>edial longitudinal fasciculus, <b>M</b>otor nucleus and nerve.</li>
<li><b>4 side (S)</b>: <b>S</b>pinocerebellar pathways, <b>S</b>pinothalamic tract, <b>S</b>ensory nucleus of V, <b>S</b>ympathetic pathway.</li>
<li><b>4 nerves in the medulla</b> (IX to XII), <b>4 in the pons</b> (V to VIII), <b>4 above the pons</b> (I to IV, with III and IV in the midbrain).</li>
<li><b>4 motor nuclei in the midline</b> are those that divide into 12: III, IV, VI, XII. The rest (V, VII, IX, XI) are lateral.</li></ul>
<p>Long tracts tell you medial or lateral. The cranial nerve tells you the floor.</p>` },

    { t: 'reveal', title: 'Think first',
      q: 'A patient has right hemiplegia and a left eye that looks down and out with a drooping lid. Where is the lesion and which artery?',
      a: 'The left third nerve fixes the floor: <b>left midbrain</b>. Weakness of the opposite limbs means the left crus cerebri, a medial structure. This is <b>Weber syndrome</b>, from paramedian branches of the left posterior cerebral artery.' },

    { t: 'table', title: 'Brainstem syndromes at a glance',
      head: ['Syndrome', 'Site and artery', 'Same side', 'Opposite side'],
      rows: [
        ['Weber', 'Ventral midbrain, PCA branches', 'III palsy', 'Hemiplegia'],
        ['Benedikt', 'Midbrain tegmentum', 'III palsy', 'Tremor, ataxia, with or without hemiparesis'],
        ['Millard-Gubler', 'Ventral pons', 'VI and VII palsy', 'Hemiplegia'],
        ['Foville', 'Dorsal pons', 'Gaze palsy to the lesion side, VII palsy', 'Hemiplegia'],
        ['Locked-in', 'Both sides of ventral pons, basilar artery', 'Quadriplegia and mutism', 'Blinking and vertical gaze preserved, fully aware'],
        ['Wallenberg', 'Lateral medulla, PICA or vertebral', 'V pain loss, Horner, ataxia, IX and X palsy', 'Body pain and temperature loss'],
        ['Dejerine', 'Medial medulla, anterior spinal or vertebral', 'XII palsy', 'Hemiplegia, loss of fine touch and position sense']
      ] },

    { t: 'facts', title: 'MLF and the reticular formation',
      items: [
        'The <mark>medial longitudinal fasciculus</mark> links the abducens nucleus of one side to the medial rectus part of the opposite oculomotor nucleus, so both eyes turn together.',
        '<b>Internuclear ophthalmoplegia</b>: MLF lesion. On gaze away from the lesion the eye on the lesion side fails to adduct and the abducting eye shows nystagmus. Convergence is normal. Bilateral cases suggest multiple sclerosis.',
        'Horizontal gaze centre: paramedian pontine reticular formation, next to the abducens nucleus. Vertical gaze centre: rostral interstitial nucleus of the MLF in the upper midbrain.',
        'The ascending reticular activating system keeps the cortex awake through the intralaminar thalamic nuclei. Bilateral damage in the upper brainstem causes coma.',
        '<b>Raphe nuclei</b> in the midline make serotonin. <b>Locus coeruleus</b> in the upper pons makes noradrenaline. The substantia nigra and ventral tegmental area make dopamine.',
        'Respiratory and cardiovascular centres lie in the medullary reticular formation. The pneumotaxic centre is in the upper pons.'
      ] },

    { t: 'steps', title: 'The pupillary light reflex, neuron by neuron',
      items: [
        { h: 'Retina to optic tract', p: 'Light excites retinal ganglion cells. Their axons run in the optic nerve, half cross in the chiasma, and continue in both optic tracts.' },
        { h: 'Leave before the geniculate body', p: 'Pupillary fibres bypass the lateral geniculate body and pass through the superior brachium to the pretectal nucleus of the midbrain.' },
        { h: 'Pretectal nucleus to both sides', p: 'Each pretectal nucleus projects to the Edinger-Westphal nuclei of both sides, the crossing fibres using the posterior commissure. This gives the consensual response.' },
        { h: 'Edinger-Westphal to ciliary ganglion', p: 'Preganglionic parasympathetic fibres travel on the surface of the oculomotor nerve and its branch to the inferior oblique, and synapse in the ciliary ganglion.' },
        { h: 'Short ciliary nerves', p: 'Postganglionic fibres reach the sphincter pupillae and the pupil constricts.' },
        { h: 'Why accommodation can survive', p: 'The near reflex travels through the lateral geniculate body to the visual cortex and back down to the oculomotor complex, missing the pretectum. A pretectal lesion gives the Argyll Robertson pupil: accommodation present, light reflex absent.' }
      ] },

    { t: 'table', title: 'Brainstem reflex arcs',
      head: ['Reflex', 'Afferent', 'Centre', 'Efferent'],
      rows: [
        ['Light', 'II', 'Pretectal and Edinger-Westphal nuclei, midbrain', 'III'],
        ['Corneal', 'V1 (nasociliary)', 'Sensory nuclei of V and facial nucleus, pons', 'VII (orbicularis oculi), both sides'],
        ['Jaw jerk', 'V3 (mesencephalic nucleus)', 'Motor nucleus of V, pons', 'V3 (masseter)'],
        ['Gag', 'IX', 'Solitarius and ambiguus, medulla', 'X'],
        ['Carotid sinus', 'IX', 'Solitarius and dorsal vagal', 'X']
      ] },

    { t: 'photo', title: 'Wallenberg syndrome on MRI',
      file: 'WallenbergInfarct001.jpg',
      caption: `Diffusion-weighted axial MRI through the medulla. The small <b>bright spot in the dorsolateral medulla</b> is an acute infarct. Compare its position with the shaded lateral wedge in the drawing above: it sits over the spinal nucleus of V, nucleus ambiguus, vestibular nuclei and inferior cerebellar peduncle, while the pyramid in front stays dark and healthy. That is why these patients are dizzy and hoarse but <mark>not paralysed</mark>.`,
      credit: 'John S. To, MD, public domain',
      alt: 'Axial diffusion-weighted MRI of the brainstem showing a bright acute infarct in the left dorsolateral medulla' },

    { t: 'clinical', title: 'Bedside anatomy',
      items: [
        { h: 'Fourth nerve palsy', p: 'The eye cannot look down when turned in, so reading and stairs cause vertical diplopia, and the head tilts to the opposite shoulder. Because the nerve crosses, a nuclear lesion affects the opposite eye. Its long thin course makes it vulnerable in head injury.' },
        { h: 'Cerebellopontine angle tumour', p: 'An acoustic neuroma grows where VII and VIII leave the brainstem. Deafness and tinnitus come first, then loss of the corneal reflex (V), then facial weakness.' },
        { h: 'Uncal herniation', p: 'The uncus slides over the tentorial edge and presses on the third nerve. Parasympathetic fibres lie on the surface of the nerve, so a dilated fixed pupil is the first sign.' }
      ] }
  ],

  cards: [
    { q: 'Which cranial nerve emerges from the dorsal surface of the brainstem?', a: 'Trochlear (IV).' },
    { q: 'Which muscle does the right trochlear nucleus supply?', a: 'Left superior oblique (fibres decussate completely).' },
    { q: 'Order of nerves at the pontomedullary junction, medial to lateral?', a: 'VI, VII, VIII.' },
    { q: 'Where does the trigeminal nerve attach?', a: 'Junction of pons and middle cerebellar peduncle.' },
    { q: 'What forms the facial colliculus?', a: 'Facial nerve fibres looping round the abducens nucleus.' },
    { q: 'Which nucleus supplies muscles of the palate, pharynx and larynx?', a: 'Nucleus ambiguus (IX, X, cranial XI).' },
    { q: 'Which nucleus receives taste fibres?', a: 'Nucleus tractus solitarius (VII, IX, X).' },
    { q: 'Which trigeminal nucleus carries proprioception, and where is it?', a: 'Mesencephalic nucleus, in the midbrain.' },
    { q: 'Which trigeminal nucleus carries pain and temperature?', a: 'Spinal nucleus of V (pons to C2).' },
    { q: 'Parasympathetic nucleus of the glossopharyngeal nerve?', a: 'Inferior salivatory nucleus (to the otic ganglion, parotid).' },
    { q: 'Which nuclei lie at the level of the superior colliculus?', a: 'Oculomotor and Edinger-Westphal, with the red nucleus.' },
    { q: 'What crosses at the level of the inferior colliculus?', a: 'The superior cerebellar peduncles.' },
    { q: 'Weber syndrome in one line?', a: 'Ipsilateral III palsy with contralateral hemiplegia (ventral midbrain).' },
    { q: 'Millard-Gubler syndrome in one line?', a: 'Ipsilateral VI and VII palsy with contralateral hemiplegia (ventral pons).' },
    { q: 'Artery of the lateral medullary syndrome?', a: 'Vertebral artery or its branch, the PICA.' },
    { q: 'Tongue deviation in medial medullary syndrome?', a: 'Towards the side of the lesion.' },
    { q: 'Lesion causing internuclear ophthalmoplegia?', a: 'Medial longitudinal fasciculus.' },
    { q: 'Afferent and efferent of the corneal reflex?', a: 'Afferent V1, efferent VII.' }
  ],

  quiz: [
    { q: 'Which of the following is NOT true of the trochlear nerve?', opts: ['It emerges from the dorsal aspect of the midbrain', 'It has the longest intracranial course', 'It supplies the ipsilateral superior oblique from its nucleus without crossing', 'It is the most slender cranial nerve'], ans: 2,
      why: 'Trochlear fibres decussate completely in the superior medullary velum, so each nucleus supplies the superior oblique of the opposite eye.' },
    { q: 'A 60-year-old hypertensive man has sudden vertigo, hoarseness and dysphagia. Examination shows loss of pain and temperature on the left face and right side of the body, left ptosis and miosis, and left limb ataxia. Power is normal. The artery most likely occluded is the:', opts: ['Left vertebral artery or its PICA branch', 'Right posterior cerebral artery', 'Anterior spinal artery', 'Left anterior inferior cerebellar artery'], ans: 0,
      why: 'This is the left lateral medullary (Wallenberg) syndrome. Hoarseness and dysphagia from the nucleus ambiguus place it in the medulla, and normal power shows the pyramid is spared.' },
    { q: 'The facial colliculus is produced by:', opts: ['The facial motor nucleus', 'The vestibular nuclei', 'The hypoglossal nucleus', 'Fibres of the facial nerve winding round the abducens nucleus'], ans: 3,
      why: 'The internal genu of the facial nerve arches over the abducens nucleus beneath the floor of the fourth ventricle in the lower pons.' },
    { q: 'Proprioceptive impulses from the muscles of mastication have their primary sensory cell bodies in the:', opts: ['Trigeminal ganglion', 'Mesencephalic nucleus of V', 'Principal sensory nucleus of V', 'Spinal nucleus of V'], ans: 1,
      why: 'The mesencephalic nucleus is the only site in the CNS that houses first-order sensory neurons. Other trigeminal sensory cell bodies are in the trigeminal ganglion.' },
    { q: 'A patient has left-sided hemiplegia and deviation of the protruded tongue to the right, with wasting of the right half of the tongue. The lesion is in the:', opts: ['Left internal capsule', 'Right lateral medulla', 'Right medial medulla', 'Left ventral pons'], ans: 2,
      why: 'Medial medullary syndrome: the right hypoglossal nerve (lower motor neuron, tongue deviates to the lesion) and the right pyramid above its decussation (left hemiplegia).' },
    { q: 'All of the following nuclei belong to the general somatic efferent column EXCEPT:', opts: ['Abducens nucleus', 'Hypoglossal nucleus', 'Trochlear nucleus', 'Nucleus ambiguus'], ans: 3,
      why: 'Nucleus ambiguus is special visceral (branchial) efferent, supplying pharyngeal arch muscles. III, IV, VI and XII form the somatic efferent column.' },
    { q: 'Which structure is seen in a section of the midbrain at the level of the inferior colliculus?', opts: ['Trochlear nucleus', 'Red nucleus', 'Oculomotor nucleus', 'Abducens nucleus'], ans: 0,
      why: 'The trochlear nucleus and the decussation of the superior cerebellar peduncles mark the inferior collicular level. The oculomotor and red nuclei belong to the superior collicular level.' },
    { q: 'A young woman has failure of adduction of the right eye on looking to the left, with nystagmus of the left eye. Convergence is normal. The lesion is in the:', opts: ['Right oculomotor nerve', 'Right medial longitudinal fasciculus', 'Left abducens nucleus', 'Left medial longitudinal fasciculus'], ans: 1,
      why: 'Internuclear ophthalmoplegia is named by the eye that fails to adduct. Preserved convergence shows the medial rectus and its nerve are intact.' },
    { q: 'The parasympathetic secretomotor fibres to the parotid gland arise from the:', opts: ['Superior salivatory nucleus', 'Dorsal nucleus of vagus', 'Inferior salivatory nucleus', 'Edinger-Westphal nucleus'], ans: 2,
      why: 'Inferior salivatory nucleus, via IX, the tympanic and lesser petrosal nerves, to the otic ganglion. The superior salivatory nucleus serves the submandibular and sublingual glands through VII.' },
    { q: 'In the pupillary light reflex, fibres from the optic tract relay first in the:', opts: ['Lateral geniculate body', 'Superior colliculus', 'Edinger-Westphal nucleus', 'Pretectal nucleus'], ans: 3,
      why: 'Pupillary fibres leave the tract before the lateral geniculate body and end in the pretectal nucleus, which then projects to both Edinger-Westphal nuclei.' },
    { q: 'A patient is fully conscious but can communicate only by blinking and moving the eyes up and down. All four limbs and the face are paralysed. The lesion is in the:', opts: ['Ventral pons on both sides', 'Midbrain tegmentum', 'Lateral medulla on both sides', 'Both internal capsules'], ans: 0,
      why: 'Locked-in syndrome follows basilar artery occlusion with infarction of the basis pontis. Corticospinal and corticonuclear fibres are cut, but the midbrain vertical gaze centre and the reticular formation survive.' },
    { q: 'Which of the following is NOT a content of the interpeduncular fossa?', opts: ['Mammillary bodies', 'Trochlear nerve', 'Posterior perforated substance', 'Tuber cinereum'], ans: 1,
      why: 'The oculomotor nerve, not the trochlear, lies in the fossa. The trochlear nerve emerges dorsally and winds round the lateral side of the crus.' },
    { q: 'The area postrema is located in the:', opts: ['Roof of the third ventricle', 'Floor of the fourth ventricle near the facial colliculus', 'Lower part of the floor of the fourth ventricle near the obex', 'Interpeduncular fossa'], ans: 2,
      why: 'It is a circumventricular organ at the caudal end of the rhomboid fossa, lacking a blood-brain barrier, and serves as the chemoreceptor trigger zone.' },
    { q: 'A lesion in the ventral pons produces right lateral rectus palsy, right lower motor neuron facial palsy and left hemiplegia. This is:', opts: ['Weber syndrome', 'Benedikt syndrome', 'Wallenberg syndrome', 'Millard-Gubler syndrome'], ans: 3,
      why: 'Millard-Gubler syndrome involves the emerging fibres of VI and VII with the corticospinal tract in the basis pontis. Weber and Benedikt involve the third nerve in the midbrain.' }
  ]
});
