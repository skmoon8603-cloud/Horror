--!nonstrict
-- 괴물 모델 + 애니메이션. 파트와 SurfaceGui(얼굴)로만 만든다. (이미지 업로드 필요 없음)
local Rig = require(script.Parent.Rig)

local MK = {}

local rgb = Color3.fromRGB
local V = Vector3.new
local CF = CFrame.new
local ANG = CFrame.Angles
local PI = math.pi
local sin, cos, abs, rand = math.sin, math.cos, math.abs, math.random

local M = Enum.Material
local FABRIC, SMOOTH, GLASS, METAL, NEON = M.Fabric, M.SmoothPlastic, M.Glass, M.Metal, M.Neon

-- ============================================================
-- 얼굴(SurfaceGui) 그리기 도구
-- ============================================================
local function canvas(R, bone, w, h, off, o)
	o = o or {}
	local pps = o.pps or 110
	local plate = Rig.newPart(V(w, h, 0.05), rgb(0, 0, 0), SMOOTH, nil)
	plate.Transparency = 1
	plate.CastShadow = false
	plate.Name = o.name or "Face"
	if R then
		R:attach(bone, plate, off)
	end
	local g = Instance.new("SurfaceGui")
	g.Face = o.face or Enum.NormalId.Front
	g.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	g.PixelsPerStud = pps
	g.LightInfluence = o.light or 1
	g.Brightness = o.bright or 1
	g.ClipsDescendants = true
	g.ZOffset = 0
	g.Parent = plate
	return { gui = g, plate = plate, W = w * pps, H = h * pps }
end
MK.canvas = canvas

local function canvasOn(part, face, w, h, o)
	o = o or {}
	local pps = o.pps or 60
	local g = Instance.new("SurfaceGui")
	g.Face = face
	g.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	g.PixelsPerStud = pps
	g.LightInfluence = o.light or 1
	g.Brightness = o.bright or 1
	g.ClipsDescendants = true
	g.Parent = part
	return { gui = g, plate = part, W = w * pps, H = h * pps }
end
MK.canvasOn = canvasOn

local function rect(ctx, x, y, w, h, color, o)
	o = o or {}
	local f = Instance.new("Frame")
	f.AnchorPoint = Vector2.new(0.5, 0.5)
	f.Position = UDim2.fromScale(x, y)
	f.Size = UDim2.fromScale(w, h)
	f.BackgroundColor3 = color
	f.BorderSizePixel = 0
	f.BackgroundTransparency = o.t or 0
	f.Rotation = o.r or 0
	f.ZIndex = o.z or 1
	if o.round then
		local c = Instance.new("UICorner")
		c.CornerRadius = UDim.new(o.round, 0)
		c.Parent = f
	end
	if o.stroke then
		local s = Instance.new("UIStroke")
		s.Color = o.stroke
		s.Thickness = o.sw or 3
		s.Transparency = o.st or 0
		s.Parent = f
	end
	if o.grad then
		local gr = Instance.new("UIGradient")
		gr.Color = ColorSequence.new(o.grad[1], o.grad[2])
		gr.Rotation = o.gr or 90
		if o.gt then
			gr.Transparency = NumberSequence.new(o.gt[1], o.gt[2])
		end
		gr.Parent = f
	end
	f.Parent = o.parent or ctx.gui
	return f
end
MK.rect = rect

-- 원 (d = 캔버스 너비 기준 지름)
local function circle(ctx, x, y, d, color, o)
	o = o or {}
	o.round = 0.5
	return rect(ctx, x, y, d, d * ctx.W / ctx.H, color, o)
end
MK.circle = circle

-- 타원 (w,h 는 캔버스 비율)
local function oval(ctx, x, y, w, h, color, o)
	o = o or {}
	o.round = 0.5
	return rect(ctx, x, y, w, h, color, o)
end

-- 선 (두께 th 는 픽셀)
local function line(ctx, x1, y1, x2, y2, th, color, o)
	o = o or {}
	local dx = (x2 - x1) * ctx.W
	local dy = (y2 - y1) * ctx.H
	local len = math.sqrt(dx * dx + dy * dy)
	local f = Instance.new("Frame")
	f.AnchorPoint = Vector2.new(0.5, 0.5)
	f.Position = UDim2.fromScale((x1 + x2) / 2, (y1 + y2) / 2)
	f.Size = UDim2.fromOffset(len + th * 0.5, th)
	f.Rotation = math.deg(math.atan2(dy, dx))
	f.BackgroundColor3 = color
	f.BorderSizePixel = 0
	f.BackgroundTransparency = o.t or 0
	f.ZIndex = o.z or 2
	if o.round ~= false then
		local c = Instance.new("UICorner")
		c.CornerRadius = UDim.new(0.5, 0)
		c.Parent = f
	end
	f.Parent = o.parent or ctx.gui
	return f
end
MK.line = line

local function arcPts(cx, cy, rx, ry, a0, a1, n)
	local pts = {}
	for i = 0, n do
		local a = a0 + (a1 - a0) * i / n
		table.insert(pts, { cx + rx * cos(a), cy + ry * sin(a), a })
	end
	return pts
end

local function arc(ctx, cx, cy, rx, ry, a0, a1, n, th, color, o)
	local pts = arcPts(cx, cy, rx, ry, a0, a1, n)
	for i = 1, #pts - 1 do
		line(ctx, pts[i][1], pts[i][2], pts[i + 1][1], pts[i + 1][2], th, color, o)
	end
end

-- 이빨 한 줄 (호를 따라)
local function teeth(ctx, cx, cy, rx, ry, a0, a1, n, tw, th, color, stroke, o)
	o = o or {}
	for i = 0, n - 1 do
		local a = a0 + (a1 - a0) * (i + 0.5) / n
		local x = cx + rx * cos(a)
		local y = cy + ry * sin(a)
		-- 접선 방향
		local tx = -rx * sin(a) * ctx.W
		local ty = ry * cos(a) * ctx.H
		local rot = math.deg(math.atan2(ty, tx))
		local jitter = (o.jitter or 0) * (rand() - 0.5)
		rect(ctx, x, y, tw * (0.8 + rand() * 0.4), th * (0.75 + rand() * 0.5), color, {
			r = rot + jitter,
			round = o.round or 0.35,
			stroke = stroke,
			sw = o.sw or 2,
			z = o.z or 3,
		})
	end
end

local function hatch(ctx, x0, y0, x1, y1, n, ang, th, color, t)
	for i = 0, n - 1 do
		local u = (i + 0.5) / n
		local x = x0 + (x1 - x0) * u
		local y = y0 + (y1 - y0) * u
		local dx = cos(ang) * 0.06
		local dy = sin(ang) * 0.06
		line(ctx, x - dx, y - dy, x + dx, y + dy, th, color, { t = t or 0.4, z = 1 })
	end
end

local function label(ctx, x, y, w, h, text, color, font, rot)
	local t = Instance.new("TextLabel")
	t.AnchorPoint = Vector2.new(0.5, 0.5)
	t.Position = UDim2.fromScale(x, y)
	t.Size = UDim2.fromScale(w, h)
	t.BackgroundTransparency = 1
	t.Text = text
	t.TextColor3 = color
	t.TextScaled = true
	t.Font = font or Enum.Font.PermanentMarker
	t.Rotation = rot or 0
	t.ZIndex = 5
	t.Parent = ctx.gui
	return t
end
MK.label = label

-- ============================================================
-- 얼굴들
-- ============================================================
local INK = rgb(18, 14, 14)
local BLOOD = rgb(120, 8, 10)
local BLOOD2 = rgb(160, 14, 14)

-- 국어 괴물: 평소 (슬픈 가면 얼굴)
local function faceKorCalm(ctx)
	-- 눈가 그늘
	oval(ctx, 0.33, 0.44, 0.2, 0.09, rgb(120, 116, 112), { t = 0.55 })
	oval(ctx, 0.67, 0.44, 0.2, 0.09, rgb(120, 116, 112), { t = 0.55 })
	-- 처진 눈썹
	line(ctx, 0.22, 0.345, 0.41, 0.29, 7, rgb(45, 38, 36))
	line(ctx, 0.59, 0.29, 0.78, 0.345, 7, rgb(45, 38, 36))
	line(ctx, 0.45, 0.25, 0.47, 0.31, 3, rgb(120, 110, 105), { t = 0.3 })
	line(ctx, 0.55, 0.25, 0.53, 0.31, 3, rgb(120, 110, 105), { t = 0.3 })
	-- 텅 빈 검은 눈
	oval(ctx, 0.34, 0.415, 0.15, 0.065, rgb(6, 6, 6), { stroke = rgb(80, 76, 72), sw = 4 })
	oval(ctx, 0.66, 0.415, 0.15, 0.065, rgb(6, 6, 6), { stroke = rgb(80, 76, 72), sw = 4 })
	circle(ctx, 0.355, 0.41, 0.022, rgb(235, 235, 235), { z = 3 })
	circle(ctx, 0.645, 0.41, 0.022, rgb(235, 235, 235), { z = 3 })
	arc(ctx, 0.34, 0.45, 0.08, 0.02, 0.15 * PI, 0.85 * PI, 5, 3, rgb(90, 85, 80))
	arc(ctx, 0.66, 0.45, 0.08, 0.02, 0.15 * PI, 0.85 * PI, 5, 3, rgb(90, 85, 80))
	-- 코
	line(ctx, 0.485, 0.47, 0.47, 0.56, 3, rgb(150, 140, 135), { t = 0.2 })
	circle(ctx, 0.465, 0.565, 0.025, rgb(70, 60, 58))
	circle(ctx, 0.535, 0.565, 0.025, rgb(70, 60, 58))
	-- 시무룩한 입
	arc(ctx, 0.5, 0.705, 0.11, 0.035, PI * 1.08, PI * 1.92, 8, 5, rgb(40, 32, 30))
	-- 볼 음영 해칭
	hatch(ctx, 0.18, 0.55, 0.26, 0.66, 4, -0.9, 2, rgb(110, 105, 100), 0.55)
	hatch(ctx, 0.74, 0.66, 0.82, 0.55, 4, 0.9, 2, rgb(110, 105, 100), 0.55)
end

-- 국어 괴물: 사냥/공격 (거대한 검은 입)
local function faceKorScream(ctx)
	-- 쭉 찢어진 눈
	oval(ctx, 0.33, 0.34, 0.2, 0.1, rgb(4, 4, 4), { stroke = rgb(60, 56, 52), sw = 5 })
	oval(ctx, 0.67, 0.34, 0.2, 0.1, rgb(4, 4, 4), { stroke = rgb(60, 56, 52), sw = 5 })
	circle(ctx, 0.335, 0.34, 0.03, rgb(245, 245, 240), { z = 3, stroke = rgb(0, 0, 0), sw = 2 })
	circle(ctx, 0.665, 0.34, 0.03, rgb(245, 245, 240), { z = 3, stroke = rgb(0, 0, 0), sw = 2 })
	-- 치켜 올라간 눈썹 / 미간 주름
	line(ctx, 0.2, 0.25, 0.42, 0.2, 7, rgb(40, 34, 32))
	line(ctx, 0.58, 0.2, 0.8, 0.25, 7, rgb(40, 34, 32))
	for i = 0, 3 do
		line(ctx, 0.47 + i * 0.02, 0.24, 0.475 + i * 0.02, 0.43, 3, rgb(90, 84, 80), { t = 0.15 })
	end
	-- 코 (찡그린)
	circle(ctx, 0.47, 0.49, 0.025, rgb(50, 44, 42))
	circle(ctx, 0.53, 0.49, 0.025, rgb(50, 44, 42))
	-- 거대한 입
	oval(ctx, 0.5, 0.77, 0.6, 0.44, rgb(3, 0, 0), { stroke = rgb(150, 144, 138), sw = 5, z = 2 })
	oval(ctx, 0.5, 0.86, 0.36, 0.18, rgb(70, 6, 8), { t = 0.55, z = 3 })
	-- 입가로 찢어지는 선
	line(ctx, 0.2, 0.7, 0.08, 0.62, 3, rgb(90, 80, 76))
	line(ctx, 0.8, 0.7, 0.92, 0.62, 3, rgb(90, 80, 76))
	line(ctx, 0.22, 0.8, 0.1, 0.86, 3, rgb(90, 80, 76))
	line(ctx, 0.78, 0.8, 0.9, 0.86, 3, rgb(90, 80, 76))
	-- 가면 금
	line(ctx, 0.25, 0.39, 0.2, 0.5, 3, INK)
	line(ctx, 0.2, 0.5, 0.23, 0.58, 3, INK)
	line(ctx, 0.75, 0.39, 0.82, 0.47, 3, INK)
	-- 검은 눈물
	line(ctx, 0.31, 0.39, 0.3, 0.56, 6, rgb(10, 8, 8), { t = 0.1 })
	line(ctx, 0.69, 0.39, 0.7, 0.53, 6, rgb(10, 8, 8), { t = 0.1 })
end

