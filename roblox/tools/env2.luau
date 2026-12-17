local E = require("./env")
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local roblox = E.roblox
local M = {}
function M.loadServer(path)
	local env = E.env("server")
	local sharedProxy = setmetatable({}, { __index = function(_, n) return { __mod = "shared/" .. n } end })
	env.game = { GetService = function(_, n) return { WaitForChild = function(_, x) return sharedProxy end } end }
	env.script = setmetatable({}, { __index = function(_, n) return { __mod = "server/" .. n } end })
	local src = fs.readFile("/home/claude/roblox44/src/" .. path .. ".luau")
	return luau.load(src, { debugName = path, environment = env })()
end
return M
