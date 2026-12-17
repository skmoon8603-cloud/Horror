local E = require("./env")
local E2 = require("./env2")
local roblox = E.roblox
local serde = require("@lune/serde")
local fs = require("@lune/fs")
local Grid = E.load("shared/Grid")
local MB = E2.loadServer("server/MapBuilder")
local function c3(c) return { math.floor(c.R*255), math.floor(c.G*255), math.floor(c.B*255) } end
for _, f in {1, 37, 100} do
	local L = Grid.generate(f, 4242)
	local parent = roblox.Instance.new("Folder")
	local t0 = os.clock()
	local info = MB.build(L, parent)
	local n, g = 0, 0
	local parts = {}
	for _, d in parent:GetDescendants() do
		if d:IsA("BasePart") then
			n += 1
			local sh = "box"
			if d:IsA("WedgePart") then sh = "wedge" elseif d.Shape == roblox.Enum.PartType.Ball then sh = "ball" elseif d.Shape == roblox.Enum.PartType.Cylinder then sh = "cyl" end
			table.insert(parts, { sh = sh, s = { d.Size.X, d.Size.Y, d.Size.Z }, cf = { d.CFrame:GetComponents() }, c = c3(d.Color), m = d.Material.Name, t = d.Transparency, n = d.Name })
		end
		if d:IsA("SurfaceGui") then g += 1 end
	end
	print(f, "parts", n, "guis", g, "lockers", #info.lockers, "items", #info.items, string.format("%.2fs", os.clock() - t0), info.mirrorPart ~= nil, info.stairDoor ~= nil, info.downPrompt ~= nil, info.exitPrompt ~= nil)
	if f == 1 then fs.writeFile("/home/claude/roblox44/tools/map1.json", serde.encode("json", parts)) end
end
