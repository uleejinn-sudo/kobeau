/* kobeau translations: UI strings (I) and sample-data strings (D), six languages */
window.KB = {
LANGS: [['ko','한국어','ko-KR'],['en','English','en-US'],['zh','中文','zh-CN'],['ja','日本語','ja-JP'],['ru','Русский','ru-RU'],['vi','Tiếng Việt','vi-VN']],
I: {
ko: {home:'홈',planner:'코스 짜기',bookings:'내 예약',hsearch:'패키지, 병원, 동네 검색',
heroH:'서울에서 관리받고, 가라앉은 얼굴로 돌아가는 일정',
heroP:'시술 날짜와 병원 동선, 회복 기간을 한 화면에서 맞춰요. 출국일까지 붓기가 남는 일정은 미리 알려 드려요',
cta1:'코스 직접 짜기',cta2:'패키지 보기',more:'전체 보기',none:'맞는 결과가 없어요. 검색어나 분류를 바꿔 보세요',
note:'패키지, 병원, 매장 이름과 가격은 모두 가상의 예시 데이터예요. 시술 여부와 간격은 의사 상담으로 정합니다.',
docs:'전문의 {0}명',back:'홈으로',recCal:'회복 달력',sched:'일정',procClin:'시술과 병원',incl:'포함',
tripStart:'여행 시작일',date:'날짜',guests:'인원',nights:'숙박 일수',person:'{0}명',night:'{0}박',
book:'예약 요청 담기',load:'내 일정으로 불러와 고치기',fineP:'시술 비용은 상담 뒤 확정돼요. ',fine:'담은 요청은 내 예약에서 확인해요',
bkSub:'담아 둔 예약 요청이에요. 이 프로토타입에서는 실제로 전송되지 않아요',bkNone:'아직 담은 예약이 없어요',total:'합계',notSent:'요청 전',myPlan:'직접 짠 시술 일정',procN:'시술 {0}개',fromN:'{0}부터 {1}일',seePlan:'코스 짜기에서 보기',
psearch:'병원, 동네, 시술 검색',all:'전체',sunOpen:'일요일 진료',sunClosed:'일요일 휴진',addDay:'추가할 날',recDays:'회복 약 {0}일',recNone:'회복 기간 거의 없음',min:'{0}분',add:'추가',added:'추가됨',noClinic:'맞는 병원이 없어요. 검색어나 분류를 바꿔 보세요',
plan:'내 일정',range:'{0} – {1} · {2}일, 마지막 날 출국',first:'첫날',period:'기간',nDays:'{0}일',
sProc:'시술',sCost:'예상 비용',sWarn:'확인할 점',sOk:'겹치는 일정',sNone:'없음',
depart:'출국',after:'출국 뒤 {0}일 더',rec:'회복 {0}일',noRec:'바로 일상',
emptyPlan:'아직 추가한 시술이 없어요. 지도에서 병원을 골라 보세요',depDay:'출국일',emptyDep:'출국일은 비워 두는 게 좋아요',emptyDay:'비어 있어요. 쉬거나 관광하는 날',
move:'이동 약 {0}분',copy:'일정 복사',clear:'모두 지우기',undo:'되돌리기',copied:'복사했어요',copyNo:'이 화면에서는 복사가 막혀 있어요',
recoH:'고민으로 일정 짜기',recoP:'회복이 긴 시술을 앞쪽에 두고, 출국 전에 가라앉도록 날짜와 병원을 배치해요. 기간 안에 회복이 안 되는 시술은 빼고 알려 드려요.',recoBtn:'추천 일정으로 바꾸기',
placed:'{0}개를 배치했어요',skipped:'이번 기간에선 뺐어요: {0}',pick:'고민을 하나 이상 골라 주세요',
route:'Day {0} 동선',stops:'{0}곳 · 이동 약 {1}분',noStops:'아직 일정 없음',
w1:'일요일 휴진인 병원이에요',w2:'진료시간 밖이에요 (평일 10:00–19:00, 토요일 15:00까지)',w3:'출국일까지 회복이 끝나지 않아요 (회복 약 {0}일)',w4:'같은 시술이 겹쳐 있어요',w5:'{0} 회복 중이에요 (Day {1}까지), 의사 상담 필요',w6:'필러 뒤 열 리프팅은 보통 2주 간격을 둬요. 리프팅을 먼저 받으세요',w7:'앞 일정에서 이동 시간이 모자라요 (약 {0}분 필요)',
han:'한강',lang:'언어',uP:'1인',uS:'세션',uN:'1박',del:'삭제',time:'시간',moveDay:'날짜 옮기기',dayN:'{0}일차'},
en: {home:'Home',planner:'Plan a course',bookings:'My bookings',hsearch:'Search packages, clinics, areas',
heroH:'Get treated in Seoul and fly home with calm skin',
heroP:'Line up treatment dates, clinic routes and recovery time on one screen. We flag any plan that leaves you swollen on departure day',
cta1:'Build my own course',cta2:'See packages',more:'See all',none:'No matches. Try another search or category',
note:'All package, clinic and shop names and prices are fictional sample data. Whether and when to have a treatment is decided with a doctor.',
docs:'{0} specialists',back:'Home',recCal:'Recovery calendar',sched:'Itinerary',procClin:'Treatments and clinics',incl:'Included',
tripStart:'Trip start',date:'Date',guests:'Guests',nights:'Nights',person:'{0} guest(s)',night:'{0} night(s)',
book:'Add booking request',load:'Open in my plan to edit',fineP:'Treatment costs are confirmed after consultation. ',fine:'Find your requests under My bookings',
bkSub:'Requests you have saved. Nothing is actually sent in this prototype',bkNone:'No saved requests yet',total:'Total',notSent:'Not sent',myPlan:'Your own treatment plan',procN:'{0} treatments',fromN:'{1} days from {0}',seePlan:'Open in planner',
psearch:'Search clinics, areas, treatments',all:'All',sunOpen:'Open Sundays',sunClosed:'Closed Sundays',addDay:'Add to',recDays:'About {0} days recovery',recNone:'Almost no downtime',min:'{0} min',add:'Add',added:'Added',noClinic:'No clinics match. Try another search or category',
plan:'My plan',range:'{0} – {1} · {2} days, departing on the last day',first:'First day',period:'Length',nDays:'{0} days',
sProc:'Treatments',sCost:'Estimated cost',sWarn:'To check',sOk:'Conflicts',sNone:'None',
depart:'Depart',after:'{0} more days after departure',rec:'{0} days recovery',noRec:'No downtime',
emptyPlan:'No treatments yet. Pick a clinic on the map',depDay:'Departure day',emptyDep:'Best to keep departure day free',emptyDay:'Free day for rest or sightseeing',
move:'About {0} min travel',copy:'Copy plan',clear:'Clear all',undo:'Undo',copied:'Copied',copyNo:'Copying is blocked on this screen',
recoH:'Plan by concern',recoP:'Longer-recovery treatments go first so you have settled before departure. Treatments that cannot heal within your stay are left out and listed.',recoBtn:'Replace with suggested plan',
placed:'Placed {0}',skipped:'Left out for this stay: {0}',pick:'Choose at least one concern',
route:'Day {0} route',stops:'{0} stops · about {1} min travel',noStops:'Nothing planned yet',
w1:'This clinic is closed on Sundays',w2:'Outside opening hours (weekdays 10:00–19:00, Saturdays until 15:00)',w3:'Recovery will not finish by departure (about {0} days)',w4:'The same treatment is booked twice',w5:'Still recovering from {0} (until Day {1}), ask the doctor',w6:'Heat-based lifting usually waits 2 weeks after filler. Have the lifting first',w7:'Not enough travel time from the previous stop (about {0} min needed)',
han:'Han River',lang:'Language',uP:'person',uS:'session',uN:'night',del:'Remove',time:'Time',moveDay:'Move to day',dayN:'Day {0}'},
zh: {home:'首页',planner:'定制行程',bookings:'我的预约',hsearch:'搜索套餐、医院、地区',
heroH:'在首尔做护理，带着消肿的脸回家',
heroP:'在一个页面里对齐治疗日期、医院路线和恢复期。出发当天还没消肿的安排会提前提醒',
cta1:'自己安排行程',cta2:'查看套餐',more:'查看全部',none:'没有匹配的结果，请更换关键词或分类',
note:'套餐、医院和店铺的名称与价格均为虚构示例数据。是否治疗及间隔须经医生面诊决定。',
docs:'专科医生{0}名',back:'返回首页',recCal:'恢复日历',sched:'行程',procClin:'项目与医院',incl:'包含',
tripStart:'出行开始日',date:'日期',guests:'人数',nights:'住宿晚数',person:'{0}人',night:'{0}晚',
book:'加入预约申请',load:'导入我的行程并修改',fineP:'治疗费用在面诊后确定。',fine:'已加入的申请可在“我的预约”查看',
bkSub:'这是你保存的预约申请。本原型不会实际发送',bkNone:'还没有保存的预约',total:'合计',notSent:'未发送',myPlan:'自己安排的治疗行程',procN:'{0}个项目',fromN:'{0}起{1}天',seePlan:'在定制行程中查看',
psearch:'搜索医院、地区、项目',all:'全部',sunOpen:'周日营业',sunClosed:'周日休息',addDay:'添加到',recDays:'恢复约{0}天',recNone:'几乎无恢复期',min:'{0}分钟',add:'添加',added:'已添加',noClinic:'没有匹配的医院，请更换关键词或分类',
plan:'我的行程',range:'{0} – {1} · {2}天，最后一天出发',first:'第一天',period:'天数',nDays:'{0}天',
sProc:'项目',sCost:'预计费用',sWarn:'需确认',sOk:'冲突',sNone:'无',
depart:'出发',after:'出发后还需{0}天',rec:'恢复{0}天',noRec:'当天恢复',
emptyPlan:'还没有添加项目，请在地图上选择医院',depDay:'出发日',emptyDep:'出发日最好留空',emptyDay:'空闲，休息或观光',
move:'移动约{0}分钟',copy:'复制行程',clear:'全部清除',undo:'撤销',copied:'已复制',copyNo:'此页面无法复制',
recoH:'按肌肤问题安排',recoP:'恢复期长的项目排在前面，让你在出发前消肿。停留期内无法恢复的项目会被排除并告知。',recoBtn:'替换为推荐行程',
placed:'已安排{0}个',skipped:'本次未安排：{0}',pick:'请至少选择一个问题',
route:'第{0}天路线',stops:'{0}处 · 移动约{1}分钟',noStops:'暂无安排',
w1:'该医院周日休息',w2:'不在营业时间内（平日10:00–19:00，周六至15:00）',w3:'出发前恢复期未结束（恢复约{0}天）',w4:'同一项目重复',w5:'{0}仍在恢复中（至第{1}天），需咨询医生',w6:'填充后做热提升通常需间隔2周，请先做提升',w7:'与上一项之间移动时间不足（约需{0}分钟）',
han:'汉江',lang:'语言',uP:'人',uS:'次',uN:'晚',del:'删除',time:'时间',moveDay:'移动日期',dayN:'第{0}天'},
ja: {home:'ホーム',planner:'コース作成',bookings:'予約リスト',hsearch:'パッケージ、病院、エリアを検索',
heroH:'ソウルでケアを受けて、落ち着いた肌で帰る日程',
heroP:'施術日、病院の動線、回復期間を1画面で調整。出国日に腫れが残る日程は事前にお知らせします',
cta1:'自分でコースを作る',cta2:'パッケージを見る',more:'すべて見る',none:'該当する結果がありません。検索語やカテゴリを変えてください',
note:'パッケージ、病院、店舗の名称と価格はすべて架空のサンプルです。施術の可否と間隔は医師の診察で決まります。',
docs:'専門医{0}名',back:'ホームへ',recCal:'回復カレンダー',sched:'日程',procClin:'施術と病院',incl:'含まれるもの',
tripStart:'旅行開始日',date:'日付',guests:'人数',nights:'宿泊数',person:'{0}名',night:'{0}泊',
book:'予約リクエストに追加',load:'マイ日程に読み込んで編集',fineP:'施術費用は診察後に確定します。',fine:'追加したリクエストは予約リストで確認できます',
bkSub:'保存した予約リクエストです。このプロトタイプでは実際には送信されません',bkNone:'保存した予約はまだありません',total:'合計',notSent:'未送信',myPlan:'自分で組んだ施術日程',procN:'施術{0}件',fromN:'{0}から{1}日間',seePlan:'コース作成で見る',
psearch:'病院、エリア、施術を検索',all:'すべて',sunOpen:'日曜診療',sunClosed:'日曜休診',addDay:'追加する日',recDays:'回復 約{0}日',recNone:'ダウンタイムほぼなし',min:'{0}分',add:'追加',added:'追加済み',noClinic:'該当する病院がありません。検索語やカテゴリを変えてください',
plan:'マイ日程',range:'{0} – {1} · {2}日間、最終日に出国',first:'初日',period:'期間',nDays:'{0}日',
sProc:'施術',sCost:'予想費用',sWarn:'要確認',sOk:'重複',sNone:'なし',
depart:'出国',after:'出国後さらに{0}日',rec:'回復{0}日',noRec:'すぐ日常へ',
emptyPlan:'まだ施術がありません。地図から病院を選んでください',depDay:'出国日',emptyDep:'出国日は空けておくのがおすすめ',emptyDay:'予定なし。休息や観光の日',
move:'移動 約{0}分',copy:'日程をコピー',clear:'すべて削除',undo:'元に戻す',copied:'コピーしました',copyNo:'この画面ではコピーできません',
recoH:'悩みから日程を作る',recoP:'回復の長い施術を前半に置き、出国前に落ち着くよう日付と病院を配置します。期間内に回復しない施術は除外してお知らせします。',recoBtn:'おすすめ日程に置き換える',
placed:'{0}件を配置しました',skipped:'今回は除外：{0}',pick:'悩みを1つ以上選んでください',
route:'Day {0} の動線',stops:'{0}か所 · 移動 約{1}分',noStops:'予定なし',
w1:'日曜休診の病院です',w2:'診療時間外です（平日10:00–19:00、土曜は15:00まで）',w3:'出国日までに回復が終わりません（回復 約{0}日）',w4:'同じ施術が重複しています',w5:'{0}の回復中です（Day {1}まで）。医師に相談してください',w6:'フィラー後の熱リフトは通常2週間あけます。リフトを先に受けてください',w7:'前の予定からの移動時間が足りません（約{0}分必要）',
han:'漢江',lang:'言語',uP:'1名',uS:'1回',uN:'1泊',del:'削除',time:'時間',moveDay:'日付を変更',dayN:'{0}日目'},
ru: {home:'Главная',planner:'Составить курс',bookings:'Мои заявки',hsearch:'Поиск: пакеты, клиники, районы',
heroH:'Процедуры в Сеуле и возвращение домой без отёков',
heroP:'Даты процедур, маршрут между клиниками и восстановление на одном экране. Предупредим, если к вылету отёк не успеет сойти',
cta1:'Составить свой курс',cta2:'Смотреть пакеты',more:'Все',none:'Ничего не найдено. Измените запрос или категорию',
note:'Названия и цены пакетов, клиник и салонов вымышлены для примера. Возможность и интервалы процедур определяет врач на консультации.',
docs:'Специалистов: {0}',back:'На главную',recCal:'Календарь восстановления',sched:'Программа',procClin:'Процедуры и клиники',incl:'Включено',
tripStart:'Начало поездки',date:'Дата',guests:'Гости',nights:'Ночей',person:'{0} чел.',night:'{0} ноч.',
book:'Добавить заявку',load:'Открыть в моём плане',fineP:'Стоимость процедур уточняется после консультации. ',fine:'Заявки хранятся в разделе «Мои заявки»',
bkSub:'Сохранённые заявки. В прототипе они никуда не отправляются',bkNone:'Заявок пока нет',total:'Итого',notSent:'Не отправлено',myPlan:'Ваш план процедур',procN:'Процедур: {0}',fromN:'с {0}, дней: {1}',seePlan:'Открыть в планировщике',
psearch:'Поиск: клиники, районы, процедуры',all:'Все',sunOpen:'Работает в воскресенье',sunClosed:'Воскресенье — выходной',addDay:'Добавить на',recDays:'Восстановление около {0} дн.',recNone:'Почти без восстановления',min:'{0} мин',add:'Добавить',added:'Добавлено',noClinic:'Клиник не найдено. Измените запрос или категорию',
plan:'Мой план',range:'{0} – {1} · {2} дн., вылет в последний день',first:'Первый день',period:'Срок',nDays:'{0} дн.',
sProc:'Процедуры',sCost:'Примерная стоимость',sWarn:'Проверить',sOk:'Конфликты',sNone:'Нет',
depart:'Вылет',after:'ещё {0} дн. после вылета',rec:'{0} дн. восстановления',noRec:'Без восстановления',
emptyPlan:'Процедур пока нет. Выберите клинику на карте',depDay:'День вылета',emptyDep:'День вылета лучше оставить свободным',emptyDay:'Свободный день: отдых или прогулки',
move:'Дорога около {0} мин',copy:'Скопировать план',clear:'Очистить всё',undo:'Отменить',copied:'Скопировано',copyNo:'Копирование здесь недоступно',
recoH:'План по проблеме кожи',recoP:'Процедуры с долгим восстановлением ставим в начало, чтобы к вылету всё сошло. То, что не успеет зажить за поездку, исключаем и сообщаем об этом.',recoBtn:'Заменить на предложенный план',
placed:'Размещено: {0}',skipped:'Не вошло в эту поездку: {0}',pick:'Выберите хотя бы одну проблему',
route:'Маршрут на Day {0}',stops:'Мест: {0} · дорога около {1} мин',noStops:'Пока пусто',
w1:'В воскресенье клиника закрыта',w2:'Вне часов работы (будни 10:00–19:00, суббота до 15:00)',w3:'Восстановление не закончится к вылету (около {0} дн.)',w4:'Процедура повторяется',w5:'Идёт восстановление после «{0}» (до Day {1}), нужна консультация врача',w6:'После филлера тепловой лифтинг обычно делают через 2 недели. Сначала лифтинг',w7:'Не хватает времени на дорогу (нужно около {0} мин)',
han:'Ханган',lang:'Язык',uP:'чел.',uS:'сеанс',uN:'ночь',del:'Удалить',time:'Время',moveDay:'Перенести на день',dayN:'День {0}'},
vi: {home:'Trang chủ',planner:'Lên lịch trình',bookings:'Yêu cầu của tôi',hsearch:'Tìm gói, phòng khám, khu vực',
heroH:'Chăm sóc da ở Seoul và về nhà với làn da đã dịu',
heroP:'Sắp xếp ngày điều trị, đường đi giữa các phòng khám và thời gian hồi phục trên một màn hình. Lịch nào còn sưng vào ngày bay sẽ được báo trước',
cta1:'Tự lên lịch trình',cta2:'Xem các gói',more:'Xem tất cả',none:'Không có kết quả. Hãy đổi từ khóa hoặc danh mục',
note:'Tên và giá của gói, phòng khám, cửa hàng đều là dữ liệu mẫu hư cấu. Việc điều trị và khoảng cách giữa các lần do bác sĩ quyết định sau khi thăm khám.',
docs:'{0} bác sĩ chuyên khoa',back:'Về trang chủ',recCal:'Lịch hồi phục',sched:'Lịch trình',procClin:'Liệu trình và phòng khám',incl:'Bao gồm',
tripStart:'Ngày bắt đầu',date:'Ngày',guests:'Số người',nights:'Số đêm',person:'{0} người',night:'{0} đêm',
book:'Thêm yêu cầu đặt chỗ',load:'Mở trong lịch của tôi để sửa',fineP:'Chi phí điều trị được xác nhận sau khi tư vấn. ',fine:'Xem các yêu cầu đã thêm trong mục Yêu cầu của tôi',
bkSub:'Các yêu cầu bạn đã lưu. Bản thử nghiệm này không gửi đi thật',bkNone:'Chưa có yêu cầu nào',total:'Tổng',notSent:'Chưa gửi',myPlan:'Lịch điều trị tự lên',procN:'{0} liệu trình',fromN:'{1} ngày từ {0}',seePlan:'Mở trong lịch trình',
psearch:'Tìm phòng khám, khu vực, liệu trình',all:'Tất cả',sunOpen:'Mở Chủ nhật',sunClosed:'Nghỉ Chủ nhật',addDay:'Thêm vào',recDays:'Hồi phục khoảng {0} ngày',recNone:'Hầu như không cần nghỉ',min:'{0} phút',add:'Thêm',added:'Đã thêm',noClinic:'Không có phòng khám phù hợp. Hãy đổi từ khóa hoặc danh mục',
plan:'Lịch của tôi',range:'{0} – {1} · {2} ngày, bay vào ngày cuối',first:'Ngày đầu',period:'Thời gian',nDays:'{0} ngày',
sProc:'Liệu trình',sCost:'Chi phí dự kiến',sWarn:'Cần kiểm tra',sOk:'Trùng lịch',sNone:'Không',
depart:'Bay',after:'thêm {0} ngày sau khi bay',rec:'hồi phục {0} ngày',noRec:'Sinh hoạt ngay',
emptyPlan:'Chưa có liệu trình. Hãy chọn phòng khám trên bản đồ',depDay:'Ngày bay',emptyDep:'Nên để trống ngày bay',emptyDay:'Trống, nghỉ ngơi hoặc tham quan',
move:'Di chuyển khoảng {0} phút',copy:'Sao chép lịch',clear:'Xóa tất cả',undo:'Hoàn tác',copied:'Đã sao chép',copyNo:'Màn hình này không cho sao chép',
recoH:'Lên lịch theo vấn đề da',recoP:'Liệu trình hồi phục lâu được xếp trước để da kịp dịu trước ngày bay. Liệu trình không kịp hồi phục sẽ bị loại và được thông báo.',recoBtn:'Thay bằng lịch gợi ý',
placed:'Đã xếp {0} liệu trình',skipped:'Không xếp trong chuyến này: {0}',pick:'Hãy chọn ít nhất một vấn đề',
route:'Lộ trình Day {0}',stops:'{0} điểm · di chuyển khoảng {1} phút',noStops:'Chưa có lịch',
w1:'Phòng khám nghỉ Chủ nhật',w2:'Ngoài giờ làm việc (ngày thường 10:00–19:00, thứ Bảy đến 15:00)',w3:'Chưa hồi phục xong trước ngày bay (khoảng {0} ngày)',w4:'Trùng cùng một liệu trình',w5:'Đang hồi phục sau {0} (đến Day {1}), cần hỏi bác sĩ',w6:'Sau filler thường chờ 2 tuần mới nâng cơ bằng nhiệt. Hãy nâng cơ trước',w7:'Không đủ thời gian di chuyển từ điểm trước (cần khoảng {0} phút)',
han:'Sông Hàn',lang:'Ngôn ngữ',uP:'người',uS:'buổi',uN:'đêm',del:'Xóa',time:'Giờ',moveDay:'Chuyển ngày',dayN:'Ngày {0}'}
},
/* D: hc = home categories (9), cat = treatment families (5), con = concerns (5), pn/pt = treatment names and tips (12),
   pk = package names (4), days = itinerary per package [title, detail], inc = inclusions (9), ld = listing descriptions (18) */
D: {
ko: {hc:['전체','패키지','피부과','퍼스널 컬러','헤어','메이크업','네일','숙박','맛집'],
cat:['레이저·색소','리프팅','여드름·흉터','보톡스·필러','스킨케어'],con:['기미·잡티','탄력·처짐','여드름·흉터','주름','피부결·광채'],
pn:['피코토닝','IPL','점·검버섯 제거','HIFU 리프팅','고주파(RF) 리프팅','실 리프팅','여드름 압출·관리','프락셔널 레이저(흉터)','보툴리눔 톡신(주름)','필러(팔자·입술)','스킨부스터','아쿠아필·진정 관리'],
pt:['직후 붉은기 몇 시간, 자외선 차단 필수','색소가 진해졌다가 5~7일에 떨어져요','딱지 7~10일, 습윤밴드 부착','샷 수와 부위에 따라 가격 차이가 커요','붓기와 붉은기 1~2일','붓기와 멍 3~7일, 입 크게 벌리기 주의','압출 자국 하루 정도','붉은기와 각질 5~7일','4시간 눕지 않기, 효과는 3~7일 뒤','붓기와 멍 1~3일','주사 자국(엠보) 1~2일','바로 화장 가능'],
pk:['첫 피부 관리 2박 3일','탄력 집중 4박 5일','맑은 톤 3박 4일','흉터 케어 6박 7일'],
days:[[['도착과 피부 상담','공항에서 숙소로 이동, 오후에 상담과 진정 관리'],['톤 관리와 퍼스널 컬러','오전 피코토닝, 오후 퍼스널 컬러 진단'],['쇼핑 뒤 출국','화장품 쇼핑 동행, 공항 이동']],
[['도착과 리프팅','오후 상담 뒤 HIFU 리프팅, 저녁은 숙소 근처에서'],['쉬는 날','한강 산책과 가로수길, 사우나와 음주는 피해요'],['스킨부스터와 헤어','오전 스킨부스터, 오후 헤어 스타일링'],['메이크업과 사진','주사 자국이 가라앉는 날, 메이크업 뒤 프로필 촬영'],['출국','공항 이동']],
[['도착과 IPL','오후 상담 뒤 IPL, 자외선 차단제 챙기기'],['쉬는 날','홍대와 연남 산책, 색소가 진해 보여도 정상이에요'],['토닝과 진정 관리','오전 피코토닝과 진정 관리, 오후 퍼스널 컬러'],['출국','공항 이동']],
[['도착과 프락셔널 레이저','오후 상담 뒤 시술, 재생 크림과 안내지 수령'],['숙소에서 쉬기','붉은기가 가장 강한 날, 세안은 물로만'],['가벼운 외출','성수 카페, 모자와 자외선 차단'],['진정 관리','각질이 올라오는 시기, 병원에서 진정 관리'],['쉬는 날','서울숲 산책'],['톡신과 경과 확인','회복 확인 뒤 주름 톡신'],['출국','공항 이동']]],
inc:['통역 동행','공항 왕복 이동','피부 상담','퍼스널 컬러 진단','숙소 {0}박','헤어·메이크업 1회','프로필 촬영','경과 확인 2회','재생 크림'],
ld:['드레이프 진단 약 90분, 결과지를 영어와 일본어로 받아요','1:1 진단과 메이크업 색 추천, 약 2시간','친구와 함께 받는 2인 진단도 있어요','샴푸와 드라이, 영어 상담 가능','시술 뒤 두피에 자극이 적은 드라이 위주','커트와 스타일링, 약 90분','촬영용 메이크업, 헤어 포함 약 2시간','퍼스널 컬러 결과에 맞춘 데일리 메이크업','레이저 뒤 피부에 맞춘 저자극 제품 사용','젤 네일 기본, 약 60분','케어와 원컬러','아트 디자인 상담 포함','명동 병원가까지 걸어서 5분, 암막 커튼','강남과 압구정 병원까지 차로 10분 안쪽','조용한 한옥, 회복하는 날 쉬기 좋아요','시술 뒤 먹기 편한 죽과 계란찜','맵지 않은 한정식, 1인 상차림','따뜻한 국수, 혼자 가기 편해요']},
en: {hc:['All','Packages','Dermatology','Personal color','Hair','Makeup','Nails','Stay','Food'],
cat:['Laser · pigment','Lifting','Acne · scars','Botox · filler','Skincare'],con:['Dark spots','Sagging','Acne · scars','Wrinkles','Texture · glow'],
pn:['Pico toning','IPL','Mole and age-spot removal','HIFU lifting','RF lifting','Thread lift','Acne extraction care','Fractional laser (scars)','Botulinum toxin (wrinkles)','Filler (smile lines, lips)','Skin booster','Aqua peel and soothing care'],
pt:['Redness for a few hours, sunscreen is a must','Spots darken, then flake off in 5–7 days','Scabs for 7–10 days, keep the patch on','Price varies a lot by shots and area','Swelling and redness for 1–2 days','Swelling and bruising 3–7 days, avoid opening wide','Extraction marks for about a day','Redness and peeling for 5–7 days','Stay upright for 4 hours, effect shows in 3–7 days','Swelling and bruising for 1–3 days','Injection bumps for 1–2 days','Makeup is fine right after'],
pk:['First skin care, 3 days','Firmness focus, 5 days','Clear tone, 4 days','Scar care, 7 days'],
days:[[['Arrival and skin consultation','Transfer from the airport, afternoon consultation and soothing care'],['Tone care and personal color','Pico toning in the morning, personal color analysis in the afternoon'],['Shopping, then departure','Guided cosmetics shopping, airport transfer']],
[['Arrival and lifting','HIFU lifting after an afternoon consultation, dinner near the hotel'],['Rest day','Han River walk and Garosu-gil, skip saunas and alcohol'],['Skin booster and hair','Skin booster in the morning, hair styling in the afternoon'],['Makeup and photos','Injection bumps have settled, makeup then a profile shoot'],['Departure','Airport transfer']],
[['Arrival and IPL','IPL after an afternoon consultation, bring sunscreen'],['Rest day','Stroll Hongdae and Yeonnam, darker spots are normal'],['Toning and soothing care','Pico toning and soothing care in the morning, personal color in the afternoon'],['Departure','Airport transfer']],
[['Arrival and fractional laser','Treatment after an afternoon consultation, pick up recovery cream and the aftercare sheet'],['Rest at the hotel','The reddest day, wash with water only'],['Light outing','Seongsu cafes with a hat and sunscreen'],['Soothing care','Peeling begins, soothing care at the clinic'],['Rest day','Seoul Forest walk'],['Toxin and check-up','Wrinkle toxin after a recovery check'],['Departure','Airport transfer']]],
inc:['Interpreter escort','Airport transfers','Skin consultation','Personal color analysis','{0} nights stay','Hair and makeup, once','Profile shoot','2 check-ups','Recovery cream'],
ld:['Drape analysis, about 90 min, results sheet in English or Japanese','One-to-one analysis with makeup shade picks, about 2 hours','Two-person sessions with a friend available','Shampoo and blow-dry, English consultation','Gentle blow-dry styling, kind to the scalp after treatments','Cut and styling, about 90 min','Photo-ready makeup with hair, about 2 hours','Everyday makeup matched to your personal color','Low-irritation products suited to skin after laser','Basic gel nails, about 60 min','Care and one color','Includes an art design consultation','5-minute walk to Myeongdong clinics, blackout curtains','Under 10 minutes by car to Gangnam and Apgujeong clinics','Quiet hanok, good for recovery days','Porridge and steamed egg, easy to eat after treatment','Mild Korean set meals, solo trays','Warm noodles, easy to visit alone']},
zh: {hc:['全部','套餐','皮肤科','个人色彩','美发','化妆','美甲','住宿','美食'],
cat:['激光·色素','提升','痘痘·疤痕','肉毒·填充','皮肤护理'],con:['色斑','松弛','痘痘·疤痕','皱纹','肤质·光泽'],
pn:['皮秒嫩肤','IPL光子','祛痣·祛老年斑','HIFU提升','射频(RF)提升','线雕提升','痘痘清理护理','点阵激光（疤痕）','肉毒素（皱纹）','填充（法令纹·唇）','水光针','水氧焕肤·舒缓护理'],
pt:['术后泛红数小时，务必防晒','色斑先变深，5–7天后脱落','结痂7–10天，贴人工皮','价格因发数和部位差异很大','肿胀泛红1–2天','肿胀淤青3–7天，避免张大嘴','清痘痕迹约一天','泛红脱皮5–7天','4小时内不要平躺，3–7天后见效','肿胀淤青1–3天','针眼凸起1–2天','术后即可化妆'],
pk:['初次护肤 3天2晚','紧致集中 5天4晚','透亮肤色 4天3晚','疤痕护理 7天6晚'],
days:[[['抵达与皮肤面诊','机场接送至住处，下午面诊和舒缓护理'],['肤色护理与个人色彩','上午皮秒嫩肤，下午个人色彩诊断'],['购物后出发','陪同选购化妆品，送机']],
[['抵达与提升','下午面诊后做HIFU提升，晚餐在住处附近'],['休息日','汉江散步和林荫道，避免桑拿和饮酒'],['水光针与美发','上午水光针，下午美发造型'],['化妆与拍照','针眼消退的一天，化妆后拍形象照'],['出发','送机']],
[['抵达与IPL','下午面诊后做IPL，记得带防晒'],['休息日','逛弘大和延南，色斑看起来变深是正常的'],['嫩肤与舒缓护理','上午皮秒嫩肤和舒缓护理，下午个人色彩'],['出发','送机']],
[['抵达与点阵激光','下午面诊后治疗，领取修复霜和护理说明'],['在住处休息','泛红最明显的一天，只用清水洗脸'],['轻松外出','圣水咖啡馆，戴帽子并防晒'],['舒缓护理','开始脱皮，到医院做舒缓护理'],['休息日','首尔林散步'],['肉毒素与复查','确认恢复后注射除皱肉毒素'],['出发','送机']]],
inc:['翻译陪同','机场往返接送','皮肤面诊','个人色彩诊断','住宿{0}晚','美发化妆1次','形象照拍摄','复查2次','修复霜'],
ld:['色布诊断约90分钟，提供英文和日文结果单','一对一诊断并推荐彩妆色号，约2小时','也可与朋友一起做双人诊断','洗发吹干，可英语沟通','术后对头皮刺激小的吹干造型','剪发与造型，约90分钟','拍摄妆容含发型，约2小时','按个人色彩结果设计的日常妆','使用适合激光后肌肤的低刺激产品','基础光疗甲，约60分钟','护理与单色','含美甲设计咨询','步行5分钟到明洞医院街，遮光窗帘','到江南和狎鸥亭的医院车程10分钟内','安静的韩屋，适合恢复日休息','术后容易入口的粥和蒸蛋','不辣的韩定食，一人份套餐','热汤面，一个人去也方便']},
ja: {hc:['すべて','パッケージ','皮膚科','パーソナルカラー','ヘア','メイク','ネイル','宿泊','グルメ'],
cat:['レーザー·色素','リフティング','ニキビ·傷跡','ボトックス·フィラー','スキンケア'],con:['シミ·くすみ','たるみ','ニキビ·傷跡','シワ','キメ·ツヤ'],
pn:['ピコトーニング','IPL','ほくろ·シミ除去','HIFUリフティング','高周波(RF)リフティング','糸リフト','ニキビ圧出ケア','フラクショナルレーザー（傷跡）','ボツリヌストキシン（シワ）','フィラー（ほうれい線·唇）','スキンブースター','アクアピール·鎮静ケア'],
pt:['直後に数時間の赤み、日焼け止め必須','色素が濃くなり5〜7日で剥がれます','かさぶた7〜10日、保護テープを貼ります','ショット数と部位で価格差が大きいです','腫れと赤み1〜2日','腫れと内出血3〜7日、口を大きく開けない','圧出跡は1日ほど','赤みと皮むけ5〜7日','4時間は横にならない、効果は3〜7日後','腫れと内出血1〜3日','注射跡のふくらみ1〜2日','すぐメイク可能'],
pk:['はじめての肌ケア 2泊3日','ハリ集中 4泊5日','透明感トーン 3泊4日','傷跡ケア 6泊7日'],
days:[[['到着と肌カウンセリング','空港から宿へ移動、午後にカウンセリングと鎮静ケア'],['トーンケアとパーソナルカラー','午前ピコトーニング、午後パーソナルカラー診断'],['買い物のあと出国','コスメショッピング同行、空港へ移動']],
[['到着とリフティング','午後のカウンセリング後にHIFU、夕食は宿の近くで'],['休養日','漢江散歩とカロスキル、サウナと飲酒は控えます'],['スキンブースターとヘア','午前スキンブースター、午後ヘアスタイリング'],['メイクと撮影','注射跡が落ち着く日、メイク後にプロフィール撮影'],['出国','空港へ移動']],
[['到着とIPL','午後のカウンセリング後にIPL、日焼け止めを忘れずに'],['休養日','弘大と延南を散歩、色素が濃く見えても正常です'],['トーニングと鎮静ケア','午前ピコトーニングと鎮静ケア、午後パーソナルカラー'],['出国','空港へ移動']],
[['到着とフラクショナルレーザー','午後のカウンセリング後に施術、再生クリームと案内書を受け取り'],['宿で休む','赤みが最も強い日、洗顔は水だけ'],['軽い外出','聖水のカフェ、帽子と日焼け止め'],['鎮静ケア','皮むけが始まる時期、病院で鎮静ケア'],['休養日','ソウルの森を散歩'],['トキシンと経過チェック','回復を確認してシワのトキシン'],['出国','空港へ移動']]],
inc:['通訳同行','空港送迎（往復）','肌カウンセリング','パーソナルカラー診断','宿泊{0}泊','ヘア·メイク1回','プロフィール撮影','経過チェック2回','再生クリーム'],
ld:['ドレープ診断 約90分、結果シートは英語と日本語','1対1の診断とメイクカラー提案、約2時間','友人と受ける2人診断もあります','シャンプーとブロー、英語対応可','施術後の頭皮にやさしいブロー中心','カットとスタイリング、約90分','撮影用メイク、ヘア込みで約2時間','パーソナルカラーに合わせたデイリーメイク','レーザー後の肌に合わせた低刺激コスメを使用','ジェルネイル基本、約60分','ケアとワンカラー','アートデザインの相談込み','明洞の病院街まで徒歩5分、遮光カーテン','江南と狎鴎亭の病院まで車で10分以内','静かな韓屋、回復日の休息に','施術後に食べやすいお粥と茶碗蒸し','辛くない韓定食、1人膳','温かい麺、1人でも入りやすい']},
ru: {hc:['Все','Пакеты','Дерматология','Цветотип','Волосы','Макияж','Маникюр','Жильё','Еда'],
cat:['Лазер · пигмент','Лифтинг','Акне · рубцы','Ботокс · филлер','Уход'],con:['Пигментация','Потеря упругости','Акне · рубцы','Морщины','Текстура · сияние'],
pn:['Пико-тонинг','IPL','Удаление родинок и пятен','HIFU-лифтинг','RF-лифтинг','Нитевой лифтинг','Чистка при акне','Фракционный лазер (рубцы)','Ботулотоксин (морщины)','Филлер (носогубные, губы)','Скинбустер','Аквапилинг и успокаивающий уход'],
pt:['Покраснение на несколько часов, обязательно SPF','Пятна темнеют и сходят за 5–7 дней','Корочки 7–10 дней, носить пластырь','Цена сильно зависит от числа импульсов и зоны','Отёк и покраснение 1–2 дня','Отёк и синяки 3–7 дней, не открывать широко рот','Следы около суток','Покраснение и шелушение 5–7 дней','4 часа не ложиться, эффект через 3–7 дней','Отёк и синяки 1–3 дня','Папулы от уколов 1–2 дня','Макияж можно сразу'],
pk:['Первый уход за кожей, 3 дня','Упругость, 5 дней','Ровный тон, 4 дня','Работа с рубцами, 7 дней'],
days:[[['Прилёт и консультация','Трансфер из аэропорта, днём консультация и успокаивающий уход'],['Тон кожи и цветотип','Утром пико-тонинг, днём определение цветотипа'],['Покупки и вылет','Шопинг косметики с сопровождением, трансфер в аэропорт']],
[['Прилёт и лифтинг','HIFU после дневной консультации, ужин рядом с отелем'],['День отдыха','Прогулка у Хангана и Гаросу-гиль, без сауны и алкоголя'],['Скинбустер и волосы','Утром скинбустер, днём укладка'],['Макияж и съёмка','Папулы уже сошли, макияж и портретная съёмка'],['Вылет','Трансфер в аэропорт']],
[['Прилёт и IPL','IPL после дневной консультации, возьмите SPF'],['День отдыха','Прогулка по Хондэ и Ённаму, потемнение пятен — это нормально'],['Тонинг и успокаивающий уход','Утром пико-тонинг и уход, днём цветотип'],['Вылет','Трансфер в аэропорт']],
[['Прилёт и фракционный лазер','Процедура после дневной консультации, выдаём крем и памятку'],['Отдых в отеле','Самый красный день, умываться только водой'],['Короткая прогулка','Кафе в Сонсу, головной убор и SPF'],['Успокаивающий уход','Начинается шелушение, уход в клинике'],['День отдыха','Прогулка в Сеульском лесу'],['Токсин и осмотр','Ботулотоксин после контрольного осмотра'],['Вылет','Трансфер в аэропорт']]],
inc:['Сопровождение переводчика','Трансфер из аэропорта и обратно','Консультация по коже','Определение цветотипа','Проживание, ночей: {0}','Причёска и макияж, 1 раз','Портретная съёмка','2 контрольных осмотра','Восстанавливающий крем'],
ld:['Диагностика с тканями около 90 мин, результат на английском или японском','Индивидуальная диагностика и подбор оттенков, около 2 часов','Можно пройти вдвоём с подругой','Мытьё и укладка, консультация на английском','Щадящая укладка, бережно к коже головы после процедур','Стрижка и укладка, около 90 мин','Макияж для съёмки с причёской, около 2 часов','Повседневный макияж под ваш цветотип','Мягкие средства для кожи после лазера','Базовый гель-лак, около 60 мин','Уход и один цвет','Консультация по дизайну включена','5 минут пешком до клиник Мёндона, плотные шторы','До клиник Каннама и Апкучжона меньше 10 минут на машине','Тихий ханок, удобно в дни восстановления','Каша и паровой омлет, легко есть после процедур','Неострые корейские сеты на одного','Тёплая лапша, удобно зайти одному']},
vi: {hc:['Tất cả','Gói','Da liễu','Màu cá nhân','Tóc','Trang điểm','Móng','Lưu trú','Ăn uống'],
cat:['Laser · sắc tố','Nâng cơ','Mụn · sẹo','Botox · filler','Chăm sóc da'],con:['Nám · đốm','Chảy xệ','Mụn · sẹo','Nếp nhăn','Bề mặt · độ sáng'],
pn:['Pico toning','IPL','Tẩy nốt ruồi, đồi mồi','Nâng cơ HIFU','Nâng cơ RF','Căng chỉ','Lấy nhân mụn','Laser fractional (sẹo)','Botulinum toxin (nếp nhăn)','Filler (rãnh cười, môi)','Skin booster','Aqua peel và làm dịu'],
pt:['Đỏ vài giờ sau khi làm, bắt buộc chống nắng','Đốm sậm lại rồi bong sau 5–7 ngày','Đóng vảy 7–10 ngày, dán miếng bảo vệ','Giá chênh nhiều theo số shot và vùng','Sưng đỏ 1–2 ngày','Sưng bầm 3–7 ngày, tránh há miệng to','Vết nặn khoảng một ngày','Đỏ và bong da 5–7 ngày','Không nằm trong 4 giờ, hiệu quả sau 3–7 ngày','Sưng bầm 1–3 ngày','Nốt tiêm nổi 1–2 ngày','Trang điểm được ngay'],
pk:['Chăm da lần đầu, 3 ngày 2 đêm','Tập trung săn chắc, 5 ngày 4 đêm','Da sáng đều, 4 ngày 3 đêm','Chăm sóc sẹo, 7 ngày 6 đêm'],
days:[[['Đến nơi và tư vấn da','Đón từ sân bay về chỗ ở, buổi chiều tư vấn và làm dịu da'],['Chăm sóc tông da và màu cá nhân','Sáng pico toning, chiều phân tích màu cá nhân'],['Mua sắm rồi ra sân bay','Đi mua mỹ phẩm có người đi cùng, đưa ra sân bay']],
[['Đến nơi và nâng cơ','Nâng cơ HIFU sau buổi tư vấn chiều, ăn tối gần chỗ ở'],['Ngày nghỉ','Dạo sông Hàn và Garosu-gil, tránh xông hơi và rượu bia'],['Skin booster và làm tóc','Sáng skin booster, chiều tạo kiểu tóc'],['Trang điểm và chụp ảnh','Nốt tiêm đã lặn, trang điểm rồi chụp ảnh chân dung'],['Ra sân bay','Đưa ra sân bay']],
[['Đến nơi và IPL','IPL sau buổi tư vấn chiều, nhớ mang kem chống nắng'],['Ngày nghỉ','Dạo Hongdae và Yeonnam, đốm sậm hơn là bình thường'],['Toning và làm dịu','Sáng pico toning và làm dịu, chiều màu cá nhân'],['Ra sân bay','Đưa ra sân bay']],
[['Đến nơi và laser fractional','Điều trị sau buổi tư vấn chiều, nhận kem phục hồi và hướng dẫn chăm sóc'],['Nghỉ tại chỗ ở','Ngày đỏ nhất, chỉ rửa mặt bằng nước'],['Ra ngoài nhẹ nhàng','Cà phê ở Seongsu, đội mũ và chống nắng'],['Làm dịu da','Da bắt đầu bong, làm dịu tại phòng khám'],['Ngày nghỉ','Dạo Rừng Seoul'],['Toxin và tái khám','Tiêm toxin nếp nhăn sau khi kiểm tra hồi phục'],['Ra sân bay','Đưa ra sân bay']]],
inc:['Phiên dịch đi cùng','Đưa đón sân bay hai chiều','Tư vấn da','Phân tích màu cá nhân','Lưu trú {0} đêm','Làm tóc và trang điểm 1 lần','Chụp ảnh chân dung','2 lần tái khám','Kem phục hồi'],
ld:['Phân tích bằng vải màu khoảng 90 phút, kết quả bằng tiếng Anh hoặc tiếng Nhật','Phân tích 1:1 và gợi ý màu trang điểm, khoảng 2 giờ','Có buổi 2 người đi cùng bạn','Gội và sấy, tư vấn bằng tiếng Anh','Sấy tạo kiểu nhẹ, dịu với da đầu sau điều trị','Cắt và tạo kiểu, khoảng 90 phút','Trang điểm chụp ảnh kèm làm tóc, khoảng 2 giờ','Trang điểm hằng ngày theo màu cá nhân','Dùng sản phẩm dịu nhẹ cho da sau laser','Sơn gel cơ bản, khoảng 60 phút','Chăm sóc và sơn một màu','Có tư vấn thiết kế','Đi bộ 5 phút đến khu phòng khám Myeongdong, rèm cản sáng','Dưới 10 phút đi xe đến phòng khám Gangnam và Apgujeong','Hanok yên tĩnh, hợp cho ngày hồi phục','Cháo và trứng hấp, dễ ăn sau điều trị','Cơm Hàn không cay, phần một người','Mì nóng, đi một mình cũng tiện']}
}
};

