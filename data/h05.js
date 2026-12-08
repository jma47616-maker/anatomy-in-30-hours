ANAT.lesson({
  id: 'h05',
  hour: 5,
  module: 'neuro',
  title: 'Spinal cord: the cable and its lanes',
  hook: 'The cord is a cable with fixed lanes. Know which lane carries what and where it crosses, and every cord lesion becomes simple arithmetic.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Think of the spinal cord as a thick <b>telephone cable</b> running down a bony tunnel. In the middle sits a butterfly of grey matter: that is the local exchange, where wires plug in and out at every floor. Around it is white matter: the long-distance lanes.</p>
<p>Lanes going <b>up</b> carry feeling. Lanes coming <b>down</b> carry orders for movement. Each lane has one job and one fixed seat in the cable, and each lane crosses to the other side at one known place. Fine touch climbs on the same side and crosses high up in the medulla. Pain crosses almost at once, in the cord itself. Movement orders cross low in the medulla. Cut the cable anywhere and you can predict the result just by asking: which lanes sit here, and have they crossed yet?</p>` },

    { t: 'table', title: 'First, where the brain parts come from',
      head: ['Primary vesicle', 'Secondary vesicle', 'Adult derivative', 'Cavity'],
      rows: [
        ['Prosencephalon (forebrain)', 'Telencephalon', 'Cerebral hemispheres, basal ganglia', 'Lateral ventricles'],
        ['Prosencephalon', 'Diencephalon', 'Thalamus, hypothalamus, epithalamus, retina and optic nerve, neurohypophysis', 'Third ventricle'],
        ['Mesencephalon (midbrain)', 'Mesencephalon', 'Midbrain', 'Cerebral aqueduct'],
        ['Rhombencephalon (hindbrain)', 'Metencephalon', 'Pons and cerebellum', 'Upper fourth ventricle'],
        ['Rhombencephalon', 'Myelencephalon', 'Medulla oblongata', 'Lower fourth ventricle'],
        ['Caudal neural tube', 'None', 'Spinal cord', 'Central canal']
      ] },

    { t: 'facts', title: 'Plates, length and where the cord ends',
      items: [
        'The neural tube wall has a dorsal <b>alar plate</b> (sensory) and a ventral <b>basal plate</b> (motor), separated by the <mark>sulcus limitans</mark>. Dorsal horn comes from alar, ventral and lateral horns from basal.',
        'Three primary vesicles are present in week 4 and five secondary vesicles in week 5. The cerebellum grows from the alar plates (rhombic lips) of the metencephalon.',
        'The cord runs from the foramen magnum to the <mark>lower border of L1</mark> in the adult (often quoted as the L1 to L2 disc). In the <mark>newborn it reaches L3</mark>. Up to the third fetal month it fills the whole canal.',
        'The tapered end is the <b>conus medullaris</b>. From its tip the <b>filum terminale</b> (pia, about 20 cm) runs down: filum internum inside the dural sac to S2, filum externum from S2 to the back of the coccyx.',
        'The dural sac and the <mark>subarachnoid space end at S2</mark>. Between L1 and S2 the sac holds only CSF, the filum and the <b>cauda equina</b> (lumbar, sacral and coccygeal roots).',
        'There are <b>31 pairs</b> of spinal nerves: 8 cervical, 12 thoracic, 5 lumbar, 5 sacral, 1 coccygeal. C1 to C7 leave above their own vertebra, C8 below C7, all others below their own vertebra.',
        'Two swellings feed the limbs: the <b>cervical enlargement</b> (C5 to T1, brachial plexus) and the <b>lumbar enlargement</b> (L2 to S3, lumbosacral plexus).',
        'Cord segments lie higher than their vertebrae. The spine of T10 lies over segments L1 and L2, and the spine of L1 lies over the sacral and coccygeal segments.'
      ] },

    { t: 'photo', title: 'The real thing: conus and cauda equina',
      file: 'Gray662.png',
      caption: `The dura has been slit open from behind. Find the tapered <b>conus medullaris</b> at the top, then the silvery <b>filum terminale</b> running down the middle of the bundle of roots. That horse's tail of lumbar and sacral roots is the <mark>cauda equina</mark>, and it is all a lumbar puncture needle meets below L2.`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of the lower end of the spinal cord with the cauda equina and filum terminale seen from behind, dura opened' },

    { t: 'steps', title: 'Lumbar puncture: what the needle meets',
      items: [
        { h: 'Pick the level', p: 'A line joining the highest points of the iliac crests crosses the L4 spine. The needle goes in at the L3 to L4 or L4 to L5 space in an adult, safely below the cord. In an infant use L4 to L5, because the cord ends lower.' },
        { h: 'Skin and fascia', p: 'Skin, then superficial fascia, in the midline with the spine flexed to open the spaces.' },
        { h: 'Three ligaments', p: 'Supraspinous ligament, interspinous ligament, then the tough yellow ligamentum flavum, which gives the first "give".' },
        { h: 'Epidural space', p: 'Fat and the internal vertebral venous plexus. Epidural anaesthetic is placed here. A bloody tap comes from these veins.' },
        { h: 'Dura and arachnoid', p: 'They are pierced together, with a second "give". The subdural space is only a potential space.' },
        { h: 'Subarachnoid space', p: 'CSF flows out. The roots of the cauda equina float aside, so they are rarely injured. The pia is not pierced.' }
      ] },

    { t: 'facts', title: 'Coverings and the spinal nerve',
      items: [
        'Spinal dura is a single (meningeal) layer. Outside it is a true <b>epidural space</b>. In the skull the dura is two-layered and the epidural space is only potential.',
        '<mark>Ligamentum denticulatum</mark>: 21 pairs of tooth-like pial ledges that pin the cord to the dura. They lie <b>between the dorsal and ventral roots</b> and guide the surgeon in cordotomy.',
        'Other pial thickenings: the linea splendens along the anterior median fissure, and the filum terminale.',
        'A <b>dorsal root</b> (sensory, with the dorsal root ganglion) and a <b>ventral root</b> (motor) join in the intervertebral foramen to form a mixed spinal nerve, which at once divides into dorsal and ventral rami.',
        'Dorsal root ganglion cells are pseudounipolar and come from the neural crest. They are the first-order neurons for every sensation from the body.',
        'A ventral root carries somatic motor fibres at all levels, sympathetic preganglionic fibres at T1 to L2, and parasympathetic preganglionic fibres at S2 to S4.'
      ] },

    { t: 'fig', title: 'The grey butterfly, one wing enlarged',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Grey matter of one half of the cord</text>
<text x="20" y="48" class="t-s t-soft">dorsal (sensory) at the top, ventral (motor) at the bottom</text>
<line x1="150" y1="60" x2="150" y2="500" class="f-none k-soft w1 dash"/>
<text x="144" y="76" text-anchor="end" class="t-s t-soft">midline</text>
<path d="M150,250 L230,240 C260,190 290,120 310,60 L370,66 C372,130 365,190 350,235 C400,240 440,255 445,275 C440,292 410,300 390,305 C430,340 450,400 430,450 C400,490 320,490 280,455 C245,420 235,350 232,300 L150,292 Z" class="f-grey k-ink w2"/>
<g data-hs="lam1"><ellipse cx="340" cy="72" rx="28" ry="8" class="f-A k-ink w1"/><line x1="368" y1="70" x2="486" y2="62" class="lead"/><text x="490" y="66" class="lbl">Lamina I: marginal zone</text></g>
<g data-hs="sg"><ellipse cx="335" cy="100" rx="32" ry="15" class="f-C k-ink w1"/><line x1="367" y1="99" x2="486" y2="96" class="lead"/><text x="490" y="100" class="lbl">II: substantia gelatinosa</text></g>
<g data-hs="np"><ellipse cx="322" cy="157" rx="34" ry="30" class="f-b k-ink w1"/><line x1="356" y1="155" x2="486" y2="146" class="lead"/><text x="490" y="150" class="lbl">III, IV: nucleus proprius</text></g>
<text x="302" y="218" text-anchor="middle" class="t-s t-inv">V, VI</text>
<g data-hs="clarke"><ellipse cx="262" cy="265" rx="24" ry="18" class="f-D k-ink w1"/><line x1="282" y1="255" x2="486" y2="213" class="lead"/><text x="490" y="210" class="lbl">Clarke's column</text><text x="490" y="225" class="lbl t-s">lamina VII, C8 to L3</text></g>
<g data-hs="iml"><ellipse cx="410" cy="273" rx="24" ry="13" class="f-E k-ink w1"/><line x1="434" y1="273" x2="486" y2="274" class="lead"/><text x="490" y="272" class="lbl">Lateral horn: IML</text><text x="490" y="287" class="lbl t-s">T1 to L2 sympathetic</text></g>
<g data-hs="lamx"><circle cx="150" cy="271" r="17" class="f-a k-ink w1"/><circle cx="150" cy="271" r="5" class="f-csf k-ink w1"/><line x1="138" y1="260" x2="100" y2="238" class="lead"/><text x="20" y="232" class="lbl">Lamina X</text></g>
<g data-hs="lat"><ellipse cx="385" cy="400" rx="32" ry="40" class="f-muscle k-ink w1"/><line x1="417" y1="400" x2="486" y2="396" class="lead"/><text x="490" y="394" class="lbl">IX lateral group: limbs</text><text x="490" y="409" class="lbl t-s">only in the enlargements</text></g>
<g data-hs="med"><ellipse cx="285" cy="400" rx="28" ry="34" class="f-muscle2 k-ink w1"/><line x1="272" y1="430" x2="232" y2="492" class="lead"/><text x="60" y="508" class="lbl">IX medial group: axial muscles</text></g>
<text x="20" y="330" class="t-s t-b">Named motor nuclei</text>
<text x="20" y="348" class="t-s">Phrenic: C3 to C5</text>
<text x="20" y="364" class="t-s">Spinal XI: C1 to C5</text>
<text x="20" y="380" class="t-s">Onuf: S2 to S4</text>
<text x="20" y="404" class="t-s t-soft">flexor cells lie dorsal,</text>
<text x="20" y="418" class="t-s t-soft">extensor cells ventral</text>
<text x="335" y="452" text-anchor="middle" class="t-s t-inv">VIII, IX</text>
</svg>`,
      hotspots: [
        { id: 'lam1', label: 'Lamina I (posteromarginal nucleus)', text: 'The cap of the dorsal horn. Receives fast pain and temperature fibres and contributes to the spinothalamic tract.' },
        { id: 'sg', label: 'Substantia gelatinosa (lamina II)', text: 'Receives slow pain (C fibres) and temperature. It is the "gate" where pain is modulated, rich in opioid receptors. Present at all levels.' },
        { id: 'np', label: 'Nucleus proprius (laminae III and IV)', text: 'The main body of the dorsal horn. Receives touch and pressure and gives rise to many spinothalamic fibres. Present at all levels.' },
        { id: 'clarke', label: 'Clarke\'s column (nucleus dorsalis)', text: 'Medial part of lamina VII at the base of the dorsal horn, from C8 to L3. Its axons form the dorsal spinocerebellar tract of the same side: unconscious proprioception from the lower limb.' },
        { id: 'iml', label: 'Intermediolateral nucleus (lateral horn)', text: 'Preganglionic sympathetic neurons, T1 to L2. Fibres leave by the ventral root and white ramus. A similar sacral parasympathetic group sits at S2 to S4 but makes no visible horn.' },
        { id: 'lamx', label: 'Lamina X (grey commissure)', text: 'Grey matter around the central canal. Just in front of it lies the anterior white commissure, where spinothalamic fibres cross. This is the spot a syrinx destroys first.' },
        { id: 'lat', label: 'Lateral motor group', text: 'Lower motor neurons for limb muscles, so it exists only in the cervical and lumbar enlargements. Distal muscles are represented most laterally.' },
        { id: 'med', label: 'Medial motor group', text: 'Lower motor neurons for axial (neck and trunk) muscles. Present throughout the length of the cord.' }
      ],
      caption: 'Right half of the cord grey matter in transverse section. Notice that sensory nuclei stack in the dorsal horn, autonomic cells sit in the lateral horn, and motor cells fill the ventral horn.' },

    { t: 'facts', title: 'Grey matter one-liners',
      items: [
        'Rexed divided the grey matter into <b>ten laminae</b>: I to VI dorsal horn, VII intermediate zone, VIII and IX ventral horn, X around the central canal.',
        '<mark>Substantia gelatinosa = lamina II</mark>. Nucleus proprius = laminae III and IV. Clarke\'s column and the intermediolateral nucleus both belong to lamina VII.',
        '<b>Clarke\'s column (C8 to L3)</b> relays unconscious proprioception to the cerebellum. Above C8 the same job is done by the accessory cuneate nucleus in the medulla.',
        '<b>Phrenic nucleus</b>: C3, C4, C5, in the ventral horn. A cord injury above C3 stops the diaphragm.',
        '<b>Spinal accessory nucleus</b>: C1 to C5, supplies sternocleidomastoid and trapezius.',
        '<mark>Onuf\'s nucleus (S2 to S4)</mark> supplies the external urethral and anal sphincters through the pudendal nerve. It is classically spared in motor neuron disease.',
        'Alpha motor neurons supply extrafusal fibres. Gamma motor neurons supply muscle spindles and set tone. Renshaw cells are inhibitory interneurons that damp the alpha neurons.'
      ] },

    { t: 'fig', title: 'The lanes: tracts in a cross-section',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Transverse section of the cord: who sits where</text>
<text x="20" y="48" class="t-s t-soft">pink and red lanes come down, every other colour goes up</text>
<g transform="translate(270,275)">
<ellipse cx="0" cy="0" rx="200" ry="170" class="f-white k-ink w2"/>
<text x="0" y="-196" text-anchor="middle" class="t-s t-soft">DORSAL</text>
<g data-hs="grac"><path d="M2,-168 C12,-168 22,-166 30,-164 L14,-30 L2,-28 Z" class="f-B k-ink w1"/><g transform="scale(-1,1)"><path d="M2,-168 C12,-168 22,-166 30,-164 L14,-30 L2,-28 Z" class="f-B k-ink w1"/></g><line x1="-16" y1="-140" x2="-66" y2="-180" class="lead"/><text x="-70" y="-181" text-anchor="end" class="lbl">Gracile (medial, leg)</text></g>
<g data-hs="cun"><path d="M34,-163 C44,-161 52,-158 58,-155 L40,-60 L24,-30 L18,-30 Z" class="f-b k-ink w1"/><g transform="scale(-1,1)"><path d="M34,-163 C44,-161 52,-158 58,-155 L40,-60 L24,-30 L18,-30 Z" class="f-b k-ink w1"/></g><line x1="46" y1="-158" x2="90" y2="-180" class="lead"/><text x="94" y="-181" class="lbl">Cuneate (lateral, arm)</text></g>
<path d="M0,-20 L25,-25 C40,-60 55,-110 62,-150 L82,-146 C85,-100 80,-55 75,-25 C100,-10 108,10 106,40 C108,80 98,112 72,116 C48,120 34,90 30,50 C28,35 20,22 0,20 Z" class="f-grey k-ink w1"/>
<g transform="scale(-1,1)"><path d="M0,-20 L25,-25 C40,-60 55,-110 62,-150 L82,-146 C85,-100 80,-55 75,-25 C100,-10 108,10 106,40 C108,80 98,112 72,116 C48,120 34,90 30,50 C28,35 20,22 0,20 Z" class="f-grey k-ink w1"/></g>
<line x1="0" y1="36" x2="0" y2="170" class="f-none k-ink w2"/>
<circle cx="0" cy="0" r="4" class="f-csf k-ink w1"/>
<g data-hs="lcst"><ellipse cx="125" cy="-70" rx="30" ry="38" class="f-C k-ink w1"/><ellipse cx="-125" cy="-70" rx="30" ry="38" class="f-C k-ink w1"/><line x1="155" y1="-70" x2="226" y2="-70" class="lead"/><text x="230" y="-66" class="lbl">Lateral corticospinal</text></g>
<ellipse cx="135" cy="-14" rx="20" ry="12" class="f-c k-ink w1"/><ellipse cx="-135" cy="-14" rx="20" ry="12" class="f-c k-ink w1"/>
<line x1="155" y1="-14" x2="226" y2="-22" class="lead"/><text x="230" y="-18" class="t-s">Rubrospinal</text>
<g data-hs="dsc"><path d="M109,-131 A190,160 0 0 1 188,-22" class="f-none k-D w12"/><path d="M-109,-131 A190,160 0 0 0 -188,-22" class="f-none k-D w12"/><line x1="162" y1="-93" x2="226" y2="-126" class="lead"/><text x="230" y="-124" class="lbl">Dorsal spinocerebellar</text></g>
<g data-hs="vsc"><path d="M189,14 A190,160 0 0 1 134,113" class="f-none k-E w12"/><path d="M-189,14 A190,160 0 0 0 -134,113" class="f-none k-E w12"/><line x1="180" y1="62" x2="226" y2="56" class="lead"/><text x="230" y="60" class="lbl">Ventral spinocerebellar</text></g>
<g data-hs="stt"><ellipse cx="140" cy="66" rx="22" ry="28" class="f-A k-ink w1"/><ellipse cx="-140" cy="66" rx="22" ry="28" class="f-A k-ink w1"/><line x1="152" y1="90" x2="226" y2="107" class="lead"/><text x="230" y="111" class="lbl">Lateral spinothalamic</text></g>
<g data-hs="acst"><ellipse cx="16" cy="115" rx="11" ry="32" class="f-art k-ink w1"/><ellipse cx="-16" cy="115" rx="11" ry="32" class="f-art k-ink w1"/><line x1="-18" y1="140" x2="-86" y2="208" class="lead"/><text x="-90" y="219" text-anchor="end" class="lbl">Anterior corticospinal</text></g>
<g data-hs="vest"><ellipse cx="58" cy="140" rx="26" ry="11" class="f-c k-ink w1"/><ellipse cx="-58" cy="140" rx="26" ry="11" class="f-c k-ink w1"/><line x1="64" y1="150" x2="136" y2="208" class="lead"/><text x="140" y="219" class="lbl">Vestibulo-, reticulospinal</text></g>
<g data-hs="awc"><rect x="-14" y="22" width="28" height="9" class="f-D k-ink w1"/><line x1="-12" y1="29" x2="-150" y2="138" class="lead"/><text x="-150" y="152" text-anchor="end" class="lbl">Anterior white</text><text x="-150" y="167" text-anchor="end" class="lbl">commissure</text></g>
<g data-hs="asa"><circle cx="0" cy="182" r="7" class="f-art k-ink w1"/><text x="0" y="207" text-anchor="middle" class="lbl t-art">Anterior spinal artery</text></g>
</g>
<text x="20" y="72" class="t-s t-soft">both halves are identical</text>
</svg>`,
      hotspots: [
        { id: 'grac', label: 'Fasciculus gracilis', text: 'Medial part of the dorsal column. Carries fine touch, vibration and conscious proprioception from the lower limb and lower trunk (below T6). Uncrossed in the cord.' },
        { id: 'cun', label: 'Fasciculus cuneatus', text: 'Lateral part of the dorsal column, present only above T6. Carries the same modalities from the upper trunk and upper limb. Uncrossed in the cord.' },
        { id: 'lcst', label: 'Lateral corticospinal tract', text: 'The main voluntary motor lane, already crossed at the pyramidal decussation. A lesion gives upper motor neuron signs on the same side below the level. Cervical fibres lie medial, sacral lateral.' },
        { id: 'dsc', label: 'Dorsal spinocerebellar tract', text: 'From Clarke\'s column of the same side. Uncrossed. Enters the cerebellum through the inferior cerebellar peduncle with unconscious proprioception from the lower limb.' },
        { id: 'vsc', label: 'Ventral spinocerebellar tract', text: 'Crosses in the cord, climbs to the midbrain, enters by the superior cerebellar peduncle and crosses back. Because it crosses twice it ends on the side it began.' },
        { id: 'stt', label: 'Lateral spinothalamic tract', text: 'Pain and temperature from the opposite side of the body. Sacral fibres lie most superficial and cervical fibres deepest, which explains sacral sparing in tumours growing from inside the cord.' },
        { id: 'acst', label: 'Anterior corticospinal tract', text: 'The minority of pyramidal fibres that did not cross in the medulla. They cross at the segment where they end and mainly supply axial muscles.' },
        { id: 'vest', label: 'Extrapyramidal lanes of the anterior funiculus', text: 'Vestibulospinal (from the lateral vestibular nucleus, drives extensors), medial reticulospinal and tectospinal tracts. They control posture and antigravity tone.' },
        { id: 'awc', label: 'Anterior white commissure', text: 'Second-order pain and temperature fibres cross here, in front of the central canal. A syrinx at this spot cuts fibres from both sides at those segments only.' },
        { id: 'asa', label: 'Anterior spinal artery', text: 'Single midline artery in the anterior median fissure. Supplies the anterior two thirds of the cord: everything in this picture except the dorsal columns and the tips of the dorsal horns.' }
      ],
      caption: 'Schematic transverse section at a cervical level, dorsal side up. Notice that the dorsal columns are the only large lanes behind the grey matter.' },

    { t: 'fig', title: 'Two sensory roads from leg to cortex',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Three neurons each, but they cross at different floors</text>
<rect x="110" y="42" width="500" height="36" rx="8" class="f-a k-none"/><text x="20" y="64" class="t-s t-soft">CORTEX</text>
<rect x="110" y="112" width="500" height="36" rx="8" class="f-e k-none"/><text x="20" y="134" class="t-s t-soft">THALAMUS</text>
<rect x="110" y="282" width="500" height="36" rx="8" class="f-b k-none"/><text x="20" y="304" class="t-s t-soft">MEDULLA</text>
<rect x="110" y="408" width="500" height="50" rx="8" class="f-d k-none"/><text x="20" y="400" class="t-s t-soft">SPINAL CORD</text>
<line x1="360" y1="34" x2="360" y2="470" class="f-none k-soft w2 dash"/><text x="366" y="352" class="t-s t-soft">midline</text>
<text x="150" y="98" class="t-s t-soft">LEFT side</text><text x="520" y="98" class="t-s t-soft">RIGHT side</text>
<g data-hs="drg"><path d="M60,478 L190,446" class="f-none k-B w4 rnd"/><path d="M60,496 L190,456" class="f-none k-C w4 rnd"/><ellipse cx="190" cy="450" rx="18" ry="16" class="f-nerve k-ink w2"/><line x1="198" y1="465" x2="214" y2="476" class="lead"/><text x="204" y="490" class="lbl">Dorsal root ganglion</text></g>
<text x="14" y="514" class="t-s t-soft">receptors in the left leg</text>
<g data-hs="dc"><path d="M206,444 L285,428 L285,316" class="f-none k-B w6 rnd"/><text x="276" y="372" text-anchor="end" class="lbl">Dorsal column</text><text x="276" y="387" text-anchor="end" class="lbl t-s">stays on the same side</text></g>
<g data-hs="gcn"><circle cx="285" cy="302" r="13" class="f-B k-ink w2"/><text x="266" y="274" text-anchor="end" class="lbl">Gracile, cuneate nuclei</text></g>
<g data-hs="ml"><path d="M285,289 C285,250 420,262 420,226 L420,146" class="f-none k-B w6 rnd"/><line x1="354" y1="196" x2="414" y2="196" class="lead"/><text x="350" y="200" text-anchor="end" class="lbl">Medial lemniscus</text></g>
<g data-hs="dh"><path d="M206,456 L318,440" class="f-none k-C w4 rnd"/><circle cx="326" cy="440" r="9" class="f-C k-ink w2"/><path d="M335,440 C380,440 470,436 470,404" class="f-none k-C w6 rnd"/><text x="372" y="486" class="lbl">Crosses in the anterior white commissure</text></g>
<g data-hs="stt"><path d="M470,404 L470,146" class="f-none k-C w6 rnd"/><text x="482" y="246" class="lbl">Spinothalamic tract</text><text x="482" y="261" class="lbl t-s">already crossed</text></g>
<g data-hs="vpl"><ellipse cx="445" cy="130" rx="52" ry="15" class="f-E k-ink w2"/><text x="506" y="128" class="lbl">VPL nucleus</text></g>
<g data-hs="cx"><path d="M420,115 L420,78 M470,115 L470,78" class="f-none k-ink w3 rnd"/><rect x="385" y="46" width="120" height="28" rx="6" class="f-A k-ink w2"/><text x="445" y="65" text-anchor="middle" class="lbl">Areas 3, 1, 2</text></g>
</svg>`,
      hotspots: [
        { id: 'drg', label: 'First neuron: dorsal root ganglion', text: 'Both roads start with a pseudounipolar cell in the dorsal root ganglion. Thick myelinated fibres (touch, proprioception) enter medially, thin pain fibres enter laterally.' },
        { id: 'dc', label: 'Dorsal column (gracile and cuneate fasciculi)', text: 'The central branch of the first neuron runs up the same side all the way to the medulla without a synapse. Modalities: fine touch, two-point discrimination, vibration, conscious proprioception.' },
        { id: 'gcn', label: 'Second neuron: nucleus gracilis and cuneatus', text: 'In the lower medulla. Their axons sweep across the midline as internal arcuate fibres. This is the great sensory decussation.' },
        { id: 'ml', label: 'Medial lemniscus', text: 'The crossed second-order fibres climbing through medulla, pons and midbrain to the thalamus. A lesion here gives contralateral loss of fine touch and proprioception.' },
        { id: 'dh', label: 'Second neuron of the pain road', text: 'First-order fibres run one or two segments in Lissauer\'s tract, then synapse in the dorsal horn. The second neuron crosses at once in the anterior white commissure.' },
        { id: 'stt', label: 'Spinothalamic tract', text: 'Lateral part: pain and temperature. Anterior part: crude touch and pressure. Because fibres take one to two segments to cross, the sensory level sits a little below the lesion.' },
        { id: 'vpl', label: 'Third neuron: VPL of thalamus', text: 'Ventral posterolateral nucleus receives both roads from the body. The face uses VPM. Third-order fibres pass through the posterior limb of the internal capsule.' },
        { id: 'cx', label: 'Primary somatosensory cortex', text: 'Postcentral gyrus, Brodmann areas 3, 1 and 2. The leg is represented on the medial surface (paracentral lobule), the face low on the lateral surface.' }
      ],
      caption: 'Schematic of the two conscious sensory pathways from the left leg, seen from the front. Notice that below the medulla the two roads from one leg run on opposite sides of the cord.' },

    { t: 'table', title: 'Ascending tracts compared',
      head: ['Tract', 'Carries', 'Second neuron', 'Crosses at'],
      rows: [
        ['Dorsal column, medial lemniscus', 'Fine touch, vibration, conscious proprioception', 'Gracile and cuneate nuclei', 'Lower medulla (internal arcuate fibres)'],
        ['Lateral spinothalamic', 'Pain and temperature', 'Dorsal horn', 'Cord, anterior white commissure, within 1 to 2 segments'],
        ['Anterior spinothalamic', 'Crude touch, pressure', 'Dorsal horn', 'Cord, anterior white commissure'],
        ['Dorsal spinocerebellar', 'Unconscious proprioception, lower limb', 'Clarke\'s column', 'Does not cross (inferior peduncle)'],
        ['Cuneocerebellar', 'Unconscious proprioception, upper limb', 'Accessory cuneate nucleus', 'Does not cross (inferior peduncle)'],
        ['Ventral spinocerebellar', 'Unconscious proprioception, lower limb', 'Dorsal horn and intermediate grey', 'Twice, so ends ipsilateral (superior peduncle)']
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'A knife cuts the right half of the cord at T10. On which leg is pain lost, and on which leg is vibration lost?',
      a: 'Vibration is lost in the <b>right</b> leg, because the dorsal column has not yet crossed. Pain and temperature are lost in the <b>left</b> leg, because the right spinothalamic tract carries fibres that already crossed from the left. The right leg is also weak and spastic. This is Brown-Sequard syndrome.' },

    { t: 'table', title: 'Descending tracts compared',
      head: ['Tract', 'Starts in', 'Crossing', 'Job'],
      rows: [
        ['Lateral corticospinal', 'Motor cortex (areas 4, 6) and parietal cortex', 'Pyramidal decussation, lower medulla (most fibres)', 'Skilled voluntary movement of distal limbs'],
        ['Anterior corticospinal', 'Same', 'At the segment of termination', 'Axial and proximal muscles'],
        ['Rubrospinal', 'Red nucleus', 'Ventral tegmental decussation, midbrain', 'Facilitates flexors'],
        ['Tectospinal', 'Superior colliculus', 'Dorsal tegmental decussation, midbrain', 'Turns head towards sights and sounds, ends in cervical cord'],
        ['Lateral vestibulospinal', 'Lateral vestibular (Deiters) nucleus', 'Uncrossed', 'Facilitates extensors, antigravity tone'],
        ['Reticulospinal', 'Pontine and medullary reticular formation', 'Mostly uncrossed', 'Pontine excites and medullary inhibits extensor tone']
      ] },

    { t: 'table', title: 'Upper versus lower motor neuron lesion',
      head: ['Feature', 'UMN lesion', 'LMN lesion'],
      rows: [
        ['Tone', 'Increased, spastic (clasp-knife)', 'Decreased, flaccid'],
        ['Deep reflexes', 'Exaggerated, clonus', 'Diminished or absent'],
        ['Plantar response', 'Extensor (Babinski sign)', 'Flexor or absent'],
        ['Wasting', 'Slight, from disuse', 'Marked, early'],
        ['Fasciculations', 'Absent', 'Present'],
        ['Distribution', 'Groups of muscles, whole limb', 'Individual muscles of that segment or nerve'],
        ['Superficial reflexes', 'Lost (abdominal, cremasteric)', 'Lost only in the affected segment']
      ] },

    { t: 'photo', title: 'A real syrinx on MRI',
      file: 'Syringomyelia.jpg',
      caption: `Sagittal T2 MRI of the neck. CSF is white, and the cord is the grey band in the canal. Look inside the cord at C6 to C7 for a <b>bright fluid-filled cavity</b>: that is the syrinx. It sits in the centre of the cord, exactly where pain and temperature fibres cross, so those are lost first while the dorsal columns behind it keep working.`,
      credit: 'Cyborg Ninja, English Wikipedia, public domain',
      alt: 'Sagittal T2-weighted MRI of the cervical spine showing a bright syrinx cavity inside the spinal cord at C6 to C7', },

    { t: 'facts', title: 'Blood supply of the cord',
      items: [
        '<mark>One anterior spinal artery</mark>, formed by a branch from each vertebral artery, runs in the anterior median fissure and supplies the <b>anterior two thirds</b> of the cord.',
        '<b>Two posterior spinal arteries</b>, from the vertebral arteries or the posterior inferior cerebellar arteries, supply the posterior one third: the dorsal columns and tips of the dorsal horns.',
        'These long arteries are thin below the neck and are topped up by segmental radicular arteries from the vertebral, deep cervical, posterior intercostal and lumbar arteries.',
        'The largest feeder is the <mark>artery of Adamkiewicz</mark> (arteria radicularis magna): usually on the <b>left</b>, arising between T9 and L2. It supplies the lower two thirds of the cord and is at risk in aortic aneurysm surgery.',
        'The mid-thoracic cord (about T4 to T8) lies between supply zones and is a watershed, vulnerable when blood pressure falls.',
        'Veins drain to the internal vertebral venous plexus in the epidural space, which has no valves and links pelvic veins with the skull. This is the route for prostate cancer to reach vertebrae.'
      ] },

    { t: 'fig', title: 'Six lesions, six shadows',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">What each disease knocks out (dorsal is up)</text>
<text x="20" y="48" class="t-s t-soft">shaded area = damaged cord</text>
<g data-hs="bs" transform="translate(130,150)"><circle cx="0" cy="0" r="60" class="f-white k-ink w2"/><path d="M-6,-4 L-10,-8 L-22,-46 L-14,-48 L-4,-10 L4,-10 L14,-48 L22,-46 L10,-8 L6,-4 L6,6 C30,6 34,34 22,40 C12,44 8,20 4,12 L-4,12 C-8,20 -12,44 -22,40 C-34,34 -30,6 -6,6 Z" class="f-grey k-ink w1"/><path d="M0,-60 A60,60 0 0 1 0,60 Z" class="f-C k-C w2 o50"/><text x="0" y="84" text-anchor="middle" class="lbl">Brown-Sequard</text></g>
<g data-hs="syr" transform="translate(360,150)"><circle cx="0" cy="0" r="60" class="f-white k-ink w2"/><path d="M-6,-4 L-10,-8 L-22,-46 L-14,-48 L-4,-10 L4,-10 L14,-48 L22,-46 L10,-8 L6,-4 L6,6 C30,6 34,34 22,40 C12,44 8,20 4,12 L-4,12 C-8,20 -12,44 -22,40 C-34,34 -30,6 -6,6 Z" class="f-grey k-ink w1"/><circle cx="0" cy="3" r="19" class="f-C k-C w2 o50"/><text x="0" y="84" text-anchor="middle" class="lbl">Syringomyelia</text></g>
<g data-hs="asas" transform="translate(590,150)"><circle cx="0" cy="0" r="60" class="f-white k-ink w2"/><path d="M-6,-4 L-10,-8 L-22,-46 L-14,-48 L-4,-10 L4,-10 L14,-48 L22,-46 L10,-8 L6,-4 L6,6 C30,6 34,34 22,40 C12,44 8,20 4,12 L-4,12 C-8,20 -12,44 -22,40 C-34,34 -30,6 -6,6 Z" class="f-grey k-ink w1"/><path d="M-57,-18 A60,60 0 1 0 57,-18 Z" class="f-C k-C w2 o50"/><text x="0" y="84" text-anchor="middle" class="lbl">Anterior spinal artery</text></g>
<g data-hs="tabes" transform="translate(130,370)"><circle cx="0" cy="0" r="60" class="f-white k-ink w2"/><path d="M-6,-4 L-10,-8 L-22,-46 L-14,-48 L-4,-10 L4,-10 L14,-48 L22,-46 L10,-8 L6,-4 L6,6 C30,6 34,34 22,40 C12,44 8,20 4,12 L-4,12 C-8,20 -12,44 -22,40 C-34,34 -30,6 -6,6 Z" class="f-grey k-ink w1"/><path d="M0,-10 L-13,-58 A60,60 0 0 1 13,-58 Z" class="f-C k-C w2 o50"/><text x="0" y="84" text-anchor="middle" class="lbl">Tabes dorsalis</text></g>
<g data-hs="scd" transform="translate(360,370)"><circle cx="0" cy="0" r="60" class="f-white k-ink w2"/><path d="M-6,-4 L-10,-8 L-22,-46 L-14,-48 L-4,-10 L4,-10 L14,-48 L22,-46 L10,-8 L6,-4 L6,6 C30,6 34,34 22,40 C12,44 8,20 4,12 L-4,12 C-8,20 -12,44 -22,40 C-34,34 -30,6 -6,6 Z" class="f-grey k-ink w1"/><path d="M0,-10 L-13,-58 A60,60 0 0 1 13,-58 Z" class="f-C k-C w2 o50"/><ellipse cx="38" cy="-16" rx="11" ry="14" class="f-C k-C w2 o50"/><ellipse cx="-38" cy="-16" rx="11" ry="14" class="f-C k-C w2 o50"/><text x="0" y="84" text-anchor="middle" class="lbl">Subacute combined</text></g>
<g data-hs="als" transform="translate(590,370)"><circle cx="0" cy="0" r="60" class="f-white k-ink w2"/><path d="M-6,-4 L-10,-8 L-22,-46 L-14,-48 L-4,-10 L4,-10 L14,-48 L22,-46 L10,-8 L6,-4 L6,6 C30,6 34,34 22,40 C12,44 8,20 4,12 L-4,12 C-8,20 -12,44 -22,40 C-34,34 -30,6 -6,6 Z" class="f-grey k-ink w1"/><ellipse cx="38" cy="-16" rx="11" ry="14" class="f-C k-C w2 o50"/><ellipse cx="-38" cy="-16" rx="11" ry="14" class="f-C k-C w2 o50"/><ellipse cx="19" cy="24" rx="14" ry="19" class="f-C k-C w2 o50"/><ellipse cx="-19" cy="24" rx="14" ry="19" class="f-C k-C w2 o50"/><text x="0" y="84" text-anchor="middle" class="lbl">ALS</text></g>
</svg>`,
      hotspots: [
        { id: 'bs', label: 'Brown-Sequard syndrome (hemisection)', text: 'Same side below the lesion: spastic weakness and loss of vibration and position sense. Opposite side: loss of pain and temperature, starting a segment or two lower. At the level: a same-side band of flaccid weakness and total anaesthesia.' },
        { id: 'syr', label: 'Syringomyelia', text: 'A cavity around the central canal, usually cervical. It first cuts the crossing fibres in the anterior white commissure: bilateral loss of pain and temperature over the shoulders and arms like a cape, with fine touch spared. Later it reaches the ventral horns and wastes the hands.' },
        { id: 'asas', label: 'Anterior spinal artery syndrome', text: 'Infarction of the anterior two thirds: bilateral paralysis and bilateral loss of pain and temperature below the level, with bladder involvement. Vibration and position sense survive because the dorsal columns have their own arteries.' },
        { id: 'tabes', label: 'Tabes dorsalis', text: 'Neurosyphilis destroying the dorsal roots and dorsal columns. Lightning pains, loss of position sense, sensory ataxia with a positive Romberg sign, absent ankle and knee jerks, Charcot joints and Argyll Robertson pupils.' },
        { id: 'scd', label: 'Subacute combined degeneration', text: 'Vitamin B12 deficiency demyelinates the dorsal columns and the lateral corticospinal tracts: loss of vibration and position sense with spastic weakness and extensor plantars. Ankle jerks may be lost from an added neuropathy.' },
        { id: 'als', label: 'Amyotrophic lateral sclerosis', text: 'Degeneration of ventral horn cells and corticospinal tracts: lower motor neuron signs (wasting, fasciculation) mixed with upper motor neuron signs, and no sensory loss. Sphincters are spared.' }
      ],
      caption: 'Six miniature cord sections with the damaged region shaded. Notice that poliomyelitis would shade only the ventral horns: pure, patchy lower motor neuron loss with no sensory change.' },

    { t: 'table', title: 'Conus versus cauda equina lesion',
      head: ['Feature', 'Conus medullaris', 'Cauda equina'],
      rows: [
        ['Onset', 'Sudden, bilateral', 'Gradual, often one-sided'],
        ['Pain', 'Mild, bilateral, perineal', 'Severe, radicular, asymmetric'],
        ['Sensory loss', 'Symmetric saddle anaesthesia', 'Asymmetric saddle and leg loss'],
        ['Motor', 'Mild, symmetric', 'Marked, asymmetric, flaccid'],
        ['Reflexes', 'Ankle jerk lost, knee jerk kept', 'Ankle and knee jerks lost'],
        ['Bladder, bowel, sexual function', 'Early and severe', 'Late'],
        ['Type of lesion', 'May show some UMN signs', 'Pure LMN (roots only)']
      ] },

    { t: 'facts', title: 'Reflex root values and dermatome landmarks',
      items: [
        'Arm jerks: <mark>biceps C5, C6</mark>; supinator (brachioradialis) C5, C6; <mark>triceps C6, C7</mark> (mainly C7).',
        'Leg jerks: <mark>knee L2, L3, L4</mark> (mainly L3, L4); <mark>ankle S1</mark> (S1, S2).',
        'Superficial reflexes: abdominal T7 to T12; cremasteric L1, L2; plantar L5, S1; anal wink S2 to S4.',
        'Upper limb dermatomes: C4 shoulder tip, C5 lateral arm (regimental badge area), C6 thumb, C7 middle finger, C8 little finger, T1 medial forearm.',
        'Trunk dermatomes: <b>T4 nipple</b>, T7 xiphoid process, <b>T10 umbilicus</b>, T12 just above the pubis, L1 inguinal ligament.',
        'Lower limb dermatomes: L3 front of the knee, L4 medial malleolus, L5 dorsum of foot and great toe, S1 lateral foot and little toe, S2 back of thigh, S3 to S5 perianal skin.',
        'Motor shorthand: C5 shoulder abduction, C6 elbow flexion, C7 elbow extension, C8 finger flexion, T1 finger abduction, L2 hip flexion, L3 knee extension, L4 ankle dorsiflexion, L5 great toe extension, S1 plantar flexion.'
      ] },

    { t: 'clinical', title: 'Clinical anatomy in one breath each',
      items: [
        { h: 'Poliomyelitis', p: 'The virus kills ventral horn cells. The result is a patchy, asymmetric lower motor neuron paralysis with wasting and absent reflexes, and completely normal sensation.' },
        { h: 'Sacral sparing', p: 'In the spinothalamic tract sacral fibres lie outermost. A tumour growing from inside the cord reaches them last, so perianal sensation is kept. A tumour pressing from outside hits them first.' },
        { h: 'Spinal shock', p: 'Just after a complete transection everything below is flaccid and areflexic with a paralysed bladder. Over weeks the isolated cord recovers and upper motor neuron signs appear.' },
        { h: 'Tethered cord and spina bifida', p: 'A thick, short filum terminale or a failure of the caudal neuropore keeps the conus low. A low-lying conus on imaging in a child with foot deformity or bladder trouble suggests tethering.' }
      ] }
  ],

  cards: [
    { q: 'At what vertebral level does the adult spinal cord end?', a: 'Lower border of L1 (L1 to L2 disc).' },
    { q: 'Where does the cord end in a newborn?', a: 'L3.' },
    { q: 'Where do the dural sac and subarachnoid space end?', a: 'Lower border of S2.' },
    { q: 'Which lamina is the substantia gelatinosa?', a: 'Rexed lamina II.' },
    { q: 'Extent and function of Clarke\'s column?', a: 'C8 to L3; unconscious proprioception via the dorsal spinocerebellar tract.' },
    { q: 'Segments of the intermediolateral (sympathetic) column?', a: 'T1 to L2.' },
    { q: 'Where do dorsal column fibres decussate?', a: 'Lower medulla, as internal arcuate fibres forming the medial lemniscus.' },
    { q: 'Where do spinothalamic fibres cross?', a: 'Anterior white commissure, within one to two segments of entry.' },
    { q: 'Which spinocerebellar tract crosses twice?', a: 'Ventral (anterior) spinocerebellar tract.' },
    { q: 'How much of the cord does the anterior spinal artery supply?', a: 'The anterior two thirds.' },
    { q: 'Artery of Adamkiewicz: side and level?', a: 'Usually left, arising between T9 and L2.' },
    { q: 'Which ligament separates dorsal and ventral roots?', a: 'Ligamentum denticulatum (21 pairs, from pia).' },
    { q: 'Sensory loss pattern in syringomyelia?', a: 'Bilateral cape-like loss of pain and temperature, fine touch spared.' },
    { q: 'Tracts affected in subacute combined degeneration?', a: 'Dorsal columns and lateral corticospinal tracts.' },
    { q: 'Root value of the ankle jerk?', a: 'S1 (S1, S2).' },
    { q: 'Root value of the knee jerk?', a: 'L2, L3, L4.' },
    { q: 'Dermatome at the umbilicus and at the nipple?', a: 'T10 at the umbilicus, T4 at the nipple.' },
    { q: 'What does Onuf\'s nucleus supply?', a: 'External urethral and anal sphincters, via the pudendal nerve (S2 to S4).' }
  ],

  quiz: [
    { q: 'During lumbar puncture in an adult, which of the following structures is NOT pierced by the needle?', opts: ['Ligamentum flavum', 'Interspinous ligament', 'Posterior longitudinal ligament', 'Arachnoid mater'], ans: 2,
      why: 'The needle passes through skin, fascia, supraspinous and interspinous ligaments, ligamentum flavum, epidural space, dura and arachnoid. The posterior longitudinal ligament lies in front of the dural sac, on the backs of the vertebral bodies.' },
    { q: 'The cerebral aqueduct is the cavity of which brain vesicle?', opts: ['Mesencephalon', 'Diencephalon', 'Metencephalon', 'Myelencephalon'], ans: 0,
      why: 'The mesencephalon does not divide, and its cavity narrows to the aqueduct. The diencephalon encloses the third ventricle, and the two rhombencephalic vesicles share the fourth ventricle.' },
    { q: 'A man is stabbed in the back. He has spastic weakness and loss of vibration sense in the right leg, and loss of pain and temperature in the left leg below the groin. The lesion is:', opts: ['Left hemisection at T12', 'Complete transection at T10', 'Anterior cord infarct at T10', 'Right hemisection at about T10 to T11'], ans: 3,
      why: 'Brown-Sequard syndrome: weakness and dorsal column loss are on the side of the lesion, pain and temperature loss on the opposite side beginning a segment or two below the cut.' },
    { q: 'Unconscious proprioception from the lower limb reaches the cerebellum mainly through neurons whose cell bodies lie in:', opts: ['Substantia gelatinosa', 'Nucleus dorsalis of Clarke', 'Nucleus proprius', 'Accessory cuneate nucleus'], ans: 1,
      why: 'Clarke\'s column (C8 to L3) gives rise to the dorsal spinocerebellar tract. The accessory cuneate nucleus does the same job for the upper limb.' },
    { q: 'All of the following are features of an upper motor neuron lesion EXCEPT:', opts: ['Clasp-knife spasticity', 'Extensor plantar response', 'Fasciculations', 'Exaggerated tendon jerks'], ans: 2,
      why: 'Fasciculations indicate dying lower motor neurons. The other three are the classical upper motor neuron signs.' },
    { q: 'After repair of a thoracoabdominal aortic aneurysm a patient has paraplegia and loss of pain and temperature below T10, but joint position and vibration are intact. The vessel involved is most likely the:', opts: ['Posterior spinal artery', 'Posterior inferior cerebellar artery', 'Internal vertebral venous plexus', 'Artery of Adamkiewicz feeding the anterior spinal artery'], ans: 3,
      why: 'Loss of the great radicular artery infarcts the anterior two thirds of the lower cord. Dorsal columns are spared because the posterior spinal arteries supply them.' },
    { q: 'A 30-year-old woman has painless burns on both hands, wasting of the small hand muscles, and loss of pain and temperature over both shoulders and arms with normal touch. The lesion lies in the:', opts: ['Region of the central canal of the cervical cord', 'Dorsal columns of the cervical cord', 'Dorsal root ganglia C5 to T1', 'Lateral corticospinal tracts'], ans: 0,
      why: 'Syringomyelia: a central cavity interrupts crossing spinothalamic fibres in the anterior white commissure, giving a cape-like dissociated loss, then spreads to the ventral horns.' },
    { q: 'Preganglionic sympathetic neurons are located in:', opts: ['Lamina II', 'Lamina VII', 'Lamina IX', 'Lamina I'], ans: 1,
      why: 'The intermediolateral nucleus of the lateral horn (T1 to L2) is part of lamina VII. Lamina IX holds the somatic motor neurons.' },
    { q: 'The ligamentum denticulatum is derived from:', opts: ['Dura mater', 'Arachnoid mater', 'Ligamentum flavum', 'Pia mater'], ans: 3,
      why: 'It is a lateral ledge of pia with 21 tooth-like processes attached to the dura, lying between the dorsal and ventral roots.' },
    { q: 'A strict vegetarian has tingling in the feet, loss of vibration and joint position sense in the legs, brisk knee jerks and extensor plantars. Which combination of tracts is affected?', opts: ['Spinothalamic and corticospinal', 'Ventral horn cells and corticospinal', 'Dorsal columns and lateral corticospinal', 'Dorsal columns and spinothalamic'], ans: 2,
      why: 'Vitamin B12 deficiency causes subacute combined degeneration of the dorsal columns and lateral corticospinal tracts. Ventral horn plus corticospinal damage is the pattern of ALS.' },
    { q: 'The triceps jerk tests mainly which spinal segment?', opts: ['C7', 'C5', 'C8', 'T1'], ans: 0,
      why: 'Triceps jerk is C6, C7 with C7 dominant. Biceps and supinator jerks test C5 and C6.' },
    { q: 'Which statement about the spinothalamic tract is correct?', opts: ['Its fibres cross in the medulla', 'Sacral fibres lie most laterally in the tract', 'Its first-order neurons lie in the dorsal horn', 'It ends in the VPM nucleus'], ans: 1,
      why: 'Fibres are added from the medial side as the tract ascends, so sacral fibres end up outermost. The tract crosses in the cord, first-order neurons are in the dorsal root ganglion, and it ends in VPL.' },
    { q: 'A patient with a prolapsed disc has sudden severe unilateral sciatica, asymmetric leg weakness, absent knee and ankle jerks, and bladder symptoms that appeared late. This picture suggests:', opts: ['Conus medullaris syndrome', 'Anterior spinal artery syndrome', 'Tabes dorsalis', 'Cauda equina syndrome'], ans: 3,
      why: 'Cauda equina lesions damage roots: asymmetric, painful, pure lower motor neuron, with both jerks lost and late sphincter involvement. Conus lesions are symmetric with early sphincter loss and a preserved knee jerk.' },
    { q: 'Which descending tract is uncrossed and facilitates antigravity extensor muscles?', opts: ['Rubrospinal', 'Lateral vestibulospinal', 'Tectospinal', 'Lateral corticospinal'], ans: 1,
      why: 'The lateral vestibulospinal tract from Deiters nucleus descends on the same side and drives extensors. Rubrospinal and tectospinal tracts cross in the midbrain.' }
  ]
});
