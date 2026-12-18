-- 서버 스크립트를 가짜 Roblox 환경에서 돌려 보는 시뮬레이터
local roblox = require("@lune/roblox")
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local task = require("@lune/task")
local process = require("@lune/process")
local E = require("./env")

local Instance, Vector3, CFrame = roblox.Instance, roblox.Vector3, roblox.CFrame
local game = Instance.new("DataModel")
local workspace = game:GetService("Workspace")
local RS = game:GetService("ReplicatedStorage")
local Lighting = game:GetService("Lighting")

local CLOCK = 1000
SHARED = {}
local errors = {}
local events = {}

local function Signal()
	local s = { conns = {} }
	function s:Connect(fn)
		local c = { fn = fn, Connected = true }
		function c:Disconnect() self.Connected = false end
		table.insert(self.conns, c)
		return c
	end
	function s:Fire(...)
		for _, c in ipairs(self.conns) do
			if c.Connected then
				local args = table.pack(...)
				task.spawn(function()
					local ok, err = pcall(c.fn, table.unpack(args, 1, args.n))
					if not ok then table.insert(errors, tostring(err)); print("ERROR:", err) end
				end)
			end
		end
	end
	return s
end

-- 인스턴스별 시그널/값
local sigs = {}
local function sigOf(inst, name)
	sigs[inst] = sigs[inst] or {}
	sigs[inst][name] = sigs[inst][name] or Signal()
	return sigs[inst][name]
end
local vals = {}
roblox.implementMethod("Instance", "WaitForChild", function(inst, n) return inst:FindFirstChild(n) end)
roblox.implementMethod("Workspace", "GetServerTimeNow", function() return CLOCK end)
roblox.implementProperty("BasePart", "AssemblyLinearVelocity", function(i) return (vals[i] or {}).alv or Vector3.zero end, function(i, v) vals[i] = vals[i] or {}; vals[i].alv = v end)
roblox.implementProperty("BasePart", "Position", function(i) return i.CFrame.Position end, function(i, v) i.CFrame = CFrame.new(v) * i.CFrame.Rotation end)
roblox.implementProperty("ProximityPrompt", "Triggered", function(i) return sigOf(i, "Triggered") end)
roblox.implementProperty("Humanoid", "Died", function(i) return sigOf(i, "Died") end)
roblox.implementProperty("RemoteEvent", "OnServerEvent", function(i) return sigOf(i, "OnServerEvent") end)
roblox.implementMethod("RemoteEvent", "FireAllClients", function(i, kind, data) table.insert(events, { "all", kind, data }) end)
roblox.implementMethod("RemoteEvent", "FireClient", function(i, plr, kind, data) table.insert(events, { plr.Name, kind, data }) end)
roblox.implementMethod("Model", "PivotTo", function(m, cf)
	local hrp = m:FindFirstChild("HumanoidRootPart")
	if hrp then hrp.CFrame = cf end
end)

-- 가짜 플레이어
local PlayersMock = { PlayerAdded = Signal(), PlayerRemoving = Signal(), list = {}, CharacterAutoLoads = true }
function PlayersMock:GetPlayers() return self.list end
function PlayersMock:GetPlayerByUserId(id) for _, p in self.list do if p.UserId == id then return p end end end
local function newPlayer(name, id)
	local p = { Name = name, DisplayName = name, UserId = id, attrs = {}, Parent = PlayersMock }
	function p:SetAttribute(k, v) self.attrs[k] = v end
	function p:GetAttribute(k) return self.attrs[k] end
	function p:LoadCharacter()
		if self.Character then self.Character:Destroy() end
		local m = Instance.new("Model"); m.Name = name
		local hrp = Instance.new("Part"); hrp.Name = "HumanoidRootPart"; hrp.Size = Vector3.new(2,2,1); hrp.Parent = m
		local head = Instance.new("Part"); head.Name = "Head"; head.Parent = m
		local hum = Instance.new("Humanoid"); hum.Parent = m
		m.Parent = workspace
		self.Character = m
		task.wait(0.05)
	end
	return p
end

local mockTween = { Create = function() return { Play = function() end } end }
local store = {}
local mockDS = { GetDataStore = function() return { GetAsync = function(_, k) return store[k] end, SetAsync = function(_, k, v) store[k] = v end } end }
local HB = Signal()
local mockRun = { Heartbeat = HB }

