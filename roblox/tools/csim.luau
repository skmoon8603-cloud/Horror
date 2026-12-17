-- 클라이언트 스크립트를 가짜 환경에서 돌려 보기
local roblox = require("@lune/roblox")
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local task = require("@lune/task")
local process = require("@lune/process")
local E = require("./env")
local E2 = require("./env2")
local Instance, Vector3, CFrame = roblox.Instance, roblox.Vector3, roblox.CFrame

local game = Instance.new("DataModel")
E.GAME = game
local workspace = game:GetService("Workspace")
local RS = game:GetService("ReplicatedStorage")
local Lighting = game:GetService("Lighting")
local CLOCK = 1000
local errors = {}
local function Signal()
	local s = { conns = {} }
	function s:Connect(fn) local c = { fn = fn }; function c:Disconnect() c.dead = true end; table.insert(self.conns, c); return c end
	function s:Fire(...)
		for _, c in ipairs(self.conns) do
			if not c.dead then
				local ok, err = pcall(c.fn, ...)
				if not ok then table.insert(errors, tostring(err)); print("ERROR:", err) end
			end
		end
	end
	return s
end
local sigs = {}
local function sigOf(i, n) sigs[i] = sigs[i] or {}; sigs[i][n] = sigs[i][n] or Signal(); return sigs[i][n] end
roblox.implementMethod("Instance", "WaitForChild", function(inst, n) return inst:FindFirstChild(n) end)
roblox.implementMethod("Workspace", "GetServerTimeNow", function() return CLOCK end)
roblox.implementMethod("Workspace", "BulkMoveTo", function(_, parts, cfs) for i, p in parts do p.CFrame = cfs[i] end end)
roblox.implementProperty("RemoteEvent", "OnClientEvent", function(i) return sigOf(i, "OnClientEvent") end)
roblox.implementMethod("RemoteEvent", "FireServer", function(i, ...) end)
roblox.implementProperty("Instance", "ChildAdded", function(i) return sigOf(i, "ChildAdded") end)
roblox.implementProperty("Instance", "ChildRemoved", function(i) return sigOf(i, "ChildRemoved") end)
roblox.implementProperty("GuiButton", "MouseButton1Click", function(i) return sigOf(i, "Click") end)
roblox.implementProperty("Humanoid", "MoveDirection", function(i) return Vector3.new(1, 0, 0) end)
roblox.implementMethod("Humanoid", "Move", function() end)
roblox.implementMethod("Sound", "Play", function() end)

-- 서비스 흉내
local RenderStepped = Signal()
local bound = {}
local mockRun = { RenderStepped = RenderStepped, Heartbeat = Signal(), BindToRenderStep = function(_, n, p, fn) bound[n] = fn end }
local mockCAS = { BindAction = function() end, SetTitle = function() end, SetPosition = function() end }
local mockUIS = { InputBegan = Signal() }
local playerGui = Instance.new("Folder"); playerGui.Name = "PlayerGui"
local playerScripts = Instance.new("Folder"); playerScripts.Name = "PlayerScripts"
local LP = { Name = "me", DisplayName = "나", UserId = 101, attrs = { Alive = true, Bands = 1, Bleed = true, Penalty = 2, HasPE = true, Stare = 2.5, Exposure = 2 } }
local pfolder = Instance.new("Folder")
pfolder.Name = "LPHolder"
playerGui.Parent = pfolder
playerScripts.Parent = pfolder
function LP:WaitForChild(n) return pfolder:FindFirstChild(n) end
function LP:GetAttribute(k) return self.attrs[k] end
LP.CharacterAdded = Signal()
-- 캐릭터: R15 흉내 (Motor6D 포함)
local function makeChar(name)
	local m = Instance.new("Model"); m.Name = name
	local hrp = Instance.new("Part"); hrp.Name = "HumanoidRootPart"; hrp.Size = Vector3.new(2, 2, 1); hrp.CFrame = CFrame.new(40, 3, 12); hrp.Parent = m
	local head = Instance.new("Part"); head.Name = "Head"; head.Size = Vector3.new(1.2, 1.2, 1.2); head.Parent = m
	local hum = Instance.new("Humanoid"); hum.Parent = m
	local face = Instance.new("Decal"); face.Name = "face"; face.Parent = head
	local neck = Instance.new("Motor6D"); neck.Name = "Neck"; neck.Part0 = hrp; neck.Part1 = head; neck.Parent = head
	local fl = Instance.new("SpotLight"); fl.Name = "Flashlight"; fl.Parent = head
	m.Parent = workspace
	return m