local function faceStudent(ctx, girl)
	line(ctx, 0.25, 0.37, 0.4, 0.35, 5, rgb(40, 30, 25))
	line(ctx, 0.6, 0.35, 0.75, 0.37, 5, rgb(40, 30, 25))
	oval(ctx, 0.34, 0.45, 0.1, 0.075, rgb(25, 20, 20))
	oval(ctx, 0.66, 0.45, 0.1, 0.075, rgb(25, 20, 20))
	circle(ctx, 0.35, 0.44, 0.025, rgb(255, 255, 255), { z = 3 })
	circle(ctx, 0.67, 0.44, 0.025, rgb(255, 255, 255), { z = 3 })
	line(ctx, 0.49, 0.55, 0.5, 0.6, 3, rgb(180, 140, 120))
	arc(ctx, 0.5, 0.7, 0.07, 0.02, 0.1 * PI, 0.9 * PI, 5, 3, rgb(120, 60, 60))
	if girl then
		oval(ctx, 0.24, 0.6, 0.1, 0.04, rgb(240, 150, 150), { t = 0.6 })
		oval(ctx, 0.76, 0.6, 0.1, 0.04, rgb(240, 150, 150), { t = 0.6 })
	end
end

-- 거울 괴물: 검은 눈, 검은 눈물, 귀까지 찢어진 웃음
local function faceGrin(ctx)
	oval(ctx, 0.32, 0.4, 0.2, 0.11, rgb(0, 0, 0), { stroke = rgb(70, 60, 55), sw = 4 })
	oval(ctx, 0.68, 0.4, 0.2, 0.11, rgb(0, 0, 0), { stroke = rgb(70, 60, 55), sw = 4 })
	circle(ctx, 0.33, 0.4, 0.022, rgb(255, 255, 255), { z = 3 })
	circle(ctx, 0.67, 0.4, 0.022, rgb(255, 255, 255), { z = 3 })
	line(ctx, 0.2, 0.3, 0.42, 0.33, 6, INK)
	line(ctx, 0.58, 0.33, 0.8, 0.3, 6, INK)
	-- 검은 눈물
	for _, x in ipairs({ 0.27, 0.36, 0.64, 0.73 }) do
		line(ctx, x, 0.44, x + (rand() - 0.5) * 0.03, 0.6 + rand() * 0.08, 5, rgb(5, 5, 5), { t = 0.05 })
	end
	-- 입: 귀까지
	oval(ctx, 0.5, 0.735, 0.86, 0.26, rgb(15, 0, 0), { stroke = rgb(40, 0, 0), sw = 3, z = 2 })
	rect(ctx, 0.5, 0.655, 0.78, 0.035, rgb(150, 40, 50), { round = 0.5, z = 2 })
	rect(ctx, 0.5, 0.815, 0.7, 0.035, rgb(150, 40, 50), { round = 0.5, z = 2 })
	teeth(ctx, 0.5, 0.6, 0.38, 0.065, 0.12 * PI, 0.88 * PI, 15, 0.048, 0.085, rgb(240, 236, 222), rgb(70, 60, 55), { z = 3 })
	teeth(ctx, 0.5, 0.87, 0.34, 0.06, 1.12 * PI, 1.88 * PI, 13, 0.045, 0.075, rgb(230, 226, 210), rgb(70, 60, 55), { z = 3 })
	-- 볼까지 올라가는 주름
	arc(ctx, 0.08, 0.62, 0.05, 0.12, -0.5 * PI, 0.5 * PI, 5, 4, INK)
	arc(ctx, 0.92, 0.62, 0.05, 0.12, 0.5 * PI, 1.5 * PI, 5, 4, INK)
end
MK.faceGrin = faceGrin

-- 체육 괴물: 새까만 얼굴에 하얗게 뜬 눈과 웃음
local function facePE(ctx)
	for _, ex in ipairs({ 0.3, 0.7 }) do
		circle(ctx, ex, 0.34, 0.27, rgb(240, 238, 230), { stroke = rgb(90, 90, 90), sw = 3 })
		-- 핏줄
		for k = 1, 4 do
			local a = rand() * PI * 2
			line(ctx, ex + cos(a) * 0.12, 0.34 + sin(a) * 0.11, ex + cos(a) * 0.07, 0.34 + sin(a) * 0.06, 2, rgb(170, 40, 40), { t = 0.2, z = 3 })
		end
		circle(ctx, ex + (ex < 0.5 and 0.015 or -0.015), 0.35, 0.115, rgb(5, 5, 5), { z = 4 })
		circle(ctx, ex - 0.025, 0.32, 0.03, rgb(255, 255, 255), { z = 5 })
		arc(ctx, ex, 0.43, 0.12, 0.03, 0.1 * PI, 0.9 * PI, 5, 2, rgb(80, 80, 80))
	end
	-- 잇몸선과 이빨 두 줄
	arc(ctx, 0.5, 0.52, 0.38, 0.17, 0.12 * PI, 0.88 * PI, 12, 4, rgb(110, 20, 24))
	teeth(ctx, 0.5, 0.53, 0.37, 0.17, 0.14 * PI, 0.86 * PI, 18, 0.042, 0.07, rgb(238, 236, 226), rgb(50, 50, 50), { z = 4 })
	teeth(ctx, 0.5, 0.56, 0.33, 0.25, 0.2 * PI, 0.8 * PI, 15, 0.038, 0.062, rgb(225, 222, 210), rgb(50, 50, 50), { z = 4 })
	-- 땀/해칭
	hatch(ctx, 0.1, 0.55, 0.16, 0.7, 4, 1.1, 2, rgb(70, 70, 70), 0.5)
	hatch(ctx, 0.84, 0.7, 0.9, 0.55, 4, -1.1, 2, rgb(70, 70, 70), 0.5)
end

-- 보건 괴물: 피 묻은 마스크와 검은 구멍
local function faceNurseMask(ctx)
	arc(ctx, 0.5, 0.18, 0.42, 0.06, 0.05 * PI, 0.95 * PI, 8, 3, rgb(190, 190, 185))
	arc(ctx, 0.5, 0.62, 0.42, 0.05, 0.05 * PI, 0.95 * PI, 8, 3, rgb(190, 190, 185))
	arc(ctx, 0.5, 0.78, 0.4, 0.05, 0.05 * PI, 0.95 * PI, 8, 3, rgb(190, 190, 185))
	-- 큰 구멍
	circle(ctx, 0.5, 0.42, 0.3, rgb(2, 2, 2), { stroke = rgb(90, 6, 8), sw = 5, z = 3 })
	circle(ctx, 0.5, 0.42, 0.16, rgb(35, 0, 2), { t = 0.6, z = 4 })
	-- 피 튐
	for i = 1, 14 do
		local a = rand() * PI * 2
		local r = 0.2 + rand() * 0.25
		circle(ctx, 0.5 + cos(a) * r, 0.42 + sin(a) * r * 0.9, 0.02 + rand() * 0.06, i % 3 == 0 and BLOOD2 or BLOOD, { z = 3, t = rand() * 0.3 })
	end
	for i = 1, 5 do
		local x = 0.3 + rand() * 0.4
		line(ctx, x, 0.5, x + (rand() - 0.5) * 0.02, 0.62 + rand() * 0.3, 4 + rand() * 4, BLOOD, { z = 3 })
	end
	-- 마스크 위로 엿보는 작은 눈
	oval(ctx, 0.22, 0.12, 0.13, 0.06, rgb(5, 5, 5), { z = 4, stroke = rgb(60, 50, 50), sw = 2 })
	circle(ctx, 0.225, 0.115, 0.018, rgb(255, 255, 255), { z = 5 })
	-- 적십자
	rect(ctx, 0.82, 0.8, 0.12, 0.04, rgb(190, 20, 25), { z = 3 })
	rect(ctx, 0.82, 0.8, 0.04, 0.13, rgb(190, 20, 25), { z = 3 })
end

-- 보건 괴물: 마스크 아래 이빨이 원형으로 난 입
local function faceNurseMaw(ctx)
	circle(ctx, 0.5, 0.48, 0.92, rgb(2, 0, 0), { stroke = BLOOD, sw = 6, z = 2 })
	circle(ctx, 0.5, 0.48, 0.5, rgb(90, 4, 8), { t = 0.4, z = 3 })
	local asp = ctx.W / ctx.H
	for ring = 1, 3 do
		local n = ({ 26, 18, 11 })[ring]
		local r = ({ 0.4, 0.28, 0.17 })[ring]
		for i = 0, n - 1 do
			local a = i / n * PI * 2 + ring * 0.3
			local x = 0.5 + cos(a) * r
			local y = 0.48 + sin(a) * r * asp
			rect(ctx, x, y, 0.035, 0.08 - ring * 0.012, rgb(235, 228, 210), {
				r = math.deg(a) + 90,
				round = 0.45,
				stroke = rgb(60, 40, 40),
				sw = 2,
				z = 4,
			})
		end
	end
	for i = 1, 6 do
		local x = 0.2 + rand() * 0.6
		line(ctx, x, 0.75, x, 0.95, 5, BLOOD2, { z = 5 })
	end
end

-- 상벌점 괴물: 눈 위에 붙은 상점/벌점 스티커, 꿰매진 입
local function facePen(ctx)
	hatch(ctx, 0.15, 0.6, 0.25, 0.8, 4, -1, 2, rgb(120, 110, 105), 0.5)
	local function sticker(x, y, d, col)
		circle(ctx, x, y, d, col, { stroke = rgb(250, 250, 250), sw = 3, z = 3 })
		circle(ctx, x - d * 0.2, y - d * 0.15, d * 0.25, rgb(255, 255, 255), { t = 0.45, z = 4 })
	end
	sticker(0.33, 0.4, 0.25, rgb(200, 28, 30))
	sticker(0.67, 0.4, 0.25, rgb(28, 50, 200))
	line(ctx, 0.3, 0.5, 0.29, 0.66, 5, rgb(20, 10, 10), { t = 0.1 })
	line(ctx, 0.7, 0.5, 0.71, 0.62, 5, rgb(20, 10, 10), { t = 0.1 })
	sticker(0.2, 0.68, 0.12, rgb(40, 160, 60))
	sticker(0.78, 0.66, 0.1, rgb(230, 200, 30))
	sticker(0.56, 0.17, 0.11, rgb(240, 240, 240))
	sticker(0.4, 0.15, 0.08, rgb(200, 28, 30))
	-- 꿰맨 입
	line(ctx, 0.32, 0.78, 0.68, 0.78, 4, rgb(60, 30, 30))
	for i = 0, 6 do
		local x = 0.34 + i * 0.054
		line(ctx, x, 0.74, x + 0.01, 0.82, 3, rgb(20, 14, 14), { z = 3 })
	end
	label(ctx, 0.5, 0.94, 0.6, 0.08, "벌점", rgb(150, 20, 20), Enum.Font.GothamBold, -4)
end

-- 방송 괴물: 확성기 안쪽의 입
local function faceHorn(ctx)
	circle(ctx, 0.5, 0.5, 0.98, rgb(5, 4, 4), { stroke = rgb(60, 60, 60), sw = 6 })
	for i = 1, 4 do
		circle(ctx, 0.5, 0.5, 0.98 - i * 0.16, rgb(12, 10, 10), { t = 1, stroke = rgb(40, 40, 40), sw = 3, z = 2 })
	end
	circle(ctx, 0.5, 0.5, 0.42, rgb(120, 6, 10), { z = 3, grad = { rgb(200, 20, 20), rgb(40, 0, 0) }, gr = 90 })
	-- 입술과 이빨
	oval(ctx, 0.5, 0.5, 0.5, 0.26, rgb(150, 20, 30), { z = 4, stroke = rgb(60, 0, 0), sw = 3 })
	oval(ctx, 0.5, 0.5, 0.42, 0.16, rgb(8, 0, 0), { z = 5 })
	teeth(ctx, 0.5, 0.47, 0.19, 0.035, 1.05 * PI, 1.95 * PI, 10, 0.04, 0.06, rgb(235, 230, 215), rgb(60, 40, 40), { z = 6 })
	teeth(ctx, 0.5, 0.53, 0.19, 0.035, 0.05 * PI, 0.95 * PI, 10, 0.04, 0.06, rgb(235, 230, 215), rgb(60, 40, 40), { z = 6 })
end

-- 벽 스피커 얼굴 (방송 중에만 켜짐)
function MK.faceSpeaker(ctx)
	rect(ctx, 0.5, 0.5, 1, 1, rgb(20, 0, 0), { t = 0.1 })
	oval(ctx, 0.3, 0.3, 0.2, 0.14, rgb(0, 0, 0), { stroke = BLOOD2, sw = 2 })
	oval(ctx, 0.7, 0.3, 0.2, 0.14, rgb(0, 0, 0), { stroke = BLOOD2, sw = 2 })
	circle(ctx, 0.3, 0.3, 0.04, rgb(255, 40, 40), { z = 3 })
	circle(ctx, 0.7, 0.3, 0.04, rgb(255, 40, 40), { z = 3 })
	oval(ctx, 0.5, 0.68, 0.7, 0.34, rgb(5, 0, 0), { stroke = rgb(140, 20, 20), sw = 3 })
	teeth(ctx, 0.5, 0.6, 0.3, 0.05, 1.1 * PI, 1.9 * PI, 9, 0.06, 0.1, rgb(230, 225, 210), INK, { z = 3 })
	teeth(ctx, 0.5, 0.76, 0.28, 0.05, 0.1 * PI, 0.9 * PI, 8, 0.06, 0.1, rgb(230, 225, 210), INK, { z = 3 })
	for i = 1, 4 do
		local x = 0.2 + rand() * 0.6
		line(ctx, x, 0.85, x, 1.0, 4, BLOOD2, { z = 4 })
	end
