--!nonstrict
-- 44교시 생존수업 (팬게임) - 클라이언트
local Players = game:GetService("Players")
local RS = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local UIS = game:GetService("UserInputService")
local CAS = game:GetService("ContextActionService")
local SoundService = game:GetService("SoundService")
local Lighting = game:GetService("Lighting")
local Debris = game:GetService("Debris")
local StarterGui = game:GetService("StarterGui")

local plr = Players.LocalPlayer
local Shared = RS:WaitForChild("Shared")
local Config = require(Shared.Config)
local Grid = require(Shared.Grid)
local MK = require(Shared.ModelKit)

-- 국어 괴물 3D 모델 원본 (서버가 만든 KorMeshLive 를 기다림)
do
	task.spawn(function()
		local live = RS:WaitForChild("KorMeshLive", 60)
		if live then
			MK.korSrc = live
		end
		if RunService:IsStudio() then
			print("[클라] KorMesh 원본:", MK.korSrc and MK.korSrc.Name or "없음")
		end
	end)
end

local Hud = require(script.Hud)
local MV = require(script.MonsterView)
local MirrorFx = require(script.MirrorFx)
local FoldFx = require(script.FoldFx)

local Remotes = RS:WaitForChild("Remotes")
local Net = Remotes:WaitForChild("Net")
local Act = Remotes:WaitForChild("Act")
local State = RS:WaitForChild("GameState")

local S = Config.TILE
local hud = Hud.new(plr)
local L = nil
local cam = workspace.CurrentCamera

pcall(function()
	StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.Backpack, false)
	StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.Health, false)
end)

local function now()
	return workspace:GetServerTimeNow()
end

local function sound(id, vol, speed, parent)
	if not id or id == "" then
		return nil
	end
	local s = Instance.new("Sound")
	s.SoundId = id
	s.Volume = vol or 1
	s.PlaybackSpeed = speed or 1
	s.Parent = parent or SoundService
	s:Play()
	Debris:AddItem(s, 8)
	return s
end

local fear = Instance.new("ColorCorrectionEffect")
fear.Name = "Fear"
fear.Parent = Lighting
local blur = Instance.new("BlurEffect")
blur.Size = 0
blur.Parent = Lighting

-- ===== 상태 =====
local dead = false
local spectIdx = 1
local deathCam = nil
local earsHeld = false
local running = false
local stamina = Config.STAMINA
local quizMid = nil
local quizDeadline = 0
local bc = nil
local whistleOn = false
local controls = nil
task.spawn(function()
	local ok, pm = pcall(function()
		return require(plr:WaitForChild("PlayerScripts"):WaitForChild("PlayerModule"))
	end)
	if ok and pm then
		controls = pm:GetControls()
	end
end)

-- ===== 손전등 (내 화면) =====
local flashPart = Instance.new("Part")
flashPart.Name = "MyFlashlight"
flashPart.Anchored = true
flashPart.CanCollide = false
flashPart.CanQuery = false
flashPart.CanTouch = false
flashPart.Transparency = 1
flashPart.Size = Vector3.new(0.2, 0.2, 0.2)
flashPart.Parent = workspace
local flash = Instance.new("SpotLight")
flash.Range = 48
flash.Angle = 52
flash.Brightness = 2.6
flash.Color = Color3.fromRGB(255, 244, 222)
flash.Shadows = true
flash.Face = Enum.NormalId.Front
flash.Parent = flashPart
local fill = Instance.new("PointLight")
fill.Range = 9
fill.Brightness = 0.35
fill.Color = Color3.fromRGB(200, 205, 220)
fill.Parent = flashPart