local gameProxy = setmetatable({}, { __index = function(_, k)
	if k == "GetService" then
		return function(_, n)
			if n == "Players" then return PlayersMock end
			if n == "TweenService" then return mockTween end
			if n == "DataStoreService" then return mockDS end
			if n == "RunService" then return mockRun end
			return game:GetService(n)
		end
	end
	return game[k]
end })

-- Shared 폴더 흉내: require(Shared.X) 가 우리 로더로
local shared = Instance.new("Folder"); shared.Name = "Shared"; shared.Parent = RS
local function mkEnv(dir)
	local env = E.env(dir)
	env.game = gameProxy
	env.workspace = workspace
	env.task = task
	env.warn = print
	env.TweenInfo = { new = function() return {} end }
	env.shared = SHARED
	env.require = function(x)
		if typeof(x) == "Instance" then
			return E.load("shared/" .. x.Name)
		end
		return E.load(x.__mod)
	end
	return env
end
-- Shared 하위 모듈 이름으로 접근할 수 있게 빈 ModuleScript 생성
for _, n in { "Config", "Grid", "ModelKit", "Rig" } do
	local ms = Instance.new("ModuleScript"); ms.Name = n; ms.Parent = shared
end
-- 서버 모듈 로더
local serverMods = {}
local function loadServerModule(name)
	if serverMods[name] then return serverMods[name] end
	local env = mkEnv("server")
	env.script = {}
	local src = fs.readFile("/home/claude/roblox44/src/server/" .. name .. ".luau")
	local r = luau.load(src, { debugName = name, environment = env })()
	serverMods[name] = r
	return r
end
local mainEnv = mkEnv("server")
mainEnv.script = { MapBuilder = { __mod = "MB" }, Data = { __mod = "Data" } }
local baseReq = mainEnv.require
mainEnv.require = function(x)
	if type(x) == "table" and x.__mod == "MB" then return loadServerModule("MapBuilder") end
	if type(x) == "table" and x.__mod == "Data" then return loadServerModule("Data") end
	return baseReq(x)
end
-- MapBuilder도 Shared 접근
E.load("shared/Config")
local src = fs.readFile("/home/claude/roblox44/src/server/init.server.luau")
src = string.gsub(src, "hrp%.Position", "hrp.CFrame.Position")
src = string.gsub(src, "ps%.hrp%.AssemblyLinearVelocity", "(ps.hrp:GetAttribute('SimVel') or Vector3.zero)")
local main = luau.load(src, { debugName = "Main", environment = mainEnv })
local ok, err = pcall(main)
print("main loaded", ok, err)

-- ===== 시나리오 =====
local scenario = process.args[1] or "basic"
local A = newPlayer("철수", 101)
local B = newPlayer("영희", 102)
table.insert(PlayersMock.list, A)
PlayersMock.PlayerAdded:Fire(A)
task.wait(0.5)
table.insert(PlayersMock.list, B)
PlayersMock.PlayerAdded:Fire(B)
task.wait(1.0)

local State = RS:FindFirstChild("GameState")
local Act = RS:FindFirstChild("Remotes"):FindFirstChild("Act")
print("floor", State:GetAttribute("Floor"), "phase", State:GetAttribute("Phase"))

local function hrpOf(p) return p.Character and p.Character:FindFirstChild("HumanoidRootPart") end
local function setPos(p, x, z, look, vel)
	local h = hrpOf(p)
	if not h then return end
	local pos = Vector3.new(x, 3, z)
	h.CFrame = CFrame.lookAt(pos, pos + (look or Vector3.new(1,0,0)))
	h:SetAttribute("SimVel", vel or Vector3.zero)
end
local function tick(sec, fn)
	local n = math.floor(sec * 30)
	for i = 1, n do
		CLOCK += 1/30
		if fn then fn(i / 30) end
		HB:Fire(1/30)
		if i % 30 == 0 then task.wait() end
	end
	task.wait()
end
local function count(kind)
	local c = 0
	for _, e in events do if e[2] == kind then c += 1 end end
	return c
end
local function dumpEvents(filter)
	for _, e in events do if not filter or e[2] == filter then print("  ev", e[1], e[2], e[3] and (e[3].text or e[3].kind or e[3].stage or e[3].phase or "") or "") end end
