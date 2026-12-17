--!nonstrict
-- 서버가 움직이는 투명한 '뿌리' 파트를 보고, 각자 화면에서 괴물 모델을 그리고 애니메이션한다.
local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Shared = RS:WaitForChild("Shared")
local MK = require(Shared.ModelKit)

local MV = {}
local views = {}
local container

local function motors(model)
	local out = {}
	for _, d in ipairs(model:GetDescendants()) do
		if d:IsA("Motor6D") then
			out[d.Name] = d
		end
	end
	return out
end

-- 거울 괴물: 그 플레이어의 모습을 그대로 복제하고 얼굴만 웃게 만든다
local function buildClone(userId)
	local plr = Players:GetPlayerByUserId(userId or 0)
	local char = plr and plr.Character
	if not char then
		return nil
	end
	local old = char.Archivable
	char.Archivable = true
	local ok, clone = pcall(function()
		return char:Clone()
	end)
	char.Archivable = old
	if not ok or not clone then
		return nil
	end
	for _, d in ipairs(clone:GetDescendants()) do
		if d:IsA("Script") or d:IsA("LocalScript") or d:IsA("Sound") or d:IsA("Light") or d:IsA("Animator") or d:IsA("ForceField") then
			d:Destroy()
		elseif d:IsA("BasePart") then
			d.CanCollide = false
			d.CanQuery = false
			d.CanTouch = false
			d.Massless = true
		end
	end
	local hum = clone:FindFirstChildOfClass("Humanoid")
	if hum then
		hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
		hum.HealthDisplayType = Enum.HumanoidHealthDisplayType.AlwaysOff
		hum.PlatformStand = true
	end
	local hrp = clone:FindFirstChild("HumanoidRootPart")
	if not hrp then
		clone:Destroy()
		return nil
	end
	hrp.Anchored = true
	local head = clone:FindFirstChild("Head")
	if head then
		local face = head:FindFirstChildOfClass("Decal")
		if face then
			face:Destroy()
		end
		local hs = head.Size
		local g = MK.canvasOn(head, Enum.NormalId.Front, hs.X, hs.Y, { pps = 110, light = 0.6 })
		MK.faceGrin(g)
	end
	local hl = Instance.new("Highlight")
	hl.FillTransparency = 0.85
	hl.FillColor = Color3.fromRGB(40, 0, 0)
	hl.OutlineColor = Color3.fromRGB(0, 0, 0)
	hl.DepthMode = Enum.HighlightDepthMode.Occluded
	hl.Parent = clone
	clone.Name = "거울 속의 나"
	local mot = motors(clone)
	local obj = { kind = "mirrorClone", model = clone, hrp = hrp, mot = mot, t = 0, state = "hunt", hipY = (hum and hum.HipHeight or 2) + hrp.Size.Y / 2 }
	function obj:setState(s)
		self.state = s
	end
	function obj:step(dt, cf, spd)
		self.t += dt
		local t = self.t
		self.hrp.CFrame = cf * CFrame.new(0, self.hipY, 0)
		local w = math.sin(t * 11)
		local jerk = (math.random() < 0.1) and CFrame.Angles((math.random() - 0.5) * 0.8, (math.random() - 0.5) * 0.8, (math.random() - 0.5) * 1.2) or CFrame.new()
		local function set(names, cfv)
			for _, n in ipairs(names) do
				local m = self.mot[n]
				if m then
					m.Transform = cfv
					return
				end
			end
		end
		local run = (spd or 0) > 0.5
		set({ "Neck" }, CFrame.Angles(0.2, 0, 0.5 + math.sin(t * 3) * 0.1) * jerk)
		set({ "RightShoulder", "Right Shoulder" }, CFrame.Angles(1.5 + (run and w * 0.2 or 0), 0, 0))
		set({ "LeftShoulder", "Left Shoulder" }, CFrame.Angles(1.5 - (run and w * 0.2 or 0), 0, 0))
		set({ "RightHip", "Right Hip" }, CFrame.Angles(run and w * 0.8 or 0, 0, 0))
		set({ "LeftHip", "Left Hip" }, CFrame.Angles(run and -w * 0.8 or 0, 0, 0))
		set({ "Waist" }, CFrame.Angles(-0.3, 0, 0))
	end
	function obj:destroy()
		self.model:Destroy()
	end
	return obj
end
MV.buildClone = buildClone

local function create(root)
	if views[root] then
		return
	end
	local kind = root:GetAttribute("Kind")
	if not kind then
		return
	end
	local obj
	if kind == "mirror" then
		obj = buildClone(root:GetAttribute("Clone"))
		if not obj then
			obj = MK.build("student", { grin = true })
			obj:setState("hunt")
		end
	else
		obj = MK.build(kind)
	end
	obj.model.Parent = container
	local v = { root = root, obj = obj, cf = root.CFrame, id = root:GetAttribute("Id"), kind = kind, scare = nil, alpha = 0 }
	views[root] = v
	-- 처음 등장할 때 바닥에서 솟아오르듯
	v.rise = (kind == "mirror") and 0 or 1.2
