#!/bin/sh
# Downloads OpenStreetMap data (ODbL) for central Vientiane: Patuxai to the Mekong.
cd "$(dirname "$0")/.."
B="17.950,102.596,17.977,102.627"
Q="[out:json][timeout:50];(way[building]($B);relation[building]($B);way[highway]($B);way[natural=water]($B);relation[natural=water]($B);way[waterway]($B);way[leisure~\"park|garden|pitch\"]($B);way[landuse~\"grass|religious|forest|recreation_ground\"]($B);way[natural~\"sand|wood|scrub|grassland|beach\"]($B);node[natural=tree]($B);way[natural=tree_row]($B);way[amenity=place_of_worship]($B);nwr[historic]($B);way[man_made=embankment]($B);way[leisure=park]($B);node[~\"^(amenity|shop|tourism)$\"~\".\"][name]($B););out geom($B);"
for u in https://overpass-api.de/api/interpreter https://overpass.kumi.systems/api/interpreter; do
  curl -sf -m 55 -A "city-map-build/1.0" --data-urlencode "data=$Q" "$u" -o data/osm.json && exit 0
done
echo "Overpass download failed" >&2; exit 1