/* ---- price comparison concept: extra UI strings and data ---- */
(function(){
const U={
ko:{compare:'최저가 찾기',inquiries:'문의 목록',cH:'시술 이름을 넣으면 병원별 최저가와 리뷰가 한 번에',
cP:'병원 홈페이지 이벤트, 강남언니, 정가를 나란히 놓고 구글·강남언니·레딧 리뷰를 모아 봐요. 수수료도 결제도 없이, 고른 병원에 직접 문의해요',
qPh:'시술 이름 (피코토닝, 쌍꺼풀…)',areaAll:'전체 지역',bAny:'예산 제한 없음',bMax:'{0} 이하',sLow:'최저가순',sRate:'평점순',sVal:'가성비순',
lowest:'최저가',srcsite:'홈페이지 이벤트',srcgu:'강남언니',srclist:'정가',fromN2:'최저 {0}부터 · {1}곳',hid:'예산을 넘는 {0}곳은 숨겼어요',moreN:'{0}곳 더 보기',less:'접기',
inq:'문의 담기',inqd:'담김',toPlan:'코스에 추가',gS:'구글 후기 검색',rS:'레딧 검색',guS:'강남언니 열기',
inqSub:'병원에 보낼 한국어 문의 문장을 만들어 드려요. 복사해서 병원 카카오톡, 인스타그램, 이메일로 직접 보내세요',inqNone:'아직 담은 문의가 없어요',copyMsg:'문장 복사',overB:'예산 초과',budget:'예산',area:'지역',sort:'정렬',overSkip:'예산을 넘어 뺐어요: {0}',mention:'언급 {0}',
note2:'병원 이름, 가격, 평점은 모두 가상의 예시 데이터예요. 실제 서비스에서는 각 출처의 이용 약관과 의료광고 규정을 확인한 뒤 연결합니다. 시술 여부는 의사 상담으로 정합니다.'},
en:{compare:'Find lowest price',inquiries:'Inquiries',cH:'Type a treatment, see the lowest price and reviews for every clinic',
cP:'Clinic website offers, Gangnam Unni and list prices side by side, with Google, Gangnam Unni and Reddit reviews in one place. No commission and no payment here, you contact the clinic yourself',
qPh:'Treatment name (pico toning, eyelid…)',areaAll:'All areas',bAny:'No budget limit',bMax:'Up to {0}',sLow:'Lowest price',sRate:'Top rated',sVal:'Best value',
lowest:'Lowest',srcsite:'Website offer',srcgu:'Gangnam Unni',srclist:'List price',fromN2:'From {0} · {1} places',hid:'{0} places over budget are hidden',moreN:'Show {0} more',less:'Show less',
inq:'Save inquiry',inqd:'Saved',toPlan:'Add to course',gS:'Search Google reviews',rS:'Search Reddit',guS:'Open Gangnam Unni',
inqSub:'We write the inquiry in Korean for you. Copy it and send it to the clinic by KakaoTalk, Instagram or email',inqNone:'No saved inquiries yet',copyMsg:'Copy message',overB:'Over budget',budget:'Budget',area:'Area',sort:'Sort',overSkip:'Left out, over budget: {0}',mention:'{0} mentions',
note2:'All clinic names, prices and ratings are fictional sample data. A live service would connect each source only after checking its terms of use and medical advertising rules. Treatments are decided with a doctor.'},
zh:{compare:'找最低价',inquiries:'咨询清单',cH:'输入项目名称，一次看到各医院的最低价和评价',
cP:'把医院官网活动、江南姐姐和原价放在一起比较，并汇总谷歌、江南姐姐和Reddit的评价。不收佣金、不在此付款，由你直接联系医院',
qPh:'项目名称（皮秒、双眼皮…）',areaAll:'全部地区',bAny:'不限预算',bMax:'{0}以内',sLow:'价格最低',sRate:'评分最高',sVal:'性价比',
lowest:'最低价',srcsite:'官网活动',srcgu:'江南姐姐',srclist:'原价',fromN2:'最低{0}起 · {1}家',hid:'已隐藏超出预算的{0}家',moreN:'再看{0}家',less:'收起',
inq:'加入咨询',inqd:'已加入',toPlan:'加入行程',gS:'在谷歌搜索评价',rS:'在Reddit搜索',guS:'打开江南姐姐',
inqSub:'我们帮你写好韩语咨询内容。复制后通过KakaoTalk、Instagram或邮件直接发给医院',inqNone:'还没有保存的咨询',copyMsg:'复制内容',overB:'超出预算',budget:'预算',area:'地区',sort:'排序',overSkip:'因超出预算未安排：{0}',mention:'提及{0}次',
note2:'医院名称、价格和评分均为虚构示例数据。正式服务会在确认各来源的使用条款和医疗广告规定后再接入。是否治疗由医生面诊决定。'},
ja:{compare:'最安値を探す',inquiries:'問い合わせリスト',cH:'施術名を入れると、病院ごとの最安値とレビューが一度に',
cP:'病院サイトのイベント、カンナムオンニ、定価を並べて比較し、Google・カンナムオンニ・Redditのレビューをまとめて確認。手数料も決済もなく、選んだ病院に直接問い合わせます',
qPh:'施術名（ピコトーニング、二重…）',areaAll:'全エリア',bAny:'予算の上限なし',bMax:'{0}以下',sLow:'安い順',sRate:'評価順',sVal:'コスパ順',
lowest:'最安値',srcsite:'公式サイトのイベント',srcgu:'カンナムオンニ',srclist:'定価',fromN2:'最安{0}から · {1}か所',hid:'予算を超える{0}か所は非表示です',moreN:'あと{0}か所を見る',less:'閉じる',
inq:'問い合わせに追加',inqd:'追加済み',toPlan:'コースに追加',gS:'Googleで口コミ検索',rS:'Redditで検索',guS:'カンナムオンニを開く',
inqSub:'病院に送る韓国語の問い合わせ文を作ります。コピーしてカカオトーク、Instagram、メールで直接送ってください',inqNone:'保存した問い合わせはまだありません',copyMsg:'文章をコピー',overB:'予算オーバー',budget:'予算',area:'エリア',sort:'並び替え',overSkip:'予算オーバーのため除外：{0}',mention:'言及{0}件',
note2:'病院名、価格、評価はすべて架空のサンプルです。実際のサービスでは各情報源の利用規約と医療広告ルールを確認したうえで連携します。施術の可否は医師の診察で決まります。'},
ru:{compare:'Найти минимальную цену',inquiries:'Запросы',cH:'Введите процедуру и сразу увидите минимальные цены и отзывы по клиникам',
cP:'Акции на сайтах клиник, Gangnam Unni и прайс рядом, а отзывы Google, Gangnam Unni и Reddit собраны вместе. Без комиссии и без оплаты здесь: в клинику вы пишете сами',
qPh:'Процедура (пико-тонинг, веки…)',areaAll:'Все районы',bAny:'Без лимита бюджета',bMax:'До {0}',sLow:'Сначала дешёвые',sRate:'По рейтингу',sVal:'Цена и качество',
lowest:'Минимум',srcsite:'Акция на сайте',srcgu:'Gangnam Unni',srclist:'Прайс',fromN2:'От {0} · мест: {1}',hid:'Скрыто мест сверх бюджета: {0}',moreN:'Ещё {0}',less:'Свернуть',
inq:'Сохранить запрос',inqd:'Сохранено',toPlan:'Добавить в курс',gS:'Отзывы в Google',rS:'Поиск в Reddit',guS:'Открыть Gangnam Unni',
inqSub:'Мы составим запрос на корейском. Скопируйте его и отправьте в клинику через KakaoTalk, Instagram или почту',inqNone:'Сохранённых запросов пока нет',copyMsg:'Скопировать текст',overB:'Сверх бюджета',budget:'Бюджет',area:'Район',sort:'Сортировка',overSkip:'Не вошло из-за бюджета: {0}',mention:'упоминаний: {0}',
note2:'Названия клиник, цены и рейтинги вымышлены для примера. В реальном сервисе источники подключаются после проверки их условий использования и правил медицинской рекламы. Решение о процедуре принимает врач.'},
vi:{compare:'Tìm giá thấp nhất',inquiries:'Danh sách hỏi',cH:'Nhập tên liệu trình, xem ngay giá thấp nhất và đánh giá của từng phòng khám',
cP:'So sánh ưu đãi trên website phòng khám, Gangnam Unni và giá niêm yết, kèm đánh giá từ Google, Gangnam Unni và Reddit. Không thu hoa hồng, không thanh toán tại đây, bạn tự liên hệ phòng khám',
qPh:'Tên liệu trình (pico toning, mí mắt…)',areaAll:'Mọi khu vực',bAny:'Không giới hạn ngân sách',bMax:'Tối đa {0}',sLow:'Giá thấp nhất',sRate:'Đánh giá cao',sVal:'Đáng tiền nhất',
lowest:'Thấp nhất',srcsite:'Ưu đãi website',srcgu:'Gangnam Unni',srclist:'Giá niêm yết',fromN2:'Từ {0} · {1} nơi',hid:'Đã ẩn {0} nơi vượt ngân sách',moreN:'Xem thêm {0} nơi',less:'Thu gọn',
inq:'Lưu câu hỏi',inqd:'Đã lưu',toPlan:'Thêm vào lịch trình',gS:'Tìm đánh giá trên Google',rS:'Tìm trên Reddit',guS:'Mở Gangnam Unni',
inqSub:'Chúng tôi soạn sẵn câu hỏi bằng tiếng Hàn. Hãy sao chép và gửi cho phòng khám qua KakaoTalk, Instagram hoặc email',inqNone:'Chưa có câu hỏi nào',copyMsg:'Sao chép nội dung',overB:'Vượt ngân sách',budget:'Ngân sách',area:'Khu vực',sort:'Sắp xếp',overSkip:'Bỏ ra vì vượt ngân sách: {0}',mention:'{0} lượt nhắc',
note2:'Tên phòng khám, giá và điểm đánh giá đều là dữ liệu mẫu hư cấu. Dịch vụ thật chỉ kết nối từng nguồn sau khi kiểm tra điều khoản sử dụng và quy định quảng cáo y tế. Việc điều trị do bác sĩ quyết định.'}};
/* hc = six categories, ps = plastic-surgery names, pst = tips, cps = family label, sv = beauty services (c1,h1,h2,m1,m2,n1,n2) */
const X={
ko:{hc:['피부과','성형외과','헤어','메이크업','네일','퍼스널 컬러'],cps:'성형',ps:['쌍꺼풀 수술(매몰)','눈밑 지방 재배치','코 성형','얼굴 지방 이식'],pst:['붓기 약 1주, 5~7일 뒤 화장 가능','멍과 붓기 1~2주','부목 5~7일, 실밥 제거 뒤 출국 권장','붓기 1~2주, 2주간 금주'],sv:['퍼스널 컬러 진단','커트','드라이','데일리 메이크업','촬영 메이크업','젤 네일','손 케어']},
en:{hc:['Dermatology','Plastic surgery','Hair','Makeup','Nails','Personal color'],cps:'Surgery',ps:['Double eyelid (non-incisional)','Under-eye fat repositioning','Rhinoplasty','Facial fat grafting'],pst:['About a week of swelling, makeup after 5–7 days','Bruising and swelling for 1–2 weeks','Splint for 5–7 days, fly after stitches are out','Swelling for 1–2 weeks, no alcohol for 2 weeks'],sv:['Personal color analysis','Haircut','Blow-dry','Everyday makeup','Photo-shoot makeup','Gel nails','Hand care']},
zh:{hc:['皮肤科','整形外科','美发','化妆','美甲','个人色彩'],cps:'整形',ps:['双眼皮（埋线）','眼袋脂肪重置','鼻整形','面部脂肪填充'],pst:['肿胀约1周，5–7天后可化妆','淤青肿胀1–2周','夹板5–7天，建议拆线后再出发','肿胀1–2周，2周内禁酒'],sv:['个人色彩诊断','剪发','吹发造型','日常妆','拍摄妆','光疗甲','手部护理']},
ja:{hc:['皮膚科','美容外科','ヘア','メイク','ネイル','パーソナルカラー'],cps:'美容外科',ps:['二重埋没法','目の下の脂肪再配置','鼻整形','顔の脂肪注入'],pst:['腫れ約1週間、5〜7日後からメイク可','内出血と腫れ1〜2週間','ギプス5〜7日、抜糸後の出国がおすすめ','腫れ1〜2週間、2週間は禁酒'],sv:['パーソナルカラー診断','カット','ブロー','デイリーメイク','撮影メイク','ジェルネイル','ハンドケア']},
ru:{hc:['Дерматология','Пластика','Волосы','Макияж','Маникюр','Цветотип'],cps:'Пластика',ps:['Двойное веко (без разреза)','Перераспределение жира под глазами','Ринопластика','Липофилинг лица'],pst:['Отёк около недели, макияж через 5–7 дней','Синяки и отёк 1–2 недели','Лонгета 5–7 дней, лететь лучше после снятия швов','Отёк 1–2 недели, 2 недели без алкоголя'],sv:['Определение цветотипа','Стрижка','Укладка','Дневной макияж','Макияж для съёмки','Гель-лак','Уход за руками']},
vi:{hc:['Da liễu','Phẫu thuật thẩm mỹ','Tóc','Trang điểm','Móng','Màu cá nhân'],cps:'Thẩm mỹ',ps:['Nhấn mí','Chuyển mỡ bọng mắt','Nâng mũi','Cấy mỡ mặt'],pst:['Sưng khoảng 1 tuần, trang điểm sau 5–7 ngày','Bầm và sưng 1–2 tuần','Nẹp 5–7 ngày, nên bay sau khi cắt chỉ','Sưng 1–2 tuần, kiêng rượu 2 tuần'],sv:['Phân tích màu cá nhân','Cắt tóc','Sấy tạo kiểu','Trang điểm hằng ngày','Trang điểm chụp ảnh','Sơn gel','Chăm sóc tay']}};
for(const l in U){Object.assign(KB.I[l],U[l]);const d=KB.D[l],x=X[l];d.hc=x.hc;d.cat=[...d.cat,x.cps];d.pn=[...d.pn,...x.ps];d.pt=[...d.pt,...x.pst];d.sv=x.sv;d.ld=d.ld.slice(0,12)}
})();