-- ===== 캐릭터 =====
local function onChar(char)
	local hum = char:WaitForChild("Humanoid", 10)
	local head = char:WaitForChild("Head", 10)
	if head then
		local hl = head:WaitForChild("Flashlight", 5)
		if hl then
			hl.Enabled = false -- 내 화면에서는 카메라 손전등을 씀
		end
	end
	if Config.SOUNDS.footsteps ~= "" then
		local hrp = char:WaitForChild("HumanoidRootPart", 10)
		local run = hrp and hrp:WaitForChild("Running", 5)
		if run and run:IsA("Sound") then
			run.SoundId = Config.SOUNDS.footsteps
		end
	end
	if hum then
		hum.WalkSpeed = Config.WALK
	end
	dead = false
	deathCam = nil
	cam.CameraType = Enum.CameraType.Custom
	hud.dead.Visible = false
	blur.Size = 0
end
plr.CharacterAdded:Connect(onChar)
if plr.Character then
	task.spawn(onChar, plr.Character)
end

-- ===== 입력 =====
local function setEars(on)
	if earsHeld == on then
		return
	end
	earsHeld = on
	hud.ears.Visible = on
	Act:FireServer("ears", on)
	SoundService.AmbientReverb = on and Enum.ReverbType.PaddedCell or Enum.ReverbType.NoReverb
end

CAS:BindAction("Run", function(_, st)
	running = st == Enum.UserInputState.Begin
	return Enum.ContextActionResult.Sink
end, true, Enum.KeyCode.LeftShift, Enum.KeyCode.ButtonL3)
CAS:SetTitle("Run", "달리기")
CAS:SetPosition("Run", UDim2.new(1, -170, 1, -170))

CAS:BindAction("Ears", function(_, st)
	setEars(st == Enum.UserInputState.Begin)
	return Enum.ContextActionResult.Sink
end, true, Enum.KeyCode.Q, Enum.KeyCode.ButtonL1)
CAS:SetTitle("Ears", "귀 막기")
CAS:SetPosition("Ears", UDim2.new(1, -95, 1, -235))

CAS:BindAction("Shout", function(_, st)
	if st == Enum.UserInputState.Begin then
		Act:FireServer("shout")
		hud:bigText("\"선생님!\"", Color3.fromRGB(255, 255, 255), 0.9)
	end
	return Enum.ContextActionResult.Sink
end, true, Enum.KeyCode.F, Enum.KeyCode.ButtonY)
CAS:SetTitle("Shout", "선생님!")
CAS:SetPosition("Shout", UDim2.new(1, -170, 1, -245))

-- Studio 전용 QA 키: K = 국어 괴물 세워 보기, J = 수업 시작 (서버에서도 IsStudio로 막음)
if RunService:IsStudio() then
	UIS.InputBegan:Connect(function(inp, gpe)
		if gpe then
			return
		end
		if inp.KeyCode == Enum.KeyCode.K then
			Act:FireServer("dev", "kor")
		elseif inp.KeyCode == Enum.KeyCode.J then
			Act:FireServer("dev", "class")
		end
	end)
end

UIS.InputBegan:Connect(function(inp, gpe)
	if gpe then
		return
	end
	if inp.KeyCode == Enum.KeyCode.Space or inp.KeyCode == Enum.KeyCode.ButtonA then
		if plr:GetAttribute("Hidden") == true then
			Act:FireServer("leaveLocker")
		end
	end
end)

CAS:BindAction("Bandage", function(_, st)
	if st == Enum.UserInputState.Begin then
		Act:FireServer("bandage")
	end
	return Enum.ContextActionResult.Sink
end, false, Enum.KeyCode.B)
hud.bandBtn.MouseButton1Click:Connect(function()
	Act:FireServer("bandage")
end)

for i, b in ipairs(hud.quizBtns) do
	b.MouseButton1Click:Connect(function()
		if quizMid then
			Act:FireServer("quiz", i)
			hud.quiz.Visible = false
			quizMid = nil
		end
	end)
