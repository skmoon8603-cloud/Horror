--!nonstrict
-- 화면 UI
local Hud = {}
Hud.__index = Hud

local rgb = Color3.fromRGB
local FONT = Enum.Font.GothamBold
local FONT2 = Enum.Font.GothamMedium

local function new(class, props, parent)
	local o = Instance.new(class)
	for k, v in pairs(props) do
		o[k] = v
	end
	o.Parent = parent
	return o
end

local function corner(p, r)
	new("UICorner", { CornerRadius = UDim.new(0, r or 10) }, p)
end
local function stroke(p, c, t)
	new("UIStroke", { Color = c or rgb(0, 0, 0), Thickness = t or 1.5, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }, p)
end

local function text(parent, props)
	local t = new("TextLabel", {
		BackgroundTransparency = 1,
		TextColor3 = rgb(235, 235, 235),
		Font = FONT,
		TextScaled = true,
		Text = "",
	}, parent)
	for k, v in pairs(props) do
		if k ~= "max" then
			t[k] = v
		end
	end
	local c = Instance.new("UITextSizeConstraint")
	c.MaxTextSize = props.max or 28
	c.Parent = t
	return t
end

function Hud.new(plr)
	local self = setmetatable({}, Hud)
	local gui = new("ScreenGui", { Name = "HUD", ResetOnSpawn = false, IgnoreGuiInset = true, ZIndexBehavior = Enum.ZIndexBehavior.Sibling, DisplayOrder = 5 }, plr:WaitForChild("PlayerGui"))
	self.gui = gui

	-- 비네트 (화면 가장자리 어둡게)
	local vig = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, ZIndex = 1 }, gui)
	self.vig = vig
	local function edge(pos, size, rot)
		local f = new("Frame", { Position = pos, Size = size, BackgroundColor3 = rgb(0, 0, 0), BorderSizePixel = 0, ZIndex = 1 }, vig)
		new("UIGradient", { Rotation = rot, Transparency = NumberSequence.new(0.15, 1) }, f)
		return f
	end
	edge(UDim2.fromScale(0, 0), UDim2.fromScale(1, 0.22), 90)
	edge(UDim2.fromScale(0, 0.78), UDim2.fromScale(1, 0.22), -90)
	edge(UDim2.fromScale(0, 0), UDim2.fromScale(0.18, 1), 0)
	edge(UDim2.fromScale(0.82, 0), UDim2.fromScale(0.18, 1), 180)

	-- 공포/출혈 붉은 가장자리
	local red = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, ZIndex = 2 }, gui)
	self.red = red
	self.redEdges = {}
	for _, e in ipairs({ { UDim2.fromScale(0, 0), UDim2.fromScale(1, 0.25), 90 }, { UDim2.fromScale(0, 0.75), UDim2.fromScale(1, 0.25), -90 }, { UDim2.fromScale(0, 0), UDim2.fromScale(0.25, 1), 0 }, { UDim2.fromScale(0.75, 0), UDim2.fromScale(0.25, 1), 180 } }) do
		local f = new("Frame", { Position = e[1], Size = e[2], BackgroundColor3 = rgb(170, 0, 0), BorderSizePixel = 0, ZIndex = 2, BackgroundTransparency = 1 }, red)
		new("UIGradient", { Rotation = e[3], Transparency = NumberSequence.new(0, 1) }, f)
		table.insert(self.redEdges, f)
	end

	-- 중앙 점
	local dot = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(4, 4), BackgroundColor3 = rgb(230, 230, 230), BackgroundTransparency = 0.4, ZIndex = 3 }, gui)
	corner(dot, 2)

	-- 위쪽: 층 / 종
	local top = new("Frame", { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 8), Size = UDim2.new(0, 300, 0, 74), BackgroundColor3 = rgb(10, 10, 12), BackgroundTransparency = 0.35, ZIndex = 5 }, gui)
	corner(top, 12)
	stroke(top, rgb(90, 20, 20), 1.5)
	self.floorText = text(top, { Position = UDim2.new(0, 12, 0, 4), Size = UDim2.new(0.5, -12, 0, 30), TextXAlignment = Enum.TextXAlignment.Left, TextColor3 = rgb(255, 255, 255), ZIndex = 6, max = 26 })
	self.progText = text(top, { Position = UDim2.new(0.5, 0, 0, 6), Size = UDim2.new(0.5, -12, 0, 24), TextXAlignment = Enum.TextXAlignment.Right, TextColor3 = rgb(170, 170, 170), Font = FONT2, ZIndex = 6, max = 18 })
	self.phaseText = text(top, { Position = UDim2.new(0, 12, 0, 36), Size = UDim2.new(0.65, -12, 0, 20), TextXAlignment = Enum.TextXAlignment.Left, Font = FONT2, TextColor3 = rgb(220, 200, 200), ZIndex = 6, max = 17 })
	self.keyText = text(top, { Position = UDim2.new(0.6, 0, 0, 36), Size = UDim2.new(0.4, -12, 0, 20), TextXAlignment = Enum.TextXAlignment.Right, Font = FONT2, TextColor3 = rgb(150, 150, 150), ZIndex = 6, max = 16 })
	local barBg = new("Frame", { Position = UDim2.new(0, 12, 1, -12), Size = UDim2.new(1, -24, 0, 5), BackgroundColor3 = rgb(50, 50, 50), BorderSizePixel = 0, ZIndex = 6 }, top)
	corner(barBg, 3)
	self.bar = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = rgb(200, 40, 40), BorderSizePixel = 0, ZIndex = 7 }, barBg)
	corner(self.bar, 3)

	-- 오른쪽 위 버튼: 교칙
	self.rulesBtn = new("TextButton", { AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -10, 0, 10), Size = UDim2.new(0, 76, 0, 34), BackgroundColor3 = rgb(120, 20, 20), Text = "교칙", TextColor3 = rgb(255, 255, 255), Font = FONT, TextSize = 18, ZIndex = 8 }, gui)
	corner(self.rulesBtn, 8)

	-- 왼쪽 아래 상태
	local st = new("Frame", { Position = UDim2.new(0, 10, 0, 92), Size = UDim2.new(0, 170, 0, 120), BackgroundTransparency = 1, ZIndex = 5 }, gui)
	local list = new("UIListLayout", { Padding = UDim.new(0, 4), SortOrder = Enum.SortOrder.LayoutOrder }, st)
	local function chip(order)
		local f = new("Frame", { Size = UDim2.new(0, 160, 0, 26), BackgroundColor3 = rgb(10, 10, 12), BackgroundTransparency = 0.35, LayoutOrder = order, Visible = false, ZIndex = 5 }, st)
		corner(f, 8)
		local t = text(f, { Position = UDim2.new(0, 8, 0, 0), Size = UDim2.new(1, -16, 1, 0), TextXAlignment = Enum.TextXAlignment.Left, Font = FONT2, ZIndex = 6, max = 16 })
		return f, t
	end
	self.penChip, self.penText = chip(1)
	self.bleedChip, self.bleedText = chip(2)
	self.peChip, self.peText = chip(3)
	self.bandBtn = new("TextButton", { Size = UDim2.new(0, 160, 0, 30), BackgroundColor3 = rgb(230, 230, 225), Text = "밴드 0개 (B)", TextColor3 = rgb(30, 30, 30), Font = FONT, TextSize = 15, LayoutOrder = 4, Visible = false, ZIndex = 6 }, st)
	corner(self.bandBtn, 8)
	local _ = list

	-- 달리기 체력
	local stamBg = new("Frame", { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -18), Size = UDim2.new(0, 160, 0, 6), BackgroundColor3 = rgb(40, 40, 40), BackgroundTransparency = 0.3, BorderSizePixel = 0, ZIndex = 5 }, gui)
	corner(stamBg, 3)
	self.stamBg = stamBg
	self.stam = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = rgb(230, 230, 230), BorderSizePixel = 0, ZIndex = 6 }, stamBg)
	corner(self.stam, 3)

	-- 알림 (가운데 위)
	self.toasts = new("Frame", { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 92), Size = UDim2.new(0.8, 0, 0, 120), BackgroundTransparency = 1, ZIndex = 9 }, gui)
	new("UIListLayout", { Padding = UDim.new(0, 4), HorizontalAlignment = Enum.HorizontalAlignment.Center, SortOrder = Enum.SortOrder.LayoutOrder }, self.toasts)
	self.toastN = 0

	-- 큰 경고 글씨 (호루라기, 종)
	self.big = text(gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.36), Size = UDim2.new(0.9, 0, 0, 60), TextColor3 = rgb(255, 50, 50), Visible = false, ZIndex = 20, max = 48, TextStrokeTransparency = 0.3 })

	-- 방송 자막 + 잡음
	self.bcFrame = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Visible = false, ZIndex = 15 }, gui)
	self.noise = {}
	for i = 1, 26 do
		local n = new("Frame", { BackgroundColor3 = rgb(255, 255, 255), BackgroundTransparency = 0.85, BorderSizePixel = 0, Size = UDim2.fromScale(1, 0.01), ZIndex = 15 }, self.bcFrame)
		table.insert(self.noise, n)
	end
	self.bcText = text(self.bcFrame, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -110), Size = UDim2.new(0.9, 0, 0, 40), TextColor3 = rgb(255, 80, 80), Font = FONT, ZIndex = 16, max = 30, TextStrokeTransparency = 0.2 })
	self.earHint = text(self.bcFrame, { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 165), Size = UDim2.new(0.8, 0, 0, 30), TextColor3 = rgb(255, 255, 255), ZIndex = 16, max = 22, Text = "귀를 막아! (Q / 귀 막기 버튼 꾹)" })

	-- 귀 막기 손
	self.ears = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Visible = false, ZIndex = 14 }, gui)
	for _, x in ipairs({ -0.08, 1.08 }) do
		local h = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(x, 0.55), Size = UDim2.fromScale(0.34, 0.75), BackgroundColor3 = rgb(200, 160, 135), ZIndex = 14 }, self.ears)
		corner(h, 200)
		stroke(h, rgb(60, 40, 30), 3)
	end

	-- 사물함 안
	self.locker = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, Visible = false, ZIndex = 13 }, gui)
	new("Frame", { Position = UDim2.fromScale(0, 0), Size = UDim2.fromScale(1, 0.22), BackgroundColor3 = rgb(10, 12, 14), BackgroundTransparency = 0.05, BorderSizePixel = 0, ZIndex = 13 }, self.locker)
	new("Frame", { Position = UDim2.fromScale(0, 0.78), Size = UDim2.fromScale(1, 0.22), BackgroundColor3 = rgb(10, 12, 14), BackgroundTransparency = 0.05, BorderSizePixel = 0, ZIndex = 13 }, self.locker)
	text(self.locker, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -60), Size = UDim2.new(0.8, 0, 0, 26), Text = "사물함 안. 숨을 죽인다... (스페이스바로 나가기)", ZIndex = 14, max = 18, TextColor3 = rgb(200, 200, 200) })

	-- 국어 질문
	local qz = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.58), Size = UDim2.new(0, 340, 0, 210), BackgroundColor3 = rgb(236, 232, 220), Visible = false, ZIndex = 30 }, gui)
	corner(qz, 6)
	stroke(qz, rgb(40, 30, 30), 3)
	self.quiz = qz
	text(qz, { Position = UDim2.new(0, 10, 0, 8), Size = UDim2.new(1, -20, 0, 22), Text = "국어 선생님: \"바르게 고쳐 보세요.\"", TextColor3 = rgb(120, 20, 20), ZIndex = 31, max = 18 })
	self.quizQ = text(qz, { Position = UDim2.new(0, 10, 0, 36), Size = UDim2.new(1, -20, 0, 44), TextColor3 = rgb(20, 20, 20), ZIndex = 31, max = 26 })
	self.quizBtns = {}
	for i = 1, 2 do
		local b = new("TextButton", { Position = UDim2.new((i - 1) * 0.5, i == 1 and 12 or 6, 0, 96), Size = UDim2.new(0.5, -18, 0, 64), BackgroundColor3 = rgb(30, 60, 48), TextColor3 = rgb(240, 240, 230), Font = FONT, TextSize = 24, Text = "", Modal = true, ZIndex = 31 }, qz)
		corner(b, 8)
		table.insert(self.quizBtns, b)
	end
	local qbarBg = new("Frame", { Position = UDim2.new(0, 12, 1, -24), Size = UDim2.new(1, -24, 0, 8), BackgroundColor3 = rgb(180, 170, 160), BorderSizePixel = 0, ZIndex = 31 }, qz)
	self.quizBar = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = rgb(160, 20, 20), BorderSizePixel = 0, ZIndex = 32 }, qbarBg)

	-- 교칙 게시판
	local rb = new("Frame", { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.new(0.92, 0, 0.84, 0), BackgroundColor3 = rgb(236, 230, 214), Visible = false, ZIndex = 40 }, gui)
	new("UISizeConstraint", { MaxSize = Vector2.new(560, 700) }, rb)
	corner(rb, 6)
	stroke(rb, rgb(90, 20, 20), 4)
	self.ruleBoard = rb
	self.ruleTitle = text(rb, { Position = UDim2.new(0, 16, 0, 12), Size = UDim2.new(1, -32, 0, 38), TextColor3 = rgb(140, 16, 16), Font = Enum.Font.GothamBlack, ZIndex = 41, max = 30 })
	text(rb, { Position = UDim2.new(0, 16, 0, 52), Size = UDim2.new(1, -32, 0, 20), Text = "학생들은 아래 교칙을 반드시 지켜야 합니다. 계단으로 아래층에 내려가세요. 계단이 잠겨 있으면 교무실 서랍에서 열쇠를 찾으세요.", TextColor3 = rgb(70, 60, 60), Font = FONT2, ZIndex = 41, max = 15 })
	self.ruleList = new("ScrollingFrame", { Position = UDim2.new(0, 14, 0, 80), Size = UDim2.new(1, -28, 1, -146), BackgroundTransparency = 1, ScrollBarThickness = 6, CanvasSize = UDim2.new(), AutomaticCanvasSize = Enum.AutomaticSize.Y, ZIndex = 41, BorderSizePixel = 0 }, rb)
	new("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder }, self.ruleList)
	self.ruleOk = new("TextButton", { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -14), Size = UDim2.new(0, 200, 0, 44), BackgroundColor3 = rgb(130, 20, 20), Text = "알겠습니다", TextColor3 = rgb(255, 255, 255), Font = FONT, TextSize = 20, Modal = true, ZIndex = 42 }, rb)
	corner(self.ruleOk, 8)
	-- 키보드로도 닫기 (Enter / Space / 패드 A)
	game:GetService("UserInputService").InputBegan:Connect(function(inp)
		if rb.Visible and (inp.KeyCode == Enum.KeyCode.Return or inp.KeyCode == Enum.KeyCode.Space or inp.KeyCode == Enum.KeyCode.ButtonA) then
			rb.Visible = false
		end
	end)
	self.ruleOk.MouseButton1Click:Connect(function()
		rb.Visible = false
	end)
	self.rulesBtn.MouseButton1Click:Connect(function()
		rb.Visible = not rb.Visible
	end)

	-- 사망 / 전멸 / 엔딩
	local dead = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = rgb(0, 0, 0), BackgroundTransparency = 0.25, Visible = false, ZIndex = 50 }, gui)
	self.dead = dead
	self.deadTitle = text(dead, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.4), Size = UDim2.new(0.9, 0, 0, 52), TextColor3 = rgb(200, 20, 20), Font = Enum.Font.GothamBlack, ZIndex = 51, max = 44 })
	self.deadSub = text(dead, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.new(0.9, 0, 0, 28), TextColor3 = rgb(220, 220, 220), Font = FONT2, ZIndex = 51, max = 20 })
	self.deadHint = text(dead, { AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -40), Size = UDim2.new(0.9, 0, 0, 22), TextColor3 = rgb(150, 150, 150), Font = FONT2, ZIndex = 51, max = 16 })

	-- 붉은 번쩍임 / 검은 화면
	self.flash = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = rgb(160, 0, 0), BackgroundTransparency = 1, ZIndex = 60 }, gui)
	self.fade = new("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = rgb(0, 0, 0), BackgroundTransparency = 1, ZIndex = 70 }, gui)
	self.floorBig = text(gui, { AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.45), Size = UDim2.new(0.9, 0, 0, 70), TextColor3 = rgb(255, 255, 255), Font = Enum.Font.GothamBlack, ZIndex = 71, max = 60, TextTransparency = 1, TextStrokeTransparency = 1 })
	return self
