ANAT.lesson({
  id: 'h26',
  hour: 26,
  module: 'pelvis',
  title: 'Pelvic walls, vessels, bladder, rectum and anal canal',
  hook: 'The pelvis is a bony bowl with two side doors and a muscular floor. Learn what uses each door and where the pectinate line falls, and half the pelvis MCQs answer themselves.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Picture a deep mixing bowl with no bottom. The bony pelvis is the bowl. A hammock of muscle, the <b>levator ani</b>, is slung across the hole to make a floor, and three tubes pierce it: the urethra in front, the vagina in the middle (in women) and the anal canal behind.</p><p>The bowl has a side door on each side, the <b>greater sciatic foramen</b>, with a doorman sitting in it called <b>piriformis</b>. Everything leaving for the buttock goes either above or below him. A smaller back door just beneath, the <b>lesser sciatic foramen</b>, lets three structures slip back in to reach the perineum.</p><p>One artery, the <b>internal iliac</b>, feeds the whole bowl. Inside sit a storage tank (bladder) in front and a waste pipe (rectum) behind, each with an exit valve.</p>` },

    { t: 'fig', title: 'The two sciatic foramina and piriformis',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Right hip from behind: two doors, one doorman</text>
<text x="640" y="46" class="t-s t-soft">lateral →</text>
<path d="M50 50 L185 50 L205 165 L185 300 L150 365 L120 365 Q70 250 50 50 Z" class="f-bone k-ink w2"/>
<ellipse cx="135" cy="381" rx="14" ry="17" class="f-bone k-ink w2"/>
<path d="M185 50 Q340 28 510 60 Q565 130 525 220 L525 430 Q505 485 440 485 Q385 485 372 440 Q420 385 385 345 L335 322 Q385 300 398 250 Q405 165 320 150 Q250 140 205 165 Z" class="f-bone k-ink w2"/>
<ellipse cx="668" cy="225" rx="34" ry="52" class="f-bone k-ink w2"/>
<text x="95" y="120" class="t-s t-soft">Sacrum</text><text x="330" y="92" class="t-s t-soft">Ilium</text><text x="408" y="468" class="t-s t-soft">Ischial tuberosity</text><text x="612" y="298" class="t-s t-soft">Greater trochanter</text>
<g data-hs="ssl"><polygon points="178,298 150,368 335,326 335,316" class="f-grey k-ink w2"/><path d="M135 451 L312 320" class="lead"/><text x="20" y="455" class="lbl">Sacrospinous lig.</text></g>
<g data-hs="piri"><path d="M205 196 Q300 192 400 204 L634 206 L634 222 Q480 236 400 256 Q300 284 200 282 Z" class="f-muscle k-ink w2"/><text x="478" y="193" class="lbl t-b">Piriformis</text></g>
<g data-hs="stl"><polygon points="200,180 188,300 150,372 376,452 372,424" class="f-b k-ink w2 o50"/><path d="M140 481 L250 400" class="lead"/><text x="20" y="485" class="lbl">Sacrotuberous lig.</text></g>
<g data-hs="oi"><polygon points="372,378 386,398 640,243 634,226" class="f-muscle2 k-ink w2"/><path d="M546 314 L505 306" class="lead"/><text x="548" y="320" class="lbl">Obturator internus</text><text x="548" y="336" class="lbl">tendon</text></g>
<g data-hs="infra"><ellipse cx="312" cy="298" rx="26" ry="13" class="f-a k-ink w1"/><path d="M132 421 L288 302" class="lead"/><text x="20" y="425" class="lbl">Below piriformis</text></g>
<g data-hs="supglut"><path d="M300 178 Q385 172 445 122" class="f-none k-nerve w4 rnd"/><path d="M300 188 Q390 182 452 130" class="f-none k-art w3 rnd"/><text x="458" y="118" class="lbl">Superior gluteal n. + vessels</text></g>
<g data-hs="spine"><circle cx="336" cy="321" r="7" class="f-C k-ink w2"/><text x="362" y="334" class="lbl t-s">Ischial spine</text></g>
<g data-hs="pin"><path d="M312 304 Q333 314 337 336 Q339 356 328 374" class="f-none k-art w3 rnd"/><path d="M318 300 Q340 312 344 335 Q346 362 330 388" class="f-none k-nerve w4 rnd"/><path d="M330 388 L318 404" class="f-none k-nerve w4 dot"/><path d="M330 498 L324 408" class="lead"/><text x="215" y="511" class="lbl">PIN re-enters (lesser foramen)</text></g>
<g data-hs="sciatic"><path d="M330 292 Q460 300 520 400 L575 505" class="f-none k-nerve w8 rnd"/><text x="588" y="490" class="lbl t-nerve">Sciatic nerve</text></g>
</svg>`,
      hotspots: [
        { id: 'piri', label: 'Piriformis', text: 'Arises from the front of the sacrum (S2 to S4 segments), leaves through the greater sciatic foramen and inserts on the greater trochanter. It nearly fills the foramen, so everything else is described as passing above or below it.' },
        { id: 'supglut', label: 'Superior gluteal nerve and vessels', text: 'The only structures above piriformis. The nerve (L4, L5, S1) supplies gluteus medius, gluteus minimus and tensor fasciae latae. Injury gives a positive Trendelenburg sign.' },
        { id: 'infra', label: 'Structures below piriformis', text: 'Seven: inferior gluteal nerve and vessels, sciatic nerve, posterior cutaneous nerve of thigh, nerve to quadratus femoris, plus the PIN group (pudendal nerve, internal pudendal vessels, nerve to obturator internus).' },
        { id: 'sciatic', label: 'Sciatic nerve (L4 to S3)', text: 'The thickest nerve in the body. It leaves below piriformis and runs down midway between the ischial tuberosity and greater trochanter. In some people its common fibular part pierces piriformis.' },
        { id: 'pin', label: 'PIN: pudendal nerve, internal pudendal vessels, nerve to obturator internus', text: 'They leave the pelvis below piriformis, hook around the ischial spine and sacrospinous ligament, and re-enter through the lesser sciatic foramen to reach the pudendal canal and perineum.' },
        { id: 'spine', label: 'Ischial spine', text: 'Crossed, from medial to lateral, by the pudendal nerve, the internal pudendal vessels and the nerve to obturator internus. It is the landmark for a pudendal block and for judging station of the fetal head.' },
        { id: 'ssl', label: 'Sacrospinous ligament', text: 'From the side of the sacrum and coccyx to the ischial spine. It separates the greater from the lesser sciatic foramen. Coccygeus lies on its pelvic surface.' },
        { id: 'stl', label: 'Sacrotuberous ligament', text: 'From the posterior iliac spines, sacrum and coccyx to the ischial tuberosity. With the sacrospinous ligament it turns the two sciatic notches into foramina and resists upward tilting of the lower sacrum.' },
        { id: 'oi', label: 'Tendon of obturator internus', text: 'The muscle arises inside the pelvis, and its tendon turns sharply around the lesser sciatic notch to reach the greater trochanter. The lesser foramen therefore transmits this tendon plus the PIN group.' }
      ],
      caption: 'Schematic of the right gluteal region from behind. Notice that the three PIN structures leave through one door and come straight back through the other.' },

    { t: 'facts', title: 'Bony pelvis, sacrum and ligaments',
      items: [
        `Pelvic inlet (female): anteroposterior 11 cm, oblique 12 cm, <b>transverse 13 cm</b>. The outlet reverses this: anteroposterior 13 cm, transverse (intertuberous) 11 cm.`,
        `<mark>Obstetric conjugate</mark>: sacral promontory to the nearest point on the back of the pubic symphysis, about 10.5 cm. It is the shortest anteroposterior diameter the head must pass, and is estimated as <b>diagonal conjugate minus 1.5 to 2 cm</b>.`,
        `The narrowest diameter of the whole pelvis is the <b>interspinous diameter</b>, about 10 cm.`,
        `Four shapes (Caldwell and Moloy): <b>gynaecoid</b> (round inlet, commonest, best for labour), <b>android</b> (heart shaped, male type), <b>anthropoid</b> (long anteroposterior oval, favours occipito-posterior position) and <b>platypelloid</b> (flat, wide transverse oval, least common).`,
        `Female pelvis: lighter bones, round or oval inlet, wide shallow cavity, <b>subpubic angle 80 to 85°</b> (male 50 to 60°), wide greater sciatic notch, small acetabulum, everted ischial tuberosities.`,
        `On the <mark>ala of the sacrum, from medial to lateral</mark>: sympathetic trunk, lumbosacral trunk, iliolumbar artery, obturator nerve.`,
        `Sacroiliac joint: synovial (plane) in front between the auricular surfaces, held by the very strong <b>interosseous sacroiliac ligament</b> behind. Body weight tends to tilt the sacral promontory forwards, and the sacrotuberous and sacrospinous ligaments resist this.`,
        `Not everything leaves the pelvis through the sciatic foramina: the <b>obturator nerve and vessels</b> leave through the obturator canal.`
      ] },

    { t: 'photo', title: 'A real pelvis on X-ray', file: 'X-ray of the pelvis of an 18 year old male - case 1 - anteroposterior.jpg',
      caption: `<p>Anteroposterior radiograph of a normal young male pelvis. Trace the pelvic brim from the sacral promontory round to the pubic symphysis: this is the inlet. Look at the <b>narrow subpubic angle</b> under the symphysis, the sacroiliac joints on either side of the sacral alae, and the ischial spines pointing inwards. A female film would show a wider, rounder inlet and a subpubic angle close to a right angle.</p>`,
      credit: 'Department of Radiology, UC San Diego Health, via Wikimedia Commons, public domain',
      alt: 'Anteroposterior X-ray of a normal adult male pelvis showing both hip joints, sacrum and pubic symphysis' },

    { t: 'fig', title: 'Internal iliac artery, branch by branch',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Internal iliac artery: the branch tree</text>
<text x="20" y="46" class="t-s t-soft">sacrum to the left, pubis to the right</text>
<path d="M250 40 L360 92" class="f-none k-art w12 rnd"/><text x="150" y="72" class="t-s">Common iliac</text>
<path d="M360 92 Q500 60 700 78" class="f-none k-art w8 rnd o50"/><text x="440" y="62" class="t-s">External iliac</text>
<path d="M675 77 L690 44" class="f-none k-art w3 rnd"/><text x="582" y="40" class="t-s">Inferior epigastric</text>
<path d="M360 92 L360 150" class="f-none k-art w8 rnd"/><text x="372" y="128" class="t-b">Internal iliac</text>
<path d="M360 150 Q300 185 265 270" class="f-none k-art w6 rnd"/><text x="128" y="298" class="t-s t-soft">posterior division</text>
<path d="M360 150 Q425 200 430 388 L430 440" class="f-none k-art w6 rnd"/><text x="330" y="372" class="t-s t-soft">anterior division</text>
<rect x="150" y="388" width="350" height="38" rx="16" class="f-muscle k-none o50"/><text x="232" y="412" class="t-b">PIRIFORMIS</text>
<g data-hs="ilio"><path d="M338 165 Q240 150 130 100" class="f-none k-art w4 rnd"/><text x="56" y="92" class="lbl">Iliolumbar</text></g>
<g data-hs="latsac"><path d="M300 212 L140 215 M285 240 L140 262" class="f-none k-art w4 rnd"/><text x="20" y="243" class="lbl">Lateral sacral (2)</text></g>
<g data-hs="supglut"><path d="M265 270 L215 345" class="f-none k-art w6 rnd"/><text x="60" y="340" class="lbl">Superior gluteal</text><text x="60" y="356" class="lbl t-s">(above piriformis)</text></g>
<g data-hs="umb"><path d="M378 168 L520 138 M470 148 L520 172" class="f-none k-art w4 rnd"/><path d="M520 138 L606 119" class="f-none k-art w3 dash"/><text x="526" y="180" class="lbl">Superior vesical</text><text x="440" y="104" class="lbl t-s">obliterated: medial umbilical lig.</text></g>
<g data-hs="abn"><path d="M675 78 Q698 160 652 226" class="f-none k-art w4 dash"/><text x="612" y="136" class="lbl">Abnormal</text><text x="612" y="152" class="lbl">obturator</text></g>
<g data-hs="obt"><path d="M406 223 L660 228" class="f-none k-art w4 rnd"/><text x="450" y="216" class="lbl">Obturator</text></g>
<g data-hs="uterine"><path d="M416 260 L600 268" class="f-none k-art w4 rnd"/><text x="462" y="254" class="lbl">Uterine (female)</text></g>
<g data-hs="infves"><path d="M424 303 L600 312" class="f-none k-art w4 rnd"/><text x="452" y="297" class="lbl">Inferior vesical / vaginal</text></g>
<g data-hs="midrect"><path d="M428 341 L600 352" class="f-none k-art w4 rnd"/><text x="462" y="336" class="lbl">Middle rectal</text></g>
<g data-hs="term"><path d="M430 440 Q420 480 370 496 M430 440 Q450 480 540 492" class="f-none k-art w4 rnd"/><text x="252" y="508" class="lbl">Inferior gluteal</text><text x="548" y="488" class="lbl">Internal pudendal</text></g>
</svg>`,
      hotspots: [
        { id: 'ilio', label: 'Iliolumbar artery', text: 'First branch of the posterior division. It climbs back in front of the sacroiliac joint to the iliac fossa and anastomoses with the deep circumflex iliac and the last lumbar artery.' },
        { id: 'latsac', label: 'Lateral sacral arteries', text: 'Usually two, superior and inferior. They enter the anterior sacral foramina to supply the sacral canal and the muscles behind the sacrum.' },
        { id: 'supglut', label: 'Superior gluteal artery', text: 'The largest branch and the continuation of the posterior division. It passes between the lumbosacral trunk and S1 and leaves above piriformis. The posterior division gives no visceral branches.' },
        { id: 'umb', label: 'Umbilical artery and superior vesical', text: 'Only the first part of the fetal umbilical artery stays open and gives the superior vesical artery to the upper bladder. The rest becomes the medial umbilical ligament.' },
        { id: 'obt', label: 'Obturator artery', text: 'Runs forwards on the lateral wall below the obturator nerve and leaves through the obturator canal. It gives the artery to the head of the femur through the ligamentum teres.' },
        { id: 'abn', label: 'Abnormal (accessory) obturator artery', text: 'An enlarged pubic branch of the inferior epigastric that replaces or joins the obturator artery. If it runs along the free edge of the lacunar ligament it can be cut when the ligament is divided to release a strangulated femoral hernia: the corona mortis.' },
        { id: 'uterine', label: 'Uterine artery', text: 'Runs medially in the base of the broad ligament and crosses above the ureter about 2 cm lateral to the cervix. Homologous to the artery to the vas deferens.' },
        { id: 'infves', label: 'Inferior vesical or vaginal artery', text: 'Inferior vesical in the male: base of bladder, prostate, seminal vesicles and lower ureter. In the female its place is taken by the vaginal artery.' },
        { id: 'midrect', label: 'Middle rectal artery', text: 'Small and inconstant. Supplies the muscle coat of the lower rectum and, in the male, the prostate and seminal vesicles.' },
        { id: 'term', label: 'Inferior gluteal and internal pudendal', text: 'The two terminal branches of the anterior division. Both leave below piriformis. The internal pudendal then re-enters through the lesser sciatic foramen to supply the perineum.' }
      ],
      caption: 'Schematic of the branches as seen on the side wall of the pelvis. Notice that only the superior gluteal leaves above piriformis.' },

    { t: 'facts', title: 'Internal iliac artery and the pelvic floor',
      items: [
        `The internal iliac begins at the bifurcation of the common iliac in front of the <b>sacroiliac joint</b> (level of the L5 to S1 disc), is about 4 cm long, and divides at the upper margin of the greater sciatic notch.`,
        `<mark>Posterior division: Iliolumbar, Lateral sacral, Superior gluteal</mark> ("PILS"). All parietal, none visceral.`,
        `Anterior division: superior vesical, obturator, inferior vesical (vaginal in the female), middle rectal, uterine, internal pudendal, inferior gluteal.`,
        `An abnormal obturator artery from the inferior epigastric is a common variant. It is safe lateral to the femoral ring and dangerous on its <b>medial</b> side, along the lacunar ligament.`,
        `<b>Levator ani</b> has three parts: pubococcygeus, <mark>puborectalis</mark> and iliococcygeus. It arises from the body of the pubis, the tendinous arch of the obturator fascia and the ischial spine. Coccygeus (ischiococcygeus) completes the pelvic diaphragm behind.`,
        `Puborectalis loops behind the anorectal junction as a U-shaped sling and pulls it forwards, producing the <b>anorectal angle</b> of about 80 to 90°. Relaxing it straightens the canal for defaecation.`,
        `Nerve supply of levator ani: <b>nerve to levator ani (S3, S4)</b> on its pelvic surface, and the <b>inferior rectal and perineal branches of the pudendal nerve</b> on its perineal surface.`,
        `Functions: supports the pelvic viscera, resists rises in intra-abdominal pressure, maintains continence, and its gutter shape rotates the fetal head.`,
        `Pelvic fascia: a parietal layer on the walls and a visceral layer around the organs. Its thickenings around the cervix (transverse cervical, uterosacral and pubocervical ligaments) are the main ligamentous supports of the uterus, covered in the next hour.`
      ] },

    { t: 'table', title: 'Nerves of the pelvis at a glance',
      head: ['Nerve or plexus', 'Roots', 'Remember'],
      rows: [
        ['Sacral plexus', 'L4 to S4', 'Lies on piriformis, behind the internal iliac vessels'],
        ['Sciatic nerve', 'L4 to S3', 'Tibial part from ventral, common fibular from dorsal divisions'],
        ['Pudendal nerve', 'S2, S3, S4', 'Nerve of the perineum'],
        ['Superior gluteal', 'L4, L5, S1', 'Gluteus medius, minimus, tensor fasciae latae'],
        ['Inferior gluteal', 'L5, S1, S2', 'Gluteus maximus only'],
        ['Pelvic splanchnics (nervi erigentes)', 'S2, S3, S4', 'Parasympathetic: hindgut from the splenic flexure, bladder, erection'],
        ['Sacral splanchnics', 'Sacral sympathetic ganglia', 'Sympathetic, join the inferior hypogastric plexus'],
        ['Coccygeal plexus', 'S4, S5, Co1', 'Anococcygeal nerves to skin over the coccyx']
      ] },

    { t: 'fig', title: 'Male pelvis cut down the middle',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Male pelvis, median sagittal section</text>
<text x="560" y="26" class="t-s t-soft">anterior is on the left</text>
<path d="M130 40 L142 252" class="f-none k-ink w6 rnd o50"/>
<ellipse cx="150" cy="300" rx="22" ry="46" class="f-bone k-ink w2"/><text x="28" y="335" class="t-s t-soft">Pubic symphysis</text>
<path d="M575 50 L625 50 Q670 210 625 340 Q600 385 555 410 L545 392 Q585 360 598 325 Q635 205 575 50 Z" class="f-bone k-ink w2"/><text x="652" y="205" class="t-s t-soft">Sacrum</text>
<text x="290" y="80" class="t-s t-soft">peritoneal cavity</text>
<path d="M150 60 L172 235 Q185 205 280 193 Q378 208 384 265 Q390 300 410 292 Q440 280 448 262 Q470 200 496 108" class="f-none k-D w3 rnd"/>
<g data-hs="retzius"><path d="M175 255 L195 250 Q215 320 262 345 L268 385 Q200 380 175 345 Z" class="f-fat k-none"/><path d="M112 236 L200 305" class="lead"/><text x="5" y="225" class="lbl">Retropubic space</text><text x="5" y="241" class="lbl">of Retzius</text></g>
<g data-hs="urachus"><path d="M190 250 Q150 200 142 62" class="f-none k-E w4 rnd"/><text x="188" y="118" class="lbl">Median umbilical</text><text x="188" y="134" class="lbl">ligament (urachus)</text></g>
<g data-hs="rectum"><path d="M500 110 Q472 220 430 310 Q408 360 388 392 L436 420 Q480 390 510 340 Q560 250 560 120 Z" class="f-organ k-ink w2"/><text x="478" y="245" class="lbl">Rectum</text></g>
<g data-hs="anal"><path d="M388 392 Q395 440 430 478 L462 470 Q440 440 436 420 Z" class="f-skin k-ink w2"/><circle cx="452" cy="420" r="8" class="f-muscle k-ink w2"/><text x="478" y="440" class="lbl">Anal canal and</text><text x="478" y="456" class="lbl">puborectalis sling</text></g>
<g data-hs="urethra"><path d="M320 430 Q300 465 240 462 L150 458 Q120 470 118 500 L82 500 Q80 440 130 422 L250 425 Q290 425 300 410 Z" class="f-skin k-ink w2"/><path d="M300 333 L306 420 Q300 448 250 445 L150 440 Q104 440 100 498" class="f-none k-A w4 rnd"/><path d="M62 436 L148 440" class="lead"/><text x="8" y="440" class="lbl">Urethra</text></g>
<g data-hs="bladder"><path d="M190 250 Q200 190 280 200 Q370 215 375 280 Q375 330 310 335 Q230 335 190 250 Z" class="f-a k-ink w2"/><text x="252" y="268" class="lbl">Bladder</text></g>
<g data-hs="prostate"><path d="M262 345 Q300 330 340 345 Q350 380 310 398 Q270 395 262 345 Z" class="f-C k-ink w2 o50"/><path d="M248 402 L272 386" class="lead"/><text x="190" y="408" class="lbl">Prostate</text></g>
<g data-hs="sv"><ellipse cx="378" cy="304" rx="10" ry="24" transform="rotate(-15 378 304)" class="f-D k-ink w2"/><path d="M362 484 L378 328" class="lead"/><text x="300" y="500" class="lbl">Seminal vesicle</text></g>
<g data-hs="denon"><path d="M408 300 Q396 350 380 400" class="f-none k-E w4 dash"/><path d="M500 492 L394 362" class="lead"/><text x="500" y="500" class="lbl">Denonvilliers' fascia</text></g>
<g data-hs="rvp"><circle cx="404" cy="282" r="9" class="f-D k-none o50"/><path d="M398 170 L403 272" class="lead"/><text x="300" y="165" class="lbl">Rectovesical pouch</text></g>
</svg>`,
      hotspots: [
        { id: 'bladder', label: 'Urinary bladder', text: 'When empty it lies wholly in the pelvis behind the pubis. Only its superior surface is covered by peritoneum. As it fills it rises between the abdominal wall and the peritoneum, so a full bladder can be tapped suprapubically without entering the peritoneal cavity.' },
        { id: 'urachus', label: 'Median umbilical ligament', text: 'The fibrous remnant of the urachus (allantois), running from the apex of the bladder to the umbilicus. If it stays open, urine leaks from the umbilicus.' },
        { id: 'retzius', label: 'Retropubic space (cave of Retzius)', text: 'Fat-filled extraperitoneal space between the pubis and the bladder, floored by the puboprostatic ligaments. Urine collects here in extraperitoneal bladder rupture, and surgeons use it to reach the bladder and prostate without opening the peritoneum.' },
        { id: 'prostate', label: 'Prostate', text: 'Sits under the neck of the bladder around the first part of the urethra, in front of the rectal ampulla, where it is felt on rectal examination.' },
        { id: 'sv', label: 'Seminal vesicle', text: 'Lies on the base of the bladder, lateral to the ampulla of the vas and below the rectovesical pouch. Not palpable per rectum unless enlarged.' },
        { id: 'rvp', label: 'Rectovesical pouch', text: 'The lowest point of the male peritoneal cavity, about 7.5 cm from the anus. In the female the uterus divides it into a shallow vesicouterine pouch and a deep rectouterine pouch of Douglas, about 5.5 cm from the anus.' },
        { id: 'denon', label: 'Rectovesical fascia of Denonvilliers', text: 'A fascial septum between the rectum behind and the prostate and seminal vesicles in front. It is the anterior dissection plane in rectal excision and tends to hold back spread of prostatic carcinoma to the rectum.' },
        { id: 'rectum', label: 'Rectum', text: 'Begins at S3 and follows the sacral curve. Behind it the presacral fascia of Waldeyer covers the sacral vessels: tearing this causes troublesome presacral venous bleeding.' },
        { id: 'anal', label: 'Anal canal and puborectalis', text: 'The canal turns downwards and backwards at the anorectal junction, where puborectalis slings around the gut. This angle is a key part of continence.' },
        { id: 'urethra', label: 'Male urethra', text: 'About 20 cm, with prostatic, membranous and spongy parts. It makes two curves, so the penis is lifted during catheterisation to remove the second one.' }
      ],
      caption: 'Schematic median section of the male pelvis, anterior to the left. The green line is peritoneum: follow it to see that the bladder is covered only on top.' },

    { t: 'facts', title: 'Urinary bladder',
      items: [
        `Empty bladder is a <b>tetrahedron</b>: apex (behind the pubic symphysis, continuous with the median umbilical ligament), base (posterior surface), a superior and two inferolateral surfaces, and the neck, which is the lowest and most fixed part.`,
        `Base in the male: seminal vesicles and ampullae of the vasa, with the rectovesical pouch above. In the female: the cervix and anterior vaginal wall, and the uterus rests on the superior surface.`,
        `<mark>Trigone</mark>: smooth triangle between the two ureteric orifices and the internal urethral orifice. The mucosa is firmly bound to muscle, so it stays smooth even when empty.`,
        `Development: the trigone comes from the <b>absorbed mesonephric ducts (mesoderm)</b>. The rest of the bladder comes from the <b>vesicourethral canal of the urogenital sinus (endoderm)</b>. The epithelium of the trigone is later replaced by endoderm.`,
        `<b>Interureteric ridge (bar of Mercier)</b> joins the ureteric orifices and is the cystoscopic guide to them. The <b>uvula vesicae</b> is a bump behind the internal orifice raised by the median lobe of the prostate.`,
        `Muscle coat is the <b>detrusor</b>. Capacity averages about 220 ml in life and the first urge to void comes at about 150 to 250 ml.`,
        `True ligaments: <b>puboprostatic</b> (male) or <b>pubovesical</b> (female), lateral ligaments, and the median umbilical ligament. Peritoneal folds are false ligaments.`,
        `Arteries: superior and inferior vesical (vaginal in the female). Veins form the vesical plexus, draining to the internal iliac veins. Lymph goes mainly to external iliac nodes.`,
        `Rupture: a full bladder bursts at the dome into the peritoneal cavity (<b>intraperitoneal</b>, needs repair). A pelvic fracture tears it near the neck (<b>extraperitoneal</b>, commoner), and urine tracks into the retropubic space.`
      ] },

    { t: 'table', title: 'Who controls the bladder',
      head: ['Supply', 'Roots', 'Effect'],
      rows: [
        ['Parasympathetic (pelvic splanchnics)', 'S2, S3, S4', 'Contracts detrusor, relaxes internal sphincter: emptying'],
        ['Sympathetic', 'T11 to L2', 'Relaxes detrusor, closes internal sphincter: filling, and stops reflux of semen'],
        ['Somatic (pudendal)', 'S2, S3, S4', 'Voluntary external urethral sphincter'],
        ['Pain and distension', 'With both autonomic sets', 'Mostly via pelvic splanchnics, some via sympathetics'],
        ['Pontine centre (Barrington)', 'Pons', 'Coordinates detrusor contraction with sphincter relaxation'],
        ['Cortical centre', 'Paracentral lobule', 'Voluntary inhibition and initiation']
      ] },

    { t: 'photo', title: 'Inside a real bladder', file: 'Gray1140.png',
      caption: `<p>The bladder and prostatic urethra opened from the front. Find the two <b>ureteric orifices</b> and the ridge joining them, then the smooth <b>trigone</b> narrowing down to the internal urethral orifice. Compare its smoothness with the folded mucosa elsewhere. Below, in the prostatic urethra, the urethral crest rises to the seminal colliculus with the openings of the utricle and ejaculatory ducts.</p>`,
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of the opened bladder and prostatic urethra seen from the front' },

    { t: 'facts', title: 'Pelvic ureter and the urethra',
      items: [
        `The ureter enters the pelvis by crossing the <b>bifurcation of the common iliac artery</b> in front of the sacroiliac joint, runs down the side wall to the ischial spine, then turns forwards and medially.`,
        `Male: the <b>vas deferens crosses above the ureter</b> from lateral to medial. Female: the ureter runs in the base of the broad ligament where the <mark>uterine artery crosses above it about 2 cm lateral to the cervix</mark>: "water under the bridge". It can be clamped or tied with the artery at hysterectomy.`,
        `Male urethra, about 20 cm: prostatic 3 cm, membranous 1.5 to 2 cm, spongy 15 cm.`,
        `<b>Prostatic part</b>: widest and most dilatable. Its posterior wall carries the urethral crest, which swells into the <mark>seminal colliculus (verumontanum)</mark>. The prostatic utricle opens on its summit with an ejaculatory duct on each side. The grooves beside the crest are the prostatic sinuses, where the prostatic ducts open.`,
        `<b>Membranous part</b>: shortest, least dilatable, and (after the external meatus) the narrowest. It is wrapped by the external urethral sphincter. The bulbourethral glands lie beside it, but their ducts open into the spongy urethra.`,
        `<b>Spongy part</b>: dilated in the bulb (intrabulbar fossa) and in the glans (<b>navicular fossa</b>). The <mark>external meatus is the narrowest point</mark> of the whole urethra.`,
        `Epithelium: transitional down to the ejaculatory duct openings, then pseudostratified or stratified columnar, and stratified squamous non-keratinised in the navicular fossa.`,
        `Female urethra: 4 cm long, embedded in the anterior vaginal wall. The <b>paraurethral glands of Skene</b> open beside the meatus and are the homologue of the prostate.`
      ] },

    { t: 'reveal', title: 'Think first: two urethral injuries',
      q: 'A man falls astride a beam and tears his bulbar urethra. Another has a pelvic fracture that shears the membranous urethra. Where does the urine go in each?',
      a: `<p><b>Bulbar (below the perineal membrane)</b>: urine fills the superficial perineal pouch, then the scrotum, penis and lower anterior abdominal wall deep to the membranous layer of superficial fascia. It cannot reach the thigh or the anal triangle because that fascia is fixed to the fascia lata and to the back of the perineal membrane.</p><p><b>Membranous (above the perineal membrane)</b>: urine and blood collect extraperitoneally around the prostate and bladder, and the prostate rides high on rectal examination.</p>` },

    { t: 'fig', title: 'Anal canal and ischioanal fossa',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Coronal section: anal canal and ischioanal fossa</text>
<text x="338" y="90" class="t-s t-soft">Rectum</text>
<g data-hs="fossa"><polygon points="130,162 130,395 110,436 296,436 284,400 284,250" class="f-fat k-none"/><polygon points="130,162 130,395 110,436 296,436 284,400 284,250" transform="translate(720 0) scale(-1 1)" class="f-fat k-none"/><text x="160" y="262" class="lbl">Ischioanal</text><text x="160" y="278" class="lbl">fossa (fat)</text></g>
<path d="M40 60 L95 60 L95 380 Q110 450 70 455 L40 455 Z" class="f-bone k-ink w2"/><path d="M40 60 L95 60 L95 380 Q110 450 70 455 L40 455 Z" transform="translate(720 0) scale(-1 1)" class="f-bone k-ink w2"/>
<text x="42" y="476" class="t-s t-soft">Ischial tuberosity</text>
<path d="M60 436 L300 436 Q328 436 330 420" class="f-none k-ink w3 rnd"/><path d="M60 436 L300 436 Q328 436 330 420" transform="translate(720 0) scale(-1 1)" class="f-none k-ink w3 rnd"/>
<path d="M290 40 L310 40 L310 180 Q312 212 330 228 L318 232 Q292 214 290 180 Z" class="f-organ k-ink w2"/><path d="M290 40 L310 40 L310 180 Q312 212 330 228 L318 232 Q292 214 290 180 Z" transform="translate(720 0) scale(-1 1)" class="f-organ k-ink w2"/>
<g data-hs="oi"><path d="M95 70 L130 70 L130 395 L98 395 Z" class="f-muscle k-ink w2"/><path d="M95 70 L130 70 L130 395 L98 395 Z" transform="translate(720 0) scale(-1 1)" class="f-muscle k-ink w2"/><text transform="translate(118 300) rotate(-90)" class="lbl t-s t-inv">Obturator internus</text></g>
<g data-hs="lev"><polygon points="130,140 130,162 296,250 310,232" class="f-muscle k-ink w2"/><polygon points="130,140 130,162 296,250 310,232" transform="translate(720 0) scale(-1 1)" class="f-muscle k-ink w2"/><text x="185" y="140" class="lbl">Levator ani</text></g>
<g data-hs="above"><rect x="330" y="228" width="60" height="62" class="f-b k-none"/><path d="M342 240 V284 M354 240 V284 M366 240 V284 M378 240 V284" class="f-none k-soft w2"/><path d="M455 88 L384 250" class="lead"/><text x="450" y="66" class="lbl">Above the</text><text x="450" y="82" class="lbl">pectinate line</text></g>
<g data-hs="below"><rect x="330" y="290" width="60" height="140" class="f-c k-none"/><path d="M436 474 L384 400" class="lead"/><text x="440" y="486" class="lbl">Below the pectinate line</text></g>
<g data-hs="ias"><rect x="318" y="228" width="12" height="122" class="f-muscle2 k-ink w2"/><rect x="390" y="228" width="12" height="122" class="f-muscle2 k-ink w2"/><path d="M448 241 L400 252" class="lead"/><text x="452" y="246" class="lbl">Internal sphincter</text></g>
<g data-hs="eas"><rect x="284" y="238" width="28" height="50" rx="6" class="f-muscle k-ink w2"/><rect x="284" y="294" width="28" height="58" rx="6" class="f-muscle k-ink w2"/><rect x="296" y="360" width="30" height="54" rx="6" class="f-muscle k-ink w2"/><rect x="408" y="238" width="28" height="50" rx="6" class="f-muscle k-ink w2"/><rect x="408" y="294" width="28" height="58" rx="6" class="f-muscle k-ink w2"/><rect x="394" y="360" width="30" height="54" rx="6" class="f-muscle k-ink w2"/><path d="M300 474 L308 408" class="lead"/><text x="150" y="490" class="lbl">External sphincter: 3 parts</text></g>
<g data-hs="pect"><path d="M330 290 l10 -9 l10 9 l10 -9 l10 9 l10 -9 l10 9" class="f-none k-A w4 rnd"/><path d="M448 293 L394 290" class="lead"/><text x="452" y="298" class="lbl">Pectinate line</text></g>
<g data-hs="hilton"><path d="M316 350 H404" class="f-none k-ink w3 dash"/><path d="M448 353 L406 350" class="lead"/><text x="452" y="358" class="lbl">White line (Hilton)</text></g>
<g data-hs="alcock"><circle cx="146" cy="335" r="15" class="f-white k-ink w2"/><circle cx="141" cy="331" r="4" class="f-nerve k-none"/><circle cx="151" cy="331" r="4" class="f-art k-none"/><circle cx="146" cy="341" r="4" class="f-vein k-none"/><path d="M161 334 L284 326" class="f-none k-nerve w4 rnd"/><text x="172" y="318" class="lbl t-s">inferior rectal n.</text><text x="150" y="375" class="lbl">Pudendal canal</text><text x="150" y="391" class="lbl">(Alcock)</text></g>
</svg>`,
      hotspots: [
        { id: 'lev', label: 'Levator ani', text: 'Forms the sloping medial wall and roof of the fossa. Its puborectalis part blends with the deep external sphincter to make the anorectal ring.' },
        { id: 'oi', label: 'Obturator internus and its fascia', text: 'Forms the lateral wall of the fossa together with the ischial tuberosity. The pudendal canal is a tunnel in this obturator fascia.' },
        { id: 'fossa', label: 'Ischioanal (ischiorectal) fossa', text: 'A wedge of loose fat that lets the anal canal expand. Its poor blood supply makes abscess common. The two fossae communicate behind the anal canal, so pus can form a horseshoe abscess.' },
        { id: 'alcock', label: 'Pudendal canal of Alcock', text: 'In the lateral wall, about 2.5 to 4 cm above the ischial tuberosity. Contains the pudendal nerve and internal pudendal vessels. The inferior rectal nerve and vessels leave it and cross the fossa to the external sphincter and anal skin.' },
        { id: 'ias', label: 'Internal anal sphincter', text: 'Thickened circular smooth muscle of the gut wall around the upper two thirds of the canal, ending at the white line. Involuntary: sympathetic contracts it and parasympathetic relaxes it.' },
        { id: 'eas', label: 'External anal sphincter', text: 'Voluntary striated muscle with subcutaneous, superficial and deep parts. Supplied by the inferior rectal nerve (S2, S3, S4) and the perineal branch of S4.' },
        { id: 'pect', label: 'Pectinate (dentate) line', text: 'The wavy line of the anal valves at the lower ends of the anal columns. It marks the junction of hindgut endoderm above and proctodeal ectoderm below, the site of the embryonic anal membrane.' },
        { id: 'hilton', label: 'White line of Hilton', text: 'Lies at the lower end of the pecten and marks the intersphincteric groove, between the lower edge of the internal sphincter and the subcutaneous external sphincter. Palpable on digital examination.' },
        { id: 'above', label: 'Above the pectinate line', text: 'Columnar epithelium thrown into anal columns of Morgagni. Superior rectal vessels, portal drainage, internal iliac nodes, autonomic nerves: insensitive to pain. Internal haemorrhoids and adenocarcinoma.' },
        { id: 'below', label: 'Below the pectinate line', text: 'Stratified squamous lining. Inferior rectal vessels, systemic drainage, superficial inguinal nodes, somatic inferior rectal nerve: very painful. External haemorrhoids and squamous cell carcinoma.' }
      ],
      caption: 'Schematic coronal section through the anal canal. Notice the wedge-shaped fat space on each side and the canal in its lateral wall.' },

    { t: 'table', title: 'Pectinate line: above versus below',
      head: ['Feature', 'Above', 'Below'],
      rows: [
        ['Origin', 'Hindgut endoderm', 'Proctodeum, ectoderm'],
        ['Epithelium', 'Simple columnar', 'Stratified squamous (non-keratinised in the pecten, skin below the white line)'],
        ['Artery', 'Superior rectal (from inferior mesenteric)', 'Inferior rectal (from internal pudendal)'],
        ['Vein', 'Superior rectal to portal system', 'Inferior rectal to internal iliac, systemic'],
        ['Lymph', 'Internal iliac nodes', 'Superficial inguinal nodes (medial group)'],
        ['Nerve', 'Autonomic (inferior hypogastric plexus)', 'Somatic, inferior rectal nerve'],
        ['Pain', 'Insensitive, feels only stretch', 'Very sensitive'],
        ['Haemorrhoids', 'Internal, painless bleeding', 'External, painful'],
        ['Carcinoma', 'Adenocarcinoma', 'Squamous cell carcinoma']
      ] },

    { t: 'facts', title: 'Rectum in ten lines',
      items: [
        `About <b>12 cm</b> long, from the level of <b>S3</b> to the anorectal junction 2 to 3 cm in front of and below the tip of the coccyx.`,
        `It has <mark>no taeniae, no haustra, no appendices epiploicae and no mesentery</mark>. The taeniae spread out to form a complete longitudinal coat.`,
        `Curves: two anteroposterior (sacral flexure, perineal flexure) and three lateral (upper and lower convex to the right, middle convex to the left).`,
        `<b>Transverse folds (valves of Houston)</b>: usually three, permanent, containing circular muscle. The middle one, on the right at the level of the peritoneal reflection, is the most constant. The dilated lower part is the ampulla.`,
        `Peritoneum: <mark>upper third front and sides, middle third front only, lower third none</mark>.`,
        `Behind: sacrum, coccyx, piriformis, sacral plexus, sympathetic trunks and median sacral vessels, behind the <b>fascia of Waldeyer</b>. In front in the male: rectovesical pouch, base of bladder, seminal vesicles, prostate. In the female: pouch of Douglas and vagina.`,
        `<b>Mesorectum</b>: the fatty envelope around the rectum carrying the superior rectal vessels and lymph nodes inside the mesorectal fascia. <b>Total mesorectal excision</b> removes it intact to reduce local recurrence of rectal cancer.`,
        `Arteries: <b>superior rectal</b> (continuation of the inferior mesenteric, the chief artery), middle rectal (internal iliac), inferior rectal (internal pudendal) and median sacral (aorta).`,
        `Veins: superior rectal to the inferior mesenteric (portal), middle and inferior rectal to the internal iliac (systemic). Their communication in the wall of the anal canal is a <b>portosystemic anastomosis</b>.`,
        `Lymph: upper part along the superior rectal vessels to inferior mesenteric nodes, lower part to internal iliac nodes.`
      ] },

    { t: 'reveal', title: 'Think first: the clock face',
      q: 'With the patient in the lithotomy position, at which clock positions do primary internal haemorrhoids sit, and why there?',
      a: `<p>At <b>3, 7 and 11 o'clock</b> (left lateral, right posterior, right anterior). These are the positions of the main terminal branches of the superior rectal vessels in the anal columns. A fissure, in contrast, is most often in the <b>posterior midline</b> at 6 o'clock.</p>` },

    { t: 'photo', title: 'Columns, valves and the pectinate line', file: 'Gray1080.png',
      caption: `<p>The anal canal and lower rectum laid open. The vertical ridges are the <b>anal columns of Morgagni</b>. Their lower ends are joined by small crescentic <b>anal valves</b>, and the wavy line the valves make together is the <b>pectinate line</b>. The pocket above each valve is an anal sinus, where the anal glands open.</p>`,
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of the opened anal canal showing the anal columns and anal valves' },

    { t: 'facts', title: 'Anal canal and ischioanal fossa',
      items: [
        `Anal canal is <b>3.8 cm</b> long and points downwards and backwards. Upper 15 mm mucous (anal columns), middle 15 mm the <b>pecten</b> (transitional zone), lower 8 mm skin.`,
        `<b>Anal columns of Morgagni</b> (6 to 10) are joined below by anal valves. Above each valve is an anal sinus (crypt), into which the <b>anal glands</b> open. Infection of these glands starts most perianal abscesses and fistulae.`,
        `<mark>Anorectal ring</mark>: puborectalis, deep external sphincter and internal sphincter. Cutting it causes incontinence.`,
        `Internal sphincter: involuntary smooth muscle. External sphincter: voluntary, three parts (subcutaneous, superficial, deep), <b>inferior rectal nerve S2, S3, S4</b>. The superficial part is attached to the coccyx by the anococcygeal ligament and to the perineal body in front.`,
        `Ischioanal fossa boundaries: <b>lateral</b> obturator internus with its fascia and the ischial tuberosity, <b>medial</b> external anal sphincter and levator ani, <b>base</b> perineal skin, <b>apex</b> where the levator arises from the obturator fascia. Behind lie the sacrotuberous ligament and gluteus maximus.`,
        `Contents: fat, inferior rectal nerve and vessels, and in the lateral wall the <mark>pudendal canal with the pudendal nerve and internal pudendal vessels</mark>. Posterior scrotal or labial nerves and vessels cross its front part.`,
        `An anterior recess of the fossa extends forwards above the perineal membrane.`
      ] },

    { t: 'clinical', title: 'At the bedside',
      items: [
        { h: 'Anal fissure', p: 'A tear in the pecten, most often in the posterior midline where the skin is least supported and least perfused. It lies below the pectinate line, so it is acutely painful, with a sentinel skin tag at its lower end.' },
        { h: 'Fistula in ano and Goodsall\'s rule', p: 'An external opening in front of a transverse line through the anus runs straight radially to the canal. An opening behind that line takes a curved track to the posterior midline.' },
        { h: 'Horseshoe abscess', p: 'Pus in one ischioanal fossa spreads to the other behind the anal canal through the deep postanal space, between the anococcygeal ligament and levator ani.' },
        { h: 'Neurogenic bladder', p: 'Cord transection above the sacral segments gives an automatic reflex bladder. Destruction of the sacral segments or cauda equina gives an autonomous flaccid bladder with overflow. Posterior root disease such as tabes gives an atonic, insensitive bladder. Frontal lesions give an uninhibited bladder.' }
      ] },

    { t: 'steps', title: 'How the hindgut was divided',
      items: [
        { h: 'One shared chamber', p: 'The hindgut ends in the cloaca, an endoderm-lined cavity that also receives the allantois. It is closed below by the cloacal membrane, where endoderm touches ectoderm.' },
        { h: 'The urorectal septum descends', p: 'Between weeks 4 and 7 a wedge of mesoderm grows down between the allantois and hindgut and splits the cloaca into the urogenital sinus in front and the anorectal canal behind.' },
        { h: 'Perineal body and two membranes', p: 'The septum reaches the cloacal membrane and its tip becomes the perineal body. The membrane is now a urogenital membrane in front and an anal membrane behind.' },
        { h: 'The anal pit opens', p: 'Ectoderm around the anal membrane heaps up to form a pit, the proctodeum. The anal membrane breaks down around week 8 to 9. Its site is the pectinate line.' },
        { h: 'When it goes wrong', p: 'Persistence of the anal membrane gives imperforate anus. Faulty septation gives anorectal agenesis, often with a fistula to the urethra, bladder or vagina.' },
        { h: 'The urachus', p: 'The allantois narrows to the urachus, which becomes the median umbilical ligament. Fully open: patent urachus (urinary fistula at the umbilicus). Open in the middle only: urachal cyst. Open at the umbilical end only: urachal sinus.' }
      ] }
  ],
  cards: [
    { q: 'Which structures pass above piriformis in the greater sciatic foramen?', a: 'Superior gluteal nerve and vessels only.' },
    { q: 'What does PIN stand for?', a: 'Pudendal nerve, internal pudendal vessels, nerve to obturator internus.' },
    { q: 'Order of structures on the ala of the sacrum, medial to lateral?', a: 'Sympathetic trunk, lumbosacral trunk, iliolumbar artery, obturator nerve.' },
    { q: 'Branches of the posterior division of the internal iliac artery?', a: 'Iliolumbar, lateral sacral, superior gluteal.' },
    { q: 'What is the corona mortis?', a: 'An abnormal obturator artery from the inferior epigastric crossing the lacunar ligament.' },
    { q: 'Root value of the pelvic splanchnic nerves?', a: 'S2, S3, S4 (parasympathetic).' },
    { q: 'Which part of levator ani forms the anorectal sling?', a: 'Puborectalis.' },
    { q: 'Embryological origin of the trigone of the bladder?', a: 'Absorbed mesonephric ducts (mesoderm).' },
    { q: 'What is the bar of Mercier?', a: 'The interureteric ridge joining the two ureteric orifices.' },
    { q: 'Where is the pontine micturition centre?', a: 'Barrington\'s nucleus in the pons.' },
    { q: 'Widest and most dilatable part of the male urethra?', a: 'Prostatic urethra.' },
    { q: 'Narrowest point of the male urethra?', a: 'External urethral meatus.' },
    { q: 'Relation of the uterine artery to the ureter?', a: 'Artery crosses above the ureter, about 2 cm lateral to the cervix.' },
    { q: 'Chief artery of the rectum?', a: 'Superior rectal artery, continuation of the inferior mesenteric.' },
    { q: 'Lymph drainage of the anal canal below the pectinate line?', a: 'Superficial inguinal nodes (medial group).' },
    { q: 'What does the white line of Hilton mark?', a: 'The intersphincteric groove at the lower end of the pecten.' },
    { q: 'Clock positions of primary internal haemorrhoids (lithotomy)?', a: '3, 7 and 11 o\'clock.' },
    { q: 'Contents of the pudendal canal?', a: 'Pudendal nerve and internal pudendal vessels.' }
  ],
  quiz: [
    { q: 'Which of the following does NOT pass through the lesser sciatic foramen?', opts: ['Tendon of obturator internus', 'Pudendal nerve', 'Inferior gluteal nerve', 'Nerve to obturator internus'], ans: 2,
      why: 'The lesser foramen transmits the obturator internus tendon and the PIN group. The inferior gluteal nerve leaves through the greater foramen below piriformis and stays in the buttock.' },
    { q: 'At the ischial spine, the most medial structure is the:', opts: ['Pudendal nerve', 'Internal pudendal artery', 'Nerve to obturator internus', 'Sciatic nerve'], ans: 0,
      why: 'From medial to lateral: pudendal nerve, internal pudendal vessels, nerve to obturator internus. The pudendal nerve crosses the sacrospinous ligament just medial to the spine, which is why the spine guides a pudendal block.' },
    { q: 'All of the following are branches of the anterior division of the internal iliac artery EXCEPT:', opts: ['Obturator', 'Inferior gluteal', 'Middle rectal', 'Lateral sacral'], ans: 3,
      why: 'The posterior division gives only iliolumbar, lateral sacral and superior gluteal arteries. The inferior gluteal is a terminal branch of the anterior division.' },
    { q: 'During repair of a strangulated femoral hernia, brisk bleeding follows division of the lacunar ligament. The vessel injured most likely arises from the:', opts: ['Femoral artery', 'Inferior epigastric artery', 'Internal pudendal artery', 'Deep circumflex iliac artery'], ans: 1,
      why: 'An abnormal obturator artery arising from the inferior epigastric may run along the free edge of the lacunar ligament, medial to the femoral ring, where it is at risk.' },
    { q: 'The trigone of the urinary bladder develops from the:', opts: ['Urogenital sinus', 'Allantois', 'Mesonephric ducts', 'Paramesonephric ducts'], ans: 2,
      why: 'The caudal ends of the mesonephric ducts are absorbed into the back wall of the vesicourethral canal to form the trigone, so it is mesodermal. The rest of the bladder is endodermal from the urogenital sinus.' },
    { q: 'Contraction of the detrusor during micturition is brought about by:', opts: ['Hypogastric nerves, T11 to L2', 'Pudendal nerve, S2 to S4', 'Sacral splanchnic nerves', 'Pelvic splanchnic nerves, S2 to S4'], ans: 3,
      why: 'Parasympathetic fibres in the pelvic splanchnics contract the detrusor and relax the internal sphincter. The pudendal nerve supplies the voluntary external sphincter, and sympathetics favour filling.' },
    { q: 'A 30-year-old man with a pelvic fracture cannot pass urine. Rectal examination shows a high-riding prostate. The urethra is most likely torn at its:', opts: ['Membranous part', 'Bulbar part', 'Navicular fossa', 'Penile part'], ans: 0,
      why: 'Pelvic fractures shear the membranous urethra at the apex of the prostate, above the perineal membrane, so the prostate floats up on the haematoma. Bulbar tears follow straddle injuries.' },
    { q: 'The ejaculatory ducts open into the:', opts: ['Prostatic sinuses', 'Seminal colliculus beside the prostatic utricle', 'Membranous urethra', 'Intrabulbar fossa'], ans: 1,
      why: 'Each ejaculatory duct opens on the colliculus on either side of the utricle. The prostatic sinuses receive the ducts of the prostatic glands.' },
    { q: 'Regarding the rectum, which statement is TRUE?', opts: ['It has three taeniae coli', 'Its lower third is covered by peritoneum in front', 'It begins at the level of the third sacral vertebra', 'Its chief artery is the middle rectal'], ans: 2,
      why: 'The rectum starts at S3, has a complete longitudinal coat rather than taeniae, has no peritoneum on its lower third, and is supplied chiefly by the superior rectal artery.' },
    { q: 'A carcinoma arising 1 cm below the pectinate line will spread first to which nodes?', opts: ['Internal iliac', 'Inferior mesenteric', 'Para-aortic', 'Superficial inguinal'], ans: 3,
      why: 'Below the pectinate line lymph drains to the medial group of superficial inguinal nodes. Above it, lymph goes to the internal iliac nodes.' },
    { q: 'Which muscle is NOT part of the anorectal ring?', opts: ['Puborectalis', 'Subcutaneous part of the external sphincter', 'Deep part of the external sphincter', 'Internal sphincter'], ans: 1,
      why: 'The ring is made by puborectalis, the deep external sphincter and the internal sphincter. The subcutaneous part lies below it and can be divided without loss of continence.' },
    { q: 'The lateral wall of the ischioanal fossa is formed by:', opts: ['Obturator internus and its fascia', 'Levator ani', 'External anal sphincter', 'Piriformis'], ans: 0,
      why: 'Obturator internus with its fascia and the ischial tuberosity form the lateral wall, which contains the pudendal canal. Levator ani and the external sphincter form the medial wall.' },
    { q: 'A patient has an external fistulous opening at 5 o\'clock, 2 cm behind the transverse anal line. Its internal opening is most likely at:', opts: ['5 o\'clock, by a straight track', '12 o\'clock', '6 o\'clock, in the posterior midline', '3 o\'clock'], ans: 2,
      why: 'By Goodsall\'s rule, posterior openings track in a curve to the posterior midline, while anterior openings run straight to the nearest crypt.' },
    { q: 'In the female, the ureter is most at risk during hysterectomy where it:', opts: ['Crosses the pelvic brim', 'Lies in the ovarian fossa', 'Enters the bladder wall', 'Passes under the uterine artery beside the cervix'], ans: 3,
      why: 'The ureter runs beneath the uterine artery about 2 cm lateral to the supravaginal cervix and can be clamped with it. It is also at risk near the infundibulopelvic ligament at the brim, but the classical site is beside the cervix.' }
  ]
});
