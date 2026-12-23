/* Grammar — 8 units theo Bài giảng Tiếng Anh 2 (mục B. Grammar). Phần review tóm tắt lại quy tắc trong giáo trình;
   câu bài tập và giải thích do người soạn app viết mới (không chép câu trong giáo trình). */
const GR=[
{u:1,title:'My life and home',points:'Prepositions of time · Frequency adverbs · Present simple & continuous · State verbs · Quantifiers',
review:`
<h3>1. Prepositions of time</h3>
<div class="tbl"><table><thead><tr><th>Giới từ</th><th>Dùng với</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td><b>at</b></td><td>giờ, thời điểm, dịp lễ</td><td>at 7 o'clock, at noon, at night, at the weekend, at Tet</td></tr>
<tr><td><b>on</b></td><td>thứ, ngày, ngày cụ thể</td><td>on Monday, on 15th May, on my birthday, on Sunday morning</td></tr>
<tr><td><b>in</b></td><td>buổi, tháng, mùa, năm, khoảng dài</td><td>in the morning, in July, in summer, in 2025</td></tr>
</tbody></table></div>
<p class="warn">Không dùng giới từ trước <i>this, next, last, every, today, tomorrow</i>: <s>on next Monday</s> → next Monday.</p>
<h3>2. Frequency adverbs</h3>
<p>always (100%) › usually › often › sometimes › rarely/seldom › never (0%).</p>
<ul><li>Đứng <b>trước động từ thường</b>: She <b>usually</b> walks to school.</li>
<li>Đứng <b>sau động từ be</b>: He <b>is never</b> late.</li>
<li>Câu hỏi: <i>How often do you…?</i> – Once/twice/three times a week.</li></ul>
<h3>3. Present simple & present continuous</h3>
<div class="tbl"><table><thead><tr><th></th><th>Present simple</th><th>Present continuous</th></tr></thead><tbody>
<tr><td>Dạng</td><td>I/You/We/They <b>work</b>; He/She/It <b>works</b>; don't/doesn't + V</td><td>am/is/are + <b>V-ing</b></td></tr>
<tr><td>Dùng khi</td><td>thói quen, sự thật, lịch trình</td><td>việc đang diễn ra lúc nói, tạm thời, kế hoạch đã sắp xếp</td></tr>
<tr><td>Dấu hiệu</td><td>every day, usually, often, on Mondays</td><td>now, at the moment, Look!, Listen!, this week</td></tr>
</tbody></table></div>
<h3>4. State verbs</h3>
<p>Động từ chỉ trạng thái thường <b>không</b> dùng ở thì tiếp diễn: <i>know, understand, believe, like, love, hate, want, need, prefer, own, belong, seem</i>. <s>I'm knowing</s> → I know.</p>
<h3>5. Quantifiers</h3>
<div class="tbl"><table><thead><tr><th></th><th>Danh từ đếm được số nhiều</th><th>Danh từ không đếm được</th></tr></thead><tbody>
<tr><td>Ít</td><td>a few (people)</td><td>a bit of / a little (advice)</td></tr>
<tr><td>Nhiều</td><td>many (câu hỏi, phủ định)</td><td>much (câu hỏi, phủ định)</td></tr>
<tr><td>Nhiều (khẳng định)</td><td colspan="2">a lot of / lots of (cả hai loại)</td></tr>
</tbody></table></div>`,
ex:[
 {q:'We usually have lunch ___ noon.',o:['in','on','at'],a:2,why:'"at" dùng với thời điểm: at noon, at 7 o\'clock.'},
 {q:'My birthday is ___ 15th May.',o:['in','on','at'],a:1,why:'"on" dùng với ngày cụ thể: on 15th May.'},
 {q:'I often go jogging ___ the morning.',o:['in','on','at'],a:0,why:'"in" dùng với buổi trong ngày: in the morning/afternoon/evening (nhưng at night).'},
 {q:'Look! It ___ outside.',o:['rains','is raining','rained'],a:1,why:'"Look!" báo hiệu việc đang xảy ra lúc nói → present continuous.'},
 {q:'Water ___ at 100°C.',o:['boils','is boiling','boiled'],a:0,why:'Sự thật hiển nhiên → present simple.'},
 {q:'I ___ what you mean.',o:['\'m understanding','understand','am understand'],a:1,why:'"understand" là state verb, không dùng thì tiếp diễn.'},
 {q:'She ___ late for class.',o:['never is','is never','never be'],a:1,why:'Trạng từ tần suất đứng SAU động từ be: is never.'},
 {q:'There aren\'t ___ buses at night.',o:['much','many','a bit of'],a:1,why:'"buses" đếm được số nhiều, câu phủ định → many.'},
 {q:'Can I give you ___ advice?',o:['a few','many','a bit of'],a:2,why:'"advice" không đếm được → a bit of / a little.'},
 {t:'gap',q:'Listen! Somebody ___ (sing) in the next room.',a:['is singing','\'s singing'],why:'"Listen!" → việc đang diễn ra → is singing.'},
 {t:'gap',q:'How ___ money do you need for the trip?',a:['much'],why:'"money" không đếm được, câu hỏi → How much.'},
 {t:'gap',q:'My sister ___ (not / like) coffee.',a:['doesn\'t like','does not like'],why:'Ngôi thứ ba số ít, phủ định present simple: doesn\'t + V nguyên mẫu.'}]},

{u:2,title:'At school',points:'Past simple · Past continuous · used to · So (do) I / Nor (do) I',
review:`
<h3>1. Past simple</h3>
<ul><li>Khẳng định: V-ed (worked) hoặc động từ bất quy tắc (went, saw, bought).</li>
<li>Phủ định / câu hỏi: <b>didn't / Did + V nguyên mẫu</b>: I <b>didn't go</b>. <b>Did</b> you <b>see</b> it?</li>
<li>Dùng cho việc đã xong ở thời điểm xác định: <i>yesterday, last week, in 2020, two days ago</i>.</li></ul>
<h3>2. Past continuous</h3>
<ul><li>Dạng: <b>was/were + V-ing</b>.</li>
<li>Việc đang diễn ra tại một thời điểm trong quá khứ: <i>At 8 pm I <b>was doing</b> my homework.</i></li>
<li>Việc đang diễn ra thì bị việc khác cắt ngang: <i>I <b>was walking</b> home <b>when</b> it <b>started</b> to rain. <b>While</b> we <b>were having</b> dinner, the lights went out.</i></li></ul>
<h3>3. used to</h3>
<ul><li><b>used to + V</b>: thói quen hoặc trạng thái trong quá khứ, nay không còn: <i>I <b>used to</b> play football every weekend.</i></li>
<li>Phủ định / câu hỏi: <b>didn't use to</b> / <b>Did</b> you <b>use to</b>…? (không có "d").</li></ul>
<h3>4. So (do) I / Nor (Neither) (do) I</h3>
<div class="tbl"><table><thead><tr><th>Câu của người nói</th><th>Đồng ý (giống mình)</th></tr></thead><tbody>
<tr><td>I passed the exam. (khẳng định)</td><td><b>So did I.</b></td></tr>
<tr><td>I can't swim. (phủ định)</td><td><b>Neither / Nor can I.</b></td></tr>
<tr><td>I'm tired.</td><td><b>So am I.</b></td></tr></tbody></table></div>
<p class="warn">Trợ động từ phải cùng thì và loại với câu trước: do/does/did, am/is/are, can, have…</p>`,
ex:[
 {q:'I ___ my keys yesterday.',o:['lose','lost','was losing'],a:1,why:'"yesterday" + việc đã xong → past simple: lost.'},
 {q:'While I ___ TV, the phone rang.',o:['watched','was watching','were watching'],a:1,why:'Việc đang diễn ra (While…) bị cắt ngang → was watching (chủ ngữ I).'},
 {q:'What ___ you doing at 8 pm last night?',o:['did','was','were'],a:2,why:'Past continuous với "you": were you doing.'},
 {q:'At 9 o\'clock last night, I ___ my homework.',o:['did','was doing','do'],a:1,why:'Đang làm tại một thời điểm cụ thể trong quá khứ → past continuous.'},
 {q:'She ___ to school by bus, but now she walks.',o:['used to go','use to go','was going'],a:0,why:'Thói quen trong quá khứ nay không còn → used to + V.'},
 {q:'Did you ___ live in Hue?',o:['used to','use to','using to'],a:1,why:'Câu hỏi với Did → use to (không có "d").'},
 {q:'"I passed the exam." "___ did I."',o:['So','Neither','Nor'],a:0,why:'Câu khẳng định → So did I.'},
 {q:'"I can\'t swim." "___ can I."',o:['So','Neither','Too'],a:1,why:'Câu phủ định → Neither/Nor can I.'},
 {t:'gap',q:'We ___ (not / go) out last weekend because it rained.',a:['didn\'t go','did not go'],why:'Phủ định past simple: didn\'t + V nguyên mẫu.'},
 {t:'gap',q:'My grandfather ___ to work in a factory, but now he\'s retired.',a:['used'],why:'used to + V: thói quen/trạng thái trong quá khứ.'},
 {t:'gap',q:'"I don\'t like horror films." "___ do I."',a:['nor','neither'],why:'Đồng ý với câu phủ định → Nor/Neither do I.'},
 {t:'gap',q:'She ___ (buy) a new phone last month.',a:['bought'],why:'buy là động từ bất quy tắc: buy – bought – bought.'}]},

{u:3,title:'Having fun',points:'Verbs followed by to-infinitive or -ing',
review:`
<h3>Verbs + to-infinitive</h3>
<p class="chips"><span>afford</span><span>agree</span><span>arrange</span><span>choose</span><span>decide</span><span>expect</span><span>hope</span><span>learn</span><span>manage</span><span>offer</span><span>plan</span><span>promise</span><span>refuse</span><span>seem</span><span>want</span><span>would like</span></p>
<p><i>When I was 15, I <b>decided to become</b> a musician.</i></p>
<h3>Verbs + -ing</h3>
<p class="chips"><span>admit</span><span>avoid</span><span>can't stand</span><span>consider</span><span>dislike</span><span>don't mind</span><span>enjoy</span><span>fancy</span><span>feel like</span><span>finish</span><span>give up</span><span>imagine</span><span>mind</span><span>miss</span><span>practise</span><span>put off</span><span>suggest</span></p>
<p><i>Mike <b>kept falling</b> asleep. I <b>enjoy playing</b> chess.</i> Sau giới từ cũng dùng V-ing: <i>look forward <b>to seeing</b>, good <b>at drawing</b></i>.</p>
<h3>Cả hai, nghĩa không đổi</h3>
<p>begin, start, continue: <i>It started <b>to rain / raining</b>.</i> Với like, love, hate, prefer nghĩa gần như nhau (love/hate thường đi với -ing).</p>
<h3>Cả hai, nghĩa khác nhau</h3>
<div class="tbl"><table><thead><tr><th></th><th>+ to V</th><th>+ V-ing</th></tr></thead><tbody>
<tr><td>remember / forget</td><td>nhớ/quên <b>phải làm</b> (việc chưa làm): Remember <b>to lock</b> the door.</td><td>nhớ/quên <b>đã làm</b>: I'll never forget <b>seeing</b> the sea for the first time.</td></tr>
<tr><td>stop</td><td>dừng lại <b>để</b> làm việc khác: He stopped <b>to buy</b> a drink.</td><td>thôi không làm nữa: He stopped <b>smoking</b>.</td></tr>
<tr><td>try</td><td>cố gắng: I tried <b>to open</b> the door.</td><td>thử làm: Try <b>drinking</b> some warm water.</td></tr>
</tbody></table></div>`,
ex:[
 {q:'I really enjoy ___ chess with my dad.',o:['play','to play','playing'],a:2,why:'enjoy + V-ing.'},
 {q:'They decided ___ a new car.',o:['buying','to buy','buy'],a:1,why:'decide + to V.'},
 {q:'Would you like ___ to the cinema tonight?',o:['going','to go','go'],a:1,why:'would like + to V.'},
 {q:'He gave up ___ fast food last year.',o:['eating','to eat','eat'],a:0,why:'give up (bỏ, thôi) + V-ing.'},
 {q:'We can\'t afford ___ a holiday abroad this year.',o:['taking','to take','take'],a:1,why:'afford + to V.'},
 {q:'Do you mind ___ the window? It\'s hot.',o:['opening','to open','open'],a:0,why:'mind + V-ing.'},
 {q:'She refused ___ the question.',o:['answering','to answer','answer'],a:1,why:'refuse + to V.'},
 {q:'I\'ll never forget ___ the sea for the first time.',o:['to see','seeing','see'],a:1,why:'forget + V-ing = quên việc ĐÃ làm (kỷ niệm).'},
 {t:'gap',q:'My parents promised ___ (buy) me a bike for my birthday.',a:['to buy'],why:'promise + to V.'},
 {t:'gap',q:'Please avoid ___ (use) your phone in class.',a:['using'],why:'avoid + V-ing.'},
 {t:'gap',q:'I hope ___ (pass) the final exam.',a:['to pass'],why:'hope + to V.'},
 {t:'gap',q:'Have you finished ___ (do) your homework?',a:['doing'],why:'finish + V-ing.'}]},

{u:4,title:'On holiday',points:'Comparative & superlative adjectives · a bit / much / far · (not) as … as · Gradable & non-gradable adjectives',
review:`
<h3>1. So sánh hơn và so sánh nhất</h3>
<div class="tbl"><table><thead><tr><th>Tính từ</th><th>So sánh hơn</th><th>So sánh nhất</th></tr></thead><tbody>
<tr><td>1 âm tiết: cheap</td><td>cheap<b>er</b> than</td><td>the cheap<b>est</b></td></tr>
<tr><td>Kết thúc bằng phụ âm-nguyên âm-phụ âm: big</td><td>big<b>ger</b></td><td>the big<b>gest</b></td></tr>
<tr><td>Kết thúc bằng -y: happy, heavy</td><td>happ<b>ier</b></td><td>the happ<b>iest</b></td></tr>
<tr><td>2+ âm tiết: expensive</td><td><b>more</b> expensive</td><td><b>the most</b> expensive</td></tr>
<tr><td>Bất quy tắc</td><td>good → better, bad → worse, far → further</td><td>the best, the worst, the furthest</td></tr>
</tbody></table></div>
<h3>2. Bổ nghĩa cho so sánh hơn</h3>
<p>Chênh lệch nhỏ: <b>a bit, a little, slightly</b> warmer. Chênh lệch lớn: <b>much, far, a lot</b> bigger. <s>very bigger</s>.</p>
<h3>3. (not) as … as</h3>
<p>Bằng nhau: <i>Today is <b>as hot as</b> yesterday.</i> Không bằng: <i>My phone <b>isn't as expensive as</b> yours</i> (= yours is more expensive).</p>
<h3>4. Gradable & non-gradable adjectives</h3>
<div class="tbl"><table><thead><tr><th>Gradable (có mức độ)</th><th>Non-gradable (cực độ)</th></tr></thead><tbody>
<tr><td>big, small, hot, cold, tired, good, interesting</td><td>enormous, tiny, boiling, freezing, exhausted, fantastic, fascinating</td></tr>
<tr><td>đi với <b>very, extremely, quite, a bit</b></td><td>đi với <b>absolutely, totally, completely</b></td></tr>
</tbody></table></div>
<p class="warn"><s>very freezing</s> → absolutely freezing; <s>absolutely cold</s> → very cold. "really" dùng được với cả hai.</p>`,
ex:[
 {q:'This hotel is ___ than the one near the beach.',o:['cheap','cheaper','cheapest'],a:1,why:'Có "than" → so sánh hơn: cheaper.'},
 {q:'It\'s the ___ building in the city.',o:['taller','most tall','tallest'],a:2,why:'Tính từ 1 âm tiết, so sánh nhất: the tallest.'},
 {q:'My room is ___ bigger than yours.',o:['very','much','most'],a:1,why:'Bổ nghĩa cho so sánh hơn dùng much/far/a lot, không dùng very.'},
 {q:'Today is ___ hot as yesterday.',o:['as','so','than'],a:0,why:'Cấu trúc so sánh bằng: as + adj + as.'},
 {q:'The view from the top was ___ amazing!',o:['very','absolutely','a bit'],a:1,why:'"amazing" là tính từ cực độ (non-gradable) → absolutely.'},
 {q:'It\'s ___ cold today, so wear a jacket.',o:['absolutely','very','completely'],a:1,why:'"cold" là tính từ có mức độ (gradable) → very.'},
 {q:'This is the ___ day of my life!',o:['good','better','best'],a:2,why:'good – better – the best (bất quy tắc).'},
 {q:'The traffic today is ___ worse than yesterday.',o:['far','very','more'],a:0,why:'"far + so sánh hơn" để nhấn mạnh chênh lệch lớn.'},
 {t:'gap',q:'Your bag is ___ (heavy) than mine.',a:['heavier'],why:'Tính từ tận cùng -y: heavy → heavier.'},
 {t:'gap',q:'Mount Everest is ___ (high) mountain in the world.',a:['the highest'],why:'So sánh nhất phải có "the": the highest.'},
 {t:'gap',q:'My brother isn\'t as ___ (tall) as me.',a:['tall'],why:'Trong as … as dùng tính từ nguyên mẫu.'},
 {t:'gap',q:'The new road is far ___ (wide) than the old one.',a:['wider'],why:'wide → wider (thêm -r vì đã có e).'}]},

{u:5,title:'Different feelings',points:'can, could, might, may · should, must, mustn\'t, have to, don\'t have to',
review:`
<h3>1. Khả năng và khả năng xảy ra</h3>
<div class="tbl"><table><thead><tr><th>Modal</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td><b>can / can't</b></td><td>có thể (năng lực hiện tại)</td><td>She <b>can</b> speak French.</td></tr>
<tr><td><b>could / couldn't</b></td><td>năng lực trong quá khứ; khả năng</td><td>I <b>could</b> swim when I was five.</td></tr>
<tr><td><b>might / may</b></td><td>có lẽ, có thể (không chắc)</td><td>It <b>might</b> rain later. She <b>may</b> be at home.</td></tr>
<tr><td><b>Can / Could / May I…?</b></td><td>xin phép (May lịch sự nhất)</td><td><b>May</b> I use your pen?</td></tr>
</tbody></table></div>
<h3>2. Lời khuyên, bắt buộc, cấm</h3>
<div class="tbl"><table><thead><tr><th>Modal</th><th>Nghĩa</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td><b>should / shouldn't</b></td><td>nên / không nên (lời khuyên)</td><td>You <b>should</b> go to bed early.</td></tr>
<tr><td><b>must</b></td><td>phải (người nói thấy cần)</td><td>I <b>must</b> call my mum.</td></tr>
<tr><td><b>have to</b></td><td>phải (quy định, hoàn cảnh)</td><td>We <b>have to</b> wear a uniform.</td></tr>
<tr><td><b>mustn't</b></td><td><b>cấm</b></td><td>You <b>mustn't</b> smoke here.</td></tr>
<tr><td><b>don't have to</b></td><td><b>không cần</b> (không bắt buộc)</td><td>It's Sunday, so I <b>don't have to</b> get up early.</td></tr>
</tbody></table></div>
<p class="warn">Sau modal dùng V nguyên mẫu không "to": <s>should to go</s>, <s>can swims</s>. Quá khứ của must/have to là <b>had to</b>.</p>`,
ex:[
 {q:'When I was five, I ___ swim.',o:['can','could','might'],a:1,why:'Năng lực trong quá khứ → could.'},
 {q:'Take an umbrella. It ___ rain later.',o:['might','must','can\'t'],a:0,why:'Khả năng không chắc chắn → might.'},
 {q:'You ___ smoke in the hospital.',o:['don\'t have to','mustn\'t','needn\'t'],a:1,why:'Cấm → mustn\'t. "don\'t have to" chỉ là không cần.'},
 {q:'Tomorrow is Sunday, so I ___ get up early.',o:['mustn\'t','don\'t have to','can\'t'],a:1,why:'Không bắt buộc → don\'t have to.'},
 {q:'You look tired. You ___ go to bed early.',o:['should','mustn\'t','couldn\'t'],a:0,why:'Lời khuyên → should.'},
 {q:'All students ___ wear a uniform at my school.',o:['have to','don\'t have to','might'],a:0,why:'Quy định của trường → have to.'},
 {q:'___ I use your pen, please?',o:['Must','May','Should'],a:1,why:'Xin phép lịch sự → May I…?'},
 {q:'You ___ eat so much junk food. It\'s bad for you.',o:['should','shouldn\'t','have to'],a:1,why:'Lời khuyên không nên → shouldn\'t.'},
 {t:'gap',q:'Sorry, I ___ (not / can) come to the party tonight. I\'m ill.',a:['can\'t','cannot','can not'],why:'Phủ định của can: can\'t / cannot.'},
 {t:'gap',q:'She ___ (have to) work last Saturday.',a:['had to'],why:'Quá khứ của have to là had to.'},
 {t:'gap',q:'We ___ (must / not) be late for the exam.',a:['mustn\'t','must not'],why:'Cấm/không được phép → mustn\'t.'},
 {t:'gap',q:'He ___ speak three languages when he was ten. (ability)',a:['could'],why:'Năng lực trong quá khứ → could.'}]},

{u:6,title:'That\'s entertainment',points:'Present perfect · Present perfect or past simple',
review:`
<h3>1. Present perfect</h3>
<ul><li>Dạng: <b>have / has + V3</b> (past participle): I <b>have finished</b>. She <b>hasn't seen</b> it. <b>Have</b> you ever <b>been</b>…?</li>
<li>Dùng khi: trải nghiệm (không nói thời điểm), việc vừa xảy ra có kết quả ở hiện tại, việc bắt đầu trong quá khứ và còn tiếp tục.</li>
<li>Từ đi kèm: <b>ever, never, already, just, yet, for, since, so far, recently</b>.</li></ul>
<div class="tbl"><table><thead><tr><th>Từ</th><th>Vị trí / nghĩa</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td>just, already</td><td>giữa have và V3</td><td>I've <b>just</b> eaten. She's <b>already</b> left.</td></tr>
<tr><td>yet</td><td>cuối câu hỏi / phủ định</td><td>Have you finished <b>yet</b>? I haven't seen it <b>yet</b>.</td></tr>
<tr><td>for</td><td>+ khoảng thời gian</td><td>for three years, for a long time</td></tr>
<tr><td>since</td><td>+ mốc thời gian</td><td>since 2020, since last Monday</td></tr>
</tbody></table></div>
<h3>2. Present perfect hay past simple?</h3>
<ul><li>Có thời điểm xác định trong quá khứ (<i>yesterday, last year, in 2019, ago, When…?</i>) → <b>past simple</b>: <i>I <b>saw</b> that film last week.</i></li>
<li>Không nói thời điểm / liên quan hiện tại → <b>present perfect</b>: <i>I <b>have seen</b> that film three times.</i></li></ul>
<h3>3. been / gone</h3>
<p>She <b>has been</b> to Japan (đã đi và đã về). She <b>has gone</b> to Japan (đã đi, giờ đang ở đó).</p>`,
ex:[
 {q:'I ___ this film three times.',o:['have seen','saw','see'],a:0,why:'Trải nghiệm, không nói thời điểm → present perfect.'},
 {q:'She ___ to Japan in 2019.',o:['has gone','went','has been'],a:1,why:'Có mốc quá khứ "in 2019" → past simple.'},
 {q:'Have you finished your homework ___?',o:['already','yet','just'],a:1,why:'"yet" đứng cuối câu hỏi.'},
 {q:'We have lived here ___ 2018.',o:['for','since','ago'],a:1,why:'since + mốc thời gian.'},
 {q:'He has worked here ___ ten years.',o:['for','since','in'],a:0,why:'for + khoảng thời gian.'},
 {q:'"Where\'s Lan?" "She ___ to the shop. She\'ll be back soon."',o:['has been','has gone','went'],a:1,why:'Đã đi và chưa về → has gone.'},
 {q:'I ___ my keys. I can\'t find them anywhere.',o:['lost','have lost','had lost'],a:1,why:'Việc trong quá khứ còn kết quả ở hiện tại (không tìm thấy) → present perfect.'},
 {q:'When ___ you start learning English?',o:['have','did','has'],a:1,why:'Câu hỏi với "When" hỏi thời điểm → past simple.'},
 {t:'gap',q:'Have you ever ___ (eat) sushi?',a:['eaten'],why:'eat – ate – eaten.'},
 {t:'gap',q:'They ___ (not / see) the new film yet.',a:['haven\'t seen','have not seen'],why:'Phủ định present perfect + yet.'},
 {t:'gap',q:'My father ___ (buy) a new car last week.',a:['bought'],why:'"last week" → past simple.'},
 {t:'gap',q:'How long have you ___ (know) your best friend?',a:['known'],why:'know – knew – known; How long + present perfect.'}]},

{u:7,title:'Stay fit and healthy',points:'Relative clauses · Past perfect',
review:`
<h3>1. Relative clauses</h3>
<div class="tbl"><table><thead><tr><th>Đại từ</th><th>Thay cho</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td><b>who</b></td><td>người</td><td>The man <b>who</b> lives next door is a doctor.</td></tr>
<tr><td><b>which</b></td><td>vật, con vật</td><td>This is the book <b>which</b> I told you about.</td></tr>
<tr><td><b>that</b></td><td>người hoặc vật (mệnh đề xác định)</td><td>The film <b>that</b> we saw was great.</td></tr>
<tr><td><b>whose</b></td><td>sở hữu (của ai)</td><td>That's the girl <b>whose</b> brother is a footballer.</td></tr>
<tr><td><b>where</b></td><td>nơi chốn</td><td>The hospital <b>where</b> I was born…</td></tr>
</tbody></table></div>
<ul><li><b>Mệnh đề xác định</b> (không có dấu phẩy): cần để biết ta nói về ai/cái gì. Có thể bỏ đại từ khi nó làm tân ngữ: <i>The girl (who) I met yesterday…</i></li>
<li><b>Mệnh đề không xác định</b> (có dấu phẩy): thêm thông tin; <b>không dùng "that"</b>, không bỏ đại từ: <i>My friend Lucy, <b>who</b> is a snowboarder, …</i></li></ul>
<h3>2. Past perfect</h3>
<ul><li>Dạng: <b>had + V3</b>: I <b>had left</b>. She <b>hadn't seen</b>.</li>
<li>Dùng cho việc xảy ra <b>trước</b> một việc khác trong quá khứ: <i>When we arrived, the film <b>had</b> already <b>started</b>.</i></li>
<li>Thường đi với <i>already, just, never, before, by the time, when</i>.</li></ul>`,
ex:[
 {q:'The man ___ lives next door is a doctor.',o:['which','who','whose'],a:1,why:'Thay cho người, làm chủ ngữ → who.'},
 {q:'This is the book ___ I told you about.',o:['who','which','whose'],a:1,why:'Thay cho vật → which.'},
 {q:'That\'s the girl ___ brother plays for the national team.',o:['who','whose','which'],a:1,why:'"brother" là của cô gái → sở hữu → whose.'},
 {q:'The hospital ___ I was born is in Hue.',o:['which','where','who'],a:1,why:'Thay cho nơi chốn ("in the hospital") → where.'},
 {q:'The sports centre, ___ opened last year, has a big pool.',o:['that','which','who'],a:1,why:'Mệnh đề không xác định (có dấu phẩy), chỉ vật → which; không dùng that.'},
 {q:'When we got to the cinema, the film ___.',o:['already started','had already started','has already started'],a:1,why:'Phim bắt đầu TRƯỚC khi chúng tôi đến → past perfect.'},
 {q:'I couldn\'t get in because I ___ my keys at home.',o:['left','had left','have left'],a:1,why:'Để quên chìa khóa xảy ra trước việc không vào được → had left.'},
 {q:'By the time the doctor arrived, the pain ___.',o:['had gone','has gone','goes'],a:0,why:'"By the time" + việc đã xong trước đó → past perfect.'},
 {t:'gap',q:'The woman ___ helped me was very kind.',a:['who','that'],why:'Thay cho người, làm chủ ngữ → who/that.'},
 {t:'gap',q:'He ___ (never / see) snow before he went to Sa Pa.',a:['had never seen'],why:'Trải nghiệm trước một mốc quá khứ → had never seen.'},
 {t:'gap',q:'Is this the phone ___ you bought yesterday?',a:['which','that'],why:'Thay cho vật trong mệnh đề xác định → which/that (cũng có thể bỏ).'},
 {t:'gap',q:'My friend, ___ father is a famous singer, is very shy.',a:['whose'],why:'"father" của bạn tôi → whose.'}]},

{u:8,title:'The natural world',points:'The passive · Comparative & superlative adverbs',
review:`
<h3>1. The passive</h3>
<div class="tbl"><table><thead><tr><th>Thì</th><th>Chủ động</th><th>Bị động (be + V3)</th></tr></thead><tbody>
<tr><td>Present simple</td><td>People <b>speak</b> English here.</td><td>English <b>is spoken</b> here.</td></tr>
<tr><td>Past simple</td><td>Workers <b>built</b> the bridge.</td><td>The bridge <b>was built</b> (by workers).</td></tr>
<tr><td>Present perfect</td><td>They <b>have cleaned</b> the room.</td><td>The room <b>has been cleaned</b>.</td></tr>
<tr><td>Modal</td><td>You <b>must</b> finish it.</td><td>It <b>must be finished</b>.</td></tr>
</tbody></table></div>
<ul><li>Dùng khi việc/đối tượng quan trọng hơn người làm, hoặc không biết ai làm.</li>
<li>Chỉ thêm <b>by + người</b> khi thông tin đó quan trọng: <i>The Mona Lisa was painted <b>by Leonardo da Vinci</b>.</i></li></ul>
<h3>2. Comparative & superlative adverbs</h3>
<div class="tbl"><table><thead><tr><th>Trạng từ</th><th>So sánh hơn</th><th>So sánh nhất</th></tr></thead><tbody>
<tr><td>fast, hard, early, late</td><td>faster, harder, earlier</td><td>the fastest, the hardest</td></tr>
<tr><td>-ly: carefully, quickly</td><td><b>more</b> carefully</td><td><b>the most</b> carefully</td></tr>
<tr><td>well / badly</td><td>better / worse</td><td>the best / the worst</td></tr>
</tbody></table></div>
<p class="warn">Trạng từ bổ nghĩa cho động từ: <i>She runs <b>faster</b> than me. Please speak <b>more slowly</b>.</i> <s>more slow</s>.</p>`,
ex:[
 {q:'English ___ all over the world.',o:['speaks','is spoken','is speaking'],a:1,why:'Tiếng Anh "được nói" → bị động hiện tại: is spoken.'},
 {q:'This bridge ___ in 1990.',o:['built','was built','is built'],a:1,why:'Có mốc quá khứ, cây cầu "được xây" → was built.'},
 {q:'Rice ___ in many Asian countries.',o:['grows','is grown','grown'],a:1,why:'Lúa "được trồng" (người trồng) → is grown.'},
 {q:'The letters ___ yesterday.',o:['were sent','sent','are sent'],a:0,why:'Chủ ngữ số nhiều, quá khứ, bị động → were sent.'},
 {q:'Can you speak ___? I can\'t hear you.',o:['loud','more loudly','most loudly'],a:1,why:'So sánh hơn của trạng từ -ly: more loudly.'},
 {q:'She runs ___ than her brother.',o:['fast','faster','fastest'],a:1,why:'fast – faster – the fastest; có "than" → faster.'},
 {q:'Of all the students, Minh works the ___.',o:['harder','hardest','most hard'],a:1,why:'So sánh nhất của hard: the hardest.'},
 {q:'The thief ___ by the police last night.',o:['caught','was caught','is caught'],a:1,why:'Tên trộm "bị bắt", quá khứ → was caught.'},
 {t:'gap',q:'Paper ___ (make) from wood.',a:['is made'],why:'Sự thật, bị động hiện tại: is made.'},
 {t:'gap',q:'The classrooms ___ (clean) every day.',a:['are cleaned'],why:'Chủ ngữ số nhiều, thói quen → are cleaned.'},
 {t:'gap',q:'Could you drive more ___ (careful)? The road is wet.',a:['carefully'],why:'Bổ nghĩa cho động từ "drive" → trạng từ carefully.'},
 {t:'gap',q:'The Mona Lisa ___ (paint) by Leonardo da Vinci.',a:['was painted'],why:'Việc trong quá khứ, bị động → was painted.'}]}
];