end

function Hud:toast(msg, color)
	self.toastN += 1
	local f = Instance.new("Frame")
	f.Size = UDim2.new(1, 0, 0, 28)
	f.BackgroundColor3 = rgb(8, 8, 10)
	f.BackgroundTransparency = 0.3
	f.LayoutOrder = self.toastN
	f.ZIndex = 9
	corner(f, 8)
	local t = text(f, { Size = UDim2.new(1, -16, 1, 0), Position = UDim2.new(0, 8, 0, 0), Text = msg, TextColor3 = color or rgb(235, 235, 235), Font = FONT2, ZIndex = 10, max = 17 })
	f.Parent = self.toasts
	local kids = {}
	for _, c in ipairs(self.toasts:GetChildren()) do
		if c:IsA("Frame") then
			table.insert(kids, c)
		end
	end
	if #kids > 4 then
		table.sort(kids, function(a, b)
			return a.LayoutOrder < b.LayoutOrder
		end)
		kids[1]:Destroy()
	end
	task.delay(4.5, function()
		if f.Parent then
			for i = 0, 10 do
				f.BackgroundTransparency = 0.3 + i * 0.07
				t.TextTransparency = i / 10
				task.wait(0.03)
			end
			f:Destroy()
		end
	end)
end

function Hud:bigText(msg, color, dur)
	self.big.Text = msg
	self.big.TextColor3 = color or rgb(255, 50, 50)
	self.big.Visible = true
	self._bigId = (self._bigId or 0) + 1
	local id = self._bigId
	if dur then
		task.delay(dur, function()
			if self._bigId == id then
				self.big.Visible = false
			end
		end)
	end
