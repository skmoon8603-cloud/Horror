--!nonstrict
-- 층 배치 생성기. 서버와 클라이언트가 같은 시드로 똑같은 배치를 만든다.
local Config = require(script.Parent.Config)
local Maze = require(script.Parent.Maze)

local G = {}
G.FLOOR = 0
G.WALL = 1
G.DOOR = 2
G.LOCKED = 3

G.W = 52
G.H = 23

G.ROOM_NAMES = {
	class = "교실",
	wc = "화장실",
	gym = "체육관",
	sci = "과학실",
	nurse = "보건실",
	bcast = "방송실",
	office = "교무실",
	storage = "창고",
	art = "미술실",
	stair = "계단",
	exit = "정문",
	hall = "복도",
}

local BASE = {
	class = { 9, 8 },
	wc = { 7, 6 },
	gym = { 13, 12 },
	sci = { 8, 7 },
	nurse = { 6, 5 },
	bcast = { 6, 5 },
	office = { 5, 5 },
	storage = { 5, 4 },
	art = { 8, 7 },
	stair = { 5, 5 },
	exit = { 5, 5 },
	spur = { 2, 2 },
}

function G.idx(L, x, y)
	return y * L.W + x + 1
end

function G.tile(L, x, y)
	if x < 0 or y < 0 or x >= L.W or y >= L.H then
		return G.WALL
	end
	return L.tiles[y * L.W + x + 1]
end

function G.roomAt(L, x, y)
	if x < 0 or y < 0 or x >= L.W or y >= L.H then
		return nil
	end
	local id = L.roomOf[y * L.W + x + 1]
	if id and id > 0 then
		return L.rooms[id]
	end
	return nil
end

function G.walkable(L, x, y)
	local t = G.tile(L, x, y)
	if t == G.WALL then
		return false
	end
	if t == G.LOCKED and not L.doorOpen then
		return false
	end
	return true
end

function G.toWorld(x, y, h)
	local S = Config.TILE
	return Vector3.new((x + 0.5) * S, h or 0, (y + 0.5) * S)
end

function G.toTile(pos)
	local S = Config.TILE
	return math.floor(pos.X / S), math.floor(pos.Z / S)
end

