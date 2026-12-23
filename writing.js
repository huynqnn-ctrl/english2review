/* Writing practice — theo cấu trúc đề thi Tiếng Anh 2 (Part 2: Task 2.1 viết lại câu, Task 2.2 email/story ~100 từ).
   Nguồn: Đề thi mẫu; Bài giảng Tiếng Anh 2 (mục F. Writing Unit 1, 3, 4, 5, 7, 8); Writing 1 Workbook – Unit 3 Writing an informal letter.
   Các bộ câu 2–4, đề story 5–6 và lời giải thích do người soạn app viết thêm. */

/* ---------------- Task 2.1: Sentence transformation ---------------- */
const ST=[
{id:'T1',title:'Bộ 1 – Đề mẫu',note:'5 câu trong Đề thi mẫu',qs:[
 {g:'used to (Unit 2)',s:'When I was a child, I played football every weekend.',pre:'I used to',post:'when I was a child.',a:['play football every weekend','play football at the weekend','play football at weekends','play football on weekends','play football every week end'],why:'"used to + V nguyên mẫu" diễn tả thói quen trong quá khứ nay không còn: I used to play football every weekend.'},
 {g:'So sánh (Unit 4)',s:'Nam\'s new phone is more expensive than his old one.',pre:'Nam\'s old phone isn\'t',post:'',a:['as expensive as his new one','as expensive as his new phone','as expensive as the new one','so expensive as his new one'],why:'Đổi so sánh hơn sang "not as + adj + as": điện thoại cũ KHÔNG đắt bằng điện thoại mới.'},
 {g:'Present perfect (Unit 6)',s:'I started learning English five years ago.',pre:'I have',post:'five years.',a:['learned english for','learnt english for','studied english for','been learning english for','been studying english for'],why:'Past simple + "ago" → present perfect + "for + khoảng thời gian": I have learned English for five years. Bắt buộc có "for".'},
 {g:'Mệnh đề quan hệ (Unit 7)',s:'I met a girl yesterday. She lives in Da Nang.',pre:'The girl',post:'lives in Da Nang.',a:['i met yesterday','who i met yesterday','that i met yesterday','whom i met yesterday'],why:'Gộp hai câu bằng mệnh đề quan hệ bổ nghĩa cho "the girl": The girl (who/that) I met yesterday lives in Da Nang. Đại từ quan hệ làm tân ngữ có thể lược bỏ.'},
 {g:'Bị động (Unit 8)',s:'Workers built the bridge in 2019.',pre:'The bridge',post:'in 2019.',a:['was built by workers','was built'],why:'Chủ động quá khứ đơn → bị động "was/were + V3": The bridge was built (by workers) in 2019. "by workers" có thể bỏ vì không quan trọng.'}]},
{id:'T2',title:'Bộ 2',note:'used to · V-ing/to V · so sánh nhất · don\'t have to · bị động',qs:[
 {g:'used to (Unit 2)',s:'Lan rode her bike to school when she was a child, but she doesn\'t now.',pre:'Lan used to',post:'when she was a child.',a:['ride her bike to school','ride a bike to school','cycle to school','go to school by bike','go to school by bicycle','ride her bicycle to school'],why:'Thói quen đã chấm dứt → used to + V nguyên mẫu: Lan used to ride her bike to school.'},
 {g:'Verb + to-infinitive (Unit 3)',s:'Mai said to herself, "I will join the photography club."',pre:'Mai decided',post:'the photography club.',a:['to join'],why:'"decide + to-infinitive": Mai decided to join the photography club. Không dùng "decided joining".'},
 {g:'So sánh nhất (Unit 4)',s:'No mountain in Viet Nam is higher than Fansipan.',pre:'Fansipan is',post:'in Viet Nam.',a:['the highest mountain','the highest','the tallest mountain','the tallest'],why:'"Không ngọn núi nào cao hơn X" = X là ngọn núi cao nhất: the + adj-est.'},
 {g:'Modals (Unit 5)',s:'It isn\'t necessary for you to bring your laptop to class.',pre:'You',post:'your laptop to class.',a:['don\'t have to bring','do not have to bring','needn\'t bring','need not bring','don\'t need to bring','do not need to bring'],why:'"Không cần thiết" = don\'t have to. Chú ý: mustn\'t nghĩa là CẤM, sai nghĩa.'},
 {g:'Bị động (Unit 8)',s:'People speak English in many countries.',pre:'English',post:'in many countries.',a:['is spoken'],why:'Chủ động hiện tại đơn → bị động "am/is/are + V3": English is spoken in many countries. "People" chung chung nên bỏ "by people".'}]},
{id:'T3',title:'Bộ 3',note:'present perfect · whose · should · didn\'t use to · as … as',qs:[
 {g:'Present perfect (Unit 6)',s:'The last time I saw Minh was two years ago.',pre:'I haven\'t',post:'two years.',a:['seen minh for','seen him for','met minh for','met him for'],why:'"Lần cuối… là cách đây 2 năm" = đã 2 năm nay không gặp: I haven\'t seen Minh for two years.'},
 {g:'Mệnh đề quan hệ (Unit 7)',s:'This is the man. His car was stolen last night.',pre:'This is the man',post:'stolen last night.',a:['whose car was'],why:'"His car" chỉ sở hữu → dùng "whose + danh từ": the man whose car was stolen.'},
 {g:'Modals (Unit 5)',s:'It\'s a good idea to drink a lot of water when you have a fever.',pre:'You',post:'a lot of water when you have a fever.',a:['should drink','ought to drink','had better drink'],why:'"It\'s a good idea to…" là lời khuyên → should + V.'},
 {g:'used to (Unit 2)',s:'Tom didn\'t like vegetables when he was a child, but now he loves them.',pre:'Tom didn\'t',post:'vegetables when he was a child.',a:['use to like','use to eat'],why:'Phủ định của used to: didn\'t use to + V (không có "d" sau didn\'t). "used to like" có lỗi nhỏ chính tả nên chỉ được một nửa điểm.'},
 {g:'So sánh (Unit 4)',s:'My sister is taller than me.',pre:'I am not',post:'my sister.',a:['as tall as','so tall as'],why:'So sánh hơn → not as + adj + as: I am not as tall as my sister.'}]},
{id:'T4',title:'Bộ 4',note:'past perfect · bị động · enjoy V-ing · since · mustn\'t',qs:[
 {g:'Past perfect (Unit 7)',s:'The film started. Then we arrived at the cinema.',pre:'When we arrived at the cinema, the film',post:'.',a:['had started','had already started','had begun','had already begun'],why:'Hành động xảy ra TRƯỚC một hành động khác trong quá khứ → past perfect: had + V3.'},
 {g:'Bị động (Unit 8)',s:'Somebody stole my bike last night.',pre:'My bike',post:'last night.',a:['was stolen'],why:'Chủ động quá khứ đơn → bị động was + V3. "Somebody" không rõ là ai nên bỏ.'},
 {g:'Verb + -ing (Unit 3)',s:'Playing chess with my grandfather is fun for me.',pre:'I enjoy',post:'with my grandfather.',a:['playing chess'],why:'"enjoy + V-ing": I enjoy playing chess.'},
 {g:'Present perfect (Unit 6)',s:'We moved to this flat in 2020, and we still live here.',pre:'We have',post:'2020.',a:['lived in this flat since','lived here since','been in this flat since','been here since','lived in this apartment since','been living in this flat since','been living here since'],why:'Bắt đầu năm 2020 và vẫn tiếp tục → present perfect + since + mốc thời gian.'},
 {g:'Modals (Unit 5)',s:'It is against the rules to use your phone during the exam.',pre:'You',post:'your phone during the exam.',a:['mustn\'t use','must not use','can\'t use','cannot use','are not allowed to use','aren\'t allowed to use'],why:'"Trái quy định" = cấm → mustn\'t + V.'}]}
];

