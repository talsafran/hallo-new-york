// Everything you might want to edit lives here. Text is always [English, German].
const TRIP = {
  start: [2027, 9, 7],
  end: [2027, 9, 20],
  title: ["The Daudes in New York!", "Die Daudes in New York!"],
  sub: ["September 7–20, 2027. One big city, a lot of waterfalls, even more Riesling.",
        "7.–20. September 2027. Eine große Stadt, viele Wasserfälle und noch mehr Riesling."],
  // letter, name, color (couples share one)
  riders: [["W","Wilhelm","--blue"],["A","Angelika","--blue"],["A","Alicia","--purple"],["B",["Ben (maybe!)","Ben (vielleicht!)"],"--purple"],["V","Valerie","--green"],["C","Celia","--red"],["T","Tal","--red"]],
  // What the floating heads think about, one at a time
  shouts: [["Bagels!","Bagels!"],["Wine!","Wein!"],["Pizza!","Pizza!"],["Mushrooms!","Pilze!"],["Riesling!","Riesling!"],["Pancakes!","Pancakes!"],["Waterfalls!","Wasserfälle!"],["Broadway!","Broadway!"],["More bagels!","Noch mehr Bagels!"]],
  // What a head says when you click it (psst, secret)
  tricks: { spin:["Wheeeee!","Huiiiii!"], zoom:["Pffffffft!","Pffffffft!"], pop:["Pop!","Plopp!"], party:["Party!","Party!"] },
  introTitle: ["Thirteen nights, four stops", "Dreizehn Nächte, vier Stationen"],
  intro: ["This is the rough plan, and everything can still change. Tell us what you'd love to do.",
          "Das ist der grobe Plan, alles kann sich noch ändern. Sagt uns, worauf ihr Lust habt."],
  // The overview at the top, one entry per stop: name, highlights (dates come from "stops" below)
  overview: [
    [["New York City","New York City"],["Arrival, Central Park, a big museum, Brooklyn Bridge","Ankunft, Central Park, ein großes Museum, Brooklyn Bridge"]],
    [["Rockland","Rockland"],["Wedding party, short hike, Bear Mountain (optional)","Hochzeitsfeier, kleine Wanderung, Bear Mountain (optional)"]],
    [["Finger Lakes","Finger Lakes"],["Gorges, waterfalls, wineries","Schluchten, Wasserfälle, Weingüter"]],
    [["Catskills","Catskills"],["Hike, mushrooms, farms. Then one last night in Hoboken before the flight home","Wandern, Pilze, Höfe. Danach eine letzte Nacht in Hoboken vor dem Rückflug"]]
  ],
  // One entry per booking: who, then [day, from, time, to, time, details] for each flight
  flights: [
    { who:["Wilhelm and Angelika's flights","Die Flüge von Wilhelm und Angelika"], legs:[
      [["Tuesday, September 7","Dienstag, 7. September"],["Frankfurt","Frankfurt"],["11:55 am","11:55"],["New York JFK","New York JFK"],["2:35 pm","14:35"],["Condor DE 2016, 8 hours 40 minutes","Condor DE 2016, 8 Stunden 40 Minuten"]],
      [["Monday, September 20","Montag, 20. September"],["New York JFK","New York JFK"],["4:20 pm","16:20"],["Frankfurt","Frankfurt"],["6:00 am","06:00"],["Condor DE 2017, 7 hours 40 minutes. Lands Tuesday, September 21.","Condor DE 2017, 7 Stunden 40 Minuten. Landung am Dienstag, 21. September."]]
    ]}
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
        lead:["One evening in a red velvet seat, if you feel like it. Wednesday would fit well. Tell us your favorite and we'll look for tickets.",
              "Ein Abend im roten Samtsessel, wenn ihr Lust habt. Der Mittwoch würde gut passen. Sagt uns euren Favoriten, und wir schauen nach Karten."],
        cards:[
          ["bill-lionking",["The Lion King","Der König der Löwen"],["The big classic, with giant puppets and songs by Elton John. Easy to follow, even in English.","Der große Klassiker, mit riesigen Tierfiguren und Musik von Elton John. Auch auf Englisch leicht zu verstehen."],"https://www.youtube.com/watch?v=PApM8iQndTM"],
          ["bill-wicked",["Wicked","Wicked"],["The witches of Oz, before Dorothy showed up.","Die Hexen von Oz, bevor Dorothy auftauchte."],"https://www.youtube.com/watch?v=892WcfyW7Yw"],
          ["bill-chicago",["Chicago","Chicago"],["Jazz, murder and very good dancing.","Jazz, Mord und großartiger Tanz."],"https://www.youtube.com/watch?v=jfVloQwuO0I"],
          ["bill-hamilton",["Hamilton","Hamilton"],["American history as hip-hop. Brilliant, but the English is very fast.","Amerikanische Geschichte als Hip-Hop. Genial, aber das Englisch ist sehr schnell."],"https://www.youtube.com/watch?v=49Sn-6gPnwM"]
        ] }
    },
    { id:"hudson", color:"--blue", img:"harrimanlake", alt:["A lake in Harriman State Park in autumn colors","Ein See im Harriman State Park in Herbstfarben"],
      name:["Hudson Valley","Hudson Valley"], when:["September 10–12 or 13, 2–3 nights","10.–12. oder 13. September, 2–3 Nächte"],
      lead:["About an hour north of Manhattan the skyscrapers stop and the cliffs begin. We stay in Rockland County, where Tal grew up, and on Saturday we party.",
            "Etwa eine Stunde nördlich von Manhattan enden die Wolkenkratzer und die Felsen beginnen. Wir wohnen in Rockland County, wo Tal aufgewachsen ist, und am Samstag wird gefeiert."],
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
      ask:["Want to catch the farmers market?","Lust auf den Bauernmarkt?"],
      note:["The Ithaca Farmers Market usually runs Saturday and Sunday. To catch it, we'd skip the Hudson bonus night and leave early on Sunday the 12th.",
            "Der Bauernmarkt in Ithaca ist normalerweise samstags und sonntags. Wenn wir hinwollen, lassen wir die Extranacht am Hudson weg und fahren am Sonntag, dem 12., früh los."],
      // Wineries: id, name, logo, text, website. The order matches the numbers on img/lakes.svg (tools/lakes.py)
      wine:{ alt:["A cold glass of white wine, misted with condensation","Ein kaltes, beschlagenes Glas Weißwein"],
        about:["Finger Lakes:<br>Riesling country","Finger Lakes:<br>Riesling-Land"],
        intro:["Cool climate, deep lakes, crisp wines.","Kühles Klima, tiefe Seen, frische Weine."],
        facts:[
          [["Riesling","Riesling"],["Dry to sweet, plus some Cabernet Franc.","Trocken bis süß, dazu etwas Cabernet Franc."]],
          [["Deep lakes","Tiefe Seen"],["Seneca Lake is almost 190 meters deep. It stores the summer heat and keeps the vines warm.","Der Seneca Lake ist fast 190 Meter tief. Er speichert die Sommerwärme und hält die Reben warm."]],
          [["Hillsides","Hanglagen"],["The vines grow on slopes, up to about 300 meters above sea level.","Die Reben wachsen an den Hängen, bis etwa 300 Meter über dem Meeresspiegel."]],
          [["Old shale","Alter Schiefer"],["The rock dates from the Devonian period, just like the slate along the Mosel.","Das Gestein stammt aus dem Devon, genau wie der Schiefer an der Mosel."]]
        ],
        mapAlt:["Map of the Finger Lakes with the six wineries: 1, 2 and 3 on Seneca Lake, 4, 5 and 6 on Keuka Lake","Karte der Finger Lakes mit den sechs Weingütern: 1, 2 und 3 am Seneca Lake, 4, 5 und 6 am Keuka Lake"],
        list:[
          ["wine-wiemer",["Hermann J. Wiemer","Hermann J. Wiemer"],"wiemer.png",["Founded by a winemaker from the Mosel. Famous for dry Riesling.","Von einem Winzer von der Mosel gegründet. Berühmt für trockenen Riesling."],"https://www.wiemer.com/"],
          ["wine-forge",["Forge Cellars","Forge Cellars"],"forge.png",["Dry Riesling, tinned fish and a wood stove. Big view over Seneca Lake.","Trockener Riesling, Fischkonserven und ein Holzofen. Weiter Blick über den Seneca Lake."],"https://www.forgecellars.com/"],
          ["wine-ravines",["Ravines","Ravines"],"ravines.svg",["A small family winery near Geneva. The Riesling is bone-dry.","Ein kleines Familienweingut bei Geneva. Der Riesling ist knochentrocken."],"https://ravineswine.com/"],
          ["wine-frank",["Dr. Konstantin Frank","Dr. Konstantin Frank"],"frank.png",["The pioneer, here since 1958. Overlooks Keuka Lake.","Der Pionier, seit 1958 hier. Mit Blick auf den Keuka Lake."],"https://www.drfrankwines.com/"],
          ["wine-weis",["Weis Vineyards","Weis Vineyards"],"weis.svg",["The winemaker comes from Zell on the Mosel. One of the tasting rooms is an old schoolhouse.","Der Winzer kommt aus Zell an der Mosel. Einer der Probierräume ist ein altes Schulhaus."],"https://www.weisvineyards.com/"],
          ["wine-roots",["Living Roots","Living Roots"],"roots.png",["An Australian-American couple making wine on two continents. Huge windows onto Keuka Lake.","Ein australisch-amerikanisches Paar, das auf zwei Kontinenten Wein macht. Riesige Fenster zum Keuka Lake."],"https://www.livingrootswine.com/"]
        ]}},
    { id:"catskills", color:"--purple", img:"woodstockview", alt:["Overlook Mountain seen from Woodstock in early fall","Overlook Mountain, von Woodstock aus gesehen, im Frühherbst"],
      name:["Catskills","Catskills"], when:["September 16–19, 3 nights","16.–19. September, 3 Nächte"],
      lead:["Round green mountains, clear streams, excellent dinners. A soft landing before we head back to the city.",
            "Runde grüne Berge, klare Bäche, hervorragende Abendessen. Ein sanfter Ausklang, bevor es zurück Richtung Stadt geht."],
      plan:[
        [["A mountain day","Ein Bergtag"],["Kaaterskill or Overlook","Kaaterskill oder Overlook"],["A two-tier waterfall, or a fire tower with a view for days.","Ein zweistufiger Wasserfall oder ein Feuerwachturm mit endloser Aussicht."]],
        [["A mushroom day","Ein Pilztag"],["Into the woods with a guide","Mit Guide in den Wald"],["September is mushroom season. Catskill Fungi leads walks here, and we'll ask about dates.","Im September ist Pilzsaison. Catskill Fungi bietet hier Führungen an, wir fragen nach Terminen."]],
        [["Sunday","Sonntag"],["Last night in Hoboken","Letzte Nacht in Hoboken"],["Pancakes, then about two and a half hours back toward the city. We return the car and have our last dinner across the river from Manhattan.","Pancakes, dann etwa zweieinhalb Stunden zurück Richtung Stadt. Wir geben das Auto ab und essen zum letzten Mal zusammen, mit Manhattan am anderen Ufer."]],
        [["Monday","Montag"],["One last breakfast","Ein letztes Frühstück"],["Bagels, no rush, then off to the airport. Then you miss us immediately.","Bagels, ganz ohne Eile, dann ab zum Flughafen. Und dann vermisst ihr uns sofort."]]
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
  eat:["The most important part of the plan.","Der wichtigste Teil des Plans."],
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
  // The maps (img/map-state.svg and img/map-route.svg, drawn by tools/map.py). Times are rough, without traffic.
  mapTitle:["The whole route","Die ganze Route"],
  mapLead:["One big loop through New York State: city, river, lakes, mountains. Driving times are approximate, without traffic or snack stops. The lines are simplified, like on a subway map.",
           "Eine große Runde durch den Bundesstaat New York: Stadt, Fluss, Seen, Berge. Die Fahrzeiten sind ungefähre Werte, ohne Stau und Snackpausen. Die Linien sind vereinfacht, wie auf einem U-Bahn-Plan."],
  mapState:["New York State","Bundesstaat New York"],
  mapAlt:[["Map of New York State with a box around our route","Karte des Bundesstaats New York mit einem Rahmen um unsere Route"],
          ["Close-up of our route with mountains, lakes and highlights","Nahansicht unserer Route mit Bergen, Seen und Höhepunkten"]],
  mapNext:["Next stop: ","Nächster Stopp: "], mapHome:["Last night: Hoboken","Letzte Nacht: Hoboken"],
  // One per stop: position [lat, lng], town, then the drive from here to the next stop
  route:[
    { at:[40.7308,-73.9973], town:["Manhattan","Manhattan"], time:["about 1 hour","etwa 1 Stunde"], far:["28 miles","45 km"],
      side:["We'll probably rent the car in Hoboken, just across the river.","Das Auto mieten wir wahrscheinlich in Hoboken, gleich gegenüber am anderen Ufer."] },
    { at:[41.0907,-73.9179], town:["Rockland County","Rockland County"], time:["about 4 to 4½ hours","etwa 4 bis 4½ Stunden"], far:["210 miles","335 km"],
      side:["The wedding party in Tenafly is about 25 minutes away.","Die Hochzeitsfeier in Tenafly ist etwa 25 Minuten entfernt."] },
    { at:[42.4396,-76.4966], town:["around Ithaca","rund um Ithaca"], time:["about 3 to 3½ hours","etwa 3 bis 3½ Stunden"], far:["140 miles","220 km"] },
    { at:[42.0840,-74.3130], town:["around Phoenicia","rund um Phoenicia"], time:["about 2½ hours","etwa 2½ Stunden"], far:["115 miles","185 km"],
      side:["The car goes back in Hoboken, so there's no long drive on the day you fly.","Das Auto geben wir in Hoboken ab. So steht am Abflugtag keine lange Fahrt mehr an."] }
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
  credits:["Photo credits","Bildnachweise"], creditNote:["Photos are resized, and some are cropped on screen. The link preview picture is based on the Statue of Liberty photo and shared under the same license. Maps: elevation from Terrain Tiles (Mapzen, USGS and others), lakes and borders from Natural Earth. Winery map: © OpenStreetMap contributors. Winery logos belong to the wineries. Driving times from OSRM and © OpenStreetMap contributors.","Fotos verkleinert und teils im Ausschnitt gezeigt. Das Vorschaubild für Links basiert auf dem Foto der Freiheitsstatue und steht unter derselben Lizenz. Karten: Höhendaten von Terrain Tiles (Mapzen, USGS und andere), Seen und Grenzen von Natural Earth. Weingutkarte: © OpenStreetMap-Mitwirkende. Die Logos gehören den Weingütern. Fahrzeiten von OSRM und © OpenStreetMap-Mitwirkenden."],
  other:["Deutsch","English"], menu:["Menu","Menü"],
  heroAlt:["The Statue of Liberty under a cloudy blue sky","Die Freiheitsstatue vor blauem Himmel mit Wolken"],
  zoom:["Enlarge photo: ","Foto vergrößern: "], prev:["Previous photo","Vorheriges Foto"], next:["Next photo","Nächstes Foto"], close:["Close","Schließen"],
  watch:["Watch the video","Video ansehen"], visit:["Web","Web"],
  // The menu, after the four stops: where it goes, symbol, name
  nav:[
    [["broadway","🎭",["Broadway","Broadway"]],["wedding","🥂",["Wedding party","Hochzeitsfeier"]],["wine","🍇",["Wineries","Weingüter"]],["eat","🥯",["Food","Essen"]]],
    [["route","🗺️",["Map","Karte"]],["know","🧳",["Packing","Packen"]],["flights","✈️",["Flights","Flüge"]],["foot","👋",["Celia + Tal","Celia + Tal"]]]
  ]
};