end
UIS.InputBegan:Connect(function(inp, gpe)
	if quizMid and (inp.KeyCode == Enum.KeyCode.One or inp.KeyCode == Enum.KeyCode.Two) then
		local i = inp.KeyCode == Enum.KeyCode.One and 1 or 2
		Act:FireServer("quiz", i)
		hud.quiz.Visible = false
		quizMid = nil
	end
	if dead and not gpe and (inp.UserInputType == Enum.UserInputType.MouseButton1 or inp.UserInputType == Enum.UserInputType.Touch) then
		spectIdx += 1
	end
end)

-- ===== 서버 이벤트 =====
local function bell(phase)
	local notes = phase == "class" and { 1.0, 0.84, 0.94, 0.63 } or { 0.63, 0.94, 0.84, 1.0 }
	for i, p in ipairs(notes) do
		task.delay((i - 1) * 0.55, function()
			sound(Config.SOUNDS.bell, 1.2, p)
		end)
	end
end

local function speakers(on)
	local map = workspace:FindFirstChild("Map")
	if not map then
		return
	end
	for _, d in ipairs(map:GetChildren()) do
		if d.Name == "Speaker" then
			local f = d:FindFirstChild("BcFace")
			if f then
				f.Enabled = on
			end
		end
	end
end

local function myTile()
	local char = plr.Character
	local hrp = char and char:FindFirstChild("HumanoidRootPart")
	if not hrp or not L then
		return nil
	end
	local x, y = Grid.toTile(hrp.Position)
	return x, y, Grid.roomAt(L, x, y)
end

local function wallColorFor(floor)
	local tw = math.clamp((floor - 1) / 60, 0, 1)
	return Color3.fromRGB(224, 220, 208):Lerp(Color3.fromRGB(186, 174, 118), math.clamp((tw - 0.3) * 1.6, 0, 1))
end

local handlers = {}

handlers.floor = function(d)
	L = Grid.generate(d.floor, d.seed)
	FoldFx.clear()
	bc = nil
	whistleOn = false
	hud.bcFrame.Visible = false
	hud:hideBig()
	hud.quiz.Visible = false
	quizMid = nil
	speakers(false)
	hud.floorText.Text = Config.floorLabel(d.floor)
	hud.progText.Text = d.floor .. " / " .. Config.MAX_FLOOR
	hud:fadeTo(1, 1.2)
	hud:showFloorBig(Config.floorLabel(d.floor))
	hud:showRules(Config.floorLabel(d.floor), d.rules, Config.RULES)
	hud.penChip.Visible = table.find(d.rules, "run") ~= nil
	task.spawn(function()
		task.wait(0.5)
		MirrorFx.setup(L)
	end)
end

handlers.fade = function(d)
	hud:fadeTo(0, d.t or 1)
end

handlers.msg = function(d)
	hud:toast(d.text, d.color)
end

handlers.bell = function(d)
	bell(d.phase)
	if d.phase == "class" then
		hud:bigText("수업 종이 울렸다! 교실로 들어가!", Color3.fromRGB(255, 60, 60), 3)
	else
		hud:bigText("쉬는 시간", Color3.fromRGB(200, 255, 200), 2)
	end
end

handlers.quiz = function(d)
	quizMid = d.mid
	quizDeadline = d.deadline
	hud.quizQ.Text = d.q
	for i, b in ipairs(hud.quizBtns) do
		b.Text = d.a[i]
	end
	hud.quiz.Visible = true
	hud:toast("국어 선생님이 문 앞에 서서 너를 보고 있다.", Color3.fromRGB(255, 160, 160))
end

handlers.fold = function(d)
	FoldFx.start(d, wallColorFor(L and L.floor or 1))
	local char = plr.Character
	local hrp = char and char:FindFirstChild("HumanoidRootPart")
	if hrp and hrp.Position.X > d.x0 - 10 and hrp.Position.X < d.x1 + 10 and math.abs(hrp.Position.Z - d.wallZ) < 30 then
		hud:toast("사각... 사각... 벽에 무언가 그려진다.", Color3.fromRGB(255, 200, 120))
	end
end

