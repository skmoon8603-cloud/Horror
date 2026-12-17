--!nonstrict
-- 저장: 최고 층, 체크포인트, 클리어 여부
local DataStoreService = game:GetService("DataStoreService")

local D = {}
local store = nil
pcall(function()
	store = DataStoreService:GetDataStore("SurvivalClass44_v1")
end)

local cache = {}

function D.load(plr)
	local data = { best = 1, cp = 1, clear = 0 }
	if store then
		local ok, res = pcall(function()
			return store:GetAsync("u_" .. plr.UserId)
		end)
		if ok and type(res) == "table" then
			data.best = tonumber(res.best) or 1
			data.cp = tonumber(res.cp) or 1
			data.clear = tonumber(res.clear) or 0
		end
	end
	cache[plr] = data
	return data
end

function D.get(plr)
	return cache[plr] or { best = 1, cp = 1, clear = 0 }
end

function D.save(plr, patch)
	local data = D.get(plr)
	for k, v in pairs(patch) do
		if k == "best" or k == "cp" then
			data[k] = math.max(data[k] or 1, v)
		else
			data[k] = v
		end
	end
	cache[plr] = data
	if store then
		task.spawn(function()
			pcall(function()
				store:SetAsync("u_" .. plr.UserId, { best = data.best, cp = data.cp, clear = data.clear })
			end)
		end)
	end
end

function D.forget(plr)
	cache[plr] = nil
end

return D