(function(){
const U={
ko:{cH:'어떤 시술을 찾으세요?',cP:'병원별 최저가와 후기를 한 번에 모아 봐요. 수수료도 결제도 없어요',qPh:'시술 이름 (온다리프팅, 세르프…)',sLow:'최저가순',sRate:'별점높은순',sRev:'후기많은순',revN:'후기 {0}개',mint:'내 민트',mColor:'색',mFace:'표정',mItem:'꾸미기',close:'닫기',tip1:'{0} 최저가는 {1}, {2}',tip2:'문의 목록에 {0}곳을 담아 뒀어요',tip2z:'마음에 드는 병원은 문의 담기를 눌러 두세요',tip3:'코스에 시술 {0}개, 예상 비용 {1}',mHint:'민트를 누르면 다른 소식을 알려 줘요'},
en:{cH:'Which treatment are you looking for?',cP:'Lowest prices and reviews across clinics in one list. No fees, no payments',qPh:'Treatment name (Onda, Xerf…)',sLow:'Lowest price',sRate:'Top rated',sRev:'Most reviews',revN:'{0} reviews',mint:'My Mint',mColor:'Color',mFace:'Face',mItem:'Dress up',close:'Close',tip1:'Lowest {0}: {1}, {2}',tip2:'{0} saved in your inquiry list',tip2z:'Save clinics you like to your inquiry list',tip3:'{0} treatments in your course, about {1}',mHint:'Tap Mint for another update'},
zh:{cH:'想找什么项目？',cP:'一次看到各医院的最低价和评价。不收手续费，也不经手付款',qPh:'项目名称（Onda、Xerf…）',sLow:'价格最低',sRate:'评分最高',sRev:'评价最多',revN:'{0}条评价',mint:'我的薄荷',mColor:'颜色',mFace:'表情',mItem:'装扮',close:'关闭',tip1:'{0}最低价：{1}，{2}',tip2:'咨询列表里已保存{0}家',tip2z:'看到喜欢的医院，先保存到咨询列表',tip3:'行程里有{0}个项目，预计{1}',mHint:'点一下薄荷，看看别的消息'},
ja:{cH:'どの施術をお探しですか？',cP:'病院ごとの最安値とレビューをまとめて表示。手数料も決済もありません',qPh:'施術名（オンダ、XERF…）',sLow:'安い順',sRate:'評価が高い順',sRev:'レビュー多い順',revN:'レビュー{0}件',mint:'マイミント',mColor:'色',mFace:'表情',mItem:'着せ替え',close:'閉じる',tip1:'{0}の最安値は{1}、{2}',tip2:'問い合わせリストに{0}件保存中',tip2z:'気になる病院は問い合わせリストに保存しておきましょう',tip3:'コースに施術{0}件、目安{1}',mHint:'ミントをタップすると別のお知らせ'},
ru:{cH:'Какую процедуру ищете?',cP:'Минимальные цены и отзывы по клиникам в одном списке. Без комиссий и оплаты',qPh:'Процедура (Onda, Xerf…)',sLow:'Дешевле',sRate:'Рейтинг',sRev:'Отзывы',revN:'отзывов: {0}',mint:'Мой Минт',mColor:'Цвет',mFace:'Лицо',mItem:'Наряд',close:'Закрыть',tip1:'{0}: минимум в {1}, {2}',tip2:'В списке запросов: {0}',tip2z:'Понравилась клиника? Сохраните её в список запросов',tip3:'Процедур в курсе: {0}, примерно {1}',mHint:'Нажмите на Минта, чтобы узнать ещё'},
vi:{cH:'Bạn đang tìm liệu trình nào?',cP:'Giá thấp nhất và đánh giá của các phòng khám trong một danh sách. Không phí, không thanh toán',qPh:'Tên liệu trình (Onda, Xerf…)',sLow:'Giá thấp',sRate:'Điểm cao',sRev:'Nhiều đánh giá',revN:'{0} đánh giá',mint:'Mint của tôi',mColor:'Màu',mFace:'Biểu cảm',mItem:'Trang trí',close:'Đóng',tip1:'{0} rẻ nhất: {1}, {2}',tip2:'Đã lưu {0} nơi trong danh sách hỏi',tip2z:'Thấy nơi ưng ý, hãy lưu vào danh sách hỏi',tip3:'Lịch trình có {0} liệu trình, khoảng {1}',mHint:'Chạm vào Mint để xem tin khác'}};
const N={
ko:[['온다 리프팅','세르프'],['극초단파로 윤곽과 탄력 관리, 붉은기 몇 시간','고주파 리프팅, 당일 일상 복귀']],
en:[['Onda lifting','Xerf'],['Microwave energy for contour and firmness, mild redness for a few hours','RF tightening, back to routine the same day']],
zh:[['Onda提升','Xerf'],['微波能量改善轮廓和紧致，泛红数小时','射频紧致，当天可恢复日常']],
ja:[['オンダリフティング','XERF（セルフ）'],['マイクロ波で輪郭と弾力ケア、赤みは数時間','高周波の引き締め、当日から日常生活可']],
ru:[['Onda-лифтинг','Xerf'],['Микроволновая энергия для контура и упругости, лёгкое покраснение на несколько часов','RF-подтяжка, к делам в тот же день']],
vi:[['Nâng cơ Onda','Xerf'],['Vi sóng cải thiện đường nét và độ săn chắc, đỏ nhẹ vài giờ','Săn chắc bằng RF, sinh hoạt bình thường ngay trong ngày']]};
for(const l in U){Object.assign(KB.I[l],U[l]);const d=KB.D[l];d.pn=[...d.pn,...N[l][0]];d.pt=[...d.pt,...N[l][1]]}
})();

