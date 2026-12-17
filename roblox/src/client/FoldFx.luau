--!nonstrict
-- 데칼코마니: 거대한 손이 벽(스케치북 한 장)을 붙잡고 복도 위로 접어 내린다.
local RS = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Debris = game:GetService("Debris")

local Shared = RS:WaitForChild("Shared")
local Config = require(Shared.Config)
local MK = require(Shared.ModelKit)

local H = Config.WALL_H

local FX = {}
local active = {}

local function ease(u)
	u = math.clamp(u, 0, 1)
	return u * u * (3 - 2 * u)
end

function FX.start(fd, wallColor)
	local len = fd.x1 - fd.x0
	local xc = (fd.x0 + fd.x1) / 2
	local ph = H - 0.6
	local folder = Instance.new("Folder")
	folder.Name = "Fold"
	folder.Parent = workspace
	local page = Instance.new("Part")
	page.Anchored = true
	page.CanCollide = false
	page.CanQuery = false
	page.CanTouch = false
	page.Size = Vector3.new(len, ph, 0.5)
	page.Material = Enum.Material.Plaster
	page.Color = wallColor or Color3.fromRGB(224, 220, 208)
	page.Parent = folder
	-- 복도를 바라보는 면에 낙서가 번져 간다
	local faceId = fd.dir == 1 and Enum.NormalId.Back or Enum.NormalId.Front
	local ctx = MK.canvasOn(page, faceId, len, ph, { pps = 18 })
	local layers = {}
	for i = 1, 4 do
		local sub = Instance.new("Frame")
		sub.BackgroundTransparency = 1
		sub.Size = UDim2.fromScale(0.3, 0.85)
		sub.AnchorPoint = Vector2.new(0.5, 0.5)
		sub.Position = UDim2.fromScale(0.14 + (i - 1) * 0.24, 0.55)
		sub.Parent = ctx.gui
		local sctx = { gui = sub, W = ctx.W * 0.3, H = ctx.H * 0.85 }
		MK.drawFigure(sctx, math.random(1, 99999), { monster = true })
		for _, c in ipairs(sub:GetChildren()) do
			if c:IsA("GuiObject") then
				c.Visible = false
				table.insert(layers, c)
			end
		end
	end
	-- 섞어서 무작위 순서로 그려지게
	for i = #layers, 2, -1 do
		local j = math.random(1, i)
		layers[i], layers[j] = layers[j], layers[i]
	end
	local hand = MK.build("hand")
	hand.model.Parent = folder
	local e = { fd = fd, folder = folder, page = page, hand = hand, layers = layers, shown = 0, len = len, xc = xc, ph = ph }
	table.insert(active, e)
	if Config.SOUNDS.paper ~= "" then
		local s = Instance.new("Sound")
		s.SoundId = Config.SOUNDS.paper
		s.Volume = 1.2
		s.Parent = page
		s:Play()
	end
	return e
end

local function step(e, t)
	local fd = e.fd
	local warnEnd = fd.tSlam - 0.9
	local theta = 0
	local handDrop = 0
	if t < warnEnd then
		local u = (t - fd.tStart) / (warnEnd - fd.tStart)
		handDrop = (1 - ease(u * 1.5)) * 16
		local want = math.floor(#e.layers * math.clamp(u * 1.2, 0, 1))
		for i = e.shown + 1, want do
			e.layers[i].Visible = true
		end
		e.shown = math.max(e.shown, want)
		e.hand.curl = 0.25 + ease(u) * 0.45
	elseif t < fd.tSlam then
		theta = ease((t - warnEnd) / 0.9) * (math.pi / 2)
		e.hand.curl = 0.8
	elseif t < fd.tSlam + 1.1 then
		theta = math.pi / 2
		e.hand.curl = 0.9
	else
		local u = (t - fd.tSlam - 1.1) / 1.0
		theta = (1 - ease(u)) * math.pi / 2
		handDrop = ease(u) * 22
		e.hand.curl = 0.3
	end
	local hinge = CFrame.new(e.xc, 0, fd.wallZ)
	local pageCF = hinge * CFrame.Angles(fd.dir * theta, 0, 0) * CFrame.new(0, e.ph / 2, fd.dir * 0.28)
	e.page.CFrame = pageCF
	-- 손: 위쪽 모서리를 복도 쪽에서 움켜쥔다
	local topLocal = CFrame.new(0, e.ph / 2 + 9.0 + handDrop, fd.dir * 3.2)
	local turn = fd.dir == 1 and CFrame.Angles(0, math.pi, 0) or CFrame.new()
	e.hand:step(1 / 60, pageCF * topLocal * turn, 0)
	return t > fd.tSlam + 2.3
end

RunService.RenderStepped:Connect(function()
	if #active == 0 then
		return
	end
	local t = workspace:GetServerTimeNow()
	for i = #active, 1, -1 do
		local e = active[i]
		if step(e, t) then
			e.folder:Destroy()
			table.remove(active, i)
		end
	end
end)

function FX.clear()
	for _, e in ipairs(active) do
		e.folder:Destroy()
	end
	active = {}
end

function FX.active()
	return active
end

local _ = Debris
return FX