/* ---------------- Task 2.2 prompts ---------------- */
const EM=[
{id:'E1',title:'Next weekend',from:'Alex',src:'Đề thi mẫu',subject:'Next weekend',
 lines:[['Hi,',''],['My parents say you can stay with us next weekend. I can\'t wait!','Say thanks!'],['On Saturday we could go to the new swimming pool in town. Would you prefer that, or shall we go shopping in the city centre?','Say which you prefer'],['I\'m having a small party on Sunday evening. Could you bring some music?','Yes, but …'],['Let me know what you would like to do.','Ask Alex …'],['Write soon!\nAlex','']],
 model:'Dear Alex,\n\nThanks a lot for inviting me! I am really looking forward to staying with you next weekend.\n\nI would prefer to go to the swimming pool on Saturday, because I love swimming and it is very hot at the moment.\n\nYes, I can bring some music to the party, but I only have a few songs on my phone. Is that enough?\n\nWhat will the weather be like? Please tell me what clothes I should bring.\n\nSee you soon!\nBest wishes,\nLinh',
 focus:'Cảm ơn, nói lựa chọn kèm lý do (I\'d prefer… because…), nhận lời nhưng nêu điều kiện (Yes, but…), đặt câu hỏi.'},
{id:'E2',title:'Coming to stay',from:'Alex',src:'Unit 1 – Writing',subject:'Coming to stay',
 lines:[['Hi,',''],['Many thanks for inviting me to come and stay with you for a couple of weeks. I asked my mum and dad and they said yes!','Brilliant!'],['Which month would be best for me to come?','Say when and why'],['We\'ve never really talked about your home. What\'s it like?','Describe it'],['I\'ll start planning my trip today. What should I bring with me?','Suggest …'],['See you soon!\nAlex','']],
 focus:'Unit 1: trạng từ tần suất (usually, often), giới từ chỉ thời gian (in July, at the weekend), từ vựng nhà cửa.'},
{id:'E3',title:'A city for my project',from:'Stevie',src:'Unit 4 – Writing',subject:'School project',
 lines:[['Hi,',''],['As part of a school project, I have to write about a city which people often visit. I\'d like to write about a city in your country. Can you suggest one?','What about …?'],['Which time of year is the most popular with tourists?','Tell Stevie'],['I don\'t know much about your city. What\'s it like?','Describe it'],['What can tourists do there?','Tell Stevie'],['See you soon,\nStevie','']],
 focus:'Unit 4: so sánh hơn/nhất (the most popular, busier than), tính từ không phân cấp (absolutely amazing), từ vựng địa điểm.'},
{id:'E4',title:'A weekend in the countryside',from:'Chloe',src:'Unit 8 – Writing',subject:'Your visit',
 lines:[['Hi,',''],['It was great to hear from you and I\'m really glad you\'re coming to visit. Shall we go to the countryside while you\'re here?','Good idea!'],['My grandparents live in a cottage in the area, so we can take a day trip or go all day Saturday and Sunday. Which would you rather do?','Say which and why'],['We could take a bus and then walk, or cycle there. It\'s not far and I\'ve got a spare bike.','Say which and why'],['There\'s a lot of wildlife there, too. What would you most like to see?','Tell Chloe'],['All the best,\nChloe','']],
 focus:'Unit 8: so sánh của trạng từ (more quickly, faster), từ vựng thiên nhiên. Dùng từ của mình, đừng chép nguyên câu của Chloe.'},
{id:'E5',title:'Coming to Glasgow',from:'Chris',src:'Writing 1 Workbook – Exercise 8 (rút gọn còn ~100 từ)',subject:'Coming to Glasgow',
 lines:[['Hi,',''],['A friend of mine plays in a band and they\'re going to play a small concert on Friday evening. Would you like to go and see my friend playing with her group?','Great idea!'],['On Saturday we could take a boat trip down the River Clyde or go and see a football match. Which activity would you rather do?','Tell Chris'],['I\'ve just started to learn Italian, but I only have one hour of lessons every week. Can you give me some advice on how to improve my Italian quickly?','Give some advice'],['You have a new skateboard. Could you bring it with you to Scotland?','Not possible. Say why'],['All the best,\nChris','']],
 focus:'Lời khuyên (You should…, Why don\'t you…?, How about + V-ing?), từ chối lịch sự kèm lý do (I\'m afraid I can\'t… because…).'},
{id:'E6',title:'An evening out',from:'',src:'Writing 1 Workbook – Exercise 6',task:'Write an email to a friend to arrange an evening out next Thursday.',
 points:['Ask what he/she is doing next Thursday evening.','Make a suggestion about something fun to do.','Make a suggestion about somewhere to eat.','Use informal phrases to open and close your email.'],
 focus:'Gợi ý: Why don\'t we…? How about…? We could… Let\'s… Mở và kết thư thân mật.'},
{id:'E7',title:'Making new friends',from:'Fiona',src:'Writing 1 Workbook – Exercise 12',
 letter:'I\'ve recently started a new college and I\'ve been trying to make new friends. It\'s been really hard, though, because I feel a little bit shy. Can you give me some ideas for meeting new people and becoming friends with them?\n\nThanks,\nFiona',
 points:['Show you understand how Fiona feels.','Give at least two ideas for meeting new people.','Explain why each idea is useful.','Encourage Fiona and close the email.'],
 focus:'Lời khuyên với should/could/why don\'t you, tính từ cảm xúc (nervous, shy, confident), động từ + to/-ing (try joining, decide to…).'},
{id:'E8',title:'My new job',from:'Alex',src:'Writing 1 Workbook – Exercise 10',
 letter:'I\'ve just got a job as a waiter. I\'ve never done it before and was wondering if you had any advice. You may not have worked as a waiter, but I\'m sure you\'ve eaten out. What makes someone a good waiter, in your opinion? Should I be very polite or more friendly? What should I definitely not do?\n\nThanks,\nAlex',
 points:['Say what makes a good waiter.','Answer: very polite or more friendly?','Say what Alex must not do.','Wish Alex luck.'],
 focus:'Modals Unit 5: should/shouldn\'t, must/mustn\'t, have to/don\'t have to.'}
];
const SY=[
{id:'S1',src:'Đề thi mẫu',first:'Last summer, Linh was walking home from school when she found a small box on the road.',
 model:'Last summer, Linh was walking home from school when she found a small box on the road. She picked it up and opened it. Inside there was an old phone and a note with a name and an address. Linh felt curious, so she decided to take the box to the address. A kind old man opened the door. He had lost the box the day before, and he was very happy. He thanked her and gave her some fruit from his garden. Linh went home with a big smile.'},
{id:'S2',src:'Unit 3 – Writing',first:'I had a really great day out.',person:'first'},
{id:'S3',src:'Unit 5 – Writing',first:'Olivia read the message from her friend and smiled.',person:'third'},
{id:'S4',src:'Unit 7 – Writing',first:'Last month, I did something frightening.',person:'first'},
{id:'S5',src:'Đề luyện thêm',first:'As soon as Nam got off the bus, he realised that he had left his bag on it.',person:'third'},
{id:'S6',src:'Đề luyện thêm',first:'The lights suddenly went out while we were having dinner.',person:'first'}
];

