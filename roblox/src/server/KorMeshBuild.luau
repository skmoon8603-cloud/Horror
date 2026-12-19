--!strict
-- 국어 괴물 3D 메시 모델을 서버에서 만들어 ReplicatedStorage.KorMeshLive 로 내보낸다.
-- Studio에서 가져온 KorMesh 가 있으면 복사하고, 없으면(또는 복제가 안 되는 경우)
-- 업로드된 메시 ID 목록(KorMeshData)으로 MeshPart 를 직접 만든다.

local AssetService = game:GetService("AssetService")
local RS = game:GetService("ReplicatedStorage")

local KorMeshBuild = {}

local function makeMeshPart(id: string): MeshPart?
	-- 새 API(Content) 먼저, 안 되면 예전 API(문자열 ID)
	local ok, mp = pcall(function()
		local C = (Content :: any)
		return (AssetService :: any):CreateMeshPartAsync(C.fromUri(id))
	end)
	if ok and typeof(mp) == "Instance" and mp:IsA("MeshPart") then
		return mp
	end
	local ok2, mp2 = pcall(function()
		return (AssetService :: any):CreateMeshPartAsync(id)
	end)
	if ok2 and typeof(mp2) == "Instance" and mp2:IsA("MeshPart") then
		return mp2
	end
	warn("[KorMesh] 메시를 못 불러옴:", id, mp, mp2)
	return nil
end

-- 반환: 만든 모델 (실패하면 nil)
function KorMeshBuild.run(data: { { name: string, mesh: string, size: { number }, cf: { number } } }): Model?
	local existing = RS:FindFirstChild("KorMeshLive")
	if existing and existing:IsA("Model") then
		return existing
	end
	local model = Instance.new("Model")
	model.Name = "KorMeshLive"
	local src = RS:FindFirstChild("KorMesh")
	if src then
		for _, c in ipairs(src:GetChildren()) do
			c:Clone().Parent = model
		end
	else
		for _, p in ipairs(data) do
			local mp = makeMeshPart(p.mesh)
			if mp then
				mp.Name = p.name
				mp.Size = Vector3.new(p.size[1], p.size[2], p.size[3])
				mp.CFrame = CFrame.new(table.unpack(p.cf))
				mp.Anchored = true
				mp.CanCollide = false
				mp.CanTouch = false
				mp.CanQuery = false
				mp.Parent = model
			end
		end
	end
	if #model:GetChildren() < 10 then
		model:Destroy()
		return nil
	end
	model.Parent = RS
	return model
end

return KorMeshBuild