(function(){
const ids=[1,2,3,4,5,6,7,8,9,10,11,12,17,18,19,20,21,22,23,24,25,26,27];
const N={
ko:['피코토닝','IPL','점 빼기','울쎄라','써마지','실리프팅','여드름 압출 관리','프락셀','보톡스','필러','리쥬란 힐러','아쿠아필','온다 리프팅','세르프','슈링크 유니버스','인모드','올리지오','쥬베룩','포텐자','스킨보톡스','티타늄 리프팅','소프웨이브','LDM 물방울 리프팅'],
en:['Pico toning','IPL','Mole removal','Ultherapy','Thermage FLX','Thread lift','Acne extraction','Fraxel','Botox','Filler','Rejuran Healer','Aqua peel','Onda lifting','Xerf','Shurink Universe','InMode','Oligio','Juvelook','Potenza','Skin Botox','Titanium lifting','Sofwave','LDM water-drop lifting'],
zh:['皮秒嫩肤','IPL光子','祛痣','超声刀 Ulthera','热玛吉 Thermage','线雕提升','痘痘清理','Fraxel点阵激光','肉毒素','玻尿酸填充','丽珠兰 Rejuran','水氧焕肤','Onda提升','Xerf','Shurink超声提升','InMode','Oligio','Juvelook','Potenza黄金微针','水光肉毒','钛提升 Titanium','Sofwave','LDM水滴提升'],
ja:['ピコトーニング','IPL','ほくろ除去','ウルセラ','サーマジ','糸リフト','ニキビ圧出ケア','フラクセル','ボトックス','ヒアルロン酸フィラー','リジュラン','アクアピール','オンダリフティング','XERF（セルフ）','シュリンクユニバース','インモード','オリジオ','ジュベルック','ポテンツァ','スキンボトックス','チタニウムリフティング','ソフウェーブ','LDM水玉リフティング'],
ru:['Пико-тонинг','IPL','Удаление родинок','Ultherapy','Thermage FLX','Нитевой лифтинг','Чистка при акне','Fraxel','Ботокс','Филлер','Rejuran Healer','Аквапилинг','Onda-лифтинг','Xerf','Shurink Universe','InMode','Oligio','Juvelook','Potenza','Скин-ботокс','Titanium-лифтинг','Sofwave','LDM-лифтинг'],
vi:['Pico toning','IPL','Tẩy nốt ruồi','Ultherapy','Thermage FLX','Căng chỉ','Lấy nhân mụn','Fraxel','Botox','Filler','Rejuran Healer','Aqua peel','Nâng cơ Onda','Xerf','Shurink Universe','InMode','Oligio','Juvelook','Potenza','Skin Botox','Nâng cơ Titanium','Sofwave','LDM']};
const U={
ko:{fromV:'{0}부터',nPlaces:'{0}곳 비교',allSv:'전체 시술',qPh:'시술 이름 (울쎄라, 온다리프팅, 세르프…)'},
en:{fromV:'from {0}',nPlaces:'{0} places',allSv:'All treatments',qPh:'Treatment (Ultherapy, Onda, Xerf…)'},
zh:{fromV:'{0}起',nPlaces:'{0}家可比较',allSv:'全部项目',qPh:'项目名称（超声刀、Onda、Xerf…）'},
ja:{fromV:'{0}から',nPlaces:'{0}件を比較',allSv:'すべての施術',qPh:'施術名（ウルセラ、オンダ、XERF…）'},
ru:{fromV:'от {0}',nPlaces:'мест: {0}',allSv:'Все процедуры',qPh:'Процедура (Ultherapy, Onda, Xerf…)'},
vi:{fromV:'từ {0}',nPlaces:'{0} nơi',allSv:'Tất cả liệu trình',qPh:'Liệu trình (Ultherapy, Onda, Xerf…)'}};
const T={19:4,20:5,21:5,22:11,23:8,24:9,25:5,26:4,27:12};
for(const l in N){Object.assign(KB.I[l],U[l]);const d=KB.D[l];ids.forEach((id,i)=>d.pn[id-1]=N[l][i]);for(const k in T)d.pt[k-1]=d.pt[T[k]-1]}
})();

