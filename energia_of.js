window.FELADAT_ADATOK = {
  cim: "Az energia",
  feladat_id: "h5p_energia_of",
  feladat: "energia_of",
  feladatok: [
    {
      cim: "1. Energiaforrások rendszerezése",
      tipus: "group",
      pont: 6,
      leiras: "Csoportosítsd az alábbi energiaforrásokat aszerint, hogy emberi léptékkel mérve újratermelődnek-e, vagy készleteik végesek!",
      svg: `<svg viewBox="0 0 400 110" width="100%" style="max-width:420px; display:block; margin:10px auto; background:#f0fdf4; border-radius:8px; border:1px solid #bbf7d0;">
        <circle cx="70" cy="40" r="18" fill="#facc15" />
        <line x1="70" y1="12" x2="70" y2="18" stroke="#facc15" stroke-width="3"/>
        <line x1="70" y1="62" x2="70" y2="68" stroke="#facc15" stroke-width="3"/>
        <line x1="42" y1="40" x2="48" y2="40" stroke="#facc15" stroke-width="3"/>
        <line x1="92" y1="40" x2="98" y2="40" stroke="#facc15" stroke-width="3"/>
        <line x1="160" y1="95" x2="160" y2="45" stroke="#475569" stroke-width="4"/>
        <polygon points="160,45 140,25 145,20" fill="#0284c7"/>
        <polygon points="160,45 180,25 185,30" fill="#0284c7"/>
        <polygon points="160,45 160,72 153,70" fill="#0284c7"/>
        <rect x="250" y="55" width="90" height="40" fill="#334155" rx="3"/>
        <polygon points="270,55 276,20 286,20 292,55" fill="#64748b"/>
        <polygon points="305,55 311,20 321,20 327,55" fill="#64748b"/>
        <circle cx="282" cy="12" r="5" fill="#94a3b8"/>
        <circle cx="317" cy="12" r="5" fill="#94a3b8"/>
        <text x="115" y="103" font-family="sans-serif" font-size="11" fill="#15803d" font-weight="bold" text-anchor="middle">MEGÚJULÓ</text>
        <text x="295" y="103" font-family="sans-serif" font-size="11" fill="#334155" font-weight="bold" text-anchor="middle">NEM MEGÚJULÓ</text>
      </svg>`,
      kategoriak: ["Megújuló energiaforrások", "Nem megújuló energiaforrások"],
      elemek: [
        { szoveg: "Napsugárzás", csoport: 0 },
        { szoveg: "Földgáz", csoport: 1 },
        { szoveg: "Geotermikus (földhő) energia", csoport: 0 },
        { szoveg: "Feketeszén", csoport: 1 },
        { szoveg: "Biomassza (tűzifa, biogáz)", csoport: 0 },
        { szoveg: "Uránérc (hasadóanyag)", csoport: 1 }
      ]
    },
    {
      cim: "2. Égéshő, teljesítmény és hatásfok",
      tipus: "drag_words",
      pont: 6,
      leiras: "Húzd a megfelelő fizikai fogalmakat és mértékegységeket a szöveg üres helyeire!",
      szoveg: "A tüzelőanyagok minőségét az *égéshő* jellemzi, amely megmutatja, hogy 1 kg anyag tökéletes elégetésekor mennyi hő szabadul fel. Mértékegysége a *MJ/kg*. A gépek munkavégző képességének gyorsaságát a *teljesítmény* adja meg, amely az elvégzett munka és az eltelt idő hányadosa, mértékegysége a *watt*. Mivel minden energiaátalakítás során keletkezik veszteség (főként hő formájában), a hasznos és a befektetett energia arányát kifejező *hatásfok* értéke mindig kisebb, mint *100%*.",
      extra: ["fajhő", "joule", "120%", "kWh"]
    },
    {
      cim: "3. A négyütemű Otto-motor működése",
      tipus: "order",
      pont: 5,
      leiras: "Rendezd időrendi sorrendbe a négyütemű benzinmotor egy teljes munkaciklusának lépéseit a szívástól a kipufogásig!",
      svg: `<svg viewBox="0 0 360 120" width="100%" style="max-width:380px; display:block; margin:10px auto; background:#f8fafc; border-radius:8px; border:1px solid #cbd5e1;">
        <rect x="60" y="25" width="60" height="75" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
        <rect x="62" y="55" width="56" height="22" fill="#64748b" rx="2"/>
        <line x1="90" y1="77" x2="90" y2="105" stroke="#334155" stroke-width="4"/>
        <rect x="86" y="15" width="8" height="12" fill="#ef4444"/>
        <text x="90" y="12" font-family="sans-serif" font-size="9" fill="#ef4444" font-weight="bold" text-anchor="middle">GYERTYA</text>
        <text x="150" y="45" font-family="sans-serif" font-size="12" fill="#1e293b" font-weight="bold">4 ütem = 2 főtengely-fordulat</text>
        <text x="150" y="65" font-family="sans-serif" font-size="11" fill="#475569">1. Szívás (dugattyú lefelé)</text>
        <text x="150" y="80" font-family="sans-serif" font-size="11" fill="#475569">2. Sűrítés (dugattyú felfelé)</text>
        <text x="150" y="95" font-family="sans-serif" font-size="11" fill="#475569">3. Munkavégzés → 4. Kipufogás</text>
      </svg>`,
      lepesek: [
        "1. ütem: A szívószelep kinyit, a lefelé mozgó dugattyú benzin-levegő keveréket szív a hengerbe.",
        "2. ütem: Mindkét szelep zárva van, a felfelé mozgó dugattyú összenyomja a gázkeveréket, amely így felmelegszik.",
        "3. ütem: A gyújtógyertya szikrája begyújtja a keveréket, a kitáguló forró gáz nagy erővel lefelé löki a dugattyút.",
        "4. ütem: A kipufogószelep kinyit, a felfelé haladó dugattyú kitolja az elégett füstgázokat a hengerből.",
        "A főtengely két teljes fordulatot tett meg, és a ciklus kezdődik elölről."
      ]
    },
    {
      cim: "4. Energiatermelés: erőművi szerkezet és működés",
      tipus: "hotspot",
      pont: 6,
      leiras: "Kattints a hőerőmű vázlatrajzán található sorszámozott pontokra, és válaszd ki a megfelelő energiaátalakulást vagy szerkezeti elemet!",
      svg: `<svg viewBox="0 0 440 190" width="100%" style="max-width:460px; display:block; margin:10px auto; background:#fffbeb; border-radius:8px; border:1px solid #fde68a;">
        <rect x="20" y="70" width="90" height="90" fill="#f97316" rx="4" stroke="#9a3412" stroke-width="2"/>
        <text x="65" y="145" font-family="sans-serif" font-size="11" fill="#fff" font-weight="bold" text-anchor="middle">KAZÁN</text>
        <path d="M 110 85 L 180 85" stroke="#38bdf8" stroke-width="6" fill="none"/>
        <polygon points="180,65 240,55 240,115 180,105" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
        <text x="210" y="130" font-family="sans-serif" font-size="11" fill="#0369a1" font-weight="bold" text-anchor="middle">TURBINA</text>
        <line x1="240" y1="85" x2="280" y2="85" stroke="#334155" stroke-width="6"/>
        <rect x="280" y="60" width="75" height="50" fill="#16a34a" rx="6" stroke="#14532d" stroke-width="2"/>
        <text x="317" y="128" font-family="sans-serif" font-size="11" fill="#14532d" font-weight="bold" text-anchor="middle">GENERÁTOR</text>
        <path d="M 355 85 L 405 85 L 405 40" stroke="#eab308" stroke-width="4" fill="none"/>
        <line x1="390" y1="40" x2="420" y2="40" stroke="#475569" stroke-width="3"/>
        <text x="405" y="25" font-family="sans-serif" font-size="10" fill="#854d0e" font-weight="bold" text-anchor="middle">HÁLÓZAT</text>
      </svg>`,
      pontok: [
        {
          szam: 1,
          x: 65,
          y: 100,
          kerdes: "Milyen energiaátalakulás zajlik a kazánban a tüzelőanyag elégetésekor?",
          opciok: [
            "Kémiai energiából hőenergia (belső energia) keletkezik",
            "Mozgási energiából elektromos energia keletkezik",
            "Helyzeti energiából kémiai energia keletkezik"
          ],
          helyes: "Kémiai energiából hőenergia (belső energia) keletkezik"
        },
        {
          szam: 2,
          x: 210,
          y: 85,
          kerdes: "Mi hajtja meg a turbina lapátjait a hagyományos hőerőművekben?",
          opciok: [
            "Nagy nyomású, forró vízgőz",
            "Folyékony kőolaj",
            "Közvetlenül az elektromos áram"
          ],
          helyes: "Nagy nyomású, forró vízgőz"
        },
        {
          szam: 3,
          x: 317,
          y: 85,
          kerdes: "Milyen energiaátalakítást végez a turbinával közös tengelyen forgó generátor?",
          opciok: [
            "Mozgási energiát alakít elektromos energiává",
            "Elektromos energiát alakít hőenergiává",
            "Fényenergiát alakít mozgási energiává"
          ],
          helyes: "Mozgási energiát alakít elektromos energiává"
        }
      ]
    },
    {
      cim: "5. Háztartási villanyszámla és energiahatékonyság",
      tipus: "blanks",
      pont: 6,
      leiras: "Olvasd el a szituációt, végezd el a szükséges számításokat, és írd be a hiányzó adatokat a szövegbe!",
      szituacio: "Kovácsék lecserélik a nappaliban lévő 5 darab régi, egyenként 60 W-os hagyományos izzót 5 darab, egyenként 10 W-os LED-égőre. A lámpák naponta átlagosan 4 órát világítanak. Az elektromos energia ára 40 Ft/kWh.",
      szoveg: "Az 5 darab régi izzó együttes teljesítménye [300|300 W] watt volt, míg az új LED-égőké összesen csak [50|50 W] watt. Így a csere óránként [250|250 W] watt teljesítmény-megtakarítást jelent. Napi 4 óra használat mellett ez naponta [1|1 kWh|1,0] kilowattóra (kWh) energiamegtakarítást eredményez. Egy 30 napos hónap alatt a család [30|30 kWh] kWh áramot spórol meg, ami a villanyszámlán havonta [1200|1200 Ft|1 200] forint megtakarítást jelent."
    },
    {
      cim: "6. Hatásfok és tudatos energiatakarékosság",
      tipus: "multi",
      pont: 5,
      leiras: "Elemezd az alábbi energiaáramlási (Sankey-) ábrát egy hagyományos izzólámpáról, majd jelöld meg az ÖSSZES igaz állítást!",
      szituacio: "Az ábra azt mutatja, hogyan oszlik meg a lámpa által felvett 100 J elektromos energia a működés során.",
      svg: `<svg viewBox="0 0 420 130" width="100%" style="max-width:440px; display:block; margin:10px auto; background:#f8fafc; border-radius:8px; border:1px solid #cbd5e1;">
        <rect x="20" y="30" width="120" height="70" fill="#3b82f6" rx="4"/>
        <text x="80" y="62" font-family="sans-serif" font-size="11" fill="#fff" font-weight="bold" text-anchor="middle">Felvett elektromos</text>
        <text x="80" y="78" font-family="sans-serif" font-size="11" fill="#fff" font-weight="bold" text-anchor="middle">energia: 100 J</text>
        <path d="M 140 35 L 250 35 L 250 42 L 140 42 Z" fill="#facc15"/>
        <text x="260" y="42" font-family="sans-serif" font-size="11" fill="#a16207" font-weight="bold">Hasznos fényenergia: 5 J</text>
		<path d="M 140 42 L 250 42 L 250 100 L 140 100 Z" fill="#fca5a5"/>
        <text x="260" y="76" font-family="sans-serif" font-size="11" fill="#b91c1c" font-weight="bold">Veszteség (hőenergia): 95 J</text>
      </svg>`,
      opciok: [
        { szoveg: "A hagyományos izzólámpa hatásfoka mindössze 5%, mert a felvett energia csupán huszadrészéből lesz fény.", helyes: true },
        { szoveg: "A keletkező 95 J hőenergia a világítás szempontjából veszteségnek számít.", helyes: true },
        { szoveg: "Az energia megmaradásának törvénye itt sérül, mert az energia 95%-a megsemmisül.", helyes: false },
        { szoveg: "A készenléti (stand-by) üzemmódban hagyott készülékek áramtalanítása csökkenti a felesleges energiafogyasztást.", helyes: true },
        { szoveg: "A hőszigetelés javítása a lakóházak fűtési energiaigényét növeli.", helyes: false }
      ]
    },
    {
      cim: "7. Tüzelőanyagok égéshője és fűtőértéke",
      tipus: "multi",
      pont: 6,
      leiras: "Tanulmányozd az alábbi oszlopdiagramot néhány gyakori tüzelőanyag átlagos égéshőjéről, majd jelöld meg az ÖSSZES igaz állítást!",
      szituacio: "Az égéshő (H) megmutatja, hogy 1 kg tüzelőanyag tökéletes elégetésekor hány megajoule (MJ) hőenergia szabadul fel.",
      svg: `<svg viewBox="0 0 440 165" width="100%" style="max-width:460px; display:block; margin:10px auto; background:#f8fafc; border-radius:8px; border:1px solid #cbd5e1;">
        <text x="220" y="20" font-family="sans-serif" font-size="12" fill="#1e293b" font-weight="bold" text-anchor="middle">Tüzelőanyagok átlagos égéshője (MJ/kg)</text>
        <line x1="45" y1="130" x2="415" y2="130" stroke="#64748b" stroke-width="2"/>
        <line x1="45" y1="30" x2="45" y2="130" stroke="#64748b" stroke-width="2"/>
        <text x="38" y="38" font-family="sans-serif" font-size="10" fill="#475569" text-anchor="end">50</text>
        <text x="38" y="84" font-family="sans-serif" font-size="10" fill="#475569" text-anchor="end">25</text>
        <text x="38" y="130" font-family="sans-serif" font-size="10" fill="#475569" text-anchor="end">0</text>
        <rect x="65" y="101" width="45" height="29" fill="#a16207"/>
        <text x="87" y="96" font-family="sans-serif" font-size="10" fill="#1e293b" font-weight="bold" text-anchor="middle">15</text>
        <text x="87" y="146" font-family="sans-serif" font-size="10" fill="#334155" text-anchor="middle">Száraz tűzifa</text>
        <rect x="145" y="92" width="45" height="38" fill="#57534e"/>
        <text x="167" y="87" font-family="sans-serif" font-size="10" fill="#1e293b" font-weight="bold" text-anchor="middle">20</text>
        <text x="167" y="146" font-family="sans-serif" font-size="10" fill="#334155" text-anchor="middle">Barnaszén</text>
        <rect x="225" y="73" width="45" height="57" fill="#1e293b"/>
        <text x="247" y="68" font-family="sans-serif" font-size="10" fill="#1e293b" font-weight="bold" text-anchor="middle">30</text>
        <text x="247" y="146" font-family="sans-serif" font-size="10" fill="#334155" text-anchor="middle">Feketeszén</text>
        <rect x="305" y="46" width="45" height="84" fill="#dc2626"/>
        <text x="327" y="41" font-family="sans-serif" font-size="10" fill="#1e293b" font-weight="bold" text-anchor="middle">44</text>
        <text x="327" y="146" font-family="sans-serif" font-size="10" fill="#334155" text-anchor="middle">Benzin</text>
        <rect x="370" y="38" width="35" height="92" fill="#0284c7"/>
        <text x="387" y="33" font-family="sans-serif" font-size="10" fill="#1e293b" font-weight="bold" text-anchor="middle">48</text>
        <text x="387" y="146" font-family="sans-serif" font-size="10" fill="#334155" text-anchor="middle">Földgáz</text>
      </svg>`,
      opciok: [
        { szoveg: "1 kg feketeszén elégetésekor pontosan kétszer annyi hő szabadul fel, mint 1 kg száraz tűzifa elégetésekor.", helyes: true },
        { szoveg: "2 kg barnaszén elégetésével több hőenergiát nyerünk, mint 1 kg földgáz elégetésével.", helyes: false },
        { szoveg: "A diagramon szereplő anyagok közül ugyanakkora tömeg esetén a földgáz adja a legtöbb hőenergiát.", helyes: true },
        { szoveg: "3 kg száraz tűzifa elégetésekor összesen 45 MJ hőenergia szabadul fel.", helyes: true },
        { szoveg: "A vizes, frissen kivágott fa égéshője magasabb, mint a száraz tűzifáé, mert a víz is éghető.", helyes: false }
      ]
    }
  ]
};