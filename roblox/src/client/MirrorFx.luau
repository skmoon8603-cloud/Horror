--!nonstrict
-- 화장실 거울: 거울 뒤에 반사된 화장실을 만들고, 사람들의 반사를 움직인다.
local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Debris = game:GetService("Debris")

local Shared = RS:WaitForChild("Shared")
local Config = require(Shared.Config)
local MK = require(Shared.ModelKit)

local S = Config.TILE
local H = Config.WALL_H

local FX = {}
local world -- 반사 세계 폴더
local L
local room
local planeZ = S
local refl = {} -- [player] = { model, hrp, mot, src }
local history = {} -- 지연 반사용
local crowd = {}
local stageState = "normal"
local targetUid = 0
local conn

local function reflectCF(cf)
	local x, y, z, r00, r01, r02, r10, r11, r12, r20, r21, r22 = cf:GetComponents()
	return CFrame.new(x, y, 2 * planeZ - z, r00, r01, -r02, r10, r11, -r12, -r20, -r21, r22)
end

local function clear()
	if world then
		world:Destroy()
	end
	world = nil
	for _, r in pairs(refl) do
		if r.model then
			r.model:Destroy()
		end
	end
	refl = {}
	history = {}
	crowd = {}
	stageState = "normal"
	targetUid = 0
end

local function makeReflection(plr)
	local char = plr.Character
	if not char or not char:FindFirstChild("HumanoidRootPart") then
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
		if d:IsA("Script") or d:IsA("LocalScript") or d:IsA("Sound") or d:IsA("Light") or d:IsA("Animator") or d:IsA("ProximityPrompt") or d:IsA("ForceField") then
			d:Destroy()
		elseif d:IsA("BasePart") then
			d.CanCollide = false
			d.CanQuery = false
			d.CanTouch = false
			d.LocalTransparencyModifier = 0
		end
	end
	local hum = clone:FindFirstChildOfClass("Humanoid")
	if hum then
		hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
		hum.PlatformStand = true
	end
	local hrp = clone:FindFirstChild("HumanoidRootPart")
	hrp.Anchored = true
	local mot = {}
	for _, d in ipairs(clone:GetDescendants()) do
		if d:IsA("Motor6D") then
			mot[d.Name] = d
		end
	end
	local src = {}
	for _, d in ipairs(char:GetDescendants()) do
		if d:IsA("Motor6D") then
			src[d.Name] = d
		end
	end
	clone.Parent = world
	return { model = clone, hrp = hrp, mot = mot, src = src, char = char }
end

local function grinFace(r)
	local head = r.model:FindFirstChild("Head")
	if head and not head:FindFirstChild("GrinFace") then
		local face = head:FindFirstChildOfClass("Decal")
		if face then
			face:Destroy()
		end
		local g = MK.canvasOn(head, Enum.NormalId.Front, head.Size.X, head.Size.Y, { pps = 110, light = 0.8 })
		g.gui.Name = "GrinFace"
		MK.faceGrin(g)
	end
end

function FX.setup(layout)
	clear()
	L = layout
	if not L or not L.mirror then
		return
	end
	room = L.rooms[L.mirror.room]
	local map = workspace:WaitForChild("Map", 10)
	if not map then
		return
	end
	world = Instance.new("Folder")
	world.Name = "MirrorWorld"
	world.Parent = workspace
	-- 반사된 화장실 껍데기
	local x0, x1 = room.x0 * S, (room.x1 + 1) * S
	local z0, z1 = room.y0 * S, (room.y1 + 1) * S
	local rz0, rz1 = 2 * planeZ - z1, 2 * planeZ - z0
	local function box(a0, b0, c0, a1, b1, c1, col, mat)
		local p = Instance.new("Part")
		p.Anchored = true
		p.CanCollide = false
		p.CanQuery = false
		p.CanTouch = false
		p.Size = Vector3.new(math.abs(a1 - a0), math.abs(b1 - b0), math.abs(c1 - c0))
		p.CFrame = CFrame.new((a0 + a1) / 2, (b0 + b1) / 2, (c0 + c1) / 2)
		p.Color = col
		p.Material = mat or Enum.Material.SmoothPlastic
		p.Parent = world
		return p
	end
	local wall = Color3.fromRGB(205, 214, 216)
	box(x0, -1, rz0, x1, 0, rz1, Color3.fromRGB(160, 172, 176), Enum.Material.CeramicTiles)
	box(x0, H, rz0, x1, H + 1, rz1, Color3.fromRGB(200, 200, 196), Enum.Material.Plaster)
	box(x0 - 1, 0, rz0, x0, H, rz1, wall, Enum.Material.Plaster)
	box(x1, 0, rz0, x1 + 1, H, rz1, wall, Enum.Material.Plaster)
	box(x0, 0, rz0 - 1, x1, H, rz0, wall, Enum.Material.Plaster)
	for _, d in ipairs(room.doors) do
		box(d.x * S + 1, 0, rz0 - 0.9, (d.x + 1) * S - 1, 9, rz0 + 0.05, Color3.fromRGB(4, 4, 6))
	end
	-- 방 안 물건 복제
	for _, d in ipairs(map:GetDescendants()) do
		if d:IsA("BasePart") and d:GetAttribute("Room") == room.id and d.Name ~= "Mirror" and d.Name ~= "MirrorWall" then
			local ok, c = pcall(function()
				local cl = d:Clone()
				for _, ch in ipairs(cl:GetChildren()) do
					if ch:IsA("BasePart") or ch:IsA("ProximityPrompt") then
						ch:Destroy()
					end
				end
				return cl
			end)
			if ok and c then
				c.CFrame = reflectCF(d.CFrame)
				c.CanCollide = false
				c.Parent = world
			end
		end
	end
	if conn then
		conn:Disconnect()
	end
	conn = RunService.RenderStepped:Connect(FX.update)