/* ---------------- Theory ---------------- */
const TH_EMAIL=`
<p class="lead">Đề thi Task 2.2 – Option 1: đọc email của một người bạn kèm <b>4 ghi chú</b>, viết thư trả lời <b>khoảng 100 từ</b> và dùng <b>đủ cả 4 ghi chú</b>. Ghi chú về nội dung chiếm 1,0/2,5 điểm.</p>
<h3>1. Bố cục một email thân mật</h3>
<ol class="steps">
<li><b>Chào</b> – Hi Alex, / Hello Emma, / Dear Alex, (có dấu phẩy sau tên).</li>
<li><b>Câu mở đầu</b> – hỏi thăm hoặc phản hồi thư bạn: <i>It's great to hear from you! · I hope you're well. · Thanks for your email.</i></li>
<li><b>Thân thư: 2–3 đoạn ngắn</b> – mỗi đoạn trả lời 1–2 ghi chú, theo đúng thứ tự trong thư của bạn.</li>
<li><b>Kết thư</b> – lý do dừng + hẹn liên lạc: <i>Anyway, I'd better go. · I can't wait to see you! · Write soon! · Say hi to your parents for me.</i></li>
<li><b>Lời chào cuối + tên</b> – <i>Best wishes, / Take care, / Lots of love, / See you soon,</i> xuống dòng ghi tên.</li>
</ol>
<h3>2. Ngôn ngữ cho các ghi chú thường gặp</h3>
<div class="tbl"><table><thead><tr><th>Ghi chú</th><th>Cụm từ nên dùng</th></tr></thead><tbody>
<tr><td>Say thanks! / Brilliant! / Great idea!</td><td>Thanks a lot for inviting me! · That's a brilliant idea! · I'd love to come.</td></tr>
<tr><td>Say which you prefer / Say which and why</td><td>I'd prefer to… because… · I'd rather… than… · …sounds better to me because…</td></tr>
<tr><td>Yes, but… / Not possible. Say why</td><td>Yes, of course, but… · I'm afraid I can't… because… · Sorry, but…</td></tr>
<tr><td>Suggest… / What about…?</td><td>Why don't you…? · How about + V-ing? · You could… · I (strongly) suggest… · Don't miss…</td></tr>
<tr><td>Give some advice</td><td>You should… · You shouldn't… · If I were you, I'd… · It's a good idea to…</td></tr>
<tr><td>Describe it / Tell…</td><td>It's a small, quiet town… · It's much bigger than… · The best thing about… is…</td></tr>
<tr><td>Ask… / Ask Alex…</td><td>Viết một câu hỏi thật: <i>What time should I arrive? · Do I need to bring a towel?</i></td></tr>
</tbody></table></div>
<h3>3. Ngữ pháp trọng tâm theo unit</h3>
<ul>
<li><b>Unit 1</b>: trạng từ tần suất (I <i>usually</i> get up early; We <i>often</i> go…), giới từ chỉ thời gian <i>in July, on Saturday, at the weekend</i>, giới từ chỉ nơi chốn.</li>
<li><b>Unit 4</b>: so sánh hơn/nhất, <i>much/far/a bit + comparative</i>, tính từ không phân cấp đi với <i>absolutely</i> (absolutely amazing, freezing).</li>
<li><b>Unit 8</b>: so sánh của trạng từ (<i>more quickly, faster, the most easily</i>).</li>
<li>Liên từ để nối ý: <i>and, but, because, so, although, as soon as, while</i>.</li>
</ul>
<h3>4. Lỗi thường gặp</h3>
<ul class="warnlist">
<li>Thiếu một ghi chú → mất điểm nội dung (mỗi ghi chú khoảng 0,25).</li>
<li>Chép nguyên câu trong thư của bạn. Hãy dùng từ của mình (go to the countryside → get out of the city).</li>
<li>Văn phong quá trang trọng: <i>Yours faithfully, I am writing to inform you…</i> không hợp email bạn bè.</li>
<li>Viết một khối liền, không chia đoạn; thiếu lời chào/kết.</li>
<li>Viết dưới 75 từ (trừ 0,5) hoặc 75–99 từ (trừ 0,25).</li>
</ul>
<h3>5. Bài mẫu (Đề thi mẫu)</h3>
<pre class="model">Dear Alex,

Thanks a lot for inviting me! I am really looking forward to staying with you next weekend.   ← Say thanks!

I would prefer to go to the swimming pool on Saturday, because I love swimming and it is very hot at the moment.   ← Say which you prefer

Yes, I can bring some music to the party, but I only have a few songs on my phone. Is that enough?   ← Yes, but…

What will the weather be like? Please tell me what clothes I should bring.   ← Ask Alex…

See you soon!
Best wishes,
Linh</pre>`;

