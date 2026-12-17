--!nonstrict
-- 44교시 생존수업 (팬게임) 설정
local C = {}

C.TILE = 6 -- 타일 1칸 = 6 스터드
C.WALL_H = 14 -- 천장 높이
C.MAX_FLOOR = 100
C.CHECKPOINT_EVERY = 10

C.BREAK_TIME = 50 -- 쉬는 시간(초)
C.CLASS_TIME = 40 -- 수업 시간(초)
C.GRACE = 8 -- 층 시작 후 괴물이 움직이기 전 시간

C.WALK = 11
C.RUN = 19
C.RUN_DETECT = 15 -- 이 속도 이상이면 '뛰는 중'
C.STAMINA = 6 -- 달리기 가능한 시간(초)
C.EARS_WALK = 6

-- 사운드 ID. 툴박스(Creator Store)에서 무료 오디오를 찾아 "rbxassetid://숫자" 로 넣으면 됩니다.
-- 비워 두면 그 소리는 재생하지 않습니다.
C.SOUNDS = {
	bell = "rbxasset://sounds/electronicpingshort.wav", -- 딩동댕동 (음 높이를 바꿔 4번 재생)
	footsteps = "", -- 내 발걸음 (「발걸음」 mp3를 업로드한 ID)
	scream = "", -- 점프스케어 비명
	static = "", -- 방송 잡음
	whistle = "", -- 호루라기
	paper = "", -- 종이 접히는 소리
	glass = "", -- 거울 깨지는 소리
	heartbeat = "", -- 심장 소리
	ambience = "", -- 배경 웅웅거림
	giggle = "", -- 거울 속 웃음소리
}

-- 교칙 (층마다 랜덤으로 뽑힘)
C.RULES = {
	bell = {
		title = "수업 종",
		text = "종이 울리면 반드시 교실 안에 들어가 있을 것.\n수업 중 복도에 있는 학생은 국어 선생님이 데려간다.\n국어 선생님의 질문에는 바르게 대답할 것.",
	},
	decal = {
		title = "벽의 그림",
		text = "복도 벽에 그림이 그려지기 시작하면 즉시 그 복도를 벗어날 것.\n벽에 그려진 친구들에게 말을 걸지 말 것.",
	},
	sci = {
		title = "과학 선생님",
		text = "과학 선생님께 등을 보인 채 뛰지 말 것.\n선생님이 다가오면 얼굴을 보고 '선생님!' 이라고 크게 부를 것.",
	},
	gym = {
		title = "체육 시간",
		text = "체육관에서는 반드시 체육복을 입을 것.\n호루라기가 울리면 그 자리에서 절대 움직이지 말 것.",
	},
	ball = {
		title = "공",
		text = "굴러다니는 공과 눈을 마주치지 말 것.\n공에 맞으면 다친 것이다. 두 번 맞지 말 것.",
	},
	nurse = {
		title = "보건실",
		text = "다쳤다면 바로 밴드를 붙일 것.\n피 냄새를 풍기며 돌아다니면 보건 선생님이 치료하러 오신다.",
	},
	mirror = {
		title = "화장실 거울",
		text = "화장실 거울을 3초 이상 바라보지 말 것.\n거울 속의 내가 웃는다면 뒤돌아보지 말고 도망칠 것.",
	},
	bc = {
		title = "방송",
		text = "교내 방송이 나오면 끝날 때까지 귀를 막을 것.\n방송 내용을 끝까지 듣지 말 것.",
	},
	run = {
		title = "상벌점",
		text = "복도에서 뛰지 말 것. 뛰면 벌점이 쌓인다.\n벌점 3점이 되면 학생부에서 데리러 온다. 사물함에 숨어서 기다릴 것.",
	},
}
C.RULE_ORDER = { "bell", "decal", "sci", "gym", "ball", "nurse", "mirror", "bc", "run" }

C.DEATH_TEXT = {
	kor = "국어 선생님이 너를 데려갔다.",
	quiz = "틀렸다. 국어 선생님의 입이 벌어졌다.",
	decal = "너는 벽에 그려졌다.",
	sci = "과학 선생님의 불꽃이 너를 삼켰다.",
	pe = "움직였다. 체육 선생님이 너를 봤다.",
	ball = "공이 너를 삼켰다.",
	nurse = "보건 선생님이 너를 '치료'했다.",
	mirror = "거울 속의 네가 너를 대신하게 됐다.",
	bc = "방송을 끝까지 들어버렸다.",
	pen = "벌점 3점. 학생부로 끌려갔다.",
}