(function(){
const U={
ko:{inquiries:'장바구니',inq:'담기',inqd:'담았어요',inqSub:'담아 둔 시술의 예상 합계예요. 결제는 병원에서 직접 해요',inqNone:'아직 담은 시술이 없어요',total:'예상 합계',nItems:'{0}개',pricePage:'가격 페이지',copyMsg:'문의 문장 복사'},
en:{inquiries:'Cart',inq:'Add',inqd:'Added',inqSub:'Estimated total for what you saved. You pay at the clinic, not here',inqNone:'Nothing saved yet',total:'Estimated total',nItems:'{0} items',pricePage:'Price page',copyMsg:'Copy inquiry'},
zh:{inquiries:'购物车',inq:'加入',inqd:'已加入',inqSub:'这是已保存项目的预计合计。费用在医院直接支付',inqNone:'还没有保存项目',total:'预计合计',nItems:'{0}项',pricePage:'价格页面',copyMsg:'复制咨询内容'},
ja:{inquiries:'カート',inq:'追加',inqd:'追加済み',inqSub:'保存した施術の合計目安です。お支払いは病院で直接行います',inqNone:'まだ保存した施術はありません',total:'合計の目安',nItems:'{0}件',pricePage:'価格ページ',copyMsg:'問い合わせ文をコピー'},
ru:{inquiries:'Корзина',inq:'Добавить',inqd:'Добавлено',inqSub:'Примерная сумма сохранённых процедур. Оплата напрямую в клинике',inqNone:'Пока ничего не сохранено',total:'Примерная сумма',nItems:'позиций: {0}',pricePage:'Страница цены',copyMsg:'Скопировать запрос'},
vi:{inquiries:'Giỏ',inq:'Thêm',inqd:'Đã thêm',inqSub:'Tổng ước tính của các liệu trình đã lưu. Thanh toán trực tiếp tại phòng khám',inqNone:'Chưa lưu liệu trình nào',total:'Tổng ước tính',nItems:'{0} mục',pricePage:'Trang giá',copyMsg:'Sao chép câu hỏi'}};
for(const l in U)Object.assign(KB.I[l],U[l]);
})();