end

local function remove(root)
	local v = views[root]
	if not v then
		return
	end
	views[root] = nil
	if v.scare then
		-- 점프스케어 중이면 잠깐 더 남긴다
		task.delay(1.5, function()
			v.obj:destroy()
		end)
	else
		v.obj:destroy()
	end
end

function MV.init()
	container = Instance.new("Folder")
	container.Name = "MonsterViews"
	container.Parent = workspace
	local folder = workspace:WaitForChild("Monsters")
	folder.ChildAdded:Connect(create)
	folder.ChildRemoved:Connect(remove)
	for _, c in ipairs(folder:GetChildren()) do
		create(c)
	end
	RunService.RenderStepped:Connect(function(dt)
		dt = math.min(dt, 0.1)
		local cam = workspace.CurrentCamera
		for root, v in pairs(views) do
			local st = root:GetAttribute("State") or "idle"
			if v.scare then
				-- 화면 바로 앞에 얼굴을 들이민다
				local cf = cam.CFrame
				local look = cf.LookVector
				local flat = Vector3.new(look.X, 0, look.Z)
				if flat.Magnitude < 0.01 then
					flat = Vector3.new(0, 0, -1)
				end
				flat = flat.Unit
				local facePos = v.facePos or Vector3.new(0, 6, 0)
				local u = math.clamp((os.clock() - v.scare.t0) / 0.18, 0, 1)
				local dist = 5.5 - u * 3.3 + math.sin(os.clock() * 40) * 0.05
				local want = cf.Position + flat * dist
				local yaw = math.atan2(flat.X, flat.Z)
				local rootCF = CFrame.new(want) * CFrame.Angles(0, yaw, 0) * CFrame.new(-facePos)
				v.obj:setState(v.kind == "ball" and "chase" or (v.kind == "sci" and "attack" or "attack"))
				v.obj:step(dt, rootCF * CFrame.Angles((math.random() - 0.5) * 0.04, (math.random() - 0.5) * 0.04, 0), 0)
			else
				local target = root.CFrame
				v.cf = v.cf:Lerp(target, 1 - math.exp(-12 * dt))
				local rise = 0
				if v.rise and v.rise > 0 then
					v.rise = math.max(0, v.rise - dt * 1.5)
					rise = -v.rise * 4
				end
				v.obj:setState(st)
				v.obj:step(dt, v.cf * CFrame.new(0, rise, 0), root:GetAttribute("Spd") or 0)
				-- 얼굴 위치 기억 (점프스케어용)
				local rig = v.obj.rig
				if rig and v.obj.faceBone then
					local hb = rig:boneWorld(v.obj.faceBone)
					v.facePos = v.cf:PointToObjectSpace(hb.Position + Vector3.new(0, 0.7, 0))
				elseif v.obj.hrp then
					local head = v.obj.model:FindFirstChild("Head")
					if head then
						v.facePos = v.cf:PointToObjectSpace(head.Position)
					end
				end
			end
		end
	end)
end

function MV.get(id)
	for _, v in pairs(views) do
		if v.id == id then
			return v
		end
	end
	return nil
end

function MV.all()
	return views
end

function MV.jumpscare(id, dur)
	local v = MV.get(id)
	if not v then
		return false
	end
	-- 원래 모델은 그대로 두고, 화면용 복제를 하나 더 만든다
	local copy = { root = v.root, obj = nil, cf = v.cf, id = -1, kind = v.kind, facePos = v.facePos }
	if v.kind == "mirror" then
		copy.obj = buildClone(v.root:GetAttribute("Clone")) or MK.build("student", { grin = true })
	else
		copy.obj = MK.build(v.kind)
	end
	copy.obj.model.Parent = container
	copy.scare = { t0 = os.clock() }
	local fake = Instance.new("Part")
	fake.Name = "ScareRoot"
	views[fake] = copy
	task.delay(dur or 2, function()
		views[fake] = nil
		copy.obj:destroy()
		fake:Destroy()
	end)
	return true
end

-- 아무 괴물 하나를 즉석으로 만들어 점프스케어 (괴물 뿌리가 없을 때)
function MV.jumpscareKind(kind, dur)
	local copy = { root = nil, cf = CFrame.new(), id = -1, kind = kind }
	copy.obj = MK.build(kind)
	copy.obj.model.Parent = container
	-- 얼굴 위치 계산
	copy.obj:step(0, CFrame.new(), 0)
	local hb = copy.obj.rig:boneWorld(copy.obj.faceBone or "root")
	copy.facePos = hb.Position + Vector3.new(0, 0.7, 0)
	copy.scare = { t0 = os.clock() }
	local fake = Instance.new("Part")
	fake.Name = "ScareRoot"
	fake:SetAttribute("State", "attack")
	views[fake] = copy
	task.delay(dur or 2, function()
		views[fake] = nil
		copy.obj:destroy()
		fake:Destroy()
	end)
end

return MV
