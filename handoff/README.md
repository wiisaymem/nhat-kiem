# Tiên Kiếm · Đoạt Bảo Tu Tiên — bộ bàn giao nội dung

Đây là tài liệu bàn giao do chủ game cung cấp cho bên thứ ba làm THỬ quái/boss/map mới. Bên thứ ba tự thực hiện, đưa file lên GitHub của mình hoặc gửi lại; bên game review kỹ thuật + balance rồi mới merge. Không đụng đăng nhập/save/Firestore/thanh toán.

## 1. Nguồn, phạm vi và cách đọc

Chủ game: Nguyễn Hoài Huy. Bộ này được trích phục vụ thiết kế nội dung thử nghiệm theo chỉ thị chủ game; không phải bản engine tách module hoặc sản phẩm đã sửa.

Nguồn public: https://github.com/wiisaymem/nhat-kiem
Snapshot cây main: 114d986e65194005e2207e1856ffa440f6d5cbe7
File: lac-gioi-2d-client/index.html
Git blob: 5a3cde0666bbaeb08f59942e7e96011cda5b0f5e — 2.367.087 byte UTF-8.
Lấy ngày 10/12/2026 (Asia/Ho_Chi_Minh) bằng Git Data API: git/trees/main?recursive=1 → git/blobs/<sha>, giải base64. Assets lấy raw theo SHA snapshot, đối chiếu Git blob SHA-1 từng file. Không sửa/commit repo; không đăng nhập, không gọi dữ liệu Firestore.

Đọc theo thứ tự: README này → that-tinh-mon.js → engine-interface.js; chỉ tra ../lac-gioi-2d-client/index.html trong repo khi cần ngữ cảnh sâu hơn. Các đoạn JS giữ nguyên nội dung code, minify và thứ tự nguồn, không phải thư viện có thể import độc lập. Theo chấp thuận của chủ game, GitHub web UI chuẩn hóa CRLF thành LF: that-tinh-mon.js là 168.929 byte, engine-interface.js là 233.155 byte; chỉ chuẩn xuống dòng thay đổi, không thay ký tự code khác. Mỗi đoạn có section/tên symbol, dòng:cột và offset UTF-16 [start,end) trong HTML gốc. Các comment ngoài đoạn là chú thích bàn giao, không phải mã engine gốc. Một số đoạn dùng chung 5 khu nên giữ cả object/statement, không cắt riêng tram làm mất schema. Các tên/hàm còn phụ thuộc trong closure gốc; tuyệt đối không nhúng đồng thời hai file trích vào game.

### Cấu trúc thư mục bàn giao trong repo

- handoff/README.md: tài liệu này, format, balance và đề bài.
- handoff/that-tinh-mon.js: đoạn trích nguyên văn dữ liệu và code Thất Tinh Môn, giữ các struct dùng chung cùng modifier liên quan.
- handoff/engine-interface.js: đoạn trích nguyên văn loop/render, spawn, combat, loot, cổng và các adapter/override liên quan.
- lac-gioi-2d-client/index.html (~2,37 MB ở snapshot nguồn): bản game nguyên gốc đã nằm sẵn trong repo, cùng lac-gioi-2d-client/assets/ và tài nguyên phụ; không tạo bản sao HTML/asset trong handoff/. Logo ở assets/logo.png cấp gốc.

Đọc trực tiếp trên GitHub. Nếu muốn tra cứu code offline, tại trang repo chọn **Code → Download ZIP** để tải toàn bộ repo rồi đọc các đường dẫn trên. Hai file JS trích khóa theo snapshot nêu ở mục 1, không tự cập nhật khi main có bản vá game mới; mọi vị trí nguồn đối chiếu với snapshot đó, không phải số dòng bất biến của main hiện tại.

## 2. Đọc bản đầy đủ — GIỚI HẠN OFFLINE QUAN TRỌNG

Bản game nguyên gốc nằm tại lac-gioi-2d-client/index.html trong repo, cùng assets/. Đọc trực tiếp trên GitHub hoặc tải cả repo bằng Code → Download ZIP để tra cứu offline. Bản local chỉ đọc code/cấu trúc; không coi việc mở HTML trong Files/Safari là cách chơi game offline.