end
LP.Character = makeChar("me")
local other = { Name = "friend", DisplayName = "친구", UserId = 102, attrs = { Alive = true } }
function other:GetAttribute(k) return self.attrs[k] end
other.Character = makeChar("friend")
local PlayersMock = { LocalPlayer = LP }
function PlayersMock:GetPlayers() return { LP, other } end
function PlayersMock:GetPlayerByUserId(id) if id == 101 then return LP elseif id == 102 then return other end end
local mockStarterGui = { SetCoreGuiEnabled = function() end }
local mockDebris = { AddItem = function() end }
local SoundService = game:GetService("SoundService")
local gameProxy = setmetatable({}, { __index = function(_, k)
	if k == "GetService" then
		return function(_, n)
			if n == "Players" then return PlayersMock end
			if n == "RunService" then return mockRun end
			if n == "ContextActionService" then return mockCAS end
			if n == "UserInputService" then return mockUIS end
			if n == "StarterGui" then return mockStarterGui end
			if n == "Debris" then return mockDebris end
			return game:GetService(n)
		end
	end
	return game[k]
end })

-- 맵 만들기 (99층: 규칙이 가장 많음)
local Grid = E.load("shared/Grid")
local MB = E2.loadServer("server/MapBuilder")
local FLOOR = tonumber(process.args[1]) or 99
local L = Grid.generate(FLOOR, 4242)
local mapInfo = MB.build(L, workspace)
print("map built", FLOOR, table.concat(L.rules, ","), "mirror", L.mirror ~= nil)
-- ReplicatedStorage
local shared = Instance.new("Folder"); shared.Name = "Shared"; shared.Parent = RS
for _, n in { "Config", "Grid", "ModelKit", "Rig" } do local ms = Instance.new("ModuleScript"); ms.Name = n; ms.Parent = shared end
local remotes = Instance.new("Folder"); remotes.Name = "Remotes"; remotes.Parent = RS
local Net = Instance.new("RemoteEvent"); Net.Name = "Net"; Net.Parent = remotes
local Act = Instance.new("RemoteEvent"); Act.Name = "Act"; Act.Parent = remotes
local State = Instance.new("Folder"); State.Name = "GameState"; State.Parent = RS
if process.env.KORMESH then
	-- 가짜 KorMesh (블렌더 모델 대신 파트 몇 개)
	local km = Instance.new("Model"); km.Name = "KorMesh"; km.Parent = RS
	local spec = { Head = {0, 2.4, 0}, Torso = {0, 1.5, 0}, UpArmL = {0.2, 1.6, 0}, UpArmR = {-0.2, 1.6, 0}, ForeArmL = {0.3, 1.0, 0}, ForeArmR = {-0.3, 1.0, 0}, UpLegL = {0.1, 0.8, 0}, UpLegR = {-0.1, 0.8, 0}, LoLegL = {0.1, 0.3, 0}, LoLegR = {-0.1, 0.3, 0} }
	for g, pos in spec do
		for _, m in { "skin", "white" } do
			local pt = Instance.new("Part"); pt.Name = g .. "__" .. m; pt.Size = Vector3.new(0.3, 0.5, 0.3)
			pt.Position = Vector3.new(pos[1], pos[2], pos[3]); pt.Parent = km
		end
	end
end
State:SetAttribute("Phase", "class"); State:SetAttribute("PhaseEnd", CLOCK + 30); State:SetAttribute("KeyFound", true)
local monsters = Instance.new("Folder"); monsters.Name = "Monsters"; monsters.Parent = workspace
local cam = Instance.new("Camera"); cam.CFrame = CFrame.new(40, 4.5, 66); cam.Parent = workspace
roblox.implementProperty("Workspace", "CurrentCamera", function() return cam end)

local function mkEnv(dir)
	local env = E.env(dir)
	env.game = gameProxy
	env.workspace = workspace
	env.task = task
	env.warn = print
	env.require = function(x)
		if typeof(x) == "Instance" then return E.load("shared/" .. x.Name) end
		if type(x) == "table" and x.__client then return x.__client end
		return E.load(x.__mod)
	end
	return env
end
local clientMods = {}
local function loadClient(name)
	if clientMods[name] then return clientMods[name] end
	local env = mkEnv("client")
	env.script = {}
	local src = fs.readFile("/home/claude/roblox44/src/client/" .. name .. ".luau")
	src = string.gsub(src, "head%.Position", "head.CFrame.Position")
	src = string.gsub(src, "= m%.Transform", "= CFrame.new()")
	src = string.gsub(src, "hrp%.Position", "hrp.CFrame.Position")
	local r = luau.load(src, { debugName = name, environment = env })()
	clientMods[name] = r
	return r
end
local env = mkEnv("client")
env.script = { Hud = { __client = loadClient("Hud") }, MonsterView = { __client = loadClient("MonsterView") }, MirrorFx = { __client = loadClient("MirrorFx") }, FoldFx = { __client = loadClient("FoldFx") } }
local src = fs.readFile("/home/claude/roblox44/src/client/init.client.luau")
src = string.gsub(src, "hrp%.Position", "hrp.CFrame.Position")
src = string.gsub(src, "hum%.MoveDirection%.Magnitude", "1")
local ok, err = pcall(luau.load(src, { debugName = "Client", environment = env }))
print("client loaded", ok, err)

local function frame(n)
	for i = 1, n or 1 do
		CLOCK += 1 / 30
		RenderStepped:Fire(1 / 30)
		for _, fn in bound do
			local ok2, e2 = pcall(fn, 1 / 30)
			if not ok2 then table.insert(errors, tostring(e2)); print("ERROR:", e2) end
		end
	end
	task.wait()
