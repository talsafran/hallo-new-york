"""Draws the two flat maps: img/map-route.svg and img/map-state.svg.

Needs: pip install numpy pillow scipy contourpy shapely
Run:   python tools/map.py CACHE_FOLDER   (map data is downloaded there once)
"""
import io, json, math, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from contourpy import contour_generator, FillType
from shapely.geometry import shape, box, Polygon
from shapely.ops import unary_union

cache, out = sys.argv[1], os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img")
NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/"
# West, south, east, north, and width in pixels. The edges must match STATE and CLOSE in app.js.
STATE, CLOSE = (-80, 40.35, -71.7, 45.2, 1000), (-77.25, 40.5, -72.7, 42.9, 1600)
WATER, OTHER, LAND, HILL, PEAK, INK = "#b9def0", "#efeee8", "#dcebc6", "#c4dda6", "#a5c983", "#111"
RED, BLUE, GREEN, PURPLE = "#d9291c", "#0039a6", "#1f7a3a", "#8f2b87"
# The route as a subway map: only straight and 45° lines, in close-up pixels
ROUTE = [
    (PURPLE, [(1033, 390), (1120, 477), (1120, 1000), (1144, 1024)]),
    (GREEN, [(265, 219), (500, 219), (560, 279), (922, 279), (1033, 390)]),
    (BLUE, [(1172, 857), (715, 400), (345, 400), (265, 320), (265, 219)]),
    (RED, [(1144, 1024), (1172, 996), (1172, 857)]),
]

merc = lambda lat: math.degrees(math.asinh(math.tan(math.radians(lat))))
unmerc = lambda y: math.degrees(math.atan(math.sinh(math.radians(y))))

def load(name):
    path = os.path.join(cache, name + ".geojson")
    if not os.path.exists(path): urllib.request.urlretrieve(NE + name + ".geojson", path)
    return json.load(open(path))["features"]

