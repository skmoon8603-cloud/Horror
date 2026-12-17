local roblox = require("@lune/roblox")
local CFrame = roblox.CFrame
for _, cls in {"Part", "BasePart"} do
	pcall(function() roblox.implementProperty(cls, "Position", function(i) return i.CFrame.Position end, function(i, v) i.CFrame = CFrame.new(v) end) end)
end
local p = roblox.Instance.new("Part")
p.CFrame = CFrame.new(1,2,3)
print(pcall(function() return p.Position end))
print(pcall(function() return p.CFrame.Position end))
