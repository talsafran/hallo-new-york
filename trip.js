// Everything you might want to edit lives here. Text is always [English, German].
const TRIP = {
  start: [2027, 9, 7],
  end: [2027, 9, 20],
  title: ["The Daudes in New York", "Die Daudes in New York"],
  sub: ["September 7–20, 2027. One big city, a lot of waterfalls, even more Riesling.",
        "7.–20. September 2027. Eine große Stadt, viele Wasserfälle und noch mehr Riesling."],
  // letter, name, color (couples share one)
  riders: [["C","Celia","--red"],["T","Tal","--red"],["W","Wilhelm","--blue"],["A","Angelika","--blue"],["V","Valerie","--green"],["A","Alicia","--purple"],["B",["Ben (maybe!)","Ben (vielleicht!)"],"--purple"]],
  introTitle: ["Thirteen nights, four stops", "Dreizehn Nächte, vier Stationen"],
  intro: ["This is the rough plan, and everything can still change. Tap the heart on anything you'd love to do, then send us your list from the bottom of the page.",
          "Das ist der grobe Plan, alles kann sich noch ändern. Tippt auf das Herz bei allem, worauf ihr Lust habt, und schickt uns unten auf der Seite eure Liste."],
  days: [
    [1,["Tue 7","Di 7."],["Land in New York","Ankunft in New York"]],
    [1,["Wed 8","Mi 8."],["City","Stadt"]],
    [1,["Thu 9","Do 9."],["City","Stadt"]],
    [2,["Fri 10","Fr 10."],["Up the Hudson, short hike","Den Hudson hinauf, kleine Wanderung"]],
    [2,["Sat 11","Sa 11."],["Wedding party","Hochzeits&shy;feier"]],
    [2,["Sun 12","So 12."],["Bear Mountain (optional)","Bear Mountain (optional)"]],
    [3,["Mon 13","Mo 13."],["To the Finger Lakes","Zu den Finger Lakes"]],
    [3,["Tue 14","Di 14."],["Gorges","Schluchten"]],
    [3,["Wed 15","Mi 15."],["Wineries","Weingüter"]],
    [4,["Thu 16","Do 16."],["To the Catskills","In die Catskills"]],
    [4,["Fri 17","Fr 17."],["Hike","Wandern"]],
    [4,["Sat 18","Sa 18."],["Mushrooms","Pilze"]],
    [4,["Sun 19","So 19."],["Farms, last dinner","Höfe, letztes Abend&shy;essen"]],
    [4,["Mon 20","Mo 20."],["Fly home","Rückflug"]]
  ],
  stops: [
    { id:"city", color:"--red", img:"skyline", alt:["Lower Manhattan at dusk, seen across the East River","Lower Manhattan in der Abenddämmerung, vom anderen Ufer des East River"],
      name:["New York City","New York City"], when:["September 7–10, 3 nights","7.–10. September, 3 Nächte"],
      lead:["The greatest hits, on foot, with something to eat every two hours.",
            "Die größten Hits, zu Fuß, und alle zwei Stunden gibt es etwas zu essen."],
      plan:[
        [["Tuesday","Dienstag"],["Arrive and stroll","Ankommen und bummeln"],["Drop the bags, walk through Greenwich Village, eat a slice of pizza, fight the jet lag until nine.","Koffer abstellen, durch Greenwich Village spazieren, ein Stück Pizza essen und den Jetlag bis neun Uhr besiegen."]],
        [["Wednesday","Mittwoch"],["Park and museum","Park und Museum"],["Central Park in the morning, then one big museum. You choose which.","Vormittags Central Park, danach ein großes Museum. Ihr entscheidet, welches."]],
        [["Thursday","Donnerstag"],["Downtown and the bridge","Downtown und die Brücke"],["Lower East Side, Chinatown, then over the Brooklyn Bridge for the evening skyline.","Lower East Side, Chinatown und abends über die Brooklyn Bridge zur Skyline."]]
      ],
      cards:[
        ["park",["Central Park","Central Park"],["Bow Bridge, rowing boats and a bench in the shade.","Bow Bridge, Ruderboote und eine Bank im Schatten."]],
        ["whale",["Natural History Museum","Naturkundemuseum"],["Dinosaurs, and a blue whale hanging from the ceiling.","Dinosaurier und ein Blauwal an der Decke."]],
        ["moma",["MoMA","MoMA"],["Home of Van Gogh's Starry Night.","Hier hängt van Goghs Sternennacht."]],
        ["gugg",["Guggenheim","Guggenheim"],["Frank Lloyd Wright's great white spiral.","Die große weiße Spirale von Frank Lloyd Wright."]],
        ["bridge",["Brooklyn Bridge","Brooklyn Bridge"],["About half an hour on foot, designed by a German: John Roebling.","Etwa eine halbe Stunde zu Fuß, entworfen von einem Deutschen: Johann August Röbling."]],
        ["arch",["Washington Square","Washington Square"],["The old NYU stomping ground. Expect stories.","Das alte NYU-Revier. Macht euch auf Geschichten gefasst."]],
        ["village",["Greenwich Village","Greenwich Village"],["Crooked streets, brick houses, good bars.","Krumme Straßen, Backsteinhäuser, gute Bars."]],
        ["les",["Lower East Side","Lower East Side"],["Fire escapes and a lot of immigrant history.","Feuerleitern und viel Einwanderungsgeschichte."]],
        ["chinatown",["Chinatown","Chinatown"],["Mott Street after dark, and very hungry.","Mott Street am Abend, mit großem Hunger."]]
      ],
      extra:{ title:["Maybe a Broadway show?","Vielleicht eine Broadway-Show?"],
        lead:["One evening in a red velvet seat, if you feel like it. Wednesday would fit well. Tap the heart on your favorite and we'll look for tickets.",
              "Ein Abend im roten Samtsessel, wenn ihr Lust habt. Der Mittwoch würde gut passen. Tippt auf das Herz bei eurem Favoriten, und wir schauen nach Karten."],
        cards:[
          ["bill-lionking",["The Lion King","Der König der Löwen"],["The big classic, with giant puppets and songs by Elton John. Easy to follow, even in English.","Der große Klassiker, mit riesigen Tierfiguren und Musik von Elton John. Auch auf Englisch leicht zu verstehen."],"https://www.youtube.com/watch?v=PApM8iQndTM"],
          ["bill-wicked",["Wicked","Wicked"],["The witches of Oz, before Dorothy showed up.","Die Hexen von Oz, bevor Dorothy auftauchte."],"https://www.youtube.com/watch?v=892WcfyW7Yw"],
          ["bill-chicago",["Chicago","Chicago"],["Jazz, murder and very good dancing.","Jazz, Mord und großartiger Tanz."],"https://www.youtube.com/watch?v=jfVloQwuO0I"],
          ["bill-hamilton",["Hamilton","Hamilton"],["American history as hip-hop. Brilliant, but the English is very fast.","Amerikanische Geschichte als Hip-Hop. Genial, aber das Englisch ist sehr schnell."],"https://www.youtube.com/watch?v=49Sn-6gPnwM"]
        ],
        small:["These covers were drawn just for this page. At the theater you get the real Playbill, free.","Diese Hefte sind extra für diese Seite gezeichnet. Das echte Playbill gibt es im Theater, gratis."],
        note:["All four are playing now. We'll check the September 2027 dates before we book.","Alle vier laufen zurzeit. Vor dem Buchen prüfen wir die Termine für September 2027."]}
    },
    { id:"hudson", color:"--blue", img:"harrimanlake", alt:["A lake in Harriman State Park in autumn colors","Ein See im Harriman State Park in Herbstfarben"],
      name:["Hudson Valley","Hudson Valley"], when:["September 10–12 or 13, 2–3 nights","10.–12. oder 13. September, 2–3 Nächte"],
      lead:["About an hour north of Manhattan the skyscrapers stop and the cliffs begin. We stay in Rockland County, and on Saturday we party.",
            "Etwa eine Stunde nördlich von Manhattan enden die Wolkenkratzer und die Felsen beginnen. Wir wohnen in Rockland County, und am Samstag wird gefeiert."],
      plan:[
        [["Friday","Freitag"],["A short hike","Eine kleine Wanderung"],["An easy trail with a proper Hudson view, without a whole day of climbing.","Ein leichter Weg mit echtem Hudson-Blick, ohne den ganzen Tag zu klettern."]],
        [["Saturday","Samstag"],["Wedding party in Tenafly","Hochzeitsfeier in Tenafly"],["The big night. Nothing else on the schedule.","Der große Abend. Sonst steht nichts auf dem Programm."]],
        [["Sunday, optional","Sonntag, optional"],["Harriman and Bear Mountain","Harriman und Bear Mountain"],["A bonus night here for lakes, forest and the big view. Or we go straight to the Finger Lakes.","Eine Extranacht für Seen, Wald und die große Aussicht. Oder wir fahren direkt zu den Finger Lakes."]]
      ],
      feature:{ img:"house", alt:["A large suburban house with flower beds, a patio and a wide green lawn","Ein großes Vorstadthaus mit Blumenbeeten, Terrasse und weitem grünem Rasen"],
        when:["Saturday, September 11","Samstag, 11. September"],
        name:["We're going to a wedding party!","Wir gehen auf eine Hochzeitsfeier!"],
        text:["A wedding celebration in Tenafly, New Jersey, at a friend's house. \"House\" is an understatement: you're about to see how big American homes can get.",
              "Eine Hochzeitsfeier in Tenafly, New Jersey, im Haus eines Freundes. \"Haus\" ist untertrieben: Ihr werdet sehen, wie groß man in Amerika wohnen kann."],
        tip:["Pack something elegant.","Packt etwas Elegantes ein."],
        small:["Photo for the mood. The real place will be a surprise.","Foto nur zur Einstimmung. Das echte Haus bleibt eine Überraschung."]},
      cards:[
        ["kanawauke",["Harriman State Park","Harriman State Park"],["Dozens of lakes and forest trails. The full color comes in October.","Dutzende Seen und Waldwege. Die volle Farbenpracht kommt im Oktober."]],
        ["bearfall",["Bear Mountain","Bear Mountain"],["Hills as far as you can see, and the Appalachian Trail runs right over the top.","Hügel bis zum Horizont, und der Appalachian Trail führt direkt über den Gipfel."]],
        ["bakery",["Rockland Bakery!!!","Rockland Bakery!!!"],["Put on gloves, grab a paper bag and pick your bagels in the bakery itself, hot off the conveyor belt.","Handschuhe an, Papiertüte schnappen und die Bagels direkt in der Backstube holen, heiß vom Förderband."],"https://www.youtube.com/watch?v=b3LDjV6lCP8"]
      ]},
    { id:"lakes", color:"--green", img:"vineyard", alt:["Sunrise over a vineyard in the Finger Lakes","Sonnenaufgang über einem Weinberg in den Finger Lakes"],
      name:["Finger Lakes","Finger Lakes"], when:["September 12 or 13–16, 3–4 nights","12. oder 13.–16. September, 3–4 Nächte"],
      lead:["Long, deep lakes with vines on the slopes, and Ithaca, a small university town full of waterfalls. It's about a four-hour drive, and the wine is waiting.",
            "Lange, tiefe Seen mit Reben an den Hängen, und dazu Ithaca, eine kleine Unistadt voller Wasserfälle. Die Fahrt dauert etwa vier Stunden, und der Wein wartet schon."],
      plan:[
        [["A gorge day","Ein Schluchtentag"],["Ithaca on foot","Ithaca zu Fuß"],["Taughannock and Buttermilk Falls, then a wander around Cornell above Cayuga Lake.","Taughannock und Buttermilk Falls, danach ein Spaziergang über den Cornell-Campus hoch über dem Cayuga Lake."]],
        [["A wine day","Ein Weintag"],["Seneca and Keuka Lake","Seneca und Keuka Lake"],["Two or three tastings and a long lunch. We'll sort out who drives.","Zwei bis drei Verkostungen und ein langes Mittagessen. Wer fährt, klären wir noch."]],
        [["A slow day","Ein gemütlicher Tag"],["Watkins Glen and farms","Watkins Glen und Höfe"],["The famous gorge early, before the crowds. Farm stands and cheese after.","Früh in die berühmte Schlucht, bevor es voll wird. Danach Hofläden und Käse."]]
      ],
      cards:[
        ["watkins",["Watkins Glen","Watkins Glen"],["A stone path along, over and behind the waterfalls. Lots of steps, all worth it.","Ein Steinweg an den Wasserfällen entlang, darüber und dahinter. Viele Stufen, jede lohnt sich."]],
        ["taughannock",["Taughannock Falls","Taughannock Falls"],["65 meters, taller than Niagara, and an easy walk in.","65 Meter, höher als die Niagarafälle, und leicht zu erreichen."]],
        ["riesling",["Riesling tasting","Riesling-Verkostung"],["The grape you know from home, with an American accent. Our favorite candidates are just below.","Die Traube kennt ihr von zu Hause, hier mit amerikanischem Akzent. Unsere Kandidaten stehen gleich hier unten."]],
        ["buttermilk",["Buttermilk Falls","Buttermilk Falls"],["Layered rock and forest, right at the edge of Ithaca.","Geschichteter Fels und Wald, direkt am Rand von Ithaca."]],
        ["cornell",["Cornell University","Cornell University"],["A campus on a hill, with gorges running through it.","Ein Campus auf dem Hügel, durchzogen von Schluchten."]]
      ],
      more:[["market",["Ithaca Farmers Market","Bauernmarkt in Ithaca"],["Right on the water, but only on weekends.","Direkt am Wasser, aber nur am Wochenende."]],
            ["watkinsbridge",["Gorge trails","Schluchtenwege"],["Old stone bridges, moss and cool air.","Alte Steinbrücken, Moos und kühle Luft."]]],
      note:["The Ithaca Farmers Market usually runs Saturday and Sunday. To catch it, we'd skip the Hudson bonus night and leave early on Sunday the 12th.",
            "Der Bauernmarkt in Ithaca ist normalerweise samstags und sonntags. Wenn wir hinwollen, lassen wir die Extranacht am Hudson weg und fahren am Sonntag, dem 12., früh los."],
      // Wineries: id, name, lake, text, website
      wine:{ alt:["A cold glass of white wine, misted with condensation","Ein kaltes, beschlagenes Glas Weißwein"],
        about:["For the wine nerds","Für die Weinkenner"],
        intro:["This is Riesling country. The region made its name with it, from bone-dry to dessert-sweet: lime, green apple, wet stone and plenty of acidity.",
               "Hier ist Riesling-Land. Damit hat sich die Region ihren Namen gemacht, von knochentrocken bis edelsüß: Limette, grüner Apfel, nasser Stein und viel Säure."],
        facts:[
          [["Grapes","Rebsorten"],["Riesling comes first. For red, look for Cabernet Franc. There's also Gewürztraminer, Chardonnay and good sparkling wine.","Riesling steht an erster Stelle. Beim Rotwein ist es Cabernet Franc. Dazu kommen Gewürztraminer, Chardonnay und guter Schaumwein."]],
          [["Climate","Klima"],["Cool and continental, with serious winters. The cool nights keep the wines fresh and light on their feet.","Kühl und kontinental, mit richtigen Wintern. Die kühlen Nächte halten die Weine frisch und schlank."]],
          [["The lakes","Die Seen"],["The secret weapon. Seneca Lake is almost 190 meters deep and hardly ever freezes. It stores the summer heat, softens the frost and stretches the autumn.","Die Geheimwaffe. Der Seneca Lake ist fast 190 Meter tief und friert so gut wie nie zu. Er speichert die Sommerwärme, mildert den Frost und verlängert den Herbst."]],
          [["Elevation","Höhenlage"],["Seneca Lake sits at 136 meters, and some vineyards climb to around 300. On the slopes, cold air slides down and away from the vines.","Der Seneca Lake liegt auf 136 Metern, manche Weinberge reichen bis etwa 300 Meter hinauf. An den Hängen fließt die Kaltluft nach unten ab, weg von den Reben."]],
          [["Terroir","Terroir"],["Glaciers carved the lakes and left a patchwork of gravel, sand and clay over Devonian shale and limestone. The slate of the Mosel dates from the same period.","Gletscher haben die Seen ausgeschürft und ein Mosaik aus Kies, Sand und Ton hinterlassen, über Schiefer und Kalkstein aus dem Devon. Aus derselben Zeit stammt der Moselschiefer."]],
          [["In September","Im September"],["Harvest is just getting going. The Riesling is usually still on the vine, so you can see it before you drink it.","Die Lese geht gerade los. Der Riesling hängt meist noch am Stock, ihr könnt ihn also erst anschauen und dann trinken."]]
        ],
        title:["Where we could taste","Wo wir probieren könnten"],
        lead:["Five ideas for the wine day. We'd pick two or three on the same lake, so there's time for lunch. Tap the hearts on your favorites.",
              "Fünf Ideen für den Weintag. Wir nehmen zwei oder drei am selben See, damit Zeit fürs Mittagessen bleibt. Tippt auf die Herzen bei euren Favoriten."],
        list:[
          ["wine-wiemer",["Hermann J. Wiemer","Hermann J. Wiemer"],["Seneca Lake","Seneca Lake"],["Founded in 1979 by a winemaker from the Mosel, and famous for its dry Riesling.","1979 von einem Winzer von der Mosel gegründet und berühmt für trockenen Riesling."],"https://www.wiemer.com/"],
          ["wine-wagner",["Wagner Vineyards","Wagner Vineyards"],["Seneca Lake","Seneca Lake"],["Wine plus lunch: the Ginny Lee Café looks right out over the lake.","Wein und Mittagessen: Das Ginny Lee Café hat einen herrlichen Blick auf den See."],"https://www.wagnervineyards.com/"],
          ["wine-ravines",["Ravines Wine Cellars","Ravines Wine Cellars"],["Seneca Lake","Seneca Lake"],["A small family winery with bone-dry Riesling, at the north end of the lake.","Ein kleines Familienweingut mit knochentrockenem Riesling, am Nordende des Sees."],"https://ravineswine.com/"],
          ["wine-frank",["Dr. Konstantin Frank","Dr. Konstantin Frank"],["Keuka Lake","Keuka Lake"],["The pioneer: here since 1958, still in the family, high above the water.","Der Pionier: seit 1958 hier, bis heute in Familienhand, hoch über dem Wasser."],"https://www.drfrankwines.com/"],
          ["wine-weis",["Weis Vineyards","Weis Vineyards"],["Keuka Lake","Keuka Lake"],["Hans Peter Weis grew up at his family's winery in Zell on the Mosel. You can probably order in German.","Hans Peter Weis ist im Weingut seiner Familie in Zell an der Mosel aufgewachsen. Bestellen geht also vermutlich auch auf Deutsch."],"https://www.weisvineyards.com/"]
        ]}},
    { id:"catskills", color:"--purple", img:"woodstockview", alt:["Overlook Mountain seen from Woodstock in early fall","Overlook Mountain, von Woodstock aus gesehen, im Frühherbst"],
      name:["Catskills","Catskills"], when:["September 16–20, 4 nights","16.–20. September, 4 Nächte"],
      lead:["Round green mountains, clear streams, excellent dinners. A soft landing before the flight home.",
            "Runde grüne Berge, klare Bäche, hervorragende Abendessen. Ein sanfter Ausklang vor dem Rückflug."],
      plan:[
        [["A mountain day","Ein Bergtag"],["Kaaterskill or Overlook","Kaaterskill oder Overlook"],["A two-tier waterfall, or a fire tower with a view for days.","Ein zweistufiger Wasserfall oder ein Feuerwachturm mit endloser Aussicht."]],
        [["A mushroom day","Ein Pilztag"],["Into the woods with a guide","Mit Guide in den Wald"],["September is mushroom season. Catskill Fungi leads walks here, and we'll ask about dates.","Im September ist Pilzsaison. Catskill Fungi bietet hier Führungen an, wir fragen nach Terminen."]],
        [["Monday","Montag"],["One last breakfast","Ein letztes Frühstück"],["Pancakes, then about three hours to the airport. Then you miss us immediately.","Pancakes, dann etwa drei Stunden zum Flughafen. Und dann vermisst ihr uns sofort."]]
      ],
      cards:[
        ["wittenberg",["Wittenberg Mountain","Wittenberg Mountain"],["Yes, really. A tough hike with a view over the Ashokan Reservoir.","Ja, wirklich. Eine anspruchsvolle Tour mit Blick auf den Ashokan-Stausee."]],
        ["kaaterskill",["Kaaterskill Falls","Kaaterskill Falls"],["Painters have been coming here for 200 years.","Seit 200 Jahren kommen Maler hierher."]],
        ["overlook",["Overlook Mountain","Overlook Mountain"],["A hotel ruin, then a fire tower.","Erst eine Hotelruine, dann ein Feuerwachturm."]],
        ["diner",["Phoenicia Diner","Phoenicia Diner"],["A classic roadside diner with mountains out back. Breakfast is mandatory.","Ein klassisches Diner an der Landstraße, mit Bergen dahinter. Frühstück ist Pflicht."]],
        ["chanterelle",["Mushroom walk","Pilzwanderung"],["Which ones do you recognize? This one is easy.","Welche erkennt ihr? Der hier ist leicht."]],
        ["hen",["Hen of the woods","Klapperschwamm"],["Found at the foot of old oaks in autumn.","Wächst im Herbst am Fuß alter Eichen."]],
        ["chicken",["Chicken of the woods","Schwefelporling"],["Bright orange, and hard to miss.","Leuchtend orange und kaum zu übersehen."]],
        ["woodstock",["Woodstock","Woodstock"],["Galleries, record shops and old hippies.","Galerien, Plattenläden und alte Hippies."]],
        ["creek",["Esopus Creek","Esopus Creek"],["The tubing river in Phoenicia. For the brave.","Der Tubing-Fluss in Phoenicia. Für Mutige."]]
      ]}
  ],
  eatTitle:["What we're going to eat","Was wir alles essen werden"],
  eat:["The most important part of the plan. Hearts count double here.","Der wichtigste Teil des Plans. Herzen zählen hier doppelt."],
  food:[
    ["pastrami",["Pastrami at Katz's","Pastrami bei Katz's"],["Hand-cut, on rye, bigger than your head. Share one.","Von Hand geschnitten, auf Roggenbrot, größer als euer Kopf. Lieber teilen."]],
    ["bagel",["Bagels and lox","Bagels mit Lachs"],["Russ & Daughters, for the full Jewish breakfast.","Russ & Daughters, für das volle jüdische Frühstück."]],
    ["pizza",["A slice at Joe's","Ein Stück Pizza bei Joe's"],["Fold it. No knife and fork.","Falten. Kein Messer, keine Gabel."]],
    ["dumplings",["Soup dumplings","Suppen-Dumplings"],["Chinatown. Careful, they're hot inside.","Chinatown. Vorsicht, innen heiß."]],
    ["knish",["Knishes at Yonah Schimmel","Knishes bei Yonah Schimmel"],["Potato in pastry, on Houston Street since 1910.","Kartoffel im Teig, seit 1910 in der Houston Street."]],
    ["katz",["The Katz's neon sign","Die Leuchtreklame von Katz's"],["Yes, the one from When Harry Met Sally.","Ja, das aus Harry und Sally."]],
    ["donuts",["Apple cider donuts","Apple-Cider-Donuts"],["From a farm stand upstate, ideally still warm.","Vom Hofladen auf dem Land, am besten noch warm."]]
  ],
  foodNote:["For the big dinner in the Catskills, Peekamoose is at the top of our list.",
            "Für das große Abendessen in den Catskills steht Peekamoose ganz oben auf unserer Liste."],
  wishTitle:["Your wish list","Eure Wunschliste"],
  wishEmpty:["Nothing here yet. Scroll back up and tap a few hearts.","Noch nichts dabei. Scrollt nach oben und verteilt ein paar Herzen."],
  wishHave:["Send this to us and we'll build the days around it.","Schickt uns die Liste, dann bauen wir die Tage drumherum."],
  send:["Send my list","Meine Liste schicken"], copied:["Copied. Now paste it into a message to us.","Kopiert. Jetzt in eine Nachricht an uns einfügen."],
  copyFail:["Couldn't copy. A screenshot works too.","Kopieren hat nicht geklappt. Ein Screenshot geht auch."],
  wishMsg:["My New York wish list:","Meine New-York-Wunschliste:"],
  // The maps (img/map-state.svg and img/map-route.svg, drawn by tools/map.py). Times are rough, without traffic.
  mapTitle:["The whole route","Die ganze Route"],
  mapLead:["One big loop through New York State: city, river, lakes, mountains. Driving times are approximate, without traffic or snack stops. The lines are simplified, like on a subway map.",
           "Eine große Runde durch den Bundesstaat New York: Stadt, Fluss, Seen, Berge. Die Fahrzeiten sind ungefähre Werte, ohne Stau und Snackpausen. Die Linien sind vereinfacht, wie auf einem U-Bahn-Plan."],
  mapState:["New York State","Bundesstaat New York"],
  mapAlt:[["Map of New York State with a box around our route","Karte des Bundesstaats New York mit einem Rahmen um unsere Route"],
          ["Close-up of our route with mountains, lakes and highlights","Nahansicht unserer Route mit Bergen, Seen und Höhepunkten"]],
  mapNext:["Next stop: ","Nächster Stopp: "], mapHome:["To the airport","Zum Flughafen"],
  // One per stop: position [lat, lng], town, then the drive from here to the next stop
  route:[
    { at:[40.7308,-73.9973], town:["Manhattan","Manhattan"], time:["about 1 hour","etwa 1 Stunde"], far:["28 miles","45 km"] },
    { at:[41.0907,-73.9179], town:["Rockland County","Rockland County"], time:["about 4 to 4½ hours","etwa 4 bis 4½ Stunden"], far:["210 miles","335 km"],
      side:["The wedding party in Tenafly is about 25 minutes away.","Die Hochzeitsfeier in Tenafly ist etwa 25 Minuten entfernt."] },
    { at:[42.4396,-76.4966], town:["around Ithaca","rund um Ithaca"], time:["about 3 to 3½ hours","etwa 3 bis 3½ Stunden"], far:["140 miles","220 km"] },
    { at:[42.0840,-74.3130], town:["around Phoenicia","rund um Phoenicia"], time:["about 3 hours","etwa 3 Stunden"], far:["120 miles","195 km"] }
  ],
  mapEnd:["Fly home, September 20","Rückflug, 20. September"],
  // Highlights on the close-up: position, symbol, name, side the name goes on
  spots:[
    [[42.750,-76.905],"🍇",["Riesling country","Riesling-Land"],"r"],
    [[42.376,-76.873],"🏞️",["Watkins Glen","Watkins Glen"],"b"],
    [[42.610,-76.620],"💦",["Taughannock Falls","Taughannock Falls"],"r"],
    [[42.193,-74.063],"💦",["Kaaterskill Falls","Kaaterskill Falls"],"r"],
    [[42.030,-74.090],"🎸",["Woodstock","Woodstock"],"r"],
    [[41.950,-74.600],"🍄",["Mushrooms","Pilze"],"l"],
    [[41.340,-74.460],"🥾",["Harriman and Bear Mountain","Harriman und Bear Mountain"],"l"],
    [[40.925,-73.850],"🥂",["Wedding party","Hochzeitsfeier"],"r"]
  ],
  knowTitle:["Before you pack","Vor dem Packen"],
  know:[
    [["ESTA","ESTA"],["German passport holders normally need one before flying. Apply only on the official site, <a href='https://esta.cbp.dhs.gov'>esta.cbp.dhs.gov</a>, because lookalike sites charge extra.","Mit deutschem Pass braucht man vor dem Flug normalerweise ein ESTA. Bitte nur auf der offiziellen Seite beantragen, <a href='https://esta.cbp.dhs.gov'>esta.cbp.dhs.gov</a>, denn ähnlich aussehende Seiten kosten extra."]],
    [["Weather","Wetter"],["Often warm in the city, around 25°C. Mountain evenings can be cool, so bring a sweater and a rain jacket.","In der Stadt oft warm, um die 25 °C. Abends in den Bergen kann es kühl werden, also Pullover und Regenjacke mitnehmen."]],
    [["Shoes","Schuhe"],["Comfortable ones for the city, proper hiking shoes for the gorges, and a nice pair for the party.","Bequeme für die Stadt, richtige Wanderschuhe für die Schluchten und ein schönes Paar für die Feier."]],
    [["Plugs","Stecker"],["You'll need type A/B adapters. Phone chargers are fine on 120 volts, most hair dryers are not.","Ihr braucht Adapter für Typ A/B. Ladegeräte vertragen 120 Volt, die meisten Föhne nicht."]]
  ],
  // Our own photos: the picture pile in the footer, top photo first
  usTitle:["We're so excited to share New York with you!","Wir freuen uns riesig, euch unser New York zu zeigen!"],
  usHint:["Swipe or tap to sift through the pile.","Wischt oder tippt euch durch den Stapel."],
  enlarge:["Enlarge","Vergrößern"],
  us:[
    ["us/skyline",["The skyline and us","Die Skyline und wir"]],
    ["us/llama",["Making new friends","Neue Freunde gefunden"]],
    ["us/binoculars",["Can we see you yet?","Seid ihr schon zu sehen?"]],
    ["us/motek",["Us at Motek","Wir vor dem Motek"]],
    ["us/bite",["Lunch on a park bench","Mittagspause auf der Parkbank"]],
    ["us/empire",["Off we go!","Los geht's!"]],
    ["us/woods",["Into the woods","Ab in den Wald"]],
    ["us/selfie",["Times Square selfie","Selfie am Times Square"]],
    ["us/dog",["A walk with the dog","Gassi gehen"]],
    ["us/knishery",["Knish time at Yonah Schimmel","Knish-Zeit bei Yonah Schimmel"]],
    ["us/sun",["A little sunshine","Ein bisschen Sonne"]],
    ["us/slices",["Two slices, please","Zwei Stück Pizza, bitte"]],
    ["us/lake",["Lake, mountains, fresh air","See, Berge, frische Luft"]],
    ["us/night",["42nd Street at night","Nachts auf der 42nd Street"]],
    ["us/diner",["Breakfast at the Phoenicia Diner","Frühstück im Phoenicia Diner"]],
    ["us/times",["Big news at the New York Times","Große Neuigkeiten bei der New York Times"]],
    ["us/timessquare",["Above Times Square","Über dem Times Square"]],
    ["us/suitcase",["Bags packed. See you soon!","Koffer gepackt. Bis bald!"]]
  ],
  bye:["See you soon! Love, Celia & Tal","Bis bald! Eure Celia & Tal"],
  credits:["Photo credits","Bildnachweise"], creditNote:["Photos are resized, and some are cropped on screen. The link preview picture is based on the Statue of Liberty photo and shared under the same license. Maps: elevation from Terrain Tiles (Mapzen, USGS and others), lakes and borders from Natural Earth. Driving times from OSRM and © OpenStreetMap contributors.","Fotos verkleinert und teils im Ausschnitt gezeigt. Das Vorschaubild für Links basiert auf dem Foto der Freiheitsstatue und steht unter derselben Lizenz. Karten: Höhendaten von Terrain Tiles (Mapzen, USGS und andere), Seen und Grenzen von Natural Earth. Fahrzeiten von OSRM und © OpenStreetMap-Mitwirkenden."],
  other:["Deutsch","English"], heart:["Add to wish list: ","Auf die Wunschliste: "],
  heroAlt:["The Statue of Liberty under a cloudy blue sky","Die Freiheitsstatue vor blauem Himmel mit Wolken"],
  zoom:["Enlarge photo: ","Foto vergrößern: "], prev:["Previous photo","Vorheriges Foto"], next:["Next photo","Nächstes Foto"], close:["Close","Schließen"],
  watch:["Watch the video","Video ansehen"], site:["Website","Website"],
  nav:["Eat","Essen"]
};