end
local function monsters()
	local out = {}
	for _, m in workspace:FindFirstChild("Monsters"):GetChildren() do table.insert(out, m.Name .. ":" .. tostring(m:GetAttribute("State"))) end
	return table.concat(out, " ")
end

-- 시나리오 1: 1층에서 쉬는 시간 → 수업 종. A는 교실(1-4) 안, B는 복도.
local S = 6
if scenario == "basic" then
	tick(2)
	print("monsters at start:", monsters())
	-- A: 1-4 교실 안 (bottom band x1..8 → x=4, y=17)
	-- B: 복도 가운데
	local t0 = CLOCK
	tick(60, function(t)
		setPos(A, 4.5 * S, 17.5 * S)
		setPos(B, (10 + (t % 20)) * S, 11.5 * S, Vector3.new(1, 0, 0), Vector3.new(11, 0, 0))
	end)
	print("phase after 45s:", State:GetAttribute("Phase"), "monsters:", monsters())
	local Config = E.load("shared/Config")
	local answered = false
	tick(12, function(t)
		setPos(A, 4.5 * S, 17.5 * S)
		setPos(B, 25 * S, 11.5 * S, Vector3.new(1, 0, 0), Vector3.new(0, 0, 0))
		if not answered then
			for _, e in events do
				if e[2] == "quiz" and e[1] == "철수" then
					for qi, Q in Config.QUIZ do if Q.q == e[3].q then sigOf(Act, "OnServerEvent"):Fire(A, "quiz", Q.c); answered = true end end
				end
			end
		end
	end)
	for _, e in events do if e[2] == "dead" then print("  dead:", e[1], e[3].kind) end end
	print("after class start: A alive", A:GetAttribute("Alive"), "B alive", B:GetAttribute("Alive"), "monsters:", monsters())
	print("quiz events:", count("quiz"), "dead events:", count("dead"))
	-- A 퀴즈 정답 맞추기 시도
	for _, e in events do
		if e[2] == "quiz" and e[1] == "철수" then
			print("quiz to A:", e[3].q)
		end
	end
	local Config = E.load("shared/Config")
	for _, e in events do
		if e[2] == "quiz" and e[1] == "철수" then
			for qi, Q in Config.QUIZ do if Q.q == e[3].q then sigOf(Act, "OnServerEvent"):Fire(A, "quiz", Q.c) end end
		end
	end
	tick(20, function() setPos(A, 4.5 * S, 17.5 * S) end)
	print("after quiz: A alive", A:GetAttribute("Alive"), "monsters:", monsters())
	dumpEvents("msg")
elseif scenario == "class" then
	sigOf(Act, "OnServerEvent"):Fire(A, "ears", true)
	sigOf(Act, "OnServerEvent"):Fire(B, "ears", true)
	tick(75, function(t)
		setPos(A, 4.5 * S, 17.5 * S)
		setPos(B, 25 * S, 11.5 * S)
	end)
	print("phase", State:GetAttribute("Phase"), "A(교실)", A:GetAttribute("Alive"), "B(복도)", B:GetAttribute("Alive"), monsters())
	for _, e in events do if e[2] == "dead" then print("  dead:", e[1], e[3].kind) end end
