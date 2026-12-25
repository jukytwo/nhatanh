/* P.E. và Wellbeing. sua: ba câu cũ, mỗi ô là [hình, en, vi] thêm vào làm lựa chọn thứ ba, là một câu viết lại hẳn, hoặc 0 nếu giữ nguyên.
   Câu viết đủ: [en, vi, [ba lựa chọn, đúng đứng đầu], vì sao en, vì sao vi]. vt: chỗ của đáp án đúng cho sáu câu, mỗi bài đủ hai lần 0, 1, 2.
   lam: việc làm thật { e, en, vi, n: số lần đếm, chan: 1 thì đếm n lần cho từng chân, noi: [en, vi] câu bé nói, mau + tu: câu có chỗ trống ghép với từ của bài, bm: dặn bố mẹ } */
const LT = {
  'pe1-01': { vt: '012210',
    sua: [0, ['✋', 'on one hand', 'chống một tay xuống'], 
      ['Who crawls?', 'Ai hay bò?', [['👶', 'a baby', 'em bé'], ['🏊', 'a swimmer', 'người đang bơi'], ['💃', 'a dancer', 'cô vũ công']], 'Babies crawl on hands and knees.', 'Em bé bò bằng tay và đầu gối.']],
    them: [
      ['What do we walk with?', 'Mình đi bằng gì?', [['🦵', 'legs', 'đôi chân'], ['👂', 'ears', 'đôi tai'], ['👀', 'eyes', 'đôi mắt']], 'We walk with our legs.', 'Mình đi bằng đôi chân.'],
      ['You are running. Where do you look?', 'Khi chạy, mình nhìn về đâu?', [['🛣️', 'where I am going', 'nhìn về phía trước'], ['👟', 'at my shoes', 'nhìn xuống giày'], ['🔙', 'behind me', 'nhìn ra sau lưng']], 'We look where we are going.', 'Đi, chạy đều nhìn về phía trước.'],
      ['When we run, we swing our...', 'Khi chạy, mình đánh...', [['💪', 'arms', 'hai tay'], ['👃', 'nose', 'cái mũi'], ['🦷', 'teeth', 'hàm răng']], 'When we run, we swing our arms.', 'Khi chạy, mình đánh tay theo nhịp.']],
    lam: [
      { e: '🐱', en: 'Jump softly like a cat. Do it five times.', vi: 'Bé bật nhảy thật êm như chú mèo, năm lần nhé.', n: 5, bm: 'Chọn chỗ sàn không trơn. Bé chùng gối, tiếp đất bằng hai chân.' },
      { e: '🐸', en: 'Hop three times on each foot.', vi: 'Bé nhảy lò cò mỗi chân ba cái nhé.', n: 3, chan: 1, bm: 'Chọn chỗ trống, sàn không trơn. Bé chưa vững thì nắm tay bố mẹ.' },
      { e: '🗣️', en: 'Do a move. Say its name.', vi: 'Bé làm một động tác rồi nói tên bằng tiếng Anh nhé.', mau: ['I can _.', 'Con biết _.'], tu: ['jump', 'hop', 'run', 'crawl'], bm: 'Chọn chỗ trống, sàn không trơn.' }] },
  'pe1-02': { vt: '120021',
    sua: [['👖', 'hands in pockets', 'đút tay túi quần'], ['🦅', 'eagle', 'đại bàng'], ['🙈', 'with eyes closed', 'nhắm mắt mà đi']],
    them: [
      ['What do we look at to balance?', 'Muốn đứng vững, mình nhìn vào đâu?', [['📍', 'one spot', 'một điểm'], ['🌀', 'all around', 'khắp nơi xung quanh'], ['🏀', 'a ball that moves', 'quả bóng đang lăn']], 'Look at one spot to stay steady.', 'Nhìn vào một điểm sẽ đứng vững hơn.'],
      ['The teacher says: stand still. You...', 'Cô nói: đứng yên. Mình...', [['🧘', "don't move", 'không nhúc nhích'], ['🦘', 'jump up', 'nhảy lên'], ['🔄', 'spin around', 'xoay vòng']], 'Still means we do not move.', 'Đứng yên là không nhúc nhích.'],
      ['You wobble on one foot. What can you do?', 'Đứng một chân mà lắc lư, mình làm gì?', [['👣', 'put my foot down', 'đặt chân kia xuống'], ['🙈', 'close my eyes', 'nhắm mắt lại'], ['🏃', 'run fast', 'chạy thật nhanh']], 'Put your foot down. Then try again.', 'Mình đặt chân xuống rồi thử lại.']],
    lam: [
      { e: '🦩', en: 'Stand on one foot. Count to five. Then change feet.', vi: 'Bé đứng một chân, đếm đến năm, rồi đổi chân nhé.', n: 5, chan: 1, bm: 'Bé đứng cạnh tường để vịn khi cần.' },
      { e: '👣', en: 'Walk on a line on the floor. Take six steps.', vi: 'Bé đi sáu bước trên một vạch ở sàn nhà nhé.', n: 6, bm: 'Đi theo vạch gạch lát sàn, hoặc dán băng dính.' },
      { e: '🧸', en: 'Put a soft toy on your head. Take four slow steps.', vi: 'Bé đặt thú bông lên đầu rồi đi bốn bước thật chậm nhé.', n: 4, bm: 'Không có thú bông thì dùng khăn gấp lại.' }] },
  'pe1-03': { vt: '201102',
    sua: [['👟', 'our shoes', 'đôi giày'], ['👏', 'clap', 'vỗ tay'], ['🤾', 'throw', 'ném']],
    them: [
      ['What do we throw the ball at?', 'Mình ném bóng vào đâu?', [['🎯', 'a target', 'cái đích'], ['📺', 'the TV', 'cái ti vi'], ['💡', 'the lamp', 'cái đèn']], 'We throw the ball at a target.', 'Mình ném bóng vào đích.'],
      ['How do we hold our hands to catch?', 'Khi bắt bóng, mình để tay thế nào?', [['🧺', 'like a basket', 'khum như cái rổ'], ['👖', 'in our pockets', 'đút trong túi quần'], ['🔙', 'behind our back', 'giấu sau lưng']], 'Make a basket with your hands to catch.', 'Khum hai tay như cái rổ để bắt bóng.'],
      ['The ball hits the floor and comes up. That is...', 'Bóng chạm sàn rồi nảy lên gọi là...', [['🏀', 'bounce', 'đập nảy'], ['🦶', 'kick', 'đá'], ['🎳', 'roll', 'lăn']], 'The ball bounces up from the floor.', 'Bóng chạm sàn rồi nảy lên là đập nảy.']],
    lam: [
      { e: '🎳', en: 'Roll a ball to a grown-up. Do it five times.', vi: 'Bé lăn bóng cho người lớn, năm lần nhé.', n: 5, bm: 'Không có bóng thì cuộn đôi tất lại làm bóng mềm.' },
      { e: '🙌', en: 'Throw a soft ball up and catch it. Do it three times.', vi: 'Bé tung bóng mềm lên rồi bắt lại, ba lần nhé.', n: 3, bm: 'Tung thấp ngang mặt thôi. Bắt trượt thì nhặt lên làm tiếp.' },
      { e: '🎯', en: 'Throw a soft ball into a box. Do it three times.', vi: 'Bé ném bóng mềm vào cái hộp, ba lần nhé.', n: 3, bm: 'Rổ, chậu hay hộp nào cũng được. Để xa đồ dễ vỡ.' }] },
  'pe1-04': { vt: '021120',
    sua: [['🐕', 'a dog', 'con chó'], ['↔️', 'sideways', 'sang ngang'], ['😴', 'to sleep', 'để ngủ']],
    them: [
      ['The teacher says stop. You...', 'Cô nói dừng. Mình...', [['🛑', 'stop and listen', 'dừng lại và lắng nghe'], ['🏃', 'run on', 'chạy tiếp'], ['🗣️', 'talk to a friend', 'quay sang nói chuyện']], 'When the teacher says stop, we stop and listen.', 'Cô nói dừng thì mình dừng lại và lắng nghe.'],
      ['Which way does a rocket go?', 'Tên lửa bay đi hướng nào?', [['🚀', 'up', 'lên cao'], ['⤵️', 'down', 'xuống thấp'], ['↔️', 'sideways', 'sang ngang']], 'A rocket goes up.', 'Tên lửa bay lên cao.'],
      ['Spin your body around. That is...', 'Xoay người một vòng gọi là...', [['🔄', 'turn', 'quay'], ['🛑', 'stop', 'dừng'], ['🦘', 'jump', 'bật nhảy']], 'When we turn, our body goes around.', 'Quay là xoay người một vòng.']],
    lam: [
      { e: '🫧', en: 'Find a space. Put your arms out. Turn around once.', vi: 'Bé tìm chỗ trống, dang tay rồi quay một vòng, đừng chạm vào gì nhé.', noi: ['This is my space.', 'Đây là chỗ của con.'], bm: 'Cùng bé dọn đồ dưới sàn trước.' },
      { e: '👂', en: 'Two steps forwards. Two steps backwards.', vi: 'Bé tiến hai bước, rồi lùi hai bước nhé.', n: 4, bm: 'Lúc bé lùi, bố mẹ nhìn phía sau giúp bé.' },
      { e: '🛑', en: 'Walk around the room. Stop when you hear stop. Do it three times.', vi: 'Bé đi quanh phòng, nghe hiệu lệnh dừng thì đứng yên, ba lần nhé.', n: 3, bm: 'Bố mẹ hô "Stop!" bằng tiếng Anh, lúc bất ngờ nhất.' }] },
  'pe1-05': { vt: '102012',
    sua: [['🛏️', 'go to bed', 'lên giường nằm'],
      ['After running, what beats fast?', 'Chạy xong, cái gì đập nhanh?', [['💓', 'my heart', 'trái tim'], ['👃', 'my nose', 'cái mũi'], ['👂', 'my ear', 'cái tai']], 'After running, our heart beats fast.', 'Chạy xong, tim mình đập nhanh.'],
      ['🌊', 'salty sea water', 'nước biển mặn']],
    them: [
      ['Where is your heart?', 'Trái tim của bé ở đâu?', [['👕', 'in my chest', 'trong ngực'], ['🦶', 'in my foot', 'trong bàn chân'], ['✋', 'in my hand', 'trong bàn tay']], 'Your heart is in your chest.', 'Trái tim nằm trong ngực.'],
      ['You run a lot. Your skin is wet. It is...', 'Bé chạy nhiều, da ướt. Đó là...', [['💦', 'sweat', 'mồ hôi'], ['🌧️', 'rain', 'nước mưa'], ['🧃', 'juice', 'nước ép']], 'We sweat when we are hot.', 'Khi nóng, mình đổ mồ hôi.'],
      ['At the end, we stretch slowly. That is...', 'Cuối buổi, mình vươn người thật chậm. Đó là...', [['🧘', 'a cool-down', 'thả lỏng'], ['🏁', 'a race', 'chạy đua'], ['🔥', 'a warm-up', 'khởi động']], 'We cool down with slow stretches at the end.', 'Cuối buổi mình thả lỏng bằng động tác chậm.']],
    lam: [
      { e: '💓', en: 'Run on the spot. Count to ten. Then feel your heart.', vi: 'Bé chạy tại chỗ, đếm đến mười, rồi đặt tay lên ngực nghe tim đập nhé.', n: 10, noi: ['My heart beats fast.', 'Tim con đập nhanh.'], bm: 'Chọn chỗ trống, sàn không trơn. Bé mệt thì dừng sớm.' },
      { e: '🧘', en: 'Reach up high. Then reach down low. Do it three times.', vi: 'Bé vươn lên cao rồi cúi xuống thấp, thật chậm, ba lần nhé.', n: 3, bm: 'Bé cúi tới chỗ thấy thoải mái là được, không cần chạm chân.' },
      { e: '💧', en: 'Drink some water.', vi: 'Bé uống vài ngụm nước nhé.', noi: ['Water is good for me.', 'Nước tốt cho con.'], bm: 'Ngồi nghỉ rồi uống từng ngụm nhỏ.' }] },
  'pe1-06': { vt: '210201',
    sua: [['🙅', "I won't play again!", 'tớ không chơi nữa!'], ['⚽', 'grab the ball', 'giật lấy bóng'], ['🚶', 'walk away', 'bỏ đi']],
    them: [
      ['What do we follow in a game?', 'Khi chơi, mình phải theo gì?', [['📏', 'the rules', 'luật chơi'], ['📢', 'the loudest friend', 'bạn nói to nhất'], ['😤', 'only what I want', 'chỉ ý mình thích']], 'Everyone follows the rules.', 'Ai cũng phải theo luật chơi.'],
      ['Your team wins. You...', 'Đội em thắng. Em...', [['🤝', 'shake hands', 'bắt tay đội bạn'], ['😂', 'laugh at the other team', 'cười đội thua'], ['🏀', 'run off with the ball', 'ôm bóng chạy mất']], 'Good winners shake hands.', 'Người thắng đẹp bắt tay đội bạn.'],
      ['One ball, two friends. You...', 'Một quả bóng, hai bạn. Các em...', [['🔄', 'take turns', 'lần lượt chơi'], ['👊', 'fight for it', 'giành nhau'], ['🙈', 'hide the ball', 'giấu bóng đi']], 'We take turns with one ball.', 'Có một quả bóng thì mình lần lượt chơi.']],
    lam: [
      { e: '🔄', en: 'You jump. Then I jump. Take three turns.', vi: 'Em nhảy một cái, rồi tới người lớn nhảy. Mỗi người ba lượt nhé.', n: 3, noi: ['Your turn!', 'Đến lượt bố mẹ!'], bm: 'Chọn chỗ trống, sàn không trơn.' },
      { e: '✊', en: 'Play rock, paper, scissors. Play three times.', vi: 'Em chơi oẳn tù tì với người lớn, ba ván nhé.', n: 3, noi: ['Well played!', 'Chơi hay lắm!'], bm: 'Thắng hay thua, cả hai cùng nói "Well played!".' },
      { e: '👫', en: 'Tidy up with your team. Put five things away.', vi: 'Cả đội cùng dọn dẹp, cất năm món đồ nhé.', n: 5, noi: ['We are a team!', 'Mình là một đội!'] }] },
  'we1-01': { vt: '120102',
    sua: [0,
      ['Your friend is crying. Your friend feels...', 'Bạn đang khóc. Bạn thấy...', [['😢', 'sad', 'buồn'], ['😊', 'happy', 'vui'], ['😮', 'surprised', 'ngạc nhiên']], 'That friend feels sad.', 'Bạn ấy đang buồn.'],
      ['Which feelings are OK?', 'Cảm xúc nào là bình thường?', [['🌈', 'all feelings', 'mọi cảm xúc'], ['😊', 'only happy', 'chỉ có vui'], ['😌', 'only calm', 'chỉ có bình tĩnh']], 'All feelings are OK. We choose kind actions.', 'Cảm xúc nào cũng được, mình chọn cách cư xử tử tế.']],
    them: [
      ['Mum gives you a big hug. You feel...', 'Mẹ ôm em thật chặt. Em thấy...', [['🤗', 'loved', 'được yêu thương'], ['😠', 'angry', 'tức giận'], ['😨', 'scared', 'sợ']], 'A hug can make us feel loved.', 'Một cái ôm làm mình thấy được yêu thương.'],
      ['You played all day. You want to sleep. You feel...', 'Em chơi cả ngày, giờ chỉ muốn ngủ. Em thấy...', [['😴', 'tired', 'mệt'], ['😮', 'surprised', 'ngạc nhiên'], ['😠', 'angry', 'tức giận']], 'We feel tired after a long day.', 'Sau một ngày dài, mình thấy mệt.'],
      ['Your friend is sad. What can help?', 'Bạn em đang buồn. Điều gì giúp bạn?', [['🤗', 'a hug', 'một cái ôm'], ['📢', 'shouting', 'la hét'], ['🏃', 'running away', 'chạy đi chỗ khác']], 'When we feel sad, a hug can help.', 'Khi buồn, một cái ôm có thể giúp mình.']],
    lam: [
      { e: '💗', en: 'How do you feel today? Say it.', vi: 'Hôm nay em thấy thế nào? Em nói ra nhé.', mau: ['I feel _.', 'Con thấy _.'], tu: ['happy', 'calm', 'tired', 'sad', 'angry', 'scared'], bm: 'Cảm xúc nào cũng được. Bố mẹ nghe rồi kể lại cảm xúc của mình.' },
      { e: '🎭', en: 'Make three faces: happy, sad, surprised.', vi: 'Em làm ba khuôn mặt: vui, buồn, ngạc nhiên nhé.', n: 3, bm: 'Đoán xem đó là khuôn mặt nào.' },
      { e: '🤗', en: 'Give someone a hug.', vi: 'Em ôm một người em thương nhé.', noi: ['I love my family.', 'Con thương cả nhà.'], bm: 'Bé không muốn ôm thì vẫy tay hay đập tay cũng được.' }] },
  'we1-02': { vt: '201021',
    sua: [['🧸', 'throw a toy', 'ném đồ chơi'], ['🚪', 'slamming the door', 'đóng cửa thật mạnh'], ['😠', 'get angry again', 'giận tiếp']],
    them: [
      ['How do we breathe to calm down?', 'Muốn bình tĩnh, mình thở thế nào?', [['🐌', 'slowly', 'thật chậm'], ['⚡', 'very fast', 'thật nhanh'], ['📢', 'very loudly', 'thật ồn ào']], 'Slow breaths help us calm down.', 'Hít thở chậm giúp mình bình tĩnh.'],
      ['Where can you go to calm down?', 'Em tới đâu để bình tĩnh lại?', [['🛋️', 'a quiet corner', 'góc yên tĩnh'], ['🚗', 'a noisy street', 'đường phố ồn ào'], ['🎉', 'a loud party', 'bữa tiệc ồn ào']], 'A quiet corner is a place to feel better.', 'Góc yên tĩnh là chỗ để mình thấy dễ chịu hơn.'],
      ['Which sound helps us calm down?', 'Âm thanh nào giúp mình dịu lại?', [['🎵', 'soft music', 'nhạc nhẹ'], ['🥁', 'loud drums', 'tiếng trống thật to'], ['🚨', 'a siren', 'tiếng còi hú']], 'Soft music helps us calm down.', 'Nhạc nhẹ giúp mình dịu lại.']],
    lam: [
      { e: '🫧', en: 'Blow a slow bubble breath. Do it three times.', vi: 'Em hít vào, rồi thổi thật chậm như thổi bong bóng, ba lần nhé.', n: 3, bm: 'Thổi tưởng tượng thôi. Bố mẹ thổi cùng bé, thấy chóng mặt thì nghỉ.' },
      { e: '🔢', en: 'Close your eyes. Count to five slowly.', vi: 'Em nhắm mắt lại, đếm thật chậm đến năm nhé.', n: 5, noi: ['I feel calm.', 'Con thấy bình tĩnh.'], bm: 'Cho bé ngồi xuống rồi mới nhắm mắt.' },
      { e: '🛋️', en: 'Show a grown-up your quiet corner.', vi: 'Em chỉ cho người lớn góc yên tĩnh của em nhé.', noi: ['This is my quiet corner.', 'Đây là góc yên tĩnh của con.'], bm: 'Chưa có thì cùng bé chọn một góc và đặt cái gối vào.' }] },
  'we1-03': { vt: '012120',
    sua: [['😂', 'laugh at them', 'cười bạn'], ['😠', 'go away', 'tránh ra'], ['😤', 'hurry up', 'nhanh lên']],
    them: [
      ['You want to join a game. You say...', 'Em muốn vào chơi. Em nói...', [['🙋', 'Can I play too?', 'Cho mình chơi cùng nhé?'], ['😠', 'Give me that!', 'Đưa đây!'], ['🛑', 'Stop playing!', 'Đừng chơi nữa!']], 'We can ask: Can I play too?', 'Mình có thể hỏi: Cho mình chơi cùng nhé?'],
      ['Your friend is talking. You...', 'Bạn đang nói. Em...', [['👂', 'listen', 'lắng nghe'], ['📢', 'shout', 'hét to'], ['🚶', 'walk away', 'bỏ đi']], 'Good friends listen.', 'Bạn tốt biết lắng nghe.'],
      ['Your friend has no crayons. You...', 'Bạn không có bút màu. Em...', [['🖍️', 'share my crayons', 'cho bạn dùng chung'], ['🙈', 'hide my crayons', 'giấu bút của mình'], ['😂', 'laugh', 'cười bạn']], 'Good friends share and take turns.', 'Bạn tốt biết chia sẻ và chờ lượt.']],
    lam: [
      { e: '🙏', en: 'Say thank you to someone at home.', vi: 'Em nói lời cảm ơn với một người trong nhà nhé.', noi: ['Thank you for helping me.', 'Cảm ơn vì đã giúp con.'], bm: 'Gợi ý cho bé nói rõ cảm ơn vì việc gì.' },
      { e: '🙋', en: 'Help someone at home. Do one small job.', vi: 'Em giúp người nhà một việc nhỏ nhé.', noi: ['Can I help you?', 'Con giúp một tay nhé?'], bm: 'Việc nhẹ như xếp dép, gấp khăn, cất đồ chơi.' },
      { e: '👂', en: 'Ask a grown-up about their day. Then listen.', vi: 'Em hỏi người lớn hôm nay thế nào, rồi lắng nghe nhé.', noi: ['How was your day?', 'Hôm nay bố mẹ thế nào ạ?'], bm: 'Kể một chuyện vui thật ngắn, bé nhìn mắt và nghe hết.' }] },
  'we1-04': { vt: '210012',
    sua: [
      ['When do we wash our hands?', 'Khi nào mình rửa tay?', [['🍽️', 'before eating', 'trước khi ăn'], ['😴', 'only at bedtime', 'chỉ khi đi ngủ'], ['📅', 'only on Sundays', 'chỉ vào Chủ nhật']], 'Wash hands before eating.', 'Rửa tay trước khi ăn.'],
      ['🍟', 'lots of chips', 'thật nhiều khoai tây chiên'], ['🍱', 'only at lunch', 'chỉ lúc ăn trưa']],
    them: [
      ['What do we wash our hands with?', 'Mình rửa tay bằng gì?', [['🧼', 'soap and water', 'xà phòng và nước'], ['🎨', 'paint', 'màu vẽ'], ['🧃', 'juice', 'nước ép']], 'Soap and water make our hands clean.', 'Xà phòng và nước làm tay sạch.'],
      ['What helps us grow at night?', 'Ban đêm, điều gì giúp mình lớn?', [['😴', 'lots of sleep', 'ngủ đủ giấc'], ['📺', 'TV late at night', 'xem ti vi khuya'], ['🍬', 'sweets in bed', 'ăn kẹo trên giường']], 'Children need lots of sleep to grow.', 'Trẻ em cần ngủ đủ để lớn.'],
      ['You looked at a screen for a long time. Now you...', 'Em xem màn hình lâu rồi. Bây giờ em...', [['🏃', 'move and play', 'đứng dậy vận động'], ['📱', 'play on a phone', 'chơi điện thoại'], ['💻', 'watch more', 'xem thêm nữa']], 'After screen time, we move and play.', 'Xem màn hình xong, mình đứng dậy vận động.']],
    lam: [
      { e: '🧼', en: 'Wash your hands with soap. Count to twenty.', vi: 'Em rửa tay bằng xà phòng, vừa rửa vừa đếm đến hai mươi nhé.', noi: ['My hands are clean.', 'Tay con sạch rồi.'], bm: 'Nhắc bé rửa cả kẽ ngón tay, rồi lau khô.' },
      { e: '🪥', en: 'Show how you brush your teeth. Top, then bottom.', vi: 'Em làm động tác đánh răng: hàm trên rồi hàm dưới nhé.', noi: ['I brush my teeth.', 'Con đánh răng.'], bm: 'Làm bằng ngón tay, không cần bàn chải.' },
      { e: '🍎', en: 'Name two fruits or vegetables you like.', vi: 'Em kể tên hai loại rau hay trái cây em thích nhé.', noi: ['I like apples.', 'Con thích táo.'], bm: 'Bé chưa biết tên tiếng Anh thì nói tiếng Việt trước.' }] },
  'we1-05': { vt: '021201',
    sua: [['🧢', 'a cap', 'mũ lưỡi trai'], ['📱', 'look at a phone', 'vừa đi vừa xem điện thoại'], ['🧸', 'only my teddy', 'chỉ kể với gấu bông']],
    them: [
      ['What keeps us safe in a car?', 'Ngồi ô tô, cái gì giữ mình an toàn?', [['💺', 'a seatbelt', 'dây an toàn'], ['🧣', 'a scarf', 'khăn quàng cổ'], ['🕶️', 'sunglasses', 'kính râm']], 'A seatbelt keeps us safe in a car.', 'Dây an toàn giữ mình an toàn trên ô tô.'],
      ['The traffic light is red. We...', 'Đèn giao thông màu đỏ. Mình...', [['🛑', 'stop', 'dừng lại'], ['🚶', 'walk on', 'đi tiếp'], ['🏃', 'run', 'chạy qua']], 'Red means stop.', 'Đèn đỏ thì dừng lại.'],
      ['The stove is hot. You...', 'Bếp đang nóng. Bé...', [['🙅', "don't touch it", 'không chạm vào'], ['✋', 'touch it', 'chạm thử'], ['⚽', 'play next to it', 'chơi ngay cạnh bếp']], "Stoves are hot. Don't touch.", 'Bếp rất nóng, không được chạm.']],
    lam: [
      { e: '🙅', en: 'Put your hand out. Say no in a strong voice. Do it three times.', vi: 'Bé đưa tay ra trước, nói thật to và rõ: "Không!", ba lần nhé.', n: 3, noi: ["No! I don't like it.", 'Không! Con không thích.'], bm: 'Dặn bé: nói "Không!" rồi thì tới kể ngay với người lớn bé tin.' },
      { e: '👩‍👦', en: 'Name three grown-ups you trust.', vi: 'Bé kể tên ba người lớn bé tin nhé.', n: 3, noi: ['I can tell my mum.', 'Con kể với mẹ được.'], bm: 'Chỉ nói miệng, không cần ghi vào máy.' },
      { e: '🚸', en: "Hold a grown-up's hand. Look left. Look right.", vi: 'Bé nắm tay người lớn, nhìn bên trái, rồi nhìn bên phải nhé.', noi: ['Stop. Look. Listen.', 'Dừng lại. Nhìn. Nghe.'], bm: 'Tập ngay trong nhà, không tập ngoài đường.' }] },
  'we1-06': { vt: '102210',
    sua: [['🙈', 'hide it', 'giấu đi'],
      ['What are people good at?', 'Mọi người giỏi điều gì?', [['🌈', 'different things', 'mỗi người một điều khác'], ['👯', 'the same thing', 'ai cũng giỏi giống nhau'], ['🚫', 'nothing', 'không ai giỏi gì cả']], 'Everyone is good at different things.', 'Mỗi người giỏi một điều khác nhau.'],
      ['😠', 'angry', 'tức giận']],
    them: [
      ['Which is a small goal for today?', 'Mục tiêu nhỏ cho hôm nay là gì?', [['🥕', 'try a new food', 'thử một món mới'], ['🌙', 'fly to the moon', 'bay lên mặt trăng'], ['📚', 'read every book', 'đọc hết mọi cuốn sách']], 'A small goal is something I can do today.', 'Mục tiêu nhỏ là việc mình làm được ngay hôm nay.'],
      ['You are a little scared, but you try. You are...', 'Em hơi sợ nhưng em vẫn thử. Em thật...', [['💪', 'brave', 'dũng cảm'], ['😴', 'sleepy', 'buồn ngủ'], ['😡', 'angry', 'tức giận']], 'Brave means we try, even when we are scared.', 'Dũng cảm là hơi sợ mà mình vẫn thử.'],
      ['How do we get better at something?', 'Làm thế nào để mình giỏi hơn?', [['🔁', 'practise', 'tập nhiều lần'], ['🗑️', 'give up', 'bỏ cuộc'], ['✨', 'wait for magic', 'chờ phép màu']], 'We practise and we grow.', 'Tập nhiều lần thì mình tiến bộ.']],
    lam: [
      { e: '🌟', en: 'Say one thing you can do well.', vi: 'Em nói một điều em làm tốt nhé.', noi: ['I can draw well.', 'Con vẽ đẹp.'], bm: 'Bé chưa nghĩ ra thì bố mẹ kể một lần bé đã cố gắng.' },
      { e: '🎯', en: 'Say a small goal for today.', vi: 'Em nói một mục tiêu nhỏ cho hôm nay nhé.', noi: ['Today I will try something new.', 'Hôm nay con sẽ thử một điều mới.'], bm: 'Tối nay hỏi lại xem bé đã thử chưa.' },
      { e: '😊', en: 'Smile at the mirror. Say: I am special.', vi: 'Em cười với mình trong gương, rồi nói: con thật đặc biệt.', noi: ['I am special.', 'Con thật đặc biệt.'] }] }
};
