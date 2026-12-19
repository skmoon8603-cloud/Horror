--!nonstrict
-- 44교시 생존수업 (팬게임) - 서버
local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Lighting = game:GetService("Lighting")
local TweenService = game:GetService("TweenService")

local Shared = RS:WaitForChild("Shared")
-- 국어 괴물 3D 모델: 서버가 KorMeshLive 를 만들어 클라이언트로 복제한다
task.spawn(function()
	local ok, model = pcall(function()
		return require(script.KorMeshBuild).run(require(script.KorMeshData))
	end)
	if not ok then
		warn("[KorMesh] 만들기 실패:", model)
		model = nil
	end
	if RunService:IsStudio() then
		print("[서버] KorMeshLive:", model and #model:GetChildren() or "실패")
	end
end)
local Config = require(Shared.Config)
local Grid = require(Shared.Grid)
local MB = require(script.MapBuilder)
local Data = require(script.Data)

local S = Config.TILE
local V = Vector3.new
local rng = Random.new()

-- ===== 통신 =====
local remotes = Instance.new("Folder")
remotes.Name = "Remotes"
local Net = Instance.new("RemoteEvent")
Net.Name = "Net"
Net.Parent = remotes
local Act = Instance.new("RemoteEvent")
Act.Name = "Act"
Act.Parent = remotes
remotes.Parent = RS

local State = Instance.new("Folder")
State.Name = "GameState"
State.Parent = RS

local monstersFolder = Instance.new("Folder")
monstersFolder.Name = "Monsters"
monstersFolder.Parent = workspace

-- ===== 조명 =====
Lighting.ClockTime = 0
Lighting.Brightness = 0
Lighting.Ambient = Color3.fromRGB(62, 62, 70)
Lighting.OutdoorAmbient = Color3.fromRGB(20, 20, 24)
Lighting.EnvironmentDiffuseScale = 0
Lighting.EnvironmentSpecularScale = 0.2
Lighting.GlobalShadows = true
Lighting.FogStart = 20
Lighting.FogEnd = 180
Lighting.FogColor = Color3.fromRGB(8, 8, 10)
local cc = Instance.new("ColorCorrectionEffect")
cc.Name = "Mood"
cc.Saturation = -0.25
cc.Contrast = 0.12
cc.Brightness = 0.02
cc.Parent = Lighting
local bloom = Instance.new("BloomEffect")
bloom.Intensity = 0.4
bloom.Size = 20
bloom.Threshold = 1.6
bloom.Parent = Lighting
local atm = Instance.new("Atmosphere")
atm.Density = 0.32
atm.Offset = 0
atm.Color = Color3.fromRGB(30, 30, 34)
atm.Decay = Color3.fromRGB(10, 10, 12)
atm.Glare = 0
atm.Haze = 1.5
atm.Parent = Lighting

Players.CharacterAutoLoads = false

-- ===== 게임 상태 =====
local G = {
	floor = 1,
	seed = rng:NextInteger(1000, 999999),
	L = nil,
	info = nil,
	rules = {},
	phase = "none",
	phaseEnd = 0,
	keyFound = false,
	doorOpen = false,
	busy = false,
	started = false,
	runCp = 1,
	activeAt = 0,
	monsters = {},
	nextId = 0,
	quizzes = {},
	fold = nil,
	nextFold = 0,
	bc = nil,
	nextBc = 0,
	whistle = nil,
	nextWhistle = 0,
	mirrorUsed = false,
	mirrorSeq = nil,
}
local PS = {} -- [player] = 상태

local function now()
	return workspace:GetServerTimeNow()
end

local function diff()
	return Config.difficulty(G.floor)
end

local function setAttr(plr, k, v)
	if plr and plr.Parent then
		plr:SetAttribute(k, v)
	end
end

local function msgAll(text, color)
	Net:FireAllClients("msg", { text = text, color = color })
end
local function msg(plr, text, color)
	Net:FireClient(plr, "msg", { text = text, color = color })
end

local function roomOfTile(x, y)
	return Grid.roomAt(G.L, x, y)
end

local function alivePlayers()
	local out = {}
	for plr, ps in pairs(PS) do
		if ps.alive and ps.hrp and ps.hrp.Parent then
			table.insert(out, ps)
		end
	end
	return out
end

-- ===== 괴물 =====
local function spawnMonster(kind, tx, ty, state)
	G.nextId += 1
	local root = Instance.new("Part")
	root.Name = kind
	root.Size = V(1, 1, 1)
	root.Transparency = 1
	root.Anchored = true
	root.CanCollide = false
	root.CanQuery = false
	root.CanTouch = false
	root:SetAttribute("Id", G.nextId)
	root:SetAttribute("Kind", kind)
	root:SetAttribute("State", state or "idle")
	local m = {
		id = G.nextId,
		kind = kind,
		root = root,
		pos = Grid.toWorld(tx, ty),
		yaw = rng:NextNumber() * math.pi * 2,
		yawT = nil,
		state = state or "idle",
		path = nil,
		pathT = 0,
		data = {},
		spd = 0,
		born = now(),
		st = 0,
	}
	m.yawT = m.yaw
	root.CFrame = CFrame.new(m.pos) * CFrame.Angles(0, m.yaw, 0)
	root.Parent = monstersFolder
	G.monsters[m.id] = m
	return m
end

local function setState(m, s)
	if m.state ~= s then
		m.state = s
		m.st = 0
		m.root:SetAttribute("State", s)
	end
end

local function removeMonster(m)
	G.monsters[m.id] = nil
	if m.root then
		m.root:Destroy()
	end
end

local function clearMonsters()
	for _, m in pairs(G.monsters) do
		m.root:Destroy()
	end
	G.monsters = {}
end

local function tileOf(pos)
	return Grid.toTile(pos)
end

local function faceTo(m, pos)
	local d = pos - m.pos
	if d.Magnitude > 0.01 then
		m.yawT = math.atan2(-d.X, -d.Z)
	end
end

local function stepPath(m, dt, spd)
	m.spd = 0
	if not m.path or #m.path == 0 then
		return true
	end
	local budget = spd * dt
	while budget > 0 and #m.path > 0 do
		local n = m.path[1]
		local tp = Grid.toWorld(n.x, n.y)
		local d = V(tp.X - m.pos.X, 0, tp.Z - m.pos.Z)
		local dist = d.Magnitude
		if dist <= budget then
			m.pos = V(tp.X, 0, tp.Z)
			budget -= dist
			table.remove(m.path, 1)
		else
			local dir = d / dist
			m.pos += dir * budget
			budget = 0
			m.yawT = math.atan2(-dir.X, -dir.Z)
		end
	end
	m.spd = spd
	return #m.path == 0
end

local function moveDirect(m, dt, spd, target)
	local d = V(target.X - m.pos.X, 0, target.Z - m.pos.Z)
	local dist = d.Magnitude
	if dist < 0.05 then
		return
	end
	local step = math.min(dist, spd * dt)
	m.pos += d / dist * step
	m.yawT = math.atan2(-d.X, -d.Z)
	m.spd = spd
end

local function pathTo(m, tx, ty, ok)
	local mx, my = tileOf(m.pos)
	m.path = Grid.bfs(G.L, mx, my, tx, ty, ok)
	return m.path ~= nil
end

-- 플레이어 쫓기 (가까우면 직선으로)
local function chase(m, dt, ps, spd, ok)
	local d = V(ps.pos.X - m.pos.X, 0, ps.pos.Z - m.pos.Z)
	local mx, my = tileOf(m.pos)
	if d.Magnitude < S * 1.3 and Grid.los(G.L, mx, my, ps.tx, ps.ty) then
		moveDirect(m, dt, spd, ps.pos)
		return
	end
	m.pathT -= dt
	if m.pathT <= 0 or not m.path or #m.path == 0 then
		m.pathT = 0.35
		pathTo(m, ps.tx, ps.ty, ok)
	end
	stepPath(m, dt, spd)
end

local function wander(m, dt, spd, ok, pick)
	if not m.path or #m.path == 0 then
		m.data.wait = (m.data.wait or 0) - dt
		m.spd = 0
		if m.data.wait > 0 then
			return
		end
		m.data.wait = rng:NextNumber() * 2.5
		local tx, ty = pick()
		if tx then
			pathTo(m, tx, ty, ok)
		end
		return
	end
	stepPath(m, dt, spd)
end

local function randomTile(filter)
	local L = G.L
	for _ = 1, 60 do
		local x = rng:NextInteger(1, L.W - 2)
		local y = rng:NextInteger(1, L.H - 2)
		if Grid.walkable(L, x, y) and (not filter or filter(x, y)) then
			return x, y
		end
	end
	return nil
end

local function horizDist(a, b)
	return V(a.X - b.X, 0, a.Z - b.Z).Magnitude
end

-- ===== 죽음 =====
local killPlayer

local function respawnCharacter(plr, idx)
	local ps = PS[plr]
	if not ps then
		return
	end
	ps.alive = false
	ps.hidden = false
	ps.locker = nil
	pcall(function()
		plr:LoadCharacter()
	end)
	local char = plr.Character
	if not char then
		return
	end
	local hrp = char:WaitForChild("HumanoidRootPart", 5)
	local hum = char:WaitForChild("Humanoid", 5)
	if not hrp or not hum then
		return
	end
	local st = G.L.start
	local pos = Grid.toWorld(st.x, st.y, 3.2) + V(((idx or 1) - 1) % 3 * 2.2 - 2.2, 0, math.floor(((idx or 1) - 1) / 3) * 2.5 - 1.2)
	char:PivotTo(CFrame.lookAt(pos, pos + V(1, 0, 0)))
	hum.WalkSpeed = Config.WALK
	hum.UseJumpPower = true
	hum.JumpPower = 0
	hum.BreakJointsOnDeath = false
	local head = char:FindFirstChild("Head")
	if head and not head:FindFirstChild("Flashlight") then
		local att = Instance.new("Attachment")
		att.Name = "FlashAtt"
		att.Position = V(0, 0, -0.6)
		att.Parent = head
		local sl = Instance.new("SpotLight")
		sl.Name = "Flashlight"
		sl.Range = 40
		sl.Angle = 50
		sl.Brightness = 2.2
		sl.Color = Color3.fromRGB(255, 244, 220)
		sl.Shadows = true
		sl.Face = Enum.NormalId.Front
		sl.Parent = head
	end
	ps.char = char
	ps.hrp = hrp
	ps.hum = hum
	ps.alive = true
	ps.bleed = false
	ps.bleedT = 0
	ps.exposure = 0
	ps.stare = 0
	ps.eye = {}
	ps.pen = 0
	ps.runT = 0
	ps.graceUntil = now() + 2
	setAttr(plr, "Alive", true)
	setAttr(plr, "Hidden", false)
	setAttr(plr, "Bleed", false)
	setAttr(plr, "Penalty", 0)
	setAttr(plr, "Exposure", 0)
	setAttr(plr, "HasPE", ps.hasPE)
	setAttr(plr, "Bands", ps.bands)
	hum.Died:Connect(function()
		if ps.alive and ps.char == char then
			killPlayer(plr, "kor", nil)
		end
	end)
end

local function freeLocker(ps)
	if ps.locker then
		ps.locker.occupant = nil
		ps.locker = nil
	end
	ps.hidden = false
	setAttr(ps.plr, "Hidden", false)
	setAttr(ps.plr, "Locker", 0)
end

killPlayer = function(plr, kind, m, extra)
	local ps = PS[plr]
	if not ps or not ps.alive or G.busy then
		return
	end
	ps.alive = false
	freeLocker(ps)
	setAttr(plr, "Alive", false)
	if m then
		setState(m, "attack")
		m.data.attackUntil = now() + 1.6
		if ps.hrp then
			faceTo(m, ps.hrp.Position)
		end
	end
	Net:FireClient(plr, "dead", { kind = kind, mid = m and m.id or 0, extra = extra })
	msgAll(plr.DisplayName .. " 이(가) 사라졌다...", Color3.fromRGB(220, 60, 60))
	local char = ps.char
	if ps.hrp then
		ps.hrp.Anchored = true
	end
	task.delay(2.6, function()
		if char and char.Parent and not ps.alive then
			char:Destroy()
		end
	end)
end

-- ===== 층 만들기 =====
local buildFloor

local function setPhase(p, dur)
	G.phase = p
	G.phaseEnd = now() + dur
	State:SetAttribute("Phase", p)
	State:SetAttribute("PhaseEnd", G.phaseEnd)
end

local function spawnPersistent()
	local L = G.L
	local has = L.has
	for _, r in ipairs(L.rooms) do
		if r.type == "sci" and has.sci then
			local m = spawnMonster("sci", math.floor((r.x0 + r.x1) / 2), math.floor((r.y0 + r.y1) / 2), "idle")
			m.data.home = r
		elseif r.type == "gym" and has.gym then
			local m = spawnMonster("pe", math.floor((r.x0 + r.x1) / 2), math.floor((r.y0 + r.y1) / 2), "idle")
			m.data.home = r
		elseif r.type == "nurse" and has.nurse then
			local m = spawnMonster("nurse", r.x0 + 1, r.band == 1 and r.y0 + 1 or r.y1 - 1, "idle")
			m.data.home = r
			m.data.hx, m.data.hy = r.x0 + 1, r.band == 1 and r.y0 + 1 or r.y1 - 1
		end
	end
	if has.ball then
		local n = 2 + math.floor(G.floor / 25)
		local gym
		for _, r in ipairs(L.rooms) do
			if r.type == "gym" then
				gym = r
			end
		end
		for i = 1, n do
			local x, y
			if gym and i <= 2 then
				x, y = rng:NextInteger(gym.x0 + 1, gym.x1 - 1), rng:NextInteger(gym.y0 + 1, gym.y1 - 1)
			else
				x, y = randomTile(function(xx, yy)
					local r = roomOfTile(xx, yy)
					return r and r.type == "hall" and xx > 8
				end)
			end
			if x then
				spawnMonster("ball", x, y, "idle")
			end
		end
	end
end

-- 사물함에서 나가기 (프롬프트 또는 스페이스바)
local function leaveLocker(ps)
	local lk = ps.locker
	if not ps.hidden or not lk or not ps.hrp then
		return
	end
	freeLocker(ps)
	ps.hrp.Anchored = false
	ps.char:PivotTo(lk.exitCF)
end

local function bindPrompts()
	local info = G.info
	for i, lk in ipairs(info.lockers) do
		lk.index = i
		lk.prompt.Triggered:Connect(function(plr)
			local ps = PS[plr]
			if not ps or not ps.alive or not ps.hrp then
				return
			end
			if ps.hidden and ps.locker == lk then
				leaveLocker(ps)
			elseif not ps.hidden and lk.occupant == nil then
				lk.occupant = plr
				ps.locker = lk
				ps.hidden = true
				ps.hiddenAt = now()
				ps.hrp.Anchored = true
				ps.char:PivotTo(lk.hideCF)
				setAttr(plr, "Hidden", true)
				setAttr(plr, "Locker", i)
			elseif lk.occupant ~= nil then
				msg(plr, "누군가 이미 숨어 있다.")
			end
		end)
	end
	for _, it in ipairs(info.items) do
		it.prompt.Triggered:Connect(function(plr)
			local ps = PS[plr]
			if not ps or not ps.alive then
				return
			end
			if it.kind == "drawer" then
				if it.opened then
					return
				end
				it.opened = true
				it.prompt.Enabled = false
				it.open()
				if it.hasKey and not G.keyFound then
					G.keyFound = true
					State:SetAttribute("KeyFound", true)
					msgAll(plr.DisplayName .. " 이(가) 서랍에서 계단 열쇠를 찾았다!", Color3.fromRGB(255, 220, 90))
				else
					msg(plr, "서랍이 비어 있다.", Color3.fromRGB(170, 170, 170))
				end
			elseif it.kind == "pe" then
				if ps.hasPE then
					msg(plr, "이미 체육복을 입고 있다.")
					return
				end
				ps.hasPE = true
				setAttr(plr, "HasPE", true)
				msg(plr, "체육복을 입었다.", Color3.fromRGB(120, 180, 255))
			elseif it.kind == "band" then
				ps.bands += 1
				setAttr(plr, "Bands", ps.bands)
				it.part:Destroy()
				msg(plr, "밴드를 주웠다. (" .. ps.bands .. "개)", Color3.fromRGB(255, 255, 255))
			end
		end)
	end
	if info.stairPrompt then
		info.stairPrompt.Triggered:Connect(function(plr)
			local ps = PS[plr]
			if not ps or not ps.alive or G.doorOpen then
				return
			end
			if not G.keyFound then
				msg(plr, "잠겨 있다. 열쇠가 필요하다.")
				return
			end
			G.doorOpen = true
			G.L.doorOpen = true
			State:SetAttribute("DoorOpen", true)
			local door = info.stairDoor
			door.CanCollide = false
			info.stairPrompt.Enabled = false
			TweenService:Create(door, TweenInfo.new(1.2), { CFrame = door.CFrame * CFrame.new(3.8, 0, 0), Transparency = 0.2 }):Play()
			if info.downPrompt then
				info.downPrompt.Enabled = true
			end
			if info.exitPrompt then
				info.exitPrompt.Enabled = true
			end
			msgAll("계단 문이 열렸다.", Color3.fromRGB(120, 255, 140))
		end)
	end
	if info.downPrompt then
		info.downPrompt.Triggered:Connect(function(plr)
			local ps = PS[plr]
			if ps and ps.alive and G.doorOpen and not G.busy then
				buildFloor(G.floor + 1, true)
			end
		end)
	end
	if info.exitPrompt then
		info.exitPrompt.Triggered:Connect(function(plr)
			local ps = PS[plr]
			if ps and ps.alive and G.doorOpen and not G.busy then
				G.busy = true
				for p, _ in pairs(PS) do
					Data.save(p, { clear = (Data.get(p).clear or 0) + 1, best = Config.MAX_FLOOR, cp = 1 })
				end
				Net:FireAllClients("win", { floor = G.floor })
				task.delay(14, function()
					G.busy = false
					G.runCp = 1
					buildFloor(1, true)
				end)
			end
		end)
	end
end

buildFloor = function(n, withFade)
	G.busy = true
	if withFade then
		Net:FireAllClients("fade", { t = 1.2 })
		task.wait(1.3)
	end
	clearMonsters()
	if G.info and G.info.folder then
		G.info.folder:Destroy()
	end
	G.floor = math.clamp(n, 1, Config.MAX_FLOOR)
	if (G.floor - 1) % Config.CHECKPOINT_EVERY == 0 and G.floor > G.runCp then
		G.runCp = G.floor
		for p, _ in pairs(PS) do
			Data.save(p, { cp = G.floor })
		end
		task.delay(3, function()
			msgAll("체크포인트: " .. Config.floorLabel(G.floor) .. " (죽으면 여기서 다시 시작)", Color3.fromRGB(120, 255, 140))
		end)
	end
	for p, _ in pairs(PS) do
		Data.save(p, { best = G.floor })
	end
	local L = Grid.generate(G.floor, G.seed)
	G.L = L
	G.rules = L.has
	G.keyFound = false
	G.doorOpen = false
	G.quizzes = {}
	G.fold = nil
	G.bc = nil
	G.whistle = nil
	G.mirrorUsed = false
	G.mirrorSeq = nil
	G.info = MB.build(L, workspace)
	bindPrompts()
	local t = now()
	G.activeAt = t + Config.GRACE
	G.nextFold = t + Config.GRACE + rng:NextNumber(10, 20)
	G.nextBc = t + Config.GRACE + rng:NextNumber(25, 45)
	G.nextWhistle = t + Config.GRACE + 6
	if L.has.bell then
		setPhase("break", Config.GRACE + Config.BREAK_TIME)
	else
		setPhase("none", 0)
	end
	State:SetAttribute("Floor", G.floor)
	State:SetAttribute("Seed", G.seed)
	State:SetAttribute("KeyFound", false)
	State:SetAttribute("DoorOpen", false)
	if not L.needKey then
		-- 열쇠가 없는 층: 계단 문이 처음부터 열려 있다
		G.doorOpen = true
		L.doorOpen = true
		State:SetAttribute("DoorOpen", true)
		if G.info.downPrompt then
			G.info.downPrompt.Enabled = true
		end
		if G.info.exitPrompt then
			G.info.exitPrompt.Enabled = true
		end
	end
	State:SetAttribute("Checkpoint", G.runCp)
	State:SetAttribute("ActiveAt", G.activeAt)
	-- 대기실의 분위기: 깊을수록 어둡고 붉게
	local tw = L.twist
	Lighting.Ambient = Color3.fromRGB(62, 62, 70):Lerp(Color3.fromRGB(56, 44, 36), tw)
	cc.TintColor = Color3.new(1, 1, 1):Lerp(Color3.fromRGB(255, 225, 190), tw)
	atm.Density = 0.32 + tw * 0.2
	spawnPersistent()
	local idx = 0
	local pending = 0
	for plr, ps in pairs(PS) do
		idx += 1
		pending += 1
		task.spawn(function()
			pcall(respawnCharacter, plr, idx)
			pending -= 1
		end)
	end
	local waited = 0
	while pending > 0 and waited < 8 do
		waited += task.wait(0.1)
	end
	task.wait(0.2)
	Net:FireAllClients("floor", { floor = G.floor, seed = G.seed, rules = L.rules })
	G.busy = false
end

-- ===== 각 괴물의 행동 =====
local function okAny(x, y)
	if not Grid.walkable(G.L, x, y) then
		return false
	end
	local r = roomOfTile(x, y)
	return r ~= nil and r.type ~= "stair" and r.type ~= "exit"
end
local function okKor(x, y)
	if not Grid.walkable(G.L, x, y) then
		return false
	end
	local r = roomOfTile(x, y)
	if not r or r.type == "stair" or r.type == "exit" then
		return false
	end
	if r.type == "class" then
		return false
	end
	return true
end
local function okRoom(room)
	return function(x, y)
		if Grid.tile(G.L, x, y) ~= Grid.FLOOR then
			return false
		end
		local r = roomOfTile(x, y)
		return r == room
	end
end
local function inClass(ps)
	local r = roomOfTile(ps.tx, ps.ty)
	return r ~= nil and r.type == "class"
end
local function hallPick()
	return randomTile(function(x, y)
		local r = roomOfTile(x, y)
		return r and r.type == "hall"
	end)
end

local function nearest(m, filter, maxD)
	local best, bd = nil, maxD or math.huge
	for _, ps in ipairs(alivePlayers()) do
		if not ps.hidden and (not filter or filter(ps)) then
			local d = horizDist(ps.pos, m.pos)
			if d < bd then
				best, bd = ps, d
			end
		end
	end
	return best, bd
end

local function canSee(m, ps, maxD)
	if horizDist(ps.pos, m.pos) > (maxD or 60) then
		return false
	end
	local mx, my = tileOf(m.pos)
	return Grid.los(G.L, mx, my, ps.tx, ps.ty)
end

local function tryKill(m, ps, kind, range)
	if ps and ps.alive and not ps.hidden and now() > (ps.graceUntil or 0) then
		if horizDist(ps.pos, m.pos) < (range or 3.4) and math.abs(ps.pos.Y - 3) < 6 then
			killPlayer(ps.plr, kind, m)
			return true
		end
	end
	return false
end

local AI = {}

-- 국어 괴물: 수업 중 복도에 있는 학생을 데려간다
AI.kor = function(m, dt)
	if m.state == "quiz" or m.state == "point" then
		local q = G.quizzes[m.id]
		if q then
			faceTo(m, q.center)
		end
		return
	end
	if m.state == "leave" then
		if now() > (m.data.leaveAt or 0) then
			removeMonster(m)
		end
		return
	end
	if now() < (m.data.wakeAt or 0) then
		m.spd = 0
		return
	end
	local target = nearest(m, function(ps)
		return not inClass(ps)
	end)
	if target then
		setState(m, "hunt")
		chase(m, dt, target, 21 * diff(), okKor)
		tryKill(m, target, "kor", 3.6)
	else
		setState(m, "idle")
		wander(m, dt, 5, okKor, hallPick)
	end
end

-- 과학 괴물
AI.sci = function(m, dt)
	local d = m.data
	if m.state == "retreat" then
		if now() > d.retreatUntil then
			setState(m, "idle")
			m.path = nil
		else
			stepPath(m, dt, 9)
		end
		return
	end
	if m.state == "lock" then
		local ps = d.target
		if not ps or not ps.alive or ps.hidden or now() > d.lockUntil then
			setState(m, "idle")
			d.target = nil
			m.path = nil
			return
		end
		chase(m, dt, ps, 20 * diff(), okAny)
		tryKill(m, ps, "sci", 3.6)
		return
	end
	-- 등 돌리고 뛰는 학생을 찾는다
	for _, ps in ipairs(alivePlayers()) do
		if not ps.hidden and canSee(m, ps, 42) then
			local toM = V(m.pos.X - ps.pos.X, 0, m.pos.Z - ps.pos.Z)
			if toM.Magnitude > 0.1 then
				local facing = ps.look:Dot(toM.Unit)
				if facing < -0.15 and ps.speed > Config.RUN_DETECT then
					setState(m, "lock")
					d.target = ps
					d.lockUntil = now() + 9
					m.path = nil
					msg(ps.plr, "등 뒤에서 불꽃이 커진다...", Color3.fromRGB(255, 140, 60))
					return
				end
			end
		end
	end
	local close = nearest(m, function(ps)
		return canSee(m, ps, 18)
	end, 18)
	if close then
		setState(m, "stalk")
		chase(m, dt, close, 6.5 * diff(), okAny)
		tryKill(m, close, "sci", 3.3)
	else
		setState(m, "idle")
		wander(m, dt, 5.5, okAny, function()
			if rng:NextNumber() < 0.5 and d.home then
				return rng:NextInteger(d.home.x0 + 1, d.home.x1 - 1), rng:NextInteger(d.home.y0 + 1, d.home.y1 - 1)
			end
			return hallPick()
		end)
	end
end

local function sciShout(ps)
	for _, m in pairs(G.monsters) do
		if m.kind == "sci" and m.state ~= "retreat" and m.state ~= "attack" then
			local toM = V(m.pos.X - ps.pos.X, 0, m.pos.Z - ps.pos.Z)
			if toM.Magnitude < 32 and canSee(m, ps, 32) and ps.look:Dot(toM.Unit) > 0.5 then
				setState(m, "retreat")
				m.data.retreatUntil = now() + 15
				m.data.target = nil
				local fx, fy = randomTile(function(x, y)
					return okAny(x, y) and horizDist(Grid.toWorld(x, y), ps.pos) > 60
				end)
				if fx then
					pathTo(m, fx, fy, okAny)
				end
				msg(ps.plr, "과학 선생님이 움찔하며 물러났다.", Color3.fromRGB(120, 170, 255))
			end
		end
	end
end

-- 체육 괴물
AI.pe = function(m, dt)
	local home = m.data.home
	local ok = okRoom(home)
	local function inGym(ps)
		local r = roomOfTile(ps.tx, ps.ty)
		return r == home
	end
	if m.state == "whistle" then
		m.spd = 0
		local w = G.whistle
		if w then
			local tgt = nearest(m, inGym)
			if tgt then
				faceTo(m, tgt.pos)
			end
			if now() > w.t0 + 0.6 then
				for _, ps in ipairs(alivePlayers()) do
					if inGym(ps) and not ps.hidden and ps.speed > 3.2 and now() > (ps.graceUntil or 0) then
						m.pos = ps.pos - ps.look * 2.5
						m.pos = V(m.pos.X, 0, m.pos.Z)
						killPlayer(ps.plr, "pe", m)
					end
				end
			end
		end
		return
	end
	local target = nearest(m, function(ps)
		return inGym(ps) and not ps.hasPE
	end)
	if target then
		setState(m, "hunt")
		chase(m, dt, target, 16 * diff(), ok)
		tryKill(m, target, "pe", 3.8)
	else
		setState(m, "idle")
		local watcher = nearest(m, inGym)
		if watcher then
			faceTo(m, watcher.pos)
			m.spd = 0
		else
			wander(m, dt, 4, ok, function()
				return rng:NextInteger(home.x0 + 1, home.x1 - 1), rng:NextInteger(home.y0 + 1, home.y1 - 1)
			end)
		end
	end
end

-- 공 괴물
AI.ball = function(m, dt)
	local d = m.data
	d.cd = math.max(0, (d.cd or 0) - dt)
	if m.state == "chase" then
		local ps = d.target
		if not ps or not ps.alive or ps.hidden or now() > d.chaseUntil then
			setState(m, "idle")
			d.target = nil
			m.path = nil
		else
			chase(m, dt, ps, 14 * diff(), okAny)
		end
	else
		wander(m, dt, 7, okAny, function()
			local x, y = tileOf(m.pos)
			for _ = 1, 10 do
				local nx, ny = x + rng:NextInteger(-6, 6), y + rng:NextInteger(-3, 3)
				if okAny(nx, ny) then
					return nx, ny
				end
			end
			return nil
		end)
	end
	-- 눈 마주침 / 부딪힘
	for _, ps in ipairs(alivePlayers()) do
		if not ps.hidden then
			local toM = V(m.pos.X - ps.pos.X, 0, m.pos.Z - ps.pos.Z)
			local dist = toM.Magnitude
			if dist < 28 and dist > 0.5 and canSee(m, ps, 28) and ps.look:Dot(toM.Unit) > 0.9 then
				ps.eye[m.id] = (ps.eye[m.id] or 0) + dt
				if ps.eye[m.id] > 1.3 and m.state ~= "chase" then
					setState(m, "chase")
					d.target = ps
					d.chaseUntil = now() + 10
					ps.eye[m.id] = 0
					msg(ps.plr, "공과 눈이 마주쳤다.", Color3.fromRGB(255, 120, 120))
				end
			else
				ps.eye[m.id] = math.max(0, (ps.eye[m.id] or 0) - dt)
			end
			if dist < 3.3 and d.cd <= 0 and now() > G.activeAt and now() > (ps.graceUntil or 0) then
				d.cd = 3
				if ps.bleed then
					killPlayer(ps.plr, "ball", m)
				else
					ps.bleed = true
					ps.bleedT = 0
					setAttr(ps.plr, "Bleed", true)
					local away = dist > 0.1 and -toM.Unit or ps.look * -1
					Net:FireClient(ps.plr, "hit", { dir = away })
					msg(ps.plr, "공에 맞았다! 피가 난다. 밴드를 붙여야 한다.", Color3.fromRGB(255, 80, 80))
					setState(m, "idle")
					d.target = nil
					m.path = nil
				end
			end
		end
	end
end

-- 보건 괴물: 피 냄새를 맡고 온다
AI.nurse = function(m, dt)
	local d = m.data
	local target = nil
	local best = 0
	for _, ps in ipairs(alivePlayers()) do
		if ps.bleed and ps.bleedT > 10 and not ps.hidden and ps.bleedT > best then
			target, best = ps, ps.bleedT
		end
	end
	if target then
		if m.state ~= "hunt" then
			msg(target.plr, "어디선가 바퀴 굴러가는 소리가 다가온다...", Color3.fromRGB(150, 230, 200))
		end
		setState(m, "hunt")
		chase(m, dt, target, 14 * diff(), okAny)
		tryKill(m, target, "nurse", 3.5)
	else
		local mx, my = tileOf(m.pos)
		if mx ~= d.hx or my ~= d.hy then
			setState(m, "walk")
			m.pathT -= dt
			if not m.path or #m.path == 0 then
				pathTo(m, d.hx, d.hy, okAny)
			end
			stepPath(m, dt, 7)
		else
			setState(m, "idle")
			m.spd = 0
		end
	end
end

-- 방송 괴물: 가만히 서서 부른다
AI.bcm = function(m, dt)
	m.spd = 0
	local tgt = nearest(m)
	if tgt then
		faceTo(m, tgt.pos)
	end
end

-- 거울 괴물: 거울에서 나온 '나'
AI.mirror = function(m, dt)
	local d = m.data
	if now() > d.untilT then
		removeMonster(m)
		return
	end
	if m.state == "emerge" then
		if now() > d.emergeUntil then
			setState(m, "hunt")
		end
		return
	end
	local ps = d.target
	if not ps or not ps.alive then
		ps = nearest(m)
		d.target = ps
	end
	if ps and not ps.hidden then
		chase(m, dt, ps, 18 * diff(), okAny)
		tryKill(m, ps, "mirror", 3.5)
	else
		wander(m, dt, 6, okAny, hallPick)
	end
end

-- 상벌점 괴물: 벌점 3점이면 데리러 온다
AI.pen = function(m, dt)
	local d = m.data
	local ps = d.target
	if not ps or not ps.alive or not ps.plr.Parent then
		removeMonster(m)
		return
	end
	if ps.hidden then
		setState(m, "wait")
		d.waitT = (d.waitT or 0) + dt
		if ps.locker then
			local lp = ps.locker.exitCF.Position
			if horizDist(lp, m.pos) > 4 then
				local tx, ty = tileOf(lp)
				m.pathT -= dt
				if m.pathT <= 0 then
					m.pathT = 0.5
					pathTo(m, tx, ty, okAny)
				end
				stepPath(m, dt, 8)
			else
				m.spd = 0
				faceTo(m, ps.locker.hideCF.Position)
			end
		end
		if d.waitT > 9 then
			ps.pen = 1
			ps.penM = nil
			setAttr(ps.plr, "Penalty", 1)
			msg(ps.plr, "학생부 선생님이 돌아갔다. (벌점 1점으로 감면)", Color3.fromRGB(200, 200, 255))
			removeMonster(m)
		end
		return
	end
	d.waitT = 0
	setState(m, "hunt")
	chase(m, dt, ps, 14.5 * diff(), okAny)
	if tryKill(m, ps, "pen", 3.5) then
		ps.penM = nil
	end
end

local function updateMonsters(dt)
	local active = now() > G.activeAt
	for _, m in pairs(G.monsters) do
		m.st += dt
		if m.state == "attack" then
			m.spd = 0
			if now() > (m.data.attackUntil or 0) then
				if m.kind == "pen" or m.kind == "mirror" then
					removeMonster(m)
				elseif m.kind == "kor" and G.quizzes[m.id] then
					setState(m, "leave")
					m.data.leaveAt = now() + 1.2
				else
					setState(m, "idle")
				end
			end
		elseif active or m.kind == "bcm" then
			local f = AI[m.kind]
			if f then
				f(m, dt)
			end
		end
		if G.monsters[m.id] then
			-- 방향 부드럽게
			local dy = (m.yawT - m.yaw + math.pi) % (math.pi * 2) - math.pi
			m.yaw += dy * math.min(1, dt * 8)
			m.root.CFrame = CFrame.new(m.pos) * CFrame.Angles(0, m.yaw, 0)
			m.root:SetAttribute("Spd", math.floor(m.spd + 0.5))
		end
	end
end

-- ===== 종 (수업 / 쉬는 시간) =====
local function startClass()
	setPhase("class", Config.CLASS_TIME)
	Net:FireAllClients("bell", { phase = "class" })
	local L = G.L
	-- 국어 선생님이 학생마다 하나씩, 보이지 않는 곳에서 나타나 쫓아온다
	local alive = alivePlayers()
	local n = math.clamp(#alive, 1, 2 + math.floor(G.floor / 25))
	for i = 1, n do
		local ps = alive[(i - 1) % math.max(1, #alive) + 1]
		local x, y
		if ps then
			x, y = randomTile(function(xx, yy)
				local dd = horizDist(Grid.toWorld(xx, yy), ps.pos)
				return okKor(xx, yy) and dd > 22 and dd < 48 and not Grid.los(L, xx, yy, ps.tx, ps.ty)
			end)
		end
		if not x then
			x, y = (i % 2 == 1) and L.W - 3 or 2, 11
		end
		local m = spawnMonster("kor", x, y, "idle")
		m.data.hunter = true
		m.data.wakeAt = now() + 1
	end
end

local function endClass()
	setPhase("break", Config.BREAK_TIME)
	Net:FireAllClients("bell", { phase = "break" })
	for _, m in pairs(G.monsters) do
		if m.kind == "kor" and m.state ~= "attack" then
			removeMonster(m)
		end
	end
	G.quizzes = {}
end

local function updateQuizzes()
	for mid, q in pairs(G.quizzes) do
		if q.deadline and now() > q.deadline then
			q.deadline = nil
			local m = q.m
			local killedAny = false
			for _, ps in ipairs(q.players) do
				if ps.alive then
					local a = q.answers[ps.plr]
					if a == q.correct then
						msg(ps.plr, "...정답이에요. 바른 학생이네요.", Color3.fromRGB(200, 220, 255))
					else
						if ps.hrp then
							m.pos = V(ps.pos.X, 0, ps.pos.Z) - ps.look * 2.4
						end
						killPlayer(ps.plr, "quiz", m)
						killedAny = true
					end
				end
			end
			if not killedAny and G.monsters[m.id] then
				setState(m, "leave")
				m.data.leaveAt = now() + 1.5
			end
		end
	end
end

-- ===== 데칼코마니 =====
local function updateFold()
	local L = G.L
	local t = now()
	if G.fold then
		local fd = G.fold
		if not fd.done and t >= fd.tSlam then
			fd.done = true
			local width = (L.cy1 - L.cy0 + 1) * S
			for _, ps in ipairs(alivePlayers()) do
				if not ps.hidden then
					local p = ps.pos
					local off = (p.Z - fd.wallZ) * fd.dir
					if p.X >= fd.x0 and p.X <= fd.x1 and off >= -0.5 and off <= math.min(width, Config.WALL_H) and p.Y > -2 then
						local tx = math.floor(p.X / S)
						local row = fd.dir == 1 and L.cy0 or L.cy1
						MB.wallDrawing(G.info.folder, { x = tx, y = row, fy = fd.dir, seed = rng:NextInteger(1, 99999) }, ps.plr.DisplayName, true)
						killPlayer(ps.plr, "decal", nil, { x = p.X, z = fd.wallZ, dir = fd.dir })
					end
				end
			end
		end
		if t > fd.tEnd then
			G.fold = nil
			G.nextFold = t + rng:NextNumber(20, 34) / diff()
		end
		return
	end
	if t < G.nextFold then
		return
	end
	local cands = {}
	for _, ps in ipairs(alivePlayers()) do
		if not ps.hidden and ps.ty >= L.cy0 and ps.ty <= L.cy1 then
			table.insert(cands, ps)
		end
	end
	if #cands == 0 then
		G.nextFold = t + 4
		return
	end
	local ps = cands[rng:NextInteger(1, #cands)]
	local len = 30
	local xc = math.clamp(ps.pos.X + rng:NextNumber(-8, 8), S + len / 2, (L.W - 1) * S - len / 2)
	local north = rng:NextNumber() < 0.5
	local fd = {
		x0 = xc - len / 2,
		x1 = xc + len / 2,
		wallZ = north and L.cy0 * S or (L.cy1 + 1) * S,
		dir = north and 1 or -1,
		tStart = t,
		tSlam = t + 3.4,
		tEnd = t + 6.2,
	}
	G.fold = fd
	Net:FireAllClients("fold", fd)
end

-- ===== 방송 =====
local function updateBc(dt)
	local L = G.L
	local t = now()
	if G.bc then
		local bc = G.bc
		for _, ps in ipairs(alivePlayers()) do
			if ps.ears then
				ps.exposure = math.max(0, ps.exposure - dt * 0.8)
			else
				ps.exposure += dt
			end
			setAttr(ps.plr, "Exposure", math.floor(ps.exposure * 10) / 10)
			if ps.exposure >= 5.5 and t > (ps.graceUntil or 0) then
				if ps.hidden then
					freeLocker(ps)
					if ps.hrp then
						ps.hrp.Anchored = false
					end
				end
				killPlayer(ps.plr, "bc", bc.m)
			end
		end
		if t > bc.t1 then
			if bc.m and G.monsters[bc.m.id] then
				removeMonster(bc.m)
			end
			G.bc = nil
			G.nextBc = t + rng:NextNumber(50, 80) / diff()
			for _, ps in pairs(PS) do
				ps.exposure = 0
				setAttr(ps.plr, "Exposure", 0)
			end
			Net:FireAllClients("bcEnd", {})
		end
		return
	end
	if t < G.nextBc then
		return
	end
	for _, q in pairs(G.quizzes) do
		if q.deadline then
			G.nextBc = t + 6
			return
		end
	end
	-- 플레이어들에게서 가장 먼 복도 끝에 나타난다
	local cx, n = 0, 0
	for _, ps in ipairs(alivePlayers()) do
		cx += ps.pos.X
		n += 1
	end
	if n == 0 then
		G.nextBc = t + 5
		return
	end
	cx /= n
	local tx = cx / S < L.W / 2 and L.W - 3 or 2
	local m = spawnMonster("bcm", tx, 11, "idle")
	local dur = 12
	G.bc = { t0 = t, t1 = t + dur, m = m }
	Net:FireAllClients("bc", { t0 = t, dur = dur, mid = m.id, lines = Config.BROADCAST_LINES })
end

-- ===== 호루라기 =====
local function updateWhistle()
	local t = now()
	local pe
	for _, m in pairs(G.monsters) do
		if m.kind == "pe" then
			pe = m
		end
	end
	if not pe then
		return
	end
	if G.whistle then
		if t > G.whistle.t1 then
			G.whistle = nil
			if pe.state == "whistle" then
				setState(pe, "idle")
			end
			G.nextWhistle = t + rng:NextNumber(8, 14) / diff()
			Net:FireAllClients("whistleEnd", {})
		end
		return
	end
	if t < G.nextWhistle or pe.state == "attack" then
		return
	end
	local home = pe.data.home
	local anyone = false
	for _, ps in ipairs(alivePlayers()) do
		if roomOfTile(ps.tx, ps.ty) == home then
			anyone = true
		end
	end
	if not anyone then
		G.nextWhistle = t + 2
		return
	end
	G.whistle = { t0 = t, t1 = t + 3.4 }
	setState(pe, "whistle")
	pe.path = nil
	Net:FireAllClients("whistle", { t0 = t, dur = 3.4, room = home.id })
end

-- ===== 거울 =====
local function updateMirror(dt)
	local info = G.info
	if not G.L.has.mirror or not info.mirrorPart or G.mirrorUsed then
		return
	end
	local t = now()
	if G.mirrorSeq then
		local sq = G.mirrorSeq
		if sq.stage == "grin" and t > sq.burstAt then
			sq.stage = "burst"
			G.mirrorUsed = true
			info.mirrorPart.Transparency = 1
			info.mirrorPart.CanCollide = false
			Net:FireAllClients("mirror", { stage = "burst", uid = sq.ps.plr.UserId })
			local mx = math.clamp(math.floor(sq.ps.pos.X / S), math.floor(info.mirrorX0 / S), math.floor(info.mirrorX1 / S) - 1)
			local m = spawnMonster("mirror", mx, 1, "emerge")
			m.data.target = sq.ps
			m.data.emergeUntil = t + 1.0
			m.data.untilT = t + 32
			m.root:SetAttribute("Clone", sq.ps.plr.UserId)
			faceTo(m, sq.ps.pos)
			m.yaw = m.yawT
			-- 유리 조각에 베임
			for _, ps in ipairs(alivePlayers()) do
				if ps.pos.Z < info.mirrorZ + 9 and roomOfTile(ps.tx, ps.ty) and roomOfTile(ps.tx, ps.ty).id == info.mirrorRoom then
					if not ps.bleed then
						ps.bleed = true
						ps.bleedT = 0
						setAttr(ps.plr, "Bleed", true)
						msg(ps.plr, "유리 조각에 베였다!", Color3.fromRGB(255, 80, 80))
					end
				end
			end
			G.mirrorSeq = nil
		end
		return
	end
	for _, ps in ipairs(alivePlayers()) do
		local r = roomOfTile(ps.tx, ps.ty)
		local looking = false
		if r and r.id == info.mirrorRoom and not ps.hidden then
			if ps.pos.Z - info.mirrorZ < 16 and ps.look.Z < -0.78 then
				looking = true
			end
		end
		if looking then
			ps.stare += dt
		else
			ps.stare = math.max(0, ps.stare - dt * 0.6)
		end
		setAttr(ps.plr, "Stare", math.floor(ps.stare * 10) / 10)
		if ps.stare >= 3 and t > G.activeAt then
			G.mirrorSeq = { ps = ps, stage = "grin", burstAt = t + 1.4 }
			Net:FireAllClients("mirror", { stage = "grin", uid = ps.plr.UserId })
			ps.stare = 0
			break
		end
	end
end

-- ===== 규칙 감시 (벌점, 피) =====
local function updateRules(dt)
	local L = G.L
	local t = now()
	for _, ps in ipairs(alivePlayers()) do
		if ps.bleed then
			ps.bleedT += dt
		end
		if L.has.run and t > G.activeAt and not ps.hidden then
			local r = roomOfTile(ps.tx, ps.ty)
			if r and r.type == "hall" and ps.speed > Config.RUN_DETECT then
				ps.runT += dt
				if ps.runT > 0.7 and t > ps.penCD and ps.pen < 3 then
					ps.runT = 0
					ps.penCD = t + 2.5
					ps.pen += 1
					setAttr(ps.plr, "Penalty", ps.pen)
					msg(ps.plr, "복도에서 뛰었다. 벌점 +1 (" .. ps.pen .. "/3)", Color3.fromRGB(255, 90, 90))
					if ps.pen >= 3 and not ps.penM then
						-- 시야 밖에서 나타난다
						local bx, by = randomTile(function(x, y)
							local dd = horizDist(Grid.toWorld(x, y), ps.pos)
							return okAny(x, y) and dd > 30 and dd < 70 and not Grid.los(L, x, y, ps.tx, ps.ty)
						end)
						if bx then
							local m = spawnMonster("pen", bx, by, "hunt")
							m.data.target = ps
							ps.penM = m
							Net:FireClient(ps.plr, "penalty", { mid = m.id })
							msg(ps.plr, "벌점 3점. 학생부에서 데리러 온다. 숨어!", Color3.fromRGB(255, 40, 40))
						end
					end
				end
			else
				ps.runT = math.max(0, ps.runT - dt)
			end
		end
	end
end

-- ===== 플레이어 정보 갱신 =====
local function updatePlayers()
	for plr, ps in pairs(PS) do
		if ps.alive and ps.hrp and ps.hrp.Parent then
			local p = ps.hrp.Position
			ps.pos = p
			ps.tx, ps.ty = tileOf(p)
			local v = ps.hrp.AssemblyLinearVelocity
			ps.speed = ps.hidden and 0 or V(v.X, 0, v.Z).Magnitude
			local lv = ps.hrp.CFrame.LookVector
			local fl = V(lv.X, 0, lv.Z)
			ps.look = fl.Magnitude > 0.01 and fl.Unit or V(0, 0, -1)
			-- 계단 구덩이로 내려가면 다음 층
			if p.Y < -7 and G.doorOpen and not G.busy then
				task.spawn(buildFloor, G.floor + 1, true)
			elseif p.Y < -32 then
				ps.char:PivotTo(CFrame.new(Grid.toWorld(G.L.start.x, G.L.start.y, 3.5)))
			end
		end
	end
end

local function checkWipe()
	if G.busy or not G.started then
		return
	end
	local any, anyAlive = false, false
	for _, ps in pairs(PS) do
		any = true
		if ps.alive then
			anyAlive = true
		end
	end
	if any and not anyAlive then
		G.busy = true
		Net:FireAllClients("wipe", { cp = G.runCp, label = Config.floorLabel(G.runCp) })
		task.delay(6, function()
			buildFloor(G.runCp, true)
		end)
	end
end

RunService.Heartbeat:Connect(function(dt)
	if not G.started or not G.L then
		return
	end
	if G.busy then
		return
	end
	updatePlayers()
	local t = now()
	if G.phase == "break" and t > G.phaseEnd then
		startClass()
	elseif G.phase == "class" and t > G.phaseEnd then
		endClass()
	end
	updateQuizzes()
	updateMonsters(dt)
	if t > G.activeAt then
		if G.L.has.decal then
			updateFold()
		end
		if G.L.has.bc then
			updateBc(dt)
		end
		if G.L.has.gym then
			updateWhistle()
		end
		updateMirror(dt)
		updateRules(dt)
	end
	checkWipe()
end)

-- ===== 클라이언트 행동 =====
Act.OnServerEvent:Connect(function(plr, kind, arg)
	local ps = PS[plr]
	if not ps then
		return
	end
	if kind == "ready" then
		if G.started and G.L then
			Net:FireClient(plr, "floor", { floor = G.floor, seed = G.seed, rules = G.L.rules })
		end
		return
	end
	if not ps.alive then
		return
	end
	if kind == "dev" then
		-- Studio 전용 QA 치트 (서버에서 막음: 게시된 게임에서는 아무것도 안 함)
		if not RunService:IsStudio() then
			return
		end
		if arg == "kor" then
			-- 국어 괴물을 30초 동안 가만히 세워 둔다 (모델 확인용)
			-- 보이는 칸 중 약 14스터드 떨어진 곳 (없으면 가장 가까운 걸을 수 있는 칸)
			local L = G.L
			local x, y, best = nil, nil, math.huge
			for yy = 1, L.H - 2 do
				for xx = 1, L.W - 2 do
					if Grid.walkable(L, xx, yy) then
						local d = horizDist(Grid.toWorld(xx, yy), ps.pos)
						local score = math.abs(d - 14) + (Grid.los(L, xx, yy, ps.tx, ps.ty) and 0 or 100)
						if d > 6 and score < best then
							x, y, best = xx, yy, score
						end
					end
				end
			end
			if x then
				local m = spawnMonster("kor", x, y, "idle")
				m.data.wakeAt = now() + 30
				faceTo(m, ps.pos)
				msg(plr, "[개발] 국어 괴물 소환 (30초 뒤 움직임)")
			else
				msg(plr, "[개발] 소환할 자리를 못 찾음")
			end
		elseif arg == "class" then
			startClass()
		end
	elseif kind == "leaveLocker" then
		leaveLocker(ps)
	elseif kind == "ears" then
		ps.ears = arg == true
	elseif kind == "shout" then
		if now() < (ps.shoutCD or 0) then
			return
		end
		ps.shoutCD = now() + 3
		Net:FireAllClients("shout", { uid = plr.UserId })
		sciShout(ps)
	elseif kind == "quiz" then
		for _, q in pairs(G.quizzes) do
			for _, qp in ipairs(q.players) do
				if qp == ps and q.answers[plr] == nil and type(arg) == "number" then
					q.answers[plr] = arg
				end
			end
		end
	elseif kind == "bandage" then
		if ps.bands > 0 and ps.bleed then
			ps.bands -= 1
			ps.bleed = false
			ps.bleedT = 0
			setAttr(plr, "Bands", ps.bands)
			setAttr(plr, "Bleed", false)
			msg(plr, "밴드를 붙였다. 피가 멈췄다.", Color3.fromRGB(255, 255, 255))
		elseif ps.bands <= 0 then
			msg(plr, "밴드가 없다. 보건실에 가 보자.")
		end
	end
end)

-- 디버그용 (Studio 명령줄에서 shared.__44.buildFloor(37) 처럼 바로 그 층으로 갈 수 있음)
shared.__44 = { G = G, PS = PS, buildFloor = function(n)
	task.spawn(buildFloor, n, true)
end }

-- ===== 접속 =====
local function PLAYER_ADDED(plr)
	local ps = {
		plr = plr,
		alive = false,
		hidden = false,
		bleed = false,
		bleedT = 0,
		pen = 0,
		penCD = 0,
		runT = 0,
		ears = false,
		exposure = 0,
		stare = 0,
		eye = {},
		hasPE = false,
		bands = 0,
		pos = V(),
		tx = 0,
		ty = 0,
		speed = 0,
		look = V(0, 0, -1),
	}
	PS[plr] = ps
	local data = Data.load(plr)
	setAttr(plr, "Best", data.best)
	if not G.started then
		G.started = true
		G.runCp = math.max(1, data.cp or 1)
		buildFloor(G.runCp, false)
		if G.runCp > 1 then
			task.delay(4, function()
				msgAll("체크포인트 " .. Config.floorLabel(G.runCp) .. " 부터 시작합니다.", Color3.fromRGB(120, 255, 140))
			end)
		end
	else
		local n = 0
		for _ in pairs(PS) do
			n += 1
		end
		respawnCharacter(plr, n)
		Net:FireClient(plr, "floor", { floor = G.floor, seed = G.seed, rules = G.L.rules })
	end
end

local function onJoin(plr)
	if PS[plr] then
		return
	end
	PLAYER_ADDED(plr)
end

Players.PlayerRemoving:Connect(function(plr)
	local ps = PS[plr]
	if ps then
		freeLocker(ps)
		if ps.penM then
			removeMonster(ps.penM)
		end
	end
	PS[plr] = nil
	Data.forget(plr)
end)

Players.PlayerAdded:Connect(onJoin)
for _, plr in ipairs(Players:GetPlayers()) do
	task.spawn(onJoin, plr)
end