end

-- 크레파스 그림 (벽에 그려진 친구들 / 데칼코마니 희생자)
local CRAYON = {
	rgb(210, 30, 40),
	rgb(30, 70, 200),
	rgb(40, 150, 60),
	rgb(240, 190, 20),
	rgb(130, 50, 160),
	rgb(240, 120, 30),
	rgb(20, 20, 20),
	rgb(230, 100, 160),
}
function MK.drawFigure(ctx, seed, o)
	o = o or {}
	local rng = Random.new(seed)
	local function C()
		return CRAYON[rng:NextInteger(1, #CRAYON)]
	end
	local function J(v, a)
		return v + (rng:NextNumber() - 0.5) * a
	end
	local th = math.max(4, ctx.W / 45)
	local body = C()
	local skin = o.monster and rgb(30, 30, 30) or C()
	local cx = J(0.5, 0.1)
	local hy = J(0.2, 0.05)
	local hd = J(0.3, 0.08)
	-- 머리 (거칠게 여러 번 그린 원)
	for k = 1, 3 do
		circle(ctx, J(cx, 0.02), J(hy, 0.02), hd + k * 0.01, skin, { t = 1, stroke = skin, sw = th * 0.6, z = 2 })
	end
	-- 눈
	if o.monster or rng:NextNumber() < 0.5 then
		circle(ctx, cx - hd * 0.22, hy - 0.01, hd * 0.25, rgb(0, 0, 0), { z = 3 })
		circle(ctx, cx + hd * 0.22, hy - 0.01, hd * 0.25, rgb(0, 0, 0), { z = 3 })
		circle(ctx, cx - hd * 0.2, hy - 0.015, hd * 0.06, rgb(255, 255, 255), { z = 4 })
		circle(ctx, cx + hd * 0.24, hy - 0.015, hd * 0.06, rgb(255, 255, 255), { z = 4 })
	else
		for _, s in ipairs({ -1, 1 }) do
			local ex = cx + s * hd * 0.22
			line(ctx, ex - 0.03, hy - 0.03, ex + 0.03, hy + 0.01, th * 0.5, INK, { z = 3 })
			line(ctx, ex + 0.03, hy - 0.03, ex - 0.03, hy + 0.01, th * 0.5, INK, { z = 3 })
		end
	end
	-- 입: 지그재그 이빨
	local my = hy + hd * 0.32
	local n = o.monster and 7 or 4
	for i = 0, n - 1 do
		local x0 = cx - hd * 0.32 + i * (hd * 0.64 / n)
		local x1 = x0 + hd * 0.64 / n
		line(ctx, x0, my, (x0 + x1) / 2, my + (i % 2 == 0 and 0.03 or -0.01), th * 0.4, rgb(180, 0, 0), { z = 3 })
		line(ctx, (x0 + x1) / 2, my + (i % 2 == 0 and 0.03 or -0.01), x1, my, th * 0.4, rgb(180, 0, 0), { z = 3 })
	end
	-- 몸통: 크레파스로 박박 칠하기
	local by0, by1 = hy + hd * 0.6, J(0.62, 0.05)
	for i = 1, 22 do
		local y = by0 + (by1 - by0) * rng:NextNumber()
		local w = 0.09 + (y - by0) * 0.25
		line(ctx, J(cx - w, 0.02), y, J(cx + w, 0.02), J(y, 0.03), th * 0.55, body, { t = 0.15, z = 2 })
	end
	-- 팔 (괴물이면 길게, 관절이 꺾임)
	local armL = o.monster and 0.42 or 0.24
	for _, s in ipairs({ -1, 1 }) do
		local sx, sy = cx + s * 0.08, by0 + 0.04
		local ex, ey = sx + s * J(armL * 0.55, 0.1), J(sy + armL * 0.2, 0.25)
		local hx, hy2 = ex + s * J(armL * 0.3, 0.1), J(ey + armL * 0.35, 0.3)
		line(ctx, sx, sy, ex, ey, th, skin, { z = 2 })
		line(ctx, ex, ey, hx, hy2, th, skin, { z = 2 })
		for f = 1, o.monster and 5 or 3 do
			local a = rng:NextNumber() * PI * 2
			line(ctx, hx, hy2, hx + cos(a) * 0.05, hy2 + sin(a) * 0.04, th * 0.4, skin, { z = 2 })
		end
	end
	-- 다리
	for _, s in ipairs({ -1, 1 }) do
		local kx, ky = cx + s * J(0.08, 0.06), J(by1 + 0.15, 0.06)
		line(ctx, cx + s * 0.04, by1, kx, ky, th, skin, { z = 2 })
		line(ctx, kx, ky, kx + s * J(0.04, 0.08), J(0.93, 0.04), th, skin, { z = 2 })
	end
	-- 피 낙서
	for i = 1, o.monster and 6 or 2 do
		local x, y = rng:NextNumber(), rng:NextNumber()
		line(ctx, x, y, x + J(0, 0.2), y + J(0.05, 0.2), th * 0.7, rgb(170, 0, 0), { t = 0.2, z = 1 })
	end
	if o.name then
		label(ctx, 0.5, 0.97, 0.9, 0.08, o.name, C(), Enum.Font.PermanentMarker, J(0, 10))
	end
end

-- ============================================================
-- 공통 뼈대
-- ============================================================
local function skel(R, o)
	o.hip = o.hip or (o.thigh + o.shin + 0.15)
	R:bone("pelvis", "root", CF(0, o.hip, 0))
	R:bone("spine", "pelvis", CF(0, 0.1, 0))
	R:bone("chest", "spine", CF(0, o.torso * 0.55, 0))
	R:bone("neck", "chest", CF(0, o.torso * 0.45, 0))
	R:bone("head", "neck", CF(0, o.neck, 0))
	for _, e in ipairs({ { "L", -1 }, { "R", 1 } }) do
		local n, s = e[1], e[2]
		R:bone("sh" .. n, "chest", CF(s * o.shW, o.torso * 0.36, 0))
		R:bone("el" .. n, "sh" .. n, CF(0, -o.upper, 0))
		R:bone("ha" .. n, "el" .. n, CF(0, -o.fore, 0))
		R:bone("hip" .. n, "pelvis", CF(s * o.hipW, 0, 0))
		R:bone("kn" .. n, "hip" .. n, CF(0, -o.thigh, 0))
		R:bone("ft" .. n, "kn" .. n, CF(0, -o.shin, 0))
	end
	return o
end

-- 손가락 (본에 붙이는 파트만; 길이/두께)
local function fingers(R, bone, o)
	local n = o.n or 4
	local spread = o.spread or 0.3
	local res = {}
	for i = 1, n do
		local u = (i - (n + 1) / 2)
		local len = o.len * (1 - abs(u) * 0.12)
		local x = u * (o.w / n)
		local a = u * (o.fan or 0.08)
		local cfb = CF(x, -o.palm, 0) * ANG(o.curl or 0, 0, a)
		local p = R:ell(bone, V(o.th, len, o.th), o.color, cfb * CF(0, -len / 2, 0), o.mat)
		table.insert(res, p)
		if o.nail then
			R:ell(bone, V(o.th * 0.8, o.th * 1.2, o.th * 0.35), o.nail, cfb * CF(0, -len + o.th * 0.5, -o.th * 0.35))
		end
		if o.claw then
			R:ell(bone, V(o.th * 0.45, o.claw, o.th * 0.45), o.clawColor or rgb(230, 225, 210), cfb * CF(0, -len - o.claw * 0.4, 0))
		end
	end
	if o.thumb then
		local cfb = CF(-o.w * 0.55 * (o.side or 1), -o.palm * 0.35, -0.05) * ANG(0.3, 0, -0.7 * (o.side or 1))
		R:ell(bone, V(o.th * 1.1, o.len * 0.7, o.th * 1.1), o.color, cfb * CF(0, -o.len * 0.35, 0), o.mat)
	end
	return res
end

local function outline(model, col, th)
	local h = Instance.new("Highlight")
	h.FillTransparency = 1
	h.OutlineColor = col or rgb(0, 0, 0)
	h.OutlineTransparency = th or 0
	h.DepthMode = Enum.HighlightDepthMode.Occluded
	h.Adornee = model
	h.Parent = model
	return h
end

-- 경련: 가끔 머리가 홱 꺾임
local function twitch(self, dt, mag)
	self._tw = self._tw or { next = 0, cur = CFrame.new(), tgt = CFrame.new() }
	local tw = self._tw
	if self.t >= tw.next then
		tw.next = self.t + 0.25 + rand() * (self.calm and 2.2 or 1.0)
		tw.tgt = ANG((rand() - 0.5) * mag, (rand() - 0.5) * mag * 1.4, (rand() - 0.5) * mag * 1.6)
	end
	tw.cur = tw.cur:Lerp(tw.tgt, math.min(1, dt * 30))
	tw.tgt = tw.tgt:Lerp(CFrame.new(), math.min(1, dt * 2.5))
	return tw.cur
end

local Obj = {}
Obj.__index = Obj
function Obj:setState(s)
	if self.state == s then
		return
	end
	self.state = s
	self.st = 0
	if self.onState then
		self.onState(self, s)
	end
end
function Obj:step(dt, cf, speed)
	self.t += dt
	self.st = (self.st or 0) + dt
	self.speed = speed or 0
	if self.anim then
		self.anim(self, dt)
	end
	self.rig:update(cf * (self.rootPose or CFrame.new()))
end
function Obj:destroy()
	self.rig.model:Destroy()
end
function Obj:setFace(name)
	for k, f in pairs(self.faces or {}) do
		f.gui.Enabled = (k == name)
	end
end

local function newObj(kind, R)
	local o = setmetatable({ kind = kind, rig = R, model = R.model, state = "idle", t = rand() * 10, st = 0, faces = {}, speed = 0 }, Obj)
	return o
end


-- ============================================================
-- 국어 괴물: 블렌더로 만든 메시 모델 (선택). ReplicatedStorage.KorMesh 가 있으면 그걸 쓰고,
-- 없으면 아래의 파트 모델로 대신한다.
-- ============================================================
local KOR_BONE = {
	Head = "head", Torso = "spine",
	UpArmL = "shL", UpArmR = "shR", ForeArmL = "elL", ForeArmR = "elR",
	UpLegL = "hipL", UpLegR = "hipR", LoLegL = "knL", LoLegR = "knR",
}
local KOR_MAT = {
	skin = { rgb(200, 198, 190), SMOOTH }, mask = { rgb(214, 212, 204), SMOOTH },
	gray = { rgb(60, 60, 58), SMOOTH }, black = { rgb(4, 4, 5), SMOOTH }, hair = { rgb(10, 10, 13), SMOOTH },
	white = { rgb(232, 232, 226), FABRIC }, navy = { rgb(30, 42, 84), FABRIC }, red = { rgb(105, 26, 32), FABRIC },
	shoe = { rgb(56, 28, 16), SMOOTH }, nail = { rgb(140, 140, 130), SMOOTH },
}
local KOR_HEIGHT = 8.0 -- 괴물 키 (스터드)
local KOR_BLENDER_H = 2.8446 -- 블렌더 모델 전체 키 (미터). 가져올 때 단위가 바뀌어도(cm 등) 관절 위치를 맞추는 데 씀
local korMeshLogged = false
local korMeshFound = false

local function loadKorMesh()
	local ok, src = pcall(function()
		if MK.korSrc then
			return MK.korSrc
		end
		return game:GetService("ReplicatedStorage"):FindFirstChild("KorMeshLive")
	end)
	if not ok or not src then
		if not korMeshLogged then
			korMeshLogged = true
			print("[KorMesh] ReplicatedStorage에 KorMesh가 없어서 기본 모델을 씁니다", ok, src)
		end
		return nil
	end
	local list = {}
	local minY, maxY = math.huge, -math.huge
	local tx, tz, tn = 0, 0, 0
	for _, d in ipairs(src:GetDescendants()) do
		if d:IsA("BasePart") then
			local g, m = string.match(d.Name, "^(%a+)__(%a+)")
			if g and KOR_BONE[g] and KOR_MAT[m] then
				table.insert(list, { p = d, g = g, m = m })
				local cf, sz = d.CFrame, d.Size
				for sx = -1, 1, 2 do
					for sy = -1, 1, 2 do
						for sz2 = -1, 1, 2 do
							local c = cf * Vector3.new(sx * sz.X / 2, sy * sz.Y / 2, sz2 * sz.Z / 2)
							minY = math.min(minY, c.Y)
							maxY = math.max(maxY, c.Y)
						end
					end
				end
				if g == "Torso" then
					tx += d.CFrame.Position.X
					tz += d.CFrame.Position.Z
					tn += 1
				end
			end
		end
	end
	if #list < 10 or tn == 0 or maxY - minY < 0.01 then
		warn("[KorMesh] 파트 이름을 못 찾았어요 (Head__hair 같은 이름이어야 해요). 기본 모델을 씁니다.")
		return nil
	end
	if not korMeshFound then
		korMeshFound = true
		print("[KorMesh] 3D 메시 모델 사용 (파트 " .. #list .. "개)")
	end
	return {
		list = list,
		k = KOR_HEIGHT / (maxY - minY),
		u = (maxY - minY) / KOR_BLENDER_H, -- 가져온 단위 / 블렌더 1미터
		origin = Vector3.new(tx / tn, minY, tz / tn),
		flip = src:GetAttribute("FlipZ") == true,
	}
end

local function attachKorMesh(R, mm)
	for _, b in ipairs(R.bones) do
		b.world = (b.parent and b.parent.world or CFrame.new()) * b.rest
	end
	local rot = mm.flip and CFrame.Angles(0, PI, 0) or CFrame.new()
	for _, e in ipairs(mm.list) do
		local mp = e.p:Clone()
		for _, c in ipairs(mp:GetChildren()) do
			c:Destroy()
		end
		if mp:IsA("MeshPart") then
			mp.TextureID = ""
		end
		local info = KOR_MAT[e.m]
		mp.Color = info[1]
		mp.Material = info[2]
		mp.Anchored = true
		mp.CanCollide = false
		mp.CanTouch = false
		mp.CanQuery = false
		mp.Size = e.p.Size * mm.k
		local pos = rot:VectorToWorldSpace(e.p.CFrame.Position - mm.origin) * mm.k
		local desired = CFrame.new(pos) * rot.Rotation * e.p.CFrame.Rotation
		local bone = KOR_BONE[e.g]
		R:attach(bone, mp, R.by[bone].world:Inverse() * desired)
	end
end

-- ============================================================
-- 국어 괴물
-- ============================================================
local function buildKor()
	local R = Rig.new("국어 괴물")
	local mm = loadKorMesh()
	local dims = { thigh = 1.6, shin = 1.65, torso = 2.0, neck = 0.8, upper = 1.95, fore = 1.95, shW = 0.82, hipW = 0.36 }
	if mm then
		-- 메시의 관절 위치(블렌더 미터)에 뼈대를 맞춘다 (미터 → 스터드)
		local k = mm.k * mm.u
		local hip = 1.02 * k
		local T = (1.90 * k - hip - 0.1) / 0.91
		dims = { hip = hip, thigh = 0.44 * k, shin = 0.53 * k, torso = T, neck = 2.20 * k - (hip + 0.1 + T), upper = 0.62 * k, fore = 0.70 * k, shW = 0.19 * k, hipW = 0.09 * k }
	end
	local o = skel(R, dims)
	local PALE = rgb(228, 226, 219)
	local LIMB = rgb(170, 168, 160)
	local NAVY = rgb(34, 46, 86)
	local WHITE = rgb(236, 236, 230)
	local HAIR = rgb(12, 12, 14)
	local fCalm, fScream, jaw
	if mm then
		attachKorMesh(R, mm)
	else
		-- 치마 (주름)
		R:ell("pelvis", V(1.5, 0.7, 1.1), rgb(105, 26, 32), CF(0, 0.05, 0), FABRIC)
		R:cylY("pelvis", 0.55, 1.55, rgb(105, 26, 32), CF(0, -0.25, 0), FABRIC)
		R:cylY("pelvis", 0.55, 1.8, rgb(96, 22, 28), CF(0, -0.75, 0), FABRIC)
		for i = 0, 11 do
			local a = i / 12 * PI * 2
			R:box("pelvis", V(0.05, 1.05, 0.05), rgb(58, 10, 14), CF(sin(a) * 0.86, -0.55, cos(a) * 0.86) * ANG(cos(a) * 0.12, 0, -sin(a) * 0.12))
		end
		-- 몸통: 남색 니트 조끼 + 흰 블라우스
		R:ell("spine", V(1.42, 2.15, 0.95), NAVY, CF(0, 1.0, 0), FABRIC)
		R:ell("chest", V(1.75, 0.75, 0.98), WHITE, CF(0, 0.75, 0), FABRIC)
		R:box("chest", V(0.42, 0.62, 0.05), WHITE, CF(0, 0.5, -0.47))
		R:box("chest", V(0.13, 0.55, 0.06), rgb(20, 20, 28), CF(0, 0.45, -0.5))
		R:wedge("chest", V(0.1, 0.32, 0.45), WHITE, CF(-0.2, 0.95, -0.38) * ANG(0, PI / 2, 0.4))
		R:wedge("chest", V(0.1, 0.32, 0.45), WHITE, CF(0.2, 0.95, -0.38) * ANG(0, -PI / 2, -0.4))
		-- 조끼 흰 테두리
		R:box("chest", V(0.05, 0.75, 0.04), WHITE, CF(-0.24, 0.35, -0.49) * ANG(0, 0, -0.3))
		R:box("chest", V(0.05, 0.75, 0.04), WHITE, CF(0.24, 0.35, -0.49) * ANG(0, 0, 0.3))
		-- 목 (길다)
		R:ell("neck", V(0.32, 1.1, 0.32), PALE, CF(0, 0.35, 0))
		-- 머리
		R:ell("head", V(1.4, 1.6, 1.36), PALE, CF(0, 0.75, 0))
		R:ell("head", V(1.56, 1.78, 1.46), HAIR, CF(0, 0.82, 0.13))
		R:ell("head", V(0.42, 1.6, 1.0), HAIR, CF(-0.66, 0.5, 0.02))
		R:ell("head", V(0.42, 1.6, 1.0), HAIR, CF(0.66, 0.5, 0.02))
		R:ell("head", V(1.48, 0.62, 0.75), HAIR, CF(0, 1.28, -0.36))
		for i = -2, 2 do
			R:ell("head", V(0.24, 0.42, 0.18), HAIR, CF(i * 0.27, 1.05 + abs(i) * 0.03, -0.62))
		end
		-- 머리카락 가닥
		for i = 1, 7 do
			local x = (i - 4) * 0.2
			R:box("head", V(0.04, 1.2 + rand() * 0.8, 0.04), HAIR, CF(x, -0.25 - rand() * 0.3, 0.3 - abs(x) * 0.3) * ANG(rand() * 0.2, 0, (rand() - 0.5) * 0.3))
		end
		-- 분홍 리본
		R:ell("head", V(0.3, 0.3, 0.3), rgb(190, 30, 80), CF(0.42, 1.62, 0.05))
		R:ell("head", V(0.75, 0.5, 0.28), rgb(220, 50, 105), CF(0.05, 1.7, 0.05) * ANG(0, 0, 0.35))
		R:ell("head", V(0.75, 0.5, 0.28), rgb(220, 50, 105), CF(0.8, 1.62, 0.05) * ANG(0, 0, -0.45))
		-- 얼굴 (두 장: 평소 / 비명)
		fCalm = canvas(R, "head", 1.3, 1.75, CF(0, 0.62, -0.7), { name = "FaceCalm" })
		faceKorCalm(fCalm)
		fScream = canvas(R, "head", 1.3, 1.75, CF(0, 0.62, -0.7), { name = "FaceScream" })
		faceKorScream(fScream)
		jaw = R:ell("head", V(1.0, 1.25, 0.55), rgb(3, 0, 0), CF(0, -0.2, -0.32))
		-- 팔: 퍼프 소매 + 비정상적으로 긴 회색 팔
		for _, s in ipairs({ "L", "R" }) do
			R:ell("sh" .. s, V(0.6, 0.72, 0.6), WHITE, CF(0, -0.2, 0), FABRIC)
			R:limb("sh" .. s, o.upper, 0.27, LIMB)
			R:ell("el" .. s, V(0.3, 0.3, 0.3), rgb(150, 146, 140))
			R:limb("el" .. s, o.fore, 0.22, rgb(158, 155, 148))
			R:ell("ha" .. s, V(0.44, 0.6, 0.2), LIMB, CF(0, -0.28, 0))
			fingers(R, "ha" .. s, { n = s == "R" and 3 or 4, len = 0.95, th = 0.085, w = 0.4, palm = 0.5, color = LIMB, fan = 0.12, nail = rgb(90, 80, 70) })
			-- 다리
			R:limb("hip" .. s, o.thigh, 0.3, rgb(200, 198, 190))
			R:limb("kn" .. s, o.shin, 0.29, rgb(238, 238, 234), FABRIC)
			R:ell("ft" .. s, V(0.38, 0.3, 0.72), rgb(16, 16, 18), CF(0, 0.08, -0.16))
		end
		-- 오른손 검지: 길고 뾰족한 손톱
		R:ell("haR", V(0.12, 2.8, 0.12), rgb(232, 228, 214), CF(0.12, -1.9, -0.02))
	end
	outline(R.model)
	local self = newObj("kor", R)
	if fCalm then
		self.faces = { calm = fCalm, scream = fScream }
	end
	self.jaw = jaw
	self.onState = function(me, s)
		if not jaw then
			return
		end
		local scary = (s == "hunt" or s == "attack" or s == "lunge")
		me:setFace(scary and "scream" or "calm")
		jaw.Transparency = scary and 0 or 1
	end
	self.onState(self, "idle")
	self.anim = function(me, dt)
		local t = me.t
		local s = me.state
		R:resetPose()
		local tw = twitch(me, dt, s == "hunt" and 0.7 or 0.35)
		if s == "hunt" then
			-- 네 발로 기어온다
			local ph = t * (4 + me.speed * 0.35)
			local w = sin(ph)
			R:pose("pelvis", CF(0, -1.7 + abs(w) * 0.12, 0) * ANG(-1.2, 0, w * 0.06))
			R:pose("spine", ANG(-0.1, w * 0.1, 0))
			R:pose("neck", ANG(1.05, 0, 0))
			R:pose("head", ANG(0.25, 0, 0.5) * tw)
			R:pose("shL", ANG(2.15 + w * 0.55, 0, -0.35))
			R:pose("elL", ANG(-0.6 - math.max(0, w) * 0.4, 0, 0))
			R:pose("shR", ANG(2.15 - w * 0.55, 0, 0.35))
			R:pose("elR", ANG(-0.6 - math.max(0, -w) * 0.4, 0, 0))
			R:pose("hipL", ANG(1.1 - w * 0.4, 0, -0.3))
			R:pose("knL", ANG(-1.7, 0, 0))
			R:pose("hipR", ANG(1.1 + w * 0.4, 0, 0.3))
			R:pose("knR", ANG(-1.7, 0, 0))
		elseif s == "attack" or s == "lunge" then
			R:pose("chest", ANG(-0.35, 0, 0))
			R:pose("neck", ANG(-0.2, 0, 0))
			R:pose("head", ANG(0.1, 0, 0.25) * tw)
			R:pose("shL", ANG(1.6, 0, -0.5))
			R:pose("elL", ANG(0.4, 0, 0))
			R:pose("shR", ANG(1.75, 0, 0.3))
			R:pose("elR", ANG(0.1, 0, 0))
		else
			-- 서서 고개를 꺾고 쳐다본다
			local br = sin(t * 1.3) * 0.03
			me.calm = true
			R:pose("chest", ANG(-0.12 + br, 0, 0.05))
			R:pose("neck", ANG(0.05, 0, -0.15))
			R:pose("head", ANG(0.05, 0.1, 0.55) * tw)
			if s == "quiz" or s == "point" then
				R:pose("shR", ANG(1.5, 0, 0.12))
				R:pose("elR", ANG(0.05, 0, 0))
			else
				R:pose("shR", ANG(0.05 + br, 0, 0.08))
				local moving = me.speed > 0.5
				if moving then
					local ph = t * 5
					R:pose("hipL", ANG(sin(ph) * 0.35, 0, 0))
					R:pose("hipR", ANG(-sin(ph) * 0.35, 0, 0))
					R:pose("knL", ANG(-math.max(0, -sin(ph)) * 0.6, 0, 0))
					R:pose("knR", ANG(-math.max(0, sin(ph)) * 0.6, 0, 0))
				end
			end
			R:pose("shL", ANG(0.08 - br, 0, -0.08))
		end
	end
	self.faceBone = "head"
	return self
end

-- ============================================================
-- 체육 괴물
-- ============================================================
local function buildPE()
	local R = Rig.new("체육 괴물")
	local o = skel(R, { thigh = 1.9, shin = 1.95, torso = 2.4, neck = 0.6, upper = 2.15, fore = 2.05, shW = 1.15, hipW = 0.5 })
	local BLK = rgb(8, 8, 10)
	local PANT = rgb(24, 24, 28)
	local SHIRT = rgb(140, 168, 162)
	local HAND = rgb(178, 188, 152)
	R:ell("pelvis", V(1.65, 0.95, 1.05), PANT, CF(0, -0.05, 0), FABRIC)
	R:ell("spine", V(2.2, 3.1, 1.3), SHIRT, CF(0, 1.1, 0), FABRIC)
	R:box("spine", V(0.07, 2.2, 0.05), rgb(110, 135, 130), CF(0, 1.1, -0.62))
	for i = 0, 3 do
		R:ell("spine", V(0.12, 0.12, 0.06), rgb(230, 230, 230), CF(0.1, 1.9 - i * 0.5, -0.63))
	end
	R:wedge("chest", V(0.12, 0.42, 0.6), rgb(170, 195, 190), CF(-0.3, 1.0, -0.42) * ANG(0, PI / 2, 0.5))
	R:wedge("chest", V(0.12, 0.42, 0.6), rgb(170, 195, 190), CF(0.3, 1.0, -0.42) * ANG(0, -PI / 2, -0.5))
	R:ell("chest", V(0.9, 0.5, 0.55), BLK, CF(0, 1.0, -0.38))
	R:ell("neck", V(0.6, 1.0, 0.6), BLK, CF(0, 0.3, 0))
	R:ell("head", V(2.0, 2.2, 1.9), BLK, CF(0, 1.0, 0))
	for i = 1, 16 do
		local a = rand() * PI * 2
		local up = 0.55 + rand() * 0.45
		local d = V(cos(a) * (1 - up), up, sin(a) * (1 - up) + 0.25).Unit
		R:ell("head", V(0.35, 0.55, 0.22), BLK, CF(d.X * 0.95, 1.05 + d.Y * 1.05, d.Z * 0.9) * CFrame.lookAt(Vector3.zero, d) * ANG(-PI / 2, 0, 0))
	end
	R:ell("head", V(0.3, 0.55, 0.35), BLK, CF(-1.0, 0.95, 0.05))
	R:ell("head", V(0.3, 0.55, 0.35), BLK, CF(1.0, 0.95, 0.05))
	local face = canvas(R, "head", 1.9, 2.0, CF(0, 0.92, -0.97), { light = 0.35, bright = 1.4 })
	facePE(face)
	-- 빨간 호루라기 + 끈
	R:box("head", V(0.36, 0.26, 0.62), rgb(200, 20, 22), CF(0, 0.42, -1.12))
	R:ell("head", V(0.42, 0.42, 0.42), rgb(200, 20, 22), CF(0, 0.38, -1.42))
	R:box("head", V(0.22, 0.08, 0.22), rgb(235, 235, 235), CF(0, 0.57, -1.02))
	R:cylY("chest", 1.6, 0.06, rgb(30, 70, 50), CF(-0.35, 0.55, -0.62) * ANG(0, 0, 0.35))
	R:cylY("chest", 1.6, 0.06, rgb(30, 70, 50), CF(0.35, 0.55, -0.62) * ANG(0, 0, -0.35))
	for _, s in ipairs({ "L", "R" }) do
		R:ell("sh" .. s, V(0.85, 1.0, 0.85), SHIRT, CF(0, -0.3, 0), FABRIC)
		R:limb("sh" .. s, o.upper, 0.5, BLK)
		R:limb("el" .. s, o.fore, 0.44, BLK)
		R:ell("ha" .. s, V(0.78, 0.88, 0.32), HAND, CF(0, -0.42, 0))
		fingers(R, "ha" .. s, { n = 4, len = 0.85, th = 0.16, w = 0.7, palm = 0.82, color = HAND, fan = 0.1, nail = rgb(120, 130, 100), thumb = true, side = s == "L" and -1 or 1 })
		R:limb("hip" .. s, o.thigh, 0.62, PANT, FABRIC)
		R:limb("kn" .. s, o.shin, 0.52, PANT, FABRIC)
		R:ell("ft" .. s, V(0.62, 0.42, 1.05), rgb(205, 205, 200), CF(0, 0.1, -0.2))
		R:box("ft" .. s, V(0.62, 0.1, 1.0), rgb(30, 30, 30), CF(0, -0.05, -0.2))
	end
	outline(R.model)
	local self = newObj("pe", R)
	self.anim = function(me, dt)
		local t, s = me.t, me.state
		R:resetPose()
		local tw = twitch(me, dt, s == "hunt" and 0.5 or 0.25)
		local br = sin(t * 1.1) * 0.03
		R:pose("chest", ANG(-0.25 + br, 0, 0))
		R:pose("neck", ANG(0.15, 0, 0))
		R:pose("head", ANG(0, 0, 0.18) * tw)
		if s == "whistle" then
			local blow = sin(t * 30) * 0.02
			R:pose("shR", ANG(1.0, 0, -0.55))
			R:pose("elR", ANG(2.3, 0, 0))
			R:pose("shL", ANG(1.45, 0, 0.05))
			R:pose("elL", ANG(0.1, 0, 0))
			R:pose("head", ANG(0.1 + blow, 0, 0))
		elseif s == "hunt" or s == "attack" then
			local ph = t * (5 + me.speed * 0.25)
			local w = sin(ph)
			R:pose("chest", ANG(-0.5, w * 0.15, 0))
			R:pose("neck", ANG(0.45, 0, 0))
			R:pose("head", ANG(0, 0, 0.3) * tw)
			R:pose("shL", ANG(w * 0.9 + 0.3, 0, -0.5))
			R:pose("shR", ANG(-w * 0.9 + 0.3, 0, 0.5))
			R:pose("elL", ANG(0.5, 0, 0))
			R:pose("elR", ANG(0.5, 0, 0))
			R:pose("hipL", ANG(w * 0.75, 0, 0))
			R:pose("hipR", ANG(-w * 0.75, 0, 0))
			R:pose("knL", ANG(-math.max(0, -w) * 1.2 - 0.1, 0, 0))
			R:pose("knR", ANG(-math.max(0, w) * 1.2 - 0.1, 0, 0))
			if s == "attack" then
				R:pose("shL", ANG(1.6, 0, -0.4))
				R:pose("shR", ANG(1.6, 0, 0.4))
			end
		else
			R:pose("shL", ANG(0.05, 0, -0.06))
			R:pose("shR", ANG(0.05, 0, 0.06))
			if me.speed > 0.5 then
				local ph = t * 4
				R:pose("hipL", ANG(sin(ph) * 0.4, 0, 0))
				R:pose("hipR", ANG(-sin(ph) * 0.4, 0, 0))
				R:pose("knL", ANG(-math.max(0, -sin(ph)) * 0.7, 0, 0))
				R:pose("knR", ANG(-math.max(0, sin(ph)) * 0.7, 0, 0))
			end
		end
	end
	self.faceBone = "head"
	return self
end

-- ============================================================
-- 보건 괴물
-- ============================================================
local function buildNurse()
	local R = Rig.new("보건 괴물")
	local o = skel(R, { thigh = 1.55, shin = 1.6, torso = 2.0, neck = 0.6, upper = 1.6, fore = 1.55, shW = 0.95, hipW = 0.4 })
	local SCRUB = rgb(84, 148, 126)
	local SKIN = rgb(214, 204, 192)
	local GLOVE = rgb(168, 196, 206)
	local HAIR = rgb(60, 56, 34)
	R:ell("pelvis", V(1.5, 0.9, 1.0), SCRUB, CF(0, -0.05, 0), FABRIC)
	R:ell("spine", V(1.62, 2.25, 1.05), SCRUB, CF(0, 1.0, 0), FABRIC)
	R:wedge("chest", V(0.05, 0.6, 0.6), rgb(50, 100, 84), CF(0, 0.7, -0.5) * ANG(0, PI / 2, PI))
	R:box("spine", V(0.45, 0.5, 0.05), rgb(70, 130, 110), CF(-0.4, 1.0, -0.53))
	-- 피
	for i = 1, 9 do
		local x = (rand() - 0.5) * 1.1
		local y = 0.3 + rand() * 1.5
		R:ell("spine", V(0.2 + rand() * 0.3, 0.15 + rand() * 0.25, 0.08), i % 2 == 0 and BLOOD or BLOOD2, CF(x, y, -0.5 + abs(x) * 0.2))
		if i % 3 == 0 then
			R:box("spine", V(0.06, 0.5 + rand() * 0.4, 0.05), BLOOD, CF(x, y - 0.4, -0.52 + abs(x) * 0.2))
		end
	end
	R:ell("neck", V(0.45, 0.9, 0.45), SKIN, CF(0, 0.3, 0))
	R:ell("head", V(1.45, 1.55, 1.4), SKIN, CF(0, 0.75, 0))
	R:ell("head", V(1.55, 1.45, 1.45), HAIR, CF(0, 0.98, 0.18))
	R:ell("head", V(1.5, 0.5, 1.0), HAIR, CF(0, 1.42, -0.2))
	R:ell("head", V(0.7, 0.7, 0.65), HAIR, CF(-0.55, 1.45, 0.5))
	R:ell("head", V(0.7, 0.7, 0.65), HAIR, CF(0.55, 1.45, 0.5))
	-- 마스크
	R:ell("head", V(1.38, 1.15, 0.5), rgb(236, 238, 234), CF(0, 0.55, -0.55))
	R:cylY("head", 0.9, 0.04, rgb(230, 230, 230), CF(-0.68, 0.75, -0.25) * ANG(0, 0, 1.2))
	R:cylY("head", 0.9, 0.04, rgb(230, 230, 230), CF(0.68, 0.75, -0.25) * ANG(0, 0, -1.2))
	local fMask = canvas(R, "head", 1.35, 1.25, CF(0, 0.6, -0.81), { name = "FaceMask" })
	faceNurseMask(fMask)
	local fMaw = canvas(R, "head", 1.6, 1.6, CF(0, 0.6, -0.83), { name = "FaceMaw", light = 0.6 })
	faceNurseMaw(fMaw)
	-- 청진기
	R:cylY("chest", 1.3, 0.07, rgb(50, 50, 52), CF(-0.38, 0.4, -0.5) * ANG(0, 0, 0.25))
	R:cylY("chest", 1.3, 0.07, rgb(50, 50, 52), CF(0.38, 0.4, -0.5) * ANG(0, 0, -0.25))
	R:ell("chest", V(0.32, 0.32, 0.12), rgb(185, 185, 190), CF(0.05, -0.25, -0.55), METAL)
	for _, s in ipairs({ "L", "R" }) do
		R:ell("sh" .. s, V(0.65, 0.8, 0.65), SCRUB, CF(0, -0.25, 0), FABRIC)
		R:limb("sh" .. s, o.upper, 0.3, SKIN)
		R:limb("el" .. s, o.fore, 0.27, GLOVE)
		R:ell("ha" .. s, V(0.45, 0.55, 0.22), GLOVE, CF(0, -0.26, 0))
		fingers(R, "ha" .. s, { n = 4, len = 0.6, th = 0.1, w = 0.4, palm = 0.48, color = GLOVE, fan = 0.08, thumb = true, side = s == "L" and -1 or 1 })
		R:ell("ha" .. s, V(0.2, 0.15, 0.08), BLOOD, CF(0.1, -0.5, -0.12))
		R:limb("hip" .. s, o.thigh, 0.46, SCRUB, FABRIC)
		R:limb("kn" .. s, o.shin, 0.4, SCRUB, FABRIC)
		R:ell("ft" .. s, V(0.45, 0.32, 0.8), rgb(235, 235, 235), CF(0, 0.08, -0.18))
	end
	-- 커다란 주사기 (오른손)
	R:cylY("haR", 1.8, 0.34, rgb(220, 236, 240), CF(0, -1.2, -0.05), GLASS).Transparency = 0.45
	R:cylY("haR", 1.2, 0.26, rgb(140, 8, 10), CF(0, -1.4, -0.05))
	R:cylY("haR", 0.9, 0.08, rgb(200, 200, 200), CF(0, 0.05, -0.05), METAL)
	R:box("haR", V(0.55, 0.06, 0.06), rgb(200, 200, 200), CF(0, 0.5, -0.05), METAL)
	R:cylY("haR", 1.6, 0.045, rgb(210, 210, 215), CF(0, -2.9, -0.05), METAL)
	outline(R.model)
	local self = newObj("nurse", R)
	self.faces = { mask = fMask, maw = fMaw }
	self.onState = function(me, s)
		me:setFace((s == "attack" or s == "hunt") and "maw" or "mask")
	end
	self.onState(self, "idle")
	self.anim = function(me, dt)
		local t, s = me.t, me.state
		R:resetPose()
		local tw = twitch(me, dt, s == "hunt" and 0.9 or 0.3)
		if s == "hunt" or s == "attack" then
			local ph = t * (6 + me.speed * 0.3)
			local w = sin(ph)
			R:pose("chest", ANG(-0.3, 0, 0))
			R:pose("neck", ANG(0.2, 0, 0))
			R:pose("head", ANG(-0.15, 0, -1.2 + sin(t * 9) * 0.1) * tw)
			R:pose("shR", ANG(1.9, 0, 0.15))
			R:pose("elR", ANG(-0.3, 0, 0))
			R:pose("shL", ANG(1.2 + w * 0.3, 0, -0.3))
			R:pose("hipL", ANG(w * 0.6, 0, 0))
			R:pose("hipR", ANG(-w * 0.6, 0, 0))
			R:pose("knL", ANG(-math.max(0, -w) * 1.0, 0, 0))
			R:pose("knR", ANG(-math.max(0, w) * 1.0, 0, 0))
		else
			me.calm = true
			R:pose("chest", ANG(-0.05, 0, 0))
			R:pose("head", ANG(0.1, 0.2, -0.35 + sin(t * 0.7) * 0.1) * tw)
			R:pose("shR", ANG(0.9, 0, 0.1))
			R:pose("elR", ANG(0.6, 0, 0))
			if me.speed > 0.5 then
				local ph = t * 5
				R:pose("hipL", ANG(sin(ph) * 0.4, 0, 0))
				R:pose("hipR", ANG(-sin(ph) * 0.4, 0, 0))
				R:pose("knL", ANG(-math.max(0, -sin(ph)) * 0.7, 0, 0))
				R:pose("knR", ANG(-math.max(0, sin(ph)) * 0.7, 0, 0))
			end
		end
	end
	self.faceBone = "head"
	return self
end

-- ============================================================
-- 과학 괴물: 실험 가운 속 거대한 유리병, 그 안의 알코올램프
-- ============================================================
local function buildSci()
	local R = Rig.new("과학 괴물")
	local COAT = rgb(128, 200, 168)
	local COAT2 = rgb(98, 168, 138)
	local GL = rgb(196, 230, 216)
	R:bone("body", "root", CF(0, 0.6, 0))
	R:bone("shL", "body", CF(-1.45, 5.55, 0.05))
	R:bone("elL", "shL", CF(0, -2.3, 0))
	R:bone("haL", "elL", CF(0, -2.3, 0))
	R:bone("shR", "body", CF(1.45, 5.55, 0.05))
	R:bone("elR", "shR", CF(0, -2.5, 0))
	R:bone("haR", "elR", CF(0, -2.5, 0))
	R:bone("neck", "body", CF(0, 5.6, 0))
	-- 어깨와 깃
	R:ell("body", V(3.3, 1.15, 2.2), COAT, CF(0, 5.5, 0.15), FABRIC)
	R:box("body", V(2.5, 0.8, 0.22), COAT2, CF(0, 6.0, 0.75) * ANG(0.25, 0, 0), FABRIC)
	R:wedge("body", V(0.2, 1.4, 0.9), COAT2, CF(-0.8, 5.0, -0.95) * ANG(0, 0.55, 0), FABRIC)
	R:wedge("body", V(0.2, 1.4, 0.9), COAT2, CF(0.8, 5.0, -0.95) * ANG(0, -0.55, 0), FABRIC)
	-- 몸판: 등, 옆, 벌어진 앞섶
	local panels = {
		{ CF(0, 2.75, 1.0), V(2.75, 5.5, 0.14) },
		{ CF(-1.32, 2.75, 0.45) * ANG(0, 0.5, 0), V(0.14, 5.5, 1.3) },
		{ CF(1.32, 2.75, 0.45) * ANG(0, -0.5, 0), V(0.14, 5.5, 1.3) },
		{ CF(-1.25, 2.8, -0.75) * ANG(0, 0.75, 0.03), V(1.05, 5.4, 0.12) },
		{ CF(1.25, 2.8, -0.75) * ANG(0, -0.75, -0.03), V(1.05, 5.4, 0.12) },
	}
	for _, pn in ipairs(panels) do
		R:box("body", pn[2], COAT, pn[1], FABRIC)
	end
	-- 구김선, 단추, 주머니, 얼룩, 찢어진 밑단
	for i = 1, 5 do
		R:box("body", V(0.04, 1.2 + rand() * 1.5, 0.05), COAT2, CF(-1.1 + i * 0.38, 1.0 + rand() * 2.5, 1.08))
	end
	for i = 0, 3 do
		R:ell("body", V(0.17, 0.17, 0.08), rgb(240, 240, 235), CF(1.4, 4.3 - i * 0.85, -1.15) * ANG(0, -0.75, 0))
	end
	R:box("body", V(0.62, 0.62, 0.05), COAT2, CF(-1.38, 1.9, -1.05) * ANG(0, 0.75, 0))
	for i = 1, 8 do
		R:ell("body", V(0.25 + rand() * 0.5, 0.2 + rand() * 0.5, 0.05), i % 3 == 0 and rgb(90, 20, 14) or rgb(105, 88, 52), CF((rand() - 0.5) * 2.2, 0.4 + rand() * 4, 1.09))
	end
	for i = 1, 7 do
		local x = -1.3 + (i - 1) * 0.43
		R:wedge("body", V(0.32, 0.45 + rand() * 0.4, 0.12), COAT, CF(x, -0.15, 1.0) * ANG(PI, 0, 0), FABRIC)
	end
	-- 거대한 유리병 (머리 대신)
	local bottle = R:cylY("body", 3.6, 2.2, GL, CF(0, 2.3, 0), GLASS)
	bottle.Transparency = 0.62
	local sh = R:ell("body", V(2.2, 1.35, 2.2), GL, CF(0, 4.1, 0), GLASS)
	sh.Transparency = 0.62
	local nk = R:cylY("body", 2.6, 0.8, GL, CF(0, 5.6, 0), GLASS)
	nk.Transparency = 0.55
	R:cylY("body", 0.28, 1.0, GL, CF(0, 6.9, 0), GLASS).Transparency = 0.45
	R:cylY("body", 0.6, 0.7, rgb(120, 86, 50), CF(0, 7.15, 0))
	R:cylY("body", 0.55, 2.05, rgb(80, 96, 50), CF(0, 0.75, 0)).Transparency = 0.25
	-- 병 속에 웅크린 새까맣게 탄 형체
	R:ell("body", V(0.95, 1.2, 0.8), rgb(28, 22, 18), CF(0.35, 1.25, 0.45) * ANG(0.6, 0, 0.3))
	R:ell("body", V(0.6, 0.6, 0.6), rgb(32, 25, 20), CF(0.5, 1.95, 0.25))
	R:ell("body", V(0.12, 0.12, 0.06), rgb(255, 150, 60), CF(0.4, 2.0, -0.04), NEON)
	R:ell("body", V(0.12, 0.12, 0.06), rgb(255, 150, 60), CF(0.6, 2.0, -0.02), NEON)
	R:ell("body", V(0.18, 0.9, 0.18), rgb(28, 22, 18), CF(-0.05, 1.0, 0.5) * ANG(0, 0, 1.2))
	-- 알코올램프
	local lamp = R:ell("body", V(0.95, 0.75, 0.95), rgb(210, 230, 235), CF(-0.2, 1.45, -0.35), GLASS)
	lamp.Transparency = 0.3
	R:ell("body", V(0.75, 0.4, 0.75), rgb(60, 90, 200), CF(-0.2, 1.35, -0.35))
	R:cylY("body", 0.38, 0.32, rgb(150, 150, 150), CF(-0.2, 1.95, -0.35), METAL)
	R:box("body", V(0.06, 0.25, 0.06), rgb(40, 30, 20), CF(-0.2, 2.2, -0.35))
	local flameCore = R:ell("body", V(0.3, 0.75, 0.3), rgb(255, 220, 120), CF(-0.2, 2.6, -0.35), NEON)
	local flameOut = R:ell("body", V(0.55, 1.2, 0.55), rgb(255, 120, 30), CF(-0.2, 2.7, -0.35), NEON)
	flameOut.Transparency = 0.45
	flameCore.CastShadow = false
	flameOut.CastShadow = false
	local fireHolder = R:box("body", V(0.2, 0.2, 0.2), rgb(0, 0, 0), CF(-0.2, 2.55, -0.35))
	fireHolder.Transparency = 1
	local fire = Instance.new("Fire")
	fire.Size = 3
	fire.Heat = 6
	fire.Color = rgb(255, 120, 30)
	fire.SecondaryColor = rgb(255, 220, 90)
	fire.Parent = fireHolder
	local light = Instance.new("PointLight")
	light.Color = rgb(255, 140, 60)
	light.Range = 16
	light.Brightness = 2.2
	light.Shadows = true
	light.Parent = fireHolder
	local smokeHolder = R:box("body", V(0.2, 0.2, 0.2), rgb(0, 0, 0), CF(0, 7.4, 0))
	smokeHolder.Transparency = 1
	local smoke = Instance.new("Smoke")
	smoke.Color = rgb(60, 60, 60)
	smoke.Opacity = 0.15
	smoke.RiseVelocity = 2
	smoke.Size = 2
	smoke.Parent = smokeHolder
	-- 축 처진 긴 소매와 새까만 손
	for _, s in ipairs({ "L", "R" }) do
		local up = s == "R" and 2.5 or 2.3
		R:ell("sh" .. s, V(0.95, 1.0, 0.95), COAT, CF(0, -0.15, 0), FABRIC)
		R:limb("sh" .. s, up, 0.7, COAT, FABRIC)
		R:limb("el" .. s, up, 0.62, COAT, FABRIC)
		R:cylY("ha" .. s, 0.4, 0.72, COAT2, CF(0, 0.1, 0), FABRIC)
		fingers(R, "ha" .. s, { n = 4, len = 1.5, th = 0.1, w = 0.45, palm = 0.05, color = rgb(34, 27, 23), fan = 0.22, claw = 0.45, clawColor = rgb(22, 18, 15) })
	end
	outline(R.model)
	local self = newObj("sci", R)
	self.fire = fire
	self.light = light
	self.anim = function(me, dt)
		local t, s = me.t, me.state
		R:resetPose()
		local bob = sin(t * 1.6) * 0.2
		R:pose("body", CF(0, bob, 0) * ANG(s == "lock" and -0.18 or (s == "retreat" and 0.12 or 0), sin(t * 0.7) * 0.06, sin(t * 1.1) * 0.04))
		local flick = 0.8 + rand() * 0.4
		if s == "lock" or s == "attack" then
			R:pose("shR", ANG(1.55 + sin(t * 3) * 0.1, 0, 0.05))
			R:pose("elR", ANG(0.1, 0, 0))
			R:pose("shL", ANG(1.3, 0, -0.15))
			R:pose("elL", ANG(0.3, 0, 0))
			fire.Size = (s == "attack" and 12 or 6) * flick
			fire.Color = rgb(255, 70, 20)
			light.Range = 24
			light.Brightness = 4 * flick
			light.Color = rgb(255, 90, 40)
			flameOut.Size = V(0.9, 2.0, 0.9) * flick
		elseif s == "retreat" then
			R:pose("shR", ANG(0.2, 0, 0.5))
			R:pose("shL", ANG(0.2, 0, -0.5))
			fire.Size = 1.2 * flick
			fire.Color = rgb(70, 120, 255)
			light.Range = 8
			light.Brightness = 1
			light.Color = rgb(90, 140, 255)
			flameOut.Size = V(0.35, 0.6, 0.35)
		else
			-- 한쪽 팔은 옆으로 뻗었다가 아래로 축 늘어진다 (원작 컷)
			R:pose("shR", ANG(0.1, 0, 1.35 + sin(t * 0.9) * 0.08))
			R:pose("elR", ANG(0, 0, -1.5 + sin(t * 1.3) * 0.12))
			R:pose("shL", ANG(0.08 + sin(t * 0.8 + 1) * 0.08, 0, -0.06))
			R:pose("elL", ANG(0.1, 0, 0))
			fire.Size = 3 * flick
			fire.Color = rgb(255, 120, 30)
			light.Range = 16
			light.Brightness = 2.2 * flick
			light.Color = rgb(255, 140, 60)
			flameOut.Size = V(0.55, 1.2, 0.55) * flick
		end
	end
	self.faceBone = "neck"
	return self
end

-- ============================================================
-- 공 괴물
-- ============================================================
local function buildBall()
	local R = Rig.new("공 괴물")
	R:bone("body", "root", CF(0, 1.9, 0))
	local WHITE = rgb(224, 218, 198)
	local PATCH = rgb(24, 22, 20)
	local SKIN = rgb(214, 200, 178)
	local r = 1.85
	local ball = R:attach("body", Rig.newPart(V(3.7, 3.7, 3.7), WHITE, SMOOTH, "ball"), CF())
	ball.Name = "Ball"
	local function onSurf(dir, size, col, inset, roll, mat)
		dir = dir.Unit
		local pos = dir * (r - (inset or 0.06))
		return R:ell("body", size, col, CFrame.lookAt(pos, pos + dir) * ANG(0, 0, roll or 0), mat)
	end
	-- 검은 조각 (얼굴 주변까지)
	local pdirs = { V(0, 1, 0.45), V(0.95, 0.35, 0.35), V(-0.95, 0.35, 0.35), V(0, -0.15, 1), V(0.6, -0.8, 0.2), V(-0.6, -0.8, 0.2), V(0.7, 0.75, 0.9), V(-0.75, 0.6, 0.9), V(0, -1, -0.35), V(1, -0.2, -0.75), V(-1, -0.25, -0.7), V(0.9, 0.7, -0.4), V(-0.85, 0.75, -0.45) }
	for i, d in ipairs(pdirs) do
		onSurf(d, V(1.35, 1.35, 0.3), PATCH, nil, i * 0.7)
	end
	-- 이음새 꿰맨 자국
	for i = 1, 26 do
		local a = i / 26 * PI * 2
		local d = V(cos(a), sin(a) * 0.45 + 0.05, -0.35).Unit
		local pos = d * (r + 0.02)
		R:box("body", V(0.06, 0.34, 0.06), rgb(20, 14, 12), CFrame.lookAt(pos, pos + d) * ANG(0, 0, a + 1.2))
	end
	-- 얼굴: 이마/광대 융기
	onSurf(V(0, 0.42, -1), V(1.9, 0.55, 0.5), SKIN, 0.12)
	onSurf(V(-0.45, -0.05, -1), V(0.8, 0.6, 0.45), SKIN, 0.12)
	onSurf(V(0.45, -0.05, -1), V(0.8, 0.6, 0.45), SKIN, 0.12)
	-- 코
	R:ell("body", V(0.42, 0.85, 0.5), SKIN, CF(0, 0.4, -1.8))
	R:ell("body", V(0.6, 0.32, 0.45), SKIN, CF(0, 0.08, -1.86))
	R:ell("body", V(0.12, 0.09, 0.08), rgb(30, 18, 16), CF(-0.12, 0.02, -2.06))
	R:ell("body", V(0.12, 0.09, 0.08), rgb(30, 18, 16), CF(0.12, 0.02, -2.06))
	-- 비명 지르는 입
	R:ell("body", V(1.7, 1.9, 0.8), rgb(120, 50, 48), CF(0, -0.85, -1.42))
	R:ell("body", V(1.45, 1.62, 0.7), rgb(4, 1, 1), CF(0, -0.85, -1.53))
	R:ell("body", V(0.85, 0.6, 0.45), rgb(70, 10, 14), CF(0, -1.3, -1.5))
	local tongue = R:ell("body", V(0.6, 0.28, 0.5), rgb(120, 40, 46), CF(0, -1.45, -1.58))
	-- 뾰족하고 들쭉날쭉한 이빨
	for i = -4, 4 do
		local x = i * 0.15
		R:wedge("body", V(0.1, 0.32 + rand() * 0.18, 0.12), rgb(232, 222, 196), CF(x, -0.2 - abs(i) * 0.035, -1.9 + abs(i) * 0.05) * ANG(PI, 0, (rand() - 0.5) * 0.4))
	end
	for i = -3, 3 do
		local x = i * 0.17
		R:wedge("body", V(0.1, 0.28 + rand() * 0.15, 0.12), rgb(220, 210, 184), CF(x, -1.55 + abs(i) * 0.05, -1.82 + abs(i) * 0.05) * ANG(0, 0, (rand() - 0.5) * 0.4))
	end
	for i = 1, 7 do
		local a = rand() * PI * 2
		R:ell("body", V(0.2 + rand() * 0.3, 0.12 + rand() * 0.2, 0.06), BLOOD, CF(cos(a) * 0.95, -0.85 + sin(a) * 1.05, -1.78 + abs(cos(a)) * 0.3))
	end
	-- 꿰매진 양쪽 눈
	for _, sx in ipairs({ -1, 1 }) do
		local d = V(sx * 0.48, 0.25, -0.85).Unit
		local p = d * (r + 0.02)
		R:ell("body", V(0.8, 0.35, 0.2), rgb(150, 120, 110), CFrame.lookAt(p, p + d))
		R:box("body", V(0.75, 0.06, 0.06), rgb(25, 15, 12), CFrame.lookAt(p, p + d) * CF(0, 0, -0.05))
		for k = -2, 2 do
			R:box("body", V(0.05, 0.34, 0.05), rgb(25, 15, 12), CFrame.lookAt(p, p + d) * CF(k * 0.14, 0, -0.06) * ANG(0, 0, 0.3))
		end
	end
	-- 정수리의 커다란 눈 하나
	local ed = V(0, 0.92, -0.45).Unit
	local ep = ed * (r - 0.02)
	R:ell("body", V(1.25, 1.0, 0.35), rgb(40, 26, 22), CFrame.lookAt(ep, ep + ed))
	R:ell("body", V(0.95, 0.72, 0.4), rgb(238, 234, 222), CFrame.lookAt(ep, ep + ed) * CF(0, 0, -0.05))
	R:attach("body", Rig.newPart(V(0.36, 0.36, 0.36), rgb(5, 5, 5), SMOOTH, "ball"), CFrame.lookAt(ep, ep + ed) * CF(0, -0.05, -0.2))
	R:ell("body", V(0.08, 0.08, 0.05), rgb(255, 255, 255), CFrame.lookAt(ep, ep + ed) * CF(-0.07, 0.03, -0.38))
	for k = 1, 4 do
		R:box("body", V(0.04, 0.3, 0.04), rgb(150, 30, 30), CFrame.lookAt(ep, ep + ed) * CF(0.32 * cos(k * 1.6), 0.25 * sin(k * 1.6), -0.12) * ANG(0, 0, k * 1.6))
	end
	R:box("body", V(0.06, 0.7, 0.06), rgb(25, 15, 12), CFrame.lookAt(ep, ep + ed) * CF(0, 0.6, 0))
	-- 입가 피
	for i = 1, 5 do
		R:box("body", V(0.07, 0.4 + rand() * 0.5, 0.05), BLOOD, CF((rand() - 0.5) * 1.1, -1.85, -1.4))
	end
	outline(R.model)
	local self = newObj("ball", R)
	self.anim = function(me, dt)
		local t, s = me.t, me.state
		R:resetPose()
		local chase = (s == "chase" or s == "attack")
		local f = chase and 6.5 or 3
		local h = abs(sin(t * f)) * (chase and 1.6 or 0.8)
		local spin = chase and sin(t * 13) * 0.25 or 0
		R:pose("body", CF(0, h, 0) * ANG(-sin(t * f * 2) * 0.12, spin, sin(t * 2) * 0.1))
		tongue.Size = V(0.75, 0.35 + abs(sin(t * 9)) * (chase and 0.35 or 0.05), 0.6)
	end
	self.faceBone = "body"
	return self
end

-- ============================================================
-- 방송 괴물: 확성기 머리
-- ============================================================
local function buildBcm()
	local R = Rig.new("방송 괴물")
	local o = skel(R, { thigh = 2.15, shin = 2.2, torso = 2.6, neck = 1.2, upper = 2.45, fore = 2.35, shW = 1.0, hipW = 0.42 })
	local SUIT = rgb(30, 30, 36)
	local SKIN = rgb(160, 158, 150)
	R:ell("pelvis", V(1.4, 0.9, 0.9), SUIT, CF(0, 0, 0), FABRIC)
	R:ell("spine", V(1.8, 2.95, 1.0), SUIT, CF(0, 1.35, 0), FABRIC)
	R:wedge("chest", V(0.05, 0.9, 0.7), rgb(225, 225, 220), CF(0, 0.6, -0.48) * ANG(0, PI / 2, PI))
	R:box("chest", V(0.16, 1.1, 0.06), rgb(150, 15, 20), CF(0, 0.3, -0.52))
	R:ell("neck", V(0.34, 1.4, 0.34), SKIN, CF(0, 0.5, 0))
	-- 확성기
	R:box("head", V(0.95, 0.95, 1.0), rgb(80, 80, 78), CF(0, 0.25, 0.25), METAL)
	for i = 1, 7 do
		local d = 0.6 + i * 0.36
		R:cylZ("head", 0.34, d, i % 2 == 0 and rgb(120, 120, 114) or rgb(105, 105, 100), CF(0, 0.3, -0.05 - i * 0.28), METAL)
	end
	R:cylZ("head", 0.14, 3.25, rgb(60, 60, 58), CF(0, 0.3, -2.05), METAL)
	local mouth = canvas(R, "head", 3.0, 3.0, CF(0, 0.3, -2.16), { light = 0.4, bright = 1.6 })
	faceHorn(mouth)
	local lh = R:box("head", V(0.2, 0.2, 0.2), rgb(0, 0, 0), CF(0, 0.3, -1.6))
	lh.Transparency = 1
	local light = Instance.new("PointLight")
	light.Color = rgb(255, 30, 30)
	light.Range = 12
	light.Brightness = 2
	light.Parent = lh
	-- 늘어진 전선
	local wires = {}
	for i = 1, 6 do
		local bn = "wire" .. i
		local x = (i - 3.5) * 0.25
		R:bone(bn .. "a", "head", CF(x, -0.1, 0.4) * ANG(0, 0, (i - 3.5) * 0.08))
		R:bone(bn .. "b", bn .. "a", CF(0, -2.3, 0))
		R:bone(bn .. "c", bn .. "b", CF(0, -2.3, 0))
		R:cylY(bn .. "a", 2.4, 0.07, rgb(10, 10, 10), CF(0, -1.15, 0))
		R:cylY(bn .. "b", 2.4, 0.07, rgb(10, 10, 10), CF(0, -1.15, 0))
		R:cylY(bn .. "c", 2.4, 0.07, rgb(10, 10, 10), CF(0, -1.15, 0))
		table.insert(wires, bn)
	end
	for _, s in ipairs({ "L", "R" }) do
		R:ell("sh" .. s, V(0.75, 0.75, 0.75), SUIT, CF(0, -0.15, 0), FABRIC)
		R:limb("sh" .. s, o.upper, 0.42, SUIT, FABRIC)
		R:limb("el" .. s, o.fore, 0.36, SUIT, FABRIC)
		R:ell("ha" .. s, V(0.45, 0.6, 0.2), SKIN, CF(0, -0.3, 0))
		fingers(R, "ha" .. s, { n = 4, len = 1.3, th = 0.08, w = 0.4, palm = 0.55, color = SKIN, fan = 0.06, nail = rgb(60, 55, 50) })
		R:limb("hip" .. s, o.thigh, 0.42, SUIT, FABRIC)
		R:limb("kn" .. s, o.shin, 0.36, SUIT, FABRIC)
		R:ell("ft" .. s, V(0.42, 0.3, 0.85), rgb(10, 10, 10), CF(0, 0.08, -0.2))
	end
	outline(R.model)
	local self = newObj("bcm", R)
	self.light = light
	self.anim = function(me, dt)
		local t = me.t
		R:resetPose()
		-- 지지직: 몸이 순간적으로 튄다
		local glitch = (rand() < 0.08) and CF((rand() - 0.5) * 0.5, 0, (rand() - 0.5) * 0.3) or CFrame.new()
		R:pose("pelvis", CF(0, 0.35 + sin(t * 2) * 0.1, 0) * glitch)
		R:pose("chest", ANG(-0.1, 0, sin(t * 0.8) * 0.05))
		R:pose("head", ANG(sin(t * 37) * 0.04, sin(t * 29) * 0.04, sin(t * 0.6) * 0.2))
		-- 손짓: "오세요..."
		R:pose("shR", ANG(1.3, 0, 0.2))
		R:pose("elR", ANG(0.6 + (sin(t * 3) * 0.5 + 0.5) * 1.3, 0, 0))
		R:pose("shL", ANG(0.05, 0, -0.05))
		for i, bn in ipairs(wires) do
			R:pose(bn .. "a", ANG(sin(t * 1.2 + i) * 0.1, 0, 0))
			R:pose(bn .. "b", ANG(sin(t * 1.5 + i) * 0.15, 0, 0))
		end
		light.Brightness = 1.5 + rand() * 1.5
	end
	self.faceBone = "head"
	return self
end

-- ============================================================
-- 상벌점 괴물
-- ============================================================
local function buildPen()
	local R = Rig.new("상벌점 괴물")
	local o = skel(R, { thigh = 1.95, shin = 2.0, torso = 2.6, neck = 1.0, upper = 2.0, fore = 1.95, shW = 1.05, hipW = 0.4 })
	local COAT = rgb(22, 20, 24)
	local INNER = rgb(112, 74, 92)
	local SKIN = rgb(226, 216, 202)
	R:box("pelvis", V(2.3, 3.6, 1.35), COAT, CF(0, -1.55, 0.05), FABRIC)
	R:wedge("pelvis", V(0.5, 3.6, 1.35), COAT, CF(-1.4, -1.55, 0.05) * ANG(0, PI / 2, 0) * ANG(0, 0, 0), FABRIC)
	R:wedge("pelvis", V(0.5, 3.6, 1.35), COAT, CF(1.4, -1.55, 0.05) * ANG(0, -PI / 2, 0), FABRIC)
	R:ell("spine", V(2.15, 3.0, 1.25), COAT, CF(0, 1.3, 0), FABRIC)
	R:box("spine", V(0.95, 5.9, 0.1), INNER, CF(0, -0.15, -0.66), FABRIC)
	R:box("chest", V(1.0, 0.35, 0.3), rgb(230, 228, 220), CF(0, 0.95, -0.35))
	local cols = { rgb(200, 28, 30), rgb(28, 50, 200), rgb(40, 160, 60), rgb(240, 240, 240), rgb(230, 200, 30) }
	for i = 1, 26 do
		local onInner = rand() < 0.5
		local x = onInner and (rand() - 0.5) * 0.8 or (rand() < 0.5 and -1 or 1) * (0.55 + rand() * 0.5)
		local y = -2.8 + rand() * 4.6
		local bone = y > 0.2 and "spine" or "pelvis"
		local yy = bone == "spine" and y + 0.1 or y
		R:ell(bone, V(0.24, 0.24, 0.06), cols[(i % #cols) + 1], CF(x, yy, -0.7 - (onInner and 0 or 0.02)))
	end
	R:ell("neck", V(0.36, 1.2, 0.36), SKIN, CF(0, 0.45, 0))
	R:ell("head", V(1.3, 1.6, 1.25), SKIN, CF(0, 0.75, 0))
	R:ell("head", V(1.36, 1.0, 1.3), rgb(14, 14, 16), CF(0, 1.25, 0.12))
	local face = canvas(R, "head", 1.2, 1.45, CF(0, 0.7, -0.64))
	facePen(face)
	for _, s in ipairs({ "L", "R" }) do
		R:ell("sh" .. s, V(0.85, 0.85, 0.85), COAT, CF(0, -0.15, 0), FABRIC)
		R:limb("sh" .. s, o.upper, 0.52, COAT, FABRIC)
		R:limb("el" .. s, o.fore, 0.46, COAT, FABRIC)
		R:ell("ha" .. s, V(0.45, 0.55, 0.2), SKIN, CF(0, -0.25, 0))
		fingers(R, "ha" .. s, { n = 4, len = 1.05, th = 0.09, w = 0.42, palm = 0.5, color = SKIN, fan = 0.1, nail = rgb(150, 30, 30), thumb = true, side = s == "L" and -1 or 1 })
		R:limb("kn" .. s, o.shin, 0.26, rgb(15, 15, 15))
		R:ell("ft" .. s, V(0.4, 0.3, 0.85), rgb(8, 8, 8), CF(0, 0.08, -0.2))
	end
	outline(R.model)
	local self = newObj("pen", R)
	self.anim = function(me, dt)
		local t, s = me.t, me.state
		R:resetPose()
		local tw = twitch(me, dt, 0.45)
		local hunt = s == "hunt" or s == "attack"
		-- 두 손으로 자기 목을 움켜쥔 자세
		R:pose("shL", ANG(0.05, -0.7, 0.05))
		R:pose("elL", ANG(2.4, 0, 0))
		R:pose("shR", ANG(0.05, 0.7, -0.05))
		R:pose("elR", ANG(2.4, 0, 0))
		R:pose("head", ANG(-0.05, 0, 0.3) * tw)
		if hunt then
			R:pose("shR", ANG(1.6, 0, 0.1))
			R:pose("elR", ANG(0.1, 0, 0))
			R:pose("head", ANG(0.1, 0, -0.2) * tw)
		end
		if me.speed > 0.5 then
			local ph = t * (hunt and 7 or 4)
			local w = sin(ph)
			R:pose("pelvis", CF(0, abs(w) * 0.1, 0) * ANG(0, w * 0.05, w * 0.04))
			R:pose("hipL", ANG(w * 0.35, 0, 0))
			R:pose("hipR", ANG(-w * 0.35, 0, 0))
			R:pose("knL", ANG(-math.max(0, -w) * 0.5, 0, 0))
			R:pose("knR", ANG(-math.max(0, w) * 0.5, 0, 0))
		end
	end
	self.faceBone = "head"
	return self
end

-- ============================================================
-- 학생 (거울 속 아이들 / 거울 괴물 대체 모델)
-- ============================================================
local function buildStudent(opts)
	opts = opts or {}
	local girl = opts.girl
	local R = Rig.new("학생")
	local o = skel(R, { thigh = 1.3, shin = 1.3, torso = 1.75, neck = 0.35, upper = opts.grin and 1.4 or 1.1, fore = opts.grin and 1.35 or 1.05, shW = 0.72, hipW = 0.32 })
	local SKIN = rgb(236, 206, 182)
	local WHITE = rgb(238, 238, 232)
	local VEST = rgb(22, 22, 26)
	local PANTS = rgb(108, 108, 112)
	local HAIR = opts.hair or rgb(25, 20, 18)
	if girl then
		R:ell("pelvis", V(1.25, 0.6, 0.9), PANTS, CF(0, 0.05, 0), FABRIC)
		R:cylY("pelvis", 0.9, 1.45, PANTS, CF(0, -0.45, 0), FABRIC)
		for i = 0, 9 do
			local a = i / 10 * PI * 2
			R:box("pelvis", V(0.04, 0.85, 0.04), rgb(80, 80, 84), CF(sin(a) * 0.72, -0.45, cos(a) * 0.72))
		end
	else
		R:ell("pelvis", V(1.25, 0.8, 0.85), PANTS, CF(0, -0.05, 0), FABRIC)
	end
	R:ell("spine", V(1.28, 1.85, 0.8), WHITE, CF(0, 0.85, 0), FABRIC)
	R:ell("spine", V(1.32, 1.45, 0.84), VEST, CF(0, 0.72, 0), FABRIC)
	R:box("chest", V(0.05, 0.7, 0.04), WHITE, CF(-0.18, 0.12, -0.43) * ANG(0, 0, -0.3))
	R:box("chest", V(0.05, 0.7, 0.04), WHITE, CF(0.18, 0.12, -0.43) * ANG(0, 0, 0.3))
	R:box("chest", V(0.14, 0.6, 0.05), rgb(90, 25, 35), CF(0, 0.25, -0.44))
	R:ell("neck", V(0.36, 0.6, 0.36), SKIN, CF(0, 0.2, 0))
	R:ell("head", V(1.05, 1.2, 1.0), SKIN, CF(0, 0.55, 0))
	if girl then
		R:ell("head", V(1.15, 1.3, 1.1), HAIR, CF(0, 0.65, 0.12))
		R:ell("head", V(0.35, 1.6, 0.8), HAIR, CF(-0.5, 0.15, 0.1))
		R:ell("head", V(0.35, 1.6, 0.8), HAIR, CF(0.5, 0.15, 0.1))
		R:box("head", V(1.05, 0.28, 0.25), HAIR, CF(0, 1.0, -0.38))
	else
		R:ell("head", V(1.12, 0.8, 1.08), HAIR, CF(0, 0.95, 0.06))
		R:box("head", V(1.0, 0.22, 0.25), HAIR, CF(0, 0.98, -0.4) * ANG(-0.3, 0, 0))
	end
	local fN = canvas(R, "head", 0.95, 1.1, CF(0, 0.52, -0.51), { name = "FaceN" })
	faceStudent(fN, girl)
	local fG = canvas(R, "head", 1.0, 1.15, CF(0, 0.5, -0.52), { name = "FaceG", light = 0.7 })
	faceGrin(fG)
	for _, s in ipairs({ "L", "R" }) do
		R:limb("sh" .. s, o.upper, 0.3, WHITE, FABRIC)
		R:limb("el" .. s, o.fore, 0.26, WHITE, FABRIC)
		R:ell("ha" .. s, V(0.3, 0.4, 0.16), SKIN, CF(0, -0.18, 0))
		fingers(R, "ha" .. s, { n = 4, len = opts.grin and 0.6 or 0.35, th = 0.07, w = 0.28, palm = 0.34, color = SKIN, fan = 0.12 })
		if girl then
			R:limb("hip" .. s, o.thigh, 0.3, SKIN)
			R:limb("kn" .. s, o.shin, 0.29, rgb(240, 240, 236), FABRIC)
		else
			R:limb("hip" .. s, o.thigh, 0.42, PANTS, FABRIC)
			R:limb("kn" .. s, o.shin, 0.37, PANTS, FABRIC)
		end
		R:ell("ft" .. s, V(0.4, 0.32, 0.75), rgb(18, 18, 20), CF(0, 0.1, -0.15))
		R:box("ft" .. s, V(0.4, 0.1, 0.72), rgb(235, 235, 235), CF(0, -0.03, -0.15))
	end
	outline(R.model)
	local self = newObj("student", R)
	self.faces = { normal = fN, grin = fG }
	self.onState = function(me, s)
		me:setFace((s == "grin" or s == "hunt" or s == "attack" or s == "press") and "grin" or "normal")
	end
	self.onState(self, opts.grin and "grin" or "idle")
	if opts.grin then
		self.state = "grin"
	end
	self.anim = function(me, dt)
		local t, s = me.t, me.state
		R:resetPose()
		local tw = twitch(me, dt, (s == "hunt" or s == "press") and 0.8 or 0.1)
		if s == "press" then
			-- 거울에 손을 붙이고 얼굴을 들이민다
			R:pose("chest", ANG(-0.2, 0, 0))
			R:pose("shL", ANG(1.45 + sin(t * 2) * 0.08, 0, -0.3))
			R:pose("elL", ANG(0.45, 0, 0))
			R:pose("shR", ANG(1.3 + sin(t * 2.3) * 0.08, 0, 0.35))
			R:pose("elR", ANG(0.6, 0, 0))
			R:pose("head", ANG(0.1, 0, sin(t * 1.3) * 0.3) * tw)
		elseif s == "hunt" or s == "attack" then
			local ph = t * (7 + me.speed * 0.3)
			local w = sin(ph)
			R:pose("chest", ANG(-0.35, 0, 0))
			R:pose("head", ANG(0.25, 0, 0.4) * tw)
			R:pose("shL", ANG(1.5 + w * 0.2, 0, -0.1))
			R:pose("shR", ANG(1.5 - w * 0.2, 0, 0.1))
			R:pose("hipL", ANG(w * 0.8, 0, 0))
			R:pose("hipR", ANG(-w * 0.8, 0, 0))
			R:pose("knL", ANG(-math.max(0, -w) * 1.2, 0, 0))
			R:pose("knR", ANG(-math.max(0, w) * 1.2, 0, 0))
		else
			R:pose("head", tw)
		end
	end
	self.faceBone = "head"
	return self
end

-- ============================================================
-- 데칼코마니: 거대한 손
-- ============================================================
local function buildHand()
	local R = Rig.new("데칼코마니")
	local SKIN = rgb(206, 198, 182)
	local SKIN2 = rgb(186, 176, 160)
	local NAIL = rgb(214, 198, 160)
	R:bone("wrist", "root", CF())
	-- 손바닥: -Y 방향으로 뻗음, 손등은 -Z
	R:ell("wrist", V(4.5, 5.0, 1.55), SKIN, CF(0, -2.4, 0))
	R:ell("wrist", V(3.8, 2.4, 1.6), SKIN2, CF(0, -0.4, 0.05))
	for i = 1, 4 do
		R:cylY("wrist", 3.4, 0.22, SKIN2, CF(-1.5 + (i - 1) * 1.0, -2.6, -0.72))
	end
	-- 팔 (천장 위까지)
	R:ell("wrist", V(3.4, 15, 3.0), SKIN, CF(0, 6.8, 0.1))
	R:ell("wrist", V(3.8, 15, 3.4), SKIN2, CF(0, 19, 0.3))
	for i = 1, 3 do
		R:cylY("wrist", 9, 0.25, rgb(120, 130, 140), CF(-0.9 + i * 0.5, 6, -1.35) * ANG(0, 0, (i - 2) * 0.05))
	end
	-- 손가락 (3마디)
	local F = {
		{ x = -1.6, L = { 1.45, 1.05, 0.85 }, th = 0.85 },
		{ x = -0.55, L = { 1.75, 1.25, 0.95 }, th = 0.92 },
		{ x = 0.5, L = { 1.65, 1.2, 0.9 }, th = 0.9 },
		{ x = 1.5, L = { 1.25, 0.95, 0.75 }, th = 0.78 },
	}
	local fingerNames = {}
	local crayons = { rgb(200, 30, 40), rgb(30, 70, 200), rgb(40, 150, 60), rgb(240, 190, 20) }
	for i, f in ipairs(F) do
		local a, b, c = "f" .. i .. "a", "f" .. i .. "b", "f" .. i .. "c"
		R:bone(a, "wrist", CF(f.x, -4.7, 0) * ANG(0, 0, (i - 2.5) * 0.06))
		R:bone(b, a, CF(0, -f.L[1], 0))
		R:bone(c, b, CF(0, -f.L[2], 0))
		R:ell("wrist", V(f.th * 1.1, 0.9, f.th * 1.25), SKIN2, CF(f.x, -4.6, -0.15))
		R:limb(a, f.L[1], f.th, SKIN)
		R:limb(b, f.L[2], f.th * 0.9, SKIN)
		R:limb(c, f.L[3], f.th * 0.8, SKIN)
		R:ell(b, V(f.th * 0.95, 0.5, f.th * 1.05), SKIN2, CF())
		R:ell(c, V(f.th * 0.85, 0.45, f.th * 0.95), SKIN2, CF())
		R:ell(c, V(f.th * 0.7, f.L[3] * 0.75, f.th * 0.3), NAIL, CF(0, -f.L[3] * 0.62, -f.th * 0.32))
		-- 손끝 크레파스 자국
		R:ell(c, V(f.th * 0.6, 0.35, 0.2), crayons[i], CF(0, -f.L[3] * 0.85, f.th * 0.32))
		table.insert(fingerNames, { a, b, c })
	end
	R:bone("t1", "wrist", CF(2.2, -2.2, 0.3) * ANG(0, 0, 0.9))
	R:bone("t2", "t1", CF(0, -1.5, 0))
	R:limb("t1", 1.5, 1.05, SKIN)
	R:limb("t2", 1.2, 0.92, SKIN)
	R:ell("t2", V(0.7, 0.8, 0.3), NAIL, CF(0, -0.85, -0.35))
	R:scale(2.2)
	outline(R.model)
	local self = newObj("hand", R)
	self.curl = 0.3
	self.anim = function(me, dt)
		local t = me.t
		R:resetPose()
		local c = me.curl + sin(t * 9) * 0.04
		for i, fn in ipairs(fingerNames) do
			local tw = sin(t * 7 + i) * 0.05
			R:pose(fn[1], ANG(-c * 0.9 - tw, 0, 0))
			R:pose(fn[2], ANG(-c * 1.2, 0, 0))
			R:pose(fn[3], ANG(-c * 1.0, 0, 0))
		end
		R:pose("t1", ANG(-c * 0.6, 0, 0))
		R:pose("t2", ANG(-c * 0.8, 0, 0))
	end
	return self
end

local BUILDERS = {
	kor = buildKor,
	pe = buildPE,
	nurse = buildNurse,
	sci = buildSci,
	ball = buildBall,
	bcm = buildBcm,
	pen = buildPen,
	student = buildStudent,
	hand = buildHand,
}

function MK.build(kind, opts)
	local b = BUILDERS[kind]
	if not b then
		b = buildStudent
	end
	local self = b(opts)
	self.model:SetAttribute("MonsterKind", kind)
	return self
end

MK.KINDS = { "kor", "pe", "nurse", "sci", "ball", "bcm", "pen", "student", "hand" }

return MK