elseif scenario == "descend" then
	tick(1)
	-- 열쇠 줍고 문 열고 내려가기
	local map = workspace:FindFirstChild("Map")
	local nd = 0
	for _, d in map:GetDescendants() do
		if d.Name == "DrawerFront" then
			nd += 1
			local pr = d:FindFirstChildOfClass("ProximityPrompt")
			if pr then sigOf(pr, "Triggered"):Fire(A) end
		end
	end
	print("drawers:", nd, "key found:", State:GetAttribute("KeyFound"))
	task.wait(0.1)
	local door = map:FindFirstChild("StairDoor", true)
	if door then
		sigOf(door:FindFirstChildOfClass("ProximityPrompt"), "Triggered"):Fire(A)
	end
	task.wait(0.1)
	print("door open:", State:GetAttribute("DoorOpen"))
	local down = map:FindFirstChild("Down", true)
	sigOf(down:FindFirstChildOfClass("ProximityPrompt"), "Triggered"):Fire(A)
	task.wait(3)
	print("floor now:", State:GetAttribute("Floor"), "A alive:", A:GetAttribute("Alive"), "B alive:", B:GetAttribute("Alive"))
	print("monsters:", monsters())
	-- 여러 층 빠르게 내려가며 모든 층이 만들어지는지
	local okAll = true
	for f = 2, 100, 7 do
		local mp = workspace:FindFirstChild("Map")
		local nd = 0
		for _, dd in mp:GetDescendants() do
			if dd.Name == "DrawerFront" then
				nd += 1
				local pr = dd:FindFirstChildOfClass("ProximityPrompt")
				if pr then sigOf(pr, "Triggered"):Fire(A) end
			end
		end
		task.wait(0.05)
		local d = mp:FindFirstChild("StairDoor", true)
		if d then
			sigOf(d:FindFirstChildOfClass("ProximityPrompt"), "Triggered"):Fire(A)
		end
		print("  floor", State:GetAttribute("Floor"), "drawers", nd, "locked door", d ~= nil, "doorOpen", State:GetAttribute("DoorOpen"))
		task.wait(0.05)
		local dn = mp:FindFirstChild("Down", true)
		if dn then
			sigOf(dn:FindFirstChildOfClass("ProximityPrompt"), "Triggered"):Fire(A)
			task.wait(2.2)
		end
		tick(3, function(t) setPos(A, 3 * S, 11.5 * S); setPos(B, 3.5 * S, 11.5 * S) end)
	end
	print("floor after loop:", State:GetAttribute("Floor"), "monsters:", monsters())
elseif scenario == "rules" then
	local dbg = SHARED.__44
	for _, f in { 3, 5, 12, 23, 37, 58, 77, 99, 100 } do
		events = {}
		dbg.buildFloor(f)
		task.wait(2.5)
		local cur = State:GetAttribute("Floor")
		local L = dbg.G.L
		print("== floor", cur, table.concat(L.rules, ","))
		-- 무적 상태로 60초 동안 뛰어다니며 모든 괴물/이벤트 로직 실행
		for _, ps in dbg.PS do ps.graceUntil = math.huge end
		local gym, wc, nurse
		for _, r in L.rooms do if r.type == "gym" then gym = r elseif r.type == "wc" then wc = r elseif r.type == "nurse" then nurse = r end end
		tick(60, function(t)
			local x = (3 + (t * 3) % 44) * S
			setPos(A, x, 11.5 * S, Vector3.new(-1, 0, 0), Vector3.new(19, 0, 0))
			if gym and t < 20 then
				setPos(B, (gym.x0 + 3) * S, (gym.y0 + 3) * S, Vector3.new(1, 0, 0), Vector3.new(8, 0, 0))
			elseif wc and t < 40 then
				setPos(B, (wc.x0 + 3) * S, 2.5 * S, Vector3.new(0, 0, -1), Vector3.new(0, 0, 0))
			else
				setPos(B, (48 - (t * 2) % 44) * S, 10.5 * S, Vector3.new(0, 0, -1), Vector3.new(0, 0, 0))
			end
			if math.floor(t * 30) % 90 == 0 then sigOf(Act, "OnServerEvent"):Fire(B, "shout") end
			if math.floor(t * 30) % 120 == 0 then sigOf(Act, "OnServerEvent"):Fire(A, "bandage") end
		end)
		-- 이제 죽을 수 있게
		for _, ps in dbg.PS do ps.graceUntil = 0 end
		tick(25, function(t)
			setPos(A, (3 + (t * 3) % 44) * S, 11.5 * S, Vector3.new(-1, 0, 0), Vector3.new(19, 0, 0))
			setPos(B, 30 * S, 11.5 * S, Vector3.new(0, 0, -1), Vector3.new(0, 0, 0))
		end)
		local kinds = {}
		for _, e in events do kinds[e[2]] = (kinds[e[2]] or 0) + 1 end
		local ks = {}
		for k, v in kinds do table.insert(ks, k .. "=" .. v) end
		table.sort(ks)
		print("  events:", table.concat(ks, " "))
		print("  monsters:", monsters(), "A", A:GetAttribute("Alive"), "B", B:GetAttribute("Alive"))
		for _, e in events do if e[2] == "dead" then print("   dead:", e[1], e[3].kind) end end
		for _, e in events do if e[2] == "msg" then print("   msg:", e[1], e[3].text) end end
		task.wait(7)
	end
end
print("ERRORS:", #errors)
for i, e in errors do if i <= 10 then print(e) end end
process.exit(0)
