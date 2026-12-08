ANAT.lesson({
  id: 'h23',
  hour: 23,
  module: 'abdomen',
  title: 'Peritoneum, stomach and the gut tube with its three arteries',
  hook: 'One tube, three arteries, one twist. Know which artery feeds which stretch of the tube and where the tube twisted, and the peritoneum, the pain and the anomalies all make sense.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Imagine a long <b>garden hose hanging from the back wall of a room by a curtain</b>. The hose is the gut. The curtain is its mesentery, and it carries the pipes that feed the hose. Three taps on the back wall feed three stretches of hose: the <mark>coeliac trunk</mark> for the foregut, the <mark>superior mesenteric</mark> for the midgut and the <mark>inferior mesenteric</mark> for the hindgut.</p>
<p>Now the hose grows far too long for the room. It bulges out through the window (the umbilicus), <b>twists three quarters of a turn around the middle tap</b>, and comes back in. Some loops fall against the back wall and their curtain sticks to it: those parts become retroperitoneal. The rest keep a free curtain.</p>
<p>The shiny lining of the room and the hose is the peritoneum. Where the stomach swung round, it trapped a small back room behind it: the lesser sac.</p>` },

    { t: 'fig', title: 'Peritoneum in a sagittal slice',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Midline sagittal section, female: front is on the left</text>
<g data-hs="gsac"><path d="M135 80 Q360 45 596 88 L585 150 L546 215 L548 258 L560 280 L563 305 L596 325 V420 Q560 470 480 498 H195 Q140 470 126 400 Q102 250 135 80 Z" class="f-c k-none"/><text x="140" y="300" class="lbl">Greater sac</text></g>
<path d="M130 70 Q360 30 600 80" class="f-none k-muscle w6 rnd"/>
<path d="M130 70 Q95 250 120 400 Q135 470 190 500 H500" class="f-none k-ink w4 rnd"/>
<rect x="600" y="60" width="40" height="424" rx="8" class="f-bone k-ink w2"/>
<g data-hs="lsac"><path d="M395 190 Q470 110 562 150 L546 215 L548 244 L372 294 Q400 250 390 225 Z" class="f-b k-B w2"/><text x="440" y="214" class="lbl">Lesser sac</text></g>
<path d="M180 110 Q300 70 420 110 Q430 150 380 170 Q280 190 190 160 Z" class="f-organ k-ink w2"/><text x="270" y="136" >Liver</text>
<ellipse cx="330" cy="225" rx="60" ry="32" class="f-a k-ink w2"/><text x="330" y="229" text-anchor="middle">Stomach</text>
<ellipse cx="330" cy="310" rx="34" ry="24" class="f-a k-ink w2"/><text x="330" y="314" text-anchor="middle" class="t-s">T. colon</text>
<circle cx="345" cy="380" r="17" class="f-a k-ink w2"/><circle cx="392" cy="400" r="17" class="f-a k-ink w2"/><circle cx="350" cy="417" r="15" class="f-a k-ink w2"/>
<g data-hs="lom"><path d="M372 172 L356 197" class="f-none k-D w12 o25"/><path d="M372 172 L356 197" class="f-none k-D w4 rnd"/><text x="150" y="196" class="lbl">Lesser omentum</text><path d="M254 192 L356 185" class="lead"/></g>
<g data-hs="foramen"><circle cx="386" cy="186" r="8" class="f-C k-ink w2"/><text x="430" y="122" class="lbl">Epiploic foramen</text><path d="M436 127 L392 180" class="lead"/></g>
<g data-hs="gom"><path d="M290 252 Q232 330 250 430 Q262 452 276 430 Q292 372 316 332" class="f-none k-A w6 rnd"/><text x="148" y="372" class="lbl">Greater</text><text x="148" y="388" class="lbl">omentum</text></g>
<g data-hs="tmc"><path d="M364 306 L550 246" class="f-none k-D w4 rnd"/><text x="405" y="316" class="lbl">Transverse mesocolon</text></g>
<g data-hs="mes"><polygon points="596,345 596,362 408,402 362,380" class="f-d k-D w2"/><text x="455" y="350" class="lbl">Mesentery</text></g>
<g data-hs="retro"><ellipse cx="572" cy="232" rx="22" ry="14" class="f-grey k-ink w2"/><circle cx="578" cy="290" r="13" class="f-grey k-ink w2"/><path d="M646 218 L590 226 M646 284 L590 288" class="lead"/><text x="648" y="222" class="lbl">Pancreas</text><text x="648" y="288" class="lbl">Duodenum</text><text x="648" y="301" class="lbl t-s">(3rd part)</text></g>
<ellipse cx="235" cy="474" rx="40" ry="18" class="f-a k-ink w2"/><text x="235" y="478" text-anchor="middle" class="t-s">Bladder</text>
<ellipse cx="345" cy="462" rx="46" ry="17" transform="rotate(-25 345 462)" class="f-e k-ink w2"/><text x="345" y="466" text-anchor="middle" class="t-s">Uterus</text>
<path d="M592 400 Q570 470 480 502" class="f-none k-muscle w12 rnd o50"/><text x="566" y="502" class="t-s">Rectum</text>
<g data-hs="douglas"><circle cx="436" cy="482" r="10" class="f-C k-ink w2"/><text x="404" y="458" class="lbl">Pouch of Douglas</text></g>
</svg>`,
      hotspots: [
        { id: 'gsac', label: 'Greater sac', text: 'The main peritoneal cavity. The transverse mesocolon divides it into supracolic and infracolic compartments, and the mesentery divides the infracolic part into right and left infracolic spaces.' },
        { id: 'lsac', label: 'Lesser sac (omental bursa)', text: 'Lies behind the lesser omentum and stomach and in front of the pancreas. A posterior gastric ulcer perforates into it, and a pancreatic pseudocyst collects in it.' },
        { id: 'lom', label: 'Lesser omentum', text: 'From the liver (porta hepatis and fissure for the ligamentum venosum) to the lesser curvature and first 2 cm of the duodenum. Its free right edge carries the bile duct, hepatic artery and portal vein.' },
        { id: 'foramen', label: 'Epiploic foramen (of Winslow)', text: 'The only mouth of the lesser sac, behind the free edge of the lesser omentum. Posterior: IVC, right suprarenal and T12. Superior: caudate process. Inferior: first part of the duodenum.' },
        { id: 'gom', label: 'Greater omentum', text: 'A four-layered apron from the greater curvature that folds back up to the transverse colon. It carries the gastroepiploic vessels and walls off inflammation: the policeman of the abdomen.' },
        { id: 'tmc', label: 'Transverse mesocolon', text: 'Attached across the head and along the anterior border of the body of the pancreas. It carries the middle colic vessels and forms part of the stomach bed.' },
        { id: 'mes', label: 'Mesentery of the small intestine', text: 'Root 15 cm long, from the duodenojejunal flexure (left of L2) to the right sacroiliac joint. It crosses the third part of the duodenum, aorta, IVC, right ureter, right psoas and right gonadal vessels.' },
        { id: 'retro', label: 'Retroperitoneal organs', text: 'Pancreas and duodenum lie behind the peritoneum of the posterior wall. They began with a mesentery and lost it by fusion: secondarily retroperitoneal.' },
        { id: 'douglas', label: 'Rectouterine pouch (of Douglas)', text: 'The most dependent part of the peritoneal cavity in the erect posture. Pus and blood collect here. It is reached through the posterior fornix of the vagina. In the male the equivalent is the rectovesical pouch.' }
      ],
      caption: 'A midline sagittal diagram with the greater sac in pink and the lesser sac in blue. Notice that the lesser sac is closed everywhere except at the epiploic foramen on the right.' },

    { t: 'mnemonic', title: 'Retroperitoneal organs',
      text: 'SAD PUCKER',
      expand: `<p><b>S</b>uprarenal glands, <b>A</b>orta and IVC, <b>D</b>uodenum (2nd to 4th parts), <b>P</b>ancreas (except the tail), <b>U</b>reters, <b>C</b>olon (ascending and descending), <b>K</b>idneys, o<b>E</b>sophagus, <b>R</b>ectum.</p><p><b>Secondarily</b> retroperitoneal (had a mesentery, then lost it): duodenum, pancreas, ascending and descending colon. The rest are primarily retroperitoneal. The first 2.5 cm of the duodenum and the tail of the pancreas (in the lienorenal ligament) keep their peritoneum.</p>` },

    { t: 'table', title: 'Two mesogastria and what they became',
      head: ['Fold', 'From', 'Carries'],
      rows: [
        ['Lesser omentum: hepatogastric part', 'Ventral mesogastrium', 'Right and left gastric vessels'],
        ['Lesser omentum: hepatoduodenal part (free edge)', 'Ventral mesogastrium', 'Bile duct (front, right), hepatic artery (front, left), portal vein (behind)'],
        ['Falciform, coronary and triangular ligaments', 'Ventral mesogastrium', 'Ligamentum teres and paraumbilical veins in the falciform'],
        ['Greater omentum', 'Dorsal mesogastrium', 'Right and left gastroepiploic vessels'],
        ['Gastrosplenic ligament', 'Dorsal mesogastrium', 'Short gastric and left gastroepiploic vessels'],
        ['Lienorenal (splenorenal) ligament', 'Dorsal mesogastrium', 'Splenic vessels and the tail of the pancreas'],
        ['Gastrophrenic ligament', 'Dorsal mesogastrium', 'No named vessels of note']
      ] },

    { t: 'photo', title: 'The same slice in a classic plate',
      file: 'Gray1035.png',
      caption: `<p>Compare this with your diagram. The main cavity is coloured red and the <b>omental bursa (lesser sac)</b> blue. Follow the blue space down behind the stomach into the greater omentum, and note how the transverse mesocolon fuses with the back of the omentum. Find the pancreas and duodenum lying behind the peritoneum.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Sagittal diagram of the abdomen showing the vertical disposition of the peritoneum with the main cavity in red and the omental bursa in blue' },

    { t: 'facts', title: 'Spaces where fluid collects',
      items: [
        `<b>Hepatorenal pouch of Morison</b> (right posterior subhepatic space): between the liver and the right kidney. It is the <mark>most dependent part of the peritoneal cavity when supine</mark>, so it is the first place to look for fluid on a trauma scan.`,
        `<b>Pouch of Douglas</b>: most dependent when erect.`,
        `<b>Right paracolic gutter</b>: open above to Morison's pouch and below to the pelvis, so pus from an appendix can reach the subphrenic space. The <b>left gutter</b> is closed above by the phrenicocolic ligament.`,
        `<b>Subphrenic spaces</b>: right and left anterior spaces separated by the falciform ligament; right posterior (Morison); left posterior, which is the lesser sac. The bare area of the liver is the extraperitoneal space.`,
        `<b>Sigmoid mesocolon</b>: an inverted V. Its <mark>apex lies over the left ureter</mark> at the bifurcation of the left common iliac artery (intersigmoid recess).`,
        `<b>Pringle manoeuvre</b>: squeezing the free edge of the lesser omentum between finger (in the epiploic foramen) and thumb stops liver bleeding from the hepatic artery and portal vein. If bleeding continues it is from the hepatic veins or IVC.`,
        `Parietal peritoneum has somatic nerves and gives sharp, well-localised pain. Visceral peritoneum has autonomic nerves and feels only stretch and ischaemia, as dull midline pain.`
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'Two peptic ulcers erode backwards: one on the posterior wall of the stomach, one on the posterior wall of the first part of the duodenum. Where does each perforate, and which artery does each bleed from?',
      a: `<p>A <b>posterior gastric ulcer</b> perforates into the <b>lesser sac</b> and may erode the <b>splenic artery</b> running along the upper border of the pancreas. A <b>posterior duodenal ulcer</b> erodes the <b>gastroduodenal artery</b>, which runs behind the first part of the duodenum, and causes brisk haematemesis. An anterior duodenal ulcer perforates into the greater sac, and fluid tracks down the right paracolic gutter, mimicking appendicitis.</p>` },

    { t: 'fig', title: 'Coeliac trunk and the stomach arteries',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">Coeliac trunk: three branches, two arcades</text>
<path d="M350 44 V130" class="f-none k-art w12"/><text x="338" y="62" text-anchor="end" class="t-s t-art">Aorta</text>
<path d="M30 60 Q120 30 220 50 Q232 90 180 104 Q90 120 30 100 Z" class="f-organ k-ink w2"/><text x="96" y="82" >Liver</text>
<path d="M302 275 H236 Q200 275 200 312 V424" class="f-none k-soft w12 rnd o50"/><text x="128" y="330" class="t-s t-soft">Duodenum</text>
<g data-hs="splenic"><path d="M350 130 Q385 158 420 140 T490 142 T560 142 T636 156" class="f-none k-art w6 rnd"/></g>
<path d="M440 66 Q452 110 430 150 Q400 220 330 250 L302 250 L302 300 L340 300 Q470 300 540 210 Q585 130 520 72 Q480 44 440 66 Z" class="f-c k-ink w2 o50"/>
<text x="470" y="240" class="t-s t-soft">Stomach</text>
<ellipse cx="668" cy="170" rx="28" ry="56" class="f-e k-ink w2"/><text x="668" y="174" text-anchor="middle" class="t-s">Spleen</text>
<g data-hs="splenic"><text x="448" y="176" class="lbl t-s t-art">Splenic a. (tortuous)</text></g>
<g data-hs="lg"><path d="M350 130 Q372 84 430 96 Q438 140 404 196" class="f-none k-art w4 rnd"/><text x="368" y="80" class="lbl">Left gastric</text></g>
<g data-hs="cha"><path d="M350 130 L240 160" class="f-none k-art w6 rnd"/><text x="262" y="180" class="lbl">Common hepatic</text></g>
<g data-hs="hap"><path d="M240 160 L196 100 M196 100 L206 70 M196 100 L160 84" class="f-none k-art w6 rnd"/><text x="190" y="142" text-anchor="end" class="lbl">Hepatic a. proper</text></g>
<g data-hs="rg"><path d="M224 142 Q290 236 340 238 Q378 226 404 196" class="f-none k-art w3 rnd"/><text x="318" y="272" class="lbl">Right gastric</text><path d="M346 260 L340 243" class="lead"/></g>
<g data-hs="gda"><path d="M240 160 L250 300" class="f-none k-art w4 rnd"/><path d="M250 300 L236 372" class="f-none k-art w3 rnd"/><path d="M236 372 L242 420" class="f-none k-art w3 dash"/><text x="232" y="250" text-anchor="end" class="lbl">Gastroduodenal</text><text x="254" y="374" class="lbl t-s">Sup. pancreaticoduodenal</text><text x="254" y="418" class="t-s t-soft">inferior pancreaticoduodenal (from SMA)</text></g>
<g data-hs="rge"><path d="M250 300 Q300 322 345 312 Q480 312 552 214" class="f-none k-art w4 rnd"/><text x="360" y="340" class="lbl">Right gastroepiploic</text></g>
<g data-hs="lge"><path d="M648 210 Q610 240 552 214" class="f-none k-art w4 rnd"/><text x="560" y="262" class="lbl">Left gastroepiploic</text></g>
<g data-hs="sg"><path d="M640 140 L566 104 M644 128 L548 84" class="f-none k-art w3 rnd"/><text x="580" y="70" class="lbl">Short gastrics</text></g>
<g data-hs="trunk"><circle cx="350" cy="130" r="11" class="f-art k-ink w2"/><text x="336" y="106" text-anchor="end" class="lbl">Coeliac trunk</text></g>
</svg>`,
      hotspots: [
        { id: 'trunk', label: 'Coeliac trunk', text: 'Arises from the front of the aorta at T12, just below the median arcuate ligament, and is about 1.25 cm long. Three branches: left gastric, splenic and common hepatic. It is the artery of the foregut.' },
        { id: 'lg', label: 'Left gastric artery', text: 'The smallest branch. Runs up to the cardia, gives oesophageal branches, then runs down the lesser curvature to meet the right gastric. The vein beside it is the one that forms oesophageal varices.' },
        { id: 'splenic', label: 'Splenic artery', text: 'The largest branch, tortuous, running along the upper border of the pancreas behind the stomach. Gives pancreatic branches, the posterior gastric, short gastrics and the left gastroepiploic. A posterior gastric ulcer can erode it.' },
        { id: 'cha', label: 'Common hepatic artery', text: 'Runs to the right along the upper border of the pancreas and divides above the duodenum into the hepatic artery proper and the gastroduodenal artery.' },
        { id: 'hap', label: 'Hepatic artery proper', text: 'Ascends in the free edge of the lesser omentum, in front of the portal vein and to the left of the bile duct. Gives the right gastric artery and ends as right and left hepatic arteries. The cystic artery usually comes from the right hepatic.' },
        { id: 'rg', label: 'Right gastric artery', text: 'From the hepatic artery proper. Runs along the lesser curvature from the pylorus and joins the left gastric.' },
        { id: 'gda', label: 'Gastroduodenal artery', text: 'Descends behind the first part of the duodenum, where a posterior duodenal ulcer erodes it. It ends as the right gastroepiploic and superior pancreaticoduodenal arteries. The latter meets the inferior pancreaticoduodenal from the SMA: the foregut and midgut join here.' },
        { id: 'rge', label: 'Right gastroepiploic artery', text: 'From the gastroduodenal. Runs along the greater curvature between the layers of the greater omentum.' },
        { id: 'lge', label: 'Left gastroepiploic artery', text: 'From the splenic artery near the hilum. Reaches the greater curvature through the gastrosplenic ligament and joins the right gastroepiploic.' },
        { id: 'sg', label: 'Short gastric arteries', text: 'Five to seven branches from the splenic artery to the fundus, through the gastrosplenic ligament. They must be tied in splenectomy.' }
      ],
      caption: 'Front view with the stomach drawn transparent. Notice the two arterial arcades: the gastrics along the lesser curvature and the gastroepiploics along the greater curvature.' },

    { t: 'facts', title: 'Stomach: the rest in eight lines',
      items: [
        `<b>Parts</b>: cardia, fundus (above the cardiac notch, holds the gas bubble), body, pyloric antrum, pyloric canal and pylorus. The angular notch marks the body from the pyloric part.`,
        `<b>Stomach bed</b>: diaphragm, left suprarenal, left kidney, pancreas, splenic artery, transverse mesocolon, left colic flexure, and the spleen (separated by the greater sac).`,
        `<b>Rotation</b>: 90 degrees clockwise about its long axis, so the left side faces forward and the <mark>left vagus becomes the anterior vagal trunk</mark>, the right vagus the posterior. Then it rotates about an anteroposterior axis: pylorus up and to the right, cardia to the left.`,
        `<b>Veins</b>: left and right gastric to the <mark>portal vein</mark>; left gastroepiploic and short gastrics to the <mark>splenic vein</mark>; right gastroepiploic to the <mark>superior mesenteric vein</mark>.`,
        `The <mark>prepyloric vein of Mayo</mark> crosses the front of the pylorus and marks it at operation.`,
        `<b>Lymph</b>: four zones following the arteries (left gastric, pancreaticosplenic, right gastroepiploic and pyloric nodes), all ending in the <mark>coeliac nodes</mark>. Spread through the thoracic duct reaches the left supraclavicular (Virchow) node.`,
        `<b>Nerves</b>: the anterior vagal trunk gives hepatic branches and the anterior nerve of Latarjet; the posterior trunk gives the coeliac branch and the posterior nerve of Latarjet. The nerves of Latarjet end as a crow's foot on the antrum.`,
        `<mark>Criminal nerve of Grassi</mark>: a branch of the posterior vagus to the fundus. If missed at vagotomy the ulcer recurs.`
      ] },

    { t: 'table', title: 'Duodenum: four parts',
      head: ['Part', 'Length and level', 'Remember'],
      rows: [
        ['First (superior)', '5 cm, L1', 'First 2.5 cm intraperitoneal and mobile (duodenal cap): commonest site of ulcer. Gastroduodenal artery, bile duct and portal vein behind'],
        ['Second (descending)', '7.5 cm, L1 to L3', 'Major papilla on the posteromedial wall, 8 to 10 cm from the pylorus. Minor papilla about 2 cm proximal'],
        ['Third (horizontal)', '10 cm, L3', 'Crossed in front by the superior mesenteric vessels and the root of the mesentery'],
        ['Fourth (ascending)', '2.5 cm, up to L2', 'Ends at the duodenojejunal flexure, held by the suspensory ligament of Treitz']
      ] },

    { t: 'facts', title: 'Duodenum and small bowel one-liners',
      items: [
        `The blood supply changes at the <mark>major duodenal papilla</mark>: above it the superior pancreaticoduodenal (coeliac), below it the inferior pancreaticoduodenal (SMA). This is the <mark>foregut-midgut junction</mark>.`,
        `<b>Ligament of Treitz</b>: fibromuscular band from the right crus of the diaphragm to the duodenojejunal flexure. Bleeding above it is upper gastrointestinal bleeding.`,
        `<b>SMA syndrome (Wilkie)</b>: the third part of the duodenum is squeezed between the SMA and the aorta after rapid weight loss.`,
        `<b>Meckel's diverticulum</b>: persistent proximal part of the <mark>vitellointestinal duct</mark>, on the <mark>antimesenteric</mark> border of the ileum. Rule of 2s: 2% of people, 2 feet from the ileocaecal valve, 2 inches long, 2 types of ectopic tissue (gastric, pancreatic), often symptomatic before 2 years.`,
        `<b>Caecum</b>: about 6 cm, has no mesentery but is covered all round by peritoneum. The three taeniae converge on the <mark>base of the appendix</mark>.`,
        `<b>Appendix</b>: retrocaecal position is the commonest, pelvic next. Its base lies deep to <mark>McBurney's point</mark>.`,
        `<b>Appendicular artery</b>: from the <mark>ileocolic</mark> (its inferior division), passes behind the terminal ileum in the free edge of the mesoappendix. It is an <mark>end artery</mark>, so thrombosis means gangrene and early perforation.`,
        `Appendix pain starts around the umbilicus (<mark>T10</mark>, visceral) and moves to the right iliac fossa when the parietal peritoneum is involved.`,
        `<b>Colon</b> has three marks the small bowel lacks: <mark>taeniae coli, haustra (sacculations) and appendices epiploicae</mark>. Taeniae are absent from the appendix and rectum.`
      ] },

    { t: 'table', title: 'Jejunum versus ileum',
      head: ['Feature', 'Jejunum', 'Ileum'],
      rows: [
        ['Position', 'Upper left', 'Lower right and pelvis'],
        ['Wall and lumen', 'Thick, wide, more vascular', 'Thin, narrower'],
        ['Circular folds', 'Large and closely set', 'Small and sparse, absent distally'],
        ['Arterial arcades', 'One or two rows', 'Three to five rows'],
        ['Vasa recta', 'Long', 'Short'],
        ['Fat in the mesentery', 'Stops short of the gut: clear windows', 'Reaches the gut wall: no windows'],
        ['Peyer patches', 'Few or none', 'Many, on the antimesenteric border']
      ] },

    { t: 'photo', title: 'The superior mesenteric artery laid out',
      file: 'Gray534.png',
      caption: `<p>The transverse colon has been lifted. The <b>superior mesenteric artery</b> emerges from under the pancreas and crosses the third part of the duodenum. Colic branches leave its <b>right</b> side (middle colic, right colic, ileocolic) and a fan of jejunal and ileal branches leaves its <b>left</b> side, forming arcades. Trace the ileocolic artery to the caecum and appendix.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Atlas plate of the superior mesenteric artery and its branches to the small intestine and right colon' },

    { t: 'photo', title: 'The colon on a barium enema',
      file: 'Human intestinal tract, as imaged via double-contrast barium enema.jpg',
      caption: `<p>A double-contrast barium enema: barium coats the wall and air distends the lumen. The large bowel frames the abdomen, and its outline is scalloped by <b>haustra</b>, the sacculations produced by the taeniae coli. Small bowel folds, by contrast, cross the whole width of the lumen. Trace the caecum, both flexures and the sigmoid loop.</p>`,
      credit: 'Glitzy queen00, English Wikipedia, public domain',
      alt: 'Double-contrast barium enema radiograph outlining the whole colon with its haustra' },

    { t: 'fig', title: 'Colic arteries, marginal artery, watersheds',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Arteries of the colon, front view</text>
<path d="M100 392 V108 Q100 90 118 90 H602 Q620 90 620 108 V350 Q615 432 505 434 Q440 436 436 500 L398 500 Q405 400 500 398 Q575 395 580 350 V148 Q580 130 562 130 H158 Q140 130 140 148 V392 Q140 410 120 410 Q100 410 100 392 Z" class="f-a k-ink w2"/>
<text x="96" y="428" class="t-s t-soft">Caecum</text><text x="444" y="510" class="t-s t-soft">Rectum</text>
<path d="M360 150 V420" class="f-none k-art w8 o50"/><text x="330" y="436" class="t-s t-soft">Aorta</text>
<g data-hs="marg"><path d="M152 392 V152 Q152 142 162 142 H560 Q570 142 570 152 V350 Q566 388 500 390" class="f-none k-art w12 o25"/><path d="M152 392 V152 Q152 142 162 142 H560 Q570 142 570 152 V350 Q566 388 500 390" class="f-none k-art w3 dash"/><text x="162" y="160" class="lbl t-s">Marginal artery (Drummond)</text></g>
<g data-hs="riolan"><path d="M336 166 Q520 120 548 268" class="f-none k-art w3 dot"/><text x="400" y="188" class="lbl t-s">Arc of Riolan</text></g>
<g data-hs="sma"><path d="M360 185 Q340 270 250 340" class="f-none k-art w6 rnd"/><path d="M347 240 L430 236 M339 265 L430 263 M326 290 L425 291" class="f-none k-art w3 rnd"/><text x="372" y="210" class="lbl t-art">SMA (L1)</text><text x="438" y="252" class="lbl t-s">Jejunal and ileal</text><text x="438" y="265" class="lbl t-s">(from its left side)</text></g>
<g data-hs="mc"><path d="M356 202 Q332 186 330 132" class="f-none k-art w4 rnd"/><text x="322" y="207" text-anchor="end" class="lbl">Middle colic</text></g>
<g data-hs="ic"><path d="M318 277 L152 255" class="f-none k-art w4 rnd"/><path d="M250 340 L152 372" class="f-none k-art w4 rnd"/><text x="190" y="248" class="lbl">Right colic</text><text x="172" y="398" class="lbl">Ileocolic</text></g>
<g data-hs="ima"><path d="M360 340 L398 398" class="f-none k-art w6 rnd"/><text x="350" y="345" text-anchor="end" class="lbl t-art">IMA (L3)</text></g>
<g data-hs="lc"><path d="M366 348 L570 262" class="f-none k-art w4 rnd"/><text x="440" y="340" class="lbl">Left colic</text></g>
<g data-hs="sr"><path d="M398 398 L414 470" class="f-none k-art w4 rnd"/><path d="M384 377 L478 392 M392 390 L436 416" class="f-none k-art w3 rnd"/><text x="452" y="374" class="lbl t-s">Sigmoid aa.</text><text x="392" y="464" text-anchor="end" class="lbl">Superior rectal</text></g>
<g data-hs="griff"><circle cx="570" cy="146" r="9" class="f-C k-ink w2"/><text x="540" y="76" class="lbl">Griffiths' point</text><path d="M590 80 L574 137" class="lead"/></g>
<g data-hs="sudeck"><circle cx="424" cy="432" r="9" class="f-C k-ink w2"/><text x="458" y="476" class="lbl">Sudeck's point</text><path d="M458 468 L432 439" class="lead"/></g>
</svg>`,
      hotspots: [
        { id: 'sma', label: 'Superior mesenteric artery', text: 'Arises at L1 behind the neck of the pancreas, crosses in front of the left renal vein, uncinate process and third part of the duodenum. First branch: inferior pancreaticoduodenal. Then 12 to 15 jejunal and ileal branches from the left side, and middle colic, right colic and ileocolic from the right.' },
        { id: 'mc', label: 'Middle colic artery', text: 'Runs in the transverse mesocolon and supplies the right two thirds of the transverse colon. At risk when the mesocolon is opened to reach the lesser sac.' },
        { id: 'ic', label: 'Right colic and ileocolic arteries', text: 'Right colic supplies the ascending colon. The ileocolic is the terminal branch of the SMA: it gives ileal, anterior and posterior caecal branches and the appendicular artery.' },
        { id: 'ima', label: 'Inferior mesenteric artery', text: 'Arises at L3, behind the third part of the duodenum. Branches: left colic, sigmoid arteries, and it continues as the superior rectal artery. Artery of the hindgut.' },
        { id: 'lc', label: 'Left colic artery', text: 'Passes to the left behind the peritoneum, crossing the left ureter and gonadal vessels. Its ascending branch climbs to the splenic flexure to meet the middle colic.' },
        { id: 'sr', label: 'Sigmoid and superior rectal arteries', text: 'Sigmoid arteries run in the sigmoid mesocolon. The superior rectal is the continuation of the IMA across the pelvic brim, and is the main artery of the rectum.' },
        { id: 'marg', label: 'Marginal artery of Drummond', text: 'A continuous arterial channel along the inner margin of the colon, formed by the colic branches of the SMA and IMA. It allows the IMA to be tied in aortic surgery.' },
        { id: 'riolan', label: 'Arc of Riolan', text: 'An inconstant direct link between the middle colic and the left colic arteries, nearer the root of the mesentery than the marginal artery. Enlarges (meandering mesenteric artery) when the SMA or IMA is blocked.' },
        { id: 'griff', label: `Griffiths' point (splenic flexure)`, text: 'The marginal artery is weakest where SMA territory meets IMA territory. This watershed is the commonest site of ischaemic colitis in low-flow states.' },
        { id: 'sudeck', label: `Sudeck's critical point (rectosigmoid)`, text: 'Between the lowest sigmoid artery and the superior rectal artery, where the marginal anastomosis is poor. The second watershed of the colon.' }
      ],
      caption: 'The colon framed around its arteries. Notice the two watersheds, at the splenic flexure and the rectosigmoid, where one arterial territory hands over to the next.' },

    { t: 'table', title: 'Foregut, midgut, hindgut',
      head: ['', 'Foregut', 'Midgut', 'Hindgut'],
      rows: [
        ['Ends at', 'Major duodenal papilla', 'Junction of right 2/3 and left 1/3 of transverse colon', 'Pectinate line of the anal canal'],
        ['Artery', 'Coeliac trunk (T12)', 'SMA (L1)', 'IMA (L3)'],
        ['Sympathetic', 'Greater splanchnic, T5 to T9', 'Lesser splanchnic, T10 to T11', 'Lumbar splanchnics, L1 to L2'],
        ['Parasympathetic', 'Vagus', 'Vagus', 'Pelvic splanchnics, S2 to S4'],
        ['Referred pain', 'Epigastrium', 'Around the umbilicus', 'Suprapubic (hypogastrium)'],
        ['Also gives', 'Liver, biliary tree, pancreas (spleen is mesodermal but shares the artery)', 'Appendix, caecum, ascending colon', 'Descending and sigmoid colon, rectum']
      ] },

    { t: 'fig', title: 'Rotation of the midgut',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">Midgut loop: 270° anticlockwise around the SMA</text>
<text x="20" y="60" class="t-b">1. Week 6: herniation</text><text x="20" y="76" class="t-s t-soft">side view, umbilicus on the right</text>
<text x="256" y="60" class="t-b">2. First 90° (in the cord)</text><text x="256" y="76" class="t-s t-soft">front view</text>
<text x="494" y="60" class="t-b">3. Week 10: back, 180° more</text><text x="494" y="76" class="t-s t-soft">front view</text>
<path d="M244 50 V420 M482 50 V420" class="f-none k-soft w1 dash"/>
<path d="M40 100 V380" class="f-none k-art w8 o50"/>
<g data-hs="sma"><path d="M40 230 H205" class="f-none k-art w4 rnd"/><text x="64" y="222" class="lbl t-s t-art">SMA = axis</text></g>
<g data-hs="cranial"><path d="M62 110 Q62 200 140 205 Q190 208 207 230" class="f-none k-B w8 rnd"/><text x="84" y="150" class="lbl">Cranial limb</text></g>
<g data-hs="caudal"><path d="M207 230 Q190 255 140 258 Q70 262 64 370" class="f-none k-D w8 rnd"/><circle cx="128" cy="260" r="10" class="f-D k-ink w2"/><text x="84" y="336" class="lbl">Caudal limb</text><text x="100" y="290" class="t-s t-soft">caecal bud</text></g>
<g data-hs="vit"><path d="M207 230 H238" class="f-none k-ink w4 dash"/><text x="150" y="312" class="lbl t-s">Vitelline duct</text><path d="M196 302 L224 236" class="lead"/></g>
<text x="262" y="420" class="t-s t-soft">R</text><text x="462" y="420" class="t-s t-soft">L</text>
<g data-hs="cranial"><path d="M358 105 Q268 150 288 228 Q300 268 356 252" class="f-none k-B w8 rnd"/><text x="256" y="300" class="lbl">Cranial limb</text><text x="256" y="315" class="lbl t-s">now on the right</text></g>
<g data-hs="caudal"><path d="M368 252 Q424 268 436 228 Q448 310 366 368" class="f-none k-D w8 rnd"/><circle cx="436" cy="228" r="10" class="f-D k-ink w2"/><text x="396" y="186" class="lbl">Caudal limb</text><text x="396" y="201" class="lbl t-s">now on the left</text></g>
<g data-hs="sma"><circle cx="362" cy="226" r="8" class="f-art k-ink w2"/><text x="350" y="212" text-anchor="end" class="lbl t-s t-art">SMA</text></g>
<text x="500" y="420" class="t-s t-soft">R</text><text x="704" y="420" class="t-s t-soft">L</text>
<g data-hs="cranial"><path d="M590 150 Q552 150 552 182 Q552 214 600 212 L640 206 Q656 200 652 184 Q682 196 660 236 Q636 268 668 290 Q690 312 648 330 Q600 348 546 346" class="f-none k-B w8 rnd"/><text x="566" y="374" class="lbl t-s">jejunum, ileum</text></g>
<g data-hs="sma"><path d="M600 114 L590 300" class="f-none k-art w4 rnd"/><text x="596" y="318" class="lbl t-s t-art">SMA</text></g>
<g data-hs="d3"><circle cx="598" cy="212" r="13" class="f-B k-ink w2 o50"/><text x="556" y="240" class="lbl t-b">D3</text></g>
<g data-hs="caudal"><path d="M528 342 V140 Q528 128 542 128 H682 Q696 128 696 142 V384" class="f-none k-D w8 rnd"/><text x="548" y="106" class="lbl t-s">transverse colon in front</text></g>
<g data-hs="caecum"><circle cx="530" cy="352" r="12" class="f-D k-ink w2"/><text x="500" y="386" class="lbl">Caecum</text></g>
</svg>`,
      hotspots: [
        { id: 'sma', label: 'Superior mesenteric artery', text: 'The axis of rotation. The loop turns 270 degrees anticlockwise around it, as seen from the front: 90 degrees while herniated and 180 degrees during the return.' },
        { id: 'cranial', label: 'Cranial (prearterial) limb', text: 'Forms the distal duodenum, jejunum and most of the ileum. It returns first, passes behind the SMA and settles on the left.' },
        { id: 'caudal', label: 'Caudal (postarterial) limb', text: 'Forms the terminal ileum, caecum, appendix, ascending colon and right two thirds of the transverse colon. It returns last and ends up in front of the SMA.' },
        { id: 'vit', label: 'Vitelline (vitellointestinal) duct', text: 'Joins the apex of the loop to the yolk sac. Its persistence gives Meckel diverticulum, a vitelline fistula, cyst or fibrous band.' },
        { id: 'd3', label: 'Third part of the duodenum', text: 'Ends up behind the SMA and stuck to the posterior wall. This crossing is the footprint of normal rotation, and the reason the SMA can compress the duodenum.' },
        { id: 'caecum', label: 'Caecum', text: 'The last part to return. It first lies under the liver, then descends to the right iliac fossa. Arrest gives a subhepatic caecum and appendix.' }
      ],
      caption: 'Three stages of midgut rotation. Notice that in the final panel the duodenum passes behind the SMA while the transverse colon passes in front of it.' },

    { t: 'steps', title: 'Rotation, and how it goes wrong',
      items: [
        { h: 'Week 6: physiological herniation', p: 'The midgut loop grows faster than the abdomen, which is filled by the liver and mesonephros, so the loop enters the umbilical cord.' },
        { h: 'First 90 degrees', p: 'In the cord the loop turns 90 degrees anticlockwise: the cranial limb goes to the right and the caudal limb to the left.' },
        { h: 'Week 10: return and 180 degrees more', p: 'The jejunum returns first, behind the SMA, to the left. The caecum returns last. Total rotation is 270 degrees.' },
        { h: 'Fixation', p: 'The duodenum, ascending and descending colon fuse to the posterior wall and become secondarily retroperitoneal. The mesentery gains its oblique 15 cm root.' },
        { h: 'Non-rotation', p: 'Only the first 90 degrees occurs. The small bowel lies on the right and the whole colon on the left: left-sided colon.' },
        { h: 'Malrotation and reversed rotation', p: 'Incomplete rotation leaves a high caecum fixed by peritoneal Ladd bands across the duodenum and a narrow mesenteric root that allows midgut volvulus. In reversed rotation the loop turns clockwise, so the duodenum lies in front of the SMA and the transverse colon behind it.' },
        { h: 'Failure to return or to close', p: 'Omphalocele: midgut stays in the cord, covered by amnion and peritoneum, with the cord at its apex and frequent other anomalies. Gastroschisis: a full-thickness defect to the right of a normal umbilicus, bowel uncovered, other anomalies uncommon.' }
      ] },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Why appendicitis pain moves', p: 'The appendix is midgut, so its visceral afferents enter at T10 with the lesser splanchnic nerve and pain is first felt around the umbilicus. When the inflamed appendix touches the parietal peritoneum, somatic nerves localise it to the right iliac fossa.' },
        { h: 'Ischaemic colitis at the splenic flexure', p: 'The splenic flexure sits at the boundary of the SMA and IMA territories, where the marginal artery is thinnest. In shock or after aortic surgery this segment suffers first.' },
        { h: 'Internal hernia and the epiploic foramen', p: 'A loop of bowel can herniate through the epiploic foramen into the lesser sac. The neck cannot be cut safely because the portal vein, hepatic artery and bile duct lie in front and the IVC behind.' },
        { h: 'Midgut volvulus', p: 'In malrotation the mesentery hangs from a narrow stalk around the SMA. The whole midgut can twist on it, giving bilious vomiting in a newborn and infarction from the duodenum to the transverse colon.' }
      ] }
  ],
  cards: [
    { q: 'Most dependent part of the peritoneal cavity when supine?', a: 'Hepatorenal pouch of Morison.' },
    { q: 'Posterior boundary of the epiploic foramen?', a: 'Inferior vena cava (with right suprarenal and T12).' },
    { q: 'Arrangement in the free edge of the lesser omentum?', a: 'Bile duct front right, hepatic artery front left, portal vein behind.' },
    { q: 'What does the lienorenal ligament carry?', a: 'Splenic vessels and the tail of the pancreas.' },
    { q: 'What does the gastrosplenic ligament carry?', a: 'Short gastric and left gastroepiploic vessels.' },
    { q: 'Apex of the sigmoid mesocolon marks which structure?', a: 'Left ureter.' },
    { q: 'A posterior duodenal ulcer bleeds from which artery?', a: 'Gastroduodenal artery.' },
    { q: 'Right gastroepiploic artery is a branch of?', a: 'Gastroduodenal artery.' },
    { q: 'Right gastroepiploic vein drains into?', a: 'Superior mesenteric vein.' },
    { q: 'Which vein marks the pylorus at operation?', a: 'Prepyloric vein of Mayo.' },
    { q: 'Criminal nerve of Grassi is a branch of?', a: 'Posterior vagal trunk (right vagus), to the fundus.' },
    { q: 'What marks the foregut-midgut junction?', a: 'Major duodenal papilla.' },
    { q: 'Appendicular artery is a branch of?', a: 'Ileocolic artery.' },
    { q: 'First branch of the superior mesenteric artery?', a: 'Inferior pancreaticoduodenal artery.' },
    { q: 'Watershed at the splenic flexure is called?', a: `Griffiths' point.` },
    { q: 'Total rotation of the midgut loop, direction and axis?', a: '270 degrees anticlockwise around the superior mesenteric artery.' },
    { q: 'Meckel diverticulum is a remnant of?', a: 'Vitellointestinal (vitelline) duct.' },
    { q: 'Vertebral levels of the coeliac trunk, SMA and IMA?', a: 'T12, L1 and L3.' }
  ],
  quiz: [
    { q: 'Which of the following is NOT a boundary of the epiploic foramen?', opts: ['Inferior vena cava', 'Caudate process of the liver', 'First part of the duodenum', 'Quadrate lobe of the liver'], ans: 3, why: 'Anterior: free edge of the lesser omentum. Posterior: IVC. Superior: caudate process. Inferior: first part of the duodenum. The quadrate lobe takes no part.' },
    { q: 'During a Pringle manoeuvre the surgeon compresses the:', opts: ['Hepatoduodenal ligament', 'Hepatogastric ligament', 'Gastrosplenic ligament', 'Falciform ligament'], ans: 0, why: 'The free edge of the lesser omentum (hepatoduodenal ligament) carries the hepatic artery and portal vein. Compressing it controls inflow bleeding from the liver.' },
    { q: 'All of the following are retroperitoneal EXCEPT:', opts: ['Ascending colon', 'Second part of the duodenum', 'Tail of the pancreas', 'Suprarenal gland'], ans: 2, why: 'The tail of the pancreas lies in the lienorenal ligament and is the only intraperitoneal part of the gland.' },
    { q: 'A perforated ulcer on the posterior wall of the body of the stomach spills contents first into the:', opts: ['Right paracolic gutter', 'Lesser sac', 'Hepatorenal pouch', 'Left subphrenic space'], ans: 1, why: 'The posterior wall of the stomach forms the anterior wall of the lesser sac (omental bursa).' },
    { q: 'The left gastroepiploic artery reaches the stomach through the:', opts: ['Lienorenal ligament', 'Gastrophrenic ligament', 'Lesser omentum', 'Gastrosplenic ligament'], ans: 3, why: 'Short gastric and left gastroepiploic vessels run in the gastrosplenic ligament. The lienorenal ligament carries the splenic vessels and the tail of the pancreas.' },
    { q: 'After rotation of the stomach, the anterior vagal trunk is derived mainly from the:', opts: ['Left vagus', 'Right vagus', 'Greater splanchnic nerve', 'Left phrenic nerve'], ans: 0, why: 'The stomach rotates 90 degrees clockwise about its long axis, bringing its left side and the left vagus to the front. The right vagus becomes posterior.' },
    { q: 'Which vein drains directly into the superior mesenteric vein?', opts: ['Left gastric vein', 'Left gastroepiploic vein', 'Right gastroepiploic vein', 'Short gastric veins'], ans: 2, why: 'Right gastroepiploic to the SMV. Left gastroepiploic and short gastrics drain to the splenic vein, and the left and right gastric veins to the portal vein.' },
    { q: 'A thin young woman vomits after meals following rapid weight loss. Barium shows an abrupt cut-off in the third part of the duodenum. The duodenum is compressed between the aorta and the:', opts: ['Inferior mesenteric artery', 'Superior mesenteric artery', 'Coeliac trunk', 'Middle colic artery'], ans: 1, why: 'The third part of the duodenum lies in the angle between the SMA and the aorta. Loss of the retroperitoneal fat pad narrows the angle: SMA (Wilkie) syndrome.' },
    { q: 'Regarding Meckel diverticulum, which statement is FALSE?', opts: ['It lies on the mesenteric border of the ileum', 'It may contain ectopic gastric mucosa', 'It lies about 2 feet from the ileocaecal valve', 'It is a remnant of the vitellointestinal duct'], ans: 0, why: 'It arises from the antimesenteric border. It is a true diverticulum containing all layers of the wall.' },
    { q: 'The appendicular artery is described as an end artery and arises from the:', opts: ['Right colic artery', 'Middle colic artery', 'Superior rectal artery', 'Ileocolic artery'], ans: 3, why: 'It comes from the inferior division of the ileocolic artery and runs in the free edge of the mesoappendix. Having no collateral, its thrombosis causes gangrene.' },
    { q: 'Pain from the transverse colon near the hepatic flexure is referred to the:', opts: ['Epigastrium', 'Umbilical region', 'Suprapubic region', 'Right shoulder'], ans: 1, why: 'The right two thirds of the transverse colon is midgut. Midgut afferents travel with the lesser splanchnic nerve (T10 to T11) and pain is felt around the umbilicus.' },
    { q: 'The watershed area of the colon between the superior and inferior mesenteric territories is at the:', opts: ['Hepatic flexure', 'Ileocaecal junction', 'Splenic flexure', 'Mid ascending colon'], ans: 2, why: 'Griffiths\' point at the splenic flexure, where the marginal artery is weakest. The second watershed is Sudeck\'s point at the rectosigmoid junction.' },
    { q: 'A newborn has bilious vomiting. At laparotomy the caecum lies under the liver with bands crossing the duodenum, and the midgut is twisted on a narrow pedicle. The primary defect is:', opts: ['Malrotation of the midgut loop', 'Failure of recanalisation of the duodenum', 'Persistence of the vitelline duct', 'Failure of the midgut to return from the cord'], ans: 0, why: 'Incomplete rotation leaves the caecum high with Ladd bands across the duodenum and a short mesenteric root, which predisposes to midgut volvulus.' },
    { q: 'Which feature distinguishes gastroschisis from omphalocele?', opts: ['The umbilical cord arises from the apex of the sac', 'The bowel is covered by amnion', 'Associated chromosomal anomalies are common', 'The defect lies to the right of a normally placed umbilicus'], ans: 3, why: 'Gastroschisis is a paraumbilical defect, usually on the right, with uncovered bowel and few associated anomalies. The other three options describe omphalocele.' }
  ]
});