end

function Hud:hideBig()
	self.big.Visible = false
end

function Hud:showRules(floorLabel, rules, RULES)
	self.ruleTitle.Text = "[ " .. floorLabel .. " 교칙 ]"
	for _, c in ipairs(self.ruleList:GetChildren()) do
		if c:IsA("Frame") then
			c:Destroy()
		end
	end
	for i, r in ipairs(rules) do
		local R = RULES[r]
		local f = new("Frame", { Size = UDim2.new(1, -8, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundColor3 = rgb(250, 246, 234), LayoutOrder = i, ZIndex = 41 }, self.ruleList)
		corner(f, 6)
		new("UIPadding", { PaddingTop = UDim.new(0, 8), PaddingBottom = UDim.new(0, 8), PaddingLeft = UDim.new(0, 10), PaddingRight = UDim.new(0, 10) }, f)
		new("UIListLayout", { Padding = UDim.new(0, 2) }, f)
		new("TextLabel", { Size = UDim2.new(1, 0, 0, 24), BackgroundTransparency = 1, Text = "제" .. i .. "조  " .. R.title, TextColor3 = rgb(150, 20, 20), Font = Enum.Font.GothamBlack, TextSize = 19, TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 42 }, f)
		new("TextLabel", { Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, BackgroundTransparency = 1, Text = R.text, TextColor3 = rgb(40, 34, 30), Font = FONT2, TextSize = 16, TextWrapped = true, TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 42 }, f)
	end
	self.ruleBoard.Visible = true
end

function Hud:flashRed(a)
	self.flash.BackgroundTransparency = 1 - (a or 0.6)
	task.spawn(function()
		for i = 1, 12 do
			task.wait(0.03)
			self.flash.BackgroundTransparency = math.min(1, self.flash.BackgroundTransparency + 0.06)
		end
		self.flash.BackgroundTransparency = 1
	end)
end

function Hud:setRed(a)
	for _, f in ipairs(self.redEdges) do
		f.BackgroundTransparency = 1 - a
	end
end

function Hud:fadeTo(target, dur)
	local start = self.fade.BackgroundTransparency
	local t0 = os.clock()
	self._fadeId = (self._fadeId or 0) + 1
	local id = self._fadeId
	task.spawn(function()
		while self._fadeId == id do
			local u = math.clamp((os.clock() - t0) / dur, 0, 1)
			self.fade.BackgroundTransparency = start + (target - start) * u
			if u >= 1 then
				break
			end
			task.wait()
		end
	end)
end

function Hud:showFloorBig(label)
	self.floorBig.Text = label
	task.spawn(function()
		for i = 0, 10 do
			self.floorBig.TextTransparency = 1 - i / 10
			task.wait(0.04)
		end
		task.wait(1.6)
		for i = 0, 10 do
			self.floorBig.TextTransparency = i / 10
			task.wait(0.05)
		end
	end)
end

return Hud
