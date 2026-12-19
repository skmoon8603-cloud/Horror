-- 방마다 걸어서 들어갈 수 있는지 (충돌 파트 래스터 + 플러드필)
local E = require("./env")
local E2 = require("./env2")
local roblox = E.roblox
local Grid = E.load("shared/Grid")
local MB = E2.loadServer("server/MapBuilder")
local S, R = 6, 0.5
local bad = 0
local f0 = tonumber((...)) or 1
for f = f0, f0 + 39 do
	local L = Grid.generate(f, 4242)
	local parent = roblox.Instance.new("Folder")
	local info = MB.build(L, parent)
	local GW, GH = math.floor(L.W * S / R), math.floor(L.H * S / R)
	local block = {}
	for _, d in parent:GetDescendants() do
		if d:IsA("BasePart") and d.CanCollide then
			local cf, sz = d.CFrame, d.Size
			local minx, maxx, miny, maxy, minz, maxz = math.huge, -math.huge, math.huge, -math.huge, math.huge, -math.huge
			for _, sx in {-1, 1} do for _, sy in {-1, 1} do for _, sz2 in {-1, 1} do
				local p = cf * roblox.Vector3.new(sx * sz.X / 2, sy * sz.Y / 2, sz2 * sz.Z / 2)
				minx = math.min(minx, p.X); maxx = math.max(maxx, p.X)
				miny = math.min(miny, p.Y); maxy = math.max(maxy, p.Y)
				minz = math.min(minz, p.Z); maxz = math.max(maxz, p.Z)
			end end end
			if maxy > 0.6 and miny < 5 then
				-- 캐릭터 반지름 1 만큼 키움
				for gx = math.max(0, math.floor((minx - 0.9) / R)), math.min(GW - 1, math.floor((maxx + 0.9) / R)) do
					for gz = math.max(0, math.floor((minz - 0.9) / R)), math.min(GH - 1, math.floor((maxz + 0.9) / R)) do
						block[gz * GW + gx] = true
					end
				end
			end
		end
	end
	local seen = {}
	local sx, sz = math.floor((L.start.x + 0.5) * S / R), math.floor((L.start.y + 0.5) * S / R)
	local q = { sz * GW + sx }
	seen[q[1]] = true
	local h = 1
	while h <= #q do
		local k = q[h]; h += 1
		local x, z = k % GW, k // GW
		for _, d in { {1,0},{-1,0},{0,1},{0,-1} } do
			local nx, nz = x + d[1], z + d[2]
			if nx >= 0 and nz >= 0 and nx < GW and nz < GH then
				local nk = nz * GW + nx
				if not seen[nk] and not block[nk] then seen[nk] = true; table.insert(q, nk) end
			end
		end
	end
	for _, r in L.rooms do
		if r.type ~= "hall" then
			local tot, ok = 0, 0
			for gx = math.floor(r.x0 * S / R), math.floor((r.x1 + 1) * S / R) - 1 do
				for gz = math.floor(r.y0 * S / R), math.floor((r.y1 + 1) * S / R) - 1 do
					local k = gz * GW + gx
					if not block[k] then tot += 1; if seen[k] then ok += 1 end end
				end
			end
			local frac = tot > 0 and ok / tot or 0
			local extra = ""
			if r.type == "wc" and info.mirrorPart then
				-- 거울 앞 (z=S+2) 도달?
				local mz = math.floor((S + 2.5) / R)
				local any = false
				for gx = math.floor(info.mirrorX0 / R), math.floor(info.mirrorX1 / R) do if seen[mz * GW + gx] then any = true end end
				extra = any and " mirror:ok" or " mirror:NO"
				if not any then bad += 1 end
			end
			if frac < 0.6 then bad += 1; print("BAD", f, r.type, r.name, string.format("%.2f", frac)) end
			if f == f0 and true then print(f, r.type, string.format("%.2f", frac) .. extra) end
		end
	end
	-- 갈림길 미로 칸이 전부 이어져 있는지
	local miss = 0
	for _, c in L.annex or {} do
		local k = math.floor((c.y + 0.5) * S / R) * GW + math.floor((c.x + 0.5) * S / R)
		if not seen[k] then miss += 1 end
	end
	if miss > 0 then bad += 1; print("BAD", f, "annex unreachable", miss, "/", #L.annex) end
end
print("bad:", bad)