-- 너비 맞추기: 방 목록의 너비 합 + 사이 벽 = 50칸이 되도록
local function fit(rng, list, total)
	local function sum()
		local s = #list - 1
		for _, r in ipairs(list) do
			s += r.w
		end
		return s
	end
	-- 너무 넓으면 선택 방부터 제거
	while sum() > total do
		local shrunk = false
		for _, r in ipairs(list) do
			if r.w > r.min and sum() > total then
				r.w -= 1
				shrunk = true
			end
		end
		if not shrunk then
			local removed = false
			for i = #list, 1, -1 do
				if not list[i].req then
					table.remove(list, i)
					removed = true
					break
				end
			end
			if not removed then
				break
			end
		end
	end
	-- 남으면 넓힌다
	local guard = 0
	while sum() < total and guard < 500 do
		guard += 1
		local cands = {}
		for _, r in ipairs(list) do
			if not r.fixed and r.w < r.base + 4 then
				table.insert(cands, r)
			end
		end
		if #cands == 0 then
			break
		end
		local r = cands[rng:NextInteger(1, #cands)]
		r.w += 1
	end
end

local function entry(t, name, req)
	local b = BASE[t]
	return { t = t, w = b[1], base = b[1], min = b[2], name = name, req = req, fixed = (t == "stair" or t == "exit" or t == "spur" or t == "office") }
end

function G.generate(floor, runSeed)
	local rules = Config.rulesFor(floor, runSeed)
	local has = {}
	for _, r in ipairs(rules) do
		has[r] = true
	end
	local rng = Random.new(runSeed * 131 + floor * 7919 + 17)
	local W, H = G.W, G.H
	local L = {
		W = W,
		H = H,
		floor = floor,
		seed = runSeed,
		rules = rules,
		has = has,
		rooms = {},
		lockers = {},
		lights = {},
		speakers = {},
		items = {},
		drawings = {},
		doorOpen = false,
		twist = math.clamp((floor - 1) / 60, 0, 1), -- 깊을수록 뒤틀림
	}
	-- 열쇠가 필요한 층인지 (10층부터. 마지막 층은 항상, 나머지는 약 60%. 9층까지는 없음)
	local keyRoll = rng:NextNumber()
	L.needKey = floor >= 10 and (floor >= Config.MAX_FLOOR or keyRoll < 0.6)
	local tiles = table.create(W * H, G.WALL)
	local roomOf = table.create(W * H, 0)
	L.tiles = tiles
	L.roomOf = roomOf
	local function I(x, y)
		return y * W + x + 1
	end
	local function add(t, x0, y0, x1, y1, band, name)
		local r = { id = #L.rooms + 1, type = t, x0 = x0, y0 = y0, x1 = x1, y1 = y1, band = band, doors = {}, name = name }
		table.insert(L.rooms, r)
		for y = y0, y1 do
			for x = x0, x1 do
				tiles[I(x, y)] = G.FLOOR
				roomOf[I(x, y)] = r.id
			end
		end
		return r
	end

	local cy0, cy1 = 10, 12
	L.cy0, L.cy1 = cy0, cy1
	local hall = add("hall", 1, cy0, W - 2, cy1, 0, "복도")
	L.hallId = hall.id

	-- 방 구성
	local top, bottom = {}, {}
	local last = floor >= Config.MAX_FLOOR and "exit" or "stair"
	if floor == 1 then
		top = {
			entry("wc", "화장실", true),
			entry("class", "1-1", true),
			entry("bcast", "방송실", true),
		}
		bottom = {
			entry("class", "1-2", true),
			entry("gym", "체육관", true),
			entry("nurse", "보건실", true),
			entry("sci", "과학실", true),
			entry(last, "계단", true),
		}
		top[1].w = 7
		bottom[1].w = 9
		bottom[2].w = 12
		bottom[3].w = 6
		bottom[4].w = 7
	else
		if has.mirror then
			table.insert(top, entry("wc", "화장실", true))
		end
		if has.gym or has.ball then
			table.insert(bottom, entry("gym", "체육관", true))
		end
		local flex = {}
		if has.sci then
			table.insert(flex, entry("sci", "과학실", true))
		end
		if has.nurse or has.ball then
			table.insert(flex, entry("nurse", "보건실", true))
		end
		if has.bc then
			table.insert(flex, entry("bcast", "방송실", true))
		end
		-- 넓이가 덜 찬 줄에 넣어 한쪽이 넘치지 않게 (계단 몫 5칸은 아래줄)
		local function width(list, extra)
			local w = extra
			for _, e in ipairs(list) do
				w += e.w + 1
			end
			return w
		end
		local function putBalanced(e)
			local wt, wb = width(top, 0), width(bottom, 6)
			if wt < wb or (wt == wb and rng:NextNumber() < 0.5) then
				table.insert(top, e)
			else
				table.insert(bottom, e)
			end
		end
		for _, e in ipairs(flex) do
			putBalanced(e)
		end
		-- 교실은 2개
		local grade = math.clamp(math.floor((floor - 1) / 33) + 1, 1, 3)
		local cnum = 0
		local function newClass(req)
			cnum += 1
			return entry("class", grade .. "-" .. ((floor * 3 + cnum) % 9 + 1), req)
		end
		table.insert(top, newClass(true))
		table.insert(bottom, newClass(true))
		-- 열쇠가 있는 층에만 교무실 (책상 서랍에 열쇠). 괴물/기능이 없는 빈 방은 만들지 않는다.
		if L.needKey then
			putBalanced(entry("office", "교무실", true))
		end
		-- 섞기
		local function shuffle(list)
			for i = #list, 2, -1 do
				local j = rng:NextInteger(1, i)
				list[i], list[j] = list[j], list[i]
			end
		end
		shuffle(top)
		shuffle(bottom)
		-- 뒤틀린 층: 갈림길 복도
		if floor >= 3 and rng:NextNumber() < 0.6 then
			local band = rng:NextNumber() < 0.5 and top or bottom
			table.insert(band, rng:NextInteger(2, math.max(2, #band)), entry("spur", "복도", false))
		end
		table.insert(bottom, entry(last, "계단", true))
	end
	-- 계단은 항상 맨 끝(동쪽)
	fit(rng, top, W - 2)
	fit(rng, bottom, W - 2)
	if bottom[#bottom].t ~= last then
		table.insert(bottom, entry(last, "계단", true))
		fit(rng, bottom, W - 2)
	end

	local function place(list, band)
		local x = 1
		local y0, y1 = 1, 8
		if band == 2 then
			y0, y1 = 14, 21
		end
		for _, e in ipairs(list) do
			if e.t == "stair" or e.t == "exit" then
				x = math.max(x, W - 2 - e.w + 1)
			end
			local x0, x1 = x, x + e.w - 1
			if x1 > W - 2 then
				x1 = W - 2
			end
			if x0 <= x1 then
				local t = e.t == "spur" and "hall" or e.t
				local r = add(t, x0, y0, x1, y1, band, e.name)
				r.spur = e.t == "spur"
			end
			x = x1 + 2
		end
	end
	place(top, 1)
	place(bottom, 2)

	-- 문
	for _, r in ipairs(L.rooms) do
		if r.band ~= 0 then
			local row = r.band == 1 and 9 or 13
			local function door(x, kind)
				tiles[I(x, row)] = kind or G.DOOR
				roomOf[I(x, row)] = r.id
				table.insert(r.doors, { x = x, y = row })
			end
			if r.spur then
				for x = r.x0, r.x1 do
					door(x)
				end
				r.open = true
			elseif r.type == "class" or r.type == "art" then
				door(r.x0 + 1)
				if r.x1 - 1 > r.x0 + 2 then
					door(r.x1 - 1)
				end
			elseif r.type == "gym" then
				local c = math.floor((r.x0 + r.x1) / 2)
				door(c)
				door(c + 1)
			elseif r.type == "stair" or r.type == "exit" then
				local c = math.floor((r.x0 + r.x1) / 2)
				door(c, L.needKey and G.LOCKED or G.DOOR)
				L.stairDoor = { x = c, y = row }
				L.stairRoom = r.id
			else
				door(rng:NextInteger(r.x0 + 1, math.max(r.x0 + 1, r.x1 - 1)))
			end
		end
	end

	-- 복도 미로 (층마다 다름)
	-- 1) 방이 없는 빈 공간에 갈림길 미로를 판다
	L.annex = Maze.annex(L, {
		cy0 = cy0,
		cy1 = cy1,
		H = H,
		WALL = G.WALL,
		FLOOR = G.FLOOR,
		hallId = hall.id,
		minCells = 3,
	}, function()
		return rng:NextNumber()
	end)
	-- 2) 복도 안에 칸막이벽을 세워 지그재그로. 시작 지점 근처와 문/갈림길 앞은 비워 둔다
	L.mazeWalls = Maze.carve(L, {
		cy0 = cy0,
		cy1 = cy1,
		x0 = 5,
		x1 = W - 4,
		WALL = G.WALL,
		FLOOR = G.FLOOR,
		keepOpen = function(x, y)
			return tiles[I(x, y)] ~= G.WALL
		end,
	}, function()
		return rng:NextNumber()
	end)
	local function hallOpen(x, y)
		return tiles[I(x, y)] ~= G.WALL
	end

	-- 거울 (화장실은 윗줄 → 북쪽 바깥벽에 거울)
	for _, r in ipairs(L.rooms) do
		if r.type == "wc" and r.band == 1 then
			L.mirror = { room = r.id, x0 = r.x0, x1 = r.x1 }
			break
		end
	end

	-- 사물함: 복도 벽
	local lastX = { [1] = -10, [-1] = -10 }
	for x = 3, W - 4 do
		for _, side in ipairs({ -1, 1 }) do
			local y = side == -1 and cy0 or cy1
			local wy = y + side
			if tiles[I(x, wy)] == G.WALL and tiles[I(x - 1, wy)] == G.WALL and tiles[I(x + 1, wy)] == G.WALL
				and hallOpen(x, y) and hallOpen(x - 1, y) and hallOpen(x + 1, y) and hallOpen(x, cy0 + 1) then
				if x - lastX[side] >= 4 and rng:NextNumber() < 0.42 then
					lastX[side] = x
					table.insert(L.lockers, { x = x, y = y, fx = 0, fy = -side })
				end
			end
		end
	end
	-- 교실 뒤쪽 사물함
	for _, r in ipairs(L.rooms) do
		if r.type == "class" then
			local y = r.band == 1 and r.y0 or r.y1
			local fy = r.band == 1 and 1 or -1
			for k = 0, 2 do
				local x = r.x1 - 1 - k
				if x > r.x0 + 2 then
					table.insert(L.lockers, { x = x, y = y, fx = 0, fy = fy })
				end
			end
		elseif r.spur then
			for y = r.y0 + 1, r.y1, 3 do
				table.insert(L.lockers, { x = r.x0, y = y, fx = 1, fy = 0 })
			end
		end
	end

	-- 조명
	for x = 2, W - 3, 4 do
		local ly = 11
		if not hallOpen(x, 11) then
			ly = hallOpen(x, cy0) and cy0 or cy1
		end
		if hallOpen(x, ly) then
			table.insert(L.lights, { x = x, y = ly, room = hall.id })
		end
	end
	-- 갈림길 미로: 띄엄띄엄 (어둡게)
	for i, c in ipairs(L.annex) do
		if i % 7 == 3 then
			table.insert(L.lights, { x = c.x, y = c.y, room = hall.id })
		end
	end
	for _, r in ipairs(L.rooms) do
		if r.band ~= 0 then
			local w, h = r.x1 - r.x0 + 1, r.y1 - r.y0 + 1
			local nx = math.max(1, math.floor(w / 4))
			local ny = math.max(1, math.floor(h / 4))
			for i = 1, nx do
				for j = 1, ny do
					local lx = r.x0 + math.floor((i - 0.5) * w / nx)
					local ly = r.y0 + math.floor((j - 0.5) * h / ny)
					table.insert(L.lights, { x = lx, y = ly, room = r.id })
				end
			end
		end
	end

	-- 스피커
	for x = 6, W - 6, 11 do
		if hallOpen(x, cy0) then
			table.insert(L.speakers, { x = x, y = cy0, fx = 0, fy = 1 })
		end
	end
	for _, r in ipairs(L.rooms) do
		if r.type == "class" then
			table.insert(L.speakers, { x = r.x0, y = r.band == 1 and r.y0 + 1 or r.y1 - 1, fx = 1, fy = 0 })
		end
	end

	-- 아이템
	local function lockerAt(x, y)
		for _, l in ipairs(L.lockers) do
			if l.x == x and l.y == y then
				return true
			end
		end
		return false
	end
	local function spotIn(r)
		for _ = 1, 30 do
			local x = rng:NextInteger(r.x0 + 1, math.max(r.x0 + 1, r.x1 - 1))
			local y = rng:NextInteger(r.y0 + 1, math.max(r.y0 + 1, r.y1 - 1))
			if not lockerAt(x, y) then
				return x, y
			end
		end
		return r.x0 + 1, r.y0 + 1
	end
	local cands = {}
	for _, r in ipairs(L.rooms) do
		if r.band ~= 0 and not r.spur and r.type ~= "stair" and r.type ~= "exit" then
			table.insert(cands, r)
			if r.type == "office" and L.needKey then
				L.keyRoom = r.id
			end
		end
	end
	for _, r in ipairs(L.rooms) do
		if r.type == "gym" then
			table.insert(L.items, { kind = "pe", x = r.x0 + 1, y = r.band == 1 and r.y0 + 1 or r.y1 - 1 })
		elseif r.type == "nurse" then
			table.insert(L.items, { kind = "band", x = r.x0 + 1, y = math.floor((r.y0 + r.y1) / 2) })
			table.insert(L.items, { kind = "band", x = r.x1 - 1, y = math.floor((r.y0 + r.y1) / 2) + 1 })
		end
	end
	if has.ball or has.nurse then
		local r = cands[rng:NextInteger(1, #cands)]
		local x, y = spotIn(r)
		table.insert(L.items, { kind = "band", x = x, y = y })
	end

	-- 벽 그림 (데칼코마니 층, 깊은 층)
	local nd = (has.decal and rng:NextInteger(6, 9) or 0) + (floor >= 5 and rng:NextInteger(1, 3) or 0)
	for _ = 1, nd do
		for _try = 1, 10 do
			local x = rng:NextInteger(3, W - 4)
			local side = rng:NextNumber() < 0.5 and -1 or 1
			local y = side == -1 and cy0 or cy1
			if tiles[I(x, y + side)] == G.WALL and hallOpen(x, y) and not lockerAt(x, y) then
				table.insert(L.drawings, { x = x, y = y, fy = -side, seed = rng:NextInteger(1, 99999) })
				break
			end
		end
	end

	L.start = { x = 2, y = 11 }
	return L
end

-- BFS 길찾기. ok(x,y) 가 true 인 칸만 지나감. 시작 칸 제외, 도착 칸 포함 경로 반환.
function G.bfs(L, sx, sy, tx, ty, ok, maxN)
	if sx == tx and sy == ty then
		return {}
	end
	local W = L.W
	local start = sy * W + sx
	local goal = ty * W + tx
	local prev = { [start] = -1 }
	local q = { start }
	local head = 1
	local n = 0
	maxN = maxN or 4000
	while head <= #q do
		local c = q[head]
		head += 1
		n += 1
		if n > maxN then
			break
		end
		if c == goal then
			break
		end
		local cx, cy = c % W, c // W
		for _, d in ipairs({ { 1, 0 }, { -1, 0 }, { 0, 1 }, { 0, -1 } }) do
			local nx, ny = cx + d[1], cy + d[2]
			local ni = ny * W + nx
			if prev[ni] == nil and nx >= 0 and ny >= 0 and nx < W and ny < L.H and (ni == goal or ok(nx, ny)) then
				prev[ni] = c
				table.insert(q, ni)
			end
		end
	end
	if prev[goal] == nil then
		return nil
	end
	local path = {}
	local c = goal
	while c ~= start do
		table.insert(path, 1, { x = c % W, y = c // W })
		c = prev[c]
	end
	return path
end

-- 칸 단위 시야 확인
function G.los(L, x0, y0, x1, y1)
	local dx, dy = math.abs(x1 - x0), math.abs(y1 - y0)
	local sx = x0 < x1 and 1 or -1
	local sy = y0 < y1 and 1 or -1
	local err = dx - dy
	local x, y = x0, y0
	for _ = 1, 200 do
		if x == x1 and y == y1 then
			return true
		end
		if G.tile(L, x, y) == G.WALL then
			return false
		end
		local e2 = 2 * err
		if e2 > -dy then
			err -= dy
			x += sx
		end
		if e2 < dx then
			err += dx
			y += sy
		end
	end
	return false
end

return G
