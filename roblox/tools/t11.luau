-- 여러 시드 x 100층: 계단(정문)이 있고 시작점에서 갈 수 있는지
local E = require("./env")
local G = E.load("shared/Grid")
local bad = 0
for seed = 1, 40 do
	for f = 1, 100 do
		local L = G.generate(f, seed * 7717)
		local ok = L.stairDoor ~= nil and G.bfs(L, L.start.x, L.start.y, L.stairDoor.x, L.stairDoor.y, function(x, y) return G.tile(L, x, y) ~= 1 end, 99999) ~= nil
		local classes = 0
		for _, r in L.rooms do if r.type == "class" then classes += 1 end end
		if not ok or classes ~= 2 or (L.needKey and not L.keyRoom) then bad += 1; print("BAD", seed, f, ok, classes, L.needKey, L.keyRoom) end
	end
end
print("bad:", bad)