const TH_STORY=`
<p class="lead">Đề thi Task 2.2 – Option 2: viết truyện <b>khoảng 100 từ</b>, <b>bắt đầu bằng câu cho sẵn</b> (chép đúng nguyên câu). Truyện cần mở đầu, diễn biến, kết thúc và dùng các thì quá khứ.</p>
<h3>1. Bố cục 3 đoạn</h3>
<ol class="steps">
<li><b>Mở đầu</b> – câu cho sẵn + ai, ở đâu, khi nào (set the scene).</li>
<li><b>Diễn biến</b> – chuyện gì xảy ra, có một vấn đề hoặc bất ngờ.</li>
<li><b>Kết thúc</b> – vấn đề được giải quyết thế nào, nhân vật cảm thấy ra sao.</li>
</ol>
<p>Giữ đúng ngôi của câu đề: câu có <i>I</i> → viết ngôi thứ nhất; câu có tên người (Linh, Olivia) → viết ngôi thứ ba.</p>
<h3>2. Các thì quá khứ (Unit 2, 7)</h3>
<div class="tbl"><table><thead><tr><th>Thì</th><th>Dùng khi</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td>Past simple</td><td>Các sự việc chính nối tiếp nhau</td><td>She <i>picked</i> it up and <i>opened</i> it.</td></tr>
<tr><td>Past continuous</td><td>Bối cảnh, hành động đang diễn ra thì bị cắt ngang</td><td>She <i>was walking</i> home when she <i>found</i> a box.</td></tr>
<tr><td>Past perfect</td><td>Việc xảy ra trước một mốc quá khứ khác</td><td>He <i>had lost</i> the box the day before.</td></tr>
</tbody></table></div>
<h3>3. Từ nối thời gian</h3>
<p class="chips"><span>At first</span><span>Then</span><span>After that</span><span>Suddenly</span><span>A few minutes later</span><span>While…</span><span>As soon as…</span><span>When…</span><span>In the end</span><span>Finally</span></p>
<h3>4. Làm truyện sinh động hơn</h3>
<ul>
<li>Tính từ cảm xúc <b>-ed</b> cho người, <b>-ing</b> cho sự việc (Unit 5): <i>She felt <b>frightened</b>. It was a <b>frightening</b> night.</i></li>
<li>Tính từ + giới từ: <i>afraid of, excited about, proud of, disappointed with</i>.</li>
<li>Tính từ không phân cấp: <i>absolutely terrified, freezing, enormous</i> (Unit 4).</li>
<li>Mệnh đề quan hệ để miêu tả (Unit 7): <i>my friend Lucy, <b>who</b> is a champion snowboarder, …</i></li>
<li>Lời nói trực tiếp ngắn: <i>'Help!' she shouted.</i></li>
</ul>
<h3>5. Lỗi thường gặp</h3>
<ul class="warnlist">
<li>Không chép đúng câu mở đầu hoặc đổi ngôi kể.</li>
<li>Chuyển sang thì hiện tại giữa chừng (She <s>opens</s> → opened the box).</li>
<li>Quá nhiều sự việc, không có kết thúc rõ.</li>
<li>Sai dạng quá khứ của động từ bất quy tắc: <s>buyed</s> bought, <s>catched</s> caught, <s>finded</s> found.</li>
</ul>
<h3>6. Bài mẫu (Đề thi mẫu)</h3>
<pre class="model">Last summer, Linh was walking home from school when she found a small box on the road. She picked it up and opened it. Inside there was an old phone and a note with a name and an address.   ← mở đầu

Linh felt curious, so she decided to take the box to the address. A kind old man opened the door. He had lost the box the day before, and he was very happy.   ← diễn biến (past perfect: had lost)

He thanked her and gave her some fruit from his garden. Linh went home with a big smile.   ← kết thúc + cảm xúc</pre>`;

