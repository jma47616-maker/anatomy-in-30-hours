ANAT.lesson({
  id: 'h07',
  hour: 7,
  module: 'neuro',
  title: 'Cerebellum, thalamus, basal ganglia and internal capsule',
  hook: 'Four deep structures run the show from backstage: one smooths movement, one sorts the mail, one decides go or stop, and one is the corridor where a single small bleed paralyses half the body.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>The cortex is the boss who gives orders, but the boss has a back office. The <b>cerebellum</b> is the quality checker: it compares what you meant to do with what your limbs are doing and corrects the error within milliseconds. It never starts a movement, it only smooths it.</p>
<p>The <b>thalamus</b> is the reception desk. Almost every message going up to the cortex must stop there and be sent to the right department. The <b>basal ganglia</b> are the gatekeepers that decide which movement is allowed through and which is held back. And the <b>internal capsule</b> is the one narrow corridor where all the wires to and from the cortex are squeezed between these grey masses. Block that corridor with a tiny bleed and the whole opposite side of the body goes quiet.</p>` },

    { t: 'table', title: 'Three cerebellums in one',
      head: ['Functional part', 'Anatomy', 'Main input', 'Deep nucleus', 'Job'],
      rows: [
        ['Vestibulocerebellum (archicerebellum)', 'Flocculonodular lobe', 'Vestibular nuclei and nerve', 'Fastigial, and direct to vestibular nuclei', 'Balance and eye movements'],
        ['Spinocerebellum (paleocerebellum)', 'Vermis and paravermal zone', 'Spinocerebellar tracts', 'Fastigial (vermis), globose and emboliform (paravermal)', 'Posture, tone, gait, ongoing limb movement'],
        ['Cerebrocerebellum (neocerebellum)', 'Lateral hemispheres', 'Cortex via pontine nuclei', 'Dentate', 'Planning and timing of skilled movement']
      ] },

    { t: 'mnemonic', title: 'Deep nuclei, lateral to medial',
      text: "Don't Eat Greasy Food",
      expand: `<p><b>D</b>entate, <b>E</b>mboliform, <b>G</b>lobose, <b>F</b>astigial, from <mark>lateral to medial</mark>.</p>
<ul><li>Dentate is the largest and the most lateral, shaped like a crumpled bag, and serves the hemisphere.</li>
<li>Emboliform and globose together are the <b>interposed nucleus</b>, serving the paravermal zone.</li>
<li>Fastigial is next to the midline in the roof of the fourth ventricle, serving the vermis and flocculonodular lobe.</li></ul>` },

    { t: 'fig', title: 'The cerebellar cortex circuit',
      svg: `<svg viewBox="0 0 720 520">
<text x="18" y="26" class="t-h">Cerebellar cortex: three layers, five cells, two inputs</text>
<rect x="10" y="50" width="700" height="140" class="f-a k-none"/><text x="18" y="66" class="t-s t-soft">MOLECULAR LAYER</text>
<rect x="10" y="190" width="700" height="50" class="f-b k-none"/><text x="18" y="206" class="t-s t-soft">PURKINJE LAYER</text>
<rect x="10" y="240" width="700" height="100" class="f-d k-none"/><text x="18" y="256" class="t-s t-soft">GRANULAR LAYER</text>
<rect x="10" y="340" width="700" height="100" class="f-white k-soft w1"/><text x="18" y="356" class="t-s t-soft">WHITE MATTER</text>
<g data-hs="gran"><circle cx="198" cy="290" r="8" class="f-D k-ink w1"/><circle cx="222" cy="300" r="8" class="f-D k-ink w1"/><circle cx="206" cy="272" r="8" class="f-D k-ink w1"/><path d="M206,264 L206,120 M120,120 L560,120" class="f-none k-D w3 rnd"/><text x="130" y="112" class="lbl">Parallel fibre</text><text x="150" y="328" class="lbl">Granule cell (glutamate)</text></g>
<g data-hs="purk"><path d="M360,192 L360,70 M360,150 L320,80 M360,150 L400,80 M360,172 L290,104 M360,172 L430,104" class="f-none k-C w3 rnd"/><ellipse cx="360" cy="215" rx="18" ry="24" class="f-C k-ink w2"/><path d="M360,239 L360,444" class="f-none k-C w4 rnd"/><text x="335" y="221" text-anchor="end" class="lbl">Purkinje cell</text><text x="368" y="386" class="lbl t-s">GABA, inhibitory: the only output</text></g>
<g data-hs="mossy"><path d="M120,505 L120,360 C120,320 170,300 190,293" class="f-none k-B w4 rnd"/><path d="M120,466 L336,466" class="f-none k-B w3 rnd"/><text x="130" y="386" class="lbl">Mossy fibre</text><text x="130" y="401" class="lbl t-s">spinal cord, pons, vestibular</text></g>
<g data-hs="climb"><path d="M600,505 L600,300 C600,250 420,246 384,222 C398,180 370,130 378,84" class="f-none k-A w4 rnd"/><text x="610" y="386" class="lbl">Climbing fibre</text><text x="610" y="401" class="lbl t-s">inferior olive</text></g>
<g data-hs="golgi"><circle cx="480" cy="290" r="12" class="f-E k-ink w1"/><text x="498" y="294" class="lbl">Golgi cell</text></g>
<g data-hs="basket"><circle cx="500" cy="170" r="9" class="f-E k-ink w1"/><path d="M491,172 C450,185 405,198 378,210" class="f-none k-E w2 rnd"/><text x="514" y="174" class="lbl">Basket cell</text></g>
<g data-hs="stell"><circle cx="560" cy="85" r="8" class="f-E k-ink w1"/><path d="M552,88 C505,95 465,98 428,102" class="f-none k-E w2 rnd"/><text x="573" y="89" class="lbl">Stellate cell</text></g>
<g data-hs="deep"><circle cx="360" cy="468" r="22" class="f-grey k-ink w2"/><text x="392" y="466" class="lbl">Deep nucleus</text><text x="392" y="481" class="lbl t-s">sends the final answer out</text></g>
</svg>`,
      hotspots: [
        { id: 'purk', label: 'Purkinje cell', text: 'One row of large flask-shaped cells with a flat fan of dendrites in the molecular layer. Its axon is the only fibre that leaves the cerebellar cortex, and it is inhibitory (GABA). It ends on the deep nuclei, and from the flocculonodular lobe directly on the vestibular nuclei.' },
        { id: 'gran', label: 'Granule cell and parallel fibre', text: 'The only excitatory cell of the cortex (glutamate), and the most numerous neuron in the brain. Its axon climbs to the molecular layer and splits like a T into a parallel fibre that strings through thousands of Purkinje dendrites.' },
        { id: 'mossy', label: 'Mossy fibre', text: 'Every input except the olive: spinocerebellar, pontocerebellar, vestibulocerebellar. Mossy fibres end on granule cells in glomeruli, so they reach Purkinje cells indirectly. They also send a branch to the deep nuclei.' },
        { id: 'climb', label: 'Climbing fibre', text: 'Comes only from the opposite inferior olivary nucleus through the inferior peduncle. One fibre wraps one Purkinje cell and excites it powerfully. Thought to carry the error signal for motor learning.' },
        { id: 'golgi', label: 'Golgi cell', text: 'Inhibitory interneuron of the granular layer. It damps the granule cells inside the glomerulus, limiting how long a mossy fibre signal lasts.' },
        { id: 'basket', label: 'Basket cell', text: 'Inhibitory interneuron in the deep molecular layer. Its axon forms a basket round the Purkinje cell body.' },
        { id: 'stell', label: 'Stellate cell', text: 'Inhibitory interneuron in the outer molecular layer, ending on Purkinje dendrites. So four of the five cell types are inhibitory.' },
        { id: 'deep', label: 'Deep cerebellar nucleus', text: 'Excited by branches of mossy and climbing fibres and inhibited by Purkinje cells. The balance of the two is the output of the cerebellum, sent to the red nucleus, thalamus, vestibular nuclei and reticular formation.' }
      ],
      caption: 'Schematic slice through a folium with the surface at the top. Notice that both inputs are excitatory and the single output of the cortex is inhibitory.' },

    { t: 'photo', title: 'Purkinje cells under the microscope',
      file: 'Cerebellum Cross Section Purkinje Cells (42040995732).jpg',
      caption: `Cerebellar cortex stained with luxol fast blue and cresyl violet. Find the single row of <b>large pear-shaped Purkinje cell bodies</b> lying exactly at the border between the pale molecular layer and the densely packed, dark <b>granular layer</b>. Three layers, with the giant cells in the middle one, is the spot diagnosis for cerebellum.`,
      credit: 'Berkshire Community College Bioscience Image Library, CC0',
      alt: 'Light micrograph of cerebellar cortex showing molecular layer, a row of Purkinje cells and the granular layer' },

    { t: 'table', title: 'Three peduncles and what they carry',
      head: ['Peduncle', 'Connects to', 'Afferent fibres', 'Efferent fibres'],
      rows: [
        ['Inferior (restiform body)', 'Medulla', 'Posterior spinocerebellar, cuneocerebellar, olivocerebellar, vestibulocerebellar, reticulocerebellar', 'Cerebellovestibular, cerebelloreticular'],
        ['Middle (brachium pontis)', 'Pons', 'Pontocerebellar only, from the opposite pontine nuclei. The largest peduncle', 'None'],
        ['Superior (brachium conjunctivum)', 'Midbrain', 'Anterior spinocerebellar, tectocerebellar', 'Dentato-rubro-thalamic: the main outflow, crossing in the lower midbrain']
      ] },

    { t: 'facts', title: 'Cerebellar one-liners',
      items: [
        'Lobes: the <b>primary fissure</b> separates anterior from posterior lobe, and the <b>posterolateral fissure</b> cuts off the flocculonodular lobe.',
        'Cortex layers from outside in: <b>molecular, Purkinje, granular</b>. Cells: stellate and basket (molecular), Purkinje, granule and Golgi (granular).',
        '<mark>Purkinje cells are the only output of the cortex and are inhibitory (GABA)</mark>. <mark>Granule cells are the only excitatory cells (glutamate)</mark>.',
        '<b>Climbing fibres</b> come from the inferior olive. <b>Mossy fibres</b> are everything else and act through granule cells.',
        'The middle peduncle is purely afferent. The superior peduncle is mainly efferent. The inferior peduncle is mainly afferent.',
        'Each cerebellar hemisphere controls its <mark>own side of the body</mark>. The outflow crosses in the decussation of the superior peduncles, and the corticospinal tract crosses back in the pyramids.',
        'Arteries: <b>superior cerebellar</b> (basilar) to the superior surface and most deep nuclei; <b>anterior inferior cerebellar</b> (basilar) to the front of the inferior surface and flocculus; <b>posterior inferior cerebellar</b> (vertebral) to the back of the inferior surface and inferior vermis.',
        'The tonsils of the cerebellum lie beside the foramen magnum. When intracranial pressure is high they can herniate through it and compress the medulla.'
      ] },

    { t: 'clinical', title: 'Signs of a cerebellar lesion',
      items: [
        { h: 'Hemisphere (neocerebellar) syndrome', p: 'Signs are on the same side as the lesion: intention tremor, past pointing (dysmetria), dysdiadochokinesia, rebound, hypotonia with pendular knee jerk, scanning speech and nystagmus. There is no paralysis and no sensory loss.' },
        { h: 'Vermis (midline) syndrome', p: 'Truncal ataxia: the patient sways when sitting or standing and walks on a wide base, while the limbs test almost normally on the bed. Medulloblastoma of the vermis in a child is the classical cause.' },
        { h: 'Anterior lobe syndrome', p: 'Chronic alcohol damages the anterior vermis and anterior lobe, giving a broad-based gait with ataxia mainly of the legs.' },
        { h: 'Flocculonodular syndrome', p: 'Loss of balance with a tendency to fall, and nystagmus, because the vestibular connections are lost.' }
      ] },

    { t: 'fig', title: 'Thalamus: the reception desk',
      svg: `<svg viewBox="0 0 720 440">
<text x="14" y="26" class="t-h">Right thalamus from above: who sits at which desk</text>
<text x="14" y="252" class="t-s t-soft">ANTERIOR</text><text x="596" y="120" class="t-s t-soft">medial is up,</text><text x="596" y="134" class="t-s t-soft">lateral is down</text>
<ellipse cx="330" cy="220" rx="250" ry="130" class="f-bone k-ink w2"/>
<path d="M118,160 L178,214 L470,214 M178,214 L118,276" class="f-none k-ink w4 rnd"/>
<g data-hs="ant"><ellipse cx="122" cy="218" rx="34" ry="34" class="f-C k-ink w1"/><text x="122" y="222" text-anchor="middle" class="lbl t-s t-b">Anterior</text><text x="14" y="98" class="lbl t-s">Papez circuit: mammillary</text><text x="14" y="112" class="lbl t-s">body in, cingulate out</text></g>
<g data-hs="dm"><rect x="200" y="122" width="230" height="84" rx="30" class="f-E k-ink w1"/><text x="315" y="169" text-anchor="middle" class="lbl t-b">DM</text><text x="240" y="76" class="lbl t-s">DM: to and from prefrontal cortex</text></g>
<g data-hs="ld"><rect x="200" y="222" width="100" height="38" rx="6" class="f-e k-ink w1"/><rect x="305" y="222" width="125" height="38" rx="6" class="f-e k-ink w1"/><text x="250" y="246" text-anchor="middle" class="lbl t-s t-b">LD</text><text x="367" y="246" text-anchor="middle" class="lbl t-s t-b">LP</text></g>
<g data-hs="va"><rect x="182" y="265" width="64" height="55" rx="6" class="f-A k-ink w1"/><text x="214" y="297" text-anchor="middle" class="lbl t-b">VA</text><text x="14" y="374" class="lbl t-s">VA: basal ganglia in, premotor cortex out</text></g>
<g data-hs="vl"><rect x="250" y="265" width="85" height="55" rx="6" class="f-a k-ink w1"/><text x="292" y="297" text-anchor="middle" class="lbl t-b">VL</text><text x="14" y="391" class="lbl t-s">VL: cerebellum (dentate) in, area 4 out</text></g>
<g data-hs="vpm"><rect x="340" y="265" width="95" height="28" rx="6" class="f-B k-ink w1"/><text x="387" y="284" text-anchor="middle" class="lbl t-s t-b">VPM</text><text x="14" y="408" class="lbl t-s">VPM: face (trigeminal) and taste in</text></g>
<g data-hs="vpl"><rect x="340" y="296" width="95" height="28" rx="6" class="f-b k-ink w1"/><text x="387" y="315" text-anchor="middle" class="lbl t-s t-b">VPL</text><text x="14" y="425" class="lbl t-s">VPL: body (lemniscus, spinothalamic) in, areas 3, 1, 2 out</text></g>
<g data-hs="pulv"><ellipse cx="505" cy="215" rx="68" ry="84" class="f-d k-ink w1"/><text x="505" y="213" text-anchor="middle" class="lbl t-b">Pulvinar</text><text x="505" y="230" text-anchor="middle" class="lbl t-s">visual attention</text></g>
<g data-hs="lgb"><ellipse cx="548" cy="336" rx="28" ry="17" class="f-D k-ink w1"/><line x1="576" y1="336" x2="592" y2="336" class="lead"/><text x="596" y="334" class="lbl t-s">LGB: vision,</text><text x="596" y="348" class="lbl t-s">area 17</text></g>
<g data-hs="mgb"><ellipse cx="478" cy="356" rx="26" ry="16" class="f-vein k-ink w1"/><line x1="500" y1="364" x2="592" y2="384" class="lead"/><text x="596" y="384" class="lbl t-s">MGB: hearing,</text><text x="596" y="398" class="lbl t-s">areas 41, 42</text></g>
</svg>`,
      hotspots: [
        { id: 'ant', label: 'Anterior nucleus', text: 'Sits in the fork of the internal medullary lamina. Receives the mammillothalamic tract and projects to the cingulate gyrus. It is a station on the Papez circuit for memory and emotion.' },
        { id: 'dm', label: 'Dorsomedial (mediodorsal) nucleus', text: 'Medial to the lamina. Linked both ways with the prefrontal cortex and receives from the amygdala and hypothalamus. Damaged in Wernicke-Korsakoff syndrome, with memory loss.' },
        { id: 'ld', label: 'Lateral dorsal and lateral posterior nuclei', text: 'Dorsal tier of the lateral group. LD joins the limbic circuit and projects to the cingulate gyrus. LP works with the pulvinar and the parietal association cortex.' },
        { id: 'va', label: 'Ventral anterior nucleus', text: 'Motor relay. Input mainly from the globus pallidus and substantia nigra, output to the premotor and supplementary motor cortex (area 6).' },
        { id: 'vl', label: 'Ventral lateral nucleus', text: 'Motor relay. Input from the opposite dentate nucleus through the superior cerebellar peduncle, and from the globus pallidus. Output to the primary motor cortex (area 4).' },
        { id: 'vpm', label: 'Ventral posteromedial nucleus', text: 'Sensation from the face through the trigeminothalamic tracts, and taste from the nucleus solitarius. Output to the face area of the postcentral gyrus and the taste cortex. M for mouth.' },
        { id: 'vpl', label: 'Ventral posterolateral nucleus', text: 'Receives the medial lemniscus and spinothalamic tracts from the opposite half of the body. Output through the posterior limb of the internal capsule to areas 3, 1 and 2. L for limbs.' },
        { id: 'pulv', label: 'Pulvinar', text: 'The largest thalamic nucleus, forming the posterior end. Connected with the parieto-occipito-temporal association cortex and the superior colliculus. Concerned with visual attention.' },
        { id: 'lgb', label: 'Lateral geniculate body', text: 'Receives the optic tract, has six layers, and sends the optic radiation through the retrolentiform part of the internal capsule to area 17. Lateral for light.' },
        { id: 'mgb', label: 'Medial geniculate body', text: 'Receives the inferior colliculus through the inferior brachium and sends the auditory radiation through the sublentiform part of the internal capsule to areas 41 and 42. Medial for music.' }
      ],
      caption: 'Schematic map of the right thalamus seen from above, with the Y-shaped internal medullary lamina. Notice that the ventral tier runs motor in front (VA, VL) to sensory behind (VPL, VPM).' },

    { t: 'table', title: 'Thalamic nuclei: input and output',
      head: ['Nucleus', 'Input from', 'Output to', 'Function'],
      rows: [
        ['VA', 'Globus pallidus, substantia nigra', 'Premotor cortex, area 6', 'Motor planning'],
        ['VL', 'Dentate nucleus, globus pallidus', 'Motor cortex, area 4', 'Motor coordination'],
        ['VPL', 'Medial lemniscus, spinothalamic tract', 'Areas 3, 1, 2', 'Body sensation'],
        ['VPM', 'Trigeminal lemniscus, taste fibres', 'Areas 3, 1, 2 and taste cortex', 'Face sensation, taste'],
        ['LGB', 'Optic tract', 'Area 17', 'Vision'],
        ['MGB', 'Inferior colliculus', 'Areas 41, 42', 'Hearing'],
        ['Anterior', 'Mammillary body', 'Cingulate gyrus', 'Memory, emotion'],
        ['Dorsomedial', 'Amygdala, hypothalamus', 'Prefrontal cortex', 'Mood, judgement, memory'],
        ['Intralaminar, reticular', 'Reticular formation', 'Wide cortex, other thalamic nuclei', 'Arousal, gating']
      ] },

    { t: 'table', title: 'Hypothalamic nuclei and their jobs',
      head: ['Nucleus', 'Function', 'If destroyed'],
      rows: [
        ['Supraoptic', 'Makes ADH (mainly)', 'Diabetes insipidus'],
        ['Paraventricular', 'Makes oxytocin (mainly)', 'Reduced oxytocin, also some ADH loss'],
        ['Suprachiasmatic', 'Circadian clock, input from retina', 'Loss of day and night rhythm'],
        ['Ventromedial', 'Satiety centre', 'Overeating and obesity'],
        ['Lateral', 'Hunger (feeding) centre', 'Refusal to eat, wasting'],
        ['Anterior and preoptic', 'Heat loss (cooling), parasympathetic', 'Hyperthermia'],
        ['Posterior', 'Heat conservation and production, sympathetic', 'Cannot keep warm, poikilothermia'],
        ['Arcuate', 'Releasing hormones, dopamine to the portal system', 'Pituitary hormone disturbance'],
        ['Mammillary', 'Memory relay on the Papez circuit', 'Amnesia (Korsakoff)']
      ] },

    { t: 'facts', title: 'Rest of the diencephalon',
      items: [
        'ADH and oxytocin travel down the hypothalamo-hypophyseal tract in axons to the <b>posterior pituitary</b>. Releasing hormones reach the anterior pituitary by the portal veins.',
        '<b>Epithalamus</b>: pineal gland, habenular nuclei, habenular commissure, posterior commissure and stria medullaris thalami.',
        'The <b>pineal gland</b> secretes melatonin, has no blood-brain barrier, and calcifies in adults (brain sand), making a useful midline marker on a skull film.',
        '<b>Metathalamus</b> is the two geniculate bodies. <b>Subthalamus</b> holds the subthalamic nucleus and zona incerta, between thalamus and midbrain.',
        'The thalamic <b>reticular nucleus</b> is the only thalamic nucleus that does not project to the cortex. It is GABAergic and gates the others.',
        '<mark>Thalamic syndrome (Dejerine-Roussy)</mark>: infarct of the VPL region from the thalamogeniculate branches of the posterior cerebral artery. Opposite hemianaesthesia, followed by severe burning spontaneous pain and overreaction to touch.',
        'Mnemonic for temperature: <b>A</b>nterior for <b>A</b>ir conditioning (cooling), posterior for heating.'
      ] },

    { t: 'fig', title: 'Basal ganglia: the gatekeepers',
      svg: `<svg viewBox="0 0 720 440">
<text x="10" y="22" class="t-h">Coronal section through the basal ganglia</text>
<line x1="60" y1="34" x2="60" y2="400" class="f-none k-soft w1 dash"/>
<path d="M60,44 C150,34 250,44 330,76" class="f-none k-soft w12 rnd"/><text x="338" y="84" class="t-s t-soft">corpus callosum</text>
<path d="M65,95 C90,60 170,55 202,80 C170,92 110,100 65,110 Z" class="f-csf k-ink w1"/>
<rect x="53" y="150" width="14" height="120" rx="6" class="f-csf k-ink w1"/>
<ellipse cx="140" cy="190" rx="62" ry="55" class="f-b k-ink w2"/><text x="140" y="194" text-anchor="middle">Thalamus</text>
<path d="M402,125 C410,180 395,240 360,280" class="f-none k-ink w3 rnd"/>
<path d="M430,100 C445,170 435,250 400,300" class="f-none k-soft w8 rnd"/><text x="425" y="322" text-anchor="middle" class="t-s t-soft">insula</text>
<g data-hs="caud"><ellipse cx="208" cy="100" rx="22" ry="16" class="f-C k-ink w2"/><text x="238" y="92" class="lbl t-s t-b">Caudate</text></g>
<g data-hs="ic"><path d="M225,115 L260,115 L210,330 L178,330 Z" class="f-white k-ink w2"/><line x1="196" y1="330" x2="214" y2="372" class="lead"/><text x="200" y="388" class="lbl">Internal capsule</text></g>
<g data-hs="gp"><path d="M265,120 L296,123 L256,294 L240,310 Z" class="f-D k-ink w2"/><path d="M296,123 L328,126 L298,254 L256,294 Z" class="f-d k-ink w2"/><text x="266" y="112" class="lbl t-s t-b">GPi</text><text x="298" y="112" class="lbl t-s t-b">GPe</text></g>
<g data-hs="put"><path d="M328,126 L380,130 L385,170 L298,254 Z" class="f-C k-ink w2"/><text x="334" y="112" class="lbl t-s t-b">Putamen</text></g>
<g data-hs="stn"><ellipse cx="162" cy="275" rx="26" ry="11" transform="rotate(-20 162 275)" class="f-A k-ink w2"/><line x1="142" y1="284" x2="92" y2="372" class="lead"/><text x="10" y="388" class="lbl">Subthalamic nucleus</text></g>
<g data-hs="sn"><ellipse cx="155" cy="322" rx="36" ry="10" transform="rotate(-20 155 322)" class="f-ink k-ink w1"/><line x1="150" y1="334" x2="150" y2="404" class="lead"/><text x="95" y="420" class="lbl">Substantia nigra</text></g>
<text x="500" y="26" class="t-s t-b">Two loops through the same gate</text>
<rect x="500" y="36" width="190" height="28" rx="6" class="f-a k-ink w1"/><text x="595" y="55" text-anchor="middle">Cortex</text>
<line x1="595" y1="64" x2="595" y2="96" class="f-none k-ink w3"/>
<rect x="500" y="96" width="190" height="28" rx="6" class="f-C k-ink w1"/><text x="595" y="115" text-anchor="middle">Striatum</text>
<rect x="480" y="300" width="120" height="28" rx="6" class="f-D k-ink w1"/><text x="540" y="319" text-anchor="middle">GPi and SNr</text>
<line x1="540" y1="328" x2="540" y2="362" class="f-none k-ink w4"/><text x="548" y="350" class="t-s">inhibits (GABA)</text>
<rect x="480" y="362" width="120" height="28" rx="6" class="f-b k-ink w1"/><text x="540" y="381" text-anchor="middle">Thalamus</text>
<text x="480" y="412" class="t-s t-soft">thalamus then excites motor cortex</text>
<g data-hs="direct"><path d="M512,124 L512,300" class="f-none k-D w6 rnd"/><text x="522" y="250" class="lbl t-b">Direct: GO</text></g>
<g data-hs="indirect"><path d="M675,124 L675,150 M675,178 L675,222 M640,240 L588,300" class="f-none k-C w4 rnd"/><rect x="640" y="150" width="70" height="28" rx="6" class="f-d k-ink w1"/><text x="675" y="169" text-anchor="middle">GPe</text><rect x="640" y="222" width="70" height="28" rx="6" class="f-A k-ink w1"/><text x="675" y="241" text-anchor="middle">STN</text><text x="708" y="276" text-anchor="end" class="lbl t-b">Indirect:</text><text x="708" y="292" text-anchor="end" class="lbl t-b">STOP</text></g>
<g data-hs="dopa"><rect x="530" y="150" width="90" height="44" rx="6" class="f-ink k-ink w1"/><text x="575" y="168" text-anchor="middle" class="lbl t-inv">SNc</text><text x="575" y="184" text-anchor="middle" class="lbl t-s t-inv">dopamine</text><line x1="575" y1="150" x2="575" y2="124" class="f-none k-A w4"/></g>
</svg>`,
      hotspots: [
        { id: 'caud', label: 'Caudate nucleus', text: 'C-shaped nucleus hugging the lateral ventricle. Caudate plus putamen make the striatum, the input station of the basal ganglia. The head of the caudate wastes in Huntington disease, so the frontal horn looks ballooned.' },
        { id: 'put', label: 'Putamen', text: 'The outer, larger part of the lentiform nucleus. With the caudate it forms the striatum. It is the commonest site of hypertensive brain haemorrhage and is damaged in Wilson disease.' },
        { id: 'gp', label: 'Globus pallidus (external and internal segments)', text: 'The inner, paler part of the lentiform nucleus. The internal segment is the main output station, sending inhibitory fibres to the thalamus. It undergoes necrosis on both sides in carbon monoxide poisoning.' },
        { id: 'ic', label: 'Internal capsule', text: 'In coronal section it runs obliquely between the thalamus and caudate medially and the lentiform nucleus laterally, continuing above as the corona radiata and below as the crus cerebri.' },
        { id: 'stn', label: 'Subthalamic nucleus', text: 'A small biconvex lens below the thalamus, medial to the internal capsule. It excites the internal pallidum. An infarct here causes wild flinging movements of the opposite limbs: hemiballismus.' },
        { id: 'sn', label: 'Substantia nigra', text: 'In the midbrain, below the subthalamic nucleus. Pars compacta supplies dopamine to the striatum. Pars reticulata is an output station like the internal pallidum. Loss of the pigmented compacta cells causes Parkinson disease.' },
        { id: 'direct', label: 'Direct pathway', text: 'Striatum inhibits the internal pallidum, so the pallidum stops inhibiting the thalamus. The thalamus is released and excites the motor cortex. Net effect: movement is helped.' },
        { id: 'indirect', label: 'Indirect pathway', text: 'Striatum inhibits the external pallidum, which releases the subthalamic nucleus, which excites the internal pallidum, which clamps the thalamus. Net effect: movement is suppressed.' },
        { id: 'dopa', label: 'Nigrostriatal dopamine', text: 'Dopamine excites the direct pathway through D1 receptors and inhibits the indirect pathway through D2 receptors. Both actions favour movement, so loss of dopamine makes the patient slow and stiff.' }
      ],
      caption: 'Left: schematic coronal section of one hemisphere, midline on the left. Right: the direct and indirect loops. Notice that the lentiform nucleus is two things glued together: putamen outside and globus pallidus inside.' },

    { t: 'table', title: 'Which nucleus, which movement disorder',
      head: ['Structure damaged', 'Result', 'Remember'],
      rows: [
        ['Substantia nigra (pars compacta)', 'Parkinsonism: resting tremor, rigidity, slowness', 'Dopamine lost'],
        ['Subthalamic nucleus', 'Contralateral hemiballismus', 'Usually a small infarct'],
        ['Caudate nucleus', 'Huntington chorea', 'Autosomal dominant, with dementia'],
        ['Lentiform nucleus (putamen)', 'Wilson disease', 'Copper, liver, Kayser-Fleischer ring'],
        ['Globus pallidus', 'Athetosis; necrosis in carbon monoxide poisoning', 'Slow writhing movements'],
        ['Striatum, after rheumatic fever', 'Sydenham chorea', 'Child, reversible']
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'Corpus striatum, striatum, lentiform nucleus: which nuclei does each name cover?',
      a: '<b>Striatum</b> (neostriatum) = caudate + putamen, joined by grey bridges across the anterior limb of the internal capsule. <b>Lentiform nucleus</b> = putamen + globus pallidus, a lens-shaped block lateral to the capsule. <b>Corpus striatum</b> = caudate + lentiform, that is all three. The globus pallidus alone is the paleostriatum.' },

    { t: 'fig', title: 'Internal capsule: the corridor',
      svg: `<svg viewBox="0 0 720 520">
<text x="14" y="26" class="t-h">Horizontal section, left hemisphere seen from above</text>
<text x="14" y="54" class="t-s t-soft">anterior is up</text>
<line x1="110" y1="40" x2="110" y2="500" class="f-none k-soft w1 dash"/><text x="104" y="300" text-anchor="end" class="t-s t-soft">midline</text>
<path d="M124,84 L124,210" class="f-none k-art w4 rnd"/><text x="130" y="214" class="t-s t-art">ACA</text>
<ellipse cx="225" cy="350" rx="72" ry="85" class="f-b k-ink w2"/><text x="225" y="354" text-anchor="middle">Thalamus</text>
<g data-hs="caud"><ellipse cx="250" cy="130" rx="55" ry="60" class="f-C k-ink w2"/><text x="250" y="130" text-anchor="middle" class="lbl">Caudate</text><text x="250" y="146" text-anchor="middle" class="lbl t-s">head</text></g>
<g data-hs="lent"><path d="M372,161 L425,105 C470,180 475,300 440,372 L378,313 Z" class="f-c k-ink w2"/><path d="M300,238 L372,161 L378,313 Z" class="f-d k-ink w2"/><text x="424" y="226" text-anchor="middle" class="lbl">Putamen</text><text x="350" y="242" text-anchor="middle" class="lbl">GP</text></g>
<g data-hs="ant"><path d="M311,226 L425,105 L395,85 L270,226 Z" class="f-A k-ink w2"/><line x1="414" y1="98" x2="516" y2="80" class="lead"/><text x="520" y="84" class="lbl">Anterior limb</text></g>
<g data-hs="genu"><path d="M311,226 L300,238 L314,251 L270,252 L258,240 L270,226 Z" class="f-art k-ink w2"/><text x="285" y="243" text-anchor="middle" class="t-s t-b t-inv">F</text><line x1="240" y1="241" x2="258" y2="241" class="lead"/><text x="236" y="246" text-anchor="end" class="lbl">Genu</text></g>
<g data-hs="post"><path d="M314,251 L440,372 L415,400 L270,252 Z" class="f-B k-ink w2"/><text x="319" y="282" text-anchor="middle" class="t-s t-b t-inv">UL</text><text x="346" y="309" text-anchor="middle" class="t-s t-b t-inv">T</text><text x="373" y="336" text-anchor="middle" class="t-s t-b t-inv">LL</text><text x="406" y="370" text-anchor="middle" class="t-s t-b t-inv">S</text><line x1="304" y1="456" x2="400" y2="386" class="lead"/><text x="300" y="464" text-anchor="end" class="lbl">Posterior limb</text></g>
<g data-hs="retro"><path d="M440,372 L415,400 L470,470 L500,440 Z" class="f-D k-ink w2"/><line x1="492" y1="448" x2="516" y2="450" class="lead"/><text x="520" y="452" class="lbl">Retrolentiform part</text><text x="520" y="467" class="lbl t-s">optic radiation</text></g>
<g data-hs="sub"><ellipse cx="440" cy="335" rx="26" ry="16" class="f-E k-E w2 dash o50"/><line x1="466" y1="338" x2="516" y2="372" class="lead"/><text x="520" y="376" class="lbl">Sublentiform part</text><text x="520" y="391" class="lbl t-s">auditory radiation, below</text></g>
<g data-hs="heub"><path d="M124,120 C180,58 300,48 384,104" class="f-none k-art w3 rnd"/><text x="150" y="50" class="lbl t-art">Recurrent artery of Heubner</text></g>
<g data-hs="charcot"><path d="M640,292 L492,292" class="f-none k-art w4 rnd"/><path d="M500,292 C460,288 420,280 352,284" class="f-none k-art w3 rnd"/><text x="520" y="282" class="lbl t-art">Lenticulostriate (MCA)</text><text x="520" y="310" class="lbl t-s t-art">Charcot's artery</text></g>
<g data-hs="achor"><path d="M352,502 C385,485 412,450 424,394" class="f-none k-art w3 rnd"/><text x="170" y="510" class="lbl t-art">Anterior choroidal artery</text></g>
</svg>`,
      hotspots: [
        { id: 'caud', label: 'Head of caudate nucleus', text: 'Forms the medial wall of the anterior limb. The thalamus forms the medial wall of the posterior limb. The lentiform nucleus is lateral to both limbs.' },
        { id: 'lent', label: 'Lentiform nucleus', text: 'Putamen laterally and globus pallidus medially. Its apex points at the genu. The parts of the capsule behind and below it are named from it: retrolentiform and sublentiform.' },
        { id: 'ant', label: 'Anterior limb', text: 'Between the head of the caudate and the lentiform nucleus. Carries frontopontine fibres and the anterior thalamic radiation (thalamus to prefrontal and cingulate cortex).' },
        { id: 'genu', label: 'Genu', text: 'The bend, pointing medially. Carries corticonuclear (corticobulbar) fibres to the cranial nerve motor nuclei. A lesion gives contralateral weakness of the lower face and tongue.' },
        { id: 'post', label: 'Posterior limb', text: 'Between the thalamus and the lentiform nucleus. Corticospinal fibres lie in its anterior two thirds, arranged arm, trunk, leg from front to back. Behind them runs the superior thalamic radiation carrying body sensation to areas 3, 1, 2.' },
        { id: 'retro', label: 'Retrolentiform part', text: 'Behind the lentiform nucleus. Carries the optic radiation from the lateral geniculate body to the visual cortex. A lesion gives contralateral homonymous hemianopia.' },
        { id: 'sub', label: 'Sublentiform part', text: 'Below the lentiform nucleus, so not seen in this plane. Carries the auditory radiation from the medial geniculate body to the superior temporal gyrus, and temporopontine fibres.' },
        { id: 'heub', label: 'Recurrent artery of Heubner', text: 'A branch of the anterior cerebral artery. Supplies the lower part of the anterior limb and the head of the caudate. Occlusion gives weakness of the opposite face and arm.' },
        { id: 'charcot', label: 'Lenticulostriate arteries (Charcot\'s artery)', text: 'Thin end-arteries from the middle cerebral artery, supplying the lentiform nucleus and the upper parts of both limbs and the genu. They rupture in hypertension: Charcot\'s artery of cerebral haemorrhage.' },
        { id: 'achor', label: 'Anterior choroidal artery', text: 'A branch of the internal carotid artery. Supplies the lower part of the posterior limb and the retrolentiform and sublentiform parts. Occlusion gives hemiplegia, hemianaesthesia and hemianopia of the opposite side.' }
      ],
      caption: 'Horizontal section through the left internal capsule, anterior at the top and lateral on the right. Notice the V shape with its point (the genu) aimed at the midline.' },

    { t: 'table', title: 'Internal capsule: part by part',
      head: ['Part', 'Lies between', 'Main fibres', 'Artery'],
      rows: [
        ['Anterior limb', 'Caudate head and lentiform', 'Frontopontine, anterior thalamic radiation', 'Heubner (ACA) below, lenticulostriate (MCA) above'],
        ['Genu', 'Apex of lentiform', 'Corticonuclear', 'Lenticulostriate, direct internal carotid twigs'],
        ['Posterior limb', 'Thalamus and lentiform', 'Corticospinal, superior thalamic radiation', 'Lenticulostriate above, anterior choroidal below'],
        ['Retrolentiform', 'Behind lentiform', 'Optic radiation, parieto-occipito-pontine', 'Anterior choroidal, posterior cerebral'],
        ['Sublentiform', 'Below lentiform', 'Auditory radiation, temporopontine', 'Anterior choroidal']
      ] },

    { t: 'photo', title: 'The corticospinal fibres, dissected',
      file: 'Gray745.png',
      caption: `A dissection that follows the motor fibres down from the cortex. Trace the fan of the <b>corona radiata</b> as it narrows into the <mark>internal capsule</mark>, then continues as the crus cerebri of the midbrain, breaks into bundles in the pons and reforms as the pyramid of the medulla. It shows why the capsule is the tightest bottleneck on the whole pathway.`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of a brain dissection showing fibres of the corona radiata converging through the internal capsule into the brainstem' },

    { t: 'facts', title: 'White matter and limbic one-liners',
      items: [
        'White matter fibres are of three kinds: <b>association</b> (same hemisphere), <b>commissural</b> (across the midline) and <b>projection</b> (cortex to lower centres and back).',
        '<mark>Arcuate fasciculus</mark> (part of the superior longitudinal fasciculus) links Wernicke and Broca areas. A lesion gives conduction aphasia: fluent speech, good understanding, poor repetition.',
        '<b>Uncinate fasciculus</b> hooks round the lateral sulcus to join the orbital frontal cortex with the anterior temporal lobe. The <b>cingulum</b> runs inside the cingulate gyrus to the parahippocampal gyrus. The inferior longitudinal fasciculus joins occipital and temporal lobes.',
        '<b>Corpus callosum</b>: rostrum, genu (fibres form the forceps minor), body, splenium (forceps major). Fibres of the body and splenium that roof the lateral ventricle form the tapetum.',
        'Other commissures: anterior (temporal lobes and olfactory structures), posterior (pretectal fibres of the light reflex), habenular, and hippocampal (commissure of the fornix).',
        'Projection fibres: corona radiata, internal capsule, and the fornix, which is the outflow of the hippocampus.',
        'The hippocampus is three-layered archicortex. Its CA1 zone (Sommer sector) is highly sensitive to hypoxia. Bilateral damage causes loss of new memory formation.',
        '<mark>Kluver-Bucy syndrome</mark>: bilateral damage to the amygdala and anterior temporal lobes. Loss of fear, mouthing of objects, hypersexuality, visual agnosia.'
      ] },

    { t: 'steps', title: 'The Papez circuit, station by station',
      items: [
        { h: 'Hippocampus', p: 'The circuit begins in the hippocampal formation in the floor of the inferior horn of the lateral ventricle. Its axons gather as the alveus and fimbria.' },
        { h: 'Fornix', p: 'The fimbria continues as the fornix, which arches under the corpus callosum and dives into the hypothalamus.' },
        { h: 'Mammillary body', p: 'The fornix ends mainly in the mammillary body. This is the station damaged by thiamine deficiency.' },
        { h: 'Mammillothalamic tract', p: 'The bundle of Vicq d\'Azyr carries the signal up to the anterior nucleus of the thalamus.' },
        { h: 'Anterior nucleus to cingulate gyrus', p: 'Fibres pass through the anterior limb of the internal capsule to the cingulate gyrus on the medial surface.' },
        { h: 'Cingulum back to hippocampus', p: 'The cingulum carries the signal to the parahippocampal gyrus and entorhinal cortex, which feeds the hippocampus again and closes the loop.' }
      ] }
  ],

  cards: [
    { q: 'Deep cerebellar nuclei from lateral to medial?', a: 'Dentate, emboliform, globose, fastigial.' },
    { q: 'Which cell is the only output of the cerebellar cortex?', a: 'Purkinje cell (inhibitory, GABA).' },
    { q: 'Which is the only excitatory cell of the cerebellar cortex?', a: 'Granule cell (glutamate).' },
    { q: 'Where do climbing fibres come from?', a: 'The contralateral inferior olivary nucleus.' },
    { q: 'Which cerebellar peduncle carries only afferent fibres?', a: 'Middle cerebellar peduncle (pontocerebellar).' },
    { q: 'Main efferent pathway in the superior cerebellar peduncle?', a: 'Dentato-rubro-thalamic tract.' },
    { q: 'Side of signs in a cerebellar hemisphere lesion?', a: 'Ipsilateral.' },
    { q: 'Thalamic relay for body sensation?', a: 'VPL nucleus.' },
    { q: 'Thalamic relay for face sensation and taste?', a: 'VPM nucleus.' },
    { q: 'Which thalamic nucleus lies on the Papez circuit?', a: 'Anterior nucleus.' },
    { q: 'Satiety centre of the hypothalamus?', a: 'Ventromedial nucleus.' },
    { q: 'Circadian rhythm nucleus?', a: 'Suprachiasmatic nucleus.' },
    { q: 'Lesion of the subthalamic nucleus causes?', a: 'Contralateral hemiballismus.' },
    { q: 'Striatum is made of?', a: 'Caudate nucleus and putamen.' },
    { q: 'Which fibres run in the genu of the internal capsule?', a: 'Corticonuclear (corticobulbar) fibres.' },
    { q: 'Which artery is Charcot\'s artery of cerebral haemorrhage?', a: 'A lenticulostriate branch of the middle cerebral artery.' },
    { q: 'Which part of the internal capsule carries the optic radiation?', a: 'Retrolentiform part.' },
    { q: 'Which tract links Wernicke and Broca areas?', a: 'Arcuate fasciculus.' }
  ],

  quiz: [
    { q: 'Which of the following cells of the cerebellar cortex is excitatory?', opts: ['Purkinje cell', 'Basket cell', 'Granule cell', 'Golgi cell'], ans: 2,
      why: 'Granule cells release glutamate through their parallel fibres. Purkinje, basket, stellate and Golgi cells are all GABAergic and inhibitory.' },
    { q: 'Climbing fibres of the cerebellum arise from the:', opts: ['Inferior olivary nucleus', 'Pontine nuclei', 'Vestibular nuclei', 'Clarke\'s column'], ans: 0,
      why: 'Olivocerebellar fibres cross and enter by the inferior peduncle as climbing fibres. All other afferents end as mossy fibres on granule cells.' },
    { q: 'A 6-year-old child has early morning vomiting and sways when sitting or standing. Finger-nose and heel-shin tests on the bed are nearly normal. The lesion is most likely in the:', opts: ['Right cerebellar hemisphere', 'Dentate nucleus', 'Superior cerebellar peduncle', 'Vermis'], ans: 3,
      why: 'Truncal ataxia with little limb incoordination points to the midline cerebellum. Medulloblastoma of the vermis is the classical cause in a child.' },
    { q: 'The middle cerebellar peduncle contains:', opts: ['Dentatothalamic fibres', 'Pontocerebellar fibres', 'Posterior spinocerebellar fibres', 'Olivocerebellar fibres'], ans: 1,
      why: 'It is the largest peduncle and carries only crossed pontocerebellar fibres. Spinocerebellar and olivocerebellar fibres use the inferior peduncle, and dentatothalamic fibres the superior.' },
    { q: 'A patient with a right cerebellar hemisphere infarct will show:', opts: ['Left-sided intention tremor', 'Left-sided hemiplegia', 'Right-sided intention tremor and past pointing', 'Right-sided loss of joint position sense'], ans: 2,
      why: 'Cerebellar signs are ipsilateral because the outflow crosses in the midbrain and the corticospinal tract crosses back. There is no paralysis or sensory loss.' },
    { q: 'The mammillothalamic tract ends in which thalamic nucleus?', opts: ['Anterior nucleus', 'Dorsomedial nucleus', 'Ventral anterior nucleus', 'Pulvinar'], ans: 0,
      why: 'Mammillary body to anterior nucleus to cingulate gyrus is the middle stretch of the Papez circuit.' },
    { q: 'Taste sensation relays in which thalamic nucleus?', opts: ['Ventral posterolateral', 'Ventral lateral', 'Medial geniculate body', 'Ventral posteromedial'], ans: 3,
      why: 'Taste fibres from the nucleus solitarius and sensation from the face both relay in VPM. VPL serves the body.' },
    { q: 'Bilateral destruction of the ventromedial nuclei of the hypothalamus produces:', opts: ['Anorexia and wasting', 'Hyperphagia and obesity', 'Diabetes insipidus', 'Hyperthermia'], ans: 1,
      why: 'The ventromedial nucleus is the satiety centre. Lateral hypothalamic lesions cause refusal to eat, and supraoptic lesions cause diabetes insipidus.' },
    { q: 'An elderly hypertensive man suddenly develops violent, flinging movements of the left arm and leg. The lesion is in the:', opts: ['Left subthalamic nucleus', 'Right caudate nucleus', 'Right subthalamic nucleus', 'Left substantia nigra'], ans: 2,
      why: 'Hemiballismus follows a lesion, usually a small infarct, of the contralateral subthalamic nucleus.' },
    { q: 'All of the following pass through the posterior limb of the internal capsule EXCEPT:', opts: ['Corticospinal fibres', 'Superior thalamic radiation', 'Sensory fibres from VPL to the postcentral gyrus', 'Auditory radiation'], ans: 3,
      why: 'The auditory radiation runs in the sublentiform part. Corticospinal fibres and the superior thalamic (sensory) radiation occupy the posterior limb.' },
    { q: 'The recurrent artery of Heubner is a branch of the:', opts: ['Anterior cerebral artery', 'Middle cerebral artery', 'Internal carotid artery', 'Posterior communicating artery'], ans: 0,
      why: 'It arises from the anterior cerebral artery near the anterior communicating artery and supplies the head of the caudate and the lower anterior limb of the internal capsule.' },
    { q: 'The lentiform nucleus consists of:', opts: ['Caudate and putamen', 'Putamen and globus pallidus', 'Caudate and globus pallidus', 'Globus pallidus and subthalamic nucleus'], ans: 1,
      why: 'Putamen plus globus pallidus form the lens-shaped lentiform nucleus. Caudate plus putamen form the striatum.' },
    { q: 'A patient speaks fluently and understands well but cannot repeat a sentence spoken to him. The fibre bundle damaged is the:', opts: ['Uncinate fasciculus', 'Cingulum', 'Arcuate fasciculus', 'Anterior commissure'], ans: 2,
      why: 'Conduction aphasia results from disconnection of Wernicke area from Broca area by a lesion of the arcuate fasciculus.' },
    { q: 'After herpes simplex encephalitis a man becomes placid, puts objects in his mouth, and shows hypersexual behaviour. The structure damaged on both sides is the:', opts: ['Mammillary body', 'Hippocampus', 'Cingulate gyrus', 'Amygdala'], ans: 3,
      why: 'Kluver-Bucy syndrome follows bilateral lesions of the amygdala and anterior temporal lobes. Mammillary body damage gives the amnesia of Korsakoff syndrome.' }
  ]
});