(function(){
const U={
ko:{top10:'인기 TOP 10',searchHint:'다른 시술은 위에서 이름으로 검색하세요',found:'검색 결과 {0}개',allSv:'목록으로',specD:'피부과 전문의',specP:'성형외과 전문의',qPh:'시술 이름 검색 (울쎄라, 제오민, 입꼬리…)'},
en:{top10:'Top 10',searchHint:'Search by name above for everything else',found:'{0} results',allSv:'Back to list',specD:'Board-certified dermatologist',specP:'Board-certified plastic surgeon',qPh:'Search a treatment (Ultherapy, Xeomin…)'},
zh:{top10:'热门 TOP 10',searchHint:'其他项目请在上方按名称搜索',found:'{0}个结果',allSv:'返回列表',specD:'皮肤科专科医生',specP:'整形外科专科医生',qPh:'搜索项目名称（超声刀、Xeomin…）'},
ja:{top10:'人気 TOP 10',searchHint:'ほかの施術は上の検索欄から名前で探せます',found:'検索結果 {0}件',allSv:'リストに戻る',specD:'皮膚科専門医',specP:'形成外科専門医',qPh:'施術名で検索（ウルセラ、ゼオミン…）'},
ru:{top10:'Топ-10',searchHint:'Остальное ищите по названию в поиске выше',found:'Найдено: {0}',allSv:'К списку',specD:'Сертифицированный дерматолог',specP:'Сертифицированный пластический хирург',qPh:'Поиск процедуры (Ultherapy, Xeomin…)'},
vi:{top10:'Top 10',searchHint:'Tìm theo tên ở ô phía trên để xem các liệu trình khác',found:'{0} kết quả',allSv:'Về danh sách',specD:'Bác sĩ chuyên khoa da liễu',specP:'Bác sĩ chuyên khoa thẩm mỹ',qPh:'Tìm liệu trình (Ultherapy, Xeomin…)'}};
const H={ko:['피부과','촬영 스튜디오'],en:['Skin clinic','Photo studio'],zh:['皮肤管理','摄影棚'],ja:['美容皮膚','フォトスタジオ'],ru:['Косметология','Фотостудия'],vi:['Thẩm mỹ da','Studio ảnh']};
for(const l in U){Object.assign(KB.I[l],U[l]);KB.D[l].hc[0]=H[l][0];KB.D[l].hc[6]=H[l][1]}
})();

(function(){
const U={
ko:{category:'카테고리',clinics:'병원 찾기',clH:'실제 병원 목록',clSub:'건강보험심사평가원 공공데이터(2026년 9월 말 기준). 서울에서 피부과·성형외과를 진료하는 의원·병원과 데이뷰 전 지점 {0}곳',clQ:'병원 이름, 동 이름 검색',fAll:'전체 진료과',fDerm:'피부과 진료',fPs:'성형외과 진료',spOnly:'전문의 있는 곳만',guAll:'전체 지역',nFound:'{0}곳',more:'더 보기',nmap:'네이버 지도',gmap:'구글 지도',hp:'홈페이지',spDn:'피부과 전문의 {0}명',spPn:'성형외과 전문의 {0}명',noPrice:'가격·후기는 아직 연결 전이에요',realLink:'실제 병원 {0}곳 목록 보기'},
en:{category:'Category',clinics:'Find clinics',clH:'Real clinic list',clSub:'Public data from HIRA (as of end of September 2026). {0} clinics and hospitals in Seoul that offer dermatology or plastic surgery, plus every Dayview branch',clQ:'Search clinic or neighborhood name',fAll:'All departments',fDerm:'Dermatology offered',fPs:'Plastic surgery offered',spOnly:'With board-certified specialists only',guAll:'All areas',nFound:'{0} places',more:'Show more',nmap:'Naver Map',gmap:'Google Maps',hp:'Website',spDn:'{0} dermatologists',spPn:'{0} plastic surgeons',noPrice:'Prices and reviews are not connected yet',realLink:'See the real list of {0} clinics'},
zh:{category:'分类',clinics:'找医院',clH:'真实医院名单',clSub:'健康保险审查评价院公开数据（截至2026年9月底）。首尔开设皮肤科或整形外科的诊所和医院，以及Dayview全部分院，共{0}家',clQ:'搜索医院名或洞名',fAll:'全部科目',fDerm:'开设皮肤科',fPs:'开设整形外科',spOnly:'仅显示有专科医生的',guAll:'全部地区',nFound:'{0}家',more:'查看更多',nmap:'Naver地图',gmap:'Google地图',hp:'官网',spDn:'皮肤科专科医生{0}名',spPn:'整形外科专科医生{0}名',noPrice:'价格和评价尚未接入',realLink:'查看{0}家真实医院名单'},
ja:{category:'カテゴリー',clinics:'病院を探す',clH:'実在の病院リスト',clSub:'健康保険審査評価院の公共データ（2026年9月末時点）。ソウルで皮膚科・形成外科を診療するクリニックと病院、およびデイビュー全店舗 {0}件',clQ:'病院名・町名で検索',fAll:'すべての診療科',fDerm:'皮膚科あり',fPs:'形成外科あり',spOnly:'専門医がいる所のみ',guAll:'全エリア',nFound:'{0}件',more:'もっと見る',nmap:'NAVERマップ',gmap:'Googleマップ',hp:'公式サイト',spDn:'皮膚科専門医{0}名',spPn:'形成外科専門医{0}名',noPrice:'価格とレビューはまだ未連携です',realLink:'実在の病院{0}件のリストを見る'},
ru:{category:'Категория',clinics:'Клиники',clH:'Реальный список клиник',clSub:'Открытые данные HIRA (на конец сентября 2026). Клиники и больницы Сеула с дерматологией или пластической хирургией и все филиалы Dayview: {0}',clQ:'Поиск по названию клиники или района',fAll:'Все отделения',fDerm:'Есть дерматология',fPs:'Есть пластическая хирургия',spOnly:'Только с сертифицированными специалистами',guAll:'Все районы',nFound:'Найдено: {0}',more:'Показать ещё',nmap:'Naver Map',gmap:'Google Maps',hp:'Сайт',spDn:'Дерматологов: {0}',spPn:'Пластических хирургов: {0}',noPrice:'Цены и отзывы пока не подключены',realLink:'Открыть реальный список: {0} клиник'},
vi:{category:'Danh mục',clinics:'Tìm phòng khám',clH:'Danh sách phòng khám thật',clSub:'Dữ liệu công khai của HIRA (tính đến cuối tháng 9/2026). {0} phòng khám và bệnh viện ở Seoul có khoa da liễu hoặc phẫu thuật thẩm mỹ, cùng mọi chi nhánh Dayview',clQ:'Tìm theo tên phòng khám hoặc phường',fAll:'Tất cả khoa',fDerm:'Có khoa da liễu',fPs:'Có phẫu thuật thẩm mỹ',spOnly:'Chỉ nơi có bác sĩ chuyên khoa',guAll:'Mọi khu vực',nFound:'{0} nơi',more:'Xem thêm',nmap:'Naver Map',gmap:'Google Maps',hp:'Trang web',spDn:'{0} bác sĩ da liễu',spPn:'{0} bác sĩ thẩm mỹ',noPrice:'Chưa kết nối giá và đánh giá',realLink:'Xem danh sách {0} phòng khám thật'}};
for(const l in U)Object.assign(KB.I[l],U[l]);
})();

