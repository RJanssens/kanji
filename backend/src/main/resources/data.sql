-- Sample Hiragana data
INSERT INTO hiragana (character, romaji, position) VALUES
('あ', 'a', 1), ('い', 'i', 2), ('う', 'u', 3), ('え', 'e', 4), ('お', 'o', 5),
('か', 'ka', 6), ('き', 'ki', 7), ('く', 'ku', 8), ('け', 'ke', 9), ('こ', 'ko', 10),
('さ', 'sa', 11), ('し', 'shi', 12), ('す', 'su', 13), ('せ', 'se', 14), ('そ', 'so', 15),
('た', 'ta', 16), ('ち', 'chi', 17), ('つ', 'tsu', 18), ('て', 'te', 19), ('と', 'to', 20),
('な', 'na', 21), ('に', 'ni', 22), ('ぬ', 'nu', 23), ('ね', 'ne', 24), ('の', 'no', 25),
('は', 'ha', 26), ('ひ', 'hi', 27), ('ふ', 'fu', 28), ('へ', 'he', 29), ('ほ', 'ho', 30),
('ま', 'ma', 31), ('み', 'mi', 32), ('む', 'mu', 33), ('め', 'me', 34), ('も', 'mo', 35),
('や', 'ya', 36), ('ゆ', 'yu', 37), ('よ', 'yo', 38),
('ら', 'ra', 39), ('り', 'ri', 40), ('る', 'ru', 41), ('れ', 're', 42), ('ろ', 'ro', 43),
('わ', 'wa', 44), ('を', 'wo', 45), ('ん', 'n', 46)
ON CONFLICT (character) DO NOTHING;

-- Sample Katakana data
INSERT INTO katakana (character, romaji, position) VALUES
('ア', 'a', 1), ('イ', 'i', 2), ('ウ', 'u', 3), ('エ', 'e', 4), ('オ', 'o', 5),
('カ', 'ka', 6), ('キ', 'ki', 7), ('ク', 'ku', 8), ('ケ', 'ke', 9), ('コ', 'ko', 10),
('サ', 'sa', 11), ('シ', 'shi', 12), ('ス', 'su', 13), ('セ', 'se', 14), ('ソ', 'so', 15),
('タ', 'ta', 16), ('チ', 'chi', 17), ('ツ', 'tsu', 18), ('テ', 'te', 19), ('ト', 'to', 20),
('ナ', 'na', 21), ('ニ', 'ni', 22), ('ヌ', 'nu', 23), ('ネ', 'ne', 24), ('ノ', 'no', 25),
('ハ', 'ha', 26), ('ヒ', 'hi', 27), ('フ', 'fu', 28), ('ヘ', 'he', 29), ('ホ', 'ho', 30),
('マ', 'ma', 31), ('ミ', 'mi', 32), ('ム', 'mu', 33), ('メ', 'me', 34), ('モ', 'mo', 35),
('ヤ', 'ya', 36), ('ユ', 'yu', 37), ('ヨ', 'yo', 38),
('ラ', 'ra', 39), ('リ', 'ri', 40), ('ル', 'ru', 41), ('レ', 're', 42), ('ロ', 'ro', 43),
('ワ', 'wa', 44), ('ヲ', 'wo', 45), ('ン', 'n', 46)
ON CONFLICT (character) DO NOTHING;

-- Sample Bushu (Radicals) data
INSERT INTO bushu (radical, meaning, stroke_count) VALUES
('一', 'one', 1),
('丨', 'line', 1),
('亻', 'person', 2),
('氵', 'water', 3),
('扌', 'hand', 3),
('木', 'tree', 4),
('日', 'sun', 4),
('月', 'moon', 4),
('火', 'fire', 4),
('心', 'heart', 4)
ON CONFLICT (radical) DO NOTHING;

-- Sample Kanji data
INSERT INTO kanji (character, meaning, on_reading, kun_reading, stroke_count, jlpt, grade) VALUES
('日', 'sun, day', 'ニチ、ジツ', 'ひ、か', 4, 5, 1),
('月', 'moon, month', 'ゲツ、ガツ', 'つき', 4, 5, 1),
('火', 'fire', 'カ', 'ひ', 4, 5, 1),
('水', 'water', 'スイ', 'みず', 4, 5, 1),
('木', 'tree, wood', 'モク、ボク', 'き、こ', 4, 5, 1),
('金', 'gold, money', 'キン、コン', 'かね、かな', 8, 5, 1),
('土', 'earth, soil', 'ド、ト', 'つち', 3, 5, 1),
('人', 'person', 'ジン、ニン', 'ひと', 2, 5, 1),
('本', 'book, origin', 'ホン', 'もと', 5, 5, 1),
('学', 'study, learning', 'ガク', 'まな', 8, 5, 1)
ON CONFLICT (character) DO NOTHING;

-- Sample Vocabulary data
INSERT INTO vocabulary (word, reading, meaning, romaji, jlpt, part_of_speech, example, example_translation) VALUES
('こんにちは', 'こんにちは', 'hello, good afternoon', 'konnichiwa', 5, 'greeting', 'こんにちは、元気ですか。', 'Hello, how are you?'),
('ありがとう', 'ありがとう', 'thank you', 'arigatou', 5, 'expression', 'ありがとうございます。', 'Thank you very much.'),
('水', 'みず', 'water', 'mizu', 5, 'noun', '水を飲みます。', 'I drink water.'),
('本', 'ほん', 'book', 'hon', 5, 'noun', '本を読みます。', 'I read a book.'),
('学校', 'がっこう', 'school', 'gakkou', 5, 'noun', '学校に行きます。', 'I go to school.'),
('先生', 'せんせい', 'teacher', 'sensei', 5, 'noun', '先生は親切です。', 'The teacher is kind.'),
('食べる', 'たべる', 'to eat', 'taberu', 5, 'verb', 'ご飯を食べる。', 'I eat rice.'),
('飲む', 'のむ', 'to drink', 'nomu', 5, 'verb', 'お茶を飲む。', 'I drink tea.')
ON CONFLICT DO NOTHING;

-- Sample Grammar data
INSERT INTO grammar (title, explanation, structure, examples, jlpt, category) VALUES
('は (wa) - Topic Marker', 'は marks the topic of the sentence. It tells us what we are talking about.', '[Topic]は[Comment]', 'わたしは学生です。(I am a student.)\n東京は大きいです。(Tokyo is big.)', 5, 'particles'),
('です (desu) - To be', 'です is the polite form of the copula verb, similar to "is/am/are" in English.', '[Noun]です', 'これは本です。(This is a book.)\n彼は先生です。(He is a teacher.)', 5, 'copula'),
('を (wo) - Object Marker', 'を marks the direct object of an action verb.', '[Object]を[Verb]', '本を読みます。(I read a book.)\n水を飲みます。(I drink water.)', 5, 'particles'),
('に (ni) - Direction/Time', 'に indicates direction, destination, time, or purpose.', '[Destination]に[Verb]\n[Time]に[Verb]', '学校に行きます。(I go to school.)\n7時に起きます。(I wake up at 7 o''clock.)', 5, 'particles')
ON CONFLICT DO NOTHING;