end
local function ev(kind, data) sigOf(Net, "OnClientEvent"):Fire(kind, data) end

ev("floor", { floor = FLOOR, seed = 4242, rules = L.rules })
task.wait(0.7)
frame(10)
-- 괴물 뿌리 추가
local id = 0
local function root(kind, x, z, st)
	id += 1
	local r = Instance.new("Part"); r.Name = kind; r.CFrame = CFrame.new(x, 0, z)
	r:SetAttribute("Id", id); r:SetAttribute("Kind", kind); r:SetAttribute("State", st or "idle"); r:SetAttribute("Spd", 6)
	if kind == "mirror" then r:SetAttribute("Clone", 102) end
	r.Parent = monsters
	sigOf(monsters, "ChildAdded"):Fire(r)
	return r
end
local roots = {}
for i, k in { "kor", "pe", "nurse", "sci", "ball", "bcm", "pen", "mirror" } do
	roots[k] = root(k, 20 + i * 10, 66, "hunt")
end
frame(30)
for k, r in roots do r:SetAttribute("State", "attack") end
frame(10)
ev("bell", { phase = "class" })
ev("quiz", { q = "test", a = { "가", "나" }, deadline = CLOCK + 10, mid = 1 })
frame(5)
ev("fold", { x0 = 60, x1 = 90, wallZ = 60, dir = 1, tStart = CLOCK, tSlam = CLOCK + 3.4, tEnd = CLOCK + 6.2 })
frame(150)
ev("bc", { t0 = CLOCK, dur = 3, mid = roots.bcm:GetAttribute("Id"), lines = { "a", "b" } })
frame(60)
ev("bcEnd", {})
ev("whistle", { t0 = CLOCK, dur = 3, room = 1 })
ev("whistleEnd", {})
-- 거울: 플레이어를 화장실로
if L.mirror then
	local r = L.rooms[L.mirror.room]
	LP.Character.HumanoidRootPart.CFrame = CFrame.new((r.x0 + 3) * 6, 3, 2.5 * 6)
	other.Character.HumanoidRootPart.CFrame = CFrame.new((r.x0 + 4) * 6, 3, 3 * 6)
	cam.CFrame = CFrame.new((r.x0 + 3) * 6, 4.5, 2.5 * 6)
	frame(20)
	ev("mirror", { stage = "grin", uid = 101 })
	frame(20)
	if process.args[2] == "export" then
		local serde = require("@lune/serde")
		local function c3(c) return { math.floor(c.R*255), math.floor(c.G*255), math.floor(c.B*255) } end
		local parts = {}
		for _, d in workspace:GetDescendants() do
			if d:IsA("BasePart") and d.Name ~= "HumanoidRootPart" then
				local p = d.CFrame.Position
				if p.X > r.x0 * 6 - 8 and p.X < (r.x1 + 1) * 6 + 8 and p.Z < 70 and p.Y < 13.6 then
					local sh = d:FindFirstChildOfClass("SpecialMesh") and "ell" or (d:IsA("WedgePart") and "wedge" or (d.Shape == roblox.Enum.PartType.Ball and "ball" or (d.Shape == roblox.Enum.PartType.Cylinder and "cyl" or "box")))
					local e = { sh = sh, s = { d.Size.X, d.Size.Y, d.Size.Z }, cf = { d.CFrame:GetComponents() }, c = c3(d.Color), m = d.Material.Name, t = d.Transparency, n = d.Name }
					table.insert(parts, e)
				end
			end
		end
		fs.writeFile("/home/claude/roblox44/tools/mirror.json", serde.encode("json", parts))
		print("exported", #parts, "cam", (r.x0 + 3) * 6, (r.x0+r.x1+1)*3)
	end
	ev("mirror", { stage = "burst", uid = 101 })
	frame(20)
end
ev("hit", { dir = Vector3.new(1, 0, 0) })
ev("penalty", {})
ev("shout", { uid = 102 })
ev("msg", { text = "테스트 메시지" })
for _, k in { "kor", "pe", "nurse", "sci", "ball", "bcm", "pen", "mirror" } do
	ev("dead", { kind = k, mid = roots[k]:GetAttribute("Id") })
	frame(20)
end
ev("dead", { kind = "decal", mid = 0, extra = { x = 70, z = 60, dir = 1 } })
frame(60)
ev("dead", { kind = "quiz", mid = 999 })
frame(70)
ev("wipe", { cp = 1, label = "1층" })
ev("win", { floor = 100 })
ev("fade", { t = 1 })
frame(10)
if process.env.KORMESH then
	local n = 0
	for _, d in workspace:GetDescendants() do if string.find(d.Name, "__", 1, true) then n += 1 end end
	print("KORMESH parts in views:", n)
end
-- 괴물 제거
for k, r in roots do r.Parent = nil; sigOf(monsters, "ChildRemoved"):Fire(r) end
frame(5)
print("ERRORS:", #errors)
local seen = {}
for _, e in errors do if not seen[e] then seen[e] = true; print(e) end end
process.exit(0)
