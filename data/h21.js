ANAT.lesson({
  id: 'h21',
  hour: 21,
  module: 'thorax',
  title: 'Mediastinum: the corridor between the lungs',
  hook: 'Everything travelling between neck and abdomen squeezes through one corridor. Learn who walks in front, who walks behind and who crosses the floor.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Think of the chest as a building with two big halls (the lungs) and a <b>central corridor</b> between them. The corridor has an upstairs and a downstairs. The dividing floor is an imaginary sheet from the <mark>sternal angle to the disc between T4 and T5</mark>.</p>
<p>Downstairs has three rooms in a row. The middle room holds the heart in its bag. The small room in front of it is almost empty. The room behind it is a service duct packed with pipes: the food pipe, the main artery, the back-door veins and the lymph drain.</p>
<p>Upstairs is the lobby where everything turns: the aorta arches, the windpipe prepares to split, the great veins merge, and one nerve makes a U-turn that the examiner never forgets.</p>` },

    { t: 'fig', title: 'The corridor in side view',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Mediastinum from the side, with the level ladder</text>
<text x="20" y="44" class="t-s t-soft">front</text><text x="560" y="44" text-anchor="end" class="t-s t-soft">back</text>
<g class="f-bone k-ink w1"><rect x="520" y="50" width="50" height="28" rx="5"/><rect x="520" y="80" width="50" height="28" rx="5"/><rect x="520" y="110" width="50" height="28" rx="5"/><rect x="520" y="140" width="50" height="28" rx="5"/><rect x="520" y="170" width="50" height="28" rx="5"/><rect x="520" y="200" width="50" height="28" rx="5"/><rect x="520" y="230" width="50" height="28" rx="5"/><rect x="520" y="260" width="50" height="28" rx="5"/><rect x="520" y="290" width="50" height="28" rx="5"/><rect x="520" y="320" width="50" height="28" rx="5"/><rect x="520" y="350" width="50" height="28" rx="5"/><rect x="520" y="380" width="50" height="28" rx="5"/></g>
<g text-anchor="middle" class="t-s"><text x="545" y="69">T1</text><text x="545" y="99">T2</text><text x="545" y="129">T3</text><text x="545" y="159">T4</text><text x="545" y="189">T5</text><text x="545" y="219">T6</text><text x="545" y="249">T7</text><text x="545" y="279">T8</text><text x="545" y="309">T9</text><text x="545" y="339">T10</text><text x="545" y="369">T11</text><text x="545" y="399">T12</text></g>
<g class="t-s t-soft"><text x="578" y="99">T2 jugular notch</text><text x="578" y="174">T4/5 angle, carina</text><text x="578" y="279">T8 IVC opening</text><text x="578" y="309">T9 xiphisternal jt</text><text x="578" y="339">T10 oesophagus</text><text x="578" y="399">T12 aorta</text></g>
<g data-hs="sup"><polygon points="172,95 520,52 520,170 172,170" class="f-a k-ink w1"/><text x="345" y="126" text-anchor="middle" class="lbl t-b">SUPERIOR</text><text x="345" y="144" text-anchor="middle" class="lbl t-s">thymus, arch, great veins, trachea</text></g>
<g data-hs="ant"><path d="M172 170 L255 170 C225 200 220 260 240 285 C215 295 190 308 172 318 Z" class="f-d k-ink w1"/><line x1="70" y1="242" x2="200" y2="246" class="lead"/><text x="8" y="246" class="lbl">Anterior</text></g>
<g data-hs="mid"><path d="M255 170 L400 170 C440 200 440 270 400 296 C350 280 290 276 240 285 C220 260 225 200 255 170 Z" class="f-c k-ink w1"/><text x="328" y="222" text-anchor="middle" class="lbl t-b">MIDDLE</text><text x="328" y="240" text-anchor="middle" class="lbl t-s">heart in pericardium</text></g>
<g data-hs="post"><path d="M400 170 L520 170 L520 395 C480 360 440 320 400 296 C440 270 440 200 400 170 Z" class="f-e k-ink w1"/><text x="478" y="236" text-anchor="middle" class="lbl t-s t-b">Posterior</text></g>
<g data-hs="sternum"><polygon points="150,95 170,95 172,170 152,170" class="f-bone k-ink w2"/><rect x="152" y="170" width="20" height="135" class="f-bone k-ink w2"/><polygon points="152,305 172,305 166,338 160,338" class="f-bone2 k-ink w2"/><line x1="82" y1="131" x2="152" y2="131" class="lead"/><text x="8" y="135" class="lbl">Manubrium</text></g>
<g data-hs="plane"><line x1="112" y1="170" x2="574" y2="170" class="f-none k-ink w3 dash"/><text x="8" y="168" class="lbl">Sternal angle</text><text x="8" y="184" class="lbl t-s">to T4-T5 disc</text></g>
<g data-hs="inlet"><line x1="160" y1="95" x2="520" y2="52" class="f-none k-B w4"/><text x="250" y="62" class="lbl">Thoracic inlet</text></g>
<g data-hs="dia"><path d="M168 322 C215 298 240 286 240 286 C290 276 350 280 400 296 C440 320 480 360 520 396" class="f-none k-muscle w6 rnd"/><text x="290" y="338" text-anchor="middle" class="lbl">Diaphragm</text></g>
</svg>`,
      hotspots: [
        { id: 'sup', label: 'Superior mediastinum', text: 'Between the thoracic inlet and the sternal angle plane. From front to back: thymus, brachiocephalic veins and SVC, arch of aorta with its three branches, trachea, oesophagus, thoracic duct. Nerves: vagi, phrenics, left recurrent laryngeal.' },
        { id: 'ant', label: 'Anterior mediastinum', text: 'The slit between the sternum and the pericardium. Contains sternopericardial ligaments, lymph nodes, fat, branches of the internal thoracic vessels and the lower thymus in children.' },
        { id: 'mid', label: 'Middle mediastinum', text: 'Heart and pericardium, ascending aorta, pulmonary trunk, lower half of the SVC with the end of the azygos vein, pulmonary veins, phrenic nerves and the tracheal bifurcation with the main bronchi.' },
        { id: 'post', label: 'Posterior mediastinum', text: 'Behind the pericardium and diaphragm, in front of T5 to T12. Contains the oesophagus, descending aorta, azygos and hemiazygos veins, thoracic duct, vagus nerves, splanchnic nerves and lymph nodes.' },
        { id: 'sternum', label: 'Sternum', text: 'The manubrium lies opposite T3 and T4, with the jugular notch at T2. The body lies opposite T5 to T8 and the xiphisternal joint is at T9.' },
        { id: 'plane', label: 'Sternal angle plane', text: 'From the manubriosternal joint to the disc between T4 and T5. It separates superior from inferior mediastinum and marks the carina, both ends of the aortic arch and the azygos arch.' },
        { id: 'inlet', label: 'Thoracic inlet', text: 'Bounded by T1, the first ribs and the manubrium. It slopes downwards and forwards, so the apex of the lung rises into the neck.' },
        { id: 'dia', label: 'Diaphragm', text: 'Slopes steeply backwards, so the posterior mediastinum extends down to T12 while the anterior and middle parts end much higher.' }
      ],
      caption: 'Sagittal schematic, front on the left. Notice that because the diaphragm slopes, the posterior mediastinum is the longest compartment.' },

    { t: 'table', title: 'Who lives in which room',
      head: ['Compartment', 'Main contents', 'Typical mass'],
      rows: [
        ['Superior', 'Thymus, brachiocephalic veins, upper SVC, arch of aorta and branches, trachea, oesophagus, thoracic duct, vagus, phrenic, left recurrent laryngeal nerve', 'Retrosternal goitre, thymoma, lymphoma'],
        ['Anterior', 'Fat, lymph nodes, sternopericardial ligaments, thymic remnant', 'Thymoma, teratoma, lymphoma'],
        ['Middle', 'Heart, pericardium, roots of great vessels, phrenic nerves, main bronchi', 'Pericardial cyst, bronchogenic cyst, nodes'],
        ['Posterior', 'Oesophagus, descending aorta, azygos system, thoracic duct, vagi, splanchnic nerves', '<mark>Neurogenic tumours</mark>']
      ] },

    { t: 'facts', title: 'Thymus and the arch of the aorta',
      items: [
        `<b>Thymus</b>: from the <mark>third pharyngeal pouch</mark>. Large in the child, replaced by fat after puberty. Supplied by the internal thoracic and inferior thyroid arteries. Thymoma goes with myasthenia gravis.`,
        `The <mark>arch of the aorta begins and ends at the level of the sternal angle</mark>. It lies wholly in the superior mediastinum, behind the lower half of the manubrium.`,
        `It runs <b>backwards and to the left</b>, over the root of the left lung, to reach the left side of T4.`,
        `Three branches: <mark>brachiocephalic trunk, left common carotid, left subclavian</mark>.`,
        `In front and to the left it is crossed by four structures: left phrenic nerve, left vagus nerve, left superior intercostal vein and cardiac nerves.`,
        `Behind and to the right: trachea, oesophagus, left recurrent laryngeal nerve, thoracic duct.`,
        `Below it: bifurcation of the pulmonary trunk, left bronchus, <mark>ligamentum arteriosum</mark>, superficial cardiac plexus and the <mark>left recurrent laryngeal nerve hooking under it</mark>.`,
        `Anomalies in a line: double arch (a vascular ring), right-sided arch, and an <b>aberrant right subclavian artery</b> that passes behind the oesophagus (dysphagia lusoria).`,
        `Coarctation sits just beyond the left subclavian artery, near the ductus (Hour 20).`
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'Why does a patient with mitral stenosis, an aortic arch aneurysm or a left hilar lung cancer develop a hoarse voice, and why always the left cord?',
      a: `<p>The <mark>left recurrent laryngeal nerve</mark> leaves the vagus on the arch of the aorta, hooks under the arch just behind the ligamentum arteriosum and climbs in the tracheo-oesophageal groove. Its long course through the chest exposes it to an enlarged left atrium (Ortner syndrome), an arch aneurysm and nodes or tumour at the left hilum. The right nerve hooks under the right subclavian artery in the root of the neck and never enters the mediastinum.</p>` },

    { t: 'fig', title: 'The azygos system',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="24" class="t-h">The azygos system</text>
<text x="20" y="42" class="t-s t-soft">front view: patient's right is on your left</text>
<rect x="365" y="100" width="42" height="412" rx="10" class="f-bone k-none o50"/>
<path d="M150 450 L590 450" class="f-none k-muscle w3 dash"/><text x="596" y="454" class="t-s t-soft">diaphragm</text>
<g data-hs="bcv"><path d="M300 44 L340 95" class="f-none k-vein w8 rnd"/><path d="M560 44 C480 62 400 80 340 95" class="f-none k-vein w8 rnd"/><path d="M170 100 L318 68 M580 100 L470 66" class="f-none k-vein w3"/><text x="290" y="60" text-anchor="end" class="lbl t-vein">Right brachiocephalic v.</text><text x="380" y="32" class="lbl t-vein">Left brachiocephalic vein</text></g>
<g data-hs="svc"><line x1="340" y1="95" x2="340" y2="216" class="f-none k-vein w12 rnd"/><text x="350" y="140" class="lbl t-b t-vein">SVC</text></g>
<g data-hs="azygos"><path d="M170 232 H290 M170 260 H290 M170 288 H290 M170 316 H290 M170 344 H290 M170 372 H290 M170 400 H290 M170 428 H290" class="f-none k-vein w3"/><path d="M290 455 L290 196 C290 162 322 152 338 170" class="f-none k-vein w8 rnd"/><line x1="92" y1="326" x2="284" y2="330" class="lead"/><text x="8" y="330" class="lbl t-vein">Azygos vein</text></g>
<g data-hs="rsiv"><path d="M170 128 H215 M170 155 H215 M170 182 H215" class="f-none k-vein w3"/><path d="M215 128 L215 176 C215 192 262 194 288 198" class="f-none k-vein w4 rnd"/><text x="8" y="148" class="lbl t-vein">Right superior</text><text x="8" y="164" class="lbl t-vein">intercostal vein</text></g>
<g data-hs="lsiv"><path d="M580 133 H470 M580 160 H470" class="f-none k-vein w3"/><path d="M470 160 L470 112 C470 92 462 80 452 72" class="f-none k-vein w4 rnd"/><text x="600" y="140" class="lbl t-vein">Left superior</text><text x="600" y="156" class="lbl t-vein">intercostal vein</text></g>
<g data-hs="acc"><path d="M580 225 H450 M580 250 H450 M580 275 H450 M580 298 H450" class="f-none k-vein w3"/><path d="M450 222 L450 300 C430 316 350 302 292 300" class="f-none k-vein w6 rnd"/><text x="600" y="255" class="lbl t-vein">Accessory</text><text x="600" y="271" class="lbl t-vein">hemiazygos</text><text x="600" y="287" class="lbl t-s">crosses at T7</text></g>
<g data-hs="hemi"><path d="M580 372 H450 M580 400 H450 M580 428 H450 M580 468 H450" class="f-none k-vein w3"/><path d="M450 508 L450 350 C430 334 350 342 292 340" class="f-none k-vein w6 rnd"/><text x="600" y="395" class="lbl t-vein">Hemiazygos</text><text x="600" y="411" class="lbl t-s">crosses at T8</text></g>
<g data-hs="roots"><path d="M290 510 L290 455" class="f-none k-vein w8 rnd"/><path d="M170 468 H290" class="f-none k-vein w3"/><line x1="140" y1="486" x2="284" y2="490" class="lead"/><text x="8" y="490" class="lbl t-vein">R. ascending lumbar</text><text x="8" y="506" class="lbl t-vein">+ right subcostal vein</text></g>
</svg>`,
      hotspots: [
        { id: 'azygos', label: 'Azygos vein', text: 'Ascends on the right of the vertebral bodies, receiving the right posterior intercostal veins from the 4th space down, the hemiazygos veins, and oesophageal, bronchial and pericardial veins. At T4 it arches forwards over the root of the right lung to enter the back of the SVC.' },
        { id: 'roots', label: 'Formation of the azygos', text: 'Union of the right ascending lumbar and right subcostal veins. A lumbar azygos vein from the back of the IVC may join. It enters the chest through the aortic hiatus or by piercing the right crus.' },
        { id: 'svc', label: 'Superior vena cava', text: 'About 7 cm long, no valves. Formed behind the first right costal cartilage, receives the azygos at the second, and ends in the right atrium at the third.' },
        { id: 'bcv', label: 'Brachiocephalic veins', text: 'Each is formed behind a sternoclavicular joint by the internal jugular and subclavian veins. The left is longer and crosses obliquely behind the manubrium. The first posterior intercostal veins drain into them.' },
        { id: 'rsiv', label: 'Right superior intercostal vein', text: 'Collects the 2nd and 3rd (often 4th) right spaces and joins the arch of the azygos.' },
        { id: 'lsiv', label: 'Left superior intercostal vein', text: 'Collects the 2nd and 3rd (often 4th) left spaces, crosses the left side of the aortic arch between the vagus and phrenic nerves, and ends in the left brachiocephalic vein.' },
        { id: 'acc', label: 'Accessory hemiazygos vein', text: 'Drains the 5th to 8th left spaces, descends, and crosses to the azygos at about T7.' },
        { id: 'hemi', label: 'Hemiazygos vein', text: 'Formed by the left ascending lumbar and left subcostal veins. Pierces the left crus, drains the 9th to 11th left spaces and crosses behind the aorta at about T8.' }
      ],
      caption: 'Schematic of the veins on the posterior chest wall. Notice the left side has three collecting veins, and the azygos is the only route joining the two venae cavae.' },

    { t: 'table', title: 'When the SVC is blocked',
      head: ['Site of block', 'Azygos can still empty?', 'Route home'],
      rows: [
        ['Above the entry of the azygos', 'Yes', 'Chest wall and intercostal veins feed the azygos, which empties into the SVC below the block'],
        ['At or below the entry of the azygos', 'No, flow in it reverses', 'Azygos and hemiazygos to the ascending lumbar and lumbar veins, then the IVC'],
        ['Same, superficial route', 'No', '<mark>Lateral thoracic to thoracoepigastric to superficial epigastric vein</mark>, then great saphenous and femoral veins'],
        ['Same, deep route', 'No', 'Internal thoracic to superior and inferior epigastric veins, then external iliac vein'],
        ['Same, vertebral route', 'No', 'Vertebral venous plexuses down to the pelvis']
      ] },

    { t: 'fig', title: 'The thoracic duct',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="24" class="t-h">Thoracic duct: right below, left above</text>
<line x1="200" y1="36" x2="200" y2="110" class="f-none k-vein w8 rnd"/><line x1="80" y1="122" x2="200" y2="110" class="f-none k-vein w8 rnd"/><line x1="200" y1="110" x2="264" y2="150" class="f-none k-vein w8 rnd"/><line x1="265" y1="150" x2="265" y2="238" class="f-none k-vein w12 rnd"/>
<text x="225" y="196" class="t-s t-soft">SVC</text>
<line x1="530" y1="36" x2="530" y2="110" class="f-none k-vein w8 rnd"/><line x1="650" y1="122" x2="530" y2="110" class="f-none k-vein w8 rnd"/><line x1="530" y1="110" x2="492" y2="132" class="f-none k-vein w8 rnd"/>
<text x="542" y="52" class="t-s t-soft">left internal jugular</text><text x="590" y="100" class="t-s t-soft">left subclavian</text>
<g data-hs="aorta"><path d="M338 196 C338 142 402 142 402 205 L402 500" class="f-none k-art w12 rnd o50"/><line x1="466" y1="336" x2="410" y2="336" class="lead"/><text x="470" y="340" class="lbl t-art">Descending aorta</text></g>
<g data-hs="azyg"><path d="M310 505 L310 222 C310 192 286 186 271 200" class="f-none k-vein w6 rnd"/><line x1="92" y1="326" x2="304" y2="326" class="lead"/><text x="8" y="330" class="lbl t-vein">Azygos vein</text></g>
<g data-hs="hiatus"><path d="M150 420 C220 404 262 410 296 420 M420 420 C470 410 540 402 600 420" class="f-none k-muscle w6 rnd"/><line x1="446" y1="442" x2="412" y2="424" class="lead"/><text x="450" y="450" class="lbl">Aortic hiatus, T12</text></g>
<g data-hs="cisterna"><ellipse cx="352" cy="468" rx="11" ry="20" class="f-lymph k-ink w2"/><line x1="110" y1="468" x2="340" y2="468" class="lead"/><text x="8" y="472" class="lbl t-lymph">Cisterna chyli</text><text x="8" y="488" class="lbl t-s">L1-L2</text></g>
<g data-hs="duct"><path d="M352 448 L352 240" class="f-none k-lymph w6 rnd"/><line x1="105" y1="266" x2="347" y2="266" class="lead"/><text x="8" y="270" class="lbl t-lymph">Thoracic duct</text></g>
<g data-hs="cross"><path d="M352 240 C352 200 440 208 440 168" class="f-none k-lymph w6 rnd"/><line x1="466" y1="218" x2="412" y2="200" class="lead"/><text x="470" y="222" class="lbl">Crosses to the left at T5</text></g>
<g data-hs="arch"><path d="M440 168 L440 86 C440 52 498 50 506 80 L522 106" class="f-none k-lymph w6 rnd"/><line x1="426" y1="56" x2="444" y2="62" class="lead"/><text x="424" y="60" text-anchor="end" class="lbl">Arches at C7</text></g>
<g data-hs="angle"><circle cx="527" cy="110" r="10" class="f-lymph k-ink w2"/><line x1="566" y1="160" x2="532" y2="120" class="lead"/><text x="560" y="174" class="lbl">Left venous angle</text></g>
<g data-hs="rld"><path d="M172 94 L196 108" class="f-none k-lymph w6 rnd"/><circle cx="199" cy="110" r="8" class="f-lymph k-ink w2"/><line x1="100" y1="148" x2="192" y2="116" class="lead"/><text x="8" y="162" class="lbl t-lymph">Right lymphatic duct</text><rect x="600" y="262" width="100" height="130" rx="8" class="f-a k-ink w1"/><rect x="600" y="262" width="50" height="60" class="f-d k-ink w1"/><text x="625" y="296" text-anchor="middle" class="t-s">right</text><text x="650" y="362" text-anchor="middle" class="t-s">thoracic duct</text><text x="650" y="408" text-anchor="middle" class="t-s t-soft">who drains what</text></g>
</svg>`,
      hotspots: [
        { id: 'cisterna', label: 'Cisterna chyli', text: 'An elongated sac in front of L1 and L2, between the aorta and the right crus. It receives the intestinal trunk and the two lumbar trunks. The duct begins at its upper end, about T12.' },
        { id: 'hiatus', label: 'Aortic hiatus', text: 'The duct enters the chest through the aortic hiatus at T12, lying between the aorta on its left and the azygos vein on its right.' },
        { id: 'duct', label: 'Thoracic duct in the posterior mediastinum', text: 'Ascends to the right of the midline, behind the oesophagus, between the azygos vein and the descending aorta. About 45 cm long, beaded with valves. Injury here gives a right-sided chylothorax.' },
        { id: 'cross', label: 'Crossing at T5', text: 'Crosses obliquely to the left behind the oesophagus at about T5, then runs up along the left edge of the oesophagus in the superior mediastinum. Injury above this gives a left-sided chylothorax.' },
        { id: 'arch', label: 'Arch at C7', text: 'In the neck it arches laterally at the level of C7, in front of the vertebral system and the left subclavian artery and behind the carotid sheath.' },
        { id: 'angle', label: 'Termination', text: 'Ends at the junction of the left internal jugular and left subclavian veins. Virchow node lies beside it, which is why abdominal cancer can present as a left supraclavicular lump.' },
        { id: 'azyg', label: 'Azygos vein', text: 'Lies to the right of the duct throughout the posterior mediastinum.' },
        { id: 'aorta', label: 'Descending aorta', text: 'Lies to the left of the duct. Begins at the lower border of T4 and ends at T12.' },
        { id: 'rld', label: 'Right lymphatic duct', text: 'Drains only the right upper quadrant: right half of the head and neck, right upper limb, right side of the thorax including the right lung and right side of the heart. The thoracic duct drains everything else.' }
      ],
      caption: 'Front view schematic. Notice the duct lies on the right in the lower chest and on the left in the upper chest, which decides the side of a chylothorax.' },

    { t: 'photo', title: 'Gray\'s plate: the thoracic duct',
      file: 'Gray599.png',
      caption: `<p>Follow the duct on a real engraving. Start at the dilated <b>cisterna chyli</b> at the bottom, trace it up the front of the vertebral column beside the azygos vein, and watch it drift across to the left before it hooks into the angle between the left internal jugular and subclavian veins. The short right lymphatic duct enters the mirror-image angle on the right.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of the thoracic duct and right lymphatic duct on the posterior body wall' },

    { t: 'fig', title: 'Oesophagus: the ruler',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Oesophagus: four narrow points, three thirds</text>
<text x="8" y="60" class="t-s t-soft">distances from the upper incisors</text>
<path d="M318 70 L382 70 L368 100 L332 100 Z" class="f-muscle2 k-ink w1"/><text x="392" y="88" class="t-s t-soft">pharynx</text>
<path d="M332 96 L332 100 Q340 110 332 122 L332 206 Q342 218 332 230 L332 278 Q342 290 332 302 L332 440 Q342 452 334 466 L334 480 L366 480 L366 466 Q358 452 368 440 L368 302 Q358 290 368 278 L368 230 Q358 218 368 206 L368 122 Q360 110 368 100 L368 96 Z" class="f-organ k-ink w2"/>
<path d="M334 478 C326 500 350 514 400 514 C452 514 474 490 452 470 C432 456 400 462 366 474 Z" class="f-organ k-ink w2"/><text x="405" y="497" text-anchor="middle" class="t-s t-soft">stomach</text>
<rect x="288" y="228" width="24" height="36" class="f-white k-ink w2"/><text x="232" y="252" class="t-s t-soft">trachea</text>
<g data-hs="c1"><ellipse cx="350" cy="110" rx="22" ry="7" class="f-none k-ink w4"/><line x1="150" y1="110" x2="326" y2="110" class="lead"/><text x="8" y="106" class="lbl t-b">15 cm</text><text x="8" y="122" class="lbl t-s">Cricopharyngeus (C6)</text></g>
<g data-hs="c2"><path d="M270 206 C300 198 330 204 350 212 C420 226 455 250 455 300 L455 432" class="f-none k-art w12 rnd o50"/><line x1="140" y1="216" x2="266" y2="208" class="lead"/><text x="8" y="212" class="lbl t-b">22.5 cm</text><text x="8" y="228" class="lbl t-s">Arch of aorta (T4)</text></g>
<g data-hs="c3"><line x1="300" y1="262" x2="414" y2="300" class="f-none k-ink w12 rnd"/><line x1="300" y1="262" x2="414" y2="300" class="f-none k-soft w8 rnd"/><line x1="172" y1="294" x2="328" y2="294" class="lead"/><text x="8" y="290" class="lbl t-b">27.5 cm</text><text x="8" y="306" class="lbl t-s">Left main bronchus (T5-T6)</text></g>
<g data-hs="c4"><path d="M196 452 C262 432 300 446 330 452 M370 452 C400 446 450 436 500 446" class="f-none k-muscle w6 rnd"/><text x="8" y="440" class="lbl t-b">37.5 to 40 cm</text><text x="8" y="456" class="lbl t-s">Diaphragm (T10)</text></g>
<g data-hs="la"><ellipse cx="396" cy="366" rx="38" ry="26" class="f-c k-ink w2"/><text x="398" y="364" text-anchor="middle" class="lbl t-s">Left</text><text x="398" y="377" text-anchor="middle" class="lbl t-s">atrium</text></g>
<g data-hs="upper"><rect x="520" y="100" width="192" height="108" rx="8" class="f-a k-ink w1"/><text x="530" y="120" class="lbl t-b">UPPER THIRD</text><text x="530" y="140" class="t-s">Artery: inferior thyroid</text><text x="530" y="156" class="t-s">Vein: inferior thyroid</text><text x="530" y="172" class="t-s">Nodes: deep cervical</text><text x="530" y="188" class="t-s">Muscle: striated</text></g>
<g data-hs="middle"><rect x="520" y="222" width="192" height="108" rx="8" class="f-b k-ink w1"/><text x="530" y="242" class="lbl t-b">MIDDLE THIRD</text><text x="530" y="262" class="t-s">Artery: aorta, bronchial</text><text x="530" y="278" class="t-s">Vein: azygos system</text><text x="530" y="294" class="t-s">Nodes: posterior mediastinal</text><text x="530" y="310" class="t-s">Muscle: mixed</text></g>
<g data-hs="lower"><rect x="520" y="344" width="192" height="124" rx="8" class="f-d k-ink w1"/><text x="530" y="364" class="lbl t-b">LOWER THIRD</text><text x="530" y="384" class="t-s">Artery: left gastric,</text><text x="530" y="400" class="t-s">left inferior phrenic</text><text x="530" y="416" class="t-s">Vein: left gastric (portal)</text><text x="530" y="432" class="t-s">Nodes: left gastric, coeliac</text><text x="530" y="448" class="t-s">Muscle: smooth</text></g>
</svg>`,
      hotspots: [
        { id: 'c1', label: 'First constriction: 15 cm', text: 'At the pharyngo-oesophageal junction (cricopharyngeus, lower border of the cricoid, C6). The narrowest point of the whole gut tube apart from the appendix, and the commonest place for a swallowed object to stick.' },
        { id: 'c2', label: 'Second constriction: 22.5 cm', text: 'Where the arch of the aorta crosses the left side of the oesophagus, at T4.' },
        { id: 'c3', label: 'Third constriction: 27.5 cm', text: 'Where the left principal bronchus crosses in front, at about T5 to T6.' },
        { id: 'c4', label: 'Fourth constriction: 37.5 to 40 cm', text: 'Where it pierces the diaphragm at T10, through the muscle of the right crus. It joins the stomach at T11, about 40 cm from the incisors.' },
        { id: 'la', label: 'Left atrium', text: 'Lies directly in front of the lower oesophagus, with only pericardium between. This is why a probe in the oesophagus gives a superb echo view of the left atrium, and why a big left atrium causes dysphagia.' },
        { id: 'upper', label: 'Upper third', text: 'Inferior thyroid artery and veins, deep cervical nodes, striated muscle supplied by the recurrent laryngeal nerves.' },
        { id: 'middle', label: 'Middle third', text: 'Oesophageal branches of the descending aorta and bronchial arteries. Veins to the azygos and hemiazygos. Posterior mediastinal and tracheobronchial nodes. Mixed striated and smooth muscle.' },
        { id: 'lower', label: 'Lower third', text: 'Left gastric and left inferior phrenic arteries. Veins to the left gastric vein and so to the portal vein: this is the portosystemic junction that forms varices. Left gastric and coeliac nodes. Smooth muscle.' }
      ],
      caption: 'The oesophagus from the front with the trachea drawn slightly to one side. Notice the constrictions are 15, 22.5, 27.5 and 40 cm from the incisors, which is how an endoscopist knows where the tip is.' },

    { t: 'photo', title: 'Gray\'s plate: oesophagus from behind',
      file: 'Gray1032.png',
      caption: `<p>This view is from <b>behind</b>, with the vertebral column removed. See how the oesophagus starts in the midline, drifts left, returns, then swings left and forwards to pierce the diaphragm. The descending aorta begins on its left and ends up behind it. Look also for the azygos vein on the right and the two vagus nerves closing in on the tube to form the oesophageal plexus.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), after Poirier and Charpy, public domain`,
      alt: 'Engraving of the oesophagus and its relations in the neck and posterior mediastinum seen from behind' },

    { t: 'facts', title: 'Oesophagus and trachea essentials',
      items: [
        `Oesophagus: <mark>25 cm long, from C6 to T11</mark>. It pierces the diaphragm at T10.`,
        `In the thorax it has trachea, left bronchus, pericardium and <mark>left atrium in front</mark>. Behind are the vertebral column, thoracic duct, azygos vein and, lower down, the descending aorta.`,
        `Lower end: tributaries of the <mark>left gastric vein (portal) meet tributaries of the azygos (systemic)</mark>. Portal hypertension turns them into oesophageal varices.`,
        `Lining is stratified squamous, non-keratinised. There is <mark>no serosa in the thorax</mark>, so cancer spreads early.`,
        `<b>Barrett oesophagus</b>: lower squamous lining replaced by columnar epithelium with goblet cells. It leads to adenocarcinoma.`,
        `<b>Achalasia</b>: loss of ganglion cells of the myenteric plexus. The lower sphincter fails to relax (bird-beak on barium).`,
        `<mark>Commonest tracheo-oesophageal fistula: proximal atresia with a distal fistula</mark>. The baby froths, chokes on feeds and has gas in the stomach.`,
        `Trachea: C6 to the T4-T5 level, 10 to 11 cm. In the chest the arch of the aorta lies in front and on its left, the azygos arch and right vagus on its right, the oesophagus behind.`,
        `Trachea blood supply: <mark>inferior thyroid arteries</mark>, with bronchial arteries at the lower end. Nerves: recurrent laryngeal.`,
        `Descending thoracic aorta (T4 to T12) gives nine pairs of posterior intercostal arteries, the subcostal arteries, two left bronchial, oesophageal, pericardial, mediastinal and superior phrenic branches.`
      ] },

    { t: 'mnemonic', title: 'Which vagus goes where',
      text: 'LARP: Left Anterior, Right Posterior',
      expand: `<p>The gut rotates clockwise seen from above, carrying the nerves with it. So the <b>left vagus becomes the anterior vagal trunk</b> and the <b>right vagus becomes the posterior vagal trunk</b> as they pass through the oesophageal opening at T10. Each trunk actually carries fibres from both vagi, mixed in the oesophageal plexus.</p>` },

    { t: 'table', title: 'Nerves of the corridor',
      head: ['Nerve', 'Course to remember', 'Exam hook'],
      rows: [
        ['Right vagus', 'Crosses the right subclavian artery, runs beside the trachea, passes medial to the azygos arch and behind the lung root', 'Gives the right recurrent laryngeal nerve in the neck'],
        ['Left vagus', 'Between left common carotid and subclavian arteries, crosses the arch of the aorta, passes behind the lung root', 'Gives the left recurrent laryngeal nerve at the arch'],
        ['Right phrenic', '<mark>Follows the veins</mark>: right brachiocephalic vein, SVC, right atrium, IVC', 'Passes through the caval opening'],
        ['Left phrenic', 'Crosses the arch of the aorta, then runs over the left auricle and left ventricle', 'Pierces the muscle of the left dome'],
        ['Sympathetic trunk', 'Lies on the heads of the ribs, leaves behind the medial arcuate ligament', 'First ganglion often fused as the stellate ganglion'],
        ['Greater splanchnic', '<mark>T5 to T9</mark>, to the coeliac ganglion', 'All three are preganglionic and pierce the crus'],
        ['Lesser splanchnic', '<mark>T10, T11</mark>, to the aorticorenal ganglion', 'Supplies the kidney and upper ureter region'],
        ['Least splanchnic', '<mark>T12</mark>, to the renal plexus', 'Often absent']
      ] },

    { t: 'photo', title: 'A Pancoast tumour on a chest film',
      file: 'Pancoast Tumor 1.jpg',
      caption: `<p>The mass marked P fills the <b>apex of the right lung</b>. Recall SVAN from Hour 19: the apex lies against the neck of the first rib, where the sympathetic chain and T1 nerve sit. So an apical tumour gives <mark>Horner syndrome</mark> (ptosis, miosis, anhidrosis) from the stellate ganglion, and pain down the ulnar side of the arm with wasting of the small muscles of the hand from the lower trunk (C8, T1). It may also erode the first and second ribs.</p>`,
      credit: 'Jmarchn, CC BY-SA 3.0',
      alt: 'Chest radiograph with an opacity at the apex of the right lung labelled P' },

    { t: 'steps', title: 'Reading a CT slice at T4',
      items: [
        { h: 'Orient yourself', p: 'You look up from the feet. The patient\'s left is on your right, the sternum is at the top and the vertebra at the bottom.' },
        { h: 'Just behind the sternum', p: 'Fat and thymic remnant of the anterior part of the superior mediastinum. In a child, a triangular thymus.' },
        { h: 'The veins', p: 'The superior vena cava is the oval on the left of the picture (the patient\'s right), lying against the right lung. A little higher the left brachiocephalic vein crosses in front of the arch branches to reach it.' },
        { h: 'The arch', p: 'At T4 the arch of the aorta is a sausage-shaped tube running obliquely from front-right to back-left, hugging the left side of the trachea.' },
        { h: 'The airway', p: 'The trachea is the round black circle in the midline. One slice lower (T4-T5) it becomes two circles: the carina.' },
        { h: 'Behind the airway', p: 'The collapsed oesophagus lies behind the trachea, slightly to the left. The azygos vein is the small dot to the right of the vertebra, about to arch forwards into the SVC. The thoracic duct lies between oesophagus and vertebra.' },
        { h: 'One slice lower', p: 'Below the arch the ascending and descending aorta appear as two separate circles. The space between them and above the pulmonary artery is the aortopulmonary window, home of the ligamentum arteriosum and the left recurrent laryngeal nerve.' }
      ] },

    { t: 'table', title: 'Vertebral levels of the thorax',
      head: ['Level', 'In front', 'Events'],
      rows: [
        ['T2', 'Jugular (suprasternal) notch', 'Top of the manubrium'],
        ['T4-T5', 'Sternal angle', 'Carina, both ends of the arch, azygos arch, division of the mediastinum'],
        ['T5', '', 'Thoracic duct crosses to the left'],
        ['T7 and T8', '', 'Accessory hemiazygos (T7) and hemiazygos (T8) cross to the azygos'],
        ['T8', 'Central tendon', 'Caval opening: IVC, right phrenic nerve'],
        ['T9', 'Xiphisternal joint', 'Lower end of the body of the sternum'],
        ['T10', 'Right crus', 'Oesophageal opening: oesophagus, vagal trunks'],
        ['T12', 'Median arcuate ligament', 'Aortic hiatus: aorta, thoracic duct, azygos vein']
      ] },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Superior vena cava syndrome', p: 'Usually compression by a right upper lobe lung cancer or lymphoma in the superior mediastinum. The face, neck and arms swell and the neck veins stand out. If the block is below the azygos, dilated veins on the trunk carry blood downwards to the femoral vein.' },
        { h: 'Chylothorax', p: 'Injury to the thoracic duct below T5 leaks chyle into the right pleural cavity. Injury above T5, as in surgery around the aortic arch or left subclavian artery, leaks into the left.' },
        { h: 'Oesophageal varices', p: 'In portal hypertension, blood from the left gastric vein escapes through the submucous veins of the lower oesophagus into the azygos system. These thin-walled veins bleed torrentially.' },
        { h: 'Posterior mediastinal mass', p: 'Because the sympathetic trunk and intercostal nerves lie here, a mass in the paravertebral gutter is most often neurogenic: a schwannoma or neurofibroma in the adult, a neuroblastoma in the child.' }
      ] }
  ],
  cards: [
    { q: 'What plane divides the superior from the inferior mediastinum?', a: 'Sternal angle to the disc between T4 and T5.' },
    { q: 'Name the three branches of the arch of the aorta.', a: 'Brachiocephalic trunk, left common carotid, left subclavian.' },
    { q: 'Around what does the left recurrent laryngeal nerve hook?', a: 'The arch of the aorta, at the ligamentum arteriosum.' },
    { q: 'Around what does the right recurrent laryngeal nerve hook?', a: 'The right subclavian artery.' },
    { q: 'Where is the SVC formed, and where does it end?', a: 'Behind the first right costal cartilage; ends at the third.' },
    { q: 'Which veins form the azygos vein?', a: 'Right ascending lumbar and right subcostal veins.' },
    { q: 'At what levels do the hemiazygos veins cross?', a: 'Accessory hemiazygos at T7, hemiazygos at T8.' },
    { q: 'Where does the left superior intercostal vein end?', a: 'Left brachiocephalic vein.' },
    { q: 'At which level does the thoracic duct cross to the left?', a: 'T5.' },
    { q: 'Where does the thoracic duct end?', a: 'Junction of the left internal jugular and left subclavian veins.' },
    { q: 'Which area is NOT drained by the thoracic duct?', a: 'Right upper quadrant: right head and neck, right arm, right thorax.' },
    { q: 'Oesophageal constrictions from the incisors?', a: '15, 22.5, 27.5 and 37.5 to 40 cm.' },
    { q: 'Arterial supply of the lower third of the oesophagus?', a: 'Left gastric and left inferior phrenic arteries.' },
    { q: 'Which vagus forms the anterior vagal trunk?', a: 'The left (LARP).' },
    { q: 'Root values of the greater splanchnic nerve?', a: 'T5 to T9.' },
    { q: 'Which nerve passes through the caval opening?', a: 'Right phrenic nerve.' },
    { q: 'Commonest type of tracheo-oesophageal fistula?', a: 'Proximal oesophageal atresia with distal fistula.' },
    { q: 'Commonest tumour type in the posterior mediastinum?', a: 'Neurogenic tumour.' }
  ],
  quiz: [
    { q: 'Which of the following is NOT a content of the posterior mediastinum?',
      opts: ['Thoracic duct', 'Azygos vein', 'Phrenic nerve', 'Descending aorta'],
      ans: 2, why: 'The phrenic nerves run through the superior and middle mediastinum, in front of the lung roots on the pericardium. The vagus, not the phrenic, is a posterior mediastinal nerve.' },
    { q: 'A 60-year-old smoker has hoarseness. Laryngoscopy shows a paralysed left vocal cord and CT shows a mass in the aortopulmonary window. The nerve involved hooks around the:',
      opts: ['Ligamentum arteriosum and arch of the aorta', 'Left subclavian artery', 'Left pulmonary artery', 'Left principal bronchus'],
      ans: 0, why: 'The left recurrent laryngeal nerve winds under the arch just behind the ligamentum arteriosum. The right nerve hooks the right subclavian artery.' },
    { q: 'The hemiazygos vein usually crosses the midline to join the azygos vein at the level of:',
      opts: ['T4', 'T6', 'T10', 'T8'],
      ans: 3, why: 'Hemiazygos crosses at about T8 and the accessory hemiazygos at about T7. T4 is where the azygos arches into the SVC.' },
    { q: 'The thoracic duct:',
      opts: ['Passes through the oesophageal opening of the diaphragm', 'Crosses from right to left at about T5', 'Ends in the right brachiocephalic vein', 'Lies to the left of the aorta in the posterior mediastinum'],
      ans: 1, why: 'It passes through the aortic hiatus, ascends between the azygos vein and the aorta on the right of the midline, crosses at T5 and ends at the left venous angle.' },
    { q: 'After oesophagectomy with dissection low in the posterior mediastinum, milky fluid collects in a pleural cavity. Injury to the thoracic duct at this level most likely produces a chylothorax on the:',
      opts: ['Left side', 'Both sides equally', 'Right side', 'Neither side: it drains to the peritoneum'],
      ans: 2, why: 'Below T5 the duct lies to the right of the midline, against the right pleura. Above T5 it lies on the left.' },
    { q: 'In obstruction of the superior vena cava below the entry of the azygos vein, blood from the upper body returns mainly through the:',
      opts: ['Azygos vein into the SVC', 'Azygos system and chest wall veins to the inferior vena cava', 'Pulmonary veins', 'Left superior intercostal vein into the left brachiocephalic vein'],
      ans: 1, why: 'With the azygos entry blocked, flow reverses in the azygos to the lumbar veins and IVC, and superficial thoracoepigastric channels carry blood to the femoral vein.' },
    { q: 'An endoscopist meets a narrowing 27.5 cm from the incisors in a normal adult. It is caused by the:',
      opts: ['Cricopharyngeus', 'Arch of the aorta', 'Diaphragm', 'Left principal bronchus'],
      ans: 3, why: 'Constrictions: 15 cm cricopharyngeus, 22.5 cm aortic arch, 27.5 cm left bronchus, about 40 cm diaphragm.' },
    { q: 'Oesophageal varices are dilated tributaries of the:',
      opts: ['Left gastric vein', 'Inferior thyroid vein', 'Right gastric vein', 'Short gastric veins'],
      ans: 0, why: 'At the lower end, oesophageal tributaries of the left gastric vein (portal) anastomose with those of the azygos system (systemic).' },
    { q: 'All of the following are true of the arch of the aorta EXCEPT:',
      opts: ['It lies in the superior mediastinum', 'It begins and ends at the level of the sternal angle', 'It arches over the root of the right lung', 'The left vagus and left phrenic nerves cross its left side'],
      ans: 2, why: 'The aortic arch passes over the root of the left lung. The azygos vein arches over the root of the right lung.' },
    { q: 'The greater splanchnic nerve:',
      opts: ['Carries postganglionic fibres from T5 to T9', 'Arises from T10 and T11', 'Passes through the aortic hiatus', 'Carries preganglionic fibres to the coeliac ganglion'],
      ans: 3, why: 'The splanchnic nerves are preganglionic. The greater (T5 to T9) pierces the crus and synapses in the coeliac ganglion. T10 and T11 form the lesser splanchnic nerve.' },
    { q: 'A man has drooping of the right eyelid, a small right pupil and wasting of the small muscles of the right hand. The chest film will most likely show a lesion at the:',
      opts: ['Right hilum', 'Apex of the right lung', 'Right costophrenic angle', 'Aortopulmonary window'],
      ans: 1, why: 'A Pancoast tumour at the apex involves the stellate ganglion (Horner syndrome) and the lower trunk of the brachial plexus (C8, T1).' },
    { q: 'The structure lying immediately in front of the lower thoracic oesophagus is the:',
      opts: ['Left atrium', 'Right atrium', 'Left ventricle', 'Descending aorta'],
      ans: 0, why: 'The left atrium forms the base of the heart and is separated from the oesophagus only by pericardium and the oblique sinus. The descending aorta comes to lie behind the lower oesophagus.' },
    { q: 'The left superior intercostal vein drains into the:',
      opts: ['Accessory hemiazygos vein', 'Azygos vein', 'Left brachiocephalic vein', 'Left internal thoracic vein'],
      ans: 2, why: 'It drains the 2nd and 3rd left spaces and crosses the arch of the aorta to reach the left brachiocephalic vein. The right one joins the azygos.' },
    { q: 'A newborn chokes and turns blue with the first feed, and a nasogastric tube coils in the upper chest. The abdomen is distended with gas. The most likely anomaly is:',
      opts: ['Isolated oesophageal atresia without fistula', 'H-type fistula without atresia', 'Proximal fistula with distal atresia', 'Proximal oesophageal atresia with distal tracheo-oesophageal fistula'],
      ans: 3, why: 'This is the commonest type by far. Gas in the stomach proves a distal fistula. In isolated atresia the abdomen is gasless.' }
  ]
});
