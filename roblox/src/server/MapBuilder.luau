--!nonstrict
-- 층 배치(Grid)로 실제 학교 건물을 파트로 짓는다.
local RS = game:GetService("ReplicatedStorage")
local Shared = RS:WaitForChild("Shared")
local Config = require(Shared.Config)
local Grid = require(Shared.Grid)
local MK = require(Shared.ModelKit)

local S = Config.TILE
local H = Config.WALL_H
local rgb = Color3.fromRGB
local V = Vector3.new
local CF = CFrame.new
local MAT = Enum.Material

local MB = {}

local function lerpC(a, b, t)
	return a:Lerp(b, math.clamp(t, 0, 1))
end

local function P(parent, size, cf, color, mat, o)
	o = o or {}
	local p = Instance.new(o.class or "Part")
	p.Anchored = true
	p.Size = size
	p.CFrame = cf
	p.Color = color
	p.Material = mat or MAT.SmoothPlastic
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	if o.nc then
		p.CanCollide = false
	end
	if o.t then
		p.Transparency = o.t
	end
	if o.name then
		p.Name = o.name
	end
	if o.room then
		p:SetAttribute("Room", o.room)
	end
	if o.shape then
		p.Shape = o.shape
	end
	if o.ns then
		p.CastShadow = false
	end
	if o.refl then
		p.Reflectance = o.refl
	end
	p.CanQuery = o.query or false
	p.CanTouch = false
	p.Parent = parent
	return p
end