(function(){
const U={
ko:{planH:'내 서울 코스',nightsDays:'{0}박 {1}일',allDays:'전체',dayN:'{0}일차',addStop:'일정 추가',addTo:'{0}에 추가',pkQ:'시술, 헤어, 촬영 이름 검색',pkWhere:'어디서 받을까요?',fromPrev:'앞 일정에서 약 {0}분',allRoute:'전체 동선',close:'닫기',w8:'영업시간 밖이에요 (10:00–21:00)',route:'{0}일차 동선',w5:'{0} 회복 중이에요 ({1}일차까지), 상담 때 확인하세요',first:'출발일',sCost:'예상 비용',emptyDay:'아직 일정이 없어요',recoH:'고민만 고르면 알아서 짜드려요'},
en:{planH:'My Seoul course',nightsDays:'{0} nights, {1} days',allDays:'All',dayN:'Day {0}',addStop:'Add a stop',addTo:'Add to {0}',pkQ:'Search treatments, hair, photo shoots',pkWhere:'Where would you like it?',fromPrev:'About {0} min from the previous stop',allRoute:'Whole trip',close:'Close',w8:'Outside opening hours (10:00–21:00)',emptyDay:'Nothing planned yet'},
zh:{planH:'我的首尔行程',nightsDays:'{0}晚{1}天',allDays:'全部',dayN:'第{0}天',addStop:'添加行程',addTo:'添加到{0}',pkQ:'搜索项目、美发、拍摄',pkWhere:'想在哪里做？',fromPrev:'距上一站约{0}分钟',allRoute:'全部路线',close:'关闭',w8:'不在营业时间内（10:00–21:00）',emptyDay:'还没有行程'},
ja:{planH:'ソウルの旅程',nightsDays:'{0}泊{1}日',allDays:'すべて',dayN:'{0}日目',addStop:'予定を追加',addTo:'{0}に追加',pkQ:'施術・ヘア・撮影を検索',pkWhere:'どこで受けますか？',fromPrev:'前の予定から約{0}分',allRoute:'全体のルート',close:'閉じる',w8:'営業時間外です（10:00–21:00）',emptyDay:'まだ予定がありません'},
ru:{planH:'Мой маршрут по Сеулу',nightsDays:'Ночей: {0}, дней: {1}',allDays:'Все',dayN:'День {0}',addStop:'Добавить пункт',addTo:'Добавить: {0}',pkQ:'Поиск процедур, причёсок, съёмок',pkWhere:'Где хотите это сделать?',fromPrev:'Около {0} мин от предыдущего пункта',allRoute:'Весь маршрут',close:'Закрыть',w8:'Вне часов работы (10:00–21:00)',emptyDay:'Пока ничего не запланировано'},
vi:{planH:'Lịch trình Seoul của tôi',nightsDays:'{0} đêm {1} ngày',allDays:'Tất cả',dayN:'Ngày {0}',addStop:'Thêm điểm đến',addTo:'Thêm vào {0}',pkQ:'Tìm liệu trình, tóc, chụp ảnh',pkWhere:'Bạn muốn làm ở đâu?',fromPrev:'Cách điểm trước khoảng {0} phút',allRoute:'Toàn bộ lộ trình',close:'Đóng',w8:'Ngoài giờ mở cửa (10:00–21:00)',emptyDay:'Chưa có lịch trình'}};
for(const l in U)Object.assign(KB.I[l],U[l]);
})();

(function(){
const U={
ko:{mintSay:'코스 짜줘',recoBtn:'코스 짜기',auRep:'지금 코스는 새 코스로 바뀌어요. 되돌리기로 복구할 수 있어요'},
en:{mintSay:'Plan my trip',recoH:'Pick your concerns and get a course',recoBtn:'Plan my course',auRep:'This replaces your current course. You can undo it'},
zh:{mintSay:'帮我排行程',recoBtn:'生成行程',auRep:'当前行程会被替换，可以撤销'},
ja:{mintSay:'おまかせ',recoBtn:'コースを作る',auRep:'今のコースは置き換わります。元に戻すこともできます'},
ru:{mintSay:'Составить',recoBtn:'Составить маршрут',auRep:'Текущий маршрут будет заменён. Это можно отменить'},
vi:{mintSay:'Lập lịch giúp tôi',recoBtn:'Lập lịch trình',auRep:'Lịch trình hiện tại sẽ được thay thế. Bạn có thể hoàn tác'}};
for(const l in U)Object.assign(KB.I[l],U[l]);
})();

(function(){
const U={
ko:{realTag:'실제 가격',realSub:'병원 홈페이지와 강남언니에 공개된 가격이에요. {0} 확인',srcbt:'바비톡',vatEx:'부가세 별도 (포함하면 약 {0})',realNote:'가격을 누르면 그 가격이 올라온 페이지로 가서 예약·문의할 수 있어요. 이벤트 가격은 수시로 바뀌니 예약 전에 꼭 다시 확인하세요.',note2:'「실제 가격」 표시가 있는 시술만 병원 홈페이지와 강남언니에 공개된 가격이에요. 그 밖의 병원 이름·가격·평점은 가상의 예시 데이터예요. 시술 여부는 의사 상담으로 정합니다.'},
en:{realTag:'Real prices',realSub:'Prices published on clinic websites and Gangnam Unni. Checked {0}',srcbt:'Babitalk',vatEx:'VAT not included (about {0} with VAT)',realNote:'Tap a price to open the page it was published on and book or inquire there. Event prices change often, so check again before booking.',note2:'Only treatments marked "Real prices" show prices published on clinic websites and Gangnam Unni. All other clinic names, prices and ratings are fictional sample data. Treatments are decided with a doctor.'},
zh:{realTag:'真实价格',realSub:'医院官网和 Gangnam Unni 上公开的价格。{0} 确认',srcbt:'Babitalk',vatEx:'不含增值税（含税约 {0}）',realNote:'点击价格可前往公布该价格的页面预约或咨询。活动价格经常变动，预约前请再次确认。',note2:'只有标注“真实价格”的项目显示医院官网和 Gangnam Unni 上公开的价格。其余医院名称、价格和评分均为虚构示例数据。是否治疗由医生面诊决定。'},
ja:{realTag:'実際の価格',realSub:'病院公式サイトとカンナムオンニで公開されている価格です。{0} 確認',srcbt:'バビトーク',vatEx:'付加価値税別（税込で約 {0}）',realNote:'価格を押すと、その価格が掲載されたページに移動して予約・問い合わせができます。イベント価格はよく変わるので、予約前に必ず再確認してください。',note2:'「実際の価格」の表示がある施術だけが、病院公式サイトとカンナムオンニで公開されている価格です。それ以外の病院名・価格・評価は架空のサンプルデータです。施術の可否は医師の診察で決まります。'},
ru:{realTag:'Реальные цены',realSub:'Цены, опубликованные на сайтах клиник и в Gangnam Unni. Проверено {0}',srcbt:'Babitalk',vatEx:'Без НДС (с НДС около {0})',realNote:'Нажмите на цену, чтобы открыть страницу, где она опубликована, и записаться или задать вопрос. Акционные цены часто меняются — проверьте перед записью.',note2:'Только процедуры с пометкой «Реальные цены» показывают цены, опубликованные на сайтах клиник и в Gangnam Unni. Остальные названия клиник, цены и оценки — вымышленные примеры. Решение о процедуре принимает врач.'},
vi:{realTag:'Giá thật',realSub:'Giá được công bố trên trang web phòng khám và Gangnam Unni. Kiểm tra ngày {0}',srcbt:'Babitalk',vatEx:'Chưa gồm VAT (gồm VAT khoảng {0})',realNote:'Chạm vào giá để mở trang đã công bố giá đó rồi đặt lịch hoặc hỏi thêm. Giá khuyến mãi thay đổi thường xuyên, hãy kiểm tra lại trước khi đặt.',note2:'Chỉ những liệu trình có nhãn "Giá thật" mới hiển thị giá được công bố trên trang web phòng khám và Gangnam Unni. Tên phòng khám, giá và điểm đánh giá còn lại là dữ liệu mẫu hư cấu. Việc điều trị do bác sĩ tư vấn quyết định.'}};
for(const l in U)Object.assign(KB.I[l],U[l]);
})();

(function(){
const U={ko:{vatU:'VAT 포함 여부 표기 없음'},en:{vatU:'VAT not stated on the page'},zh:{vatU:'页面未注明是否含增值税'},ja:{vatU:'税込・税別の記載なし'},ru:{vatU:'НДС на странице не указан'},vi:{vatU:'Trang không ghi rõ đã gồm VAT hay chưa'}};
for(const l in U)Object.assign(KB.I[l],U[l]);
})();

(function(){var U={
ko:{realH:'실제 가격 비교',realOnly:'공개된 실제 가격을 모은 시술만 보여 드려요',noReal:'이 시술은 아직 실제 가격을 모으지 못했어요'},
en:{realH:'Real price comparison',realOnly:'Only treatments with collected public prices are shown',noReal:'No real prices collected for this treatment yet'},
zh:{realH:'真实价格比较',realOnly:'仅显示已收集公开价格的项目',noReal:'该项目尚未收集到真实价格'},
ja:{realH:'実際の価格を比較',realOnly:'公開価格を集めた施術だけを表示しています',noReal:'この施術の実際の価格はまだ集めていません'},
ru:{realH:'Сравнение реальных цен',realOnly:'Показаны только процедуры с собранными реальными ценами',noReal:'Для этой процедуры реальные цены ещё не собраны'},
vi:{realH:'So sánh giá thực tế',realOnly:'Chỉ hiển thị dịch vụ đã thu thập giá công khai',noReal:'Chưa thu thập được giá thực tế cho dịch vụ này'}};
for(var l in U)Object.assign(KB.I[l],U[l])})();

(function(){var U={ko:{qPh:'시술 이름 검색'},en:{qPh:'Search a treatment'},zh:{qPh:'搜索项目名称'},ja:{qPh:'施術名で検索'},ru:{qPh:'Поиск процедуры'},vi:{qPh:'Tìm liệu trình'}};
for(var l in U)Object.assign(KB.I[l],U[l])})();

