-- Lune 환경에서 Roblox 모듈을 불러오는 도구
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local roblox = require("@lune/roblox")

local M = {}
local cache = {}
local ROOT = "/home/claude/roblox44/src/"

-- Random 폴리필 (Lune에 없을 경우)
local RandomPoly = {}
RandomPoly.__index = RandomPoly
function RandomPoly.new(seed)
	local s = math.floor(math.abs(seed or os.clock()*1e6)) % 2147483647
	if s == 0 then s = 1 end
	return setmetatable({ s = s }, RandomPoly)
end
function RandomPoly:_n()
	self.s = (self.s * 48271) % 2147483647
	return self.s / 2147483647
end
function RandomPoly:NextNumber(a, b)
	local r = self:_n()
	if a then return a + (b - a) * r end
	return r
end
function RandomPoly:NextInteger(a, b)
	return a + math.floor(self:_n() * (b - a + 1))
end

function M.env(dir)
	local env = setmetatable({}, { __index = _G })
	for k, v in roblox do
		env[k] = v
	end
	env.Random = (roblox :: any).Random or RandomPoly
	env.script = { Parent = setmetatable({}, { __index = function(_, n) return { __mod = dir .. "/" .. n } end }) }
	env.require = function(x)
		return M.load(x.__mod)
	end
	env.workspace = nil
	env.game = M.GAME
	return env
end

function M.load(path)
	if cache[path] then return cache[path] end
	local dir = string.match(path, "^(.*)/[^/]+$")
	local src = fs.readFile(ROOT .. path .. ".luau")
	local fn = luau.load(src, { debugName = path, environment = M.env(dir) })
	local r = fn()
	cache[path] = r
	return r
end
M.roblox = roblox
return M
