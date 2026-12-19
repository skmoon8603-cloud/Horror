--!strict
-- 복도를 미로처럼: 3칸 폭 복도 안에 칸막이벽/기둥을 세워 지그재그 길을 만든다.
-- 층마다 시드가 달라 모양이 다 다르다. 순수 함수(타일 배열만 바꿈)라 Lune 시뮬레이터로 검사할 수 있다.

local Maze = {}

export type Grid = {
	W: number,
	tiles: { number },
	roomOf: { number },
}

export type Options = {
	cy0: number, -- 복도 윗줄
	cy1: number, -- 복도 아랫줄
	x0: number, -- 미로를 시작할 수 있는 가장 서쪽 칸
	x1: number, -- 가장 동쪽 칸
	WALL: number,
	FLOOR: number,
	keepOpen: (x: number, y: number) -> boolean, -- 복도 바로 위/아래 줄에서 문/갈림길이 있는 칸
}

export type AnnexOptions = {
	cy0: number,
	cy1: number,
	H: number,
	WALL: number,
	FLOOR: number,
	hallId: number,
	minCells: number, -- 이보다 작은 빈 공간은 미로로 안 씀
}

-- 방이 없는 빈 벽 공간에 미로 통로를 판다 (복도에서 갈라져 나감).
-- 1칸 폭 통로, 막다른 길과 고리가 섞인다. 판 칸 목록을 돌려준다.
function Maze.annex(L: Grid, opt: AnnexOptions, rng: () -> number): { { x: number, y: number } }
	local W, H = L.W, opt.H
	local function I(x: number, y: number): number
		return y * W + x + 1
	end
	local tiles = L.tiles
	-- 원래 타일 기준: 주변 8칸이 전부 벽인 칸만 팔 수 있음
	local free: { [number]: boolean } = {}
	for y = 1, H - 2 do
		if y < opt.cy0 - 1 or y > opt.cy1 + 1 then
			for x = 1, W - 2 do
				local ok = true
				for dy = -1, 1 do
					for dx = -1, 1 do
						if tiles[I(x + dx, y + dy)] ~= opt.WALL then
							ok = false
						end
					end
				end
				if ok then
					free[I(x, y)] = true
				end
			end
		end
	end
	local carved: { { x: number, y: number } } = {}
	local function dig(x: number, y: number)
		if tiles[I(x, y)] == opt.WALL then
			tiles[I(x, y)] = opt.FLOOR
			L.roomOf[I(x, y)] = opt.hallId
			table.insert(carved, { x = x, y = y })
		end
	end
	-- 격자 칸: x, y 둘 다 홀수
	local function isCell(x: number, y: number): boolean
		return x % 2 == 1 and y % 2 == 1 and free[I(x, y)] == true
	end
	local visited: { [number]: boolean } = {}
	local DIRS = { { 2, 0 }, { -2, 0 }, { 0, 2 }, { 0, -2 } }
	for sy = 1, H - 2, 2 do
		for sx = 1, W - 2, 2 do
			if isCell(sx, sy) and not visited[I(sx, sy)] then
				-- 한 덩어리 전체를 먼저 모은다
				local comp: { { x: number, y: number } } = {}
				local q = { { x = sx, y = sy } }
				visited[I(sx, sy)] = true
				local h = 1
				while h <= #q do
					local c = q[h]
					h += 1
					table.insert(comp, c)
					for _, d in ipairs(DIRS) do
						local nx, ny = c.x + d[1], c.y + d[2]
						if isCell(nx, ny) and free[I(c.x + d[1] / 2, c.y + d[2] / 2)] and not visited[I(nx, ny)] then
							visited[I(nx, ny)] = true
							table.insert(q, { x = nx, y = ny })
						end
					end
				end
				-- 입구 후보: 복도 바로 위/아래 격자 줄에 있고, 복도까지 두 칸이 벽인 곳
				local gates: { { x: number, y: number, dy: number } } = {}
				for _, c in ipairs(comp) do
					if c.y == opt.cy0 - 3 and tiles[I(c.x, opt.cy0 - 1)] == opt.WALL and tiles[I(c.x, opt.cy0)] ~= opt.WALL then
						table.insert(gates, { x = c.x, y = c.y, dy = 1 })
					elseif c.y == opt.cy1 + 3 and tiles[I(c.x, opt.cy1 + 1)] == opt.WALL and tiles[I(c.x, opt.cy1)] ~= opt.WALL then
						table.insert(gates, { x = c.x, y = c.y, dy = -1 })
					end
				end
				if #comp >= opt.minCells and #gates > 0 then
					-- 깊이 우선 미로
					local seen: { [number]: boolean } = {}
					local start = comp[1 + math.floor(rng() * #comp)]
					local stack = { start }
					seen[I(start.x, start.y)] = true
					dig(start.x, start.y)
					while #stack > 0 do
						local c = stack[#stack]
						local opts: { { number } } = {}
						for _, d in ipairs(DIRS) do
							local nx, ny = c.x + d[1], c.y + d[2]
							if isCell(nx, ny) and free[I(c.x + d[1] / 2, c.y + d[2] / 2)] and not seen[I(nx, ny)] then
								table.insert(opts, d)
							end
						end
						if #opts == 0 then
							table.remove(stack)
						else
							local d = opts[1 + math.floor(rng() * #opts)]
							local nx, ny = c.x + d[1], c.y + d[2]
							seen[I(nx, ny)] = true
							dig(c.x + d[1] / 2, c.y + d[2] / 2)
							dig(nx, ny)
							table.insert(stack, { x = nx, y = ny })
						end
					end
					-- 고리 몇 개 (막다른 길만 있으면 답답하니)
					for _, c in ipairs(comp) do
						if rng() < 0.12 then
							local d = DIRS[1 + math.floor(rng() * 4)]
							local mx, my = c.x + d[1] / 2, c.y + d[2] / 2
							if isCell(c.x + d[1], c.y + d[2]) and free[I(mx, my)] then
								dig(mx, my)
							end
						end
					end
					-- 입구 1~2개
					local ng = (#comp >= 14 and #gates >= 2) and 2 or 1
					for k = 1, ng do
						local gi = 1 + math.floor(rng() * #gates)
						local g = table.remove(gates, gi)
						if g then
							dig(g.x, g.y + g.dy)
							dig(g.x, g.y + 2 * g.dy)
						end
					end
				end
			end
		end
	end
	return carved
end

-- 막을 수 있는 칸 패턴 (복도 3줄 기준: 1=윗줄, 2=가운데, 3=아랫줄)
local PATTERNS: { { number } } = {
	{ 1, 2 }, -- 아래로만 지나감
	{ 2, 3 }, -- 위로만 지나감
	{ 2 }, -- 기둥: 위아래 두 갈래
}

-- rng: Random 대신 0~1 난수 함수를 받는다 (테스트에서 고정 시드 주입)
function Maze.carve(L: Grid, opt: Options, rng: () -> number): { { x: number, rows: { number } } }
	local W = L.W
	local function I(x: number, y: number): number
		return y * W + x + 1
	end
	local placed: { { x: number, rows: { number } } } = {}
	local x = opt.x0 + math.floor(rng() * 3)
	local lastPat = 0
	while x <= opt.x1 do
		-- 지그재그가 기본, 가끔 기둥
		local pat: number
		local r = rng()
		if r < 0.18 then
			pat = 3
		elseif lastPat == 1 then
			pat = 2
		elseif lastPat == 2 then
			pat = 1
		else
			pat = r < 0.59 and 1 or 2
		end
		local thick = rng() < 0.35 and 2 or 1
		local rows = PATTERNS[pat]
		-- 이 기둥(들)이 문 앞을 막는지 검사
		local ok = x + thick - 1 <= opt.x1
		for dx = -1, thick do
			-- 문 바로 옆 칸까지 막으면 들어가기 불편하니 문 x와 겹치면 건너뜀
			if opt.keepOpen(x + dx, opt.cy0 - 1) or opt.keepOpen(x + dx, opt.cy1 + 1) then
				ok = false
			end
		end
		if ok then
			local rowsY: { number } = {}
			for t = 0, thick - 1 do
				for _, row in ipairs(rows) do
					local y = opt.cy0 + row - 1
					L.tiles[I(x + t, y)] = opt.WALL
					L.roomOf[I(x + t, y)] = 0
				end
			end
			for _, row in ipairs(rows) do
				table.insert(rowsY, opt.cy0 + row - 1)
			end
			for t = 0, thick - 1 do
				table.insert(placed, { x = x + t, rows = rowsY })
			end
			lastPat = pat
			x += thick + 2 + math.floor(rng() * 3) -- 다음 벽까지 2~4칸
		else
			x += 1
		end
	end
	return placed
end

return Maze