end

local function inRoomArea(pos)
	if not room then
		return false
	end
	return pos.X > room.x0 * S - 4 and pos.X < (room.x1 + 1) * S + 4 and pos.Z > planeZ - 2 and pos.Z < (room.y1 + 2) * S + 6
end

function FX.update(dt)
	if not world or not room then
		return
	end
	local cam = workspace.CurrentCamera
	local near = inRoomArea(cam.CFrame.Position)
	local lp = Players.LocalPlayer
	local stare = lp:GetAttribute("Stare") or 0
	for _, plr in ipairs(Players:GetPlayers()) do
		local char = plr.Character
		local hrp = char and char:FindFirstChild("HumanoidRootPart")
		local r = refl[plr]
		if r and r.char ~= char then
			r.model:Destroy()
			refl[plr] = nil
			r = nil
		end
		if near and hrp and inRoomArea(hrp.Position) and not (stageState == "burst" and plr.UserId == targetUid) then
			if not r then
				r = makeReflection(plr)
				refl[plr] = r
			end
			if r then
				r.model.Parent = world
				local h = history[plr] or {}
				history[plr] = h
				table.insert(h, { t = os.clock(), cf = hrp.CFrame, tr = {} })
				for n, m in pairs(r.src) do
					h[#h].tr[n] = m.Transform
				end
				while #h > 90 do
					table.remove(h, 1)
				end
				local sample = h[#h]
				local isMe = plr == lp
				-- 오래 바라볼수록 거울 속 내가 늦게 따라온다
				local delay = 0
				if isMe and stare > 0.8 then
					delay = math.min(0.8, (stare - 0.8) * 0.5)
				end
				if delay > 0 then
					for i = #h, 1, -1 do
						if os.clock() - h[i].t >= delay then
							sample = h[i]
							break
						end
					end
				end
				local cf = reflectCF(sample.cf)
				if (isMe and stare > 2.2) or (stageState == "grin" and plr.UserId == targetUid) then
					-- 따라 하지 않고 나를 똑바로 쳐다본다
					local p = cf.Position
					local look = (cam.CFrame.Position - p) * Vector3.new(1, 0, 1)
					if look.Magnitude > 0.1 then
						cf = CFrame.lookAt(p, p + look)
					end
				end
				r.hrp.CFrame = cf
				for n, m in pairs(r.mot) do
					local tr = sample.tr[n]
					if tr then
						m.Transform = tr
					end
				end
				if stageState == "grin" and plr.UserId == targetUid then
					grinFace(r)
					local neck = r.mot.Neck
					if neck then
						neck.Transform = CFrame.Angles(0, 0, math.sin(os.clock() * 2) * 0.4)
					end
				end
			end
		elseif r then
			r.model.Parent = nil
		end
	end
	for _, c in ipairs(crowd) do
		c.obj:step(dt, c.cf, 0)
	end
end

function FX.event(stage, uid)
	if not world or not room then
		return
	end
	targetUid = uid
	stageState = stage
	if stage == "grin" then
		-- 거울 속에 웃는 아이들이 몰려와 유리에 얼굴을 붙인다
		for i = 1, 4 do
			local o = MK.build("student", { girl = i % 2 == 0, grin = true, hair = i == 3 and Color3.fromRGB(60, 40, 30) or nil })
			o:setState("press")
			local x = room.x0 * S + S + 2 + (i - 1) * ((room.x1 - room.x0 - 1) * S - 4) / 3
			local pos = Vector3.new(x, 0, planeZ - 1.6 - (i % 2) * 1.2)
			o.model.Parent = world
			table.insert(crowd, { obj = o, cf = CFrame.lookAt(pos, pos + Vector3.new(0, 0, 1)) })
		end
		if Config.SOUNDS.giggle ~= "" then
			local s = Instance.new("Sound")
			s.SoundId = Config.SOUNDS.giggle
			s.Volume = 1
			s.Parent = workspace
			s:Play()
			Debris:AddItem(s, 6)
		end
	elseif stage == "burst" then
		-- 유리 파편
		local x0, x1 = room.x0 * S + S, room.x1 * S
		for i = 1, 40 do
			local p = Instance.new("Part")
			p.Size = Vector3.new(0.2 + math.random() * 0.8, 0.2 + math.random() * 0.8, 0.05)
			p.Material = Enum.Material.Glass
			p.Color = Color3.fromRGB(210, 225, 230)
			p.Transparency = 0.3
			p.CanCollide = true
			p.CanQuery = false
			p.CFrame = CFrame.new(x0 + math.random() * (x1 - x0), 3.8 + math.random() * 6, planeZ + 0.2) * CFrame.Angles(math.random() * 6, math.random() * 6, 0)
			p.AssemblyLinearVelocity = Vector3.new((math.random() - 0.5) * 20, math.random() * 10, 15 + math.random() * 25)
			p.Parent = workspace
			Debris:AddItem(p, 5)
		end
		if Config.SOUNDS.glass ~= "" then
			local s = Instance.new("Sound")
			s.SoundId = Config.SOUNDS.glass
			s.Volume = 1.5
			s.Parent = workspace
			s:Play()
			Debris:AddItem(s, 5)
		end
	end
end

function FX.clear()
	clear()
end

return FX
