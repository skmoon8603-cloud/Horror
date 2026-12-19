-- Studio에서 내보낸 KorMesh.rbxm → src/server/KorMeshData.luau (메시 ID, 크기, 위치)
local fs = require("@lune/fs")
local roblox = require("@lune/roblox")
local objs = roblox.deserializeModel(fs.readFile("/tmp/km/kormesh_export.rbxm"))
local out = { "--!strict", "-- 자동 생성 (tools/kmdump.luau): Studio에서 가져온 국어 괴물 메시 파트 목록", "export type Part = { name: string, mesh: string, size: { number }, cf: { number } }", "local parts: { Part } = {" }
local f = function(x) return string.format("%.4f", x) end
for _, d in objs[1]:GetChildren() do
	if d:IsA("MeshPart") then
		local c = { d.CFrame:GetComponents() }
		local cs = {}
		for _, v in c do table.insert(cs, f(v)) end
		table.insert(out, string.format('\t{ name = "%s", mesh = "%s", size = { %s, %s, %s }, cf = { %s } },', d.Name, d.MeshId, f(d.Size.X), f(d.Size.Y), f(d.Size.Z), table.concat(cs, ", ")))
	end
end
table.insert(out, "}")
table.insert(out, "return parts")
fs.writeFile("/home/claude/roblox44/src/server/KorMeshData.luau", table.concat(out, "\n") .. "\n")
print("ok", #objs[1]:GetChildren())