**Không thể hứa bản gốc này chơi offline.** Đọc mã xác nhận hai chốt chặn:
1. Script data-origin=js/tuong-thich.js kiểm tra protocol HTTPS và hostname cho phép; file:// và localhost không nằm trong nhánh cho phép, hiện thông báo chỉ chơi trực tuyến.
2. game.js có network gate trước engine: cần nkSession, nkPlaySid, nkGameOwner; xác thực Firebase và kiểm tra sessions từ server, mất mạng sẽ tạm dừng. Chỉ có assets chưa đủ chạy offline; fetch assets/d/*.bin qua file:// cũng có thể bị hạn chế trình duyệt.

Theo xác nhận của chủ game, bản local chỉ để đọc code/tra cứu, không yêu cầu chạy offline. Bộ bàn giao không gỡ whitelist, không giả phiên, không đăng nhập, không sửa save hay Firestore để vượt điều kiện. Muốn một sandbox offline thật sự, bên game phải duyệt một công việc riêng tách harness nội bộ, không nối backend; không yêu cầu bên thứ ba làm việc đó trong bản nộp nội dung.

HTML chứa cấu hình Firebase công khai đã có trên site live. **Chỉ dùng bản sao để thử/tra cứu, không thay đổi cấu hình, không dùng tài khoản thật/backend thật để thử nội dung.** Không xem apiKey public là quyền truy cập dữ liệu. Giữ nguyên manifest và tên entry index.html trong repo; handoff/ không thay đổi cấu hình PWA. Không bấm các liên kết về trang chủ/đăng nhập/thanh toán.

Live tham khảo theo brief: https://wiisaymem.github.io/nhat-kiem/lac-gioi-2d-client/ — tài liệu bàn giao khóa theo snapshot repo, không khẳng định deploy live cùng SHA.

### Cách trải nghiệm game

Theo xác nhận của chủ game: bản local tải từ repo chỉ để ĐỌC CODE và tra cứu cấu trúc, không chạy offline. Game cố ý kiểm tra HTTPS/hostname và yêu cầu phiên đăng nhập; giữ nguyên các bảo vệ, không sửa.

Để cảm nhận gameplay thật, bên thứ ba tự chơi bản live công khai do chủ game cung cấp: https://wiisaymem.github.io/nhat-kiem/lac-gioi-2d-client/ . Tự đăng ký nick riêng nếu cần, chỉ chơi bình thường bằng nick của mình; không dùng nick chủ game, không khôi phục mật khẩu, không spam kênh thế giới. Tác vụ bàn giao không đăng ký nick, không đăng nhập và không chạm Firestore. Link live được ghi theo địa chỉ chủ game, không khẳng định build live trùng snapshot trong bộ tham chiếu.

## 3. Engine thật và quy ước dữ liệu

Engine HTML/JavaScript inline, Canvas 2D, requestAnimationFrame, không có API plugin hay schema zone JSON chung có thể tự nạp. Closure giữ MAPS, M (object khu đang chơi), grid, floor, enemies, conts, exs, P, G. Content mới cần bên game đăng ký data và nối hook generator/tick/render phù hợp. Không tự đặt một object skills/mapLayers rồi cho rằng engine hiểu.

### 3.1 Zone — MAPS, không phải tên hiển thị

Các key hiện có: tram = Thất Tinh Môn; dam = Huyết Ảnh Cấm Địa; ma = Huyền Thiên Điện; coc = Lạc Ma Cốc; ks = Côn Khư Sơn.

Ví dụ NGUYÊN schema từ MAPS.tram (rút gọn chỉ để đọc ở README):

~~~js
{ n:'Thất Tinh Môn', fee:0, boost:0,
  extraCont:0, extraItems:0, redMul:.4, yard:1, vault:0,
  extraScav:0, extraGuards:0, houseGuard:0,
  hpMul:1, tier:0, river:false, bonus:1e6, empty:.18,
  tint:'rgba(28,16,48,.46)', dmgMul:1, drop:1, bots:2, killReq:0 }
~~~

Đó là object GỐC; patch BAL sau đó đổi hpMul thành .8 cho tram. Không chép giá trị đầu file rồi bỏ qua patch cuối! Các trường số: fee (LT), hpMul, dmgMul, eDmg, drop/redMul, boost; số nguyên/đếm: tier,bots,killReq,extraCont,extraItems,extraScav,extraGuards,yard; xác suất/generator: empty,vault,houseGuard; boolean: river,lava,noQuest; time tính giây nếu có. bonus và tint cho luật/phần nhìn. Dữ liệu gate nằm riêng trong REALM_REQ/REALM_CAP/GATE; không phải trường trong MAPS.

**Sai khác brief phải giữ trung thực:** MAPS.tram.fee trong nguồn là 0 LT, không phải 100.000 LT như bối cảnh. cost() còn cộng mua trang bị/thuốc, bảo hiểm/phúc lành; không suy từ tổng chuẩn bị thành phí cổng. Không sửa nguồn cho khớp mô tả. tram cho Phàm Nhân–Luyện Khí (REALM_CAP.tram=1), gate trang bị max:3; hmRaid áp chế tu vi tại tram. dam được patch thành Luyện Khí+ và bỏ trần; ma/coc Kim Đan+; ks Nguyên Anh+.

### 3.2 Map, tọa độ và spawn

T=48 pixel/tile; MW=MH=60: bản đồ chung 2.880×2.880 world pixel, không phải 60px. idx(x,y) là index tile; grid/floor là Uint8Array(MW*MH). genMap chia lưới 3×3 vùng 20×20 tile. grid: 0 thông, 1 tường, 2 vật cản/trafo, 3 cây, 4 nước/dung nham, 5 cửa phong ấn (đọc hitsWall/tileReach khi thêm loại mới). floor phân loại sàn (sàn trong nhà/đường/cầu); không dùng floor làm bảng hitbox tùy ý.

tramLayout(blds) dựng đường, nhà, hồ và landmark, tramTheme tạo theme; TZONES là bảng 9 tiểu vùng [tên,mô tả,tier nhỏ]. Vị trí người chơi genMap chọn ngẫu nhiên một góc sc trong [[0,0],[2,0],[0,2],[2,2]], lấy randomOpen(...), không có spawn point cố định. Zone quái phụ thuộc QT_ZONE theo index zy*3+zx. Boss ưu tiên vùng xa spawn; vị trí lệch rương 70px và điều chỉnh tránh tường. Hộ pháp rương được chọn theo TZONES cấp cao, không đứng vùng spawn.

genMap trả {x,y} world pixel; không phải trả ma trận. Phải gán/reset các mảng grid,floor,conts,enemies,exs,... như nhánh gốc và kiểm tra tileReach/fixMap trước thu tiền. Hết chỗ spawn phải báo lỗi rõ, không để mục tiêu trong tường/phía sau cửa không thể mở. ks21Generate là ví dụ 3 tầng logic nằm trên cùng lưới 60×60 (các dải y), không phải ba canvas độc lập; cổng dùng grid=5 và KSD.gates với tiles,row,... rồi xóa vật cản khi mở. Chuyển tầng mới thật sự ngoài kiểu này là mở rộng engine, phải ghi rõ.

### 3.3 Quái — ETYPES, QT và instance

ETYPES là bộ archetype chiến đấu {hp,speed,r,reach,dmg,windT,cd,lunge,sight}. hp/dmg số; speed là px/s; r,reach,sight theo pixel; windT/cd giây; lunge là tốc độ lao. mkEnemy(x,y,type) đọc ETYPES[type], khởi tạo state idle, tọa độ home/wander, timer, dead/seen... và gearUp; maxhp ban đầu = round(ETYPES[type].hp*M.hpMul).

QT là lớp nội dung/hình ảnh bọc archetype. Ví dụ thực tế:
~~~js
truc:{n:'Thanh Trúc Linh Miêu',base:'slime',sz:116,hp:1.6,
      pc:['120,220,90','220,255,170'],fx:'leaf'}
~~~
QT.hp là HỆ SỐ, không phải HP tuyệt đối. qtMake(x,y,'truc') gọi mkEnemy(...,'slime'), đặt qt/bname, round(maxhp*1.6); base slime còn nhân damage 1.4 và làm tròn. Sau đó tram áp tier nhỏ: HP ×[.75,1,1.35], damage ×[.85,1,1.2], bỏ qua boss/leader. Thuật ngữ hpMul của khu, QT.hp, tier nhỏ khác nhau.

QT thường có n:string,base:key ETYPES,sz:number,hp:number,pc:[chuỗi RGB,chuỗi RGB],fx:string; có thể pix/ps dùng renderer HQ. qtImg tìm assets/beasts/quai/<id>/right.png và left.png, ưu tiên window.BCT_INLINE_ASSETS. Sprite đường QT không-pix dùng sheet 4×4 ô 128×128, renderer chọn frame 0..15; cần nộp cả hai hướng hoặc ghi rõ đề nghị renderer mới, không tự cho engine hiểu metadata khác. pix:'tree'/'swarm'/'serp'/'wraith'/'spider' phải có HQ.K tương ứng, không được đặt pix tùy ý.

Instance {x,y,type,hp,maxhp,dmg,speed,r,reach,windT,cd,lunge,sight,state,...}; có qt,bname,leader,elite khi phù hợp. Đừng nộp một enemy runtime với hit:Set/timer sống làm dữ liệu tĩnh; nộp định nghĩa và quy tắc spawn/factory cần dùng. Thay sprite không tự thay AI/hitbox/drop.

### 3.4 Boss và hành vi đang hỗ trợ

Không có trường tổng quát skills:[...]. qtBossMake(x,y,id) dựng từ QT base boss, thêm qtBoss:true, qcf, pools:[], qs:null, qa:3,qb:6,qc:4,called:0; default HP round(1500*M.hpMul), dmg26,speed118,reach86. QCF.docgiao chứa palette a,b,pa,pb,ln,c1,c2, map tên n và call:'docnhu'. QB có breath/rain/tail/call và windup.

qtBossTick thực hiện: breath chùm đạn và vũng độc; rain cảnh báo dưới chân rồi nổ; tail AOE 150px; call triệu hồi tối đa 3 con mỗi đợt tại <60% và <30% HP (vị trí có thể bị chặn). Rage <30% HP tăng speed1.25, rút cooldown. QT.docgiao = Vạn Độc Giao Vương, boss hiện hành tram, không phải nhánh fallback Mạc lão quái cũ.

Engine còn có bossTick/bossRain cho boss thường, ks21BossTick cho arrow/ring/pulse/rain, charge, triệu hồi, phase ở50%, boss cuối thêm phase dưới25%. Đạn đi vào qis: {rem:true,owner:null,x,y,vx,vy,a,life,dmg,c1,c2,pc,hit:new Set()}; điểm warn/damage có timer trước hit. updEnemy là máy trạng thái cận chiến idle/hunt/combat, windup/lunge và né vật cản; một số type có bắn xa do logic engine quyết định. Không đổi một trường tên attack:'ranged' rồi mong tự hoạt động.

Chỉ dùng pattern có sẵn và chỉ rõ hook dùng. Nếu đề nghị bão cát, buff, NPC cơ duyên hay chiêu mới chưa có handler: đánh dấu ĐỀ XUẤT MỞ RỘNG, mô tả trigger/state/duration/cleanup, không bịa schema được engine hỗ trợ. engine-interface.js giữ nguyên code các handler này cùng chú thích đầu file.

### 3.5 Drop, rương và cổng

ITEMS[id]={n,v,r,...}: tên, giá LT, rarity integer; một số item nhiệm vụ có flag. TABLES[type] là array [itemId,weight], không phải mỗi dòng % độc lập. roll(TABLES[t],m) có các nhánh rarity, luck, drop, redMul; lootFor(t,n,m) gọi roll nhiều lần và áp thêm hook tdDropExtra,wConv. Còn htdLoot/ccLoot/ks21Loot riêng từng khu, không thay một bảng rồi nghĩ tất cả dùng cùng luật. Xem nguyên TABLES và roll trong file trích; kiểm tra tổng xác suất/budget item trước merge.

Ví dụ rương thật ở genMap:
~~~js
{x:p.x,y:p.y,type:'crate',items:lootFor('crate',rnd(1,2)+M.extraItems),searched:false}
// Rương boss có sealed:true, boss:<instance>; boss.chest trỏ ngược lại.
// Rương ẩn type:'cache',hidden:true; revealTick điều khiển phát hiện.
~~~
conts.items là danh sách key item (một key một món), không phải object {id,count}. Loot chết do hurtE và các hook btmKill/tdBossDrop... chốt; rương boss mở khi boss chết. BTM bổ sung Giao Vương Độc Nang và Thất Tinh Lộ theo điều kiện, nên chỉ bảng TABLES không mô tả đủ loot cuối.

exs dùng {x,y,r:72,name,need:boolean}; cổng thoát liên quan nhiệm vụ/killReq và kênh EXTRACT_T=5s; sát thương ngắt kênh. gateErr kiểm tra cảnh giới; GATE/gateOk kiểm tra trang bị. Cổng vật lý phong ấn trong map khác cổng chọn khu, cũng khác exit. Cần ghi rõ loại nào khi nộp map.

Không thấy registry NPC riêng gắn MAPS.tram: NPC/hướng dẫn ở hub không đồng nghĩa một NPC world-map. Nhiệm vụ hộ tống dùng MSDEF/genMissions/msHostage/msFree/msTick, không phải format NPC cơ duyên tự do. Nếu đề xuất kỳ nhân thưởng một lần/lượt, nêu phần engine cần thêm; không truy cập save để ghi thưởng vĩnh viễn.

## 4. BẢNG THAM CHIẾU 5 KHU — theo code cuối snapshot

HP/dmg dưới đây là trường spawn/base, KHÔNG là lượng HP người chơi mất sau giáp/skill/realm/weather. Phân biệt e.dmg với TB(), BOTM, M.dmgMul/eDmg, buff và sát thương skill hard-code. Không nhân mọi hệ số một lần nữa vào data. Các số suy ra có ghi công thức; không phải kết quả đo chạy game. Chỉ số khi cast/phase có thể đổi.

### 4.1 Thất Tinh Môn (tram): Phàm Nhân–Luyện Khí

hpMul=.8 từ BAL. Bảng ghi HP sau qtMake, TRƯỚC nhân tier nhỏ; cột HP theo tier 1/2/3 đã làm tròn theo thứ tự code.

| Quái | HP trước tier | HP theo tier1/2/3 | dmg trước tier | speed |
|---|---:|---|---:|---:|
| Thanh Trúc Linh Miêu (truc) |43|32/43/58|11|92|
| Độc Nhũ Yêu (docnhu)|59|44/59/80|11|92|
| Bích Lân Xà (bichxa)|138|104/138/186|17|82|
| Đan Hỏa Tước (danhoa)|84|63/84/113|24|168|
| Đồng Giác Lộc (donglo)|129|97/129/174|24|168|
| Huyết Lang (huyetlang)|152|114/152/205|24|168|
| Hộ pháp rương (leader)|416|không nhân tier|26|140|
| Vạn Độc Giao Vương (docgiao)|1200|không nhân tier|26|118 (rage147.5)|

Công thức ví dụ truc: round(round(34*.8)*1.6)=43, rồi round(43*tierMul). Dmg theo tier: 11→9/11/13;17→14/17/20;24→20/24/29. Mật độ không cố định: genMap có quái ngẫu nhiên 8 vùng ngoài spawn (trung tâm có 3 guard + extraGuards và 1 ngoài); bước QT bù tới mức đích 2 hoặc3 quái/tiểu vùng theo TZONES, bỏ vùng spawn. Có 2 tu sĩ theo bots và tối đa1 boss chính nếu tìm được chỗ; thêm hộ pháp theo vùng tier>=3 đủ điều kiện, không khẳng định số cố định. Mật thất, tường, fixMap và event có thể thay đổi số thực. 6 dược viên là số lần thử đặt, không bảo đảm thành công đủ6. Dị tượng/sụp đổ/truy sát và triệu hồi có thể tăng mật độ về sau.

### 4.2 Huyết Ảnh Cấm Địa (dam): Luyện Khí+

hmRaid: s=max(0,realmLv()-1), hpMul=1.3*(1+.35*s), eDmg=1.1*(1+.12*s), drop=1.15*(1+.15*s). Bảng ở mức Luyện Khí (s=0), trước dị tượng. Khi s>0 phải round ở mkEnemy rồi round ở qtMake, không chỉ scale số đã làm tròn trong bảng.

| Quái | HP | dmg | speed |
|---|---:|---:|---:|
| Huyết Huỳnh Quần (hhq)|124|24|168|
| Huyết Đằng Xà (hdx)|239|17|82|
| Huyết Vụ Ma (hvm)|179|17|82|
| Huyết Ảnh Chu (hac)|185|24|168|
| Huyết Liễu Thụ Yêu (hlty)|395|24|168|
| Huyết Liễu Mẫu Thụ (hlmt)|1560|26|84|

Mật độ: giữ generator ngẫu nhiên genMap và hqGen thay lớp quái, 4 tu sĩ theo bots; tối đa1 boss chính khi đặt được; chọn tối đa2 quái xa spawn thành hlty elite; pnGen thử5 điểm thảo dược có quái canh. Không có hằng số tổng quái cố định. Dị tượng, săn đuổi, triệu hồi và realm làm kết quả thay đổi. Boss có bộ qtBossTick/QCF.hlmt, không dùng số boss fallback 1200 trong mkEnemy làm HP cuối.

### 4.3 Huyền Thiên Điện (ma): Kim Đan+, v16–18 ghi đè

| Loại | HP | dmg | speed |
|---|---:|---:|---:|
| Băng Hồ (htdNewMob banghoho)|150|15|142|
| Dung Nham Cự Nhân (dungthach)|260|22|96|
| Tu sĩ 6 vai gốc|round(base*1.1*1.35*1.35*1.6)|29|100.8, tank90.72|
| Huyền Âm lão tổ|2300|34|132|

base HP tu sĩ:100/90/100/160/95/105; Hàn Mặc đặc biệt base115 rồi HP ×1.25 sau làm tròn. Xấp xỉ các vai thường321/289/321/513/305/337 HP; đặc biệt461 HP. Không scale realm kiểu dam; HTD_CONFIG.eDmg=1,hpMul=1.35,dmgMul=1.45.

Mật độ: generator chung có6 tu sĩ, guard trung tâm và guard quanh2 ice node; bản v17 thêm tối đa3 cụm giàu, mỗi cụm tới3 quái; sau đó lấp spot tới khi enemies.length>=52 thì dừng. 52 là điều kiện dừng lấp TỔNG enemies (bao gồm boss/tu sĩ), không phải khẳng định52 quái thường hoặc cứng tối đa nếu trước đó đã đông. Vị trí phải đạt kiểm tra reach/separation. Boss có rương; hạ3 tu sĩ mới thoát, boss không bắt buộc.

### 4.4 Lạc Ma Cốc (coc): Kim Đan+, v19 ghi đè

| Quái | HP | dmg | speed |
|---|---:|---:|---:|
| Huyết Huỳnh Quần|180|16|125|
| Huyết Đằng Xà|240|18|90|
| Huyết Vụ Ma|200|17|96|
| Huyết Ảnh Chu|260|20|132|
| Huyết Liễu Thụ Yêu|340|22|78|
| Tu sĩ Hàn Mặc/Lôi Chấn/Tô Uyển/Diệp Hồng|280/280/250/230|22|100.8*CHARS[ch].spd|
| Huyết Viêm Cổ Ma|3000 (+ap150)|30|126|

COC19_CONFIG hpMul=1,eDmg=1,dmgMul=1.45,bots=4,time900. Mật độ: genMap/ccGen tạo số ngẫu nhiên, coc19Populate đổi vòng các quái không-cult/non-boss qua5 id trên, thay bằng đúng4 tu sĩ, giữ1 boss; triệu hồi sẽ tăng số. Không có tổng quái đầu trận cố định. Boss v19 dùng 4 pattern qtBossTick của Độc Giao, **không dùng bộ7 chiêu ccBoss cũ** (wrapper trả false với coc19). 3 hài cốt mở cửa, 4 trận nhãn đánh thức boss; hạ3/4 tu sĩ mở cửa ngoài; truyền tống nội cốc từ phút10 hoặc hạ boss.

### 4.5 Côn Khư Sơn (ks): Nguyên Anh+, v21 ghi đè

| Quái | HP | dmg | speed | tổng đầu trận |
|---|---:|---:|---:|---:|
| Thạch Ma (stone)|480|24|88|62|
| Ma Binh (shade)|380|26|104|36|
| Thạch Quỷ Tinh Anh (elite)|680|32|82|12|
| Ma Tướng (general)|760|34|108|4|
| Thạch Quỷ Trấn Quan (tier2)|3600, ap180|38|112|1|
| Huyết Ma Tướng (tier1)|4600, ap200|44|120|1|
| Ma Tổ phân thân (tier0)|6200, ap240|50|128|1|

KS21_COUNTS theo index tầng0/1/2: [[20,14,8,4],[22,12,4,0],[20,10,0,0]], thứ tự [stone,shade,elite,general]. Tổng114 quái +6 tu sĩ +3 boss =123 enemies đầu trận nếu generate thành công. Tầng đi đầu tiên là tier2 (y lớn), không phải tier0. 6 tu sĩ HP420/420/390/370/420/420, dmg28, speed100.8*CHARS[ch].spd, ap100. Quái triệu hồi và sóng môi trường không tính trong123. Patch thời gian900s, không dùng mô tả cũ time720/boss ngẫu nhiên.

Môi trường ksTick cuối: sóng ma khí180/360/540s; rage môi trường630s tăng dmg boss cuối1.25 và speed1.15; Thanh Tâm bán kính ellipse70 làm ma khí giảm12/giây; ở60% trở lên bị hao HP. Boss chuyển pha50%, boss cuối thêm pha dưới25% speed1.12. KS có3 boss buộc hạ đủ để mở exit, không phải một boss random như MAPS gốc. Những con số này là mốc tham khảo cân thử, không được thay vào khu khác mà không xét skill, giáp/AP, mật độ và đường thoát.

## 5. Cách tạo một quái, một boss, một map mới đúng lớp dữ liệu

Nộp JS object data có các entry riêng tương ứng registry thật, kèm tài liệu hook; không gửi nguyên HTML sửa sẵn, không tự chạy module trên live. Ví dụ dưới là ĐỀ XUẤT để bên game merge, số chưa được duyệt:

~~~js
// Entry cho QT, key mới sa_co_xa; không ghi đè snake trong ETYPES.
sa_co_xa:{n:'Sa Cổ Xà',base:'snake',sz:116,hp:1.1,
  pc:['205,162,92','255,222,155'],fx:'dust'}
// Entry cho QT, key mới hoang_sa_mo_chu, dùng base boss.
hoang_sa_mo_chu:{n:'Hoàng Sa Mộ Chủ',base:'boss',sz:236,foot:114,hp:1,
  pc:['210,160,70','255,225,160'],fx:'dust'}
// Entry QCF cùng key hoang_sa_mo_chu: dùng đủ palette như QCF.docgiao,
// n:{breath:'Sa Tức',rain:'Mộ Sa Vũ',tail:'Cổ Mộ Chấn',call:'Triệu Sa Cổ Xà'},
// call:'sa_co_xa'. Chỉ thay tên/màu không tạo hành vi mới.
~~~

Bước quái: chọn base sẵn có → tính HP = round(round(baseHP*M.hpMul)*QT.hp) → xét modifier khu → ghi HP/dmg/speed cuối dự kiến → nộp right.png/left.png đúng sheet → khai spawn theo số lượng/vùng/xa spawn/collision. Muốn HP tuyệt đối như COC19_MOBS cần khai bảng stats riêng và đề nghị wrapper tương tự coc19Stats; đừng gán QT.hp=300 rồi nghĩ đó là300HP.

Bước boss: nộp QT entry + QCF palette/tên chiêu/call + bảng override hp,maxhp,dmg,speed,reach,cd,windT,ap nếu cần. Ghi rõ dùng factory qtBossMake và gắn e.qcf, các override SAU factory (factory mặc định gán1500*M.hpMul); có rương sealed và liên kết hai chiều chest↔boss. 3–4 chiêu ưu tiên khung sẵn có; nếu yêu cầu ring thay breath, đề nghị hook riêng theo ks21BossTick, không chỉ thêm key ring vào QCF vì qtBossTick không đọc key đó. Thử đánh xa/cận/HP thấp, cảnh báo rõ trước AOE, summoned không kẹt tường.

Bước map: nộp object entry MAPS gồm đủ trường generator dùng (copy cấu trúc tram/COC19_CONFIG, đổi key/tên và số được giải thích), entry REALM_REQ/REALM_CAP/GATE, theme palette/asset nội bộ, layout tile/spawn/exit/chest/monster placement. Nêu genMap trả spawn, các array cần fill, handler tick/render và check reach giống ks21Generate. Nhánh mới phải phân biệt M===MAPS.<key> để không ảnh hưởng khu cũ. Kích thước engine đang hằng60×60: nếu muốn map nhỏ, dùng footprint nhỏ trong lưới60×60; đổi MW/MH thực là thay engine, phải ghi riêng. Không tồn tại loader tự đọc object map hoàn chỉnh; bản nộp là data và mô tả/đề nghị adapter để bên game review nối hook.

## 6. YÊU CẦU NỘI DUNG — quái/boss/map phải PHÙ HỢP game

1. PHONG CÁCH: tu tiên cổ trang; tên tiếng Việt tiên hiệp, tham khảo Thạch Ma, Ma Binh, Ma Tướng, Huyết Ảnh, Huyền Âm lão tổ, Huyết Viêm Cổ Ma, Băng Hồ, Dung Nham Cự Nhân. Không fantasy phương Tây, không máy móc hay không gian hiện đại.
2. CHỈ SỐ THEO TIER: mọi quái/boss mới phải nêu khu/cảnh giới mục tiêu, HP/dmg/speed, số lượng, kỹ năng, AP/giáp và cách scale dựa bảng5 khu ở trên. Mật độ/buff/drop là một phần balance, không chỉ HP. Ghi rõ công thức và lý do chọn từng số.
3. HÀNH VI: chỉ dùng pattern engine hỗ trợ: cận chiến, bắn xa, đạn vòng, triệu hồi, cảnh báo AOE, rage dưới ngưỡng HP, phase/charge theo handler có sẵn; chú thích rõ handler. Phần mới phải đánh dấu đề xuất engine, không bịa format.
4. ASSET: sprite pixel-art NỘI BỘ, vẽ MỚI khớp palette/phong cách hiện tại. KHÔNG lấy asset có bản quyền từ game/nguồn ngoài; không URL ngoài, không thư viện ngoài. Tài nguyên hiện có trong repo chỉ là tham chiếu engine, không phải chỉ thị lấy thêm art bên ngoài. Nộp nguồn vẽ/chứng minh tự tạo nếu có.
5. MOBILE: Safari iOS màn khoảng390px; thao tác cảm ứng hai bên, UI không tràn, chữ/nút đọc bấm được, cảnh báo/đạn không che nhân vật quá mức. Test portrait/landscape, hạn chế particle/texture/memory, không thêm thư viện/CDN/network trong nội dung mới.
6. GIAO KẾT QUẢ: định nghĩa quái/boss/map là JS object đúng lớp registry nêu trên + sprite nội bộ + thuyết minh hook/mục tiêu cảnh giới/khu và balance. Bên game review kỹ thuật/balance rồi merge; KHÔNG gửi lại cả file game sửa sẵn.

## 7. ĐỀ BÀI — KHU MỚI BẢN THỬ NGHIỆM “HOÀNG SA CỔ MỘ”

Chủ đề sa mạc cổ mộ tu tiên. Có thể đề xuất chủ đề khác cùng tiên hiệp nhưng phải nêu lý do + mô tả ngắn để bên game duyệt trước.

- Giai đoạn mục tiêu: Kim Đan chuẩn bị lên Nguyên Anh, giữa Lạc Ma Cốc và Côn Khư Sơn trên trục tiến trình. Tất cả chỉ số căn BẢNG THAM CHIẾU5 khu, không tự cho phép người chơi yếu hơn vào.
- Map:1 hoặc2 tầng, tham chiếu Côn Khư Sơn60×60, có thể dùng footprint nhỏ hơn nếu1 tầng; lối đi/cổng tầng đúng kiểu engine. Ghi rõ y-band nếu dùng tầng logic, spawn/exit/các ô phong ấn và đường tiếp cận.
- HIỆU ỨNG MÔI TRƯỜNG BẮT BUỘC:1 sóng môi trường chu kỳ bão cát, tham khảo sóng ma khí Côn Khư180/360/540 giây; kèm1–2 vùng an toàn/buff kiểu ốc đảo (tham khảo Thanh Tâm). Pixel nội bộ, đúng palette và phong cách phó bản: băng/dung nham Huyền Thiên Điện, huyết Lạc Ma Cốc, ma khí Côn Khư. Không hiệu ứng lai tạp hiện đại. Nêu lịch sóng, thời gian warn/duration, vùng ảnh hưởng, mức damage/debuff, cách hồi phục và cleanup; buff mới chưa có hook phải ghi đề xuất.
- Quái mới:3–4 loại thường +1 elite; tên Việt tiên hiệp (gợi ý Sa Hầu Binh, Quỷ Mộ Binh, Thối Xác Kiếm Sĩ, Sa Cổ Xà, được tự đặt lại); cân theo Kim Đan. Khai mật độ từng tầng/vùng và tổng đầu trận, số triệu hồi tối đa.
- Boss mới:1 boss cuối khu, gợi ý Hoàng Sa Mộ Chủ;3–4 chiêu đúng pattern engine (đạn vòng, triệu hồi, rage khi HP thấp); cân so boss Huyết Viêm Cổ Ma3000HP/dmg30/speed126 và KS3600–6200HP/dmg38–50/speed112–128, không đơn thuần lấy trung bình HP mà bỏ mật độ/AP/skill. Nêu ngưỡng pha, timer, telegraph và đường né trên điện thoại.
- CƠ DUYÊN BẮT BUỘC:2–3 sự kiện ngẫu nhiên trong map, ví dụ rương ẩn hiện khi lại gần (cache/hidden/revealTick); kỳ nhân thưởng nhỏ một lần mỗi lượt; tàn kiếm khí buff tạm. Hai ví dụ sau không được giả định có sẵn registry NPC/buff generic: nếu cần engine mới, mô tả rõ state theo lượt/trigger/giới hạn và tiêu hủy khi rời trận, để bên game đánh giá khả thi. Nêu xác suất, số lần, thưởng/cooldown, có hủy khi chết không. Không gọi save/Firestore để triển khai.
- Đây là BẢN THỬ NGHIỆM, không merge tự động. Không đụng đăng nhập/save/Firestore/thanh toán. Ghi mọi quyết định và con số đã cân, phân biệt nội dung dùng được ngay với adapter cần bên game làm.

## 8. Checklist bản nộp và kiểm thử đề nghị

Nộp content-definitions.js (JS object/data, chia rõ entries cho QT/QCF/MAPS/gate/drop, không side effect) + thư mục sprite tự vẽ + NOTES.md. Đây là tên gợi ý bản nộp cho bên thứ ba, không phải các file đang có trong handoff/. NOTES ghi nguồn sáng tạo, mục tiêu Kim Đan, bảng chỉ số và density, schema đã dùng, hook cần merge, phần chưa hỗ trợ, cơ duyên/môi trường/các con số cân và giới hạn hiệu năng.

Bên game sẽ kiểm: key không đè5 khu; đủ tên trường/kiểu; không URL/CDN; tường/exit/cổng/tương tác reachable; spawn xa nguy hiểm; boss/rương liên kết đúng; AP/maxhp nhất quán; không farming thưởng vô hạn/nhân drop hai lần; timer/reset khi chết/thoát; không can thiệp dữ liệu tài khoản. Chạy nhiều seed và kiểm triệu hồi lúc đầy map; test390px Safari. Thử nghiệm tương tác chưa được thực hiện trong tác vụ chuẩn bị tài liệu này do không đụng đăng nhập/Firestore và bản gốc chặn offline.

## 9. Đối chiếu nguyên bản trong repo

Các asset bên dưới được đối chiếu kích thước và SHA-1 Git (hash 'blob <bytes>\0'+bytes), không chỉ SHA-1 payload. HTML có Git blob như mục1. File trích đối chiếu nguyên văn từng đoạn với offset; parse JavaScript bằng Acorn chỉ để kiểm cú pháp, không thực thi game. Khi tạo tài liệu, các đoạn trích đã đối chiếu nguyên văn với snapshot nguồn; hai file JS được kiểm cú pháp trước commit. Các file handoff/ sau commit phải được lấy lại blob để so byte với bản đã chuẩn bị. Công cụ parser chỉ dùng kiểm tra tài liệu, không được nhúng vào game hay thêm phụ thuộc runtime.

### Danh mục asset/tài nguyên snapshot (đường dẫn trong repo, byte, Git blob SHA-1)

- lac-gioi-2d-client/assets/d/02bf9486ed6cb9d1c49050.bin | 76994 | 490ba724e73e0063e485f974a115fb635de25089
- lac-gioi-2d-client/assets/d/045d0209621fc442c23215.bin | 112002 | 73606fb6c1c9727ad37237521b04307433d3daa1
- lac-gioi-2d-client/assets/d/0786ab4ced12ab6212e3a6.bin | 79135 | b19cfe7e09cce749c747b29465e54815c0d0a425
- lac-gioi-2d-client/assets/d/07afd55dc088c9b92c06c1.bin | 34368 | 263f901de225162e4f6af697e74d202883192259
- lac-gioi-2d-client/assets/d/0a236e08a82029b884ddbd.bin | 16192 | 72b5ca3b09fe060957daa23ef85a9d4a8b73ba59
- lac-gioi-2d-client/assets/d/0c48aa83318d8d762a9bdd.bin | 68504 | 342de6bd7fdc7d7986ddf5d4375dae79de6e8a2f
- lac-gioi-2d-client/assets/d/0c7d5689ac650f02ea7acf.bin | 24808 | 9e22a1d8eb7b5017a1e194d2a63b5ea04c9940de
- lac-gioi-2d-client/assets/d/0d963357195a626b528878.bin | 49185 | 3c5fe3e8e5716481c2ca3b14c34a8a09d5ea3a7c
- lac-gioi-2d-client/assets/d/10454160455db4d3622fb2.bin | 14560 | 71350f0ea8e5e94df77ba6e0c38d7b57af1eeebb
- lac-gioi-2d-client/assets/d/11b66970d580a08ba93159.bin | 10430 | 80bafec96418812c1ad623f4135f86f540951176
- lac-gioi-2d-client/assets/d/11ecbc02f9ac4de68bdfbb.bin | 69742 | 632e89305ac2423da45c0a52ef517e1a2963b029
- lac-gioi-2d-client/assets/d/12a94774eb7eb45d369167.bin | 33858 | bd550dc3792458bb9a79948bd3d85288389294d5
- lac-gioi-2d-client/assets/d/168cc66f55e7a9a183cfb4.bin | 108071 | 9b01da8bd367f994ea9a5c111496a549b1f9d6fc
- lac-gioi-2d-client/assets/d/1745cc9f997ae2aef8ddd0.bin | 29099 | c6893d266c3bbd20abd8298a96626c886ca98817
- lac-gioi-2d-client/assets/d/18ac22484ab386d89e6932.bin | 119803 | 1ae3a3a4f621b265d3b2cd93ff3589a1395b6e6f
- lac-gioi-2d-client/assets/d/1b0667039216bfc8bb4c60.bin | 77200 | 5c8471e6282f7066d0eacfe33674fddfac6a698f
- lac-gioi-2d-client/assets/d/2201087e6bfca21dff27a5.bin | 169961 | ab5e9266233f8c50dcdf038e4f8e43db6eb3b9a6
- lac-gioi-2d-client/assets/d/23a347ebd77c5c641431b6.bin | 14885 | dabddf1b3c1757b03a8fe043420a14e2777abeff
- lac-gioi-2d-client/assets/d/24fd0cbae635d6e128de4f.bin | 373894 | 2df4f138a594bebc1470543a77910883d1d79179
- lac-gioi-2d-client/assets/d/262c02d3e70dc59be9fd99.bin | 170632 | c6f795107f77ddb00918afe46e6d1be584e7b7b8
- lac-gioi-2d-client/assets/d/27fdd351c06819b216ee89.bin | 39823 | baf773e58574f9ccb3635d0b5909bcc142725e3e
- lac-gioi-2d-client/assets/d/2a7afd7b724bd6fb27ae8f.bin | 43938 | bfb32834344346b8f3c49fca9de5e079e840950e
- lac-gioi-2d-client/assets/d/2b638f7ae3fd52cd43fe94.bin | 30939 | c6e18e20ceb63564e300432afcd1626239e01c41
- lac-gioi-2d-client/assets/d/2cc033b9f8896183df0c79.bin | 33572 | 4662a80b11aa887400c607815a5ef234561c1177
- lac-gioi-2d-client/assets/d/2d3950b669263d3aa92c99.bin | 49177 | f5fc724d3ec687c006980a406ad57a872c73ac34
- lac-gioi-2d-client/assets/d/2f508715cdab06c3ff9442.bin | 47298 | a9d5eaf14957489aa1dc269d54002853af2bc177
- lac-gioi-2d-client/assets/d/302b18b406c89c9762469e.bin | 2305872 | 68bbd7f346c683ea98add19bf3c4926ec8ae9b3b
- lac-gioi-2d-client/assets/d/34249d56866332b3cfd165.bin | 23381 | 70823dce4667bda06f9cfe931c0734c7d964cf21
- lac-gioi-2d-client/assets/d/358af5c949cafd4b5c0963.bin | 134456 | 45388a28dab270b0afcc27ae2a27ba7c9f33a5c9
- lac-gioi-2d-client/assets/d/36709ec52169f21d3c641d.bin | 34014 | 667b15804e2a0d933ab6583bd4039ad338a98c01
- lac-gioi-2d-client/assets/d/373dde794d5d6850bee42d.bin | 8680 | bb0a4970aca3f4e393e1cc24d3cf15bbaaef2767
- lac-gioi-2d-client/assets/d/38a89e4ed849bf768bf96b.bin | 16111 | f3d08e010c05c7c07466699f244e91df0a4ef24b
- lac-gioi-2d-client/assets/d/38f1f30e2b8b5868fa3daa.bin | 34635 | 1b26f5c036ee1082c216f41a1da43d6f48192657
- lac-gioi-2d-client/assets/d/391a9d5790ac0e8be267dd.bin | 387968 | 24b274b2401b19fb4fe2e2017dde654d10437eda
- lac-gioi-2d-client/assets/d/3a7f8855fba3910063ef57.bin | 134869 | ddc935a49a20fd9f302bd9c98f854e54baa906fc
- lac-gioi-2d-client/assets/d/3a84e602615df31a4dee25.bin | 22242 | a5024b861de096acdba7b4e57fcdabdf0b616313
- lac-gioi-2d-client/assets/d/3ed38a0d50ff5f6543e719.bin | 34546 | 4817266b1d4913a2fe825f57a00441484807f047
- lac-gioi-2d-client/assets/d/3f99b51b2ae6cbc84974c8.bin | 67575 | 8fd308b5f2706e204712d846c625f57c3e4bf7f6
- lac-gioi-2d-client/assets/d/432c4e5c64fb3d72bdedbc.bin | 381312 | d0d4a65a6cd8ec242bb32c5f38b69ea67942d0cf
- lac-gioi-2d-client/assets/d/433e3dcaa75fe2d7462b4c.bin | 15279 | d055065f9e217015c699ec5194fa0572f4111b98
- lac-gioi-2d-client/assets/d/44839eb40945f830295e2b.bin | 76091 | 09a5bfbd27b5cccaa8a9b1e2a710343077e1ba14
- lac-gioi-2d-client/assets/d/4774721ee7a8a0d4480e16.bin | 28170 | f5ff5b2e4d6fa8544676ed7e48dfb1853e26f9eb
- lac-gioi-2d-client/assets/d/4955a0a01a891a1680358d.bin | 12481 | 4931937b99ef3158497abfbeb9e902d06c941c22
- lac-gioi-2d-client/assets/d/4d094944edb8d17e1eb79b.bin | 32327 | 4392706612d656cd221a9d15d948636558aab0b7
- lac-gioi-2d-client/assets/d/4de718f07d57a844d0ec80.bin | 23387 | cd12899e3c88cbc3c7f10e46374170e7a0b18576
- lac-gioi-2d-client/assets/d/4e5ec97c414882ae456858.bin | 21705 | c6c5db64f4cb99182756184bdb196f08388e63ca
- lac-gioi-2d-client/assets/d/4e7915a33a60c4f4ec491f.bin | 86781 | 27344f484981bc441ee9f05e15322f82d6f376fd
- lac-gioi-2d-client/assets/d/545452c8ed1cb7ac1b19c9.bin | 81734 | 025b3304d83e266acd0c0700f5cac3411234463a
- lac-gioi-2d-client/assets/d/5cdef1298f4414207b9bea.bin | 104346 | cc2c6d662da387071e208a349b5c98eb9b252d0d
- lac-gioi-2d-client/assets/d/5e27d63f49b4fa5c9f106d.bin | 8947 | d9dc79a18be7e7a25469d9f806e2dba1f2b01fb5
- lac-gioi-2d-client/assets/d/5ed21116d91e4a1bbebd80.bin | 81192 | 82f1d18305da08412f9aae6f50807597329d2c8e
- lac-gioi-2d-client/assets/d/62172cdf822b000145963e.bin | 9732 | 3f420fda26bf428203f3ed464b74e7044a415217
- lac-gioi-2d-client/assets/d/662be332d243e76dd9d4b7.bin | 21366 | c1bd6ccb937cab5d421c066558f50044ffa85e05
- lac-gioi-2d-client/assets/d/67caf7512f503462483051.bin | 22979 | 7304329e20d77637ee1bdc911906b0c3a7a37e49
- lac-gioi-2d-client/assets/d/684c4a283ba87dd4bb38fa.bin | 24392 | 894dcd9b81e9e92a47aaf03dd81cfbc150434ab9
- lac-gioi-2d-client/assets/d/6866b9e1f751cea5c0de47.bin | 43450 | 2c2701906964dfc7ae41481844ca13a0197ba4ad
- lac-gioi-2d-client/assets/d/6c857bfa0f375d18697adb.bin | 59030 | d4b631647fbfd97ee926ad02fc485fc05b0c0a89
- lac-gioi-2d-client/assets/d/6f4415847c441a579faa25.bin | 14350 | 062b42e4905c96a157d1c737872c4b7c0f21ce02
- lac-gioi-2d-client/assets/d/726f785d38e3589e9d9cec.bin | 3694926 | c3f8b4277d78fc167f7ece7f38c583bb0d7fee13
- lac-gioi-2d-client/assets/d/7441427a365a35d7a62981.bin | 438031 | a3c11979862e0ab6ca10d7bb44721d57de155215
- lac-gioi-2d-client/assets/d/74c2d7529207d8a2463b79.bin | 17916 | 9387ec13bd1f27b9edeb7b65f1487a55bc7e44c3
- lac-gioi-2d-client/assets/d/756faf3689d01e129f59bc.bin | 14100 | 04f2f7c28acdaf3c3658db699e34705eb41b7c04
- lac-gioi-2d-client/assets/d/79a59c8ae1265bd3634c93.bin | 109493 | b9b3d2d2b23861dd2e465096f935bd15f6e23588
- lac-gioi-2d-client/assets/d/7a8dc35d52cd9edf1ccd6a.bin | 26281 | a10489ae0dd90c85455a021b75fdd3fadaf26abb
- lac-gioi-2d-client/assets/d/7b92589df6762eac8fa6bd.bin | 44001 | 74d4aacfed487fd6796540111f415278cedf922e
- lac-gioi-2d-client/assets/d/7f0401d0c8736b645a4bfb.bin | 26814 | a4041a4bf7244dad8b6f52f66dea25ba1bf33d34
- lac-gioi-2d-client/assets/d/80a6b6d1238ccba0728794.bin | 11676 | 4fc6eeb6e2f7db68931e73b323ef9649629404cc
- lac-gioi-2d-client/assets/d/81a34ac77c1b3d9a87e021.bin | 23429 | 609ddf2fedfb14d3d7bfb93c27b49adbcb1aae46
- lac-gioi-2d-client/assets/d/84e293a794089fd994533c.bin | 56783 | 20800b6b915c817fd239f96710b9a23026018b96
- lac-gioi-2d-client/assets/d/85448c597a359391c4e63a.bin | 367398 | 0702e31aeabc73da7b98f3fdef43bdf4c9f7e0a5
- lac-gioi-2d-client/assets/d/8561acd0a58057a4cb686d.bin | 19727 | ab8aef922831fd8a061d18dccc0d707bee03dd7f
- lac-gioi-2d-client/assets/d/8a0a2f71af3e03127a0751.bin | 24212 | 2fefb3cad34e63ee57178a2dae858887e1c77498
- lac-gioi-2d-client/assets/d/8a0a9d3871faacf648e229.bin | 39727 | cdc506f5bd8e8053931c19074322a5d4947786e4
- lac-gioi-2d-client/assets/d/8a84a27e52a2dc2e3800e8.bin | 24769 | dc7ccdd2a02bce98305fcdcc3163cdd8d734bf0a
- lac-gioi-2d-client/assets/d/8bf1aaf1cc54e751090f3b.bin | 11998 | 9ca85577f14f3021a16fc437fab86e2f1176a5e4
- lac-gioi-2d-client/assets/d/8c37463e749f860c21bfc9.bin | 14323 | ef61a122eb71a47797b3b0673248c4fdee195be5
- lac-gioi-2d-client/assets/d/8cd0ed9b19013d38ea9ac7.bin | 33813 | 29a7ea13565c5470abb028161db1b5affa3110d0
- lac-gioi-2d-client/assets/d/8da7b6fd9b819377d221db.bin | 13506 | 268ee7f2335e731cf18612992cff30495d1f2c15
- lac-gioi-2d-client/assets/d/8f3377e6331c5939e8008c.bin | 26231 | 94e17f63fdd0381fcc03d92f0504424558784b1a
- lac-gioi-2d-client/assets/d/8f9371e6022c9804b1a22e.bin | 8596 | 92115ec584986339256cc7c4bb7a76d6b2b03481
- lac-gioi-2d-client/assets/d/91d06e9674abcc8c368999.bin | 70667 | cd0584d89fb23605a8cdb204a45ca542a503f512
- lac-gioi-2d-client/assets/d/93421eec1023948923c947.bin | 124475 | 7588e2808d57e880efe507cc4e19ada14d86abb4
- lac-gioi-2d-client/assets/d/93566b09f1b6b9e70324c1.bin | 21009 | 6dbe8919b3bdeeb8648ca23adc82aefe06d4df4e
- lac-gioi-2d-client/assets/d/93aeb266a269fba07fb1d6.bin | 32574 | 66d0ffc7bd627f07b20013d7854dd10b941e6b98
- lac-gioi-2d-client/assets/d/95cf84cae1bbf3ecc6c802.bin | 10335 | 49ef36f0c54a47054ac5ad5d4050383f56386a7e
- lac-gioi-2d-client/assets/d/9d6bda042bebb03f8963f4.bin | 9399 | 30c1d3c8f74976fc49b1a4dca4a20f8d87775a7f
- lac-gioi-2d-client/assets/d/9ff0e472d9556f4621204d.bin | 20179 | f7e626d27595b0ece2ef9f924930470749297cc2
- lac-gioi-2d-client/assets/d/a887989ad5ca2885948c5c.bin | 21716 | 9eda497e825c16a63eae0cbbdd7a32ccbf661e7d
- lac-gioi-2d-client/assets/d/ab01d127d89e059e39ebca.bin | 50120 | 0d4167e73abcd81bd66398f2d36f5a9517306f59
- lac-gioi-2d-client/assets/d/b0f3f0b8c006f130d6eea6.bin | 106472 | ac88519a55f859308aa5761b019a649b26f6355a
- lac-gioi-2d-client/assets/d/b126fdcf75b36989b6c146.bin | 82541 | 05eac6018021997696139e4c80978b14f4c2fee5
- lac-gioi-2d-client/assets/d/b1ffb64bcd1546670a37dd.bin | 78555 | 5aeffb7ce2561fa4eee2673308403a7912828ccc
- lac-gioi-2d-client/assets/d/b805dbdeb771e5a07e6d8a.bin | 15554 | e7204a088ff87365f1c6b0ffab33464c8e271af3
- lac-gioi-2d-client/assets/d/b9d83c998bb5b33198a411.bin | 24180 | d1918dabe936493014c3f03db544fcad71720135
- lac-gioi-2d-client/assets/d/bb54c37376f1ebb83b32f3.bin | 113021 | aca1038e5a483c78be1d23349e4b4ebc5156e993
- lac-gioi-2d-client/assets/d/bc4504d3cb1362882453e7.bin | 18962 | 32874ec5ef203e785a1f58a176b538fd275bebef
- lac-gioi-2d-client/assets/d/c03fd7e893092b72b4eb80.bin | 98065 | 41d089586b25653fe6d60806a292fd9913adcf28
- lac-gioi-2d-client/assets/d/ce3897a9afb9d31e24cf0c.bin | 14266 | 90d39866e2b277866d7401904ad3eeedf221570d
- lac-gioi-2d-client/assets/d/cf2f22ecce4b51204d69b8.bin | 86580 | fe840401475f2bfffb9524038c9f2fd92ae945dd
- lac-gioi-2d-client/assets/d/cfc815bb8b9eb9a968baf0.bin | 16011 | 3c74db7a04f8ff3972dc80c1188a6be1f3699141
- lac-gioi-2d-client/assets/d/d1137041152594608394a6.bin | 12375 | 1ca10702ac958dabea6f80fc946e8ccd0fc3c132
- lac-gioi-2d-client/assets/d/d13cfa4242c19161911d7f.bin | 14980 | 5bc1abc766dbc4bfa868a6464d47864939014c5b
- lac-gioi-2d-client/assets/d/d66e866321b726ffdc8c76.bin | 22167 | 000f79e30c754eeba054d118ed6e5d9358daf06e
- lac-gioi-2d-client/assets/d/d70cd49c6a1fd8e7b4d58a.bin | 34356 | ee8a1c2cac415549dd3cd93f74c61698b3c95652
- lac-gioi-2d-client/assets/d/d804c301f42408d8bcffb0.bin | 23849 | d17e53255961eb4d00dbf787d2daec980db8d3c9
- lac-gioi-2d-client/assets/d/d829177dbe1b24ac37c3b6.bin | 17494 | e49a28714f9fa2a1ed99b0e428652d8d9a74423c
- lac-gioi-2d-client/assets/d/dc36cad64e57cc283928e3.bin | 21479 | 15e038196753d780e588b5c5179f9867d3122ff2
- lac-gioi-2d-client/assets/d/de9a21353c1e8b91223d5d.bin | 21005 | a9c8d68ff51d4696d82e17fc5e219751337edfd0
- lac-gioi-2d-client/assets/d/e013ad91a5f75814936d18.bin | 71807 | 8a8ae094857f6381690e986ecd81f2b68289f520
- lac-gioi-2d-client/assets/d/e03e09016513acad2f397a.bin | 16439 | 21cc3493c1b113a3533cc98a3355f994847b77de
- lac-gioi-2d-client/assets/d/e1f3a65e458274fa06662b.bin | 168141 | dfbfd67080a0dd38301aa3867a8f307e7aee9841
- lac-gioi-2d-client/assets/d/e277b1622f1bfd04db22c7.bin | 21661 | e338e6c60a5b6e52bcd9fde362a0092dbdeb48c1
- lac-gioi-2d-client/assets/d/e4a2d845716ae76a668c18.bin | 170682 | 3ccd992a8f5c32ff79cec93607066e883f272621
- lac-gioi-2d-client/assets/d/e51aa89696a44ad21ee937.bin | 18662 | 5f869d4bab18c5a5438f780f3f1a016fc58650e8
- lac-gioi-2d-client/assets/d/e5f425569cf1869e93f0c7.bin | 16225 | 5265755826ef63642a6da5794f478bcfc2e65b8f
- lac-gioi-2d-client/assets/d/e90f3872911714f199d1ff.bin | 25005 | a7ba4f11d04beff26647488454a364126e022a59
- lac-gioi-2d-client/assets/d/ea8cf2436f961bdc26d6d9.bin | 13790 | e5a2ea9927cb2eb6a71e030e756265ff9605d6d6
- lac-gioi-2d-client/assets/d/ecc567436889a02ff5567f.bin | 49265 | 0893950aa871f433ad04b4f577d68e91bc2b5366
- lac-gioi-2d-client/assets/d/ee6246a1b6c6d786b7e970.bin | 12813 | 5bc3bb2e07fa4242698bff0eb4a15fd2246247b8
- lac-gioi-2d-client/assets/d/effb063ea5dd7c12d6d891.bin | 11519 | 93d05fb18bdd41c8a846cccf837021111abb4f6c
- lac-gioi-2d-client/assets/d/effb18479b18447171c8dd.bin | 24286 | d2105d5937d7ad06244e3055f8f7e7b1b89907fe
- lac-gioi-2d-client/assets/d/f166341ad292d27ea1363c.bin | 28029 | f89eaccc2d46137449569960f062ab5fab0df977
- lac-gioi-2d-client/assets/d/f20457ea33b9d1dd2842a3.bin | 20679 | fd5bd64832b41293baa54d6cf4137d36559028c9
- lac-gioi-2d-client/assets/d/f21d1bb89b23597b1c0953.bin | 70546 | 801f78319c29be50d95ae53c175d405d6871c9cc
- lac-gioi-2d-client/assets/d/f2b18b97171367b0e8f060.bin | 28211 | 20d6d452352539afc43f5ef9f25349707c7acc4b
- lac-gioi-2d-client/assets/d/f3cede11a15b19f55406b6.bin | 112307 | 6576548ebb61d3e295b2cca9e83b35a99070fb13
- lac-gioi-2d-client/assets/d/f582c3e4acc3d32cb9b575.bin | 20909 | 96aa6db0c0e8e9f766473154a78df2f0dc625244
- lac-gioi-2d-client/assets/d/f5c920255025e60b6d7467.bin | 33793 | d820de5508d7e75705c933da89f5cd05e227f9d6
- lac-gioi-2d-client/assets/d/f6c2cb71e65df123938e9f.bin | 25099 | 286b32da452282e2bbd55ca080c57622d412a339
- lac-gioi-2d-client/assets/d/f759607bfd0c1946809dc1.bin | 113383 | 0dd308974b4e12733265f379ceff47b4f26cffe2
- lac-gioi-2d-client/assets/d/f7801c801277d36217c299.bin | 385916 | ef4b77b88ede8d2f184d8facd0c18eb6695df5eb
- lac-gioi-2d-client/assets/d/fca7ea8012692fb435b31d.bin | 26891 | 24ccc9b762a8bb981b9acf3424df88583acca6e0
- lac-gioi-2d-client/assets/fonts/BeVietnamPro-Regular.ttf | 132948 | dfa34c09fe2bae0626e00aa3265af2119345c27b
- lac-gioi-2d-client/assets/fonts/be-vietnam-pro.css | 4602 | 37a5ef1dba46555f08c8fdeaa16bc40efb1f6048
- lac-gioi-2d-client/assets/pack0.js | 57327 | 37d31941c485b492a67edb0a27d31c308f9873d0
- lac-gioi-2d-client/assets/pack1.js | 52034 | 675c4a93d923129daee62006760584254a448b4f
- lac-gioi-2d-client/assets/pack10.js | 58140 | 4d1dc3ce46b5864e219d9c1b028637f1c67eaecf
- lac-gioi-2d-client/assets/pack11.js | 26495 | 12c31513743ad019a62e0ac4b36c0a66b030fad3
- lac-gioi-2d-client/assets/pack2.js | 87090 | 34cbb89afc6f7ff5c767f12acf85f223e3b29854
- lac-gioi-2d-client/assets/pack3.js | 27959 | cc28e9b0c5b8b8d34e784771828050e1333077aa
- lac-gioi-2d-client/assets/pack4.js | 16499 | e6adfcb80bab11f96637756e7548ac6ff442c44d
- lac-gioi-2d-client/assets/pack5.js | 82763 | ee93ca54cce24b8acc88757eb40a7039eb56f1c7
- lac-gioi-2d-client/assets/pack6.js | 161157 | 3a02525138dbce69262997da8911fc1ca078d567
- lac-gioi-2d-client/assets/pack7.js | 184544 | 422faaff55623e04683f4b2e3fa5ca4ccfc2fa81
- lac-gioi-2d-client/assets/pack8.js | 277342 | a2b2a6790ecb17238130f47c3c65de860c370ae4
- lac-gioi-2d-client/assets/pack9.js | 112894 | 9fad41de630985b96cd934fc251e2e92dc42e84c
- assets/logo.png | 1839513 | 7fcc0e9b82d56e622c11632e1664b58290b06881
- lac-gioi-2d-client/htd-creatures-v17.png | 38297 | 414712a3227f1d427433312bb39400570d20424c
- lac-gioi-2d-client/icon-180.png | 44068 | dedf1238268002756aeaa009443eedd40ab3817e
- lac-gioi-2d-client/icon-64.png | 11699 | 2cb3679f0d8234f45ea906f0533f6abdf28f6ef5
- lac-gioi-2d-client/manifest.json | 22010 | a2c2a7197e71f3d9d6caed923d62170669f261b1
- lac-gioi-2d-client/manifest.webmanifest | 346 | 9249a6b9e4d76cc81e1a912d8520d4e0d5abe4dc
