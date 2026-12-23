/* Listening Practice 1–4 — nguồn: Listening Practice English 1 (Ngô Quang Huy biên soạn). Giải thích do người soạn app bổ sung. */
const P1_INSTR='You will hear five short conversations. You will hear each conversation twice. For each question, choose the correct picture or answer.';
const P2_INSTR='Write a letter A–H next to each item. You will hear the conversation twice.';
const P3_INSTR='For each question, choose A, B or C. You will hear the conversation twice.';
const P45_INSTR='Listen and complete the notes. Write one word, a number, a date or a time. You will hear the recording twice.';
const pic=(t,q)=>['a','b','c'].map(x=>`img/L${t}q${q}${x}.jpg`);

const LT=[
/* ================= TEST 1 ================= */
{id:'L1',title:'Listening Test 1',audio:true,parts:[
{type:'pic',title:'Part 1 · Questions 1–5',instr:P1_INSTR,audio:'audio/LP01_Part1.mp3',qs:[
 {q:'1. What must the man turn off?',img:pic(1,1),alt:['a television','a radio','ceiling lights'],a:0,why:'Đèn trên lầu đã tắt rồi; người đàn ông tưởng nghe tiếng radio nhưng người phụ nữ sửa lại: "That\'s the television… Can you go and turn it off". Đáp án A (TV). Radio (B) là bẫy vì nhắc tên nhưng không đúng.'},
 {q:'2. Where\'s the girl\'s pen?',img:pic(1,2),alt:['on the table','in the bag','by the phone'],a:2,why:'Cậu bé nói ban đầu để bút trên bàn bếp, nhưng sau đó sửa: "it\'s by the phone – I used it again to take a message". Đáp án C. Túi (B) và bàn (A) đều được nhắc nhưng không phải chỗ cuối cùng.'},
 {q:'3. What will the boy do this evening?',img:pic(1,3),alt:['play the guitar','watch football','wash the car'],a:1,why:'Buổi tập guitar dời sang ngày mai; rửa xe để cuối tuần. Tối nay: "I\'m going to go and watch Matthew play" (Matthew đá bóng). Đáp án B.'},
 {q:'4. What animals did they see on their holiday?',img:pic(1,4),alt:['elephants','lions','monkeys'],a:2,why:'"Did you see any monkeys…?" – "Lots of them!" Sư tử thì "we weren\'t so lucky", voi thì "Not this time". Đáp án C.'},
 {q:'5. What does the man want to buy?',img:pic(1,5),alt:['a shirt','a jacket','a sweater'],a:2,why:'Anh ấy đã có nhiều sơ mi và cần "something warm to wear under my jacket" – tức là áo len (sweater) anh đang hỏi lúc đầu. Đáp án C. Áo khoác (B) là thứ anh ấy đã có.'}],
 script:`Question 1 – What must the man turn off?
Woman: Let's go or we'll be late. Did you turn off the lights upstairs?
Man: Yes, but wait a minute – I can hear the radio in the kitchen.
Woman: Oh dear. That's the television. I was watching the news. Can you go and turn it off and I'll start the car?
Man: OK.

Question 2 – Where's the girl's pen?
Girl: Where's my blue pen? I'm sure I put it in my bag.
Boy: Oh, sorry. I used it to do my homework and I left it on the table in the kitchen.
Girl: I can't see it.
Boy: Oh, I know, it's by the phone – I used it again to take a message and forgot to put it back in your bag. I'll get it for you.

Question 3 – What will the boy do this evening?
Woman: Are you going to practise your guitar with your friends here this evening?
Boy: Matthew's playing in a football match tonight so we're going to do it tomorrow.
Woman: Will you wash the car for me then? It's very dirty.
Boy: Sorry, Mum, I'm going to go and watch Matthew play. I'll do the car for you at the weekend.

Question 4 – What animals did they see on their holiday?
Man: Did you see any monkeys when you were on holiday in Kenya?
Woman: Lots of them! But we weren't so lucky with the lions.
Man: Oh, that's a pity! What about elephants?
Woman: Not this time, but we're going back next year so maybe we'll see some elephants then.

Question 5 – What does the man want to buy?
Man: Do you think this sweater will look nice with my jacket?
Woman: The colour isn't quite right. What about that lovely blue shirt over there?
Man: It is nice, but I've got lots of shirts already. I need something warm to wear under my jacket.
Woman: Well, let's look in another shop then.`},
{type:'match',title:'Part 2 · Questions 6–10',instr:'Listen to David and Eva talking about a school art lesson. Where did they and their friends go to draw their pictures? '+P2_INSTR,audio:'audio/LP01_Part2.mp3',
 ex:'0. David → E (museum)',opts:['A bank','B café','C castle','D market','E museum','F park','G river','H swimming pool'],
 qs:[{q:'6. Eva',a:3,why:'Eva phân vân giữa lâu đài và chợ, cuối cùng vẽ "people buying vegetables" → chợ (D). Castle (C) là bẫy.'},
 {q:'7. Luke',a:5,why:'David gặp Luke ở quán cà phê, nhưng tranh của Luke là "people in the park having a picnic" → F. Café (B) là bẫy.'},
 {q:'8. Mary',a:7,why:'Eva đoán Mary ra sông, nhưng David nói "She went to the sports centre and drew some children having a swimming lesson" → hồ bơi (H). River (G) là bẫy.'},
 {q:'9. Patrick',a:0,why:'Patrick định đi chợ nhưng dừng lại vẽ "someone cleaning windows in the bank" → ngân hàng (A).'},
 {q:'10. Cristina',a:1,why:'Cristina ngồi ở bàn uống nước, vẽ "a waiter talking to a customer" → quán cà phê (B).'}],
 script:`David: I really enjoyed the art lesson yesterday, Eva.
Eva: Me too, David. I liked going into the city to draw different places. Is this your picture of the museum?
David: Yes. What did you draw?
Eva: I couldn't decide between the castle and the market. In the end, I did a drawing of people buying vegetables. Do you know what Luke drew?
David: Yes, I met him in a café after the lesson. His picture was of some people in the park having a picnic.
Eva: I know Mary loves drawing water. Did she go to the river?
David: She went to the sports centre and drew some children having a swimming lesson. What about Patrick?
Eva: We were walking to the market together but then he saw someone cleaning windows in the bank and he stopped to draw that.
David: Cristina is the best artist. I saw her in Bridge Street sitting at a table having a drink. She was drawing a waiter talking to a customer. The picture looked really good.
Eva: What a great art lesson!`},
{type:'mc',title:'Part 3 · Questions 11–15',instr:'Listen to Dawn talking about her trip to California. '+P3_INSTR,audio:'audio/LP01_Part3.mp3',ex:'0. Dawn went to California → B last month.',
 qs:[{q:'11. Dawn booked the concert ticket',opts:['on the internet.','over the phone.','by post.'],a:1,why:'Máy tính hỏng nên không dùng internet, bưu điện thì lâu, nên "I called the ticket office and booked one that way" → qua điện thoại (B).'},
 {q:'12. Dawn\'s plane ticket cost',opts:['£230.','£300.','£350.'],a:0,why:'Vé sinh viên của Dawn "was only two hundred and thirty pounds". £350 là giá thường, £300 là giá đặt online → A.'},
 {q:'13. Dawn stayed in',opts:['a student hotel.','a family friend\'s home.','a campsite.'],a:1,why:'"My mother\'s old schoolfriend let me use her apartment" → nhà bạn của gia đình (B). Khách sạn sinh viên và khu cắm trại chỉ được nhắc để so sánh.'},
 {q:'14. Dawn thought the concert was',opts:['not very good.','too short.','too noisy.'],a:1,why:'Một nhóm không đến nên buổi diễn "finished an hour early. That made me angry!" → quá ngắn (B). Cô ấy thích nhạc to ("very loud – I loved it") nên C sai.'},
 {q:'15. Most of the time, Dawn was',opts:['on the beach.','on a tour bus.','in the shops.'],a:2,why:'Cô chỉ ra biển một lần; "I spent most days buying clothes" → ở các cửa hàng (C).'}],
 script:`Man: Hello, Dawn, I haven't seen you for weeks.
Dawn: Well, last month I went to California for a concert.
Man: How did you get the concert ticket?
Dawn: My computer wasn't working, so I couldn't use the internet, and the post takes too long, so I called the ticket office and booked one that way.
Man: Really? Was your plane ticket expensive?
Dawn: Well, most people pay three hundred and fifty pounds, but my student ticket was only two hundred and thirty pounds. Even flights booked on the internet cost three hundred pounds.
Man: Great! Did you stay in a student hotel?
Dawn: I was so lucky! My mother's old schoolfriend let me use her apartment. That was nicer than going to a student place or a campsite.
Man: Tell me about the concert.
Dawn: Well, one group didn't come so it finished an hour early. That made me angry! But the music was great and very loud – I loved it!
Man: Did you go to the beach?
Dawn: Well, it was a long bus trip to get there so I only went once. Anyway, I spent most days buying clothes.
Man: It all sounds great!`},
{type:'gap',title:'Part 4 · Questions 16–20',instr:'You will hear André telling a friend about his tennis lessons. '+P45_INSTR,audio:'audio/LP01_Part4.mp3',form:'André\'s tennis lessons',given:['Teacher\'s name: Paul'],
 qs:[{l:'16. Day',a:['wednesday','wed','wednesdays'],show:'Wednesday',why:'"Every Wednesday because the only other day he teaches is Friday and I can\'t go then." Friday là bẫy.'},
 {l:'17. Cost',pre:'£',post:'per hour',a:['12','twelve'],show:'12',why:'"I give Paul twelve pounds and he teaches me for an hour." £18 là giá của Maria ở câu lạc bộ khác.'},
 {l:'18. At tennis courts in',post:'Street',a:['gerald'],show:'GERALD',why:'André đánh vần: G-E-R-A-L-D. Tên đánh vần phải viết đúng chính tả.'},
 {l:'19. Starting time',post:'pm',a:['6.15','18.15','quarter past six','six fifteen','615'],show:'6.15',why:'"I start at six fifteen and play until quarter past seven." Giờ bắt đầu là 6.15, không phải 7.15.'},
 {l:'20. Wear',post:'and T-shirt',a:['shorts','short'],show:'shorts',why:'"You don\'t need to wear a tennis dress. Shorts and a T-shirt will be fine."'}],
 script:`Girl: Did you win your match last night, André?
André: Yes. I'm much better since I started having tennis lessons with my new teacher, Paul.
Girl: How often do you have lessons?
André: Every Wednesday because the only other day he teaches is Friday and I can't go then. You like tennis. Why don't you come too?
Girl: Hmm. How much are the lessons? That's the first question my parents will ask!
André: I give Paul twelve pounds and he teaches me for an hour. It's not expensive.
Girl: No. Maria pays eighteen pounds an hour.
André: But she goes to the tennis club. Paul works at the tennis courts in Gerald Street.
Girl: How do you spell that?
André: G E R A L D.
Girl: OK. And what time's your lesson? Can I come and meet Paul next time?
André: Yes. I start at six fifteen and play until quarter past seven. You can come at the same time.
Girl: OK. What should I wear?
André: You don't need to wear a tennis dress. Shorts and a T-shirt will be fine.
Girl: All right. See you then.`},
{type:'gap',title:'Part 5 · Questions 21–25',instr:'You will hear someone talking on the radio about a hotel in Ireland. '+P45_INSTR,audio:'audio/LP01_Part5.mp3',form:'Hotel in Ireland',given:['Best time to visit: June'],
 qs:[{l:'21. Name: The',post:'Hotel',a:['white'],show:'White',why:'"It\'s called The White Hotel because it\'s always painted that colour."'},
 {l:'22. Where',post:'Island',a:['achill'],show:'ACHILL',why:'Phát âm là "Akil" nhưng người nói đánh vần A-C-H-I-double L → ACHILL.'},
 {l:'23. Hotel first built in the year',a:['1859','eighteen fifty nine'],show:'1859',why:'"It was built in eighteen fifty-nine."'},
 {l:'24. Number of bedrooms',a:['36','thirty six'],show:'36',why:'"there are only thirty-six of them" (phòng ngủ). Con số 50 là số khách tối đa – bẫy.'},
 {l:'25. Restaurant famous for',a:['fish','seafood'],show:'fish',why:'"People go there from all over the world to eat its fish." Cà chua chỉ là cách nấu gợi ý.'}],
 script:`This week I'm going to tell you about my favourite hotel. It's in the west of Ireland and the best time to go there is June. I've loved this hotel since I was a child. It's called The White Hotel because it's always painted that colour. It's built on one of the most beautiful islands I have ever visited — Achill Island. You say 'Akil', but it's spelt A C H I double L.
It's one of the oldest hotels in this part of the country. It was built in eighteen fifty-nine and the rich and famous have enjoyed going there ever since. You can see the sea or mountains from every room. But it's difficult to book a bedroom there because there are only thirty-six of them and the hotel can't take more than fifty guests at one time.
Visitors also enjoy the hotel restaurant. People go there from all over the world to eat its fish. It's caught that day in the sea round the island. Try it cooked with tomatoes.
So, if you want...`}]},

/* ================= TEST 2 ================= */
{id:'L2',title:'Listening Test 2',audio:true,parts:[
{type:'pic',title:'Part 1 · Questions 1–5',instr:P1_INSTR,audio:'audio/LP02_Part1.mp3',qs:[
 {q:'1. Which day is the man\'s appointment?',opts:['Thursday','Friday','Monday'],a:2,why:'Thứ Năm bác sĩ kín lịch; thứ Sáu chỉ còn buổi chiều mà anh ấy "can\'t come any afternoon" → phải lấy "the morning appointment", tức sáng thứ Hai (C).'},
 {q:'2. What is the woman going to eat?',img:pic(2,2),alt:['sandwiches','chicken and salad','soup'],a:1,why:'Súp thì trời quá nóng, bánh mì kẹp trông không ngon → "I think I\'ll have the same as you" = gà và salad (B).'},
 {q:'3. Which train will the woman take?',opts:['11.30','12.45','2.15'],a:1,why:'Chuyến 11.30 đã lỡ. Chuyến 2.15 đi thẳng nhưng cô ấy nói "I don\'t mind changing trains" → chọn chuyến 12.45 (B).'},
 {q:'4. How much did the man pay for the camera?',img:pic(2,4),alt:['£150','£160','£175'],a:1,why:'Giá gốc £175, cửa hàng giảm £15 → "A hundred and sixty pounds is still a lot of money" (B). £150 là giá chung của loại máy này.'},
 {q:'5. Which race did the girl win?',img:pic(2,5),alt:['cycling','swimming','running'],a:0,why:'"I saw you come first in your bicycle race." Bơi thì về thứ hai, chạy 800 m là dự định năm sau → A.'}],
 script:`Question 1 – Which day is the man's appointment?
Man: I'd like to make an appointment to see Dr Owen tomorrow morning, please.
Woman: That's Thursday. He's not free at all tomorrow. What about Friday afternoon? If not, it will have to be Monday morning.
Man: I can't come any afternoon. I suppose I'll have to have the morning appointment then.
Woman: OK, we'll see you at nine. What's your...

Question 2 – What is the woman going to eat?
Man: I'm going to have chicken and salad. What would you like?
Woman: Um, the soup looks good, but the weather's a bit too warm for anything hot.
Man: Why don't you have sandwiches?
Woman: They don't look very nice. I think I'll have the same as you.

Question 3 – Which train will the woman take?
Woman: When is the next train to Ashford?
Man: I'm afraid you're just too late for the eleven thirty. The next one is twelve forty-five, but you'll have to change trains. The two fifteen is quicker because it goes straight to Ashford.
Woman: I don't mind changing trains — I'll have a return ticket, please.
Man: There you are.

Question 4 – How much did the man pay for the camera?
Man: I've bought a new camera.
Woman: It looks expensive. Cameras like that cost about a hundred and fifty pounds, don't they?
Man: This was a hundred and seventy-five pounds but the man in the shop took fifteen pounds off the price because it was in the shop window and there was no box for it.
Woman: A hundred and sixty pounds is still a lot of money. I hope it takes good pictures!

Question 5 – Which race did the girl win?
Girl: Were you at the sports competition on Saturday?
Boy: Yes. I saw you come first in your bicycle race. But your best sport is swimming, isn't it?
Girl: Yes — but I was second in that. Next year I'm going to try running in the eight hundred metres too.
Boy: Wow! You are good at sports!`},
{type:'match',title:'Part 2 · Questions 6–10',instr:'Listen to Rosie talking to a friend about places for a party. What is the problem with each place? '+P2_INSTR,audio:'audio/LP02_Part2.mp3',
 ex:'0. University Hotel → G (old)',opts:['A closed','B cold','C dark','D dirty','E expensive','F full','G old','H small'],
 qs:[{q:'6. Brown\'s Café',a:0,why:'Họ đang lắp bếp mới nên "they won\'t be open for two months" → đóng cửa (A).'},
 {q:'7. Rivers Hotel',a:3,why:'Bạn của Rosie nói ở đó lạnh, nhưng Rosie đáp "It\'s quite warm now but it\'s not very clean!" → bẩn (D). Cold (B) là bẫy.'},
 {q:'8. Bridge Restaurant',a:5,why:'Không tối, nhưng "none of their rooms is free on my birthday" → kín chỗ (F). Dark (C) là bẫy.'},
 {q:'9. Garden House',a:4,why:'Bridge Restaurant "Not really" đắt, "but the Garden House is" → Garden House đắt (E).'},
 {q:'10. Opera Café',a:7,why:'"It\'s fine for a dinner but it\'s not big enough for a party" → nhỏ (H).'}],
 script:`Man: Have you found a room for your birthday party yet, Rosie?
Rosie: Yes, at the University Hotel. It's old but the room's nice and big.
Man: Did you look at any other places?
Rosie: Yes, five! And there was something wrong with all of them!
Man: Why didn't you like Brown's Café?
Rosie: I loved it but they're putting in a new kitchen so they won't be open for two months.
Man: Oh. And the Rivers Hotel? It was very cold when I went there last year.
Rosie: It's quite warm now but it's not very clean!
Man: Pity! What about the Bridge Restaurant? Or is it too dark there?
Rosie: No, but the problem is none of their rooms is free on my birthday.
Man: And it's expensive.
Rosie: Not really, but the Garden House is.
Man: Oh yes, I know! I had a great dinner party at the Opera Café last week.
Rosie: It's fine for a dinner but it's not big enough for a party.
Man: So, the University Hotel it is then?
Rosie: Yes.`},
{type:'mc',title:'Part 3 · Questions 11–15',instr:'Listen to Joe asking about a French language course. '+P3_INSTR,audio:'audio/LP02_Part3.mp3',ex:'0. Lessons for beginners are on → B Wednesday.',
 qs:[{q:'11. The best class for Joe is',opts:['French Conversation.','Business French.','French for Tourists.'],a:2,why:'Joe đi Pháp du lịch, muốn nói chuyện ở cửa hàng và đọc thông tin ở bảo tàng → "Do \'French for Tourists\' then" (C).'},
 {q:'12. Joe\'s class begins at',opts:['6.30.','7.15.','8.30.'],a:0,why:'"it starts at half past six, there\'s a break at quarter past seven and you go on until half past eight" → bắt đầu 6.30 (A).'},
 {q:'13. How many other students will there be in Joe\'s class?',opts:['9','14','15'],a:1,why:'Hiện có 14 học viên; thêm Joe thì đủ 15. Câu hỏi về "other students" (những người khác) → 14 (B).'},
 {q:'14. What should Joe take to his first class?',opts:['a dictionary','a coursebook','a notebook'],a:0,why:'Sách giáo trình và vở sẽ được phát ở buổi đầu; "Bring a dictionary" → A.'},
 {q:'15. Joe will pay',opts:['£25.','£145.','£170.'],a:1,why:'£170 cho người ngoài thành phố, rẻ hơn £25 "if you live here" – Joe trả lời "Oh, I do" → £145 (B).'}],
 script:`Joe: Hello. I'd like some information about French courses, please.
Woman: Certainly. Beginners classes are on Wednesdays, other classes are on Mondays or Fridays.
Joe: I'm a beginner and I'm going to France on holiday. I want to speak to people in shops and read information in museums and other places.
Woman: Do 'French for Tourists' then. It'll be better than our Business class and you want more than French Conversation.
Joe: Great. I can only come in the evening.
Woman: Fine, it starts at half past six, there's a break at quarter past seven and you go on until half past eight.
Joe: Is it a big class?
Woman: We never have fewer than nine students or more than fifteen and... let me see, there are fourteen at the moment, so with you, the class will be full.
Joe: OK. What about the coursebook?
Woman: You'll get that in the first class and a special notebook. Bring a dictionary — that's always useful.
Joe: Fine. Oh, how much is the course?
Woman: It's a hundred and seventy pounds for people from outside the city, but it's twenty-five pounds less, or a hundred and forty-five pounds, if you live here.
Joe: Oh, I do.
Woman: Good. So let me just take your name...`},
{type:'gap',title:'Part 4 · Questions 16–20',instr:'You will hear a girl asking for information about going to Kendal by bus. '+P45_INSTR,audio:'audio/LP02_Part4.mp3',form:'Bus to Kendal',given:['First bus leaves at: 6.45 am'],
 qs:[{l:'16. Cost of single ticket',pre:'£',a:['18.25','eighteen twenty five','eighteen pounds twenty five'],show:'18.25',why:'"It\'s eighteen pounds twenty-five for a single, and a return is twenty-six pounds." £26 là vé khứ hồi.'},
 {l:'17. Buy ticket from',a:['driver','bus driver','the driver','the bus driver'],show:'(the) driver',why:'Phòng vé chưa mở sớm như vậy; "when you get on the bus the driver will sell you a ticket".'},
 {l:'18. Address of bus station',post:'Street',a:['gately'],show:'GATELY',why:'Người đàn ông đánh vần: G-A-T-E-L-Y.'},
 {l:'19. Next to',a:['museum','the museum'],show:'(the) museum',why:'"Do you know the museum? It\'s next to that."'},
 {l:'20. At bus station, you can buy',post:'and newspapers',a:['drinks','drink','a drink','some drinks'],show:'drinks',why:'Không có quán cà phê, chỉ có cửa hàng nhỏ: "You can get newspapers and drinks there." Bánh mì kẹp là thứ cô gái tự mang.'}],
 script:`Man: Good morning. Bus Travel Centre.
Girl: Hello. I'm phoning about buses to Kendal. I'd like to travel there early. What time does the first bus leave?
Man: The first Kendal bus, that's six forty-five a.m.
Girl: And how much is a ticket?
Man: It's eighteen pounds twenty-five for a single, and a return is twenty-six pounds.
Girl: Will the ticket office be open so early in the morning?
Man: No, but when you get on the bus the driver will sell you a ticket. Please have the right money for him.
Girl: OK, fine. Can you tell me where the bus station is?
Man: Yes, it's in Gately Street. That's G A T E L Y.
Girl: I'm not sure where that is.
Man: It's in the city centre. Do you know the museum? It's next to that.
Girl: Oh yes, I know. And can I get something to eat at the station?
Man: I'm afraid there isn't a café but there is a small shop. You can get newspapers and drinks there.
Girl: Oh, I'll bring some sandwiches then. Thank you. Goodbye.`},
{type:'gap',title:'Part 5 · Questions 21–25',instr:'You will hear a telephone message about a trip to the theatre. '+P45_INSTR,audio:'audio/LP02_Part5.mp3',form:'Telephone message',given:['To: Jamie','From: Michael'],
 qs:[{l:'21. Name of play: The',post:'Party',a:['dinner'],show:'Dinner',why:'"There\'s a play on called The Dinner Party."'},
 {l:'22. Date',post:'August',a:['29','29th','twenty ninth'],show:'29th',why:'Sinh nhật Jamie là 27/8, còn vở kịch "is on the twenty-ninth" → 29. Ngày 27 là bẫy.'},
 {l:'23. The theatre is opposite: the',a:['library'],show:'library',why:'Nhà hát ở Church Street, "just across the road from the library" (across the road from = opposite).'},
 {l:'24. Meet Michael at',post:'pm',a:['6.45','18.45','six forty five','quarter to seven','645'],show:'6.45',why:'Vở kịch bắt đầu lúc 8 giờ, nhưng "I\'ll see you there at six forty-five" ở quán cà phê.'},
 {l:'25. Mobile number',a:['077432316','0774 32316','07743 2316'],show:'0774 32316',why:'"oh double seven four, three two three one six" → 0774 32316 (double seven = 77).'}],
 script:`Hi Jamie, this is Michael. Sorry you're not in. Would you like to come to the theatre with me? There's a play on called The Dinner Party. It's about a group of friends who meet again after twenty-five years for a meal. People say it's really good.
I know it's your birthday on August the twenty-seventh. Well, the play is on the twenty-ninth. I'll pay for your ticket as a birthday present if you like.
It's in the New Theatre. It's that big building in Church Street just across the road from the library. It hasn't been open long and it's very nice and modern inside.
The play starts at eight o'clock, so why don't we meet in the coffee bar first? I'll see you there at six forty-five and we can have a drink before it starts.
If you'd like to come, call me on my mobile. The number's oh double seven four, three two three one six. Speak to you soon. Bye.`}]},

/* ================= TEST 3 ================= */
{id:'L3',title:'Listening Test 3',audio:true,parts:[
{type:'pic',title:'Part 1 · Questions 1–5',instr:P1_INSTR,audio:'audio/LP03_Part1.mp3',qs:[
 {q:'1. Where is the photograph now?',img:pic(3,1),alt:['above the cupboard','next to the phone','next to the window'],a:2,why:'"I put it on the wall next to the window." Trên tủ là chỗ cũ, cạnh điện thoại thì sẽ rơi → cuối cùng "Let\'s leave it where it is" (C).'},
 {q:'2. When can Suzy come to dinner?',opts:['9th','16th','23rd'],a:0,why:'"The ninth is fine. We\'re away from the sixteenth until the twenty-third." → ngày 9 (A).'},
 {q:'3. Where did Jane go on holiday?',img:pic(3,3),alt:['the mountains','an apartment by the beach','camping by a river'],a:1,why:'Lều đã cũ nên không cắm trại; cô ở nhà dì Vera, "an apartment by the beach". Dì đã chuyển khỏi vùng núi năm ngoái → B.'},
 {q:'4. What has Maria hurt?',img:pic(3,4),alt:['her hand','her arm','her neck'],a:1,why:'"I\'ve got a terrible pain in my arm, not my neck." → cánh tay (B). Hand chỉ xuất hiện trong "Give me your hand".'},
 {q:'5. What time will Clare meet Jack at the station?',img:pic(3,5),alt:['1.15','4.30','5.45'],a:2,why:'Tàu rời London 4.30, đi mất 1 giờ 15 phút → "you should be here at quarter to six" = 5.45 (C).'}],
 script:`Question 1 – Where is the photograph now?
Man: Where's our photograph gone?
Woman: I put it on the wall next to the window. It didn't look good where you put it above the cupboard.
Man: But you can't see it by the window. Shall I put it next to the phone?
Woman: It'll fall off there. Let's leave it where it is.
Man: OK then.

Question 2 – When can Suzy come to dinner?
Diane: Hello, Suzy. It's Diane. I'm just calling to see if you're free for dinner next Saturday, the ninth, or the Saturday after, the sixteenth.
Suzy: The ninth is fine. We're away from the sixteenth until the twenty-third.
Diane: So, next weekend then.
Suzy: Yes, that will be lovely. What time...

Question 3 – Where did Jane go on holiday?
Boy: Did you go camping again this year, Jane?
Jane: Our tent is too old so we stayed with my Aunt Vera. She lives in an apartment by the beach. I don't like swimming but we went walking and horse riding a lot. It was great!
Boy: Doesn't your aunt live in the mountains?
Jane: She moved last year.

Question 4 – What has Maria hurt?
Man: Are you all right, Maria? What's wrong with your neck?
Maria: Ah, I've just fallen over in the snow and I've got a terrible pain in my arm, not my neck.
Man: Give me your hand and I'll help you up.
Maria: OK. Thanks.

Question 5 – What time will Clare meet Jack at the station?
Clare: What time will you arrive at the station, Jack? I'll come and meet you.
Jack: Well, Clare, the train leaves London at half past four.
Clare: So you should be here at quarter to six.
Jack: That's right. It takes one hour and fifteen minutes.`},
{type:'match',title:'Part 2 · Questions 6–10',instr:'Listen to Diana talking to a friend about the days they can do some courses. '+P2_INSTR,audio:'audio/LP03_Part2.mp3',
 ex:'0. Monday → F (Guitar)',opts:['A Business Studies','B Computer Studies','C Cooking','D Film Studies','E Geography','F Guitar','G History of Art','H The Night Sky'],
 qs:[{q:'6. Tuesday',a:2,why:'"a course to teach you how to make easy meals from different parts of the world" → nấu ăn (C). "different parts of the world" dễ khiến chọn nhầm Geography.'},
 {q:'7. Wednesday',a:3,why:'"That class is about the cinema in Italy and France" → điện ảnh (D).'},
 {q:'8. Thursday',a:0,why:'Khóa học về "different companies around the world" → kinh doanh (A). Máy tính chỉ là công cụ dùng trong khóa (bẫy B).'},
 {q:'9. Friday',a:7,why:'"You learn about the moon and all the different stars" → bầu trời đêm (H).'},
 {q:'10. Saturday',a:6,why:'"the lives and work of the world\'s greatest painters" → lịch sử nghệ thuật (G).'}],
 script:`Man: Hello, Diana. I've just got this information about some new evening courses. On Monday evenings, they've got some guitar classes.
Diana: I'm busy on Mondays. What can you do on Tuesdays?
Man: Well, there's a course to teach you how to make easy meals from different parts of the world. The teacher's Terry Wood. He's in the restaurant business.
Diana: That sounds good. What about Wednesdays?
Man: That class is about the cinema in Italy and France.
Diana: Oh, I'd like that. Is there a course for you — something on business perhaps?
Man: Well, on Thursdays, there's one looking at different companies around the world. If you do it, you spend a lot of time on the college computers, which is good.
Diana: Oh.
Man: There's another interesting course on Friday. You learn about the moon and all the different stars.
Diana: Really? Is there anything on Saturday?
Man: Yes, then you can learn about the lives and work of the world's greatest painters.
Diana: I think the Wednesday course sounds best.`},
{type:'mc',title:'Part 3 · Questions 11–15',instr:'Listen to a girl asking for information about a coach trip to Edinburgh. '+P3_INSTR,audio:'audio/LP03_Part3.mp3',ex:'0. The girl wants to go to Edinburgh → C tomorrow morning.',
 qs:[{q:'11. The girl will pay',opts:['£5.','£7.','£9.'],a:1,why:'Người lớn £9, trẻ em £5, sinh viên £7; cô gái "I\'m at the university… my student card" → £7 (B).'},
 {q:'12. The girl will get on the coach',opts:['outside the library.','in front of the Grand Hotel.','in Bridge Street.'],a:0,why:'Có ba điểm đón; khi nghe "there\'s a stop at the library", cô nói "Good idea, I\'ll do that" → A.'},
 {q:'13. The coach will be at the girl\'s stop at',opts:['8.45 am.','8.55 am.','9.05 am.'],a:1,why:'Xe rời Bridge Street lúc 8.45 "and gets to you at five to nine" → 8.55 (B).'},
 {q:'14. In Edinburgh, the girl will visit',opts:['the castle and shops.','the cathedral and museums.','the castle and cathedral.'],a:2,why:'"we go there [castle] after the cathedral. We don\'t visit the shops or museums" → C.'},
 {q:'15. The whole trip takes',opts:['2 hours.','2¼ hours.','4¼ hours.'],a:2,why:'Đi về 2¼ giờ + 2 giờ ở Edinburgh = "four hours and fifteen minutes" → C.'}],
 script:`Girl: Good morning. Can I book a coach trip to Edinburgh?
Man: Yes, there are two every day, morning and afternoon.
Girl: Tomorrow morning, please. It's my free day. How much is it?
Man: It's nine pounds for adults, five for children, and seven for students.
Girl: That's good. I'm at the university. Here's the money and my student card.
Man: Thanks. Here's your ticket.
Girl: Where can I catch the coach?
Man: In Bridge Street or outside the Grand Hotel, or there's a stop at the library if you want to wait there.
Girl: Good idea, I'll do that. What time does it leave?
Man: It leaves Bridge Street at quarter to nine and gets to you at five to nine. It takes ten minutes going through town.
Girl: Is there time to see the castle in Edinburgh?
Man: Yes, we go there after the cathedral. We don't visit the shops or museums, I'm afraid.
Girl: Fine. How long is the trip?
Man: The journey there and back is about two and a quarter hours and you spend two hours in Edinburgh. So that's four hours and fifteen minutes. You'll be back by lunchtime.
Girl: Great!`},
{type:'gap',title:'Part 4 · Questions 16–20',instr:'You will hear the manager of a shop leaving a message for a customer. '+P45_INSTR,audio:'audio/LP03_Part4.mp3',form:'Message for Anna',given:['From: Bob Watson'],
 qs:[{l:'16. Name of shop',a:['forsters','forster\'s','forster s','forsters\''],show:'FORSTERS',why:'Bob đánh vần: F-O-R-S-T-E-R-S.'},
 {l:'17. Boots – Size',a:['38','thirty eight'],show:'38',why:'"we now have the boots she wanted in size thirty-eight". Size 40 là cỡ cũ còn trong cửa hàng.'},
 {l:'18. Colour',a:['green'],show:'green',why:'"they\'re also in the colour she liked — green. Before we only had black ones."'},
 {l:'19. Sale price',pre:'£',a:['65','65.00','sixty five'],show:'65',why:'Rẻ hơn £40, "Now they\'re sixty-five pounds". £40 là số tiền giảm, không phải giá bán.'},
 {l:'20. Tomorrow shop closes at',a:['2','2.00','14.00','two','two o\'clock','2pm','2 pm'],show:'2 pm',why:'"She\'ll have to come before two o\'clock… because that\'s when we shut tomorrow." 5 giờ là giờ mẹ Anna đề nghị.'}],
 script:`Bob Watson: Hello, can I speak to Anna Jones, please?
Mrs Jones: I'm afraid she's out but you can leave a message with me - I'm her mother.
Bob Watson: Thanks. This is Bob Watson from the shoe shop Forsters.
Mrs Jones: How do you spell that?
Bob Watson: It's F O R S T E R S.
Mrs Jones: OK, I've got that.
Bob Watson: Can you tell her that we now have the boots she wanted in size thirty-eight? We only had size forty when she came into the shop last week. And she'll be pleased to know that they're also in the colour she liked — green. Before we only had black ones.
Mrs Jones: That's good news.
Bob Watson: Yes, and there's even more good news. We're having a sale, so they're forty pounds cheaper. Now they're sixty-five pounds, which is a good price. They're made of very good leather.
Mrs Jones: Well, she'll be really pleased. Can she come and get them tomorrow at around five o'clock?
Bob Watson: She'll have to come before two o'clock, I'm afraid, because that's when we shut tomorrow.
Mrs Jones: OK, I'll tell her.`},
{type:'gap',title:'Part 5 · Questions 21–25',instr:'You will hear a man on the radio giving information about an art class. '+P45_INSTR,audio:'audio/LP03_Part5.mp3',form:'Art class for families',given:['Place: Hadley College'],
 qs:[{l:'21. Date: 9th',a:['october','oct'],show:'October',why:'"It\'s on Saturday, October the ninth."'},
 {l:'22. Start time',post:'am',a:['10.15','quarter past ten','ten fifteen','1015'],show:'10.15',why:'"It begins at ten fifteen in the morning and finishes at twelve fifteen."'},
 {l:'23. Name of special guest: J.P.',a:['hayward'],show:'HAYWARD',why:'Đánh vần: H-A-Y-W-A-R-D.'},
 {l:'24. Price of family ticket',pre:'£',a:['8.70','eight seventy','eight pounds seventy'],show:'8.70',why:'"A family ticket costs eight pounds seventy." £3 là phí cho mỗi người thêm.'},
 {l:'25. To book a place, call',a:['44976390','4497 6390'],show:'4497 6390',why:'"double four nine seven, six three nine oh" → 4497 6390.'}],
 script:`Next week is Family Learning Week and there will be special activities at colleges and schools all over town.
There is a very interesting art class at Hadley College called 'Paint with your Parents'. It's on Saturday, October the ninth, and is for anyone with children under the age of sixteen. It's a two-hour class. It begins at ten fifteen in the morning and finishes at twelve fifteen.
The most interesting thing about this class is the special guest, a famous writer called J.P. Hayward - that's H A Y W A R D. She will read from her latest book, Dark Lake. Listening to her will give you ideas to use in your paintings.
The class is not expensive. A family ticket costs eight pounds seventy. That's for four people. Anyone extra has to pay three pounds.
This class will be very popular, so book early. The number you need to call is double four nine seven, six three nine oh. I hope you all enjoy Family Learning Week.`}]},

/* ================= TEST 4 ================= */
{id:'L4',title:'Listening Test 4',audio:true,parts:[
{type:'pic',title:'Part 1 · Questions 1–5',instr:P1_INSTR,audio:'audio/LP04_Part1.mp3',qs:[
 {q:'1. What is the man going to take to the repair shop?',img:pic(4,1),alt:['a CD player','a television','a lamp'],a:0,why:'Đèn bàn là thứ anh ấy sẽ mua mới; TV đã sửa từ trước. "my CD player is broken" → mang đầu CD đi sửa (A).'},
 {q:'2. How will Nancy and Joe get to the sports centre?',img:pic(4,2),alt:['by bus','on foot','by car'],a:1,why:'"I think we should walk… the walk will be good for us" – Joe đồng ý. Xe buýt chỉ có thể dùng lúc về → B.'},
 {q:'3. How much is the prize for the competition?',opts:['£100','£200','£300'],a:1,why:'Cậu cần £300 cho kỳ nghỉ, đã có £100; giải thưởng là "Two hundred pounds" → B.'},
 {q:'4. What will the weather be like tomorrow lunchtime?',img:pic(4,4),alt:['rainy','foggy','windy'],a:2,why:'Sương mù chỉ có sáng sớm và tan trước giữa buổi sáng; "the wind will get stronger through the day" → trưa có gió (C). Không có mưa.'},
 {q:'5. What time will they leave home?',img:pic(4,5),alt:['7.30','7.50','8.15'],a:1,why:'Bây giờ là 7.30; "Be ready at ten to eight — we should leave then" → 7.50 (B). 8.15 là giờ đặt bàn.'}],
 script:`Question 1 – What is the man going to take to the repair shop?
Woman: What are you doing today, Pete?
Pete: I'm going into town to get a better lamp for my desk. Then I'm going to the repair shop — my CD player is broken.
Woman: Do you think they'll be able to make it work?
Pete: Yes. I took my old television there. It's as good as new now!

Question 2 – How will Nancy and Joe get to the sports centre?
Joe: Nancy, shall we go to the sports centre by car or by bus?
Nancy: I think we should walk, Joe. The traffic will be bad, and the walk will be good for us.
Joe: I suppose you're right. It's not that far. Can we get the bus back?
Nancy: Let's see how tired we are when we've finished.

Question 3 – How much is the prize for the competition?
Girl: What are you writing, Marco?
Marco: It's a story. I want to win a competition. I need three hundred pounds for my holiday.
Girl: How much can you win?
Marco: Two hundred pounds. I've already got a hundred pounds, so if I win, I can go.

Question 4 – What will the weather be like tomorrow lunchtime?
Man: Have you got the newspaper there? Can you read me the weather forecast for tomorrow? I hope it isn't going to rain for our picnic lunch.
Woman: 'There will be fog early in the day but it will go by the middle of the morning, with winds from the east.'
Man: Great!
Woman: Yes, but the wind will get stronger through the day.

Question 5 – What time will they leave home?
Woman: Paul, when do you want to go? It's seven thirty already.
Paul: Be ready at ten to eight — we should leave then.
Woman: You booked the table for eight fifteen, didn't you?
Paul: Yes, and we mustn't be late.`},
{type:'match',title:'Part 2 · Questions 6–10',instr:'Listen to Ben talking to his wife about the clothes in his suitcase. Which clothes will he wear each day? '+P2_INSTR,audio:'audio/LP04_Part2.mp3',
 ex:'0. Sunday → D (jeans)',opts:['A blue shirt','B coat','C jacket','D jeans','E light trousers','F shorts','G suit','H sweater'],
 qs:[{q:'6. Monday',a:6,why:'Gặp sếp công ty: "I\'ll need my suit then. I can\'t wear jeans." → G.'},
 {q:'7. Tuesday',a:4,why:'Thăm nhà máy ở miền nam, 35 độ: "these grey trousers. They\'re light and I won\'t need a jacket" → E. Jacket là bẫy.'},
 {q:'8. Wednesday',a:1,why:'Lên núi: "A jacket won\'t be warm enough. I\'ve got my coat for that day." → B.'},
 {q:'9. Thursday',a:5,why:'Áo len không có chỗ trong vali; thứ Năm ở biển: "I\'m taking my swimming shorts" → F.'},
 {q:'10. Friday',a:0,why:'Ăn trưa với đồng nghiệp: "I\'ll wear that blue shirt you gave me" → A.'}],
 script:`Ben's wife: You've packed so many clothes, Ben!
Ben: Well, it is a business trip — and the weather will be different everywhere I go.
Ben's wife: I suppose on Sunday you'll travel in your jeans.
Ben: Yes. Then on Monday I'm going to meet the company boss, so I'll need my suit then. I can't wear jeans.
Ben's wife: What's happening on Tuesday?
Ben: I'm visiting a factory in the south, so I've packed these grey trousers. They're light and I won't need a jacket — it'll be thirty-five degrees!
Ben's wife: Oh! Then you're in the mountains on Wednesday.
Ben: Yes. A jacket won't be warm enough. I've got my coat for that day.
Ben's wife: Are you taking a sweater as well?
Ben: There isn't room in the suitcase. On Thursday I'll be by the sea, so I'm taking my swimming shorts.
Ben's wife: And what about Friday?
Ben: I'm having lunch with some colleagues. I'll wear that blue shirt you gave me. Look, here it is, under the suit.
Ben's wife: Oh good.`},
{type:'mc',title:'Part 3 · Questions 11–15',instr:'Listen to Duncan talking to a friend about a tennis course. '+P3_INSTR,audio:'audio/LP04_Part3.mp3',ex:'0. How long was the tennis course? → C five days',
 qs:[{q:'11. Duncan stayed in a hotel',opts:['in a town.','near the sea.','in the mountains.'],a:2,why:'"We were high up in the mountains." Hồ và thị trấn là cảnh nhìn từ khách sạn → C.'},
 {q:'12. Duncan\'s teacher comes from',opts:['England.','France.','Canada.'],a:2,why:'Thầy làm việc ở Anh lâu năm và nói tiếng Pháp, nhưng "he was born in Canada" → C.'},
 {q:'13. How much did Duncan pay for the course?',opts:['£185','£205','£265'],a:1,why:'Giá mùa hè £265, nhưng "it only cost me two hundred and five pounds because I\'m a student" → B. £185 là giá mùa thu.'},
 {q:'14. Before the course, Duncan bought himself some tennis',opts:['shoes.','clothes.','balls.'],a:0,why:'Đã có quần áo, khách sạn có vợt và bóng; "I got some new shoes because my old tennis ones were too small" → A.'},
 {q:'15. On the last evening, there was',opts:['a party.','a film show.','a tennis match.'],a:0,why:'Xem video trận đấu là các tối khác; tối cuối "we danced and sang songs in the hotel garden" = một bữa tiệc (A).'}],
 script:`Girl: Hi Duncan. How was your tennis course at the weekend?
Duncan: Well, I was actually there for five days, not two.
Girl: Oh! Was the hotel nice?
Duncan: Beautiful! We were high up in the mountains. We looked down on the lake, where we swam every morning, and across to the town on the other side.
Girl: Was the teacher good?
Duncan: Excellent. He's worked here in England for ages but he was born in Canada, so he speaks French and English.
Girl: I'd like to do the course. Was it very expensive?
Duncan: Um, the full price in the summer is two hundred and sixty-five pounds, but it only cost me two hundred and five pounds because I'm a student. In the autumn it's less — a hundred and eighty-five pounds.
Girl: Hmm. Did you have to buy anything special?
Duncan: I already had tennis clothes, and the hotel had racquets and balls, but I got some new shoes because my old tennis ones were too small.
Girl: What did you do in the evenings?
Duncan: Sometimes we watched videos of tennis matches, but on the last night we danced and sang songs in the hotel garden. That was great!`},
{type:'gap',title:'Part 4 · Questions 16–20',instr:'You will hear a woman phoning for information about a boat trip. '+P45_INSTR,audio:'audio/LP04_Part4.mp3',form:'Boat trip on the River Dee',given:['Days of boat trip: Friday and Sunday'],
 qs:[{l:'16. Get on boat at the',a:['bridge','the bridge'],show:'bridge',why:'"You\'ll find it next to the bridge." Bãi đỗ xe North Street chỉ là mốc chỉ đường.'},
 {l:'17. Time boat leaves',post:'pm',a:['12.15','twelve fifteen','quarter past twelve','1215'],show:'12.15',why:'"It starts at twelve fifteen." 2 giờ là giờ quay về.'},
 {l:'18. Boat goes to',a:['aldford'],show:'ALDFORD',why:'Đánh vần: A-L-D-F-O-R-D.'},
 {l:'19. On boat, you can buy: drinks and',a:['ice cream','ice-cream','icecream','ice creams','ice-creams'],show:'ice cream',why:'"They only sell ice cream and cold drinks."'},
 {l:'20. Cost of adult ticket',pre:'£',a:['3.95','three ninety five','three pounds ninety five'],show:'3.95',why:'"three pounds ninety-five for adults and two pounds seventy-five for children" → 3.95.'}],
 script:`Man: Hello. Tourist Information.
Woman: Hello, I'm phoning about the boat trips on the River Dee. Can you tell me which days they are?
Man: Every Friday and Sunday.
Woman: And where does the boat leave from?
Man: You'll find it next to the bridge. It's ten minutes' walk from North Street car park.
Woman: Are there several trips a day?
Man: Just one. It starts at twelve fifteen. It takes about an hour and forty-five minutes, so you'll be back by two.
Woman: How far up the river will the boat take us?
Man: All the way to Aldford. That's A L D F O R D. You get off there and come back through the mountains on a bus.
Woman: It sounds nice. Can I get any food on the boat?
Man: Not much. They only sell ice cream and cold drinks. But there are lots of cafés in Aldford.
Woman: Can we get tickets on the boat?
Man: Yes. They're three pounds ninety-five for adults and two pounds seventy-five for children. Come early and get a good seat.
Woman: OK. Thank you for your help.`},
{type:'gap',title:'Part 5 · Questions 21–25',instr:'You will hear a woman giving information on the radio about a theatre school. '+P45_INSTR,audio:'audio/LP04_Part5.mp3',form:'Children\'s theatre school',given:['Name of school: Silver Star'],
 qs:[{l:'21. Cost for children over 14',pre:'£',post:'per week',a:['89','89.00','eighty nine'],show:'89',why:'14–16 tuổi: "only eighty-nine pounds for a week". £95 là giá cho trẻ dưới 14.'},
 {l:'22. Children must take their own',a:['lunch','lunches'],show:'lunch',why:'"The only thing you should bring with you is your lunch." Trang phục do trường cung cấp.'},
 {l:'23. There is a show every',a:['friday','fri','week'],show:'Friday',why:'"in a special show on Friday afternoon".'},
 {l:'24. The first summer course starts on: 21st',a:['july'],show:'July',why:'"The first summer course begins on July the twenty-first"; ngày 12 là hạn đăng ký.'},
 {l:'25. Phone number',a:['84476953','8447 6953'],show:'8447 6953',why:'"eight double four seven, six nine five three" → 8447 6953.'}],
 script:`Do you love singing, dancing and acting? Then come to Silver Star Theatre School. We have courses every week during the school holidays for children between nine and sixteen years old.
If you are fourteen, fifteen or sixteen, the price is only eighty-nine pounds for a week. If you are under fourteen, it costs ninety-five pounds per week. You'll find we are cheaper than other theatre schools but much better!
The only thing you should bring with you is your lunch. We will give you any special clothes you need.
From Monday to Thursday you will work really hard. Then family and friends can come and watch you in a special show on Friday afternoon. For many people, this is the best day of the week.
The first summer course begins on July the twenty-first and you must book by the twelfth. If you want to join the Silver Star school, call Mary and ask for a booking form today. The phone number is eight double four seven, six nine five three, and you can call between nine a.m. and five p.m. every day.`}]}
];