def heights(z=7):
    n = 2 ** z
    tx = lambda lng: int((lng + 180) / 360 * n)
    ty = lambda lat: int((180 - merc(lat)) / 360 * n)
    xs, ys = range(tx(-80.2), tx(-71.5) + 1), range(ty(45.4), ty(40.2) + 1)
    def tile(p):
        path = os.path.join(cache, f"t{z}-{p[0]}-{p[1]}.png")
        if not os.path.exists(path): urllib.request.urlretrieve(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{p[0]}/{p[1]}.png", path)
        a = np.asarray(Image.open(path).convert("RGB")).astype(float)
        return a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    with ThreadPoolExecutor(6) as ex:
        rows = [list(ex.map(tile, [(x, y) for x in xs])) for y in ys]
    e = np.block(rows)
    lng = (xs[0] + (np.arange(e.shape[1]) + .5) / 256) / n * 360 - 180
    y = 180 - (ys[0] + (np.arange(e.shape[0]) + .5) / 256) / n * 360
    return lng, y, gaussian_filter(e, 7)

def bands(level):  # smooth area above a height, in lng / mercator degrees
    lng, y, e = H
    polys, offs = contour_generator(lng, y, e, fill_type=FillType.OuterOffset).filled(level, 1e5)
    return unary_union([Polygon(p[o[0]:o[1]], [p[a:b] for a, b in zip(o[1:], o[2:])]).buffer(0) for p, o in zip(polys, offs)])

def flat(g): # lng/lat to lng/mercator
    from shapely.ops import transform
    return transform(lambda x, y: (x, [merc(v) for v in y] if hasattr(y, "__len__") else merc(y)), g)

H = heights()
states = {f["properties"]["name"]: flat(shape(f["geometry"]).buffer(0).intersection(box(-82, 39.5, -70, 46.5)))
          for f in load("ne_10m_admin_1_states_provinces_lakes") if shape(f["geometry"]).intersects(box(-81, 40, -71, 45.6))}
lakes = [flat(shape(f["geometry"]).buffer(0)) for n in ("ne_10m_lakes", "ne_10m_lakes_north_america") for f in load(n)
         if shape(f["geometry"]).intersects(box(-81, 40, -71, 45.6))]
rivers = [flat(shape(f["geometry"])) for f in load("ne_10m_rivers_lake_centerlines")
          if f["properties"].get("name") in ("Hudson", "Mohawk", "Delaware", "Susquehanna") and shape(f["geometry"]).intersects(box(-80, 40.3, -71.7, 45.2))]
ny = states["New York"]
# Keep only the larger patches so the map stays calm
patches = lambda level, least: unary_union([p for p in getattr(bands(level).intersection(ny), "geoms", []) if p.area > least])
hill, peak = patches(430, .02), patches(640, .008)

def rounded(pts, r=34):
    d = f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    for a, b, c in zip(pts, pts[1:], pts[2:]):
        def toward(p):
            l = math.dist(b, p); k = min(r, l / 2) / l
            return b[0] + (p[0] - b[0]) * k, b[1] + (p[1] - b[1]) * k
        p, q = toward(a), toward(c)
        d += f"L{p[0]:.1f} {p[1]:.1f}Q{b[0]:.1f} {b[1]:.1f} {q[0]:.1f} {q[1]:.1f}"
    return d + f"L{pts[-1][0]:.1f} {pts[-1][1]:.1f}"

def draw(name, view, line, easy):
    w, s, e, n, W = view
    k = W / (e - w); Ht = round((merc(n) - merc(s)) * k)
    edge = box(w - 1, merc(s) - 1, e + 1, merc(n) + 1)
    px = lambda x, y: ((x - w) * k, (merc(n) - y) * k)
    def path(g, tol=easy):
        g = g.intersection(edge).simplify(tol / k)
        parts = getattr(g, "geoms", [g]); d = ""
        for p in parts:
            if p.is_empty: continue
            for ring in ([p.exterior, *p.interiors] if p.geom_type == "Polygon" else [p]):
                closed = p.geom_type == "Polygon"
                pts = [px(*c[:2]) for c in ring.coords][: -1 if closed else None]
                d += "M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in pts) + ("Z" if closed else "")
        return d
    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {Ht}" width="{W}" height="{Ht}">', f'<path fill="{WATER}" d="M0 0H{W}V{Ht}H0Z"/>']
    svg.append(f'<g fill="{OTHER}" stroke="#fff" stroke-width="{line * .4:.1f}" stroke-linejoin="round">' + "".join(f'<path d="{path(g)}"/>' for m, g in states.items() if m != "New York") + "</g>")
    svg.append(f'<path fill="{LAND}" d="{path(ny)}"/><path fill="{HILL}" d="{path(hill, easy * 1.2)}"/><path fill="{PEAK}" d="{path(peak, easy * 1.2)}"/>')
    svg.append(f'<path fill="none" stroke="{WATER}" stroke-width="{line * .5:.1f}" stroke-linecap="round" stroke-linejoin="round" d="{"".join(path(r, easy * 2) for r in rivers)}"/>')
    svg.append(f'<path fill="{WATER}" stroke="{WATER}" stroke-width="{line * .25:.1f}" stroke-linejoin="round" d="{"".join(path(l, easy * .6) for l in lakes)}"/>')
    svg.append(f'<path fill="none" stroke="{INK}" stroke-width="{line * .28:.1f}" stroke-linejoin="round" d="{path(ny)}"/>')
    # Route: close-up pixels to this map's pixels
    cw, cs, ce, cn, cW = CLOSE
    q = (ce - cw) / cW * k
    at = lambda p: ((cw - w) * k + p[0] * q, (merc(n) - merc(cn)) * k + p[1] * q)
    lines = [(c, rounded([at(p) for p in pts], 34 * q)) for c, pts in ROUTE]
    svg.append(f'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#fff" stroke-width="{line * 1.55:.1f}">' + "".join(f'<path d="{d}"/>' for _, d in lines) + f'</g><g stroke-width="{line}">' + "".join(f'<path stroke="{c}" d="{d}"/>' for c, d in lines) + "</g></g>")
    if view is STATE:
        a, b = at((0, 0)), at((cW, (merc(cn) - merc(cs)) / (ce - cw) * cW))
        svg.append(f'<rect x="{a[0]:.1f}" y="{a[1]:.1f}" width="{b[0] - a[0]:.1f}" height="{b[1] - a[1]:.1f}" fill="none" stroke="{INK}" stroke-width="5"/>')
    open(os.path.join(out, name), "w").write("\n".join(svg) + "\n</svg>\n")

draw("map-route.svg", CLOSE, 15, 2.2)
draw("map-state.svg", STATE, 9, 1.6)
