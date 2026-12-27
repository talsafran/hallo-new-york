"""Draws the small winery map, img/lakes.svg. Needs: pip install shapely

Run: python tools/lakes.py CACHE_FOLDER   (lake shapes from OpenStreetMap are downloaded there once)
"""
import json, math, os, sys, time, urllib.parse, urllib.request
from shapely.geometry import shape, box
cache, out = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img", "lakes.svg")
W, (w, s, e, n) = 640, (-77.36, 42.29, -76.41, 42.965)
merc = lambda lat: math.degrees(math.asinh(math.tan(math.radians(lat))))
k = W / (e - w); H = round((merc(n) - merc(s)) * k)
px = lambda lat, lng: ((lng - w) * k, (merc(n) - merc(lat)) * k)

def lake(name):
    path = os.path.join(cache, name.replace(" ", "-") + ".json")
    if not os.path.exists(path):
        q = urllib.parse.urlencode({"format": "json", "limit": 5, "polygon_geojson": 1, "polygon_threshold": .0008, "q": name + ", New York"})
        r = urllib.request.urlopen(urllib.request.Request("https://nominatim.openstreetmap.org/search?" + q, headers={"User-Agent": "static-trip-map/1.0"}), timeout=30)
        open(path, "wb").write(r.read()); time.sleep(1.1)
    found = [shape(x["geojson"]) for x in json.load(open(path)) if x["class"] in ("natural", "water") and "Polygon" in x["geojson"]["type"]]
    return max(found, key=lambda g: g.area).buffer(0).intersection(box(w - .1, s - .1, e + .1, n + .1))

d = ""
for name in ("Canandaigua Lake", "Keuka Lake", "Seneca Lake", "Cayuga Lake", "Owasco Lake"):
    g = lake(name)
    for p in getattr(g, "geoms", [g]):
        d += "M" + "L".join("%.1f %.1f" % px(y, x) for x, y in p.exterior.coords[:-1]) + "Z"
text = lambda x, y, t, extra="": f'<text x="{x:.0f}" y="{y:.0f}" {extra}>{t}</text>'
svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">', f'<path fill="#2a5a3c" d="M0 0H{W}V{H}H0Z"/>',
       f'<path fill="#b9def0" stroke="#b9def0" stroke-width="3" stroke-linejoin="round" d="{d}"/>']
# Lake names, turned to run along the water: lat, lng, angle
svg.append('<g font-family="Georgia,serif" font-style="italic" font-size="25" fill="#cfe9f5" text-anchor="middle">')
for t, lat, lng, a in (("Keuka", 42.625, -77.225, 0), ("Seneca", 42.72, -77.035, 82), ("Cayuga", 42.615, -76.535, 0)):
    x, y = px(lat, lng); svg.append(text(x, y, t, f'transform="rotate({a} {x:.0f} {y:.0f})"'))
svg.append('</g><g font-family="Helvetica Neue,Helvetica,Arial,sans-serif" font-size="21" font-weight="700" fill="#f8f3e1">')
for t, lat, lng, dx, dy, anchor in (("Geneva", 42.869, -76.985, -14, 7, "end"), ("Watkins Glen", 42.381, -76.873, 14, 9, "start"), ("Ithaca", 42.443, -76.502, -14, 9, "end")):
    x, y = px(lat, lng); svg.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="6"/>' + text(x + dx, y + dy, t, f'text-anchor="{anchor}"'))
# Same order as the wineries in trip.js; the last two numbers nudge pins apart
svg.append('</g><g font-family="Helvetica Neue,Helvetica,Arial,sans-serif" font-size="23" font-weight="700" text-anchor="middle">')
for i, (lat, lng, dx, dy) in enumerate(((42.5723, -76.9283, -8, 0), (42.4821, -76.8605, 10, 0), (42.8446, -77.0012, -20, 22), (42.4736, -77.1841, -14, 0), (42.4850, -77.1374, 24, 4), (42.4056, -77.1931, -14, 0)), 1):
    x, y = px(lat, lng); x += dx; y += dy
    svg.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="18" fill="#e6d27a" stroke="#14301f" stroke-width="3"/>' + text(x, y + 8, i, 'fill="#14301f"'))
open(out, "w").write("\n".join(svg) + "\n</g></svg>\n")