handlers.bc = function(d)
	bc = d
	hud.bcFrame.Visible = true
	speakers(true)
	sound(Config.SOUNDS.static, 1)
	task.spawn(function()
		local n = #d.lines
		for i = 1, n do
			if bc ~= d then
				return
			end
			hud.bcText.Text = "📢 " .. d.lines[i]
			task.wait(d.dur / n)
		end
	end)
end

handlers.bcEnd = function()
	bc = nil
	hud.bcFrame.Visible = false
	speakers(false)
	if controls then
		controls:Enable()
	end
end

handlers.whistle = function(d)
	local _, _, r = myTile()
	if r and r.id == d.room then
		whistleOn = true
		hud:bigText("삐익—!! 움직이지 마!", Color3.fromRGB(255, 40, 40))
		sound(Config.SOUNDS.whistle, 1.5)
	end
end

handlers.whistleEnd = function()
	if whistleOn then
		whistleOn = false
		hud:hideBig()
	end
end

handlers.mirror = function(d)
	MirrorFx.event(d.stage, d.uid)
	if d.uid == plr.UserId then
		if d.stage == "grin" then
			hud:bigText("거울 속의 내가... 웃는다", Color3.fromRGB(255, 80, 80), 2)
		elseif d.stage == "burst" then
			hud:flashRed(0.5)
			hud:bigText("도망쳐!", Color3.fromRGB(255, 30, 30), 1.5)
		end
	end
end

handlers.hit = function(d)
	local char = plr.Character
	local hrp = char and char:FindFirstChild("HumanoidRootPart")
	if hrp and d.dir then
		hrp.AssemblyLinearVelocity = d.dir * 45 + Vector3.new(0, 18, 0)
	end
	hud:flashRed(0.55)
	sound(Config.SOUNDS.scream, 0.6, 1.4)
end

handlers.penalty = function()
	hud:flashRed(0.35)
	sound(Config.SOUNDS.heartbeat, 1.4)
end

handlers.shout = function(d)
	local p = Players:GetPlayerByUserId(d.uid)
	local head = p and p.Character and p.Character:FindFirstChild("Head")
	if head and p ~= plr then
		local bb = Instance.new("BillboardGui")
		bb.Size = UDim2.fromOffset(140, 40)
		bb.StudsOffset = Vector3.new(0, 2.5, 0)
		bb.AlwaysOnTop = true
		local t = Instance.new("TextLabel")
		t.Size = UDim2.fromScale(1, 1)
		t.BackgroundTransparency = 1
		t.Text = "\"선생님!\""
		t.TextColor3 = Color3.fromRGB(255, 255, 255)
		t.TextStrokeTransparency = 0
		t.TextScaled = true
		t.Font = Enum.Font.GothamBlack
		t.Parent = bb
		bb.Parent = head
		Debris:AddItem(bb, 1.5)
	end
end

handlers.dead = function(d)
	dead = true
	hud.quiz.Visible = false
	quizMid = nil
	setEars(false)
	hud.ears.Visible = false
	hud.locker.Visible = false
	if controls then
		controls:Enable()
	end
	sound(Config.SOUNDS.scream, 1.6)
	local ok = false
	if d.kind == "decal" and d.extra then
		-- 벽에 그려진 내 모습을 보여준다
		local e = d.extra
		local target = Vector3.new(e.x, 4.6, e.z)
		local from = target + Vector3.new(0, 1.2, e.dir * 13)
		deathCam = { t0 = os.clock(), from = cam.CFrame, to = CFrame.lookAt(from, target) }
		ok = true
		hud:flashRed(0.9)
	elseif d.mid and d.mid ~= 0 then
		ok = MV.jumpscare(d.mid, 2.2)
	end
	if not ok and d.kind ~= "decal" then
		local kindMap = { quiz = "kor", kor = "kor", sci = "sci", pe = "pe", ball = "ball", nurse = "nurse", bc = "bcm", pen = "pen", mirror = "student" }
		MV.jumpscareKind(kindMap[d.kind] or "kor", 2.2)
	end
	hud:flashRed(0.7)
	task.delay(d.kind == "decal" and 3.2 or 2.2, function()
		if not dead then
			return
		end
		hud.deadTitle.Text = Config.DEATH_TEXT[d.kind] or "사라졌다."
		hud.deadSub.Text = "친구가 아래층으로 내려가면 함께 다시 깨어난다."
		hud.deadHint.Text = "화면을 누르면 다른 친구 시점으로 바뀝니다"
		hud.dead.Visible = true
		hud.dead.BackgroundTransparency = 0.55
	end)
