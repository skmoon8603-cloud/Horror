local roblox = require("@lune/roblox")
local CFrame, Vector3 = roblox.CFrame, roblox.Vector3
print(CFrame.Angles(1.6,0,0) * Vector3.new(0,-1,0))
print(CFrame.Angles(0,0,0.5) * Vector3.new(0,-1,0))
print(CFrame.Angles(1.6,0,0):GetComponents())