-- 국어 선생님 질문 (맞춤법)
C.QUIZ = {
	{ q = "감기가 다 ______.", a = { "나았다", "낳았다" }, c = 1 },
	{ q = "______ 기분이 이상해.", a = { "왠지", "웬지" }, c = 1 },
	{ q = "시험이 ______ 남았지?", a = { "몇일", "며칠" }, c = 2 },
	{ q = "소문이 ______ 퍼졌다.", a = { "금새", "금세" }, c = 2 },
	{ q = "이제 나 ______?", a = { "어떡해", "어떻해" }, c = 1 },
	{ q = "______ 그럴 필요 없어.", a = { "굳이", "구지" }, c = 1 },
	{ q = "모둠에서 내 ______은 발표야.", a = { "역활", "역할" }, c = 2 },
	{ q = "밥 먹고 ______를 했다.", a = { "설겆이", "설거지" }, c = 2 },
	{ q = "참 ______ 일이다.", a = { "희한한", "희안한" }, c = 1 },
	{ q = "______에 학교에 왔다.", a = { "오랫만", "오랜만" }, c = 2 },
	{ q = "______ 그런 게 아니야.", a = { "일부러", "일부로" }, c = 1 },
	{ q = "______하면 교실에 있어.", a = { "왠만", "웬만" }, c = 2 },
	{ q = "정말 ______.", a = { "어이없다", "어의없다" }, c = 1 },
	{ q = "카드로 ______했다.", a = { "결제", "결재" }, c = 1 },
	{ q = "______ 생각해 보자.", a = { "곰곰히", "곰곰이" }, c = 2 },
	{ q = "손을 ______ 씻어라.", a = { "깨끗이", "깨끗히" }, c = 1 },
	{ q = "그러면 ______.", a = { "안 돼", "안 되" }, c = 1 },
	{ q = "숙제를 ______ 했다.", a = { "틈틈히", "틈틈이" }, c = 2 },
	{ q = "문을 ______ 열어 두었다.", a = { "활짝", "확짝" }, c = 1 },
	{ q = "눈이 ______ 쌓였다.", a = { "소복이", "소복히" }, c = 1 },
}

C.BROADCAST_LINES = {
	"아, 아. 마이크 테스트.",
	"전교생에게 알립니다.",
	"지금 복도에 있는 학생은...",
	"방송실로... 오세요...",
	"모두... 오세요...",
	"귀를... 막지... 마세요...",
	"우리... 같이... 들어요...",
}

function C.floorLabel(n: number): string
	if n <= 1 then
		return "1층"
	end
	return "지하 " .. tostring(n - 1) .. "층"
end

-- 층별 교칙: 1층은 원작처럼 종/거울/방송. 그 아래는 랜덤으로 점점 많아진다.
function C.rulesFor(floor: number, runSeed: number): { string }
	if floor <= 1 then
		return { "bell", "mirror", "bc" }
	end
	local rng = Random.new(runSeed * 977 + floor * 31337)
	local pool = table.clone(C.RULE_ORDER)
	for i = #pool, 2, -1 do
		local j = rng:NextInteger(1, i)
		pool[i], pool[j] = pool[j], pool[i]
	end
	local n = math.clamp(2 + math.floor(floor / 20), 2, 6)
	if floor >= 95 then
		n = 7
	end
	local out = {}
	for i = 1, n do
		table.insert(out, pool[i])
	end
	-- 종이 너무 자주 빠지면 원작 느낌이 안 나서, 절반 확률로 종을 추가
	if not table.find(out, "bell") and rng:NextNumber() < 0.5 then
		table.insert(out, "bell")
	end
	table.sort(out, function(a, b)
		return (table.find(C.RULE_ORDER, a) or 0) < (table.find(C.RULE_ORDER, b) or 0)
	end)
	return out
end

-- 난이도 배율 (깊을수록 괴물이 빨라짐)
function C.difficulty(floor: number): number
	return math.min(1.45, 1 + (floor - 1) * 0.0045)
end

return C
