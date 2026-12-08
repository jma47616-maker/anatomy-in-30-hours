ANAT.lesson({
  id: 'h18',
  hour: 18,
  module: 'upperlimb',
  title: 'The hand and the nerve lesion pictures',
  hook: 'Twenty small muscles, two arterial arches and three nerves. Cut any one nerve and the hand falls into a posture you can name from across the room.',
  blocks: [
    { t: 'story', title: 'The simple version: big ropes and fine tuners',
      html: `<p>Think of the hand as a <b>string instrument</b>. The long tendons from the forearm are the thick strings: they give the power to grip. The twenty small muscles inside the hand are the <b>tuning pegs</b>: they make the fine adjustments that let you write, button a shirt or hold a card.</p>
<p>The tuners need a balance. Long extensors pull the knuckles back and long flexors curl the finger joints. The small muscles do the opposite, bending the knuckle and straightening the finger. Take the small muscles away and the long ones win: the knuckles tilt back and the fingers curl. That is a <b>claw</b>.</p>
<p>Three electricians share the work. The <b>ulnar</b> nerve runs almost all the tuners. The <b>median</b> runs the thumb's best muscles and feels with the fingertips. The <b>radial</b> runs no small muscle at all, but without it the wrist cannot be held up.</p>` },

    { t: 'fig', title: 'Who feels what: skin of the hand',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Right hand: cutaneous nerves, front and back</text>
<text x="128" y="64" class="t-b">Palmar surface</text><text x="498" y="64" class="t-b">Dorsal surface</text>
<g data-hs="pcm"><g transform="translate(70 40)"><rect x="60" y="220" width="98" height="150" class="f-a k-ink w2 o50"/><path d="M60 350 L14 262 Q4 236 24 226 Q44 220 54 244 L60 258 Z" class="f-a k-ink w2"/></g><path d="M150 414 L170 372" class="lead"/><text x="14" y="428" class="lbl t-s">Palmar cutaneous branch of median</text></g>
<g data-hs="mdig"><g transform="translate(70 40)"><rect x="60" y="70" width="36" height="150" rx="14" class="f-a k-ink w2"/><rect x="100" y="50" width="36" height="170" rx="14" class="f-a k-ink w2"/><path d="M140 220 V84 Q140 70 158 70 V220 Z" class="f-a k-ink w2"/></g><g transform="translate(650 40) scale(-1 1)"><rect x="60" y="70" width="36" height="58" rx="14" class="f-a k-ink w2"/><rect x="100" y="50" width="36" height="68" rx="14" class="f-a k-ink w2"/><path d="M140 128 V84 Q140 70 158 70 V128 Z" class="f-a k-ink w2"/><path d="M14 262 Q4 236 24 226 Q40 222 50 238 Z" class="f-a k-ink w2"/></g><path d="M292 122 L238 150 M432 122 L500 136" class="lead"/><text x="296" y="118" class="lbl t-s">Median: digital branches</text><text x="296" y="131" class="lbl t-s">(tips on the back too)</text></g>
<g data-hs="usup"><g transform="translate(70 40)"><path d="M158 70 Q176 70 176 84 V220 H158 Z" class="f-b k-ink w2"/><rect x="180" y="110" width="32" height="110" rx="13" class="f-b k-ink w2"/><rect x="158" y="220" width="54" height="150" class="f-b k-ink w2"/></g><path d="M294 336 L284 330" class="lead"/><text x="296" y="340" class="lbl t-s">Ulnar: superficial</text><text x="296" y="353" class="lbl t-s">and palmar branches</text></g>
<g data-hs="udor"><g transform="translate(650 40) scale(-1 1)"><path d="M158 70 Q176 70 176 84 V220 H158 Z" class="f-b k-ink w2"/><rect x="180" y="110" width="32" height="110" rx="13" class="f-b k-ink w2"/><rect x="158" y="220" width="54" height="150" class="f-b k-ink w2"/></g><path d="M430 262 L440 280" class="lead"/><text x="318" y="258" class="lbl t-s">Dorsal branch of ulnar</text></g>
<g data-hs="rad"><g transform="translate(650 40) scale(-1 1)"><rect x="60" y="126" width="36" height="94" class="f-d k-ink w2"/><rect x="100" y="116" width="36" height="104" class="f-d k-ink w2"/><rect x="140" y="126" width="18" height="94" class="f-d k-ink w2"/><rect x="60" y="220" width="98" height="150" class="f-d k-ink w2"/><path d="M60 350 L14 262 L50 238 L54 244 L60 258 Z" class="f-d k-ink w2"/></g><text x="486" y="430" class="lbl t-s">Superficial branch of radial</text></g>
<g data-hs="auto"><circle cx="148" cy="130" r="7" class="f-C k-ink w2"/><circle cx="266" cy="168" r="7" class="f-C k-ink w2"/><circle cx="604" cy="296" r="7" class="f-C k-ink w2"/><text x="296" y="196" class="lbl t-s">Dots: autonomous areas</text></g>
</svg>`,
      hotspots: [
        { id: 'mdig', label: 'Median nerve: digital branches', text: 'Palmar surface of the lateral three and a half digits, and the dorsal skin over their tips and nail beds. This fine fingertip sensation is why the median is called the eye of the hand.' },
        { id: 'pcm', label: 'Palmar cutaneous branch of the median', text: 'Supplies the lateral two thirds of the palm including the thenar skin. It arises above the wrist and passes superficial to the flexor retinaculum, so it is spared in carpal tunnel syndrome.' },
        { id: 'usup', label: 'Ulnar nerve: palmar side', text: 'The superficial terminal branch supplies the palmar surface of the medial one and a half digits; the palmar cutaneous branch supplies the medial third of the palm.' },
        { id: 'udor', label: 'Dorsal branch of the ulnar nerve', text: 'Arises in the forearm about 5 cm above the wrist and supplies the medial side of the dorsum and the medial one and a half digits. It is spared in a lesion at the wrist or in Guyon\'s canal.' },
        { id: 'rad', label: 'Superficial branch of the radial nerve', text: 'Supplies the lateral two thirds of the dorsum of the hand and the lateral three and a half digits as far as the distal interphalangeal joints.' },
        { id: 'auto', label: 'Autonomous sensory areas', text: 'Where there is no overlap, so loss is reliable: median at the tip of the index finger, ulnar at the tip of the little finger, radial over the first dorsal web space.' }
      ],
      caption: 'Schematic right hand, palm on the left and dorsum on the right. Yellow is median, blue is ulnar, green is radial: notice that the ring finger is split down the middle.' },

    { t: 'facts', title: 'Muscles of the hand: who supplies what',
      items: [
        'There are 20 intrinsic muscles. The <b>median nerve supplies five</b>, the <b>ulnar nerve supplies fifteen</b>.',
        '<mark>Median: LOAF</mark> = <b>L</b>ateral two lumbricals, <b>O</b>pponens pollicis, <b>A</b>bductor pollicis brevis, <b>F</b>lexor pollicis brevis (superficial head).',
        '<mark>Ulnar (deep branch): everything else</mark>: three hypothenar muscles, medial two lumbricals, all eight interossei, adductor pollicis and the deep head of flexor pollicis brevis.',
        '<b>Palmaris brevis</b> is the only muscle supplied by the <mark>superficial branch</mark> of the ulnar nerve.',
        'The three thenar muscles are supplied by the <mark>recurrent branch of the median nerve</mark>, the "million dollar nerve", which curls back at the distal border of the flexor retinaculum and lies just under the skin.',
        '<b>Adductor pollicis</b> is not a thenar muscle. It has oblique and transverse heads, lies deep in the palm and is supplied by the deep branch of the ulnar nerve.',
        'Nicknames: median nerve = <mark>labourer\'s nerve</mark> and <mark>eye of the hand</mark>; ulnar nerve = <mark>musician\'s nerve</mark>.',
        '<b>Palmar aponeurosis</b>: the thickened central deep fascia of the palm, continuous with palmaris longus, sending slips to the four fingers. It protects the vessels and nerves and improves grip.'
      ] },

    { t: 'table', title: 'Lumbricals and interossei',
      head: ['', 'Lumbricals (4)', 'Palmar interossei (4)', 'Dorsal interossei (4)'],
      rows: [
        ['Origin', 'Tendons of FDP', 'Metacarpal shafts, one bone each', 'Adjacent sides of two metacarpals'],
        ['Shape', '1st, 2nd unipennate; 3rd, 4th bipennate', 'Unipennate', 'Bipennate'],
        ['Insertion', 'Radial side of the dorsal digital expansion', 'Expansion and base of proximal phalanx', 'Expansion and base of proximal phalanx'],
        ['Nerve', '1st, 2nd median; 3rd, 4th deep ulnar', 'Deep branch of ulnar', 'Deep branch of ulnar'],
        ['Action', 'Flex MCP, extend IP joints', 'Adduct fingers (PAD)', 'Abduct fingers (DAB)']
      ] },

    { t: 'mnemonic', title: 'Interossei',
      text: 'PAD and DAB',
      expand: `<p><b>P</b>almar interossei <b>AD</b>duct; <b>D</b>orsal interossei <b>AB</b>duct. The reference line is the axis of the <b>middle finger</b>, which therefore has two dorsal interossei and no palmar one.</p>
<p>By the classical count there are four palmar and four dorsal, eight interossei in all. The first palmar interosseous is the small slip to the thumb.</p>
<p>All interossei and lumbricals also flex the metacarpophalangeal joints and extend the interphalangeal joints, the "writing position".</p>` },

    { t: 'fig', title: 'One finger from the side',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">A finger in side view: how each tendon ends</text>
<text x="20" y="60" class="t-s t-soft">DORSAL</text><text x="20" y="424" class="t-s t-soft">PALMAR</text><text x="640" y="424" class="t-s t-soft">fingertip →</text>
<rect x="40" y="185" width="132" height="40" rx="18" class="f-bone k-ink w2"/><text x="70" y="214" class="t-s t-soft">Metacarpal</text>
<rect x="190" y="186" width="172" height="38" rx="16" class="f-bone k-ink w2"/><text x="296" y="218" class="t-s t-soft">Proximal</text>
<rect x="380" y="188" width="122" height="34" rx="14" class="f-bone k-ink w2"/><text x="416" y="209" class="t-s t-soft">Middle</text>
<path d="M520 190 L600 196 Q616 205 600 214 L520 220 Z" class="f-bone k-ink w2"/><text x="540" y="209" class="t-s t-soft">Distal</text>
<g data-hs="pulleys"><rect x="158" y="226" width="34" height="56" rx="6" class="f-grey k-ink w1 o50"/><rect x="222" y="226" width="108" height="48" rx="6" class="f-grey k-ink w1 o50"/><rect x="408" y="224" width="70" height="34" rx="6" class="f-grey k-ink w1 o50"/><text x="166" y="300" class="lbl t-s">A1</text><text x="266" y="292" class="lbl t-s">A2</text><text x="434" y="276" class="lbl t-s">A4</text><text x="238" y="390" class="lbl t-s">Pulleys of the fibrous flexor sheath</text></g>
<g data-hs="fdp"><path d="M20 276 L180 258 L360 246 L500 240 L530 224" class="f-none k-E w6 rnd"/><path d="M560 300 L528 232" class="lead"/><text x="500" y="316" class="lbl">FDP: base of distal phalanx</text></g>
<g data-hs="fds"><path d="M20 296 L180 276 L300 262 L345 244 L402 226" class="f-none k-D w6 rnd"/><path d="M380 340 L396 232" class="lead"/><text x="296" y="356" class="lbl">FDS: sides of middle phalanx</text></g>
<g data-hs="vincula"><path d="M300 250 L292 226 M470 241 L462 224" class="f-none k-art w3 rnd"/><path d="M130 356 L294 240" class="lead"/><text x="40" y="372" class="lbl t-s">Vincula (carry vessels)</text></g>
<g data-hs="exp"><path d="M20 150 L180 170 L360 178 L510 182 L548 190" class="f-none k-soft w6 rnd"/><path d="M170 166 L318 174 L340 200 L196 204 Z" class="f-b k-ink w1 o50"/><text x="30" y="132" class="lbl">Extensor digitorum</text><path d="M330 120 L270 176" class="lead"/><text x="300" y="112" class="lbl">Dorsal digital expansion (hood)</text></g>
<g data-hs="lumb"><path d="M100 268 Q200 250 250 214 Q280 190 318 180" class="f-none k-muscle w6 rnd"/><path d="M96 330 L120 268" class="lead"/><text x="40" y="344" class="lbl">Lumbrical</text></g>
<g data-hs="inter"><path d="M60 191 Q160 198 214 190 Q250 182 288 176" class="f-none k-muscle w4 rnd dash"/><path d="M90 90 L100 190" class="lead"/><text x="40" y="86" class="lbl">Interosseous</text></g>
<circle cx="181" cy="206" r="5" class="f-ink k-none"/><text x="592" y="150" class="t-s t-soft">dot = axis of MCP joint</text>
</svg>`,
      hotspots: [
        { id: 'fds', label: 'Flexor digitorum superficialis', text: 'Splits in front of the proximal phalanx, lets the profundus tendon through, reunites and inserts on the sides of the middle phalanx. It flexes the proximal interphalangeal joint.' },
        { id: 'fdp', label: 'Flexor digitorum profundus', text: 'Perforates the superficialis tendon and inserts on the base of the distal phalanx. It is the only flexor of the distal interphalangeal joint, and the lumbricals arise from it.' },
        { id: 'pulleys', label: 'Fibrous flexor sheath and pulleys', text: 'An osteofibrous tunnel from the metacarpal head to the distal phalanx, with five annular (A1 to A5) and three cruciate pulleys. A2 and A4 prevent bowstringing; A1 is the site of trigger finger.' },
        { id: 'vincula', label: 'Vincula longa and brevia', text: 'Folds of synovium that tether the tendons to the phalanges and carry their blood vessels inside the sheath.' },
        { id: 'exp', label: 'Dorsal digital (extensor) expansion', text: 'The extensor digitorum tendon flattens into a hood over the knuckle and proximal phalanx. Its central slip goes to the base of the middle phalanx and two lateral bands unite on the base of the distal phalanx.' },
        { id: 'lumb', label: 'Lumbrical', text: 'Arises from the profundus tendon, passes on the radial side of the knuckle in front of the joint axis, then joins the expansion behind the finger joints. So it flexes the knuckle and extends the interphalangeal joints.' },
        { id: 'inter', label: 'Interosseous', text: 'Arises from the metacarpal, crosses in front of the axis of the metacarpophalangeal joint and joins the expansion. Same flexor-extensor action as the lumbrical, plus abduction or adduction.' }
      ],
      caption: 'Schematic side view of a finger with the palm side down. Notice that the small muscles start in front of the knuckle and finish behind the finger joints.' },

    { t: 'reveal', title: 'Think first',
      q: 'Using the side view above, explain why paralysis of the lumbricals and interossei produces a claw.',
      a: 'With the small muscles gone, nothing flexes the knuckle or extends the finger joints. The long extensor, acting unopposed at the knuckle, hyperextends it; the long flexors, unopposed at the interphalangeal joints, curl them. Hyperextended knuckles with flexed finger joints is the claw.' },

    { t: 'photo', title: 'Gray\'s plate: synovial sheaths of the palm',
      file: 'Gray1233.png',
      caption: `<p>The synovial sheaths have been injected. See how the sheath of the <b>little finger</b> runs back into the large common sheath (ulnar bursa) and the sheath of the <b>thumb</b> runs back as the radial bursa, while the sheaths of the index, middle and ring fingers stop short in the palm.</p><p>That pattern predicts how an infected finger spreads.</p>`,
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of the front of the wrist and hand showing the synovial sheaths of the flexor tendons' },

    { t: 'facts', title: 'Sheaths, spaces and how infection spreads',
      items: [
        '<b>Ulnar bursa</b>: the common synovial sheath of the FDS and FDP tendons. It is <mark>continuous with the digital sheath of the little finger</mark>.',
        '<b>Radial bursa</b>: the synovial sheath of <mark>flexor pollicis longus</mark>, running to the tip of the thumb.',
        'The digital sheaths of the <mark>index, middle and ring fingers are separate</mark> and end near the heads of the metacarpals.',
        'So tenosynovitis of the thumb or little finger can track to the wrist and into the <b>space of Parona</b>; the two bursae often communicate, giving a horseshoe abscess.',
        '<b>Midpalmar and thenar spaces</b> lie deep to the long flexor tendons. They are separated by the <mark>intermediate palmar septum, which runs from the palmar aponeurosis to the third metacarpal</mark>.',
        'Infection from the <b>index finger</b> tracks along the first lumbrical canal to the <b>thenar space</b>; from the <b>middle and ring fingers</b> (and the little finger) along the medial lumbrical canals to the <b>midpalmar space</b>.',
        '<b>Pulp space infection (felon)</b>: fibrous septa make closed compartments, pressure rises and occludes the digital artery branches, causing <mark>necrosis of the distal four fifths of the terminal phalanx</mark>. The base (epiphysis) survives because its vessel arises more proximally.',
        'Swelling in hand infections appears on the dorsum, where the skin is loose and the lymphatics drain, even when the pus is in the palm.'
      ] },

    { t: 'fig', title: 'Two arches in the palm',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="24" class="t-h">Right palm: superficial and deep palmar arches</text>
<text x="20" y="508" class="t-s t-soft">← lateral (thumb)</text><text x="620" y="508" class="t-s t-soft">medial →</text>
<rect x="240" y="52" width="52" height="190" rx="24" class="f-skin k-ink w2"/><rect x="304" y="34" width="52" height="208" rx="24" class="f-skin k-ink w2"/><rect x="368" y="52" width="52" height="190" rx="24" class="f-skin k-ink w2"/><rect x="432" y="100" width="48" height="142" rx="22" class="f-skin k-ink w2"/>
<path d="M236 440 Q180 420 130 330 Q110 290 135 275 Q165 265 185 300 Q215 350 240 360 Z" class="f-skin k-ink w2"/>
<rect x="230" y="230" width="260" height="240" rx="28" class="f-skin k-ink w2"/><rect x="254" y="462" width="212" height="46" class="f-skin k-ink w2"/>
<g data-hs="deep"><path d="M246 392 Q340 345 428 398 L436 440" class="f-none k-art w6 rnd o50"/><path d="M312 372 L304 262 M366 369 L366 262 M414 388 L422 262" class="f-none k-art w2 dash o50"/><path d="M508 404 L432 400" class="lead"/><text x="512" y="402" class="lbl">Deep palmar arch</text><text x="512" y="417" class="lbl t-s">mainly radial artery</text></g>
<g data-hs="sup"><path d="M436 430 Q430 330 350 325 Q290 322 262 365" class="f-none k-art w6 rnd"/><path d="M508 334 L428 352" class="lead"/><text x="512" y="330" class="lbl">Superficial palmar arch</text><text x="512" y="345" class="lbl t-s">mainly ulnar artery</text></g>
<g data-hs="dig"><path d="M298 334 V240 M362 326 V240 M426 379 V240 M290 222 L298 240 L306 222 M354 222 L362 240 L370 222 M418 222 L426 240 L434 222 M440 400 Q474 330 474 130" class="f-none k-art w4 rnd"/><path d="M508 262 L428 286" class="lead"/><text x="512" y="258" class="lbl t-s">3 common palmar digital</text><text x="512" y="271" class="lbl t-s">and 1 proper digital artery</text></g>
<g data-hs="ulnar"><path d="M440 516 L436 430" class="f-none k-art w8 rnd"/><text x="486" y="494" class="lbl t-art">Ulnar artery</text></g>
<g data-hs="radial"><path d="M275 516 L268 486" class="f-none k-art w8 rnd"/><path d="M268 486 Q212 472 204 432 Q198 396 246 392" class="f-none k-art w6 rnd dash"/><text x="120" y="494" class="lbl t-art">Radial artery</text><text x="60" y="462" class="lbl t-s">dashed: on the dorsum,</text><text x="60" y="475" class="lbl t-s">through the snuffbox</text></g>
<g data-hs="spb"><path d="M268 486 Q254 420 262 365" class="f-none k-art w4 rnd"/><path d="M150 400 L256 420" class="lead"/><text x="20" y="390" class="lbl t-s">Superficial palmar</text><text x="20" y="403" class="lbl t-s">branch of radial</text></g>
<g data-hs="princeps"><path d="M246 392 Q190 350 152 296" class="f-none k-art w4 rnd"/><path d="M110 236 L160 306" class="lead"/><text x="20" y="230" class="lbl t-s">Princeps pollicis</text></g>
<g data-hs="indicis"><path d="M250 390 Q244 300 248 120" class="f-none k-art w4 rnd"/><path d="M150 152 L244 180" class="lead"/><text x="60" y="150" class="lbl t-s">Radialis indicis</text></g>
</svg>`,
      hotspots: [
        { id: 'sup', label: 'Superficial palmar arch', text: 'The direct continuation of the ulnar artery, completed laterally by the superficial palmar branch of the radial artery. It lies just under the palmar aponeurosis, in front of the tendons, at the level of the distal border of the fully extended thumb.' },
        { id: 'deep', label: 'Deep palmar arch', text: 'The continuation of the radial artery, completed medially by the deep branch of the ulnar artery. It lies on the bases of the metacarpals about 1 cm proximal to the superficial arch, with the deep branch of the ulnar nerve in its concavity. It gives three palmar metacarpal arteries.' },
        { id: 'dig', label: 'Digital arteries', text: 'The superficial arch gives three common palmar digital arteries, each dividing into two proper digital arteries at the webs, and one proper digital artery to the medial side of the little finger.' },
        { id: 'ulnar', label: 'Ulnar artery', text: 'Enters the hand superficial to the flexor retinaculum, lateral to the ulnar nerve and the pisiform, gives a deep branch and continues as the superficial arch.' },
        { id: 'radial', label: 'Radial artery', text: 'Leaves the front of the wrist, crosses the snuffbox, then passes between the two heads of the first dorsal interosseous and between the two heads of adductor pollicis to form the deep arch.' },
        { id: 'spb', label: 'Superficial palmar branch of the radial artery', text: 'Arises just above the wrist, runs through or over the thenar muscles and completes the superficial arch.' },
        { id: 'princeps', label: 'Princeps pollicis artery', text: 'Branch of the radial artery as it enters the palm. It supplies both sides of the thumb.' },
        { id: 'indicis', label: 'Radialis indicis artery', text: 'Branch of the radial artery (often with the princeps pollicis) supplying the lateral side of the index finger. The superficial arch does not supply the thumb or this side of the index.' }
      ],
      caption: 'Schematic anterior view of the right hand. Notice that the ulnar artery makes the superficial arch and the radial artery, after its detour round the back, makes the deep one.' },

    { t: 'facts', title: 'Joints, thumb movements and ossification',
      items: [
        '<b>First carpometacarpal joint</b> (trapezium with first metacarpal): <mark>saddle</mark> joint. This is what makes opposition possible.',
        '<b>Metacarpophalangeal joints</b>: <mark>condylar (ellipsoid)</mark>. <b>Interphalangeal joints</b>: <mark>hinge</mark>.',
        'The thumb is rotated 90 degrees: it <b>flexes and extends in the plane of the palm</b> and <b>abducts and adducts at right angles to the palm</b>.',
        '<mark>The thumb tests all three nerves</mark>: abduction and opposition = median; adduction = ulnar; extension = radial.',
        'Pen test: with the hand flat, palm up, the patient lifts the thumb to touch a pen held above it. This tests abductor pollicis brevis (median).',
        'Ossification: <mark>metacarpals 2 to 5 have their epiphysis at the head</mark>; the <mark>first metacarpal and all the phalanges have it at the base</mark>.',
        'The first metacarpal therefore behaves like a phalanx, which is why the thumb is said to have "no metacarpal" or "no middle phalanx".'
      ] },

    { t: 'fig', title: 'Lesion pictures: name the nerve from the posture',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Five hand postures and the nerve behind each</text>
<g data-hs="uclaw"><rect x="14" y="44" width="132" height="330" rx="14" class="f-white k-soft w1"/><g transform="translate(26 70)"><rect x="44" y="198" width="44" height="26" class="f-skin k-ink w2"/><rect x="31" y="52" width="15" height="72" rx="7" class="f-skin k-ink w2"/><rect x="49" y="44" width="15" height="80" rx="7" class="f-skin k-ink w2"/><rect x="67" y="94" width="15" height="30" rx="7" class="f-skin k-ink w2"/><circle cx="74.5" cy="90" r="9" class="f-organ k-ink w2"/><rect x="85" y="100" width="15" height="24" rx="7" class="f-skin k-ink w2"/><circle cx="92.5" cy="96" r="9" class="f-organ k-ink w2"/><rect x="30" y="120" width="72" height="80" rx="12" class="f-skin k-ink w2"/><path d="M30 186 L6 142 Q0 128 10 122 Q20 118 26 132 L30 142 Z" class="f-skin k-ink w2"/></g><text x="80" y="318" text-anchor="middle" class="lbl t-s t-b">Ulnar claw</text><text x="80" y="334" text-anchor="middle" class="lbl t-s">ulnar nerve</text><text x="80" y="350" text-anchor="middle" class="lbl t-s">ring, little fingers</text></g>
<g data-hs="bened"><rect x="154" y="44" width="132" height="330" rx="14" class="f-white k-soft w1"/><g transform="translate(166 70)"><rect x="44" y="198" width="44" height="26" class="f-skin k-ink w2"/><rect x="31" y="52" width="15" height="72" rx="7" class="f-skin k-ink w2"/><rect x="49" y="44" width="15" height="80" rx="7" class="f-skin k-ink w2"/><rect x="30" y="120" width="72" height="80" rx="12" class="f-skin k-ink w2"/><circle cx="74.5" cy="126" r="9" class="f-organ k-ink w2"/><circle cx="92.5" cy="128" r="9" class="f-organ k-ink w2"/><path d="M30 186 L6 142 Q0 128 10 122 Q20 118 26 132 L30 142 Z" class="f-skin k-ink w2"/></g><text x="220" y="318" text-anchor="middle" class="lbl t-s t-b">Benediction sign</text><text x="220" y="334" text-anchor="middle" class="lbl t-s">median at elbow</text><text x="220" y="350" text-anchor="middle" class="lbl t-s">on making a fist</text></g>
<g data-hs="ape"><rect x="294" y="44" width="132" height="330" rx="14" class="f-white k-soft w1"/><g transform="translate(306 70)"><rect x="44" y="198" width="44" height="26" class="f-skin k-ink w2"/><rect x="13" y="78" width="15" height="110" rx="7" class="f-skin k-ink w2"/><rect x="31" y="52" width="15" height="72" rx="7" class="f-skin k-ink w2"/><rect x="49" y="44" width="15" height="80" rx="7" class="f-skin k-ink w2"/><rect x="67" y="52" width="15" height="72" rx="7" class="f-skin k-ink w2"/><rect x="85" y="68" width="15" height="56" rx="7" class="f-skin k-ink w2"/><rect x="30" y="120" width="72" height="80" rx="12" class="f-skin k-ink w2"/><path d="M36 150 Q44 172 40 192" class="f-none k-C w3 dash rnd"/></g><text x="360" y="318" text-anchor="middle" class="lbl t-s t-b">Ape thumb</text><text x="360" y="334" text-anchor="middle" class="lbl t-s">median at wrist</text><text x="360" y="350" text-anchor="middle" class="lbl t-s">flat thenar</text></g>
<g data-hs="drop"><rect x="434" y="44" width="132" height="330" rx="14" class="f-white k-soft w1"/><g transform="translate(446 70)"><rect x="4" y="96" width="76" height="26" rx="8" class="f-skin k-ink w2"/><rect x="70" y="104" width="24" height="64" rx="10" class="f-skin k-ink w2"/><rect x="62" y="160" width="28" height="30" rx="12" class="f-organ k-ink w2"/><path d="M84 92 L112 70" class="f-none k-soft w2 dash"/><text x="6" y="84" class="t-s t-soft">side view</text></g><text x="500" y="318" text-anchor="middle" class="lbl t-s t-b">Wrist drop</text><text x="500" y="334" text-anchor="middle" class="lbl t-s">radial nerve</text><text x="500" y="350" text-anchor="middle" class="lbl t-s">no small muscle lost</text></g>
<g data-hs="cclaw"><rect x="574" y="44" width="132" height="330" rx="14" class="f-white k-soft w1"/><g transform="translate(586 70)"><rect x="44" y="198" width="44" height="26" class="f-skin k-ink w2"/><rect x="13" y="78" width="15" height="110" rx="7" class="f-skin k-ink w2"/><rect x="31" y="94" width="15" height="30" rx="7" class="f-skin k-ink w2"/><circle cx="38.5" cy="90" r="9" class="f-organ k-ink w2"/><rect x="49" y="90" width="15" height="34" rx="7" class="f-skin k-ink w2"/><circle cx="56.5" cy="86" r="9" class="f-organ k-ink w2"/><rect x="67" y="94" width="15" height="30" rx="7" class="f-skin k-ink w2"/><circle cx="74.5" cy="90" r="9" class="f-organ k-ink w2"/><rect x="85" y="100" width="15" height="24" rx="7" class="f-skin k-ink w2"/><circle cx="92.5" cy="96" r="9" class="f-organ k-ink w2"/><rect x="30" y="120" width="72" height="80" rx="12" class="f-skin k-ink w2"/></g><text x="640" y="318" text-anchor="middle" class="lbl t-s t-b">Complete claw</text><text x="640" y="334" text-anchor="middle" class="lbl t-s">median + ulnar,</text><text x="640" y="350" text-anchor="middle" class="lbl t-s">or Klumpke (C8, T1)</text></g>
<text x="20" y="402" class="t-s t-soft">Key: short finger with a ball on top = knuckle bent back, finger joints curled (claw). Ball at the palm = finger folded into the fist.</text>
<text x="20" y="418" class="t-s t-soft">Right hands seen from the palm; the wrist drop panel is a side view.</text>
</svg>`,
      hotspots: [
        { id: 'uclaw', label: 'Ulnar claw hand', text: 'Ulnar nerve lesion. The ring and little fingers claw because they have lost their lumbricals and interossei; the index and middle are saved by the median-supplied first and second lumbricals. Clawing is more marked when the lesion is at the wrist.' },
        { id: 'bened', label: 'Benediction sign (pointing index)', text: 'High median nerve lesion, at or above the elbow. When the patient tries to make a fist the index and middle fingers stay straight (their FDS and FDP are lost) while the ring and little fingers flex with the ulnar half of FDP.' },
        { id: 'ape', label: 'Ape thumb deformity', text: 'Median nerve lesion, classically at the wrist. The thenar eminence wastes and the thumb falls back into the plane of the palm, adducted and laterally rotated by adductor pollicis and the long extensor. Opposition and abduction are lost.' },
        { id: 'drop', label: 'Wrist drop', text: 'Radial nerve lesion above the origin of the wrist extensors (axilla or spiral groove). Grip is weak because the wrist cannot be fixed in extension. A posterior interosseous lesion gives finger drop without wrist drop.' },
        { id: 'cclaw', label: 'Complete claw hand', text: 'All four fingers claw and the thumb lies flat: every intrinsic muscle is lost. Seen in combined median and ulnar nerve lesions and in Klumpke palsy (C8, T1).' }
      ],
      caption: 'Schematic gallery of right hands. Notice that the ulnar claw and the benediction sign look alike at a glance: one is a resting posture, the other appears only on trying to make a fist.' },

    { t: 'table', title: 'Bedside tests for the ulnar nerve',
      head: ['Sign or test', 'How', 'What it shows'],
      rows: [
        ['Froment sign (book test)', 'Grip a sheet of paper between thumb and index; the thumb tip flexes', 'Adductor pollicis lost; FPL (median) substitutes'],
        ['Card test', 'Hold a card between straight fingers', 'Palmar interossei (adduction) lost'],
        ['Egawa test', 'Palm flat, move the middle finger from side to side', 'Dorsal interossei lost'],
        ['Wartenberg sign', 'Little finger stays abducted', 'Palmar interosseous of the little finger lost; extensor digiti minimi unopposed'],
        ['Hypothenar and first web wasting', 'Look for guttering between metacarpals', 'Interossei and hypothenar muscles wasted']
      ] },

    { t: 'photo', title: 'The ulnar claw posture',
      file: 'Ulnar claw hand.JPG',
      caption: `<p>A healthy hand imitating the ulnar claw. Look at the <b>ring and little fingers</b>: the knuckles are tilted back and the finger joints are curled, while the index and middle fingers are nearly straight.</p><p>In a real ulnar palsy you would also see hollowing between the metacarpals and a flat hypothenar eminence.</p>`,
      credit: 'Mcstrother, CC BY 3.0',
      alt: 'Photograph of a hand with the ring and little fingers hyperextended at the knuckles and flexed at the finger joints' },

    { t: 'table', title: 'The five nerves: one summary table',
      head: ['Nerve', 'Root', 'Motor loss', 'Sensory loss', 'Deformity or sign'],
      rows: [
        ['Axillary', 'C5, 6', 'Deltoid, teres minor: abduction 15 to 90° lost', 'Regimental badge area', 'Flat shoulder'],
        ['Musculocutaneous', 'C5, 6, 7', 'Biceps, brachialis, coracobrachialis: weak flexion and supination', 'Lateral forearm', 'Lost biceps jerk'],
        ['Radial', 'C5 to T1', 'Extensors of wrist and fingers (triceps too if in axilla)', 'First dorsal web space', 'Wrist drop'],
        ['Median', 'C5 to T1', 'Thenar muscles, lateral two lumbricals; at elbow also pronators and long flexors', 'Lateral 3½ digits, palmar', 'Ape thumb; benediction sign'],
        ['Ulnar', 'C8, T1', 'Interossei, medial two lumbricals, hypothenar, adductor pollicis; at elbow also FCU, medial FDP', 'Medial 1½ digits', 'Claw hand; Froment sign']
      ] },

    { t: 'photo', title: 'Dupuytren contracture',
      file: 'Morbus dupuytren 1 (fcm).jpg',
      caption: `<p>The <b>ring finger</b> is pulled down into the palm by a thick cord under the skin. This is fibrosis and shortening of the medial part of the <b>palmar aponeurosis</b>, not a nerve or tendon problem.</p><p>The knuckle and the first finger joint flex because the aponeurosis is attached there; the last joint is not flexed.</p>`,
      credit: 'Frank C. Müller, CC BY-SA 4.0',
      alt: 'Photograph of a right hand with the ring finger held flexed by Dupuytren contracture' },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Ulnar paradox', p: 'A lesion at the elbow gives less clawing than a lesion at the wrist. High lesions also paralyse the medial half of FDP, so the ring and little fingers are not curled so strongly. The nearer the lesion is to the hand, the worse the claw.' },
        { h: 'Guyon\'s canal and handlebar palsy', p: 'The ulnar nerve is compressed between the pisiform and the hook of the hamate, as in long-distance cyclists. Intrinsic muscles weaken; sensation on the dorsum is always spared because the dorsal branch arises in the forearm.' },
        { h: 'Median nerve at the elbow', p: 'Adds loss of pronation, weak wrist flexion with ulnar deviation, and loss of flexion of the index and middle fingers and the thumb tip to the wrist picture. On clasping the hands the index stays pointing (Ochsner clasping test).' },
        { h: 'Dupuytren contracture', p: 'Progressive fibrosis of the palmar aponeurosis, usually its medial part, flexing the ring and little fingers at the metacarpophalangeal and proximal interphalangeal joints.' }
      ] },

    { t: 'reveal', title: 'One more',
      q: 'After a deep cut at the wrist a patient cannot hold a sheet of paper between the thumb and the side of the index finger without bending the tip of the thumb. Which muscle is paralysed and which is cheating?',
      a: 'Adductor pollicis (deep branch of the ulnar nerve) is paralysed. Flexor pollicis longus, supplied by the anterior interosseous branch of the median nerve, flexes the thumb tip to pinch the paper instead. This is the Froment sign.' }
  ],

  cards: [
    { q: 'Which hand muscles does the median nerve supply?', a: 'LOAF: lateral two lumbricals, opponens pollicis, abductor pollicis brevis, flexor pollicis brevis.' },
    { q: 'Which muscle is supplied by the superficial branch of the ulnar nerve?', a: 'Palmaris brevis.' },
    { q: 'Origin and insertion of the lumbricals?', a: 'From FDP tendons to the radial side of the dorsal digital expansion.' },
    { q: 'Action of lumbricals and interossei on a finger?', a: 'Flex the metacarpophalangeal joint and extend the interphalangeal joints.' },
    { q: 'Which interossei abduct, and what is their nerve?', a: 'Dorsal interossei (DAB); deep branch of the ulnar nerve.' },
    { q: 'Where do FDS and FDP insert?', a: 'FDS on the sides of the middle phalanx; FDP on the base of the distal phalanx.' },
    { q: 'Which digital synovial sheath is continuous with the ulnar bursa?', a: 'The little finger.' },
    { q: 'What separates the thenar and midpalmar spaces?', a: 'The intermediate palmar septum, attached to the third metacarpal.' },
    { q: 'Which artery mainly forms the superficial palmar arch?', a: 'Ulnar artery.' },
    { q: 'Which artery mainly forms the deep palmar arch?', a: 'Radial artery, completed by the deep branch of the ulnar.' },
    { q: 'Type of the first carpometacarpal joint?', a: 'Saddle (sellar) synovial joint.' },
    { q: 'Where is the epiphysis of the first metacarpal?', a: 'At its base, like the phalanges; metacarpals 2 to 5 have it at the head.' },
    { q: 'What does the Froment sign test?', a: 'Adductor pollicis (ulnar nerve); FPL flexes the thumb tip instead.' },
    { q: 'Which muscles do the card test and the Egawa test assess?', a: 'Card test: palmar interossei. Egawa test: dorsal interossei.' },
    { q: 'What is the ulnar paradox?', a: 'Higher ulnar lesions cause less clawing because the medial half of FDP is also paralysed.' },
    { q: 'Which nerve is called the labourer\'s nerve?', a: 'Median nerve. The ulnar is the musician\'s nerve.' },
    { q: 'Autonomous sensory area of the radial nerve?', a: 'Dorsum of the first web space.' },
    { q: 'Which nerve does each thumb movement test?', a: 'Abduction and opposition: median. Adduction: ulnar. Extension: radial.' }
  ],

  quiz: [
    { q: 'All of the following muscles are supplied by the median nerve EXCEPT:',
      opts: ['Abductor pollicis brevis', 'Opponens pollicis', 'Adductor pollicis', 'First lumbrical'], ans: 2,
      why: 'Adductor pollicis is supplied by the deep branch of the ulnar nerve. The median supplies the LOAF muscles.' },
    { q: 'A lumbrical muscle:',
      opts: ['Arises from the tendon of flexor digitorum superficialis', 'Inserts on the ulnar side of the extensor expansion', 'Flexes the interphalangeal joints', 'Flexes the metacarpophalangeal joint and extends the interphalangeal joints'], ans: 3,
      why: 'Lumbricals arise from FDP tendons, insert on the radial side of the dorsal digital expansion, flex the MCP joint and extend the IP joints.' },
    { q: 'Infection of the synovial sheath of the little finger is most likely to spread to the:',
      opts: ['Ulnar bursa', 'Radial bursa', 'Thenar space', 'Sheath of the ring finger'], ans: 0,
      why: 'The digital sheath of the little finger is continuous with the ulnar bursa. The thumb sheath is the radial bursa; the other three sheaths are separate.' },
    { q: 'The superficial palmar arch is formed mainly by the:',
      opts: ['Radial artery', 'Ulnar artery', 'Anterior interosseous artery', 'Princeps pollicis artery'], ans: 1,
      why: 'The ulnar artery continues as the superficial arch, completed by the superficial palmar branch of the radial. The radial artery mainly forms the deep arch.' },
    { q: 'A patient with a cut at the front of the wrist has a flat thenar eminence, and the thumb lies in the same plane as the fingers. He cannot touch the tip of the little finger with the thumb. The nerve injured is the:',
      opts: ['Ulnar nerve', 'Radial nerve', 'Median nerve', 'Anterior interosseous nerve'], ans: 2,
      why: 'Ape thumb deformity with loss of opposition indicates a median nerve lesion at the wrist affecting the thenar muscles.' },
    { q: 'Clawing of the ring and little fingers is most marked when the ulnar nerve is injured at the:',
      opts: ['Axilla', 'Middle of the arm', 'Medial epicondyle', 'Wrist'], ans: 3,
      why: 'At the wrist the medial half of FDP is intact and flexes the interphalangeal joints strongly, exaggerating the claw. This is the ulnar paradox.' },
    { q: 'Froment sign is positive due to paralysis of:',
      opts: ['Adductor pollicis', 'Flexor pollicis longus', 'Opponens pollicis', 'First palmar interosseous'], ans: 0,
      why: 'With adductor pollicis paralysed, the patient grips paper by flexing the thumb tip with FPL, which is supplied by the median nerve and is working.' },
    { q: 'The card test assesses the:',
      opts: ['Lumbricals', 'Palmar interossei', 'Dorsal interossei', 'Thenar muscles'], ans: 1,
      why: 'Holding a card between extended fingers needs adduction by the palmar interossei. The Egawa test assesses the dorsal interossei.' },
    { q: 'A pulp space infection of the finger can cause necrosis of the:',
      opts: ['Whole distal phalanx', 'Proximal one fifth of the distal phalanx', 'Distal four fifths of the distal phalanx', 'Middle phalanx'], ans: 2,
      why: 'Raised pressure in the closed pulp compartments occludes the vessels to the shaft. The base (epiphysis) gets its artery proximal to the pulp space and survives.' },
    { q: 'Regarding ossification in the hand, which statement is correct?',
      opts: ['All metacarpals have an epiphysis at the head', 'The first metacarpal has its epiphysis at the base', 'The phalanges have epiphyses at their heads', 'The second metacarpal has its epiphysis at the base'], ans: 1,
      why: 'The first metacarpal and all phalanges have a basal epiphysis. Metacarpals 2 to 5 have the epiphysis at the head.' },
    { q: 'When asked to make a fist, a patient keeps the index and middle fingers extended while the ring and little fingers flex. The lesion is of the:',
      opts: ['Ulnar nerve at the wrist', 'Ulnar nerve at the elbow', 'Radial nerve in the spiral groove', 'Median nerve at the elbow'], ans: 3,
      why: 'A high median lesion paralyses FDS and the lateral half of FDP, so the index and middle fingers cannot flex: the benediction sign or pointing index.' },
    { q: 'The deep branch of the ulnar nerve supplies all of the following EXCEPT:',
      opts: ['Palmaris brevis', 'Dorsal interossei', 'Adductor pollicis', 'Third and fourth lumbricals'], ans: 0,
      why: 'Palmaris brevis is supplied by the superficial branch of the ulnar nerve. The deep branch supplies the other ulnar-innervated intrinsic muscles.' },
    { q: 'The radial artery enters the palm by passing between the two heads of the:',
      opts: ['Flexor pollicis brevis', 'Abductor pollicis brevis', 'First dorsal interosseous', 'First palmar interosseous'], ans: 2,
      why: 'From the snuffbox the radial artery passes between the two heads of the first dorsal interosseous and then between the heads of adductor pollicis to form the deep arch.' },
    { q: 'A cyclist has weakness of finger abduction and adduction with wasting of the first dorsal web space. Sensation over the dorsum of the little finger is normal. The lesion is most likely at:',
      opts: ['The cubital tunnel', 'Guyon\'s canal', 'The carpal tunnel', 'The medial cord'], ans: 1,
      why: 'Handlebar palsy compresses the ulnar nerve in Guyon\'s canal. Dorsal sensation is spared because the dorsal branch leaves the nerve in the forearm.' }
  ]
});
