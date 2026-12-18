local E = require("./env")
local G = E.load("shared/Grid")
local bad = 0
for f = 1, 100 do
  local L = G.generate(f, 777)
  local classes, other = 0, {}
  for _, r in L.rooms do
    if r.type == "class" then classes += 1 elseif r.type ~= "hall" then other[r.type] = (other[r.type] or 0) + 1 end
  end
  -- 계단까지 길이 이어지는지
  local ok = G.bfs(L, L.start.x, L.start.y, L.stairDoor.x, L.stairDoor.y, function(x, y) local t = G.tile(L, x, y); return t ~= 1 end, 9999) ~= nil
  if classes ~= 2 or not ok or other.storage or other.art then bad += 1; print("BAD", f, classes, ok) end
  if f <= 4 or f == 37 then
    local s = {}
    for k, v in other do table.insert(s, k .. v) end
    table.sort(s)
    print(f, "needKey", L.needKey, "classes", classes, table.concat(s, " "))
  end
end
print("bad floors:", bad)
local L = G.generate(2, 777)
for y = 0, L.H - 1 do
  local row = {}
  for x = 0, L.W - 1 do
    local t = G.tile(L, x, y)
    table.insert(row, t == 1 and "#" or (t == 2 and "D" or (t == 3 and "L" or ".")))
  end
  print(table.concat(row))
end
