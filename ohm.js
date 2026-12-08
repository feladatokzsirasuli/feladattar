window.FELADAT_ADATOK = {
  cim: "Ohm törvénye",
  feladat_id: "h5p_ohm",
  feladat: "ohm",
  feladatok: [
    {
      cim: "1. Ohm törvényének alapjai",
      tipus: "drag_words",
      pont: 3,
      leiras: "Húzd a megfelelő szavakat a hiányos mondatokba úgy, hogy fizikailag helyes állításokat kapj!",
      szoveg: "Georg Simon Ohm német fizikus fedezte fel az összefüggést az áramerősség és a feszültség között. A törvény kimondja, hogy állandó *hőmérsékleten* egy fogyasztón átfolyó *áramerősség* egyenesen arányos a fogyasztóra kapcsolt *feszültséggel*. Ezt a két mennyiséget elosztva egymással egy állandó értéket kapunk, amelyet a fogyasztó *ellenállásának* nevezünk. Ha egy áramkörben növeljük az ellenállást, miközben a feszültség változatlan marad, akkor az áramerősség *csökkenni* fog.",
      extra: ["teljesítménnyel", "növekedni", "töltéssel", "nyomáson"]
    },
    {
      cim: "2. Mennyiségek, jelek és mértékegységek",
      tipus: "group",
      pont: 3,
      leiras: "Csoportosítsd a felsorolt fizikai fogalmakat, mértékegységeket és képleteket a megfelelő kategóriába!",
      kategoriak: [
        "Elektromos feszültséghez (U) tartozik",
        "Áramerősséghez (I) tartozik",
        "Elektromos ellenálláshoz (R) tartozik"
      ],
      elemek: [
        { szoveg: "Mértékegysége a volt (V)", csoport: 0 },
        { szoveg: "Kiszámítása: I · R", csoport: 0 },
        { szoveg: "Mértékegysége az amper (A)", csoport: 1 },
        { szoveg: "Kiszámítása: U / R", csoport: 1 },
        { szoveg: "Mértékegysége az ohm (Ω)", csoport: 2 },
        { szoveg: "Kiszámítása: U / I", csoport: 2 }
      ]
    },
    {
      cim: "3. Számolási feladatok az áramkörben",
      tipus: "blanks",
      pont: 4,
      leiras: "Végezd el a számításokat a füzetedben, majd írd be a hiányzó mérőszámokat és mértékegységeket!",
      szituacio: "Egy 230 V-os hálózati feszültségre kapcsolt vízforraló fűtőszálának ellenállása 46 Ω. Egy másik kísérletben egy zsebtelepre (4,5 V) kapcsolt izzón 0,3 A erősségű áram folyik át.",
      szoveg: "1. feladat: A vízforraló fűtőszálán átfolyó áramerősség kiszámításához az U / R képletet használjuk. Behelyettesítés után az áramerősség értéke pontosan [5|5,0] [A|amper]. 2. feladat: A zsebtelepre kapcsolt izzó ellenállása az U / I összefüggés alapján [15|15,0] [Ω|ohm]. Ha ezt az izzót egy 9 V-os elemre kötnénk, akkor kétszer akkora, vagyis [0,6|0.6] A áram folyna át rajta."
    },
    {
      cim: "4. Feszültség–áramerősség grafikon elemzése",
      tipus: "multi",
      pont: 4,
      leiras: "Tanulmányozd az alábbi mérési grafikont, amely két különböző fogyasztó (A és B) viselkedését mutatja, majd jelöld meg az ÖSSZES igaz állítást!",
      szituacio: "Egy fizikaórán két különböző ellenálláshuzalt vizsgáltak. A mért feszültség (U) és áramerősség (I) értékeket közös koordináta-rendszerben ábrázolták.",
      svg: "<svg viewBox='0 0 420 260' xmlns='http://w3.org' style='max-width:100%; height:auto; background:#f8fafc; border-radius:8px; border:1px solid #cbd5e1;'><g stroke='#e2e8f0' stroke-width='1'><line x1='60' y1='30' x2='380' y2='30'/><line x1='60' y1='75' x2='380' y2='75'/><line x1='60' y1='120' x2='380' y2='120'/><line x1='60' y1='165' x2='380' y2='165'/><line x1='140' y1='30' x2='140' y2='210'/><line x1='220' y1='30' x2='220' y2='210'/><line x1='300' y1='30' x2='300' y2='210'/><line x1='380' y1='30' x2='380' y2='210'/></g><g stroke='#334155' stroke-width='2'><line x1='60' y1='210' x2='390' y2='210'/><line x1='60' y1='210' x2='60' y2='20'/></g><g font-family='sans-serif' font-size='12' fill='#334155'><text x='365' y='230' font-weight='bold'>I (A)</text><text x='20' y='25' font-weight='bold'>U (V)</text><text x='55' y='228'>0</text><text x='132' y='228'>0,5</text><text x='212' y='228'>1,0</text><text x='292' y='228'>1,5</text><text x='372' y='228'>2,0</text><text x='42' y='170'>3</text><text x='42' y='125'>6</text><text x='42' y='80'>9</text><text x='36' y='35'>12</text></g><line x1='60' y1='210' x2='300' y2='30' stroke='#2563eb' stroke-width='3'/><circle cx='140' cy='150' r='4' fill='#2563eb'/><circle cx='220' cy='90' r='4' fill='#2563eb'/><circle cx='300' cy='30' r='4' fill='#2563eb'/><text x='265' y='25' fill='#2563eb' font-family='sans-serif' font-weight='bold' font-size='13'>A fogyasztó</text><line x1='60' y1='210' x2='380' y2='120' stroke='#dc2626' stroke-width='3'/><circle cx='220' cy='165' r='4' fill='#dc2626'/><circle cx='380' cy='120' r='4' fill='#dc2626'/><text x='315' y='110' fill='#dc2626' font-family='sans-serif' font-weight='bold' font-size='13'>B fogyasztó</text></svg>",
      opciok: [
        { szoveg: "Mindkét fogyasztó követi az Ohm-törvényt, mert a grafikonjuk origóból induló egyenes.", helyes: true },
        { szoveg: "Az A fogyasztó ellenállása pontosan 8 Ω (pl. 12 V / 1,5 A).", helyes: true },
        { szoveg: "A B fogyasztó ellenállása kisebb, mint az A fogyasztóé (3 Ω).", helyes: true },
        { szoveg: "Ha a B fogyasztóra 6 V feszültséget kapcsolunk, akkor 1,0 A áram folyik rajta.", helyes: false },
        { szoveg: "Azonos (pl. 6 V-os) feszültség esetén az A fogyasztón nagyobb áram folyik át, mint a B-n.", helyes: false }
      ]
    },
    {
      cim: "5. Ellenállásmérés menete a gyakorlatban",
      tipus: "order",
      pont: 3,
      leiras: "Rendezd logikai és biztonsági szempontból helyes sorrendbe egy ismeretlen ellenállású izzó vizsgálatának lépéseit!",
      lepesek: [
        "Nyitott kapcsoló mellett összeállítjuk az áramkört: az áramforrást, az izzót és az ampermérőt sorba kapcsoljuk.",
        "A voltmérőt párhuzamosan csatlakoztatjuk a vizsgálandó izzó két kivezetéséhez.",
        "Zárjuk a kapcsolót, majd leolvassuk a feszültségmérő és az áramerősség-mérő műszerek értékeit.",
        "Megszakítjuk az áramkört, majd a mért feszültség és áramerősség hányadosából kiszámítjuk az ellenállást."
      ]
    },
    {
      cim: "6. Hibakeresés a kísérleti kapcsolásban",
      tipus: "hotspot",
      pont: 3,
      leiras: "Kattints a rajzon látható számozott pontokra (1, 2, 3), és válaszolj a hibakereséssel kapcsolatos kérdésekre!",
      svg: "<svg viewBox='0 0 420 250' xmlns='http://w3.org' style='max-width:100%; height:auto; background:#f8fafc; border-radius:8px; border:1px solid #cbd5e1;'><rect x='70' y='50' width='280' height='150' fill='none' stroke='#334155' stroke-width='3'/><rect x='50' y='105' width='40' height='40' fill='#f8fafc'/><line x1='55' y1='118' x2='85' y2='118' stroke='#334155' stroke-width='4'/><line x1='62' y1='132' x2='78' y2='132' stroke='#334155' stroke-width='2'/><text x='20' y='130' font-family='sans-serif' font-size='13' font-weight='bold' fill='#334155'>9 V</text><circle cx='180' cy='50' r='18' fill='#ffffff' stroke='#2563eb' stroke-width='3'/><text x='175' y='55' font-family='sans-serif' font-size='15' font-weight='bold' fill='#2563eb'>V</text><rect x='250' y='38' width='50' height='24' fill='#fef08a' stroke='#334155' stroke-width='2'/><text x='262' y='55' font-family='sans-serif' font-size='12' font-weight='bold' fill='#334155'>18 Ω</text><circle cx='210' cy='200' r='18' fill='#ffffff' stroke='#dc2626' stroke-width='3'/><text x='205' y='205' font-family='sans-serif' font-size='15' font-weight='bold' fill='#dc2626'>A</text><text x='130' y='235' font-family='sans-serif' font-size='12' fill='#475569'>Hibásan összeállított mérőkör</text></svg>",
      pontok: [
        {
          szam: 1,
          x: 43,
          y: 20,
          kerdes: "Mi a hiba a V betűvel jelölt voltmérő bekötésével a felső ágban?",
          opciok: [
            "Sorba van kötve az ellenállással, pedig párhuzamosan kellene kötni.",
            "Párhuzamosan van kötve, pedig sorba kellene kötni.",
            "Nincs hiba, a voltmérő bekötése teljesen szabályos."
          ],
          helyes: "Sorba van kötve az ellenállással, pedig párhuzamosan kellene kötni."
        },
        {
          szam: 2,
          x: 65,
          y: 20,
          kerdes: "Ha kijavítjuk a kapcsolást, mekkora áramerősséget fog mutatni a műszer ezen a 18 Ω-os ellenálláson (9 V feszültségnél)?",
          opciok: [
            "0,5 A-t",
            "2,0 A-t",
            "162 A-t"
          ],
          helyes: "0,5 A-t"
        },
        {
          szam: 3,
          x: 50,
          y: 80,
          kerdes: "Helyesen van-e bekötve az alsó ágban lévő A betűvel jelölt ampermérő?",
          opciok: [
            "Igen, mert a főágban, a fogyasztóval sorba van kötve.",
            "Nem, mert az ellenállással párhuzamosan kellene kötni.",
            "Nem, mert közvetlenül az elem két pólusára kellene kapcsolni."
          ],
          helyes: "Igen, mert a főágban, a fogyasztóval sorba van kötve."
        }
      ]
    }
  ]
};