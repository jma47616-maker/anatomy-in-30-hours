ANAT.lesson({
  id: 'h16',
  hour: 16,
  module: 'upperlimb',
  title: 'Shoulder, arm and cubital fossa',
  hook: 'A golf ball on a tee, held in place by four small muscles. Then one artery and three nerves run down the arm to a triangle in front of the elbow.',
  blocks: [
    { t: 'story', title: 'The simple version: a golf ball on a tee',
      html: `<p>The shoulder is a <b>golf ball sitting on a tee</b>. The ball (head of the humerus) is far bigger than the tee (the glenoid), which is why you can scratch your back and throw a ball, and also why this joint falls off its tee more often than any other.</p>
<p>Four small muscles grip the ball like <b>four fingers of a hand</b>, one on top, two behind and one in front. That grip is the rotator cuff. There is no finger underneath, so the ball slips out downwards.</p>
<p>Below the shoulder the arm is simple: a front room of flexors with one nerve, a back room with one extensor and one nerve, and a main artery that you can feel all the way down to a small triangle in front of the elbow, where blood is taken and blood pressure is heard.</p>` },

    { t: 'fig', title: 'Rotator cuff: four muscles round a socket',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Right glenoid from the side: a cuff that is open below</text>
<text x="20" y="430" class="t-s t-soft">← posterior</text><text x="632" y="430" class="t-s t-soft">anterior →</text>
<g data-hs="arch"><path d="M170 150 Q180 70 300 62 L345 70 Q350 86 330 92 Q230 96 205 160 Z" class="f-bone k-ink w2"/><path d="M455 160 Q500 150 505 110 Q500 85 470 88 Q455 95 462 118 Q455 135 440 145 Z" class="f-bone k-ink w2"/><path d="M345 78 Q410 56 470 92" class="f-none k-soft w6 rnd"/><text x="178" y="54" class="lbl">Acromion</text><text x="514" y="106" class="lbl">Coracoid</text><text x="352" y="46" class="lbl t-s">Coracoacromial ligament</text></g>
<g data-hs="bursa"><ellipse cx="352" cy="112" rx="78" ry="9" class="f-csf k-vein w1"/><path d="M126 114 L274 112" class="lead"/><text x="22" y="118" class="lbl t-s">Subacromial bursa</text></g>
<g data-hs="supra"><ellipse cx="355" cy="143" rx="64" ry="19" class="f-muscle k-ink w2"/><text x="318" y="147" class="lbl t-s">Supraspinatus</text></g>
<path d="M360 170 Q410 175 418 245 Q420 320 360 325 Q300 320 302 245 Q310 175 360 170 Z" class="f-bone2 k-ink w2"/><text x="336" y="255" class="t-s">Glenoid</text>
<g data-hs="biceps"><circle cx="360" cy="180" r="8" class="f-white k-ink w2"/><path d="M369 180 L546 187" class="lead"/><text x="550" y="191" class="lbl t-s">Long head of biceps</text></g>
<g data-hs="infra"><ellipse cx="245" cy="212" rx="50" ry="42" class="f-muscle k-ink w2"/><text x="209" y="216" class="lbl t-s">Infraspinatus</text></g>
<g data-hs="tminor"><ellipse cx="262" cy="302" rx="40" ry="28" class="f-muscle k-ink w2"/><text x="231" y="306" class="lbl t-s">Teres minor</text></g>
<g data-hs="subscap"><ellipse cx="480" cy="257" rx="50" ry="72" class="f-muscle k-ink w2"/><text x="443" y="261" class="lbl t-s">Subscapularis</text></g>
<g data-hs="triceps"><circle cx="360" cy="340" r="11" class="f-muscle2 k-ink w2"/><text x="396" y="380" class="lbl t-s">Long head of triceps</text></g>
<g data-hs="gap"><path d="M305 332 Q360 396 420 332" class="f-none k-C w4 dash rnd"/><text x="286" y="414" class="lbl t-s t-b">Inferior gap: no cuff here</text></g>
</svg>`,
      hotspots: [
        { id: 'supra', label: 'Supraspinatus', text: 'Supraspinous fossa to the top facet of the greater tubercle. Suprascapular nerve (C5, C6). Starts abduction (first 15 degrees). The most commonly torn cuff tendon, as it is squeezed under the arch.' },
        { id: 'infra', label: 'Infraspinatus', text: 'Infraspinous fossa to the middle facet of the greater tubercle. Suprascapular nerve. Lateral rotator of the arm.' },
        { id: 'tminor', label: 'Teres minor', text: 'Upper two thirds of the lateral border of the scapula to the lowest facet of the greater tubercle. Axillary nerve. Lateral rotator.' },
        { id: 'subscap', label: 'Subscapularis', text: 'Subscapular fossa to the lesser tubercle. Upper and lower subscapular nerves. The only cuff muscle in front and the only medial rotator of the cuff.' },
        { id: 'biceps', label: 'Long head of biceps', text: 'Arises from the supraglenoid tubercle inside the capsule. It is intracapsular but extrasynovial, and leaves the joint through the bicipital groove in a synovial sheath.' },
        { id: 'triceps', label: 'Long head of triceps', text: 'Arises from the infraglenoid tubercle. It is the only support below the joint, and it separates the quadrangular space from the triangular space.' },
        { id: 'gap', label: 'Inferior deficiency of the cuff', text: 'No cuff muscle lies below and the capsule is lax here to allow abduction. The head therefore dislocates downwards first and then comes to rest anteriorly under the coracoid.' },
        { id: 'arch', label: 'Coracoacromial arch', text: 'Acromion, coracoid process and the coracoacromial ligament form a secondary socket that stops upward displacement of the head.' },
        { id: 'bursa', label: 'Subacromial (subdeltoid) bursa', text: 'Lies between the arch and the supraspinatus tendon. It does not communicate with the joint unless the supraspinatus tendon is torn. The subscapular bursa does communicate.' }
      ],
      caption: 'Schematic lateral view of the right glenoid with the humerus removed. Notice that muscles guard the top, back and front, but nothing guards the bottom.' },

    { t: 'table', title: 'SITS: the rotator cuff at a glance',
      head: ['Muscle', 'Inserts on', 'Nerve', 'Action'],
      rows: [
        ['Supraspinatus', 'Greater tubercle, upper facet', 'Suprascapular (C5, 6)', 'Initiates abduction, 0 to 15°'],
        ['Infraspinatus', 'Greater tubercle, middle facet', 'Suprascapular (C5, 6)', 'Lateral rotation'],
        ['Teres minor', 'Greater tubercle, lower facet', 'Axillary (C5, 6)', 'Lateral rotation'],
        ['Subscapularis', 'Lesser tubercle', 'Upper and lower subscapular (C5, 6)', 'Medial rotation']
      ] },

    { t: 'facts', title: 'Shoulder joint essentials',
      items: [
        'Type: synovial <b>ball and socket</b>. The glenoid is deepened by the fibrocartilaginous glenoid labrum. Stability depends on the <mark>rotator cuff</mark>, not on bone or ligaments.',
        'It is the <mark>most commonly dislocated</mark> large joint. The usual dislocation is <mark>anteroinferior (subcoracoid)</mark>; the <b>axillary nerve</b> is the nerve at risk.',
        'Ligaments: three glenohumeral ligaments (thickenings of the front of the capsule), coracohumeral, transverse humeral (bridges the bicipital groove) and the coracoacromial ligament.',
        'Bursae: the <mark>subscapular bursa communicates</mark> with the joint; the <mark>subacromial bursa does not</mark>.',
        'The capsule is attached to the anatomical neck, except medially where it descends on to the surgical neck. It is lax and redundant below.',
        '<b>Sternoclavicular joint</b>: <mark>saddle</mark> type with a complete articular disc. It is the only bony link between the upper limb and the axial skeleton.',
        '<b>Acromioclavicular joint</b>: <mark>plane</mark> synovial joint. Its strength comes from the coracoclavicular ligament.',
        'Posterior dislocation is rare and suggests a seizure or electric shock.'
      ] },

    { t: 'steps', title: 'Raising the arm sideways: who does what',
      items: [
        { h: '0 to 15 degrees: supraspinatus', p: 'Supraspinatus starts the movement and holds the head against the glenoid so that deltoid has a fulcrum.' },
        { h: '15 to 90 degrees: deltoid', p: 'The multipennate middle fibres of deltoid do the lifting. Supplied by the axillary nerve.' },
        { h: 'Above 90 degrees: the scapula rotates', p: 'Serratus anterior (lower digitations pulling the inferior angle forwards) and trapezius (upper and lower fibres) rotate the scapula so the glenoid faces upwards.' },
        { h: 'Scapulohumeral rhythm', p: 'Humerus and scapula move together in a ratio of 2:1. Of 180 degrees of abduction, about 120 occur at the shoulder joint and 60 by rotation of the scapula.' },
        { h: 'A hidden step', p: 'The humerus rotates laterally during full abduction so that the greater tubercle clears the acromion. A painful arc between 60 and 120 degrees points to supraspinatus tendinitis or subacromial bursitis.' }
      ] },

    { t: 'photo', title: 'Radiograph: anterior dislocation',
      file: 'Shoulder dislocation, anteroposterior before reduction.jpg',
      caption: `<p>The head of the humerus is no longer opposite the glenoid. It has slipped <b>down and forwards</b> to lie below the coracoid process, through the unguarded lower part of the capsule.</p><p>Clinically the shoulder loses its round contour and the axillary nerve must be tested over the "regimental badge" area before and after reduction.</p>`,
      credit: 'Mikael Häggström, M.D., CC0',
      alt: 'Anteroposterior radiograph of a left shoulder with the humeral head displaced below the coracoid process' },

    { t: 'fig', title: 'Three gaps behind the shoulder',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Right scapular region from behind: spaces and what passes</text>
<text x="20" y="432" class="t-s t-soft">← medial</text><text x="640" y="432" class="t-s t-soft">lateral →</text>
<path d="M170 80 L420 95 L445 140 L250 392 L215 380 Z" class="f-bone k-ink w2"/><text x="215" y="150" class="t-s t-soft">scapula</text>
<circle cx="505" cy="125" r="42" class="f-bone k-ink w2"/><rect x="500" y="150" width="46" height="280" rx="10" class="f-bone k-ink w2"/><text x="556" y="160" class="t-s t-soft">surgical neck</text><text x="556" y="420" class="t-s t-soft">humerus</text>
<g data-hs="tmajor"><path d="M240 355 L270 392 L506 300 L500 262 Z" class="f-muscle2 k-ink w2"/><text x="292" y="364" class="lbl t-s" transform="rotate(-21 292 364)">Teres major</text></g>
<g data-hs="lht"><path d="M425 160 L455 160 L452 430 L420 430 Z" class="f-muscle k-ink w2"/><text x="432" y="318" class="lbl t-s" transform="rotate(90 432 318)">Long head of triceps</text></g>
<g data-hs="tminor"><path d="M318 300 L372 225 L520 150 L532 178 Z" class="f-muscle2 k-ink w2"/><text x="372" y="262" class="lbl t-s" transform="rotate(-29 372 262)">Teres minor</text></g>
<g data-hs="uts"><path d="M340 291 L420 246 L420 289 L352 314 Z" class="f-a k-A w2"/><path d="M152 296 L346 298" class="lead"/><text x="20" y="294" class="lbl t-s t-b">Upper triangular space</text></g>
<g data-hs="csa"><path d="M412 272 Q380 276 352 262" class="f-none k-art w4 rnd"/><text x="20" y="310" class="lbl t-s t-art">Circumflex scapular a.</text></g>
<g data-hs="quad"><path d="M457 223 L499 199 L499 261 L457 276 Z" class="f-a k-A w2"/><path d="M572 200 L500 228" class="lead"/><text x="575" y="200" class="lbl t-s t-b">Quadrangular space</text></g>
<g data-hs="axn"><path d="M462 238 Q505 222 552 244" class="f-none k-nerve w4 rnd"/><path d="M462 252 Q505 238 552 260" class="f-none k-art w4 rnd"/><text x="575" y="246" class="lbl t-s">Axillary n. and post.</text><text x="575" y="259" class="lbl t-s">circumflex humeral a.</text></g>
<g data-hs="lti"><path d="M456 323 L499 306 L478 412 Z" class="f-a k-A w2"/><path d="M572 322 L494 334" class="lead"/><text x="575" y="320" class="lbl t-s t-b">Lower triangular interval</text></g>
<g data-hs="radial"><path d="M466 330 Q480 372 528 404" class="f-none k-nerve w4 rnd"/><path d="M476 326 Q490 362 536 392" class="f-none k-art w4 rnd"/><text x="575" y="366" class="lbl t-s">Radial n. and</text><text x="575" y="379" class="lbl t-s">profunda brachii a.</text></g>
</svg>`,
      hotspots: [
        { id: 'quad', label: 'Quadrangular space', text: 'Bounded above by teres minor (subscapularis from the front), below by teres major, medially by the long head of triceps and laterally by the surgical neck of the humerus.' },
        { id: 'axn', label: 'Axillary nerve and posterior circumflex humeral vessels', text: 'The contents of the quadrangular space. They wind round the surgical neck deep to deltoid, so a fracture of the surgical neck or a downward dislocation injures the nerve.' },
        { id: 'uts', label: 'Upper triangular space', text: 'Bounded by teres minor above, teres major below and the long head of triceps laterally. It transmits the circumflex scapular artery.' },
        { id: 'csa', label: 'Circumflex scapular artery', text: 'Branch of the subscapular artery. It curls round the lateral border of the scapula to join the scapular anastomosis in the infraspinous fossa. No nerve passes through this space.' },
        { id: 'lti', label: 'Lower triangular space (triangular interval)', text: 'Bounded by teres major above, the long head of triceps medially and the shaft of the humerus laterally.' },
        { id: 'radial', label: 'Radial nerve and profunda brachii artery', text: 'Pass through the lower triangular interval to reach the spiral groove on the back of the humerus.' },
        { id: 'tminor', label: 'Teres minor', text: 'Upper boundary of the quadrangular and upper triangular spaces when seen from behind. Supplied by the axillary nerve; its nerve bears a pseudoganglion.' },
        { id: 'tmajor', label: 'Teres major', text: 'Lower boundary of the upper two spaces and upper boundary of the lower interval. Inserts on the medial lip of the bicipital groove. Lower subscapular nerve.' },
        { id: 'lht', label: 'Long head of triceps', text: 'Passes in front of teres minor and behind teres major, splitting the gap between them into the quadrangular space laterally and the triangular space medially.' }
      ],
      caption: 'Schematic posterior view of the right shoulder. Notice that the long head of triceps is the divider: a nerve goes through the lateral and lower gaps, only an artery through the medial one.' },

    { t: 'facts', title: 'Deltoid, axillary nerve and the back muscles',
      items: [
        '<b>Deltoid</b>: anterior fibres flex and medially rotate, <mark>middle (multipennate) fibres abduct</mark>, posterior fibres extend and laterally rotate. Inserts on the deltoid tuberosity.',
        '<b>Axillary nerve (C5, C6)</b>: from the posterior cord, through the <mark>quadrangular space</mark>, round the surgical neck. Supplies <mark>deltoid, teres minor</mark> and skin via the upper lateral cutaneous nerve of the arm.',
        'Axillary nerve injury: loss of abduction from 15 to 90 degrees, flattened shoulder, and loss of sensation over the lower half of deltoid, the <mark>regimental badge area</mark>.',
        '<b>Trapezius</b>: motor supply from the <b>spinal accessory nerve</b>; C3 and C4 are proprioceptive. Injury in the posterior triangle gives a drooping shoulder and winging that is <mark>visible at rest</mark> and increases on abduction.',
        'Contrast: <b>serratus anterior</b> winging (long thoracic nerve) is brought out by <mark>pushing against a wall</mark>.',
        '<b>Latissimus dorsi</b>: the <mark>climber\'s muscle</mark>. Inserts in the floor of the bicipital groove. <mark>Thoracodorsal nerve</mark> (C6, 7, 8). Extends, adducts and medially rotates.',
        '<b>Triangle of auscultation</b>: <mark>trapezius</mark> medially, <mark>medial border of scapula</mark> laterally, <mark>latissimus dorsi</mark> below. Floor: rhomboid major and the 6th and 7th ribs with the 6th space.',
        'Rhomboids and levator scapulae: dorsal scapular nerve (C5). They retract and elevate the scapula.'
      ] },

    { t: 'photo', title: 'Gray\'s plate: nerves behind the shoulder',
      file: 'Gray810.png',
      caption: `<p>The right shoulder from behind with deltoid cut away. Follow the <b>suprascapular nerve</b> under the transverse scapular ligament to supraspinatus and infraspinatus, and the <b>axillary nerve</b> emerging below teres minor to wrap round the neck of the humerus.</p><p>Compare the gaps here with the diagram above.</p>`,
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of the suprascapular and axillary nerves of the right side seen from behind' },

    { t: 'fig', title: 'The humerus and the nerves that touch it',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="24" class="t-h">Right humerus from the front: three nerves hug the bone</text>
<text x="20" y="508" class="t-s t-soft">← lateral</text><text x="640" y="508" class="t-s t-soft">medial →</text>
<circle cx="396" cy="92" r="42" class="f-bone k-ink w2"/><ellipse cx="334" cy="96" rx="24" ry="30" class="f-bone k-ink w2"/>
<path d="M338 118 L384 118 L384 380 Q398 420 432 438 Q438 456 416 462 L406 482 Q386 494 366 482 Q346 494 326 484 L318 462 Q294 456 300 438 Q328 420 338 380 Z" class="f-bone k-ink w2"/>
<ellipse cx="366" cy="112" rx="11" ry="15" class="f-bone2 k-ink w1"/>
<text x="446" y="76" class="t-s t-soft">head</text><text x="262" y="60" class="t-s t-soft">greater tubercle</text>
<g data-hs="lhb"><path d="M350 62 L350 138" class="f-none k-soft w6 rnd"/><path d="M228 88 L346 96" class="lead"/><text x="96" y="86" class="lbl t-s">Long head of biceps</text><text x="96" y="99" class="lbl t-s">in the bicipital groove</text></g>
<g data-hs="axn"><path d="M332 140 H390" class="f-none k-ink w1 dash"/><path d="M442 160 Q372 126 296 162" class="f-none k-nerve w4 rnd"/><text x="96" y="146" class="lbl">Axillary nerve</text><text x="96" y="160" class="lbl t-s">round the surgical neck</text></g>
<g data-hs="pm"><rect x="333" y="168" width="8" height="70" class="f-muscle2 k-none"/><path d="M204 204 L332 200" class="lead"/><text x="96" y="202" class="lbl t-s">Pectoralis major:</text><text x="96" y="215" class="lbl t-s">lateral lip</text></g>
<g data-hs="ld"><rect x="344" y="160" width="8" height="52" class="f-C k-none"/><path d="M478 172 L353 176" class="lead"/><text x="482" y="176" class="lbl t-s">Latissimus dorsi: floor</text></g>
<g data-hs="tm"><rect x="355" y="168" width="8" height="58" class="f-muscle2 k-none"/><path d="M478 208 L364 204" class="lead"/><text x="482" y="212" class="lbl t-s">Teres major: medial lip</text></g>
<g data-hs="radial"><path d="M408 236 Q372 268 334 318" class="f-none k-nerve w4 rnd dash"/><path d="M334 318 Q312 376 322 440" class="f-none k-nerve w4 rnd"/><text x="96" y="304" class="lbl">Radial nerve</text><text x="96" y="318" class="lbl t-s">in the spiral groove (behind)</text></g>
<g data-hs="supra"><rect x="322" y="386" width="80" height="16" class="f-C k-none o50"/><text x="482" y="386" class="lbl t-s">Supracondylar fracture:</text><text x="482" y="399" class="lbl t-s">median n., brachial artery</text></g>
<g data-hs="ulnar"><path d="M414 262 Q418 364 438 424" class="f-none k-nerve w4 rnd"/><path d="M438 424 Q448 454 434 494" class="f-none k-nerve w4 rnd dash"/><text x="482" y="444" class="lbl">Ulnar nerve</text><text x="482" y="458" class="lbl t-s">behind the medial epicondyle</text></g>
</svg>`,
      hotspots: [
        { id: 'axn', label: 'Axillary nerve at the surgical neck', text: 'Winds round the surgical neck with the posterior circumflex humeral vessels. Injured in fractures of the surgical neck and in anteroinferior dislocation.' },
        { id: 'radial', label: 'Radial nerve in the spiral groove', text: 'Runs with the profunda brachii artery on the back of the shaft between the lateral and medial heads of triceps. A midshaft fracture causes wrist drop with triceps spared.' },
        { id: 'ulnar', label: 'Ulnar nerve behind the medial epicondyle', text: 'Lies in a groove behind the medial epicondyle (the "funny bone"). Injured in medial epicondyle fractures and, late, by cubitus valgus (tardy ulnar palsy).' },
        { id: 'supra', label: 'Supracondylar region', text: 'In a supracondylar fracture the proximal fragment spears forwards into the brachial artery and median nerve. The anterior interosseous branch is the commonest nerve affected.' },
        { id: 'lhb', label: 'Long head of biceps in the groove', text: 'The bicipital (intertubercular) groove holds the tendon of the long head of biceps in its synovial sheath and the ascending branch of the anterior circumflex humeral artery.' },
        { id: 'pm', label: 'Pectoralis major', text: 'Inserts on the lateral lip of the bicipital groove by a bilaminar tendon. One of the "two majors".' },
        { id: 'ld', label: 'Latissimus dorsi', text: 'Inserts in the floor of the bicipital groove after winding round teres major. The "lady" between the two majors.' },
        { id: 'tm', label: 'Teres major', text: 'Inserts on the medial lip of the bicipital groove. The other "major".' }
      ],
      caption: 'Schematic anterior view of the right humerus. Notice the three fracture sites and their nerves from top to bottom: axillary, radial, then median (front) and ulnar (behind the medial epicondyle).' },

    { t: 'mnemonic', title: 'Bicipital groove',
      text: 'A lady between two majors',
      expand: `<p><b>La</b>tissimus dorsi (the lady) sits in the <b>floor</b> of the groove, between pectoralis <b>major</b> on the lateral lip and teres <b>major</b> on the medial lip.</p>
<p>Contents of the groove: the tendon of the <b>long head of biceps</b> with its synovial sheath, and the <b>ascending branch of the anterior circumflex humeral artery</b>.</p>` },

    { t: 'facts', title: 'Front and back of the arm',
      items: [
        '<b>Biceps brachii</b>: long head from the supraglenoid tubercle, short head from the tip of the coracoid. Inserts on the <mark>posterior part of the radial tuberosity</mark> and, by the <b>bicipital aponeurosis</b>, into the deep fascia of the forearm.',
        'Biceps is the <mark>powerful supinator of the flexed forearm</mark> (turning a screwdriver or corkscrew) and a flexor of the elbow. The <b>supinator</b> muscle supinates when the elbow is extended.',
        '<b>Brachialis</b>: the <mark>chief flexor of the elbow</mark>, inserting on the coronoid process and ulnar tuberosity. <mark>Dual nerve supply</mark>: musculocutaneous (motor) and radial (to its lateral part).',
        '<b>Coracobrachialis</b>: tip of the coracoid to the middle of the medial border of the humerus. It is <mark>pierced by the musculocutaneous nerve</mark>.',
        '<b>Musculocutaneous nerve (C5, 6, 7)</b>: supplies the three flexors of the arm and ends as the <mark>lateral cutaneous nerve of the forearm</mark>. Lesion: weak elbow flexion and supination, lost biceps jerk, numb lateral forearm.',
        '<b>Triceps</b>: long head from the infraglenoid tubercle, lateral head above the spiral groove, medial head below it. Inserts on the olecranon. <b>Radial nerve</b>, each head separately.',
        '<b>Anconeus</b>: lateral epicondyle to the olecranon; radial nerve. A weak extensor that steadies the ulna in pronation.',
        'The level of the <b>insertion of coracobrachialis</b> is a landmark: the nutrient artery enters the humerus, the median nerve crosses the brachial artery, the ulnar nerve pierces the medial septum and the radial nerve pierces the lateral septum near here.'
      ] },

    { t: 'steps', title: 'Brachial artery from armpit to elbow',
      items: [
        { h: 'Begins', p: 'At the lower border of teres major, as the continuation of the axillary artery. It is superficial throughout, covered only by skin and fascia, overlapped by biceps.' },
        { h: 'Median nerve crosses it', p: 'The median nerve starts lateral to the artery, crosses in front of it at the middle of the arm and lies medial to it at the elbow.' },
        { h: 'Branches', p: 'Profunda brachii (largest, travels with the radial nerve), nutrient artery to the humerus, superior ulnar collateral (travels with the ulnar nerve), inferior ulnar collateral, and muscular branches.' },
        { h: 'At the elbow', p: 'Lies medial to the biceps tendon, under the bicipital aponeurosis. This is where the brachial pulse is felt and the stethoscope is placed for blood pressure.' },
        { h: 'Ends', p: 'At the level of the neck of the radius in the cubital fossa, dividing into the radial and ulnar arteries.' },
        { h: 'Anastomosis round the elbow', p: 'Collaterals from above meet recurrents from below. In front of the lateral epicondyle the radial collateral meets the radial recurrent; behind the medial epicondyle the superior ulnar collateral meets the posterior ulnar recurrent.' }
      ] },

    { t: 'fig', title: 'Cubital fossa: MBBR',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Right cubital fossa from the front</text>
<text x="20" y="432" class="t-s t-soft">← LATERAL (thumb side)</text><text x="590" y="432" class="t-s t-soft">MEDIAL →</text>
<g data-hs="floor"><path d="M240 70 L478 96 L404 236 L300 236 Z" class="f-organ k-none"/><path d="M300 236 L404 236 L352 384 Z" class="f-skin k-none"/><text x="398" y="416" class="lbl t-s">Floor: brachialis, then supinator</text></g>
<path d="M205 112 H505" class="f-none k-soft w1 dash"/><text x="556" y="116" class="t-s t-soft">base: epicondyle line</text>
<g data-hs="br"><path d="M175 68 L240 68 L360 400 L305 410 Z" class="f-muscle k-ink w2"/><path d="M118 204 L222 208" class="lead"/><text x="22" y="202" class="lbl">Brachioradialis</text><text x="22" y="217" class="lbl t-s">lateral boundary</text></g>
<g data-hs="pt"><path d="M470 95 L530 115 L372 400 L332 385 Z" class="f-muscle2 k-ink w2"/><path d="M556 240 L470 226" class="lead"/><text x="560" y="240" class="lbl">Pronator teres</text><text x="560" y="255" class="lbl t-s">medial boundary</text></g>
<g data-hs="radialn"><path d="M285 68 L290 150 Q294 185 300 205 M300 205 Q306 290 322 350 M300 205 Q284 232 276 262" class="f-none k-nerve w6 rnd"/><text x="232" y="44" class="lbl t-s">Radial nerve</text></g>
<g data-hs="biceps"><path d="M320 68 L380 68 L354 205 L338 305 L326 305 L332 205 Z" class="f-white k-ink w2"/><text x="312" y="58" class="lbl t-s">Biceps tendon</text></g>
<g data-hs="artery"><path d="M405 68 L396 160 Q388 220 374 252 M374 252 Q346 300 340 372 M374 252 Q388 290 394 320" class="f-none k-art w6 rnd"/><text x="372" y="44" class="lbl t-s t-art">Brachial artery</text><text x="246" y="398" class="lbl t-s t-art">radial a.</text><text x="418" y="356" class="lbl t-s t-art">ulnar a.</text></g>
<g data-hs="median"><path d="M440 68 L426 160 Q412 265 390 322" class="f-none k-nerve w6 rnd"/><text x="448" y="58" class="lbl t-s">Median nerve</text></g>
<g data-hs="apo"><path d="M348 182 L352 208 L470 292 L482 256 Z" class="f-grey k-ink w1 o50"/><path d="M556 302 L462 276" class="lead"/><text x="560" y="300" class="lbl t-s">Bicipital aponeurosis</text></g>
<g data-hs="veins"><path d="M150 420 L160 68 M545 380 L528 68 M154 322 L536 192" class="f-none k-vein w6 rnd o50"/><text x="40" y="84" class="lbl t-s t-vein">Cephalic vein</text><text x="560" y="84" class="lbl t-s t-vein">Basilic vein</text><text x="20" y="346" class="lbl t-s t-vein">Median cubital vein</text></g>
</svg>`,
      hotspots: [
        { id: 'br', label: 'Brachioradialis', text: 'Lateral boundary of the fossa. The radial nerve lies under cover of its medial edge. The apex of the fossa is where it overlaps pronator teres.' },
        { id: 'pt', label: 'Pronator teres', text: 'Medial boundary of the fossa. The median nerve leaves the fossa between its two heads; the ulnar artery passes deep to its deep head.' },
        { id: 'floor', label: 'Floor', text: 'Brachialis above and supinator below. The base is an imaginary line joining the two epicondyles.' },
        { id: 'median', label: 'Median nerve', text: 'The most medial content. It gives branches to the superficial flexors from its medial side, so it is safer to dissect on its lateral side.' },
        { id: 'artery', label: 'Brachial artery', text: 'Lies medial to the biceps tendon and divides at the level of the neck of the radius into the radial artery (lateral) and the ulnar artery (medial, deeper, larger).' },
        { id: 'biceps', label: 'Biceps tendon', text: 'The central landmark. It twists to reach the posterior part of the radial tuberosity. The artery is felt just medial to it.' },
        { id: 'radialn', label: 'Radial nerve', text: 'The most lateral content, between brachioradialis and brachialis. In front of the lateral epicondyle it divides into the superficial branch and the deep branch (posterior interosseous nerve).' },
        { id: 'apo', label: 'Bicipital aponeurosis', text: 'A fan from the biceps tendon to the deep fascia on the medial side. It separates the median cubital vein in the roof from the brachial artery and median nerve beneath, protecting them during venepuncture.' },
        { id: 'veins', label: 'Superficial veins in the roof', text: 'Cephalic vein laterally, basilic vein medially, joined by the median cubital vein, which runs upwards and medially. The median cubital vein is the vein of choice for venepuncture.' }
      ],
      caption: 'Schematic anterior view of the right cubital fossa, so lateral is on the left of the picture. Contents from medial to lateral: Median nerve, Brachial artery, Biceps tendon, Radial nerve.' },

    { t: 'reveal', title: 'Think first',
      q: 'During venepuncture at the elbow, the needle goes through the median cubital vein. Which structure stops it reaching the brachial artery and median nerve?',
      a: 'The bicipital aponeurosis. It lies in the roof of the cubital fossa between the superficial veins and the deeper artery and nerve. That is why it was once called the "grace of God" fascia.' },

    { t: 'facts', title: 'Elbow and radioulnar joints',
      items: [
        '<b>Elbow</b>: synovial <b>hinge</b> joint (humeroulnar and humeroradial) sharing one capsule with the superior radioulnar joint.',
        '<b>Carrying angle</b>: the extended, supinated forearm deviates laterally by about 10 to 15 degrees, more in women. It <mark>disappears in full flexion and in pronation</mark>.',
        '<b>Three-point relationship</b>: the two epicondyles and the tip of the olecranon lie in a <mark>straight line in extension</mark> and form a <mark>triangle at 90 degrees of flexion</mark>. Preserved in supracondylar fracture, disturbed in dislocation.',
        '<b>Superior and inferior radioulnar joints</b>: <mark>pivot</mark> joints. The middle radioulnar joint is a <mark>syndesmosis</mark> (interosseous membrane).',
        'Axis of pronation and supination: from the <b>centre of the head of the radius</b> to the <b>base of the ulnar styloid</b> (attachment of the articular disc).',
        'Supinators: <mark>biceps</mark> (elbow flexed) and supinator (elbow extended). Pronators: <mark>pronator quadratus</mark> (chief) and pronator teres (for speed and force).',
        'Supination is the stronger movement, which is why screws are made to tighten by supination of the right hand.',
        'The <b>annular ligament</b> is attached to the margins of the radial notch of the ulna, not to the radius, so the head can spin inside it.'
      ] },

    { t: 'mnemonic', title: 'Ossification centres round the elbow',
      text: 'C R I T O E',
      expand: `<p>The order in which the centres appear on a child's radiograph, at roughly two-year steps (about 1, 3, 5, 7, 9, 11 years):</p>
<p><b>C</b>apitulum, <b>R</b>adial head, <b>I</b>nternal (medial) epicondyle, <b>T</b>rochlea, <b>O</b>lecranon, <b>E</b>xternal (lateral) epicondyle.</p>
<p>Use: if the trochlea is visible but the medial epicondyle is "missing", look for it trapped inside the joint.</p>` },

    { t: 'photo', title: 'Radiograph: supracondylar fracture',
      file: 'Supracondylar09.JPG',
      caption: `<p>A child's elbow from the side. The fracture line (arrow) runs across the thin bone just above the condyles; H, R and U mark the humerus, radius and ulna. Much of the elbow is still cartilage, so the ossification centres look like separate islands.</p><p>The sharp proximal fragment points forwards at the <b>brachial artery and median nerve</b>.</p>`,
      credit: 'James Heilman, MD, CC BY-SA 3.0',
      alt: 'Lateral elbow radiograph of a young child showing a supracondylar fracture of the humerus marked by an arrow' },

    { t: 'clinical', title: 'Clinical anatomy of the elbow',
      items: [
        { h: 'Supracondylar fracture and Volkmann contracture', p: 'Commonest elbow fracture in children, after a fall on the outstretched hand. The brachial artery and the median nerve (especially its anterior interosseous branch) are at risk. Ischaemia of the deep forearm flexors leads to Volkmann ischaemic contracture; malunion gives cubitus varus.' },
        { h: 'Pulled elbow', p: 'A sudden pull on a young child\'s pronated forearm slips the head of the radius partly out of the annular ligament, because the head is still small and the ligament loose. The child holds the forearm pronated and will not use it.' },
        { h: 'Tennis elbow and golfer\'s elbow', p: 'Tennis elbow is lateral epicondylitis at the common extensor origin, chiefly extensor carpi radialis brevis. Golfer\'s elbow is medial epicondylitis at the common flexor origin.' },
        { h: 'Student\'s elbow', p: 'Inflammation of the subcutaneous olecranon bursa from leaning on the elbow.' }
      ] },

    { t: 'reveal', title: 'One more',
      q: 'A man can still flex his elbow weakly after the musculocutaneous nerve is cut. Which muscles are doing it?',
      a: 'Brachioradialis (radial nerve), the lateral part of brachialis (radial nerve) and pronator teres with the other superficial forearm flexors arising from the medial epicondyle (median nerve). Supination is also weak, but the supinator muscle still works.' }
  ],

  cards: [
    { q: 'Which rotator cuff tendon is most commonly torn?', a: 'Supraspinatus.' },
    { q: 'Which rotator cuff muscle is a medial rotator?', a: 'Subscapularis (inserts on the lesser tubercle).' },
    { q: 'Commonest direction of shoulder dislocation, and the nerve at risk?', a: 'Anteroinferior (subcoracoid); axillary nerve.' },
    { q: 'Which bursa communicates with the shoulder joint?', a: 'Subscapular bursa. The subacromial bursa does not.' },
    { q: 'Muscles of abduction at 0 to 15, 15 to 90 and above 90 degrees?', a: 'Supraspinatus; deltoid; serratus anterior with trapezius.' },
    { q: 'Contents of the quadrangular space?', a: 'Axillary nerve and posterior circumflex humeral vessels.' },
    { q: 'Content of the upper triangular space?', a: 'Circumflex scapular artery.' },
    { q: 'Contents of the lower triangular interval?', a: 'Radial nerve and profunda brachii vessels.' },
    { q: 'Boundaries of the triangle of auscultation?', a: 'Trapezius, latissimus dorsi and the medial border of the scapula.' },
    { q: 'What inserts in the floor of the bicipital groove?', a: 'Latissimus dorsi, between pectoralis major (lateral lip) and teres major (medial lip).' },
    { q: 'Which muscle is pierced by the musculocutaneous nerve?', a: 'Coracobrachialis.' },
    { q: 'Which arm muscle has a dual nerve supply?', a: 'Brachialis: musculocutaneous and radial nerves.' },
    { q: 'Contents of the cubital fossa from medial to lateral?', a: 'Median nerve, brachial artery, biceps tendon, radial nerve.' },
    { q: 'Where does the brachial artery end?', a: 'At the neck of the radius, dividing into radial and ulnar arteries.' },
    { q: 'Type of sternoclavicular joint?', a: 'Saddle synovial joint with a complete articular disc.' },
    { q: 'Tennis elbow involves which origin and muscle?', a: 'Common extensor origin at the lateral epicondyle; extensor carpi radialis brevis.' },
    { q: 'Expand CRITOE.', a: 'Capitulum, radial head, internal epicondyle, trochlea, olecranon, external epicondyle.' },
    { q: 'Structures at risk in a supracondylar fracture?', a: 'Brachial artery and median nerve, especially the anterior interosseous nerve.' }
  ],

  quiz: [
    { q: 'A man cannot start abduction of his arm, but once the arm is lifted to 20 degrees by the examiner he can continue raising it. Which nerve is involved?',
      opts: ['Axillary', 'Suprascapular', 'Long thoracic', 'Dorsal scapular'], ans: 1,
      why: 'Initiation of abduction (0 to 15 degrees) is by supraspinatus, supplied by the suprascapular nerve. Deltoid (axillary nerve) takes over after that.' },
    { q: 'All of the following muscles insert on the greater tubercle of the humerus EXCEPT:',
      opts: ['Supraspinatus', 'Infraspinatus', 'Teres minor', 'Subscapularis'], ans: 3,
      why: 'Subscapularis inserts on the lesser tubercle. The other three cuff muscles insert on the three facets of the greater tubercle.' },
    { q: 'After an anterior dislocation of the shoulder a patient has numbness over the lower part of the deltoid. The nerve injured passes through the:',
      opts: ['Quadrangular space', 'Upper triangular space', 'Lower triangular interval', 'Suprascapular notch'], ans: 0,
      why: 'Regimental badge anaesthesia indicates axillary nerve injury. The nerve passes through the quadrangular space with the posterior circumflex humeral vessels.' },
    { q: 'Which structure passes through the upper triangular space?',
      opts: ['Radial nerve', 'Axillary nerve', 'Circumflex scapular artery', 'Profunda brachii artery'], ans: 2,
      why: 'Only the circumflex scapular artery passes through the upper triangular space. The radial nerve and profunda brachii use the lower triangular interval.' },
    { q: 'The floor of the bicipital groove gives insertion to:',
      opts: ['Pectoralis major', 'Latissimus dorsi', 'Teres major', 'Subscapularis'], ans: 1,
      why: 'Latissimus dorsi inserts in the floor, pectoralis major on the lateral lip and teres major on the medial lip: a lady between two majors.' },
    { q: 'Which statement about the biceps brachii is correct?',
      opts: ['It is the chief flexor of the elbow', 'Its long head arises from the infraglenoid tubercle', 'It is a powerful supinator when the elbow is flexed', 'It is supplied by the median nerve'], ans: 2,
      why: 'Biceps supinates powerfully with the elbow flexed. Brachialis is the chief flexor, the long head arises from the supraglenoid tubercle, and the supply is musculocutaneous.' },
    { q: 'The most medial structure in the cubital fossa is the:',
      opts: ['Median nerve', 'Brachial artery', 'Biceps tendon', 'Radial nerve'], ans: 0,
      why: 'From medial to lateral: median nerve, brachial artery, biceps tendon, radial nerve.' },
    { q: 'A 6-year-old falls on an outstretched hand. The radiograph shows a supracondylar fracture, and the hand is cold with a weak radial pulse. If untreated, the muscles most likely to undergo ischaemic contracture are:',
      opts: ['Triceps and anconeus', 'Thenar muscles', 'Extensors of the wrist', 'Deep flexors of the forearm'], ans: 3,
      why: 'Brachial artery injury causes ischaemia of the flexor compartment, especially flexor digitorum profundus and flexor pollicis longus: Volkmann ischaemic contracture.' },
    { q: 'The triangle of auscultation is bounded by all EXCEPT:',
      opts: ['Trapezius', 'Latissimus dorsi', 'Rhomboid major', 'Medial border of scapula'], ans: 2,
      why: 'Rhomboid major forms the floor, with the 6th and 7th ribs. The boundaries are trapezius, latissimus dorsi and the medial border of the scapula.' },
    { q: 'In a normal elbow flexed to 90 degrees, the medial epicondyle, lateral epicondyle and tip of the olecranon form:',
      opts: ['A straight line', 'A triangle', 'A right angle with the shaft of the ulna', 'A square with the radial head'], ans: 1,
      why: 'The three bony points form a triangle in flexion and a straight line in extension. The relationship is lost in posterior dislocation but preserved in a supracondylar fracture.' },
    { q: 'A toddler is lifted by the hand and then refuses to use the arm, holding the forearm pronated. The structure from which the bone has slipped is the:',
      opts: ['Annular ligament', 'Radial collateral ligament', 'Interosseous membrane', 'Articular disc of the inferior radioulnar joint'], ans: 0,
      why: 'Pulled (nursemaid\'s) elbow is subluxation of the head of the radius out of the annular ligament.' },
    { q: 'The sternoclavicular joint is structurally a:',
      opts: ['Plane joint', 'Hinge joint', 'Pivot joint', 'Saddle joint'], ans: 3,
      why: 'It is a saddle joint with a complete articular disc, though it moves like a ball and socket. The acromioclavicular joint is the plane joint.' },
    { q: 'Which muscle receives motor fibres from both the musculocutaneous and the radial nerves?',
      opts: ['Coracobrachialis', 'Biceps brachii', 'Brachialis', 'Brachioradialis'], ans: 2,
      why: 'Brachialis has a dual supply: musculocutaneous to most of it and radial to its lateral part. Brachioradialis is supplied by the radial nerve alone.' },
    { q: 'Lateral epicondylitis (tennis elbow) most commonly involves the origin of:',
      opts: ['Extensor carpi radialis brevis', 'Brachioradialis', 'Extensor carpi ulnaris', 'Supinator'], ans: 0,
      why: 'Tennis elbow is a degenerative lesion of the common extensor origin, chiefly extensor carpi radialis brevis.' }
  ]
});