(function(){var U={
ko:{note2:'병원 홈페이지와 강남언니에 공개된 가격만 모았어요. 가격은 수시로 바뀌니 예약 전에 병원에서 확인하세요. 시술 여부는 의사 상담으로 정합니다.'},
en:{note2:'Only prices published on clinic websites and Gangnam Unni are shown. Prices change often, so confirm with the clinic before booking. Treatments are decided in a doctor consultation.'},
zh:{note2:'仅收录医院官网和 Gangnam Unni 上公开的价格。价格经常变动，预约前请向医院确认。是否治疗由医生面诊决定。'},
ja:{note2:'病院公式サイトとカンナムオンニで公開されている価格だけを集めています。価格は変わることがあるため、予約前に病院でご確認ください。施術の可否は医師の診察で決まります。'},
ru:{note2:'Показаны только цены, опубликованные на сайтах клиник и в Gangnam Unni. Цены часто меняются — уточняйте в клинике перед записью. Решение о процедуре принимает врач на консультации.'},
vi:{note2:'Chỉ hiển thị giá được công bố trên trang web phòng khám và Gangnam Unni. Giá thay đổi thường xuyên, hãy xác nhận với phòng khám trước khi đặt. Việc thực hiện do bác sĩ tư vấn quyết định.'}};
for(var l in U)Object.assign(KB.I[l],U[l])})();

(function(){var U={
ko:{rvWrite:'후기 쓰기',rvReport:'후기·가격 제보하기',rvPickH:'어느 병원인가요?',rvPickQ:'병원 이름 검색',rvPickHint:'병원 이름을 두 글자 이상 입력하세요',rvNoHit:'찾는 병원이 목록에 없나요?',rcAdd:'병원 제보하기',rcName:'병원 이름',rcArea:'지역 또는 주소',rcDup:'혹시 이 병원인가요? 이미 목록에 있어요',rcTag:'제보한 병원 · 확인 전',rcNext:'다음',rcNeed:'병원 이름을 입력해 주세요',rvStar:'별점',rvTreat:'받은 시술',rvNone:'선택 안 함',rvOpt:'옵션',rvOptPh:'예: 300샷',rvPaid:'낸 금액 (원)',rvMonth:'방문한 달',rvText:'후기',rvTextPh:'어땠는지 적어 주세요',rvSave:'저장',rvNeed:'별점을 골라 주세요',rvLocal:'시연 버전이라 이 기기에만 저장되고 다른 사람에게는 보이지 않아요',rvLocalS:'이 기기에만 저장',rvMineH:'내가 쓴 후기',rvMy:'내 후기 {0}',urH:'사용자 제보 가격',urSub:'수집한 공개 가격과 따로 보여 드려요. 병원이 확인한 가격이 아니에요',urBtn:'내가 낸 가격 제보'},
en:{rvWrite:'Write a review',rvReport:'Add a review or price',rvPickH:'Which clinic?',rvPickQ:'Search clinic name',rvPickHint:'Type at least two characters of the clinic name',rvNoHit:'Clinic not in the list?',rcAdd:'Report a clinic',rcName:'Clinic name',rcArea:'Area or address',rcDup:'Is it one of these? Already in the list',rcTag:'Reported · not verified',rcNext:'Next',rcNeed:'Enter the clinic name',rvStar:'Rating',rvTreat:'Treatment',rvNone:'Not specified',rvOpt:'Option',rvOptPh:'e.g. 300 shots',rvPaid:'Amount paid (KRW)',rvMonth:'Month of visit',rvText:'Review',rvTextPh:'How was it?',rvSave:'Save',rvNeed:'Pick a rating',rvLocal:'Demo version: saved on this device only and not visible to anyone else',rvLocalS:'Saved on this device only',rvMineH:'My reviews',rvMy:'My reviews {0}',urH:'Prices reported by users',urSub:'Shown apart from the collected public prices. Not confirmed by the clinic',urBtn:'Report what I paid'},
zh:{rvWrite:'写评价',rvReport:'提交评价或价格',rvPickH:'是哪家医院？',rvPickQ:'搜索医院名称',rvPickHint:'请输入至少两个字的医院名称',rvNoHit:'列表里没有这家医院？',rcAdd:'提交新医院',rcName:'医院名称',rcArea:'地区或地址',rcDup:'是这家吗？列表里已有',rcTag:'已提交 · 待确认',rcNext:'下一步',rcNeed:'请输入医院名称',rvStar:'评分',rvTreat:'做的项目',rvNone:'不选择',rvOpt:'规格',rvOptPh:'例：300发',rvPaid:'支付金额（韩元）',rvMonth:'到访月份',rvText:'评价',rvTextPh:'请写下您的感受',rvSave:'保存',rvNeed:'请选择评分',rvLocal:'演示版：仅保存在本设备，其他人看不到',rvLocalS:'仅保存在本设备',rvMineH:'我的评价',rvMy:'我的评价 {0}',urH:'用户提交的价格',urSub:'与收集的公开价格分开显示，并非医院确认的价格',urBtn:'提交我支付的价格'},
ja:{rvWrite:'レビューを書く',rvReport:'レビュー・価格を投稿',rvPickH:'どのクリニックですか？',rvPickQ:'クリニック名で検索',rvPickHint:'クリニック名を2文字以上入力してください',rvNoHit:'リストにありませんか？',rcAdd:'クリニックを追加',rcName:'クリニック名',rcArea:'エリアまたは住所',rcDup:'こちらではありませんか？すでにリストにあります',rcTag:'投稿済み · 未確認',rcNext:'次へ',rcNeed:'クリニック名を入力してください',rvStar:'評価',rvTreat:'受けた施術',rvNone:'選択しない',rvOpt:'オプション',rvOptPh:'例：300ショット',rvPaid:'支払った金額（ウォン）',rvMonth:'来院した月',rvText:'レビュー',rvTextPh:'感想を書いてください',rvSave:'保存',rvNeed:'評価を選んでください',rvLocal:'デモ版のため、この端末にのみ保存され、他の人には表示されません',rvLocalS:'この端末にのみ保存',rvMineH:'自分のレビュー',rvMy:'自分のレビュー {0}',urH:'ユーザー投稿の価格',urSub:'収集した公開価格とは分けて表示します。クリニックが確認した価格ではありません',urBtn:'支払った価格を投稿'},
ru:{rvWrite:'Написать отзыв',rvReport:'Добавить отзыв или цену',rvPickH:'Какая клиника?',rvPickQ:'Поиск клиники',rvPickHint:'Введите минимум два символа названия',rvNoHit:'Клиники нет в списке?',rcAdd:'Добавить клинику',rcName:'Название клиники',rcArea:'Район или адрес',rcDup:'Возможно, это она? Уже есть в списке',rcTag:'Добавлено · не проверено',rcNext:'Далее',rcNeed:'Введите название клиники',rvStar:'Оценка',rvTreat:'Процедура',rvNone:'Не указано',rvOpt:'Вариант',rvOptPh:'напр. 300 импульсов',rvPaid:'Оплачено (вон)',rvMonth:'Месяц визита',rvText:'Отзыв',rvTextPh:'Как всё прошло?',rvSave:'Сохранить',rvNeed:'Выберите оценку',rvLocal:'Демо-версия: сохраняется только на этом устройстве и не видно другим',rvLocalS:'Только на этом устройстве',rvMineH:'Мои отзывы',rvMy:'Мои отзывы: {0}',urH:'Цены от пользователей',urSub:'Показаны отдельно от собранных публичных цен. Клиникой не подтверждены',urBtn:'Сообщить мою цену'},
vi:{rvWrite:'Viết đánh giá',rvReport:'Gửi đánh giá hoặc giá',rvPickH:'Phòng khám nào?',rvPickQ:'Tìm tên phòng khám',rvPickHint:'Nhập ít nhất hai ký tự tên phòng khám',rvNoHit:'Không có trong danh sách?',rcAdd:'Thêm phòng khám',rcName:'Tên phòng khám',rcArea:'Khu vực hoặc địa chỉ',rcDup:'Có phải phòng khám này? Đã có trong danh sách',rcTag:'Đã gửi · chưa xác minh',rcNext:'Tiếp',rcNeed:'Hãy nhập tên phòng khám',rvStar:'Xếp hạng',rvTreat:'Liệu trình',rvNone:'Không chọn',rvOpt:'Tùy chọn',rvOptPh:'VD: 300 shot',rvPaid:'Số tiền đã trả (KRW)',rvMonth:'Tháng đến khám',rvText:'Đánh giá',rvTextPh:'Trải nghiệm thế nào?',rvSave:'Lưu',rvNeed:'Hãy chọn số sao',rvLocal:'Bản demo: chỉ lưu trên thiết bị này, người khác không thấy',rvLocalS:'Chỉ lưu trên thiết bị này',rvMineH:'Đánh giá của tôi',rvMy:'Đánh giá của tôi {0}',urH:'Giá do người dùng gửi',urSub:'Hiển thị riêng với giá công khai đã thu thập. Chưa được phòng khám xác nhận',urBtn:'Gửi giá tôi đã trả'}};
for(var l in U)Object.assign(KB.I[l],U[l])})();

(function(){var U={
ko:{rcPhoto:'영수증 사진',rcPick:'영수증 찍기 · 사진 고르기',rcHint:'영수증이 있어야 후기를 올릴 수 있어요. 사진은 이 기기 안에서만 읽고 저장하지 않아요',rcReading:'영수증을 읽는 중이에요. 처음에는 30초쯤 걸릴 수 있어요',rcFail:'영수증을 읽지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요',rcNoAmt:'금액을 찾지 못했어요. 영수증 전체가 또렷하게 보이도록 다시 찍어 주세요',rcAmt:'결제 금액을 골라 주세요',rcNameOk:'병원 이름 확인됨',rcNameNo:'영수증에서 병원 이름은 찾지 못했어요',rcNeedR:'영수증 사진을 먼저 올려 주세요',rcOk:'영수증 인증',rcPart:'영수증 금액 확인'},
en:{rcPhoto:'Receipt photo',rcPick:'Take or choose a receipt photo',rcHint:'A receipt is required to post a review. The photo is read on this device only and is not stored',rcReading:'Reading the receipt. The first time can take about 30 seconds',rcFail:'Could not read the receipt. Check your connection and try again',rcNoAmt:'No amount found. Retake the photo so the whole receipt is sharp',rcAmt:'Choose the amount paid',rcNameOk:'clinic name found',rcNameNo:'clinic name not found on the receipt',rcNeedR:'Add a receipt photo first',rcOk:'Receipt verified',rcPart:'Receipt amount checked'},
zh:{rcPhoto:'收据照片',rcPick:'拍摄或选择收据照片',rcHint:'需要收据才能发布评价。照片仅在本设备上识别，不会保存',rcReading:'正在识别收据，首次可能需要约30秒',rcFail:'无法识别收据，请检查网络后重试',rcNoAmt:'未找到金额，请重新拍摄，让整张收据清晰可见',rcAmt:'请选择支付金额',rcNameOk:'已确认医院名称',rcNameNo:'收据上未找到医院名称',rcNeedR:'请先上传收据照片',rcOk:'收据已验证',rcPart:'已确认收据金额'},
ja:{rcPhoto:'レシートの写真',rcPick:'レシートを撮影・写真を選択',rcHint:'レビューの投稿にはレシートが必要です。写真はこの端末内でのみ読み取り、保存しません',rcReading:'レシートを読み取っています。初回は30秒ほどかかることがあります',rcFail:'レシートを読み取れませんでした。接続を確認してもう一度お試しください',rcNoAmt:'金額が見つかりません。レシート全体がはっきり写るように撮り直してください',rcAmt:'支払った金額を選んでください',rcNameOk:'クリニック名を確認',rcNameNo:'レシートにクリニック名が見つかりません',rcNeedR:'先にレシートの写真を追加してください',rcOk:'レシート認証',rcPart:'レシート金額を確認'},
ru:{rcPhoto:'Фото чека',rcPick:'Сфотографировать или выбрать чек',rcHint:'Для отзыва нужен чек. Фото читается только на этом устройстве и не сохраняется',rcReading:'Читаем чек. В первый раз это может занять около 30 секунд',rcFail:'Не удалось прочитать чек. Проверьте соединение и попробуйте снова',rcNoAmt:'Сумма не найдена. Сфотографируйте чек целиком и чётко',rcAmt:'Выберите оплаченную сумму',rcNameOk:'название клиники найдено',rcNameNo:'название клиники на чеке не найдено',rcNeedR:'Сначала добавьте фото чека',rcOk:'Чек подтверждён',rcPart:'Сумма по чеку'},
vi:{rcPhoto:'Ảnh hóa đơn',rcPick:'Chụp hoặc chọn ảnh hóa đơn',rcHint:'Cần có hóa đơn để đăng đánh giá. Ảnh chỉ được đọc trên thiết bị này và không được lưu',rcReading:'Đang đọc hóa đơn. Lần đầu có thể mất khoảng 30 giây',rcFail:'Không đọc được hóa đơn. Hãy kiểm tra kết nối và thử lại',rcNoAmt:'Không tìm thấy số tiền. Hãy chụp lại rõ toàn bộ hóa đơn',rcAmt:'Chọn số tiền đã trả',rcNameOk:'đã thấy tên phòng khám',rcNameNo:'không thấy tên phòng khám trên hóa đơn',rcNeedR:'Hãy thêm ảnh hóa đơn trước',rcOk:'Đã xác minh hóa đơn',rcPart:'Đã kiểm tra số tiền'}};
for(var l in U)Object.assign(KB.I[l],U[l])})();
