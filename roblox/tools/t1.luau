local E = require("./env")
local G = E.load("shared/Grid")
local Config = E.load("shared/Config")
for _, f in {1, 2, 5, 37, 100} do
  local L = G.generate(f, 12345)
  local names = {}
  for _, r in L.rooms do table.insert(names, r.type .. "(" .. r.x0 .. "-" .. r.x1 .. ")") end
  print(f, table.concat(L.rules, ","), #L.rooms, #L.lockers, #L.items, table.concat(names, " "))
  -- 지도 출력 (1층만)
  if f == 1 or f == 37 then
    for y = 0, L.H - 1 do
      local row = {}
      for x = 0, L.W - 1 do
        local t = G.tile(L, x, y)
        local ch = t == 1 and "#" or (t == 2 and "D" or (t == 3 and "L" or "."))
        table.insert(row, ch)
      end
      print(table.concat(row))
    end
  end
end
