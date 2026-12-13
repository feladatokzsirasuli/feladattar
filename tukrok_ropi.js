window.FELADAT_ADATOK = {
  cim: "Tükrök",
  feladat_id: "h5p_tukrok_ropi",
  feladat: "tukrok_ropi",
  feladatok: [
    {
      cim: "1. A fény terjedése, hatásai és árnyékjelenségek",
      tipus: "drag_words",
      pont: 5,
      leiras: "Tedd a megfelelő szavakat a szöveg üres helyeire! (Kattints a kiválasztott szóra, majd arra ahelyre, ahová tenni akarod!) Vigyázz, vannak felesleges, zavaró szavak is.",
      szoveg: "A fény átlátszó közegben *egyenes* vonalban terjed. Ezt bizonyítják a nem átlátszó anyagok mögött keletkező *árnyékok* is. Ha egy kiterjedt fényforrás elé átlátszatlan testet teszünk, akkor a teljes árnyék körül *félárnyék* is kialakul. A fény energiát szállít: a növények leveleiben *kémiai* hatást vált ki a fotoszintézis során, míg a napelemekben *elektromos* hatást figyelhetünk meg.",
      extra: ["görbe", "távcső", "szóródás", "mágneses", "hő"]
    },
    {
      cim: "2. Fogyatkozások az égbolton",
      tipus: "multi",
      pont: 4,
      leiras: "Elemezd az alábbi ábrát, és jelöld be az ÖSSZES igaz állítást a Nap- és Holdfogyatkozással kapcsolatban!",
      svg: `<svg viewBox="0 0 600 180" width="100%" style="max-width:600px; background:#0f172a; border-radius:8px; display:block; margin: 10px auto;">
        <circle cx="70" cy="90" r="45" fill="#facc15" />
        <text x="70" y="155" fill="#fde047" font-size="13" text-anchor="middle" font-family="sans-serif">Nap</text>
        <polygon points="70,45 480,75 480,105 70,135" fill="rgba(255,255,255,0.12)" />
        <polygon points="340,78 480,87 480,93 340,102" fill="#020617" />
        <circle cx="340" cy="90" r="12" fill="#94a3b8" />
        <text x="340" y="65" fill="#cbd5e1" font-size="12" text-anchor="middle" font-family="sans-serif">Hold</text>
        <circle cx="480" cy="90" r="24" fill="#38bdf8" />
        <text x="480" y="135" fill="#7dd3fc" font-size="13" text-anchor="middle" font-family="sans-serif">Föld</text>
      </svg>`,
      opciok: [
        { szoveg: "Az ábrán egy teljes napfogyatkozás sematikus rajza látható.", helyes: true },
        { szoveg: "Napfogyatkozás kizárólag telihold idején következhet be.", helyes: false },
        { szoveg: "Holdfogyatkozáskor a Föld kerül a Nap és a Hold közé, így a Hold a Föld árnyékkúpjába lép.", helyes: true },
        { szoveg: "A teljes napfogyatkozás a Föld teljes éjszakai oldaláról egyszerre megfigyelhető.", helyes: false },
        { szoveg: "A jelenségek oka, hogy a fény egyenes vonalban terjed, és az égitestek árnyékot vetnek.", helyes: true }
      ]
    },
    {
      cim: "3. Képek tulajdonságai különböző tükrökben",
      tipus: "group",
      pont: 5,
      leiras: "Csoportosítsd az alábbi állításokat aszerint, hogy melyik tükörtípusra jellemzőek általánosan (a tárgy távolságától függetlenül, vagy a tükör alapvető működéséből adódóan)!",
      kategoriak: ["Síktükör", "Domború tükör", "Homorú tükör"],
      elemek: [
        { szoveg: "Mindig a tárgy méretével megegyező, látszólagos képet alkot.", csoport: 0 },
        { szoveg: "Mindig kicsinyített, egyenes állású, látszólagos képet ad.", csoport: 1 },
        { szoveg: "Képes ernyőn felfogható, valódi képet is alkotni.", csoport: 2 },
        { szoveg: "Kozmetikai vagy fogorvosi tükörként nagyított képet ad a közel lévő tárgyról.", csoport: 2 },
        { szoveg: "Közlekedési tükörként megnöveli a belátható látóteret.", csoport: 1 }
      ]
    },
    {
      cim: "4. Nevezetes sugármenetek a homorú tükörnél",
      tipus: "hotspot",
      pont: 6,
      leiras: "Kattints a homorú tükör ábráján megjelölt pontokra, és válaszd ki a megfelelő fizikai fogalmat vagy sugármenetet!",
      svg: `<svg viewBox="0 0 500 260" width="100%" style="max-width:500px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; display:block; margin: 10px auto;">
        <line x1="20" y1="130" x2="480" y2="130" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6,4" />
        <path d="M 380 30 Q 430 130 380 230" fill="none" stroke="#0284c7" stroke-width="4" />
        <line x1="385" y1="35" x2="395" y2="28" stroke="#0284c7" stroke-width="1.5" />
        <line x1="395" y1="70" x2="405" y2="63" stroke="#0284c7" stroke-width="1.5" />
        <line x1="402" y1="110" x2="412" y2="103" stroke="#0284c7" stroke-width="1.5" />
        <line x1="402" y1="150" x2="412" y2="143" stroke="#0284c7" stroke-width="1.5" />
        <line x1="395" y1="190" x2="405" y2="183" stroke="#0284c7" stroke-width="1.5" />
        <line x1="385" y1="225" x2="395" y2="218" stroke="#0284c7" stroke-width="1.5" />
        <line x1="80" y1="70" x2="396" y2="70" stroke="#ef4444" stroke-width="2" />
        <line x1="396" y1="70" x2="220" y2="185" stroke="#ef4444" stroke-width="2" />
        <circle cx="205" cy="130" r="4" fill="#0f172a" />
        <circle cx="305" cy="130" r="4" fill="#0f172a" />
        <circle cx="405" cy="130" r="4" fill="#0f172a" />
      </svg>`,
      pontok: [
        {
          szam: 1,
          x: 41,
          y: 50,
          kerdes: "Mi a neve ennek a pontnak (G), amely a gömbfelület középpontja?",
          opciok: ["Görbületi középpont", "Fókuszpont", "Optikai középpont"],
          helyes: "Görbületi középpont"
        },
        {
          szam: 2,
          x: 61,
          y: 50,
          kerdes: "Mi a neve ennek a pontnak (F), ahol az optikai tengellyel párhuzamos fénysugarak visszaverődés után metszik egymást?",
          opciok: ["Fókuszpont (gyújtópont)", "Tükörpólus", "Látszólagos képpont"],
          helyes: "Fókuszpont (gyújtópont)"
        },
        {
          szam: 3,
          x: 50,
          y: 27,
          kerdes: "Hogyan halad tovább ez az optikai tengellyel párhuzamosan beeső fénysugár a visszaverődés után?",
          opciok: ["Áthalad a fókuszponton (F)", "Önmagába verődik vissza", "Párhuzamosan halad tovább"],
          helyes: "Áthalad a fókuszponton (F)"
        }
      ]
    },
    {
     cim: "5. Síktükör működése",
  tipus: "blanks",
  pont: 6,
  leiras: "Olvasd el a leírást a síktükör képalkotásáról és a periszkópról, majd írd be a hiányzó fizikai szakkifejezéseket vagy számértékeket!",
  szituacio: "Egy fürdőszobai síktükör előtt állva megfigyeljük a tükörképünket, majd egy házilag barkácsolt periszkóppal egy magas fal mögé lesünk be.",
  svg: <svg viewBox="0 0 360 220" width="100%" style="max-width:360px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; display:block; margin: 10px auto;">
  <!-- Periszkóp cső falai (Z-alakú) -->
  <polyline points="80,20 200,20 200,140 260,140" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round" />
  <polyline points="80,80 140,80 140,200 260,200" fill="none" stroke="#475569" stroke-width="4" stroke-linejoin="round" />

  <!-- Felső 45°-os tükör (fényes kék felület + sötét hátlap) -->
  <line x1="145" y1="25" x2="195" y2="75" stroke="#0284c7" stroke-width="4" stroke-linecap="round" />
  <line x1="148" y1="22" x2="198" y2="72" stroke="#1e293b" stroke-width="2" />

  <!-- Alsó 45°-os tükör (fényes kék felület + sötét hátlap) -->
  <line x1="145" y1="145" x2="195" y2="195" stroke="#0284c7" stroke-width="4" stroke-linecap="round" />
  <line x1="142" y1="148" x2="192" y2="198" stroke="#1e293b" stroke-width="2" />

  <!-- Fénysugár útja (pontos visszaverődés (170,50) és (170,170) pontokban) -->
  <polyline points="40,50 170,50 170,170 265,170" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linejoin="round" />

  <!-- Irányjelző nyilak a fénysugáron -->
  <polygon points="100,45 112,50 100,55" fill="#ef4444" />
  <polygon points="165,105 170,117 175,105" fill="#ef4444" />
  <polygon points="225,165 237,170 225,175" fill="#ef4444" />

  <!-- Megfigyelő szeme -->
  <path d="M 275 170 Q 288 158 300 170 Q 288 182 275 170 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
  <circle cx="284" cy="170" r="4" fill="#0f172a" />
  </svg>,
 szoveg: "Ha a fürdőszobai síktükörtől 1,5 méterre állunk, akkor a tükörképünk a tükör mögött pontosan [1,5|1.5] méter távolságra látszik, és a képtávolság mindig megegyezik a [tárgytávolsággal]. Mivel a fénysugarak nem valóban metszik egymást, csak a meghosszabbításuk, a kép ernyőn nem fogható fel, ezért [látszólagos|virtuális] képnek nevezzük. A tükörben látott kép nagysága [ugyanakkora], mint a tükör előtt álló ember nagysága. A fal mögé leséshez használt [periszkóp] csövébe két egymással [párhuzamos] helyzetű síktükröt építenek be, amelyek a cső tengelyével 45 fokos szöget zárnak be, így a fény kétszeri visszaverődés után jut a szemünkbe."
},
    {
      cim: "6. Képalkotás szerkesztése lépésről lépésre (Kompetencia)",
      tipus: "order",
      pont: 4,
      leiras: "Egy gyertyát a homorú tükör görbületi középpontján kívülre helyezünk. Tedd helyes logikai sorrendbe a kép szerkesztésének és értelmezésének lépéseit!",
      lepesek: [
        "Megrajzoljuk az optikai tengelyt, a homorú tükröt, valamint bejelöljük a fókuszpontot (F) és a kétszeres távolságra lévő görbületi középpontot (G).",
        "A gyertya lángjának csúcsából indítunk egy optikai tengellyel párhuzamos sugarat, amely visszaverődés után a fókuszponton halad át.",
        "Ugyanebből a pontból indítunk egy második, a fókuszponton áthaladó sugarat, amely a tükörről az optikai tengellyel párhuzamosan verődik vissza.",
        "A két visszavert sugár valódi metszéspontjában megkapjuk a gyertya lángjának fordított állású, kicsinyített, valódi képét."
      ]
    }
  ]
};