/* Quick checks (theory) */
const QC_EMAIL=[
 {q:'Which opening is best for an email to a close friend?',o:['Dear Sir or Madam,','Hi Tom,','To whom it may concern,'],a:1,why:'"Hi + tên," là lời chào thân mật; hai câu còn lại dùng cho thư trang trọng.'},
 {q:'Your note says "Say which you prefer". Which sentence answers it?',o:['I\'d prefer to go shopping because I need new shoes.','Shopping is a popular activity.','Do you like shopping?'],a:0,why:'Phải nói lựa chọn của mình KÈM lý do: I\'d prefer… because…'},
 {q:'Your note says "Not possible. Say why". Which is best?',o:['No.','I\'m afraid I can\'t bring my skateboard because it\'s broken.','I will bring it.'],a:1,why:'Từ chối lịch sự (I\'m afraid I can\'t…) và nêu lý do (because…).'},
 {q:'Which is the best way to end an informal email?',o:['Yours faithfully, Linh','Best wishes, Linh','Regards from the company'],a:1,why:'Best wishes / Take care / See you soon là lời kết thân mật.'},
 {q:'Match: "I know it\'s been ages, but I thought it was time to get in touch."',o:['an email to a possible new friend','an email to a friend you haven\'t written to in a while','an email to a friend who has had bad news'],a:1,why:'"it\'s been ages" = đã lâu lắm rồi → viết cho người bạn lâu không liên lạc (Writing 1 Workbook, Exercise 3).'},
 {q:'Match: "I just wanted to write and say how sorry I was to hear about what happened."',o:['an email to a friend who needs cheering up','an email to a friend who has had bad news','an email to a possible new friend'],a:1,why:'"sorry to hear about what happened" → bạn vừa gặp chuyện buồn (Exercise 3).'}];
