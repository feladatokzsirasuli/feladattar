// gombtukrokjs
window.FELADAT_ADATOK = {
  cim: "Gömbtükrök",
  feladat_id: "h5p_gombtukor",
  feladat: "gombtukor",
  feladatok: [
    {
      cim: "1. A gömbtükrök alapfogalmai",
      tipus: "drag_words",
      pont: 4,
      leiras: "Egészítsd ki a gömbtükrökről szóló összefoglalót a megfelelő szakkifejezések helyére húzásával!",
      szoveg: "A gömbtükrök olyan tükröző felületek, amelyek egy gömb *gömbsüveg* alakú részéből származnak. Ha a gömb belső felülete tükröz, *homorú* tükörről beszélünk, amely az optikai tengellyel párhuzamos fénysugarakat egy pontba gyűjti össze. Ezt a pontot *fókuszpontnak* nevezzük, távolsága a tükörtől a *görbületi* sugár fele. A külső felületén tükröző domború tükör ezzel szemben *széttartóvá* teszi a ráeső párhuzamos fénynyalábot.",
      extra: ["sík", "kétszerese", "félgömb", "párhuzamossá"]
    },
    {
      cim: "2. Nevezetes pontok és sugármenetek azonosítása",
      tipus: "hotspot",
      pont: 3,
      leiras: "Tanulmányozd a homorú tükör sugármenetét mutató ábrát! Kattints a számozott pontokra, és válaszd ki a megfelelő megnevezést vagy fénysugár-tulajdonságot!",
      svg: `<svg viewBox="0 0 500 260" xmlns="http://w3.org" style="background:#f8fafc; border-radius:8px; border:1px solid #cbd5e1; width:100%; max-width:500px; display:block; margin:auto;">
        <!-- Optikai tengely -->
        <line x1="20" y1="130" x2="470" y2="130" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6,4"/>
        <text x="25" y="122" font-size="11" fill="#475569" font-family="sans-serif">optikai tengely</text>
        <!-- Homorú tükör -->
        <path d="M 400 30 Q 445 130 400 230" fill="none" stroke="#0284c7" stroke-width="5"/>
        <path d="M 405 30 Q 450 130 405 230" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3,3"/>
        <!-- Nevezetes pontok -->
        <circle cx="140" cy="130" r="4.5" fill="#dc2626"/>
        <text x="135" y="150" font-size="13" font-weight="bold" fill="#dc2626" font-family="sans-serif">G</text>
        <circle cx="280" cy="130" r="4.5" fill="#dc2626"/>
        <text x="276" y="150" font-size="13" font-weight="bold" fill="#dc2626" font-family="sans-serif">F</text>
        <circle cx="422.5" cy="130" r="4.5" fill="#dc2626"/>
        <text x="430" y="135" font-size="13" font-weight="bold" fill="#dc2626" font-family="sans-serif">O</text>
        <!-- Beeső és visszaverődő sugár -->
        <line x1="60" y1="65" x2="412" y2="65" stroke="#eab308" stroke-width="2.5"/>
        <polygon points="220,65 210,60 210,70" fill="#eab308"/>
        <line x1="412" y1="65" x2="215" y2="162" stroke="#f97316" stroke-width="2.5"/>
        <polygon points="315,113 326,112 321,103" fill="#f97316"/>
        <!-- Jelölések a hotspotokhoz -->
        <circle cx="140" cy="130" r="11" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.5"/>
        <circle cx="280" cy="130" r="11" fill="rgba(220,38,38,0.18)" stroke="#dc2626" stroke-width="1.5"/>
        <circle cx="345" cy="98" r="11" fill="rgba(249,115,22,0.2)" stroke="#f97316" stroke-width="1.5"/>
      </svg>`,
      pontok: [
        {
          szam: 1,
          x: 28,
          y: 50,
          kerdes: "Mi a neve a 'G' betűvel jelölt pontnak, amelyből a tükör gömbfelülete szerkeszthető?",
          opciok: ["Görbületi középpont", "Fókuszpont", "Optikai középpont", "Képpont"],
          helyes: "Görbületi középpont"
        },
        {
          szam: 2,
          x: 56,
          y: 50,
          kerdes: "Milyen pontot jelöl az 'F' betű az optikai tengelyen?",
          opciok: ["Fókuszpont (gyújtópont)", "Görbületi középpont", "Töréspont", "Tárgypont"],
          helyes: "Fókuszpont (gyújtópont)"
        },
        {
          szam: 3,
          x: 69,
          y: 38,
          kerdes: "Hogyan verődik vissza az optikai tengellyel párhuzamosan beeső fénysugár a homorú tükörről?",
          opciok: ["A fókuszponton halad keresztül", "Önmagában verődik vissza", "A görbületi középponton halad át", "Az optikai középpont felé tart"],
          helyes: "A fókuszponton halad keresztül"
        }
      ]
    },
    {
      cim: "3. Képalkotás és gyakorlati alkalmazások",
      tipus: "group",
      pont: 3,
      leiras: "Csoportosítsd a felsorolt jellemzőket és hétköznapi eszközöket aszerint, hogy a homorú vagy a domború tükörre igazak!",
      kategoriak: ["Homorú tükör", "Domború tükör"],
      elemek: [
        { szoveg: "Közlekedési tükör veszélyes útkanyarulatokban", csoport: 1 },
        { szoveg: "Kozmetikai vagy borotválkozó nagyítótükör", csoport: 0 },
        { szoveg: "Autók oldalsó visszapillantó tükre (szélesebb látómezőért)", csoport: 1 },
        { szoveg: "Napkemence és reflektorok fénygyűjtő tükre", csoport: 0 },
        { szoveg: "Minden tárgyról kicsinyített, egyenes állású, látszólagos képet alkot", csoport: 1 },
        { szoveg: "A tárgy helyzetétől függően valódi és látszólagos képet is alkothat", csoport: 0 }
      ]
    },
    {
      cim: "4. Képszerkesztés lépésről lépésre",
      tipus: "order",
      pont: 3,
      leiras: "Állítsd helyes sorrendbe a képszerkesztés lépéseit, ha egy homorú tükör görbületi középpontján kívül elhelyezett tárgy képét szeretnénk megszerkeszteni!",
      svg: `<svg viewBox="0 0 460 180" xmlns="http://w3.org" style="background:#f8fafc; border-radius:8px; border:1px solid #cbd5e1; width:100%; max-width:460px; display:block; margin:auto;">
        <line x1="20" y1="100" x2="430" y2="100" stroke="#64748b" stroke-width="1.5"/>
        <path d="M 380 20 Q 415 100 380 180" fill="none" stroke="#0284c7" stroke-width="4"/>
        <circle cx="160" cy="100" r="3.5" fill="#dc2626"/>
        <text x="155" y="118" font-size="12" font-weight="bold" fill="#dc2626" font-family="sans-serif">G</text>
        <circle cx="278" cy="100" r="3.5" fill="#dc2626"/>
        <text x="274" y="118" font-size="12" font-weight="bold" fill="#dc2626" font-family="sans-serif">F</text>
        <circle cx="397" cy="100" r="3.5" fill="#dc2626"/>
        <text x="404" y="104" font-size="12" font-weight="bold" fill="#dc2626" font-family="sans-serif">O</text>
        <!-- Tárgy -->
        <line x1="90" y1="100" x2="90" y2="45" stroke="#16a34a" stroke-width="3"/>
        <polygon points="90,40 85,50 95,50" fill="#16a34a"/>
        <text x="82" y="118" font-size="12" font-weight="bold" fill="#16a34a" font-family="sans-serif">T</text>
      </svg>`,
      lepesek: [
        "Megrajzoljuk az optikai tengelyt, a homorú tükröt, valamint kijelöljük az O, F és G nevezetes pontokat.",
        "A G ponton kívülre berajzoljuk az optikai tengelyre merőleges tárgyat (T).",
        "A tárgy csúcspontjából az optikai tengellyel párhuzamos fénysugarat indítunk, amely a tükörről a fókuszponton (F) át verődik vissza.",
        "A tárgy csúcspontjából a fókuszponton (F) átmenő fénysugarat indítunk, amely a tükörről az optikai tengellyel párhuzamosan verődik vissza.",
        "A két visszavert fénysugár metszéspontjában megrajzoljuk a valódi, fordított állású és kicsinyített képet."
      ]
    },
    {
      cim: "5. Fizikai helyzetfelismerés: Kozmetikai tükör használata",
      tipus: "multi",
      pont: 4,
      szituacio: "Anna egy 20 cm fókusztávolságú homorú kozmetikai tükröt használ sminkeléshez. Arca a tükörtől 12 cm távolságra van. Hogyan látja magát a tükörben, és mi történne, ha 50 cm-re hátralépne a tükörtől?",
      leiras: "Olvasd el figyelmesen a helyzetleírást, és jelöld meg az ÖSSZES igaz állítást!",
      opciok: [
        { szoveg: "12 cm-es távolságból Anna nagyított, egyenes állású képet lát az arcáról.", helyes: true },
        { szoveg: "A 12 cm-ről keletkező kép valódi, ezért egy ernyőn is felfogható lenne.", helyes: false },
        { szoveg: "Ha 50 cm-re hátralép (a görbületi középponton kívülre), fordított állású, kicsinyített képet lát.", helyes: true },
        { szoveg: "Pontosan 20 cm-es távolságból (a fókuszpontból) éles, kétszeresére nagyított képet látna.", helyes: false },
        { szoveg: "12 cm-es távolság esetén a tárgy a fókuszpont és a tükör között helyezkedik el.", helyes: true }
      ]
    },
    {
      cim: "6. Szövegértés és következtetés: A visszapillantó tükör titka",
      tipus: "blanks",
      pont: 3,
      szituacio: "Az autók jobb oldali visszapillantó tükrének alsó sarkában gyakran ez a figyelmeztetés olvasható: „A tükörben látható tárgyak közelebb vannak, mint amilyennek látszanak.” Mivel a tükör domború felületű, nagy területet képes belátni, így csökkenti a holtteret. Ugyanakkor a tárgyakról alkotott képe kisebb, mint a valóságos méretük, amit az agyunk automatikusan úgy értelmez, mintha a mögöttünk haladó autó még messzebb lenne.",
      leiras: "A szöveg és a fizikai ismereteid alapján egészítsd ki a következtetéseket a pontos szavak beírásával!",
      szoveg: "A visszapillantó tükör azért domború, mert így megnöveli a vezető [látómezejét|látóterét]. A tükör által alkotott kép minden esetben [kicsinyített|kisebb], egyenes állású és [látszólagos|virtuális], ezért nem fogható fel ernyőn. Mivel a tárgyak képe a valóságosnál kisebbnek látszik, a sofőr könnyen túl [messzinek|távolinak] becsülheti a mögötte érkező jármű távolságát."
    }
  ]
};