end

handlers.wipe = function(d)
	hud.deadTitle.Text = "모두 사라졌다."
	hud.deadSub.Text = d.label .. " 부터 다시 시작한다..."
	hud.deadHint.Text = ""
	hud.dead.Visible = true
	hud.dead.BackgroundTransparency = 0.1
end

handlers.win = function(d)
	hud.deadTitle.Text = "44교시 생존 완료"
	hud.deadTitle.TextColor3 = Color3.fromRGB(255, 240, 200)
	hud.deadSub.Text = "정문 밖으로 나왔다. 아침 해가 뜬다... 정말 끝난 걸까?"
	hud.deadHint.Text = "잠시 후 1층부터 다시 시작합니다"
	hud.dead.Visible = true
	hud.dead.BackgroundTransparency = 0.05
	task.delay(13, function()
		hud.deadTitle.TextColor3 = Color3.fromRGB(200, 20, 20)
	end)
end

Net.OnClientEvent:Connect(function(kind, data)
	local h = handlers[kind]
	if h then
		local ok, err = pcall(h, data or {})
		if not ok then
			warn("[44교시] " .. tostring(kind) .. ": " .. tostring(err))
		end
	end
end)

MV.init()
Act:FireServer("ready")

-- ===== 매 프레임 =====
local flickerT = 0
RunService:BindToRenderStep("Main44", Enum.RenderPriority.Camera.Value + 1, function(dt)
	dt = math.min(dt, 0.1)
	local char = plr.Character
	local hum = char and char:FindFirstChildOfClass("Humanoid")
	local hrp = char and char:FindFirstChild("HumanoidRootPart")
	local t = now()

	-- 손전등
	local ccf = cam.CFrame
	flashPart.CFrame = ccf * CFrame.new(0.4, -0.35, 0.2)

	-- 위쪽 HUD
	local phase = State:GetAttribute("Phase") or "none"
	local pend = State:GetAttribute("PhaseEnd") or 0
	local left = math.max(0, pend - t)
	if phase == "class" then
		hud.phaseText.Text = string.format("🔔 수업 중  %d초", math.ceil(left))
		hud.phaseText.TextColor3 = Color3.fromRGB(255, 110, 110)
		hud.bar.Size = UDim2.fromScale(left / Config.CLASS_TIME, 1)
		hud.bar.BackgroundColor3 = Color3.fromRGB(200, 40, 40)
	elseif phase == "break" then
		hud.phaseText.Text = string.format("쉬는 시간  %d초", math.ceil(left))
		hud.phaseText.TextColor3 = Color3.fromRGB(200, 230, 200)
		hud.bar.Size = UDim2.fromScale(math.clamp(left / Config.BREAK_TIME, 0, 1), 1)
		hud.bar.BackgroundColor3 = Color3.fromRGB(90, 170, 110)
	else
		hud.phaseText.Text = "종이 울리지 않는 층"
		hud.phaseText.TextColor3 = Color3.fromRGB(160, 160, 160)
		hud.bar.Size = UDim2.fromScale(0, 1)
	end
	local key = State:GetAttribute("KeyFound")
	local door = State:GetAttribute("DoorOpen")
	hud.keyText.Text = door and "🚪 계단 열림" or (key and "🔑 열쇠 있음" or "🔑 열쇠 없음")
	hud.keyText.TextColor3 = (key or door) and Color3.fromRGB(255, 220, 90) or Color3.fromRGB(150, 150, 150)

	-- 상태 칩
	local pen = plr:GetAttribute("Penalty") or 0
	hud.penText.Text = "벌점 " .. string.rep("●", pen) .. string.rep("○", math.max(0, 3 - pen))
	hud.penText.TextColor3 = pen >= 2 and Color3.fromRGB(255, 80, 80) or Color3.fromRGB(230, 230, 230)
	local bleeding = plr:GetAttribute("Bleed")
	hud.bleedChip.Visible = bleeding == true
	hud.bleedText.Text = "🩸 출혈 중 — 밴드를 붙여!"
	hud.bleedText.TextColor3 = Color3.fromRGB(255, 90, 90)
	hud.peChip.Visible = plr:GetAttribute("HasPE") == true
	hud.peText.Text = "👕 체육복 착용"
	local bands = plr:GetAttribute("Bands") or 0
	hud.bandBtn.Visible = bands > 0 or bleeding == true
	hud.bandBtn.Text = "밴드 " .. bands .. "개 붙이기 (B)"
	hud.locker.Visible = plr:GetAttribute("Hidden") == true and not dead

	-- 사물함 프롬프트 문구 바꾸기
	local myLocker = plr:GetAttribute("Locker") or 0

	-- 달리기
	if hum and not dead then
		local moving = hum.MoveDirection.Magnitude > 0.1
		local canRun = running and moving and stamina > 0 and not earsHeld
		if canRun then
			stamina = math.max(0, stamina - dt)
		else
			stamina = math.min(Config.STAMINA, stamina + dt * (moving and 0.5 or 0.9))
		end
		if earsHeld then
			hum.WalkSpeed = Config.EARS_WALK
		elseif canRun then
			hum.WalkSpeed = Config.RUN
		else
			hum.WalkSpeed = Config.WALK
		end
		hud.stam.Size = UDim2.fromScale(stamina / Config.STAMINA, 1)
		hud.stamBg.Visible = stamina < Config.STAMINA - 0.05
	end

	-- 질문 타이머
	if quizMid then
		local u = math.clamp((quizDeadline - t) / 11, 0, 1)
		hud.quizBar.Size = UDim2.fromScale(u, 1)
		if u <= 0 then
			hud.quiz.Visible = false
			quizMid = nil
		end
	end

	-- 방송: 귀를 막지 않으면 끌려간다
	if bc and not dead then
		for _, n in ipairs(hud.noise) do
			n.Position = UDim2.fromScale(0, math.random())
			n.BackgroundTransparency = earsHeld and 0.97 or (0.7 + math.random() * 0.25)
		end
		hud.earHint.Visible = not earsHeld
		local exp = plr:GetAttribute("Exposure") or 0
		blur.Size = earsHeld and 0 or math.min(14, exp * 2.4)
		fear.TintColor = Color3.new(1, 1 - math.min(0.5, exp * 0.09), 1 - math.min(0.5, exp * 0.09))
		local v = MV.get(bc.mid)
		if exp > 1.4 and not earsHeld and v and hum and hrp then
			if controls then
				controls:Disable()
			end
			local d = v.cf.Position - hrp.Position
			d = Vector3.new(d.X, 0, d.Z)
			if d.Magnitude > 1 then
				hum:Move(d.Unit, false)
			end
			-- 시선도 끌려간다
			local cur = cam.CFrame
			local want = CFrame.lookAt(cur.Position, v.cf.Position + Vector3.new(0, 7, 0))
			cam.CFrame = cur:Lerp(want, math.min(1, dt * 1.2))
		elseif controls then
			controls:Enable()
		end
	else
		blur.Size = dead and blur.Size or 0
	end

	-- 가까운 괴물: 공포 연출
	local nearest = math.huge
	local chasing = false
	if hrp then
		for _, v in pairs(MV.all()) do
			if v.root and v.root.Parent then
				local d = (v.cf.Position - hrp.Position).Magnitude
				if d < nearest then
					nearest = d
				end
				local st = v.root:GetAttribute("State")
				if d < 40 and (st == "hunt" or st == "lock" or st == "chase") then
					chasing = true
				end
			end
		end
	end
	local fearA = math.clamp(1 - nearest / 30, 0, 1)
	if chasing then
		fearA = math.max(fearA, 0.4)
	end
	if bleeding then
		fearA = math.max(fearA, 0.25 + math.sin(os.clock() * 4) * 0.1)
	end
	hud:setRed(fearA * 0.8)
	if not bc then
		fear.Saturation = -fearA * 0.6
		fear.Contrast = fearA * 0.25
		fear.TintColor = Color3.new(1, 1 - fearA * 0.15, 1 - fearA * 0.15)
	end
	-- 괴물이 가까우면 손전등이 깜빡인다
	if nearest < 22 and math.random() < 0.08 then
		flash.Enabled = not flash.Enabled
	elseif not flash.Enabled and math.random() < 0.3 then
		flash.Enabled = true
	end
	if fearA > 0.5 and not dead then
		local s = (fearA - 0.5) * 0.06
		cam.CFrame = cam.CFrame * CFrame.Angles((math.random() - 0.5) * s, (math.random() - 0.5) * s, 0)
	end

	-- 조명 깜빡임
	flickerT -= dt
	if flickerT <= 0 then
		flickerT = 0.08
		local map = workspace:FindFirstChild("Map")
		if map then
			for _, p in ipairs(map:GetChildren()) do
				if p.Name == "Light" and p:GetAttribute("Flicker") and math.random() < 0.25 then
					local sl = p:FindFirstChildOfClass("SurfaceLight")
					if sl then
						sl.Enabled = math.random() < 0.6
						p.Material = sl.Enabled and Enum.Material.Neon or Enum.Material.SmoothPlastic
					end
				end
			end
		end
	end
	local _ = myLocker

	-- 죽음 카메라 / 관전
	if dead then
		if deathCam then
			cam.CameraType = Enum.CameraType.Scriptable
			local u = math.clamp((os.clock() - deathCam.t0) / 1.4, 0, 1)
			u = u * u * (3 - 2 * u)
			cam.CFrame = deathCam.from:Lerp(deathCam.to, u)
			if os.clock() - deathCam.t0 > 5 then
				deathCam = nil
			end
		else
			local alive = {}
			for _, p in ipairs(Players:GetPlayers()) do
				if p ~= plr and p:GetAttribute("Alive") and p.Character and p.Character:FindFirstChild("Head") then
					table.insert(alive, p)
				end
			end
			if #alive > 0 then
				cam.CameraType = Enum.CameraType.Scriptable
				local p = alive[(spectIdx - 1) % #alive + 1]
				local head = p.Character.Head
				cam.CFrame = cam.CFrame:Lerp(head.CFrame * CFrame.new(0, 0.4, 0.2), math.min(1, dt * 10))
				hud.deadHint.Text = p.DisplayName .. " 의 시점 · 화면을 누르면 다른 친구로"
			end
		end
	end
end)

-- 사물함 안에 있을 때 내 사물함의 버튼 글자를 '나가기'로
task.spawn(function()
	while true do
		task.wait(0.3)
		local map = workspace:FindFirstChild("Map")
		local idx = plr:GetAttribute("Locker") or 0
		if map then
			for _, m in ipairs(map:GetChildren()) do
				if m.Name == "Locker" then
					local i = m:GetAttribute("Index") or -1
					local hit = m:FindFirstChild("Hit")
					local pr = hit and hit:FindFirstChildOfClass("ProximityPrompt")
					if pr then
						pr.ActionText = (i == idx) and "나가기" or "숨기"
					end
				end
			end
		end
	end
end)