const QC_STORY=[
 {q:'Linh ___ home when it started to rain.',o:['walked','was walking','had walked'],a:1,why:'Hành động đang diễn ra thì bị cắt ngang → past continuous.'},
 {q:'When we got to the station, the train ___.',o:['already left','was already leaving','had already left'],a:2,why:'Tàu rời đi TRƯỚC khi chúng tôi đến → past perfect.'},
 {q:'She opened the box and ___ an old phone inside.',o:['finds','found','has found'],a:1,why:'Chuỗi sự việc chính trong truyện → past simple. Không chuyển sang hiện tại.'},
 {q:'The film was so ___ that I couldn\'t sleep.',o:['frightened','frightening','fright'],a:1,why:'Tính từ -ing miêu tả sự việc gây ra cảm xúc; -ed miêu tả cảm xúc của người.'},
 {q:'My friend Lucy, ___ is a champion snowboarder, went first.',o:['which','who','whose'],a:1,why:'Mệnh đề quan hệ không xác định chỉ người → who.'},
 {q:'Which sentence is the best ending?',o:['Then she went to school.','In the end, Linh went home with a big smile – it was the best day of her summer.','Suddenly, the phone rang.'],a:1,why:'Kết thúc tốt nêu kết quả và cảm xúc của nhân vật (In the end…, …the best day…).'}];
