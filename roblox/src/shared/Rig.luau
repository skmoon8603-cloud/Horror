--!nonstrict
-- 간단한 뼈대(본) 시스템: 파트를 본에 붙이고 매 프레임 포즈를 계산해서 한 번에 옮긴다.
local Rig = {}
Rig.__index = Rig

local SMOOTH = Enum.Material.SmoothPlastic

function Rig.new(name)
	local self = setmetatable({}, Rig)
	self.model = Instance.new("Model")
	self.model.Name = name
	self.bones = {}
	self.by = {}
	self.parts = {}
	self.offs = {}
	self.pb = {}
	self._cfs = {}
	self:bone("root", nil, CFrame.new())
	return self
end

function Rig:bone(name, parent, rest)
	local p = nil
	if parent then
		p = self.by[parent]
	elseif #self.bones > 0 then
		p = self.by.root
	end
	local b = { name = name, parent = p, rest = rest or CFrame.new(), pose = CFrame.new(), world = CFrame.new() }
	table.insert(self.bones, b)
	self.by[name] = b
	return b
end

function Rig:attach(boneName, part, off)
	part.Parent = self.model
	table.insert(self.parts, part)
	table.insert(self.offs, off or CFrame.new())
	table.insert(self.pb, self.by[boneName] or self.by.root)
	return part
end

function Rig:pose(name, cf)
	local b = self.by[name]
	if b then
		b.pose = cf
	end
end

function Rig:resetPose()
	for _, b in ipairs(self.bones) do
		b.pose = CFrame.new()
	end
end

-- 전체 크기 배율
function Rig:scale(k)
	for _, b in ipairs(self.bones) do
		b.rest = CFrame.new(b.rest.Position * k) * b.rest.Rotation
	end
	for i, part in ipairs(self.parts) do
		part.Size = part.Size * k
		local o = self.offs[i]
		self.offs[i] = CFrame.new(o.Position * k) * o.Rotation
	end
end

function Rig:boneWorld(name)
	local b = self.by[name]
	return b and b.world or CFrame.new()
end

function Rig:update(rootCF)
	local bones = self.bones
	local r = bones[1]
	r.world = rootCF * r.rest * r.pose
	for i = 2, #bones do
		local b = bones[i]
		b.world = b.parent.world * b.rest * b.pose
	end
	local n = #self.parts
	local cfs = self._cfs
	for i = 1, n do
		cfs[i] = self.pb[i].world * self.offs[i]
	end
	if workspace then
		workspace:BulkMoveTo(self.parts, cfs, Enum.BulkMoveMode.FireCFrameChanged)
	else
		for i = 1, n do
			self.parts[i].CFrame = cfs[i]
		end
	end
end

-- ===== 파트 만들기 =====
function Rig.newPart(size, color, mat, shape)
	local p
	if shape == "wedge" then
		p = Instance.new("WedgePart")
	else
		p = Instance.new("Part")
	end
	p.Anchored = true
	p.CanCollide = false
	p.CanTouch = false
	p.CanQuery = false
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Material = mat or SMOOTH
	p.Color = color
	if shape == "ball" then
		p.Shape = Enum.PartType.Ball
	elseif shape == "cyl" then
		p.Shape = Enum.PartType.Cylinder
	elseif shape == "ell" then
		local m = Instance.new("SpecialMesh")
		m.MeshType = Enum.MeshType.Sphere
		m.Parent = p
	end
	p.Size = size
	return p
end

-- 타원체
function Rig:ell(bone, size, color, off, mat)
	return self:attach(bone, Rig.newPart(size, color, mat, "ell"), off)
end
-- 상자
function Rig:box(bone, size, color, off, mat)
	return self:attach(bone, Rig.newPart(size, color, mat, nil), off)
end
-- 쐐기
function Rig:wedge(bone, size, color, off, mat)
	return self:attach(bone, Rig.newPart(size, color, mat, "wedge"), off)
end
-- Y축 방향 원기둥 (len = 길이, dia = 지름)
function Rig:cylY(bone, len, dia, color, off, mat)
	return self:attach(bone, Rig.newPart(Vector3.new(len, dia, dia), color, mat, "cyl"), (off or CFrame.new()) * CFrame.Angles(0, 0, math.pi / 2))
end
-- Z축(앞뒤) 방향 원기둥
function Rig:cylZ(bone, len, dia, color, off, mat)
	return self:attach(bone, Rig.newPart(Vector3.new(len, dia, dia), color, mat, "cyl"), (off or CFrame.new()) * CFrame.Angles(0, math.pi / 2, 0))
end
-- 팔다리 한 마디 (본에서 아래로 len 만큼)
function Rig:limb(bone, len, thick, color, mat, thickZ)
	return self:ell(bone, Vector3.new(thick, len + thick * 0.55, thickZ or thick), color, CFrame.new(0, -len / 2, 0), mat)
end

return Rig