-- 최소/최대 좌표로 상자 만들기
local function B(parent, x0, y0, z0, x1, y1, z1, color, mat, o)
	local sx, sy, sz = math.abs(x1 - x0), math.abs(y1 - y0), math.abs(z1 - z0)
	return P(parent, V(math.max(sx, 0.05), math.max(sy, 0.05), math.max(sz, 0.05)), CF((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), color, mat, o)
end

local function themeOf(L, r)
	local tw = L.twist
	local th = { floor = rgb(188, 184, 174), fmat = MAT.Marble, wains = rgb(112, 146, 128), wmat = MAT.SmoothPlastic }
	local t = r.type
	if t == "class" then
		th = { floor = rgb(146, 106, 66), fmat = MAT.WoodPlanks, wains = rgb(140, 108, 70), wmat = MAT.Wood }
	elseif t == "wc" then
		th = { floor = rgb(160, 172, 176), fmat = MAT.CeramicTiles, wains = rgb(128, 160, 170), wmat = MAT.CeramicTiles }
	elseif t == "gym" then
		th = { floor = rgb(186, 136, 78), fmat = MAT.WoodPlanks, wains = rgb(90, 70, 50), wmat = MAT.Wood }
	elseif t == "sci" then
		th = { floor = rgb(150, 156, 150), fmat = MAT.CeramicTiles, wains = rgb(90, 120, 110), wmat = MAT.SmoothPlastic }
	elseif t == "nurse" then
		th = { floor = rgb(196, 202, 196), fmat = MAT.SmoothPlastic, wains = rgb(160, 196, 186), wmat = MAT.SmoothPlastic }
	elseif t == "bcast" then
		th = { floor = rgb(58, 48, 58), fmat = MAT.Carpet, wains = rgb(40, 36, 44), wmat = MAT.Fabric }
	elseif t == "office" then
		th = { floor = rgb(110, 80, 56), fmat = MAT.WoodPlanks, wains = rgb(100, 80, 60), wmat = MAT.Wood }
	elseif t == "storage" then
		th = { floor = rgb(110, 108, 102), fmat = MAT.Concrete, wains = rgb(80, 80, 76), wmat = MAT.Concrete }
	elseif t == "art" then
		th = { floor = rgb(140, 110, 80), fmat = MAT.WoodPlanks, wains = rgb(150, 90, 90), wmat = MAT.Wood }
	elseif t == "stair" or t == "exit" then
		th = { floor = rgb(120, 118, 112), fmat = MAT.Concrete, wains = rgb(90, 30, 30), wmat = MAT.SmoothPlastic }
	end
	-- 깊어질수록 누렇게 뜬 벽지와 카펫 (백룸처럼)
	if (t == "hall" or t == "storage" or t == "office") and tw > 0.35 then
		th.floor = lerpC(th.floor, rgb(150, 138, 92), (tw - 0.35) * 2)
		th.fmat = tw > 0.6 and MAT.Carpet or th.fmat
		th.wains = lerpC(th.wains, rgb(160, 150, 96), (tw - 0.35) * 2)
		th.wmat = tw > 0.6 and MAT.Fabric or th.wmat
	end
	return th
end

local function wallColor(L)
	return lerpC(rgb(224, 220, 208), rgb(186, 174, 118), (L.twist - 0.3) * 1.6)
end

-- ===== 가구 =====
local function desk(f, x, z, rot, rng, room)
	local base = CF(x, 0, z) * CFrame.Angles(0, rot, 0)
	local wood = rgb(176, 136, 88)
	local metal = rgb(70, 74, 80)
	local fallen = rng:NextNumber() < 0.06
	if fallen then
		base = base * CF(0, 1.0, 0) * CFrame.Angles(math.rad(80), 0, math.rad(rng:NextNumber() * 30))
	end
	P(f, V(2.6, 0.2, 1.8), base * CF(0, 2.6, 0), wood, MAT.Wood, { room = room })
	P(f, V(2.3, 0.9, 0.12), base * CF(0, 2.0, 0.8), metal, MAT.Metal, { room = room })
	P(f, V(0.15, 2.5, 0.15), base * CF(-1.1, 1.25, -0.75), metal, MAT.Metal, { room = room, nc = true })
	P(f, V(0.15, 2.5, 0.15), base * CF(1.1, 1.25, -0.75), metal, MAT.Metal, { room = room, nc = true })
	P(f, V(0.15, 2.5, 0.15), base * CF(-1.1, 1.25, 0.75), metal, MAT.Metal, { room = room, nc = true })
	P(f, V(0.15, 2.5, 0.15), base * CF(1.1, 1.25, 0.75), metal, MAT.Metal, { room = room, nc = true })
	-- 의자
	local ch = base * CF(0, 0, 1.9)
	P(f, V(1.5, 0.15, 1.4), ch * CF(0, 1.6, 0), wood, MAT.Wood, { room = room })
	P(f, V(1.5, 1.3, 0.12), ch * CF(0, 2.5, 0.7), wood, MAT.Wood, { room = room })
	P(f, V(1.3, 1.55, 0.12), ch * CF(0, 0.8, 0), metal, MAT.Metal, { room = room, nc = true })
	if rng:NextNumber() < 0.3 then
		P(f, V(1.2, 0.12, 0.9), base * CF((rng:NextNumber() - 0.5), 2.77, 0) * CFrame.Angles(0, rng:NextNumber(), 0), rgb(230, 228, 220), MAT.SmoothPlastic, { room = room, nc = true })
	end
end

local function locker(f, l, room)
	local fx, fz = l.fx, l.fy
	local c = Grid.toWorld(l.x, l.y)
	local back = V(-fx, 0, -fz) * (S / 2 - 0.85)
	local pos = c + back + V(0, 3.6, 0)
	local cf = CFrame.lookAt(pos, pos + V(fx, 0, fz))
	local col = rgb(96, 112, 124)
	local m = Instance.new("Model")
	m.Name = "Locker"
	m.Parent = f
	-- 몸체: 뒤/옆/위, 앞은 틈이 있는 문
	P(m, V(2.6, 7.2, 0.12), cf * CF(0, 0, 0.8), col, MAT.Metal, { room = room })
	P(m, V(0.12, 7.2, 1.6), cf * CF(-1.25, 0, 0), col, MAT.Metal, { room = room })
	P(m, V(0.12, 7.2, 1.6), cf * CF(1.25, 0, 0), col, MAT.Metal, { room = room })
	P(m, V(2.6, 0.12, 1.6), cf * CF(0, 3.55, 0), col, MAT.Metal, { room = room })
	P(m, V(2.6, 0.12, 1.6), cf * CF(0, -3.55, 0), col, MAT.Metal, { room = room })
	-- 문: 아래/위 판 + 눈높이에 넓은 창(안에서 밖이 보인다)
	local doorC = col:Lerp(rgb(140, 150, 160), 0.2)
	P(m, V(2.4, 3.1, 0.1), cf * CF(0, -1.55 - 0.0, -0.78), doorC, MAT.Metal, { room = room })
	P(m, V(2.4, 1.1, 0.1), cf * CF(0, 2.55, -0.78), doorC, MAT.Metal, { room = room })
	P(m, V(0.12, 2.0, 0.1), cf * CF(-0.95, 1.0, -0.78), doorC, MAT.Metal, { room = room })
	P(m, V(0.12, 2.0, 0.1), cf * CF(0.95, 1.0, -0.78), doorC, MAT.Metal, { room = room })
	P(m, V(0.12, 0.6, 0.12), cf * CF(0.9, 0.6, -0.86), rgb(40, 40, 40), MAT.Metal, { room = room, nc = true })
	local hit = P(m, V(2.4, 7, 1.4), cf, col, MAT.Metal, { t = 1, nc = true, name = "Hit", query = true })
	local pr = Instance.new("ProximityPrompt")
	pr.ActionText = "숨기"
	pr.ObjectText = "사물함"
	pr.HoldDuration = 0.2
	pr.MaxActivationDistance = 7
	pr.RequiresLineOfSight = false
	pr.KeyboardKeyCode = Enum.KeyCode.E
	pr.Parent = hit
	return { model = m, prompt = pr, hideCF = cf * CF(0, -0.6, -0.05), exitCF = CFrame.lookAt(pos + V(fx, 0, fz) * 3.2, pos + V(fx, 0, fz) * 6), occupant = nil }
end

local function lightFixture(f, L, lt, rng)
	local p = Grid.toWorld(lt.x, lt.y, H - 0.2)
	local dead = rng:NextNumber() < (0.06 + L.twist * 0.35)
	local col = L.twist > 0.7 and rgb(255, 210, 170) or rgb(245, 245, 235)
	local part = P(f, V(4.6, 0.3, 1.1), CF(p), dead and rgb(60, 60, 60) or col, dead and MAT.SmoothPlastic or MAT.Neon, { nc = true, ns = true, name = "Light", room = lt.room })
	P(f, V(5.0, 0.15, 1.5), CF(p + V(0, 0.2, 0)), rgb(200, 200, 200), MAT.Metal, { nc = true, room = lt.room })
	if not dead then
		local sl = Instance.new("SurfaceLight")
		sl.Face = Enum.NormalId.Bottom
		sl.Range = 20
		sl.Brightness = 1.25
		sl.Angle = 120
		sl.Color = col
		sl.Shadows = rng:NextNumber() < 0.35
		sl.Parent = part
		if rng:NextNumber() < (0.12 + L.twist * 0.4) then
			part:SetAttribute("Flicker", true)
		end
	end
	return part
end

local function speaker(f, sp)
	local c = Grid.toWorld(sp.x, sp.y, 11.6)
	local back = V(-sp.fx, 0, -sp.fy) * (S / 2 - 0.35)
	local pos = c + back
	local cf = CFrame.lookAt(pos, pos + V(sp.fx, 0, sp.fy))
	local part = P(f, V(1.8, 1.3, 0.6), cf, rgb(60, 58, 56), MAT.SmoothPlastic, { nc = true, name = "Speaker" })
	local grille = MK.canvasOn(part, Enum.NormalId.Front, 1.8, 1.3, { pps = 60 })
	for i = 1, 5 do
		MK.rect(grille, 0.5, i / 6, 0.85, 0.06, rgb(25, 25, 25), { round = 0.5 })
	end
	local face = MK.canvasOn(part, Enum.NormalId.Front, 1.8, 1.3, { pps = 70, light = 0.2, bright = 2 })
	MK.faceSpeaker(face)
	face.gui.Enabled = false
	face.gui.Name = "BcFace"
	return part
end

local function wallDrawing(f, d, name, monster)
	local c = Grid.toWorld(d.x, d.y, 4.6)
	local pos = c + V(0, 0, -d.fy) * (S / 2 - 0.06)
	local cf = CFrame.lookAt(pos, pos + V(0, 0, d.fy))
	local part = P(f, V(4.6, 6.6, 0.05), cf, rgb(0, 0, 0), MAT.SmoothPlastic, { t = 1, nc = true, name = "Drawing" })
	local ctx = MK.canvasOn(part, Enum.NormalId.Front, 4.6, 6.6, { pps = 45 })
	MK.drawFigure(ctx, d.seed, { name = name, monster = monster })
	return part
end
MB.wallDrawing = wallDrawing

local function blackboard(f, r, L, rng)
	local rx0 = r.x0 * S
	local zc = (r.y0 + r.y1 + 1) * S / 2
	local depth = (r.y1 - r.y0 + 1) * S
	local bw = depth * 0.62
	P(f, V(0.3, 5.0, bw + 0.6), CF(rx0 + 0.15, 7.2, zc), rgb(120, 100, 70), MAT.Wood, { room = r.id })
	local board = P(f, V(0.35, 4.4, bw), CF(rx0 + 0.25, 7.2, zc), rgb(36, 66, 52), MAT.SmoothPlastic, { room = r.id })
	local ctx = MK.canvasOn(board, Enum.NormalId.Right, bw, 4.4, { pps = 30 })
	local lines = {
		"제 " .. (L.floor == 1 and "4" or tostring(40 + (L.floor % 9))) .. "교시",
		"국어: 바르게 대답할 것",
		"종이 울리면 자리에 앉을 것",
		"나가지 마",
		"아무도 나가지 마",
		"44교시는 끝나지 않는다",
		"선생님 말씀 잘 들어요",
	}
	MK.label(ctx, 0.5, 0.18, 0.6, 0.2, lines[1], rgb(235, 235, 225), Enum.Font.PermanentMarker)
	MK.label(ctx, 0.45, 0.5, 0.8, 0.16, lines[rng:NextInteger(2, #lines)], rgb(230, 230, 220), Enum.Font.PermanentMarker, rng:NextNumber() * 4 - 2)
	if L.twist > 0.2 then
		MK.label(ctx, 0.55, 0.78, 0.85, 0.16, lines[rng:NextInteger(4, #lines)], rgb(200, 40, 40), Enum.Font.PermanentMarker, rng:NextNumber() * 10 - 5)
	end
	-- 교탁
	P(f, V(2.4, 3.4, 4.0), CF(rx0 + 4.5, 1.7, zc), rgb(130, 96, 60), MAT.Wood, { room = r.id })
end

local function windows(f, r, color)
	-- 바깥벽(지도 가장자리) 창문: 밖은 칠흑
	local z = r.band == 1 and r.y0 * S + 0.06 or (r.y1 + 1) * S - 0.06
	local n = math.max(1, math.floor((r.x1 - r.x0 + 1) / 3))
	local w = (r.x1 - r.x0 + 1) * S / n
	for i = 0, n - 1 do
		local x = r.x0 * S + w * (i + 0.5)
		P(f, V(w - 1.6, 5.2, 0.1), CF(x, 7, z), rgb(8, 10, 18), MAT.Glass, { refl = 0.25, room = r.id, nc = true })
		P(f, V(w - 1.2, 0.3, 0.3), CF(x, 4.3, z), color, MAT.Metal, { room = r.id, nc = true })
		P(f, V(0.2, 5.2, 0.22), CF(x, 7, z), color, MAT.Metal, { room = r.id, nc = true })
	end
end

-- 책상 서랍: 열면 안이 보이고, 열쇠가 든 서랍이면 열쇠가 나온다
local function drawerAt(f, x, z, room, hasKey, info)
	local TweenService = game:GetService("TweenService")
	local gray = rgb(120, 120, 112)
	local parts = {}
	local function part(size, cf, color, mat, o)
		o = o or {}
		o.room = room
		o.nc = true
		local p = P(f, size, cf, color, mat, o)
		table.insert(parts, p)
		return p
	end
	local front = part(V(1.9, 0.8, 0.12), CF(x, 2.45, z - 1.45), gray, MAT.Metal, { name = "DrawerFront" })
	part(V(1.9, 0.08, 2.2), CF(x, 2.1, z - 0.4), gray, MAT.Metal)
	part(V(0.08, 0.6, 2.2), CF(x - 0.95, 2.4, z - 0.4), gray, MAT.Metal)
	part(V(0.08, 0.6, 2.2), CF(x + 0.95, 2.4, z - 0.4), gray, MAT.Metal)
	part(V(0.5, 0.1, 0.1), CF(x, 2.45, z - 1.55), rgb(40, 40, 40), MAT.Metal)
	local key
	if hasKey then
		key = part(V(1.0, 0.16, 0.16), CF(x - 0.1, 2.22, z - 0.7) * CFrame.Angles(0, 0.5, 0), rgb(230, 190, 60), MAT.Metal, { name = "DrawerKey" })
		key.Transparency = 1
		part(V(0.4, 0.4, 0.1), CF(x - 0.55, 2.22, z - 0.5), rgb(230, 190, 60), MAT.Metal, { name = "DrawerKeyHead" }).Transparency = 1
	end
	front.CanQuery = true
	local pr = Instance.new("ProximityPrompt")
	pr.ActionText = "서랍 열기"
	pr.ObjectText = "책상"
	pr.HoldDuration = 0.3
	pr.MaxActivationDistance = 7
	pr.RequiresLineOfSight = false
	pr.Parent = front
	table.insert(info.items, {
		kind = "drawer",
		part = front,
		prompt = pr,
		hasKey = hasKey,
		open = function()
			for _, p in ipairs(parts) do
				TweenService:Create(p, TweenInfo.new(0.6), { CFrame = p.CFrame * CF(0, 0, -1.4) }):Play()
				if string.sub(p.Name, 1, 9) == "DrawerKey" then
					p.Transparency = 0
				end
				if p.Name == "DrawerKey" then
					local pl = Instance.new("PointLight")
					pl.Color = rgb(255, 210, 90)
					pl.Range = 8
					pl.Brightness = 1.5
					pl.Parent = p
				end
			end
		end,
	})
end

local function furnish(f, L, r, rng, info)
	local rx0, rx1 = r.x0 * S, (r.x1 + 1) * S
	local rz0, rz1 = r.y0 * S, (r.y1 + 1) * S
	local cx, cz = (rx0 + rx1) / 2, (rz0 + rz1) / 2
	local outerZ = r.band == 1 and rz0 or rz1
	local inward = r.band == 1 and 1 or -1
	local t = r.type
	if t == "class" then
		blackboard(f, r, L, rng)
		windows(f, r, rgb(170, 170, 170))
		for x = rx0 + 11, rx1 - 9, 6.5 do
			for z = rz0 + 6, rz1 - 6, 6 do
				desk(f, x, z, math.pi / 2 + (rng:NextNumber() - 0.5) * 0.12 * (1 + L.twist * 4), rng, r.id)
			end
		end
		-- 시계 (멈춘 4시 44분)
		local clock = P(f, V(0.2, 2, 2), CF(rx1 - 0.15, 10.5, cz), rgb(240, 240, 235), MAT.SmoothPlastic, { shape = Enum.PartType.Cylinder, room = r.id, nc = true })
		local cc = MK.canvasOn(clock, Enum.NormalId.Left, 2, 2, { pps = 40 })
		MK.label(cc, 0.5, 0.5, 0.8, 0.4, "4:44", rgb(20, 20, 20), Enum.Font.GothamBold)
	elseif t == "wc" then
		-- 세면대 (거울 앞)
		for x = rx0 + 6, rx1 - 6, 5 do
			P(f, V(4, 3.0, 2.4), CF(x, 1.5, rz0 + 1.2), rgb(220, 222, 220), MAT.SmoothPlastic, { room = r.id })
			P(f, V(2.6, 0.4, 1.6), CF(x, 3.1, rz0 + 1.3), rgb(245, 245, 245), MAT.SmoothPlastic, { room = r.id })
			P(f, V(0.25, 0.9, 0.25), CF(x, 3.6, rz0 + 0.45), rgb(190, 190, 195), MAT.Metal, { room = r.id, nc = true })
		end
		-- 변기 칸: 동쪽 벽을 따라 한 줄로, 칸 문은 서쪽(방 안쪽)을 향한다.
		-- 거울 쪽 6칸과 입구 쪽 8칸은 비워서 문과 세면대로 가는 길을 막지 않는다.
		local depth = 7 -- 칸 깊이 (x 방향)
		local cw = 5.5 -- 칸 폭 (z 방향)
		local za = math.min(rz0, rz1) + (r.band == 1 and 7 or 9)
		local zb = math.max(rz0, rz1) - (r.band == 1 and 9 or 7)
		local nst = math.max(1, math.floor((zb - za) / cw))
		local z0s = (za + zb) / 2 - nst * cw / 2
		local xw = rx1 - depth -- 칸 앞면 x
		local wallC, doorC = rgb(130, 150, 160), rgb(120, 140, 150)
		for i = 0, nst do
			local z = z0s + i * cw
			P(f, V(depth, 7.5, 0.25), CF(rx1 - depth / 2, 3.75, z), wallC, MAT.SmoothPlastic, { room = r.id })
		end
		-- 칸 앞면 위쪽 가로대 (문 위)
		P(f, V(0.25, 0.4, nst * cw), CF(xw, 7.3, z0s + nst * cw / 2), wallC, MAT.SmoothPlastic, { room = r.id, nc = true })
		for i = 0, nst - 1 do
			local zc = z0s + (i + 0.5) * cw
			-- 변기 (동쪽 벽에 붙음)
			P(f, V(2.2, 1.6, 1.6), CF(rx1 - 1.3, 0.8, zc), rgb(240, 240, 240), MAT.SmoothPlastic, { room = r.id })
			P(f, V(0.8, 2.6, 1.8), CF(rx1 - 0.4, 2.2, zc), rgb(235, 235, 235), MAT.SmoothPlastic, { room = r.id, nc = true })
			-- 칸 문: 앞면 경첩에서 안쪽으로 조금 열림
			local open = 0.3 + rng:NextNumber() * 1.0
			local hinge = CF(xw, 3.5, zc - cw / 2 + 0.15)
			P(f, V(0.2, 6.4, cw - 0.4), hinge * CFrame.Angles(0, open, 0) * CF(0, 0, (cw - 0.4) / 2), doorC, MAT.SmoothPlastic, { room = r.id, nc = true })
		end
	elseif t == "gym" then
		for _, side in ipairs({ -1, 1 }) do
			local x = side == -1 and rx0 + 0.5 or rx1 - 0.5
			P(f, V(0.3, 3.6, 5.4), CF(x - side * 1.5, 10.5, cz), rgb(240, 240, 240), MAT.SmoothPlastic, { room = r.id, nc = true })
			P(f, V(1.6, 0.2, 0.2), CF(x - side * 2.4, 9.2, cz), rgb(210, 80, 30), MAT.Metal, { room = r.id, nc = true })
			P(f, V(0.4, 0.2, 0.2), CF(x - side * 1.0, 10.5, cz), rgb(90, 90, 90), MAT.Metal, { room = r.id, nc = true })
		end
		-- 코트 라인
		P(f, V(rx1 - rx0 - 4, 0.02, 0.25), CF(cx, 0.01, rz0 + 2), rgb(240, 240, 240), MAT.SmoothPlastic, { room = r.id, nc = true, ns = true })
		P(f, V(rx1 - rx0 - 4, 0.02, 0.25), CF(cx, 0.01, rz1 - 2), rgb(240, 240, 240), MAT.SmoothPlastic, { room = r.id, nc = true, ns = true })
		P(f, V(0.25, 0.02, rz1 - rz0 - 4), CF(cx, 0.01, cz), rgb(240, 240, 240), MAT.SmoothPlastic, { room = r.id, nc = true, ns = true })
		P(f, V(0.25, 0.02, 9), CF(cx, 0.01, cz), rgb(200, 40, 40), MAT.SmoothPlastic, { room = r.id, nc = true, ns = true, shape = Enum.PartType.Block })
		-- 공 바구니, 매트, 분실물 상자
		P(f, V(3, 3, 2), CF(rx0 + 4, 1.5, outerZ + inward * 2.5), rgb(80, 80, 85), MAT.DiamondPlate, { room = r.id })
		for k = 1, 5 do
			P(f, V(1, 1, 1), CF(rx0 + 3 + k * 0.4, 3.4, outerZ + inward * (2 + (k % 2) * 0.8)), rgb(200, 120, 40), MAT.SmoothPlastic, { room = r.id, nc = true, shape = Enum.PartType.Ball })
		end
		P(f, V(8, 0.8, 4), CF(cx + 6, 0.4, outerZ + inward * 3), rgb(40, 70, 140), MAT.Fabric, { room = r.id })
		P(f, V(3, 1.6, 2), CF(rx0 + 4, 0.8, outerZ + inward * 6), rgb(150, 110, 60), MAT.Cardboard, { room = r.id })
	elseif t == "sci" then
		windows(f, r, rgb(170, 170, 170))
		for x = rx0 + 7, rx1 - 7, 9 do
			for z = rz0 + 8, rz1 - 8, 10 do
				P(f, V(7, 0.4, 4), CF(x, 3.2, z), rgb(25, 25, 28), MAT.SmoothPlastic, { room = r.id })
				P(f, V(6.6, 3.0, 3.6), CF(x, 1.5, z), rgb(200, 200, 196), MAT.SmoothPlastic, { room = r.id })
				for k = 1, 3 do
					local fl = P(f, V(1.4, 0.6, 0.6), CF(x - 2 + k * 1.1, 3.9, z + (rng:NextNumber() - 0.5)) * CFrame.Angles(0, 0, math.pi / 2), rgb(180, 230, 210), MAT.Glass, { room = r.id, nc = true, t = 0.4, shape = Enum.PartType.Cylinder })
					fl.Size = V(1.2 + rng:NextNumber(), 0.6, 0.6)
				end
			end
		end
		-- 골격 표본
		local sx, sz = rx1 - 2.5, outerZ + inward * 2.5
		local bone = rgb(230, 225, 205)
		P(f, V(0.2, 6.5, 0.2), CF(sx, 3.25, sz), rgb(60, 60, 60), MAT.Metal, { room = r.id, nc = true })
		P(f, V(1.0, 1.2, 1.0), CF(sx, 7.3, sz), bone, MAT.SmoothPlastic, { room = r.id, nc = true, shape = Enum.PartType.Ball })
		for k = 1, 6 do
			P(f, V(1.4 - k * 0.08, 0.12, 0.6), CF(sx, 6.4 - k * 0.3, sz), bone, MAT.SmoothPlastic, { room = r.id, nc = true })
		end
		P(f, V(0.15, 2.4, 0.15), CF(sx - 0.8, 5.3, sz) * CFrame.Angles(0, 0, 0.2), bone, MAT.SmoothPlastic, { room = r.id, nc = true })
		P(f, V(0.15, 2.4, 0.15), CF(sx + 0.8, 5.3, sz) * CFrame.Angles(0, 0, -0.2), bone, MAT.SmoothPlastic, { room = r.id, nc = true })
		P(f, V(0.18, 3, 0.18), CF(sx - 0.35, 2.6, sz), bone, MAT.SmoothPlastic, { room = r.id, nc = true })
		P(f, V(0.18, 3, 0.18), CF(sx + 0.35, 2.6, sz), bone, MAT.SmoothPlastic, { room = r.id, nc = true })
		-- 약품장
		P(f, V(6, 8, 1.6), CF(rx0 + 4, 4, outerZ + inward * 0.85), rgb(120, 100, 70), MAT.Wood, { room = r.id })
		for k = 1, 8 do
			P(f, V(0.6, 1.0, 0.6), CF(rx0 + 1.8 + (k % 4) * 1.4, 2.5 + math.floor(k / 4.01) * 2.5, outerZ + inward * 1.6), Color3.fromHSV(rng:NextNumber(), 0.5, 0.6), MAT.Glass, { room = r.id, nc = true, t = 0.3 })
		end
	elseif t == "nurse" then
		local nb = math.max(1, math.floor((rx1 - rx0 - 4) / 7))
		for k = 0, nb - 1 do
			local x = rx0 + 4 + k * 7
			local z = outerZ + inward * 4.5
			P(f, V(3.4, 1.6, 7), CF(x, 0.8, z), rgb(200, 200, 205), MAT.Metal, { room = r.id })
			P(f, V(3.2, 0.6, 6.8), CF(x, 1.9, z), rgb(240, 240, 238), MAT.Fabric, { room = r.id })
			P(f, V(2.4, 0.5, 1.2), CF(x, 2.4, z - inward * 2.6), rgb(250, 250, 250), MAT.Fabric, { room = r.id, nc = true })
			if rng:NextNumber() < 0.6 then
				P(f, V(1.2, 0.05, 1.5), CF(x + 0.4, 2.23, z + inward * 0.5), rgb(120, 10, 12), MAT.SmoothPlastic, { room = r.id, nc = true })
			end
			-- 커튼
			P(f, V(0.12, 8.5, 7.5), CF(x + 2.6, 5.2, z), rgb(170, 205, 190), MAT.Fabric, { room = r.id, nc = true })
		end
		P(f, V(4, 7, 1.4), CF(rx1 - 3, 3.5, outerZ + inward * 0.8), rgb(235, 235, 235), MAT.SmoothPlastic, { room = r.id })
		P(f, V(3.6, 5.5, 0.1), CF(rx1 - 3, 4.2, outerZ + inward * 1.52), rgb(200, 230, 235), MAT.Glass, { room = r.id, t = 0.5, nc = true })
	elseif t == "bcast" then
		P(f, V(rx1 - rx0 - 3, 3, 3), CF(cx, 1.5, outerZ + inward * 2), rgb(50, 50, 55), MAT.SmoothPlastic, { room = r.id })
		for k = 1, 12 do
			P(f, V(0.3, 0.12, 0.3), CF(rx0 + 2 + k * 1.1, 3.06, outerZ + inward * (1.5 + (k % 3) * 0.5)), k % 4 == 0 and rgb(255, 40, 40) or rgb(80, 255, 120), MAT.Neon, { room = r.id, nc = true, ns = true })
		end
		P(f, V(0.15, 4.6, 0.15), CF(cx, 2.3, outerZ + inward * 4.5), rgb(30, 30, 30), MAT.Metal, { room = r.id, nc = true })
		P(f, V(0.5, 0.9, 0.5), CF(cx, 4.9, outerZ + inward * 4.2) * CFrame.Angles(0.4, 0, 0), rgb(40, 40, 40), MAT.Metal, { room = r.id, nc = true })
		local onair = P(f, V(3.6, 1.2, 0.2), CF(cx, 11, outerZ + inward * 0.15), rgb(220, 20, 20), MAT.Neon, { room = r.id, nc = true, ns = true, name = "OnAir" })
		local oc = MK.canvasOn(onair, r.band == 1 and Enum.NormalId.Back or Enum.NormalId.Front, 3.6, 1.2, { pps = 40, light = 0 })
		MK.label(oc, 0.5, 0.5, 0.9, 0.8, "ON AIR", rgb(255, 255, 255), Enum.Font.GothamBlack)
	elseif t == "office" then
		local desks = {}
		for x = rx0 + 5, rx1 - 5, 6 do
			for z = rz0 + 6, rz1 - 6, 7 do
				table.insert(desks, { x = x, z = z })
				P(f, V(4.2, 0.25, 3), CF(x, 3, z), rgb(150, 150, 140), MAT.SmoothPlastic, { room = r.id })
				P(f, V(4, 2.9, 0.2), CF(x, 1.45, z + 1.3), rgb(110, 110, 104), MAT.Metal, { room = r.id })
				P(f, V(1.8, 1.3, 0.2), CF(x, 3.9, z - 0.6), rgb(20, 20, 22), MAT.SmoothPlastic, { room = r.id, nc = true })
				for k = 1, 3 do
					P(f, V(1.0, 0.05, 1.3), CF(x + (rng:NextNumber() - 0.5) * 3, 3.15 + k * 0.05, z + 0.5) * CFrame.Angles(0, rng:NextNumber(), 0), rgb(235, 235, 228), MAT.SmoothPlastic, { room = r.id, nc = true })
				end
			end
		end
		-- 서랍이 열리는 책상 (3개 중 하나에만 열쇠)
		if L.needKey and #desks > 0 then
			for i = #desks, 2, -1 do
				local j = rng:NextInteger(1, i)
				desks[i], desks[j] = desks[j], desks[i]
			end
			local n = math.min(3, #desks)
			local keyAt = rng:NextInteger(1, n)
			for i = 1, n do
				drawerAt(f, desks[i].x, desks[i].z, r.id, i == keyAt, info)
			end
		end
		windows(f, r, rgb(160, 160, 160))
	elseif t == "storage" then
		for k = 1, 10 do
			local x = rx0 + 2 + rng:NextNumber() * (rx1 - rx0 - 4)
			local z = rz0 + 2 + rng:NextNumber() * (rz1 - rz0 - 4)
			local s = 1.5 + rng:NextNumber() * 1.5
			P(f, V(s, s, s), CF(x, s / 2, z) * CFrame.Angles(0, rng:NextNumber() * 3, 0), rgb(160, 120, 70), MAT.Cardboard, { room = r.id })
		end
	elseif t == "art" then
		windows(f, r, rgb(170, 170, 170))
		for x = rx0 + 5, rx1 - 4, 6 do
			for z = rz0 + 6, rz1 - 6, 8 do
				local cf = CF(x, 0, z) * CFrame.Angles(0, -math.pi / 2 + (rng:NextNumber() - 0.5) * 0.6, 0)
				P(f, V(0.2, 5.5, 0.2), cf * CF(0, 2.75, 0.6) * CFrame.Angles(0.2, 0, 0), rgb(120, 90, 60), MAT.Wood, { room = r.id, nc = true })
				local cv = P(f, V(3, 3.8, 0.12), cf * CF(0, 4.3, 0.3) * CFrame.Angles(0.15, 0, 0), rgb(240, 236, 226), MAT.Fabric, { room = r.id, nc = true })
				local ctx = MK.canvasOn(cv, Enum.NormalId.Front, 3, 3.8, { pps = 40 })
				MK.drawFigure(ctx, rng:NextInteger(1, 99999), { monster = rng:NextNumber() < 0.5 })
			end
		end
	end
	-- 깊은 층: 피 자국
	if L.twist > 0.15 and rng:NextNumber() < 0.35 + L.twist * 0.5 then
		for _ = 1, rng:NextInteger(1, 3) do
			local x = rx0 + 2 + rng:NextNumber() * (rx1 - rx0 - 4)
			local z = rz0 + 2 + rng:NextNumber() * (rz1 - rz0 - 4)
			local s = 1.5 + rng:NextNumber() * 3
			P(f, V(s, 0.04, s * (0.5 + rng:NextNumber())), CF(x, 0.02, z) * CFrame.Angles(0, rng:NextNumber() * 3, 0), rgb(70, 6, 8), MAT.SmoothPlastic, { room = r.id, nc = true, ns = true })
		end
	end
end

-- 방 이름표 (복도 쪽 문 위, 벽에서 수직으로 튀어나온 표지판)
local function nameplate(f, r, d)
	local row = d.y
	local face = r.band == 1 and (row + 1) * S or row * S
	local dir = r.band == 1 and 1 or -1
	local pos = V((d.x + 0.5) * S + 3.2, 10.2, face + dir * 1.4)
	local part = P(f, V(0.2, 1.1, 2.6), CF(pos), rgb(235, 235, 228), MAT.SmoothPlastic, { nc = true, name = "Plate" })
	for _, nf in ipairs({ Enum.NormalId.Left, Enum.NormalId.Right }) do
		local ctx = MK.canvasOn(part, nf, 2.6, 1.1, { pps = 50 })
		MK.label(ctx, 0.5, 0.5, 0.9, 0.8, r.name or Grid.ROOM_NAMES[r.type] or "", rgb(30, 30, 30), Enum.Font.GothamBold)
	end
end

function MB.build(L, parent)
	local rng = Random.new(L.seed * 17 + L.floor * 101)
	local f = Instance.new("Folder")
	f.Name = "Map"
	local info = { folder = f, lockers = {}, items = {}, speakers = {}, lights = {} }
	local W, Hh = L.W, L.H
	local WALLC = wallColor(L)

	-- 바닥
	for _, r in ipairs(L.rooms) do
		local th = themeOf(L, r)
		local x0, x1 = r.x0 * S, (r.x1 + 1) * S
		local z0, z1 = r.y0 * S, (r.y1 + 1) * S
		if r.type == "stair" then
			-- 뒤쪽 4칸은 내려가는 계단 구덩이
			local pitZ = (r.y1 - 3) * S
			B(f, x0, -1, z0, x1, 0, pitZ, th.floor, th.fmat, { room = r.id })
			local steps = 12
			for k = 0, steps - 1 do
				local zz = pitZ + k * (4 * S / steps)
				B(f, x0 + 1, -1.4 * (k + 1) - 1, zz, x1 - 1, -1.4 * (k + 1), zz + 4 * S / steps + 0.4, rgb(90, 88, 84), MAT.Concrete, { room = r.id })
			end
			B(f, x0 - 1, -30, pitZ, x0 + 1, 0, z1, rgb(60, 58, 55), MAT.Concrete)
			B(f, x1 - 1, -30, pitZ, x1 + 1, 0, z1, rgb(60, 58, 55), MAT.Concrete)
			B(f, x0, -30, z1 - 0.5, x1, 0, z1 + 1, rgb(60, 58, 55), MAT.Concrete)
			B(f, x0, -31, pitZ, x1, -30, z1, rgb(10, 10, 10), MAT.SmoothPlastic)
			-- 난간
			B(f, x0 + 0.5, 0, pitZ - 0.1, x0 + 0.8, 3.4, pitZ + 0.2, rgb(150, 150, 150), MAT.Metal)
			B(f, x1 - 0.8, 0, pitZ - 0.1, x1 - 0.5, 3.4, pitZ + 0.2, rgb(150, 150, 150), MAT.Metal)
			info.pitZ = pitZ
			local sign = P(f, V(3.2, 1.4, 0.2), CF((x0 + x1) / 2, 6, pitZ + 0.2), rgb(30, 120, 60), MAT.Neon, { nc = true, ns = true, name = "Down" })
			local sc = MK.canvasOn(sign, Enum.NormalId.Front, 3.2, 1.4, { pps = 40, light = 0 })
			MK.label(sc, 0.5, 0.5, 0.95, 0.85, "↓ " .. Config.floorLabel(L.floor + 1), rgb(255, 255, 255), Enum.Font.GothamBlack)
			local pr = Instance.new("ProximityPrompt")
			pr.ActionText = "아래층으로 내려가기"
			pr.ObjectText = Config.floorLabel(L.floor + 1)
			pr.HoldDuration = 0.5
			pr.MaxActivationDistance = 10
			pr.RequiresLineOfSight = false
			pr.Enabled = false
			pr.Parent = sign
			info.downPrompt = pr
		else
			B(f, x0, -1, z0, x1, 0, z1, th.floor, th.fmat, { room = r.id })
		end
		for _, d in ipairs(r.doors) do
			B(f, d.x * S, -1, d.y * S, (d.x + 1) * S, 0, (d.y + 1) * S, th.floor, th.fmat, { room = r.id })
		end
	end
	-- 갈림길 미로 바닥 (복도와 같은 재질)
	if L.annex and #L.annex > 0 then
		local hallR = L.rooms[L.hallId]
		local th = themeOf(L, hallR)
		for _, c in ipairs(L.annex) do
			B(f, c.x * S, -1, c.y * S, (c.x + 1) * S, 0, (c.y + 1) * S, th.floor, th.fmat, { room = L.hallId })
		end
	end
	-- 천장 (한 장)
	local ceilC = lerpC(rgb(206, 206, 200), rgb(150, 140, 100), L.twist)
	B(f, 0, H, 0, W * S, H + 1, Hh * S, ceilC, MAT.Plaster, { ns = false })

	-- 벽 (탐욕적 사각형 병합)
	local used = {}
	local mirror = L.mirror
	local function isWall(x, y)
		if x < 0 or y < 0 or x >= W or y >= Hh then
			return false
		end
		if mirror and y == 0 and x >= mirror.x0 and x <= mirror.x1 then
			return false
		end
		return L.tiles[y * W + x + 1] == Grid.WALL
	end
	for y = 0, Hh - 1 do
		for x = 0, W - 1 do
			local k = y * W + x
			if isWall(x, y) and not used[k] then
				local w = 1
				while isWall(x + w, y) and not used[y * W + x + w] do
					w += 1
				end
				local h = 1
				local ok = true
				while ok do
					for xx = x, x + w - 1 do
						if not isWall(xx, y + h) or used[(y + h) * W + xx] then
							ok = false
							break
						end
					end
					if ok then
						h += 1
					end
				end
				for yy = y, y + h - 1 do
					for xx = x, x + w - 1 do
						used[yy * W + xx] = true
					end
				end
				B(f, x * S, 0, y * S, (x + w) * S, H, (y + h) * S, WALLC, MAT.Plaster)
			end
		end
	end

	-- 화장실 거울벽 (얇은 벽 + 거울. 거울 뒤로 반사된 화장실이 보인다)
	if mirror then
		local r = L.rooms[mirror.room]
		local x0, x1 = mirror.x0 * S, (mirror.x1 + 1) * S
		local zf = S
		local wc = rgb(205, 214, 216)
		B(f, x0, 0, zf - 0.5, x1, 3.6, zf, wc, MAT.CeramicTiles, { name = "MirrorWall" })
		B(f, x0, 10.2, zf - 0.5, x1, H, zf, wc, MAT.CeramicTiles, { name = "MirrorWall" })
		B(f, x0, 3.6, zf - 0.5, x0 + S, 10.2, zf, wc, MAT.CeramicTiles, { name = "MirrorWall" })
		B(f, x1 - S, 3.6, zf - 0.5, x1, 10.2, zf, wc, MAT.CeramicTiles, { name = "MirrorWall" })
		local glass = B(f, x0 + S, 3.6, zf - 0.12, x1 - S, 10.2, zf - 0.02, rgb(200, 215, 220), MAT.Glass, { name = "Mirror", t = 0.86, refl = 0.08 })
		B(f, x0 + S - 0.2, 3.4, zf - 0.05, x1 - S + 0.2, 3.6, zf + 0.15, rgb(170, 170, 175), MAT.Metal, { nc = true })
		B(f, x0 + S - 0.2, 10.2, zf - 0.05, x1 - S + 0.2, 10.4, zf + 0.15, rgb(170, 170, 175), MAT.Metal, { nc = true })
		-- 거울 뒤는 아무것도 없는 공간: 막아 두는 투명 벽
		B(f, x0, 0, zf - 0.6, x1, H, zf - 0.5, rgb(0, 0, 0), MAT.SmoothPlastic, { t = 1 })
		info.mirrorPart = glass
		info.mirrorZ = zf
		info.mirrorX0 = x0 + S
		info.mirrorX1 = x1 - S
		info.mirrorRoom = r.id
	end

	-- 걸레받이/벽 하단 색 (방마다 다름)
	local dirs = { { 0, -1 }, { 0, 1 }, { -1, 0 }, { 1, 0 } }
	for di, d in ipairs(dirs) do
		local dx, dy = d[1], d[2]
		local horizontal = dx == 0
		local outer = horizontal and Hh or W
		local inner = horizontal and W or Hh
		for a = 0, outer - 1 do
			local b = 0
			while b < inner do
				local x, y = horizontal and b or a, horizontal and a or b
				local t = L.tiles[y * W + x + 1]
				local nb = Grid.tile(L, x + dx, y + dy)
				local rid = L.roomOf[y * W + x + 1]
				if t ~= Grid.WALL and nb == Grid.WALL and rid > 0 and t ~= Grid.DOOR and t ~= Grid.LOCKED then
					local e = b
					while e + 1 < inner do
						local x2, y2 = horizontal and e + 1 or a, horizontal and a or e + 1
						local t2 = L.tiles[y2 * W + x2 + 1]
						if t2 ~= Grid.WALL and t2 ~= Grid.DOOR and t2 ~= Grid.LOCKED and Grid.tile(L, x2 + dx, y2 + dy) == Grid.WALL and L.roomOf[y2 * W + x2 + 1] == rid then
							e += 1
						else
							break
						end
					end
					local r = L.rooms[rid]
					local th = themeOf(L, r)
					local hh = (r.type == "wc") and 3.3 or 4.2
					if horizontal then
						local zf = dy == -1 and y * S or (y + 1) * S
						B(f, b * S, 0, zf - dy * 0.0, (e + 1) * S, hh, zf - dy * 0.2, th.wains, th.wmat, { room = rid, nc = true })
						B(f, b * S, hh, zf, (e + 1) * S, hh + 0.3, zf - dy * 0.32, th.wains:Lerp(rgb(0, 0, 0), 0.3), MAT.Wood, { room = rid, nc = true })
					else
						local xf = dx == -1 and x * S or (x + 1) * S
						B(f, xf, 0, b * S, xf - dx * 0.2, hh, (e + 1) * S, th.wains, th.wmat, { room = rid, nc = true })
						B(f, xf, hh, b * S, xf - dx * 0.32, hh + 0.3, (e + 1) * S, th.wains:Lerp(rgb(0, 0, 0), 0.3), MAT.Wood, { room = rid, nc = true })
					end
					b = e + 1
				else
					b += 1
				end
			end
		end
	end

	-- 문틀, 상인방, 미닫이문
	for _, r in ipairs(L.rooms) do
		for _, d in ipairs(r.doors) do
			local x0, x1 = d.x * S, (d.x + 1) * S
			local z0, z1 = d.y * S, (d.y + 1) * S
			if not r.open then
				B(f, x0, 9, z0, x1, H, z1, WALLC, MAT.Plaster)
				B(f, x0, 0, z0, x0 + 1, 9, z1, WALLC, MAT.Plaster)
				B(f, x1 - 1, 0, z0, x1, 9, z1, WALLC, MAT.Plaster)
				local fc = rgb(110, 84, 60)
				B(f, x0 + 0.8, 0, z0 - 0.1, x0 + 1.1, 9.2, z1 + 0.1, fc, MAT.Wood, { nc = true })
				B(f, x1 - 1.1, 0, z0 - 0.1, x1 - 0.8, 9.2, z1 + 0.1, fc, MAT.Wood, { nc = true })
				B(f, x0 + 0.8, 8.9, z0 - 0.1, x1 - 0.8, 9.2, z1 + 0.1, fc, MAT.Wood, { nc = true })
				if L.tiles[d.y * W + d.x + 1] == Grid.LOCKED then
					local door = B(f, x0 + 1, 0, z0 + 2.6, x1 - 1, 9, z0 + 3.4, rgb(140, 18, 18), MAT.Wood, { name = "StairDoor", query = true })
					local pr = Instance.new("ProximityPrompt")
					pr.ActionText = "열쇠로 열기"
					pr.ObjectText = r.type == "exit" and "정문" or "계단 문"
					pr.HoldDuration = 0.6
					pr.MaxActivationDistance = 9
					pr.RequiresLineOfSight = false
					pr.Parent = door
					info.stairDoor = door
					info.stairPrompt = pr
					local sg = P(f, V(4, 1.2, 0.2), CF((x0 + x1) / 2, 10.3, r.band == 1 and z1 + 0.15 or z0 - 0.15), rgb(20, 140, 60), MAT.Neon, { nc = true, ns = true })
					local c = MK.canvasOn(sg, r.band == 1 and Enum.NormalId.Back or Enum.NormalId.Front, 4, 1.2, { pps = 40, light = 0 })
					MK.label(c, 0.5, 0.5, 0.95, 0.85, r.type == "exit" and "비상구 · 정문" or "비상계단 ↓", rgb(255, 255, 255), Enum.Font.GothamBlack)
				else
					-- 반쯤 열린 미닫이문 (복도 쪽 벽면)
					local zc = r.band == 1 and z1 + 0.2 or z0 - 0.2
					local dc = rgb(150, 116, 80)
					B(f, x1 - 0.2, 0.1, zc - 0.15, x1 + 3.6, 8.8, zc + 0.15, dc, MAT.Wood, { nc = true })
					B(f, x1 + 0.4, 4.8, zc - 0.2, x1 + 3.0, 7.8, zc + 0.2, rgb(30, 36, 40), MAT.Glass, { nc = true, t = 0.3 })
				end
				nameplate(f, r, d)
			end
		end
	end

	-- 가구
	for _, r in ipairs(L.rooms) do
		if r.band ~= 0 and not r.spur then
			furnish(f, L, r, rng, info)
		end
	end

	-- 출구 (100층)
	for _, r in ipairs(L.rooms) do
		if r.type == "exit" then
			local x0, x1 = r.x0 * S, (r.x1 + 1) * S
			local z1 = (r.y1 + 1) * S
			local door = B(f, x0 + 3, 0, z1 - 0.6, x1 - 3, 10, z1 - 0.2, rgb(230, 230, 220), MAT.Neon, { name = "ExitDoor" })
			local pl = Instance.new("PointLight")
			pl.Range = 30
			pl.Brightness = 3
			pl.Color = rgb(255, 250, 230)
			pl.Parent = door
			local pr = Instance.new("ProximityPrompt")
			pr.ActionText = "탈출하기"
			pr.ObjectText = "정문"
			pr.HoldDuration = 1
			pr.MaxActivationDistance = 12
			pr.RequiresLineOfSight = false
			pr.Enabled = false
			pr.Parent = door
			info.exitPrompt = pr
		end
	end

	-- 사물함
	for i, l in ipairs(L.lockers) do
		local lk = locker(f, l, L.roomOf[l.y * W + l.x + 1])
		lk.model:SetAttribute("Index", i)
		table.insert(info.lockers, lk)
	end
	-- 조명
	for _, lt in ipairs(L.lights) do
		table.insert(info.lights, lightFixture(f, L, lt, rng))
	end
	-- 스피커
	for _, sp in ipairs(L.speakers) do
		table.insert(info.speakers, speaker(f, sp))
	end
	-- 벽 그림
	for _, d in ipairs(L.drawings) do
		wallDrawing(f, d, nil, rng:NextNumber() < 0.5)
	end
	-- 복도 서쪽 끝 벽: 층 번호와 교칙 게시판
	do
		local zc = (L.cy0 + L.cy1 + 1) * S / 2
		local board = P(f, V(0.2, 5.6, 9.5), CF(S + 0.12, 5.4, zc), rgb(150, 110, 70), MAT.Wood, { nc = true, name = "RuleBoard" })
		local ctx = MK.canvasOn(board, Enum.NormalId.Right, 9.5, 5.6, { pps = 40 })
		MK.rect(ctx, 0.5, 0.5, 0.94, 0.92, rgb(240, 236, 222), {})
		MK.label(ctx, 0.5, 0.1, 0.9, 0.13, "[ " .. Config.floorLabel(L.floor) .. " 교칙 ]", rgb(150, 20, 20), Enum.Font.GothamBlack)
		for i, rule in ipairs(L.rules) do
			local R = Config.RULES[rule]
			MK.label(ctx, 0.5, 0.12 + i * 0.095, 0.88, 0.08, "제" .. i .. "조 " .. R.title, rgb(30, 30, 30), Enum.Font.GothamBold)
		end
		local num = P(f, V(0.2, 3.0, 12), CF(S + 0.12, 10.9, zc), rgb(0, 0, 0), MAT.SmoothPlastic, { t = 1, nc = true })
		local nc = MK.canvasOn(num, Enum.NormalId.Right, 12, 3, { pps = 30 })
		MK.label(nc, 0.5, 0.5, 0.95, 0.9, Config.floorLabel(L.floor), L.twist > 0.3 and rgb(150, 20, 20) or rgb(40, 40, 40), Enum.Font.GothamBlack)
	end
	-- 아이템
	for _, it in ipairs(L.items) do
		local pos = Grid.toWorld(it.x, it.y, 0)
		local part
		local pr = Instance.new("ProximityPrompt")
		pr.HoldDuration = 0.25
		pr.MaxActivationDistance = 8
		pr.RequiresLineOfSight = false
		if it.kind == "pe" then
			part = P(f, V(2, 0.6, 1.6), CF(pos + V(0, 0.3, 0)), rgb(40, 80, 170), MAT.Fabric, { nc = true, name = "PE" })
			P(part, V(2, 0.1, 0.3), CF(pos + V(0, 0.62, 0.4)), rgb(240, 240, 240), MAT.Fabric, { nc = true })
			pr.ActionText = "체육복 입기"
			pr.ObjectText = "체육복"
		else
			part = P(f, V(1.2, 0.3, 0.8), CF(pos + V(0, 0.15, 0)), rgb(245, 245, 240), MAT.SmoothPlastic, { nc = true, name = "Band" })
			P(part, V(0.6, 0.05, 0.18), CF(pos + V(0, 0.32, 0)), rgb(200, 20, 20), MAT.SmoothPlastic, { nc = true })
			P(part, V(0.18, 0.05, 0.6), CF(pos + V(0, 0.32, 0)), rgb(200, 20, 20), MAT.SmoothPlastic, { nc = true })
			pr.ActionText = "밴드 줍기"
			pr.ObjectText = "밴드"
		end
		part.CanQuery = true
		pr.Parent = part
		table.insert(info.items, { kind = it.kind, part = part, prompt = pr })
	end

	-- 바깥으로 떨어지지 않도록
	B(f, -20, -40, -20, W * S + 20, -39, Hh * S + 20, rgb(0, 0, 0), MAT.SmoothPlastic, { t = 1 })
	f.Parent = parent
	return info
end

return MB
