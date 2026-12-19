-- 국어 괴물 메시: 뼈 위치와 메시 파트 위치가 맞는지 (머리가 몸에서 떨어지지 않는지)
local E = require("./env")
local roblox = E.roblox
local MK = E.load("shared/ModelKit")
local data = E.load("server/KorMeshData")
local km = roblox.Instance.new("Model")
for _, p in data do
	local pt = roblox.Instance.new("Part")
	pt.Name = p.name
	pt.Size = roblox.Vector3.new(p.size[1], p.size[2], p.size[3])
	pt.CFrame = roblox.CFrame.new(table.unpack(p.cf))
	pt.Parent = km
end
MK.korSrc = km
local obj = MK.build("kor")
local R = obj.rig
local function center(prefix)
	local sum, n = roblox.Vector3.new(), 0
	for _, d in obj.model:GetDescendants() do
		if d:IsA("BasePart") and string.sub(d.Name, 1, #prefix) == prefix then sum += d.CFrame.Position; n += 1 end
	end
	return n > 0 and sum / n or nil, n
end
obj:step(0, roblox.CFrame.new(), 0)
for _, g in { "Head", "Torso", "UpArmL", "ForeArmL", "UpLegL", "LoLegL" } do
	local c, n = center(g .. "__")
	print(g, n, c)
end
for _, b in { "head", "neck", "spine", "shL", "elL", "hipL", "knL" } do
	print("bone", b, R:boneWorld(b).Position)
end
