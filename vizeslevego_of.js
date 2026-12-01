// Fájlnév: vizeslevego.js
window.FELADAT_ADATOK = {
  cim: "Víz és levegő",
  feladat_id: "h5p_vizeslevego_of",
  feladat: "vizeslevego_of",
  feladatok: [
    {
      cim: "1. Hőterjedés a mindennapokban",
      tipus: "group",
      pont: 6,
      leiras: "Csoportosítsd a jelenségeket és eszközöket aszerint, hogy melyik hőterjedési mód jellemzi őket elsősorban!",
      kategoriak: ["Hővezetés", "Hőáramlás", "Hősugárzás"],
      elemek: [
        { szoveg: "A teáskanál nyele átforrósodik a forró teában.", csoport: 0 },
        { szoveg: "A radiátor felmelegíti a szoba levegőjét.", csoport: 1 },
        { szoveg: "A Nap melege eléri a Földet a világűrön át.", csoport: 2 },
        { szoveg: "A fém edény alja átadja a hőt a benne lévő víznek.", csoport: 0 },
        { szoveg: "A tábortűz mellett ülve az arcunk melegszik, a hátunk fázik.", csoport: 2 },
        { szoveg: "Tengerparti nappali szél kialakulása a szárazföld felé.", csoport: 1 }
      ]
    },
    {
      cim: "2. Hőtágulás és a víz különleges viselkedése",
      tipus: "drag_words",
      pont: 6,
      leiras: "Húzd a megfelelő szavakat a szöveg üres helyeire! Vigyázz, két kakukktojás is van a szóbankban.",
      szoveg: "A legtöbb anyag melegítés hatására *kiterjed*, lehűtéskor pedig *összehúzódik*. Ennek oka, hogy magasabb hőmérsékleten a részecskék *gyorsabban* mozognak, így nagyobb helyre van szükségük. A tiszta víz azonban rendhagyó módon viselkedik: *4* °C-on a legnagyobb a sűrűsége. Emiatt a mély tavak fenekén télen is *folyékony* marad a víz, a könnyebb *jég* pedig a felszínen úszik, megóvva a vízi élőlényeket a megfagyástól.",
      extra: ["0", "lassabban"]
    },
    {
      cim: "3. Kísérlet a termikus kölcsönhatással",
      tipus: "blanks",
      pont: 5,
      leiras: "Olvasd el a kísérlet leírását, majd egészítsd ki a hiányzó fogalmakat és értékeket!",
      szituacio: "Két azonos tömegű, különböző hőmérsékletű vízmennyiséget öntünk össze egy hőszigetelt edényben (kaloriméterben). Az egyik víz 20 °C-os, a másik 60 °C-os. A keverék hőmérséklete rövid időn belül kiegyenlítődik.",
      szoveg: "A két különböző hőmérsékletű test között [termikus|hőtani] kölcsönhatás lép fel. Eközben a melegebb víz hőt [ad le|lead], a hidegebb víz pedig hőt [vesz fel|felvesz]. A folyamat addig tart, amíg be nem áll a hőmérsékleti [egyensúly]. Mivel a két vízmennyiség tömege megegyezik, a közös hőmérséklet pontosan [40|negyven] °C lesz."
    },
    {
      cim: "4. Halmazállapot-változások a konyhában és a természetben",
      tipus: "multi",
      pont: 5,
      leiras: "Jelöld be az ÖSSZES igaz állítást a halmazállapot-változásokkal kapcsolatban!",
      szituacio: "Egy téli napon havat teszünk egy lábasba, és a tűzhelyen melegíteni kezdjük, amíg teljesen el nem forr.",
      opciok: [
        { szoveg: "Olvadás közben a jég hőmérséklete mindaddig 0 °C marad, amíg az utolsó jégkristály is el nem olvad.", helyes: true },
        { szoveg: "A párolgás csak 100 °C-on megy végbe, alacsonyabb hőmérsékleten nem.", helyes: false },
        { szoveg: "A forrás a folyadék egész tömegében végbemenő gyors párolgás.", helyes: true },
        { szoveg: "A fagyás és a lecsapódás során a környezet hőt vesz fel az anyagtól (hőleadással járó folyamatok).", helyes: true },
        { szoveg: "A szublimáció során a folyékony anyag közvetlenül gáz halmazállapotúvá válik.", helyes: false }
      ]
    },
    {
      cim: "5. A Torricelli-kísérlet rekonstrukciója",
      tipus: "order",
      pont: 4,
      leiras: "Tedd időrendi sorrendbe Evangelista Torricelli híres, 1643-as légnyomásmérő kísérletének lépéseit!",
      svg: `<svg viewBox="0 0 320 160" xmlns="http://w3.org" style="max-width:320px; background:#f8fafc; border-radius:8px; border:1px solid #cbd5e1;">
        <rect x="60" y="110" width="200" height="35" fill="#94a3b8" opacity="0.4" stroke="#475569" stroke-width="2"/>
        <rect x="148" y="15" width="24" height="115" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
        <rect x="150" y="45" width="20" height="85" fill="#64748b"/>
        <text x="160" y="34" font-size="11" text-anchor="middle" fill="#334155" font-weight="bold">Légüres tér</text>
        <text x="215" y="85" font-size="11" fill="#0f172a">h = 760 mm</text>
        <line x1="180" y1="45" x2="205" y2="45" stroke="#0f172a" stroke-dasharray="3,2"/>
        <line x1="180" y1="110" x2="205" y2="110" stroke="#0f172a" stroke-dasharray="3,2"/>
        <line x1="192" y1="45" x2="192" y2="110" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M 90 90 L 90 108 M 85 103 L 90 108 L 95 103" stroke="#0284c7" stroke-width="2" fill="none"/>
        <text x="90" y="83" font-size="11" text-anchor="middle" fill="#0284c7" font-weight="bold">Légnyomás</text>
      </svg>`,
      lepesek: [
        "Egy kb. 1 méter hosszú, egyik végén zárt üvegcsövet színültig töltünk higannyal.",
        "A cső nyitott végét befogjuk az ujjunkkal, és fejjel lefelé beleállítjuk egy higannyal teli tálba.",
        "Elvesszük az ujjunkat a cső nyílásáról, mire a higanyszál süllyedni kezd a csőben.",
        "A süllyedés 760 mm magasságban megáll, mert a külső légnyomás egyensúlyt tart a higanyoszlop hidrosztatikai nyomásával."
      ]
    },
    {
      cim: "6. Nyomás, közlekedőedények és hajszálcsövesség",
      tipus: "hotspot",
      pont: 6,
      leiras: "Kattints az ábrán található számozott pontokra, és válaszolj a hidrosztatikával és kapillaritással kapcsolatos kérdésekre!",
      svg: `<svg viewBox="0 0 420 200" xmlns="http://w3.org" style="max-width:420px; background:#f0f9ff; border-radius:8px; border:1px solid #bae6fd;">
        <!-- Közlekedőedény -->
        <path d="M 30 30 L 30 160 L 190 160 L 190 30 L 165 30 L 165 135 L 125 135 L 125 30 L 100 30 L 100 135 L 55 135 L 55 30 Z" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>
        <path d="M 31 75 L 54 75 L 54 136 L 101 136 L 101 75 L 124 75 L 124 136 L 166 136 L 166 75 L 189 75 L 189 159 L 31 159 Z" fill="#38bdf8" opacity="0.7"/>
        <text x="110" y="185" font-size="12" text-anchor="middle" fill="#0c4a6e" font-weight="bold">Közlekedőedény</text>
        
        <!-- Hajszálcsövek -->
        <rect x="240" y="100" width="160" height="65" fill="#38bdf8" opacity="0.7" stroke="#0369a1" stroke-width="2"/>
        <!-- Vastag cső -->
        <rect x="265" y="30" width="22" height="115" fill="#ffffff" stroke="#0369a1" stroke-width="1.5"/>
        <rect x="266" y="88" width="20" height="57" fill="#38bdf8" opacity="0.85"/>
        <!-- Vékony hajszálcső -->
        <rect x="335" y="30" width="8" height="115" fill="#ffffff" stroke="#0369a1" stroke-width="1.5"/>
        <rect x="336" y="52" width="6" height="93" fill="#38bdf8" opacity="0.85"/>
        <text x="320" y="185" font-size="12" text-anchor="middle" fill="#0c4a6e" font-weight="bold">Hajszálcsövesség (víz)</text>
      </svg>`,
      pontok: [
        {
          szam: 1,
          x: 42,
          y: 75,
          kerdes: "Miért áll egyforma magasságban a nyugvó folyadék felszíne a közlekedőedény mindhárom ágában?",
          opciok: [
            "Mert az edény alján azonos mélységben egyenlő a hidrosztatikai nyomás.",
            "Mert mindhárom ágban pontosan ugyanannyi liter víz van.",
            "Mert a levegő nyomása csak a szélső ágakra hat."
          ],
          helyes: "Mert az edény alján azonos mélységben egyenlő a hidrosztatikai nyomás."
        },
        {
          szam: 2,
          x: 112,
          y: 148,
          kerdes: "Hogyan változik a hidrosztatikai nyomás ebben a pontban, ha víz helyett nagyobb sűrűségű sós vizet öntünk az edénybe ugyanilyen magasságig?",
          opciok: [
            "Nő a hidrosztatikai nyomás.",
            "Csökken a hidrosztatikai nyomás.",
            "Nem változik, mert a folyadékoszlop magassága ugyanakkora."
          ],
          helyes: "Nő a hidrosztatikai nyomás."
        },
        {
          szam: 3,
          x: 339,
          y: 55,
          kerdes: "Miért emelkedik magasabbra a víz a vékonyabb csőben, mint a külső edényben?",
          opciok: [
            "A nedvesítő folyadék és az üveg közötti vonzóerő (hajszálcsövesség) miatt.",
            "Mert a vékony csőben kisebb a nehézségi gyorsulás.",
            "Mert a víz nem nedvesíti az üveget, így kiszorul felfelé."
          ],
          helyes: "A nedvesítő folyadék és az üveg közötti vonzóerő (hajszálcsövesség) miatt."
        }
      ]
    },
    {
      cim: "7. Arkhimédész törvénye és a testek úszása",
      tipus: "blanks",
      pont: 4,
      leiras: "Elemezd az ábrát és a szöveget, majd írd be a hiányzó szavakat vagy relációkat!",
      szituacio: "Három azonos térfogatú, de különböző anyagból készült tömör golyót (A, B, C) teszünk egy vízzel teli akváriumba.",
      svg: `<svg viewBox="0 0 360 170" xmlns="http://w3.org" style="max-width:360px; background:#f8fafc; border-radius:8px; border:1px solid #cbd5e1;">
        <rect x="30" y="20" width="300" height="130" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <line x1="30" y1="45" x2="330" y2="45" stroke="#0284c7" stroke-width="2"/>
        <!-- A: Úszik -->
        <circle cx="95" cy="45" r="22" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
        <text x="95" y="49" font-size="14" text-anchor="middle" fill="#ffffff" font-weight="bold">A</text>
        <!-- B: Lebeg -->
        <circle cx="180" cy="90" r="22" fill="#10b981" stroke="#047857" stroke-width="2"/>
        <text x="180" y="94" font-size="14" text-anchor="middle" fill="#ffffff" font-weight="bold">B</text>
        <!-- C: Elmerül -->
        <circle cx="265" cy="127" r="22" fill="#6366f1" stroke="#4338ca" stroke-width="2"/>
        <text x="265" y="131" font-size="14" text-anchor="middle" fill="#ffffff" font-weight="bold">C</text>
      </svg>`,
	  szoveg: "Minden folyadékba merülő testre függőlegesen [felfelé|felfele] irányuló felhajtóerő hat, amelynek nagysága megegyezik a test által kiszorított folyadék [súlyával]. Az ábrán az A jelű test úszik, mert átlagsűrűsége [kisebb], mint a víz sűrűsége. A B jelű test lebeg a folyadék belsejében, mert a rá ható nehézségi erő és a felhajtóerő [egyenlő|megegyezik|azonos]. A C jelű test lesüllyedt az edény aljára, mert sűrűsége nagyobb a vízénél."
    },
    {
      cim: "8. Összefoglaló keresztrejtvény",
      tipus: "crossword",
      pont: 4,
      leiras: "Oldd meg a témakör legfontosabb fogalmait tartalmazó keresztrejtvényt!",
      szavak: [
        {
          szam: 1,
          sor: 2,
          oszlop: 3,
          irany: "V",
          szo: "NYOMÁS",
          meghatarozas: "A nyomóerő és a nyomott felület hányadosa, mértékegysége a pascal (Pa)."
        },
        {
          szam: 2,
          sor: 1,
          oszlop: 4,
          irany: "F",
          szo: "LYUK",
          meghatarozas: "Ezen keresztül távozik a gőz a kuktából, vagy folyik ki a víz a tartályból (4 betű)."
        },
        {
          szam: 3,
          sor: 2,
          oszlop: 6,
          irany: "F",
          szo: "ÁRAMLÁS",
          meghatarozas: "Folyadékokra és gázokra jellemző hőterjedési mód."
        },
        {
          szam: 4,
          sor: 5,
          oszlop: 2,
          irany: "V",
          szo: "OLVADÁS",
          meghatarozas: "A szilárd anyag folyékonnyá válása hőfelvétel közben."
        },
        {
          szam: 5,
          sor: 4,
          oszlop: 8,
          irany: "F",
          szo: "LEBEG",
          meghatarozas: "Így viselkedik a test a folyadék belsejében, ha sűrűsége pontosan megegyezik a folyadék sűrűségével."
        }
      ]
    }
  ]
};