local E = require("./env")
local serde = require("@lune/serde")
local fs = require("@lune/fs")
local MK = E.load("shared/ModelKit")
local roblox = E.roblox
local CFrame = roblox.CFrame

local function c3(c) return { math.floor(c.R*255), math.floor(c.G*255), math.floor(c.B*255) } end
local function ud2(u) return { u.X.Scale, u.X.Offset, u.Y.Scale, u.Y.Offset } end

local function gui(obj)
	local out = {}
	for _, ch in obj:GetChildren() do
		if ch:IsA("GuiObject") then
			local e = { c = ch.ClassName, p = ud2(ch.Position), s = ud2(ch.Size), a = { ch.AnchorPoint.X, ch.AnchorPoint.Y }, r = ch.Rotation,
				bg = c3(ch.BackgroundColor3), bt = ch.BackgroundTransparency, z = ch.ZIndex }
			local cor = ch:FindFirstChildOfClass("UICorner")
			if cor then e.cr = cor.CornerRadius.Scale end
			local st = ch:FindFirstChildOfClass("UIStroke")
			if st then e.st = { c3(st.Color), st.Thickness, st.Transparency } end
			if ch:IsA("TextLabel") then e.tx = ch.Text; e.tc = c3(ch.TextColor3) end
			table.insert(out, e)
		end
	end
	return out
end

local function dump(model)
	local parts = {}
	for _, d in model:GetDescendants() do
		if d:IsA("BasePart") then
			local sh = "box"
			if d:IsA("WedgePart") then sh = "wedge"
			elseif d.Shape == roblox.Enum.PartType.Ball then sh = "ball"
			elseif d.Shape == roblox.Enum.PartType.Cylinder then sh = "cyl" end
			local m = d:FindFirstChildOfClass("SpecialMesh")
			if m then sh = "ell" end
			local e = { sh = sh, s = { d.Size.X, d.Size.Y, d.Size.Z }, cf = { d.CFrame:GetComponents() }, c = c3(d.Color), m = d.Material.Name, t = d.Transparency }
			local sg = d:FindFirstChildOfClass("SurfaceGui")
			if sg then e.g = { en = sg.Enabled, face = sg.Face.Name, pps = sg.PixelsPerStud, el = gui(sg) } end
			if d:FindFirstChildOfClass("Fire") then e.fire = d:FindFirstChildOfClass("Fire").Size end
			table.insert(parts, e)
		end
	end
	return parts
end

local out = {}
local list = {
	{ "kor", "idle" }, { "kor", "hunt" }, { "kor", "attack" },
	{ "pe", "idle" }, { "pe", "whistle" }, { "pe", "hunt" },
	{ "nurse", "idle" }, { "nurse", "hunt" },
	{ "sci", "idle" }, { "sci", "lock" },
	{ "ball", "idle" }, { "ball", "chase" },
	{ "bcm", "idle" },
	{ "pen", "idle" }, { "pen", "hunt" },
	{ "student", "idle" }, { "student", "press" }, {"student", "hunt"},
	{ "hand", "idle" },
}
for _, it in list do
	local o = MK.build(it[1], it[1] == "student" and { girl = it[2] == "press" } or nil)
	o:setState(it[2])
	o.speed = 8
	for i = 1, 3 do o:step(0.4, CFrame.new(), it[2] == "idle" and 0 or 8) end
	local n = 0
	for _, d in o.model:GetDescendants() do if d:IsA("BasePart") then n += 1 end end
	print(it[1], it[2], n)
	table.insert(out, { name = it[1] .. "_" .. it[2], parts = dump(o.model) })
end
fs.writeFile("/home/claude/roblox44/tools/models.json", serde.encode("json", out))
