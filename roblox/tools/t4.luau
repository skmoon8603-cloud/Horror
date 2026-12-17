local E = require("./env")
local roblox = E.roblox
local CFrame, Vector3 = roblox.CFrame, roblox.Vector3
local serde = require("@lune/serde")
local fs = require("@lune/fs")
local MK = E.load("shared/ModelKit")
local map = serde.decode("json", fs.readFile("map1.json"))
local function c3(c) return { math.floor(c.R*255), math.floor(c.G*255), math.floor(c.B*255) } end
local H = 14
for i, theta in { 0, 0.6, 1.2, math.pi/2 } do
	local fd = { x0 = 75, x1 = 105, wallZ = 60, dir = 1 }
	local ph = H - 0.6
	local xc = 90
	local parts = {}
	for _, p in map do
		if p.cf[2] < 13.5 and p.cf[1] > 40 and p.cf[1] < 150 then table.insert(parts, p) end
	end
	local hand = MK.build("hand")
	hand.curl = theta > 0 and 0.8 or 0.5
	local hinge = CFrame.new(xc, 0, fd.wallZ)
	local pageCF = hinge * CFrame.Angles(fd.dir * theta, 0, 0) * CFrame.new(0, ph / 2, fd.dir * 0.28)
	table.insert(parts, { sh = "box", s = { 30, ph, 0.5 }, cf = { pageCF:GetComponents() }, c = { 224, 220, 208 }, m = "Plaster", t = 0 })
	local topLocal = CFrame.new(0, ph / 2 + 9.0, fd.dir * 3.2)
	local turn = fd.dir == 1 and CFrame.Angles(0, math.pi, 0) or CFrame.new()
	hand:step(1/60, pageCF * topLocal * turn, 0)
	for _, d in hand.model:GetDescendants() do
		if d:IsA("BasePart") then
			local sh = d:FindFirstChildOfClass("SpecialMesh") and "ell" or (d.Shape == roblox.Enum.PartType.Cylinder and "cyl" or "box")
			table.insert(parts, { sh = sh, s = { d.Size.X, d.Size.Y, d.Size.Z }, cf = { d.CFrame:GetComponents() }, c = c3(d.Color), m = d.Material.Name, t = d.Transparency })
		end
	end
	fs.writeFile("fold" .. i .. ".json", serde.encode("json", parts))
end
