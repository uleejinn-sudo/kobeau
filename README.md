# kobeau 코뷰

서울 피부·미용 시술의 공개 가격을 병원별로 비교하는 웹앱 시제품입니다. 파일 하나(`index.html`)로 동작하고 GitHub Pages로 제공됩니다.

- 앱: https://uleejinn-sudo.github.io/kobeau/
- 수수료·결제·예약 기능은 없습니다. 가격은 병원 홈페이지와 강남언니에 공개된 것만 모았습니다.

## 구조

| 경로 | 내용 |
|---|---|
| `index.html` | 빌드 결과. 직접 고치지 않습니다 |
| `src/kobeau.src.html` | 앱 소스 (화면·스타일·로직) |
| `src/i18n.js` | 6개 언어 문구 |
| `src/clinics-data.js` | 병원 목록. `tools/clinics.py`가 만듭니다 |
| `data/prices.json` | 가격 데이터 (한 줄에 한 건) |
| `data/sources.json` | 가격 페이지 목록, 수집하지 않는 곳 |
| `tools/build.py` | `src/` + `data/prices.json` → `index.html` |
| `tools/clinics.py` | 건강보험심사평가원 공공데이터 zip → `src/clinics-data.js` |

```bash
python3 tools/build.py
```

## 가격 한 건의 형식

```json
{"s":"hp","c":"병원 이름","b":"지점","t":"ulthera","o":"300샷","v":550000,"vat":"i","cond":"이벤트가","u":"https://…","f":1}
```

- `s`: 출처. `hp` 병원 홈페이지, `gu` 강남언니
- `t`: 시술 키. `tools/build.py`의 `ORDER`에 있는 것만 씁니다
- `o`: 옵션(샷 수·용량·부위). 같은 시술 안에서 같은 옵션끼리만 비교됩니다
- `v`: 원 단위 가격. `vat`: `i` 포함, `e` 별도(앱이 10%를 더해 비교), `u` 표기 없음
- `cond`: 조건 메모. `u`: 그 가격이 실제로 보이는 페이지 주소
- `f`: 1이면 첫 방문·체험가처럼 한정 조건만 있는 가격. 일반가 뒤에 정렬됩니다

## 갱신 규칙

1. 페이지에서 직접 확인한 가격만 넣습니다. 추정하거나 지어내지 않습니다.
2. 각 줄의 `u`를 다시 열어 가격이 그대로인지 봅니다. 바뀌었으면 `v`·`cond`를 고치고, 페이지나 이벤트가 없어졌으면 그 줄을 지웁니다. 확인이 안 되면 그대로 두고 보고서에 적습니다.
3. 바디·부분 부위, 묶음 상품, 횟수·용량이 없는 가격, 기기가 다른 변형(예: 올리지오X·XM)은 넣지 않습니다.
4. robots.txt와 수집 거부 표시를 따릅니다. `data/sources.json`의 `do_not_collect`는 수집하지 않습니다.
5. 로그인, 양식 제출, CAPTCHA·차단 우회는 하지 않습니다. 같은 사이트에는 2초 이상 간격으로 요청합니다.
6. 강남언니는 이벤트 페이지와 시술 검색 목록만 봅니다. `/reviews`, `/community`, `/static`은 열지 않습니다.
7. 확인을 마치면 `data/prices.json`의 `asof`를 그날 날짜로 바꾸고 빌드합니다.

## 병원 목록 갱신

공공데이터포털 15051059(건강보험심사평가원 전국 병의원 및 약국 현황)는 분기마다 새 파일이 나옵니다. 새 zip을 받아서:

```bash
python3 -I tools/clinics.py <받은 zip> <기준일 YYYY-MM-DD>
```
