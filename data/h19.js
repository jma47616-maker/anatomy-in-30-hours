ANAT.lesson({
  id: 'h19',
  hour: 19,
  module: 'thorax',
  title: 'The chest wall, pleura and lungs',
  hook: 'A bony cage, a muscular floor and two balloons in slippery bags. Learn where the needle goes, where the tubes pass and where the peanut lands.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Picture a <b>birdcage with a trampoline for a floor</b>. The bars are the ribs, the trampoline is the diaphragm. Inside hang two sponges (the lungs), each wrapped in a wet, double-layered plastic bag (the pleura), so they slide without rubbing.</p>
<p>Breathing in is just making the cage bigger: the upper bars swing forward like a <mark>pump handle</mark>, the lower bars swing out like a <mark>bucket handle</mark>, and the trampoline floor moves down. The sponges have no muscle of their own. They simply follow the walls.</p>
<p>Three things must cross the floor (a vein, the food pipe and the main artery), and under every bar runs a little bundle of vein, artery and nerve. Almost every exam question in this hour is about one of those two facts.</p>` },

    { t: 'fig', title: 'One intercostal space and the needle',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">An intercostal space cut vertically, midaxillary line</text>
<text x="20" y="46" class="t-s t-soft">outside (skin)</text><text x="700" y="46" text-anchor="end" class="t-s t-soft">inside (lung)</text>
<g data-hs="skin"><rect x="190" y="56" width="16" height="362" class="f-skin k-ink w1"/><rect x="206" y="56" width="44" height="362" class="f-fat k-ink w1"/><line x1="182" y1="80" x2="200" y2="80" class="lead"/><text x="14" y="84" class="lbl">Skin, superficial fascia</text></g>
<g data-hs="serratus"><rect x="250" y="56" width="40" height="362" class="f-muscle2 k-ink w1"/><line x1="130" y1="116" x2="262" y2="116" class="lead"/><text x="14" y="120" class="lbl">Serratus anterior</text></g>
<g data-hs="ext"><rect x="306" y="130" width="22" height="210" class="f-muscle k-ink w1"/><line x1="148" y1="196" x2="312" y2="196" class="lead"/><text x="14" y="200" class="lbl">External intercostal</text></g>
<g data-hs="int"><rect x="328" y="130" width="22" height="210" class="f-muscle2 k-ink w1"/><line x1="148" y1="231" x2="334" y2="231" class="lead"/><text x="14" y="235" class="lbl">Internal intercostal</text></g>
<rect x="350" y="130" width="14" height="210" class="f-a k-none"/>
<g data-hs="inner"><rect x="364" y="130" width="20" height="210" class="f-muscle k-ink w1"/><line x1="536" y1="246" x2="376" y2="246" class="lead"/><text x="540" y="250" class="lbl">Innermost intercostal</text></g>
<g data-hs="pleura"><line x1="388" y1="56" x2="388" y2="418" class="f-none k-soft w2"/><line x1="393" y1="56" x2="393" y2="418" class="f-none k-B w4"/><rect x="395" y="56" width="10" height="362" class="f-b k-none"/><line x1="536" y1="346" x2="395" y2="346" class="lead"/><text x="540" y="350" class="lbl">Parietal pleura</text></g>
<path d="M405 56 L500 56 C526 150 526 330 500 418 L405 418 Z" class="f-c k-C w2"/>
<text x="462" y="400" text-anchor="middle" class="t-s t-soft">Lung</text>
<ellipse cx="340" cy="105" rx="50" ry="40" class="f-bone k-ink w2"/><text x="340" y="109" text-anchor="middle" class="t-s">Rib above</text>
<ellipse cx="340" cy="365" rx="50" ry="40" class="f-bone k-ink w2"/><text x="340" y="369" text-anchor="middle" class="t-s">Rib below</text>
<g data-hs="vein"><circle cx="357" cy="160" r="10" class="f-vein k-ink w1"/><line x1="536" y1="160" x2="368" y2="160" class="lead"/><text x="540" y="164" class="lbl t-vein">Vein (highest)</text></g>
<g data-hs="art"><circle cx="357" cy="182" r="10" class="f-art k-ink w1"/><line x1="536" y1="182" x2="368" y2="182" class="lead"/><text x="540" y="186" class="lbl t-art">Artery</text></g>
<g data-hs="nerve"><circle cx="357" cy="204" r="10" class="f-nerve k-ink w1"/><line x1="536" y1="204" x2="368" y2="204" class="lead"/><text x="540" y="208" class="lbl">Nerve (lowest)</text></g>
<circle cx="357" cy="306" r="4" class="f-art k-ink w1"/><circle cx="357" cy="317" r="4" class="f-nerve k-ink w1"/>
<line x1="536" y1="310" x2="364" y2="310" class="lead"/><text x="540" y="314" class="t-s t-soft">small collateral branches</text>
<g data-hs="needle"><rect x="30" y="277" width="42" height="16" rx="3" class="f-grey k-ink w1"/><line x1="72" y1="285" x2="400" y2="285" class="f-none k-ink w3"/><text x="14" y="312" class="lbl">Needle: just above the</text><text x="14" y="328" class="lbl">upper border of the rib below</text></g>
<text x="357" y="436" text-anchor="middle" class="t-s t-soft">yellow strip = neurovascular plane</text>
</svg>`,
      hotspots: [
        { id: 'skin', label: 'Skin and superficial fascia', text: 'The first two layers of a pleural tap. The skin here is supplied by the lateral cutaneous branch of the intercostal nerve.' },
        { id: 'serratus', label: 'Serratus anterior', text: 'In the midaxillary line the needle passes through serratus anterior before it reaches the intercostal muscles. Its nerve (long thoracic, C5, 6, 7) runs on its surface here.' },
        { id: 'ext', label: 'External intercostal', text: 'Fibres run downwards and forwards (hands in front pockets). Replaced in front by the anterior (external) intercostal membrane. Elevates ribs in inspiration.' },
        { id: 'int', label: 'Internal intercostal', text: 'Fibres run downwards and backwards, at right angles to the external. Replaced behind by the posterior (internal) intercostal membrane.' },
        { id: 'inner', label: 'Innermost layer', text: 'Three parts: subcostalis behind, innermost intercostal (intercostalis intimus) at the side, sternocostalis (transversus thoracis) in front. The neurovascular bundle lies between this layer and the internal intercostal.' },
        { id: 'vein', label: 'Posterior intercostal vein', text: 'Highest in the costal groove. Order from above down is vein, artery, nerve (VAN).' },
        { id: 'art', label: 'Posterior intercostal artery', text: 'Middle of the bundle. Spaces 3 to 11 are fed from the descending aorta, the first two from the superior intercostal artery.' },
        { id: 'nerve', label: 'Intercostal nerve', text: 'Lowest and least protected by the rib, so it is the structure most likely to be hurt by a needle passed too high. It is the ventral ramus of a thoracic spinal nerve.' },
        { id: 'pleura', label: 'Endothoracic fascia and parietal pleura', text: 'The last two layers pierced. Parietal pleura is pain-sensitive (intercostal nerves), which is why local anaesthetic is infiltrated right down to it.' },
        { id: 'needle', label: 'Path of the needle', text: 'Kept in the lower part of the space, along the upper border of the rib below, to stay clear of the main bundle in the costal groove of the rib above.' }
      ],
      caption: 'Vertical section through one intercostal space, outside on the left. Notice that the bundle hides under the rib above, so the safe track is low in the space.' },

    { t: 'facts', title: 'Ribs and their joints',
      items: [
        `<mark>True ribs 1 to 7</mark> reach the sternum. <mark>False ribs 8 to 10</mark> join the cartilage above. <mark>Floating ribs 11 and 12</mark> end free.`,
        `<mark>Typical ribs are 3 to 9</mark>. Atypical ribs are 1, 2, 10, 11 and 12.`,
        `<b>First rib</b>: shortest, broadest, most curved, flat from above down, <mark>single facet</mark> on the head, no costal groove. The <mark>scalene tubercle</mark> on its inner border takes scalenus anterior.`,
        `On the first rib the <mark>subclavian vein grooves it in front of the scalene tubercle</mark>, and the subclavian artery with the lower trunk of the brachial plexus grooves it behind.`,
        `Second rib: tuberosity for serratus anterior. Ribs 10, 11, 12 have a single facet on the head. Ribs 11 and 12 have no tubercle and no neck.`,
        `Head of a typical rib meets its own vertebra and the one above (two demifacets, plane synovial joint with an intra-articular ligament).`,
        `<mark>First sternocostal joint is a primary cartilaginous joint</mark> (synchondrosis). The 2nd to 7th are synovial. Interchondral joints of the false ribs are small synovial joints.`,
        `<mark>Manubriosternal joint is a secondary cartilaginous joint</mark> (symphysis). It forms the sternal angle.`
      ] },

    { t: 'mnemonic', title: 'In front of the neck of the first rib',
      text: 'S V A N, from medial to lateral',
      expand: `<p><b>S</b>ympathetic chain (with the cervicothoracic or stellate ganglion), then the <b>V</b>ein (first posterior intercostal vein), then the <b>A</b>rtery (superior intercostal artery, from the costocervical trunk), then the <b>N</b>erve (ventral ramus of T1 climbing to the brachial plexus).</p><p>A tumour at the lung apex sits exactly here, which explains the Pancoast picture you will meet in Hour 21.</p>` },

    { t: 'facts', title: 'Everything that happens at the sternal angle',
      items: [
        `The <mark>sternal angle of Louis</mark> marks the <mark>second costal cartilage</mark>: start counting ribs here.`,
        `It lies opposite the <mark>disc between T4 and T5</mark>.`,
        `The plane divides the <b>superior from the inferior mediastinum</b>.`,
        `The <mark>arch of the aorta begins and ends</mark> at this level.`,
        `The <mark>trachea bifurcates</mark> (carina) and the pulmonary trunk divides just below it.`,
        `The <mark>azygos vein arches</mark> forward to enter the superior vena cava.`,
        `The <b>thoracic duct</b> crosses from right to left (about T5), and the left recurrent laryngeal nerve hooks under the arch beside the ligamentum arteriosum.`,
        `The two pleural sacs come closest together in the midline here.`
      ] },

    { t: 'table', title: 'How the chest gets bigger',
      head: ['Movement', 'Ribs', 'Axis', 'Diameter increased'],
      rows: [
        ['Pump handle', 'Upper ribs (2 to 6)', 'Along the neck of the rib', 'Anteroposterior'],
        ['Bucket handle', 'Lower ribs (7 to 10)', 'Front to back through the rib ends', 'Transverse'],
        ['Piston', 'Diaphragm descends', 'Vertical', 'Vertical (the largest share in quiet breathing)']
      ] },

    { t: 'photo', title: 'A normal chest radiograph',
      file: 'Normal posteroanterior (PA) chest radiograph (X-ray).jpg',
      caption: `<p>Count the ribs on a real film. The <b>posterior ends</b> run nearly horizontally and are easy to see. The anterior ends slope downwards and fade as they become cartilage. On a good inspiration the right dome of the diaphragm is crossed by the anterior end of the 6th rib, and the <mark>right dome sits higher than the left</mark> because of the liver. The sharp angles at the bottom corners are the costophrenic angles, the radiological face of the costodiaphragmatic recess.</p>`,
      credit: 'Mikael Haggstrom, CC0 (public domain dedication)',
      alt: 'Normal posteroanterior chest radiograph of a young adult' },

    { t: 'table', title: 'Nerves and arteries of the spaces',
      head: ['Item', 'Detail', 'Exam hook'],
      rows: [
        ['Typical intercostal nerves', 'T3 to T6', 'Stay in their own space'],
        ['T1', 'Mostly joins the brachial plexus', 'Small branch only to the first space'],
        ['T2', 'Lateral cutaneous branch is the <mark>intercostobrachial nerve</mark>', 'Skin of axilla and medial arm: angina felt down the left arm'],
        ['T7 to T11', 'Thoracoabdominal nerves', 'T10 at the umbilicus'],
        ['T12', 'Subcostal nerve', 'Passes behind the lateral arcuate ligament'],
        ['Posterior intercostal arteries', 'Spaces 1, 2: superior intercostal artery (costocervical trunk). Spaces 3 to 11: descending aorta', 'Right ones are longer, they cross the vertebral column'],
        ['Anterior intercostal arteries', 'Two per space. Upper 6 spaces: internal thoracic. Spaces 7 to 9: musculophrenic', 'Spaces 10 and 11 have none'],
        ['Internal thoracic artery', 'From the first part of the subclavian. Ends in the 6th space as superior epigastric and musculophrenic', 'Left one is the favourite graft for the LAD']
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'A pleural tap is done in the midaxillary line. List, in order, the layers the needle passes through.',
      a: `<p>Skin, superficial fascia, <b>serratus anterior</b>, external intercostal, internal intercostal, innermost intercostal, endothoracic fascia, parietal pleura. The needle is kept along the upper border of the rib below and aimed at the costodiaphragmatic recess, below the lung but above the pleural reflection, so that it touches neither the lung nor the liver or spleen under the diaphragm.</p>` },

    { t: 'fig', title: 'The diaphragm from below',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Diaphragm seen from below: three big doors</text>
<text x="360" y="60" text-anchor="middle" class="t-s t-soft">ANTERIOR (xiphoid)</text>
<ellipse cx="360" cy="250" rx="260" ry="180" class="f-muscle k-ink w2"/>
<text x="150" y="254" text-anchor="middle" class="t-s t-inv">RIGHT</text><text x="570" y="254" text-anchor="middle" class="t-s t-inv">LEFT</text>
<ellipse cx="195" cy="425" rx="45" ry="20" class="f-muscle2 k-ink w1"/><ellipse cx="530" cy="425" rx="45" ry="20" class="f-muscle2 k-ink w1"/>
<ellipse cx="285" cy="440" rx="32" ry="22" class="f-muscle2 k-ink w1"/><ellipse cx="445" cy="440" rx="32" ry="22" class="f-muscle2 k-ink w1"/>
<rect x="330" y="440" width="70" height="42" rx="8" class="f-bone k-ink w2"/>
<g data-hs="tendon"><path d="M360 150 C420 140 450 190 430 230 C500 220 540 260 500 300 C460 320 400 300 370 280 C360 275 350 275 340 280 C310 300 250 320 215 300 C180 260 220 220 290 230 C270 190 300 140 360 150 Z" class="f-bone k-ink w2"/><line x1="571" y1="116" x2="470" y2="246" class="lead"/><text x="575" y="120" class="lbl">Central tendon</text></g>
<g data-hs="crura"><path d="M330 445 C320 390 340 320 385 300 C425 305 420 350 395 362 C380 380 372 410 368 445 Z" class="f-muscle2 k-ink w2"/><path d="M392 445 C392 415 400 390 415 372 C426 392 421 420 417 445 Z" class="f-muscle2 k-ink w2"/><line x1="82" y1="336" x2="338" y2="372" class="lead"/><text x="10" y="340" class="lbl">Right crus</text></g>
<g data-hs="caval"><circle cx="300" cy="252" r="20" class="f-vein k-ink w2"/><line x1="120" y1="154" x2="284" y2="242" class="lead"/><text x="10" y="150" class="lbl">Caval opening, T8</text><text x="10" y="166" class="lbl t-s">IVC, right phrenic n.</text></g>
<g data-hs="oes"><ellipse cx="385" cy="328" rx="20" ry="14" class="f-organ k-ink w2"/><line x1="574" y1="366" x2="404" y2="330" class="lead"/><text x="578" y="362" class="lbl">Oesophageal</text><text x="578" y="378" class="lbl">opening, T10</text></g>
<g data-hs="aortic"><circle cx="362" cy="408" r="20" class="f-art k-ink w2"/><path d="M336 404 Q362 372 390 404" class="f-none k-ink w3"/><line x1="362" y1="494" x2="362" y2="430" class="lead"/><text x="340" y="510" class="lbl">Aortic hiatus, T12</text></g>
<g data-hs="medial"><path d="M250 434 Q285 396 322 434" class="f-none k-ink w4"/><path d="M410 434 Q445 396 482 434" class="f-none k-ink w4"/><circle cx="285" cy="428" r="5" class="f-nerve k-ink w1"/><line x1="232" y1="494" x2="256" y2="428" class="lead"/><text x="96" y="510" class="lbl">Medial arcuate lig. (psoas)</text></g>
<g data-hs="lateral"><path d="M150 420 Q195 384 248 430" class="f-none k-ink w4"/><path d="M484 430 Q530 384 576 420" class="f-none k-ink w4"/><line x1="100" y1="452" x2="160" y2="410" class="lead"/><text x="10" y="466" class="lbl">Lateral arcuate</text><text x="10" y="482" class="lbl t-s">over quadratus lumborum</text></g>
<g data-hs="morgagni"><circle cx="332" cy="82" r="7" class="f-white k-ink w2"/><circle cx="388" cy="82" r="7" class="f-white k-ink w2"/><line x1="150" y1="82" x2="324" y2="82" class="lead"/><text x="10" y="86" class="lbl">Foramen of Morgagni</text><text x="10" y="102" class="lbl t-s">superior epigastric vessels</text></g>
</svg>`,
      hotspots: [
        { id: 'tendon', label: 'Central tendon', text: 'Trefoil-shaped aponeurosis, fused above with the fibrous pericardium. It develops from the septum transversum. The caval opening lies in it, so it stays open (and even widens) during inspiration.' },
        { id: 'crura', label: 'Crura', text: 'Right crus from the bodies of L1 to L3, left crus from L1 and L2. Fibres of the right crus loop around the oesophagus as a sling. The splanchnic nerves pierce the crura, and the hemiazygos vein pierces the left crus.' },
        { id: 'caval', label: 'Caval opening (T8)', text: 'In the central tendon, to the right of the midline. Transmits the inferior vena cava and the right phrenic nerve.' },
        { id: 'oes', label: 'Oesophageal opening (T10)', text: 'In the muscle of the right crus, slightly left of the midline. Transmits the oesophagus, the anterior and posterior vagal trunks and the oesophageal branches of the left gastric vessels. It is squeezed in inspiration.' },
        { id: 'aortic', label: 'Aortic hiatus (T12)', text: 'Strictly behind the diaphragm, behind the median arcuate ligament, so breathing does not compress it. Transmits the aorta, thoracic duct and azygos vein.' },
        { id: 'medial', label: 'Medial arcuate ligament', text: 'Thickened fascia over psoas major, from the body of L1 or L2 to the transverse process of L1. The sympathetic chain (yellow dot) passes behind it.' },
        { id: 'lateral', label: 'Lateral arcuate ligament', text: 'Thickened fascia over quadratus lumborum, from the transverse process of L1 to the 12th rib. The subcostal nerve and vessels pass behind it.' },
        { id: 'morgagni', label: 'Foramen of Morgagni (space of Larrey)', text: 'Gap between the sternal and costal slips on each side. Transmits the superior epigastric vessels. Site of the anterior (Morgagni) hernia, commoner on the right.' }
      ],
      caption: 'Abdominal surface of the diaphragm with the front at the top, so the patient\'s right is on your left. Notice the three openings step backwards as they go down: T8, T10, T12.' },

    { t: 'facts', title: 'Diaphragm: supply and development',
      items: [
        `Origin in three parts: <b>sternal</b> (two slips from the xiphoid), <b>costal</b> (lower six ribs and cartilages) and <b>lumbar</b> (crura and arcuate ligaments). Insertion is the central tendon.`,
        `Motor supply is <mark>only the phrenic nerve, C3, C4, C5</mark> ("C3, 4, 5 keep the diaphragm alive").`,
        `Sensory: central part by the phrenic, <mark>peripheral part by the lower six intercostal nerves</mark>.`,
        `Irritation of the central diaphragm (blood, pus, air under it) refers pain to the <mark>shoulder tip, the C4 dermatome</mark>, through the supraclavicular nerves.`,
        `The left phrenic nerve pierces the muscle of the left dome. The right passes through the caval opening.`,
        `Development: <mark>septum transversum</mark> (central tendon), pleuroperitoneal membranes, dorsal mesentery of the oesophagus (crura) and the body wall. Its muscle migrates from cervical myotomes 3 to 5, dragging the nerve with it.`,
        `<mark>Bochdalek hernia</mark>: posterolateral, through a persistent pleuroperitoneal canal, commoner on the left. Morgagni hernia: anterior, commoner on the right.`,
        `Levels: <mark>IVC at T8, oesophagus at T10, aorta at T12</mark>. Letter count helps: vena cava 8, oesophagus 10, aortic hiatus 12.`
      ] },

    { t: 'fig', title: 'Where the lung stops and the pleura stops',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Lower borders: lung 6, 8, 10 and pleura 8, 10, 12</text>
<g class="f-none k-bone w3"><line x1="110" y1="80" x2="560" y2="80"/><line x1="110" y1="107" x2="560" y2="107"/><line x1="110" y1="134" x2="560" y2="134"/><line x1="110" y1="161" x2="560" y2="161"/><line x1="110" y1="188" x2="560" y2="188"/><line x1="110" y1="215" x2="560" y2="215"/><line x1="110" y1="242" x2="560" y2="242"/><line x1="110" y1="269" x2="560" y2="269"/><line x1="110" y1="296" x2="560" y2="296"/><line x1="110" y1="323" x2="560" y2="323"/><line x1="110" y1="350" x2="560" y2="350"/><line x1="110" y1="377" x2="560" y2="377"/></g>
<g text-anchor="end" class="t-s t-soft"><text x="100" y="84">rib 1</text><text x="100" y="111">2</text><text x="100" y="138">3</text><text x="100" y="165">4</text><text x="100" y="192">5</text><text x="100" y="219">6</text><text x="100" y="246">7</text><text x="100" y="273">8</text><text x="100" y="300">9</text><text x="100" y="327">10</text><text x="100" y="354">11</text><text x="100" y="381">12</text></g>
<path d="M120 80 L560 80 L560 331 L490 323 L340 269 L190 215 L120 208 Z" class="f-b k-none o50"/>
<text x="330" y="152" text-anchor="middle" class="t-b t-soft">LUNG</text>
<g data-hs="recess"><path d="M120 208 L190 215 L340 269 L490 323 L560 331 L560 385 L490 377 L340 323 L190 269 L120 240 Z" class="f-a k-none"/><text x="340" y="301" text-anchor="middle" transform="rotate(19.8 340 296)" class="lbl t-s t-b">Costodiaphragmatic recess</text></g>
<g data-hs="lungline"><path d="M120 208 L190 215 L340 269 L490 323 L560 331" class="f-none k-B w4 rnd"/><circle cx="190" cy="215" r="7" class="f-B k-ink w1"/><circle cx="340" cy="269" r="7" class="f-B k-ink w1"/><circle cx="490" cy="323" r="7" class="f-B k-ink w1"/><text x="575" y="318" class="lbl">Lung border</text><text x="575" y="334" class="lbl t-s">ribs 6, 8, 10</text></g>
<g data-hs="pleuraline"><path d="M120 240 L190 269 L340 323 L490 377 L560 385" class="f-none k-C w4 rnd"/><circle cx="190" cy="269" r="7" class="f-C k-ink w1"/><circle cx="340" cy="323" r="7" class="f-C k-ink w1"/><circle cx="490" cy="377" r="7" class="f-C k-ink w1"/><text x="575" y="378" class="lbl">Pleural reflection</text><text x="575" y="394" class="lbl t-s">ribs 8, 10, 12</text></g>
<g data-hs="mcl"><line x1="190" y1="72" x2="190" y2="398" class="f-none k-ink w2 dash"/><text x="190" y="416" text-anchor="middle" class="lbl t-s">Midclavicular line</text></g>
<g data-hs="mal"><line x1="340" y1="72" x2="340" y2="398" class="f-none k-ink w2 dash"/><text x="340" y="416" text-anchor="middle" class="lbl t-s">Midaxillary line</text></g>
<g data-hs="scap"><line x1="490" y1="72" x2="490" y2="398" class="f-none k-ink w2 dash"/><text x="490" y="416" text-anchor="middle" class="lbl t-s">Scapular line</text></g>
<g data-hs="dome"><path d="M126 80 C136 34 222 34 250 80 Z" class="f-b k-B w3"/><rect x="118" y="60" width="176" height="10" rx="5" class="f-bone k-ink w1"/><text x="304" y="52" class="lbl">Cervical pleura: 2.5 cm above</text><text x="304" y="68" class="lbl t-s">the medial third of the clavicle</text></g>
<text x="120" y="434" class="t-s t-soft">front (sternum)</text><text x="560" y="434" text-anchor="end" class="t-s t-soft">back (spine)</text>
</svg>`,
      hotspots: [
        { id: 'lungline', label: 'Lower border of the lung', text: 'In quiet breathing it crosses the 6th rib in the midclavicular line, the 8th rib in the midaxillary line and the 10th rib in the scapular line (about 2 cm from the midline at T10).' },
        { id: 'pleuraline', label: 'Lower limit of the pleura', text: 'Two ribs lower than the lung at every line: 8th rib midclavicular, 10th rib midaxillary, 12th rib at the back. Behind, it dips below the 12th rib, so the pleura is at risk in a posterior approach to the kidney.' },
        { id: 'recess', label: 'Costodiaphragmatic recess', text: 'The slit of pleural cavity between the two lines, where costal pleura lies against diaphragmatic pleura. It is the lowest part of the sac, where fluid collects first, and it is where a tap is aimed.' },
        { id: 'mcl', label: 'Midclavicular line', text: 'Lung at rib 6, pleura at rib 8. The apex beat lies just medial to this line in the 5th left space.' },
        { id: 'mal', label: 'Midaxillary line', text: 'Lung at rib 8, pleura at rib 10. Chest drains go in here, in the 4th or 5th space (the safe triangle).' },
        { id: 'scap', label: 'Scapular line', text: 'Lung at rib 10, pleura at rib 12. The oblique fissure starts behind near the spine of T3 or T4 and follows roughly the 6th rib forwards.' },
        { id: 'dome', label: 'Cervical pleura (cupola)', text: 'Rises about 2.5 cm above the medial third of the clavicle, into the root of the neck, because the first rib slopes. It is covered by the suprapleural membrane. A needle or stab wound above the clavicle can cause a pneumothorax.' }
      ],
      caption: 'One side of the chest flattened out, front on the left and back on the right. Notice the pleura always reaches two ribs lower than the lung.' },

    { t: 'facts', title: 'Pleura in eight lines',
      items: [
        `Parietal pleura has four parts: <b>costal, diaphragmatic, mediastinal and cervical</b>.`,
        `Two recesses: <mark>costodiaphragmatic</mark> (the lowest) and <mark>costomediastinal</mark> (in front, largest on the left at the cardiac notch).`,
        `<mark>Sibson's fascia (suprapleural membrane)</mark> runs from the transverse process of C7 to the inner border of the first rib and roofs the thoracic inlet over the cupola.`,
        `<mark>Parietal pleura feels pain</mark>. Costal and peripheral diaphragmatic pleura: intercostal nerves. Mediastinal and central diaphragmatic pleura: <mark>phrenic nerve</mark>.`,
        `<mark>Visceral pleura is insensitive to pain</mark>. It has autonomic supply and shares the blood supply of the lung (bronchial vessels).`,
        `The <mark>pulmonary ligament</mark> is a loose double fold of pleura hanging below the lung root. It gives the pulmonary veins room to swell.`,
        `In front, both pleurae meet at the sternal angle and run down together to the 4th cartilage. The left then swerves out to the 6th cartilage, leaving the bare area of the pericardium.`
      ] },

    { t: 'photo', title: 'Diaphragm: Gray\'s plate',
      file: 'Gray391.png',
      caption: `<p>The classic view of the diaphragm from below. Find the <b>trefoil central tendon</b> with the caval opening in it, the oesophageal opening surrounded by fibres of the right crus, and the aorta slipping behind the crura. At the back, trace the arches over psoas (medial arcuate ligament) and quadratus lumborum (lateral arcuate ligament).</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of the under surface of the diaphragm showing its openings and crura' },

    { t: 'fig', title: 'The two lung roots',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="24" class="t-h">What sits where in each hilum</text>
<text x="180" y="48" text-anchor="middle" class="t-s t-b">RIGHT ROOT (front is on the left)</text>
<text x="540" y="48" text-anchor="middle" class="t-s t-b">LEFT ROOT (front is on the right)</text>
<ellipse cx="180" cy="290" rx="125" ry="175" class="f-c k-ink w2"/>
<ellipse cx="540" cy="290" rx="125" ry="175" class="f-c k-ink w2"/>
<g data-hs="azygos"><path d="M338 440 C340 250 322 100 200 88 C140 84 85 100 60 142" class="f-none k-vein w8 rnd"/><text x="190" y="74" text-anchor="middle" class="lbl t-vein">Arch of azygos vein</text></g>
<g data-hs="aortarch"><path d="M382 440 C378 250 392 100 520 88 C580 84 640 100 664 146" class="f-none k-art w12 rnd"/><text x="540" y="72" text-anchor="middle" class="lbl t-art">Arch of aorta</text></g>
<g data-hs="epart"><circle cx="230" cy="185" r="36" class="f-white k-ink w3"/><text x="230" y="182" text-anchor="middle" class="lbl t-s">Eparterial</text><text x="230" y="196" text-anchor="middle" class="lbl t-s">bronchus</text></g>
<g data-hs="rpa"><ellipse cx="145" cy="225" rx="42" ry="34" class="f-vein k-ink w2"/><text x="145" y="222" text-anchor="middle" class="lbl t-s t-inv">Pulmonary</text><text x="145" y="236" text-anchor="middle" class="lbl t-s t-inv">artery</text></g>
<g data-hs="hypart"><circle cx="232" cy="275" r="38" class="f-white k-ink w3"/><text x="232" y="272" text-anchor="middle" class="lbl t-s">Hyparterial</text><text x="232" y="286" text-anchor="middle" class="lbl t-s">bronchus</text></g>
<g data-hs="lpa"><ellipse cx="540" cy="190" rx="46" ry="34" class="f-vein k-ink w2"/><text x="540" y="187" text-anchor="middle" class="lbl t-s t-inv">Pulmonary</text><text x="540" y="201" text-anchor="middle" class="lbl t-s t-inv">artery</text></g>
<g data-hs="lbr"><circle cx="495" cy="280" r="40" class="f-white k-ink w3"/><text x="495" y="277" text-anchor="middle" class="lbl t-s">Principal</text><text x="495" y="291" text-anchor="middle" class="lbl t-s">bronchus</text></g>
<g data-hs="veins"><ellipse cx="130" cy="310" rx="42" ry="32" class="f-art k-ink w2"/><text x="130" y="307" text-anchor="middle" class="lbl t-s t-inv">Superior</text><text x="130" y="321" text-anchor="middle" class="lbl t-s t-inv">pulm. vein</text><ellipse cx="185" cy="395" rx="44" ry="32" class="f-art k-ink w2"/><text x="185" y="392" text-anchor="middle" class="lbl t-s t-inv">Inferior</text><text x="185" y="406" text-anchor="middle" class="lbl t-s t-inv">pulm. vein</text><ellipse cx="592" cy="285" rx="40" ry="32" class="f-art k-ink w2"/><text x="592" y="282" text-anchor="middle" class="lbl t-s t-inv">Superior</text><text x="592" y="296" text-anchor="middle" class="lbl t-s t-inv">pulm. vein</text><ellipse cx="540" cy="390" rx="44" ry="32" class="f-art k-ink w2"/><text x="540" y="387" text-anchor="middle" class="lbl t-s t-inv">Inferior</text><text x="540" y="401" text-anchor="middle" class="lbl t-s t-inv">pulm. vein</text></g>
<g data-hs="phrenic"><line x1="34" y1="170" x2="34" y2="462" class="f-none k-nerve w4 rnd"/><line x1="692" y1="170" x2="692" y2="462" class="f-none k-nerve w4 rnd"/><text x="6" y="484" class="lbl">Phrenic n.</text><text x="714" y="484" text-anchor="end" class="lbl">Phrenic n.</text></g>
<g data-hs="vagus"><line x1="314" y1="250" x2="314" y2="462" class="f-none k-nerve2 w4 rnd"/><line x1="406" y1="250" x2="406" y2="462" class="f-none k-nerve2 w4 rnd"/><text x="318" y="484" text-anchor="end" class="lbl">Vagus n.</text><text x="402" y="484" class="lbl">Vagus n.</text></g>
<text x="360" y="508" text-anchor="middle" class="t-s t-soft">pulmonary artery drawn blue (deoxygenated), pulmonary veins red</text>
</svg>`,
      hotspots: [
        { id: 'epart', label: 'Eparterial bronchus (right upper lobe)', text: 'Only the right lung has a bronchus above the pulmonary artery. So on the right, from above down: eparterial bronchus, artery, hyparterial bronchus, inferior pulmonary vein.' },
        { id: 'rpa', label: 'Right pulmonary artery', text: 'Lies between the two bronchi on the right, in front of the hyparterial bronchus. Front to back in both roots the order is vein, artery, bronchus.' },
        { id: 'hypart', label: 'Hyparterial bronchus', text: 'The continuation of the right principal bronchus below the artery. The bronchus is always the most posterior structure and is recognised by its cartilage.' },
        { id: 'lpa', label: 'Left pulmonary artery', text: 'On the left the artery is the highest structure: artery, bronchus, inferior vein from above down. It is tied to the aortic arch by the ligamentum arteriosum.' },
        { id: 'lbr', label: 'Left principal bronchus', text: 'Longer (about 5 cm), narrower and more oblique than the right. It passes below the arch of the aorta and in front of the oesophagus.' },
        { id: 'veins', label: 'Pulmonary veins', text: 'Two on each side. The superior vein is the most anterior structure in the root, the inferior vein is the lowest. They carry oxygenated blood to the left atrium.' },
        { id: 'azygos', label: 'Arch of the azygos vein', text: 'Arches over the root of the right lung at T4 to enter the superior vena cava. Occasionally it cuts into the apex to make an azygos lobe.' },
        { id: 'aortarch', label: 'Arch of the aorta', text: 'Arches over the root of the left lung, and the descending aorta then runs down behind it. Both leave grooves on the left lung.' },
        { id: 'phrenic', label: 'Phrenic nerve', text: 'Passes in front of the lung root on both sides, with the pericardiacophrenic vessels, between pericardium and mediastinal pleura.' },
        { id: 'vagus', label: 'Vagus nerve', text: 'Passes behind the lung root on both sides and breaks up into the posterior pulmonary plexus. Phrenic in front, vagus behind.' }
      ],
      caption: 'Each hilum as you see it on the mediastinal surface of the removed lung. Notice the right side has a bronchus above the artery and the left does not.' },

    { t: 'photo', title: 'Right lung, mediastinal surface',
      file: 'Gray972.png',
      caption: `<p>Match this plate to the diagram. The hilum is the wedge-shaped area in the middle, with the <b>pulmonary ligament</b> trailing below it. Look for the groove of the <mark>azygos vein</mark> arching over the root, the groove for the superior vena cava in front of it and the shallow cardiac impression made by the right atrium. The oesophagus leaves a groove behind the root.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of the mediastinal surface of the right lung with hilum and impressions' },

    { t: 'facts', title: 'Lungs, trachea and bronchi',
      items: [
        `Right lung: <b>three lobes</b>, oblique and horizontal fissures. Left lung: two lobes, oblique fissure only, with a <mark>cardiac notch and lingula</mark>.`,
        `The horizontal fissure runs along the <b>4th costal cartilage</b> and meets the oblique fissure in the midaxillary line.`,
        `Impressions on the right lung are mostly venous: SVC, azygos, right atrium, IVC, plus oesophagus and trachea. On the left they are arterial: <mark>arch and descending aorta</mark>, left subclavian, left ventricle.`,
        `Trachea: from <mark>C6 to the T4-T5 level</mark>, where it ends at the carina.`,
        `The <mark>right principal bronchus is wider, shorter (2.5 cm) and more vertical</mark> (about 25 degrees). Inhaled foreign bodies go right.`,
        `<mark>Bronchial arteries: one on the right</mark> (from the third right posterior intercostal artery) and <mark>two on the left</mark> (from the descending aorta). They supply the airways as far as the respiratory bronchioles.`,
        `Lymph: superficial and deep plexuses drain to the <b>bronchopulmonary (hilar) nodes</b>, then tracheobronchial nodes, then the bronchomediastinal trunks.`,
        `Nerves: pulmonary plexuses. <mark>Vagus constricts the bronchi</mark> and is secretomotor. Sympathetic fibres (T2 to T5) dilate them.`
      ] },

    { t: 'table', title: 'Bronchopulmonary segments',
      head: ['Lobe', 'Right lung (10)', 'Left lung (8 to 10)'],
      rows: [
        ['Upper', 'Apical, posterior, anterior', 'Apicoposterior, anterior'],
        ['Middle or lingula', 'Lateral, medial', 'Superior lingular, inferior lingular'],
        ['Lower, top', 'Superior (apical)', 'Superior (apical)'],
        ['Lower, base', 'Medial basal, anterior basal, lateral basal, posterior basal', 'Anteromedial basal, lateral basal, posterior basal'],
        ['Shape and supply', 'Pyramidal, apex at the hilum', 'Own segmental (tertiary) bronchus and artery'],
        ['Veins', 'Run between segments', 'So the <mark>veins are intersegmental</mark>, the surgeon\'s plane']
      ] },

    { t: 'reveal', title: 'Where does the peanut go?',
      q: 'A drowsy patient lying on his back aspirates. Which segment is most likely to collapse, and why does posture change the answer?',
      a: `<p>The right lung, because the right bronchus is wider and more in line with the trachea. <b>Lying supine</b>: the <mark>superior (apical) segment of the right lower lobe</mark>, whose bronchus points straight backwards. Lying on the right side: the posterior segment of the right upper lobe. <b>Sitting or standing</b>: the <mark>posterior basal segment of the right lower lobe</mark>, the most dependent one.</p>` },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Referred pain from the pleura and diaphragm', p: 'Costal pleurisy is felt in the chest or abdominal wall along the intercostal nerve. Irritation of the central diaphragm or mediastinal pleura travels in the phrenic nerve and is felt at the shoulder tip (C4).' },
        { h: 'Chest drain and the safe triangle', p: 'The drain goes in the 4th or 5th space between the anterior and midaxillary lines, behind pectoralis major and in front of latissimus dorsi, over the top of the lower rib. This avoids the main bundle and the long thoracic nerve.' },
        { h: 'Internal thoracic artery graft', p: 'The artery runs about 1.25 cm from the sternal margin, behind the upper six cartilages. The left one is mobilised and joined to the anterior interventricular artery in coronary bypass surgery.' }
      ] }
  ],
  cards: [
    { q: 'Which ribs are typical?', a: 'Ribs 3 to 9.' },
    { q: 'Structures in front of the neck of the first rib, medial to lateral?', a: 'Sympathetic chain, first posterior intercostal vein, superior intercostal artery, T1 nerve (SVAN).' },
    { q: 'Vertebral level of the sternal angle?', a: 'Disc between T4 and T5; second costal cartilage in front.' },
    { q: 'Order of structures in the costal groove from above down?', a: 'Vein, artery, nerve.' },
    { q: 'Between which muscle layers does the intercostal neurovascular bundle run?', a: 'Internal intercostal and innermost intercostal.' },
    { q: 'What is the intercostobrachial nerve?', a: 'Lateral cutaneous branch of the second intercostal nerve (T2).' },
    { q: 'Source of the posterior intercostal arteries of the first two spaces?', a: 'Superior intercostal artery, from the costocervical trunk.' },
    { q: 'Where does the internal thoracic artery end, and as what?', a: 'Sixth intercostal space: superior epigastric and musculophrenic arteries.' },
    { q: 'What passes through the caval opening and at which level?', a: 'IVC and right phrenic nerve, at T8.' },
    { q: 'What passes through the aortic hiatus?', a: 'Aorta, thoracic duct and azygos vein, at T12.' },
    { q: 'Which structure passes behind the medial arcuate ligament?', a: 'The sympathetic chain (over psoas major).' },
    { q: 'Lower border of the lung in the three lines?', a: 'Ribs 6, 8 and 10 (pleura: 8, 10, 12).' },
    { q: 'Nerve supply of the mediastinal pleura?', a: 'Phrenic nerve.' },
    { q: 'Attachments of Sibson\'s fascia?', a: 'Transverse process of C7 to the inner border of the first rib.' },
    { q: 'Which vessel arches over the root of the right lung?', a: 'The azygos vein (the aortic arch on the left).' },
    { q: 'Which structures of a bronchopulmonary segment are intersegmental?', a: 'The pulmonary veins.' },
    { q: 'Number and origin of bronchial arteries?', a: 'One right (third right posterior intercostal), two left (descending aorta).' },
    { q: 'Segment most often affected by aspiration when supine?', a: 'Superior segment of the right lower lobe.' }
  ],
  quiz: [
    { q: 'During pleural aspiration the needle is passed along the upper border of the rib below. This is done to avoid injury to the:',
      opts: ['Collateral branches of the intercostal vessels', 'Main intercostal neurovascular bundle', 'Internal thoracic artery', 'Long thoracic nerve'],
      ans: 1, why: 'The main vein, artery and nerve run in the costal groove along the lower border of the rib above. The small collateral branches do run along the upper border of the rib below, but they are much less important.' },
    { q: 'The intercostal neurovascular bundle lies between the:',
      opts: ['Skin and external intercostal', 'External and internal intercostal muscles', 'Innermost intercostal and endothoracic fascia', 'Internal and innermost intercostal muscles'],
      ans: 3, why: 'The neurovascular plane of the chest wall is between the middle and innermost muscle layers, just as it is between internal oblique and transversus in the abdomen.' },
    { q: 'All of the following pass through the aortic opening of the diaphragm EXCEPT:',
      opts: ['Thoracic duct', 'Azygos vein', 'Vagal trunks', 'Aorta'],
      ans: 2, why: 'The vagal trunks accompany the oesophagus through the oesophageal opening at T10. The aortic hiatus at T12 transmits the aorta, thoracic duct and azygos vein.' },
    { q: 'A 30-year-old man with a ruptured spleen complains of pain at the tip of his left shoulder. The pain is carried by the:',
      opts: ['Phrenic nerve', 'Left vagus nerve', 'Lower intercostal nerves', 'Greater splanchnic nerve'],
      ans: 0, why: 'Blood irritates the peritoneum under the central diaphragm, supplied by the phrenic nerve (C3, 4, 5). The pain is referred to the C4 dermatome over the shoulder (Kehr sign).' },
    { q: 'Regarding the first rib, which statement is correct?',
      opts: ['The subclavian artery grooves it in front of the scalene tubercle', 'It has two demifacets on its head', 'The subclavian vein grooves it in front of the scalene tubercle', 'It is the longest of the true ribs'],
      ans: 2, why: 'Scalenus anterior attaches to the scalene tubercle. The vein passes in front of the muscle and the artery with the lower trunk behind it. The first rib is the shortest and has a single facet.' },
    { q: 'In the midaxillary line, the lower border of the lung and the lower limit of the pleura lie at the level of ribs:',
      opts: ['6 and 8', '10 and 12', '8 and 12', '8 and 10'],
      ans: 3, why: 'Lung: 6, 8, 10. Pleura: 8, 10, 12, in the midclavicular, midaxillary and scapular lines. The gap between them is the costodiaphragmatic recess.' },
    { q: 'Pain from inflammation of the mediastinal pleura is carried by the:',
      opts: ['Intercostal nerves', 'Phrenic nerve', 'Vagus nerve', 'Sympathetic trunk'],
      ans: 1, why: 'Mediastinal and central diaphragmatic pleura are supplied by the phrenic nerve. Costal and peripheral diaphragmatic pleura are supplied by intercostal nerves. Visceral pleura is insensitive to pain.' },
    { q: 'At the hilum of the right lung, the structure lying highest is the:',
      opts: ['Eparterial bronchus', 'Pulmonary artery', 'Superior pulmonary vein', 'Hyparterial bronchus'],
      ans: 0, why: 'On the right the upper lobe (eparterial) bronchus lies above the pulmonary artery. On the left the pulmonary artery is the highest structure.' },
    { q: 'A child inhales a peanut while sitting upright. It is most likely to lodge in the:',
      opts: ['Left principal bronchus', 'Apical segment of the right upper lobe', 'Posterior basal segment of the right lower lobe', 'Lingula'],
      ans: 2, why: 'The right principal bronchus is wider, shorter and more vertical. In the upright posture the most dependent segment is the posterior basal segment of the right lower lobe.' },
    { q: 'Which of the following is NOT true of a bronchopulmonary segment?',
      opts: ['It is pyramidal with its apex towards the hilum', 'It is aerated by a tertiary bronchus', 'It has its own segmental artery', 'It is drained by its own segmental vein running in its centre'],
      ans: 3, why: 'The pulmonary veins run in the intersegmental planes and drain adjacent segments. That is why a segment is not a completely independent vascular unit.' },
    { q: 'The anterior intercostal arteries of the 8th space arise from the:',
      opts: ['Musculophrenic artery', 'Internal thoracic artery', 'Superior epigastric artery', 'Descending thoracic aorta'],
      ans: 0, why: 'The internal thoracic artery supplies the upper six spaces. The musculophrenic artery supplies the 7th, 8th and 9th. The aorta gives posterior, not anterior, intercostal arteries.' },
    { q: 'Which event does NOT occur at the level of the sternal angle?',
      opts: ['Bifurcation of the trachea', 'Beginning of the arch of the aorta', 'Passage of the inferior vena cava through the diaphragm', 'Entry of the azygos vein into the superior vena cava'],
      ans: 2, why: 'The IVC pierces the central tendon at T8. The sternal angle plane (T4-T5) marks the carina, both ends of the aortic arch and the azygos arch.' },
    { q: 'The subcostal nerve enters the abdomen by passing behind the:',
      opts: ['Medial arcuate ligament', 'Median arcuate ligament', 'Right crus', 'Lateral arcuate ligament'],
      ans: 3, why: 'The lateral arcuate ligament bridges quadratus lumborum and the subcostal nerve and vessels pass behind it. The sympathetic chain passes behind the medial arcuate ligament.' },
    { q: 'A newborn has respiratory distress, a scaphoid abdomen and bowel sounds in the left chest. The defect is most likely due to failure of the:',
      opts: ['Septum transversum to form', 'Pleuroperitoneal membrane to close the pleuroperitoneal canal', 'Sternal and costal slips to fuse', 'Oesophageal hiatus to narrow'],
      ans: 1, why: 'This is a posterolateral (Bochdalek) hernia, commoner on the left, through a persistent pleuroperitoneal canal. A gap between sternal and costal slips gives the anterior Morgagni hernia.' }
  ]
});
