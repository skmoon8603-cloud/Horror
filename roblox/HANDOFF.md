# 인수인계: 「뒤틀린 학교」(44교시 생존수업 팬게임) 로블록스 버전

새 세션이 이 파일 하나로 이어서 작업할 수 있게 정리한 문서. (작성: 2026-12-19)

## 0. 사용자 / 대화 방식
- 한국어 사용자. **짧고 명료하게** 답할 것. 사용자가 틀린 말을 하면 **절대 호응/동의하지 말고** 맞는 말만 동의.
- 한동안 폰으로 대화했고, 지금은 **윈도우 PC**(Roblox Studio + Claude 데스크톱 앱 설치됨). 캡처를 Ctrl+V로 붙여 보냄.
- Claude 데스크톱 앱에서 이 대화는 "폴더 추가"가 회색이라 컴퓨터 연결이 안 됐다. 파일은 SendUserFile로 보내고, 사용자가 Studio로 열어서 캡처를 보내는 방식으로 진행 중.
- 플레이스토어/공개 배포 의도 없음(원작 팬게임). 사용자가 로블록스 전체 공개를 원했고, 저작권 삭제 위험은 이미 경고함. 제목은 원작명 대신 "뒤틀린 학교" 사용.

## 1. 프로젝트 위치
- GitHub: `skmoon8603-cloud/Horror` (일부 안내상 Horror.git로 이동, push는 됨). 로블록스 프로젝트는 `roblox/` 폴더. 웹 버전(Three.js)은 별도(`https://skmoon8603-cloud.github.io/Horror/`), 건드리지 않음.
- 구조: Rojo 프로젝트 `default.project.json` (src/shared→ReplicatedStorage.Shared, src/server→ServerScriptService.Server, src/client→StarterPlayerScripts.Client).
- 빌드: `rojo build default.project.json -o "44교시생존수업.rbxlx"` → 사용자에게 SendUserFile로 전달.
- 배포: `cp -r roblox44 /home/claude/horror/roblox && git add -A roblox && git commit && git -c push.negotiate=true push origin main`.
- 커밋 메시지 끝에: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` 와 `Claude-Session: <세션 URL>`.

## 2. 게임 규칙 (구현 완료)
- 1인칭 공포, 층을 계속 내려감(최대 100층), 100층엔 정문 탈출. 10층마다 체크포인트(DataStore `SurvivalClass44_v1`).
- 맵: 52x23 타일 격자(TILE=6, WALL_H=14), 시드로 생성(`Grid.generate`). 복도 + 위/아래 방 띠.
- **방 구성(최신)**: 교실은 **한 층 2개**. 괴물/기능 없는 방(창고, 미술실, 여분 교실)은 만들지 않음. 규칙에 따른 방(화장실/체육관/과학실/보건실/방송실)만 추가. 교무실은 **열쇠가 필요한 층에만**. 계단은 항상 동쪽 끝. 1층은 고정(화장실,1-1,교무실,방송실 / 1-2,체육관,보건실,과학실,계단).
- **열쇠(최신)**: 바닥 열쇠 없음. 교무실 책상 5개에 서랍(ProximityPrompt), 하나에만 열쇠, 나머지는 "서랍이 비어 있다". 1층과 마지막 층은 항상 열쇠 필요, 나머지 층은 약 60%만 필요. 열쇠 없는 층은 계단 문이 처음부터 열림(교무실 없음).
- 교칙: `Config.rulesFor`. 1층은 bell, mirror, bc. 2층부터 2+floor/20개(최대 6, 95층+ 7개). 난이도 `1+(floor-1)*0.0045`(상한 1.45).
- 종소리(bell) 층: 쉬는 시간 50초, 수업 10초(`C.BREAK_TIME`, `C.CLASS_TIME`), 유예 8초.
- **국어 괴물**: 수업 시간에만 추격. **교실은 못 들어옴**(교실 안 플레이어는 무시), 수업 끝나면 사라짐. 속도 `21*diff` (달리기 19보다 빠름). 사물함 숨기/교실 대피가 정답.
- 사물함: 숨으면 시야가 위/아래 어두운 띠만 가리고 눈높이 창으로 밖이 보임(최신 수정).
- 다른 괴물: 데칼코마니(손이 복도를 접음, 벽에 괴물이 된 모습이 그려짐), 과학(불), 체육(호루라기 프리즈), 보건(출혈 추적), 화장실 거울(웃다가 뛰쳐나옴), 방송 괴담(Q로 귀 막기), 공(눈 마주치면 추격), 상벌점(복도에서 뛰면 벌점 3).
- 사운드: `Config.SOUNDS`의 ID가 **비어 있음**. 사용자가 오디오를 업로드해 ID를 넣어야 함(발걸음 mp3 포함).

## 3. 코드 지도
- `src/shared/Config.luau`: 상수/규칙/텍스트. `Grid.luau`: 맵 생성/BFS. `Rig.luau`: 뼈대 리그. `ModelKit.luau`: 괴물 모델 전부(파트 조립 + 얼굴 SurfaceGui).
- `src/server/init.server.luau`: 게임 상태, 괴물 AI, 층 빌드, 서랍/열쇠/계단. `MapBuilder.luau`: 층을 파트로 건설. `Data.luau`: DataStore.
- `src/client/`: init.client(입력/카메라/효과), Hud, MonsterView(모델은 클라이언트가 렌더), MirrorFx, FoldFx.
- 서버는 보이지 않는 루트 파트(속성 Id/Kind/State)를 `workspace.Monsters`에서 움직이고, 클라가 모델을 그림. 통신은 `ReplicatedStorage.Remotes.Net`/`Act`.
- 디버그 훅: `shared.__44.buildFloor(n)` (Studio 명령줄에서 층 이동).

## 4. 국어 괴물 3D 모델 (블렌더)
- `assets/kor.fbx`: 재질별로 나뉜 파트(`Head__hair`, `Torso__white`, `UpArmL__skin` 등). `ReplicatedStorage.KorMesh`가 있으면 `ModelKit.loadKorMesh/attachKorMesh`가 사용, 없으면 기존 파트 모델로 대체. 방향 반대면 KorMesh에 boolean 속성 `FlipZ=true`.
- 넣는 법은 `assets/국어괴물_넣는법.txt` (Studio에서 Import 3D → 모델 이름 KorMesh → ReplicatedStorage).
- **사용자가 Studio에서 아직 KorMesh를 넣었는지 확인 안 됨.** 올라온 .rbxlx(2026-12-19)는 구버전이었고 KorMesh 없음.
- 블렌더 스크립트: `tools/blender/kor.py`(모델+FBX 내보내기+렌더), `art.py`(썸네일/아이콘 렌더), `post.py`(비네팅/글씨). 환경: `pip install bpy --break-system-packages`, 헤드리스 CPU Cycles. 축은 FBX `axis_forward='Z', axis_up='Y'`로 로블록스 앞(-Z)에 맞춤(계산으로만 확인, Studio 미확인).
- 얼굴이 가까이서 보면 눈이 둥글어 귀여움. 눈구멍을 좁고 어둡게, 광대 더 앙상하게 고치는 것이 다음 개선점.
- 나머지 괴물 8종은 아직 파트 모델. 필요하면 같은 방식으로 블렌더에서 제작 가능(사용자는 Meshy/Tripo 다운로드가 유료라 막혔음. TRELLIS/Hunyuan3D 무료 데모 안내함).
- 썸네일/아이콘: `assets/thumbnail_final.png`(1280x720), `assets/icon_final.png`(512).

## 5. 개발 환경(새 세션에서 다시 설치 필요할 수 있음)
- Rojo 7.8.0, Lune 0.11.2: `cargo install rojo lune` (`~/.cargo/bin`).
- luau-lsp 분석: `luau-lsp analyze --definitions=globalTypes.PluginSecurity.d.luau --sourcemap=<(rojo sourcemap default.project.json) src` (빌드 시 CMake의 -Werror 제거 필요). 정상 상태: 경고 2개(LocalUnused).
- 시뮬레이터: `tools/sim.luau`(서버: basic/rules/descend/class), `tools/csim.luau`(클라, 층 번호 인자; `KORMESH=1`이면 가짜 KorMesh), `tools/t9.luau`(100층 방 구성/계단 도달 검사). 모두 `ERRORS: 0`이어야 정상. `lune run tools/sim basic` 형식.
- Three.js 미리보기: `tools/preview` (Playwright+swiftshader).

## 6. 상태와 미해결
- **실제 Roblox Studio 검증은 사용자 쪽에서만 가능.** 지금까지: 사용자가 Studio에서 ▶ 눌러 화면이 나오는 것까진 확인("화면 나오고"). 이후 상세 피드백 없음.
- 게시(Publish)와 공개 범위 설정 안내 완료. 실제 게시/공개 여부는 모름.
- 사운드 ID 비어 있음, 멀티플레이 실테스트 안 됨, 성능(층당 약 3000~3600 파트) 미검증.
- 웹 버전에 로블록스 변경을 이식할지 사용자에게 물었으나 답 없음.
- 다음 후보: (1) Studio 캡처를 받아 문제 수정, (2) KorMesh가 제대로 붙는지 확인, (3) 국어 괴물 얼굴 개선, (4) 나머지 괴물 메시화, (5) 사운드 연결.
