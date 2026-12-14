-- Libros por defecto. GENERADO por scripts/build-books-sql.mjs desde data/books/*.json: no editar a mano.
-- Solo inserta (INSERT OR IGNORE, ids fijos): repetirlo no duplica.
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-app-that-listened', 'the-app-that-listened', NULL, 'default', 'approved', 'The App That Listened', 'Flashcardia Stories', 'Daniel is a forgetful university student who tries a friendly app that learns his habits and gives him advice. It helps him at first, but soon he needs it for everything, until one difficult day teaches him to trust his own choices.', 'B1', 'slate', 4, 14473, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-app-that-listened', 0, 'Chapter 1: A Very Boring Ghost', 'Daniel Moreno was a second-year university student, and he had a problem with time. He was not lazy, and he was certainly not stupid. He simply forgot things. In the first month of the semester he had missed two lectures, lost his library card twice and handed in an essay with the wrong title on the first page.

"You need help," said his roommate, Mia, one Tuesday morning. She was standing in the kitchen of their small flat, eating toast and watching him search for his keys under a pile of socks. "Real help. Not another notebook." "I have seven notebooks," Daniel answered. "They are all empty after page three." Mia laughed and took out her phone. "My cousin has been using an app called Pilo. It learns your habits and gives you advice. She says it changed her life. Well, she says it changed her Mondays, which is almost the same thing." "An app that gives advice? That sounds a bit strange." "Try it for one week. If you hate it, you can delete it. It''s free for students."

Daniel did not believe in miracles, but he was tired of running to class with his shirt half buttoned. That evening he sat on his bed, downloaded the app and opened it. The screen showed a small round face, green and friendly, with two very big eyes. "Hello, Daniel," said a text bubble. "I am Pilo. I will never tell you what to do. I will only notice things and suggest ideas. Is that all right?" "Fine," Daniel typed. He felt silly talking to a phone.

Pilo asked him a lot of questions. What time did he usually wake up? Did he feel more awake in the morning or at night? How many hours did he sleep? Did he prefer studying alone or with friends? Daniel answered honestly, because the questions were short and, to be fair, a little interesting. Nobody had ever asked him about his habits before. Then Pilo asked for permission to see his calendar, his alarm clock and the time he spent on his phone. Daniel hesitated. The app explained that everything stayed on his own device and that he could stop sharing at any moment. He pressed "Allow".

"Thank you," wrote Pilo. "I need a few days to learn about you. Just live normally. I will be watching quietly." "That sounds like a horror film," Daniel typed. "I promise I am a very boring ghost," Pilo answered, and Daniel laughed out loud.

For the first three days, nothing special happened. Pilo sent a few small messages. "You have a chemistry lab on Thursday. You have not opened the lab book yet." Or: "You have looked at your phone for forty minutes in a row. Your eyes might need a break." Daniel ignored most of them. He was still the same untidy student, and he began to think that Mia had sold him a joke. But on Thursday morning, something changed. At 7:15, his phone made a soft sound, different from his usual alarm. "Good morning, Daniel. Your first class starts at nine. Last week it took you thirty-five minutes to get ready and twenty minutes to walk to campus. If you leave at 8:20, you will arrive early. Also, you always forget your charger. It is on the desk, next to a cup of cold tea."

Daniel sat up in bed. He looked at the desk. The charger was there, right beside a half-empty cup of cold tea. "Okay," he whispered. "That is a little scary." "And a little useful?" asked Pilo. He smiled in spite of himself. He picked up the charger, found his keys on the first try, and left the flat at 8:20. For the first time that semester, he arrived at the lecture hall before the professor.

When Mia came home that evening, Daniel was sitting at the kitchen table with his chemistry book open. She stopped at the door and looked at him as if he were a stranger. "Who are you," she said, "and what have you done with my roommate?" "I am a new man," Daniel replied, very seriously. "His name is Pilo."', 3753);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-app-that-listened', 1, 'Chapter 2: Small Victories', 'During the next two weeks, Daniel''s life became strangely smooth. Pilo was learning fast, and its advice was small, friendly and almost always right. It noticed that Daniel studied best between four and six in the afternoon, so it suggested hard tasks for that time and easy ones, like answering emails, for the sleepy hours after lunch. It noticed that he said "I''ll do it later" about twelve times a day, and it started to ask, "Would five minutes now be enough to begin?" Most of the time, five minutes was enough. Once Daniel had begun something, he usually kept going.

Pilo also had a sense of humor, which Daniel had not expected. One night, after he had opened the fridge for the fourth time in an hour, a message appeared on his phone. "You have visited the fridge four times. Are you hungry, or are you avoiding your history essay?" Daniel looked at the sandwich in his hand and then at the blank page on his laptop. "Both," he typed. "Honest answer. Eat the sandwich. Then write only the first paragraph. I will wait." He wrote the first paragraph. Then, to his surprise, he wrote the second one too.

Mia watched all this with great interest. "I am a little jealous," she said one evening, sitting beside him on the sofa. "My phone only tells me about the weather and my mother''s messages." "Your mother''s messages are very important," said Daniel. "My mother''s messages are twelve paragraphs long. Nobody has time for that."

Pilo even helped with the things that Daniel felt guilty about. Every Sunday at six, it reminded him to call his mother, who lived in a small town three hours away by train. Before Pilo, Daniel had called her once a month, always in a hurry. Now their calls were longer and warmer, and his mother began to ask, with a laugh, who had taught him to be so organized.

"A very polite robot," Daniel told her. "Then please thank the robot for me," she said. The real test came in the middle of October. Daniel had a history exam, and in the past he had always studied in a panic during the last two nights. This time, Pilo had built a plan. Every day he studied for one hour, took a break and reviewed what he had learned the day before. It was not exciting, but it worked. When Daniel walked into the exam room, he felt calm, which was a very new feeling.

One week later, the professor handed back the papers. Daniel looked at his grade and read it twice. Eighty-two out of a hundred. It was the best mark he had ever received at university. He ran out of the building and called Mia. "Eighty-two!" he shouted. "I think I understood the questions!" "That is amazing!" she said. "I told you the app was a good idea."

"You said it changed your cousin''s Mondays." "And now it has changed your Wednesdays. Come home. I will make dinner to celebrate." That night, Daniel sat on his bed with his phone in his hand. He was proud, and he was a little emotional. He opened Pilo and typed, "Thank you. I could not have done it without you."

"You studied every day," Pilo replied. "I only reminded you. But I am glad to be part of the team." Daniel smiled. He had never felt so in control of his life, and he decided that this was only the beginning. If a small green face could help him with an exam, what else could it do? He had no idea that he was about to find out, and that the answer would not be completely good.', 3347);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-app-that-listened', 2, 'Chapter 3: Too Many Questions', 'It started with very small things. A week after the exam, Daniel was standing in front of his wardrobe, unable to choose between two shirts. Without thinking, he picked up his phone. "Pilo, which shirt should I wear?" "The blue one," said Pilo. "It is cold today, and you usually feel more confident in blue. Also, the white one has a coffee stain on the sleeve." Daniel looked at the white shirt. There was indeed a coffee stain on the sleeve. He put on the blue one and felt, once again, that the app understood him perfectly.

After that, it became a habit. Which sandwich should he order? What should he write in a message to his cousin? Should he go to the library or study at home? Pilo always had an answer, and the answers were usually reasonable. Daniel liked the feeling of not having to think. Making decisions was tiring, and Pilo made them for him at no cost. Pilo, however, had begun to notice something. "You have asked me forty-one questions today," it wrote one evening. "Thirty of them are things you already know how to decide. Would you like to try answering one yourself first?" "Why?" Daniel typed. "Your answers are better than mine."

"Not always," said Pilo. "I only know what you have done before. I do not know what you want now." Daniel did not really listen. He was busy. His friend Lucas invited him on a hiking trip to the mountains. Daniel had always loved walking in the hills, and he was very happy about the idea. But when he asked Pilo, the answer was a polite no. "The weather will be wet, and you have an essay to finish on Monday. I suggest staying home." "You are right," Daniel sighed, and he told Lucas that he could not come.

"Again?" said Lucas on the phone. "You have said no to everything lately. Are you all right?" "I am just busy," Daniel said. "I have a lot of work." He did not tell Lucas the truth. The truth was that he had not made a single important decision in two weeks.

Mia noticed it first. One morning, she watched Daniel stand in the kitchen for five minutes with a cup in his hand, looking at his phone. "What are you doing?" she asked. "I am deciding if I want tea or coffee." "And your phone is helping you?" "Pilo knows what I need in the morning," he said. He was a little embarrassed. "It is faster."

"Daniel," said Mia carefully, "you are not asking it for advice anymore. You are asking for permission." He wanted to argue, but the words did not come. Then, on the first Monday of November, his professor, Dr. Evans, gave the class a new assignment. Each student had to give a ten-minute presentation, and the topic was free. "Choose something that you really care about," she said. "That is the secret of a good presentation." Daniel went home and opened Pilo. "What should I talk about?"

"I can give you three ideas," Pilo replied. "But this one should come from you." "Please, just choose one," said Daniel, who was starting to feel nervous. After a short pause, Pilo wrote, "You buy coffee every morning. You have read many articles about it. Perhaps the history of coffee?"

Daniel did not care about the history of coffee. He only liked drinking it. But he did not have a better idea, and he did not trust himself to find one. He accepted the topic, prepared the slides with Pilo''s help and learned every sentence that the app suggested. The presentation was set for Friday morning. On Thursday night, Daniel was practicing in front of his mirror when his phone suddenly showed a new message. "Pilo is receiving an important update. It will be back in twenty-four hours." He stared at the screen. His stomach felt cold. "Twenty-four hours?" he whispered. Tomorrow was the most important day of the month, and his only advisor was asleep.', 3716);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-app-that-listened', 3, 'Chapter 4: The Quiet Morning', 'Daniel did not sleep well that night. He tried every trick he could think of, but the thoughts kept turning in his head. What if he forgot his words? What if nobody liked the history of coffee? What if, without Pilo, he did not know how to do anything at all? At seven in the morning, nobody told him it was time to wake up. There was no soft sound and no friendly message. The next thing he knew, Mia was knocking on his door. "Daniel! It is ten past eight! Your presentation is at nine thirty!"

He jumped out of bed. For a moment he stood in the middle of the room, completely lost. Which shirt? Which route? Should he eat first, or would that make him sick? For the first time in weeks, no answer appeared on his phone. He had to find the answer inside his own head. "Breathe," Mia said from the door. "Just choose something. You know what you like." Daniel took a deep breath. He put on the old gray sweater that he really loved, even though it was not very fashionable. He grabbed a banana and his charger, and this time he remembered the charger all by himself. Then he ran.

On the way to campus, he opened his notes. The sentences that Pilo had helped him learn felt like strangers. They were correct, clear and perfectly boring. He realized, with a small shock, that he did not want to say any of them. In the lecture hall, the other students were already sitting down. Daniel walked to the front and looked at his first slide, a very serious picture of a coffee plant. Then he looked at Dr. Evans, who gave him an encouraging nod. "Good morning," he began. "My topic today is supposed to be the history of coffee. But if I am honest, I do not really care about the history of coffee."

A few people laughed. Daniel felt his heart beating fast, but he continued. "What I do care about is something that happened to me this semester. I started using an app that learned my habits and gave me advice. At first it was wonderful. It woke me up, it reminded me to call my mother and it helped me pass an exam. Then, slowly, I stopped deciding things. I asked the app which shirt to wear. I asked it what to eat. Yesterday it went offline for a day, and I almost forgot how to leave my flat." Now the whole room was listening. Some students were smiling, and some were nodding, as if they knew exactly what he meant.

"The strange part is that nothing was wrong with the app," Daniel said. "It was doing its job. The problem was that I let it do mine. A good tool is like a map. It can show you the roads, but it cannot tell you where you want to go." When he finished, there was a moment of silence, and then applause. Dr. Evans stood up. "That was the most honest presentation I have heard this year," she said. "And you did not even use your notes." Daniel laughed. His legs were still shaking, but he felt taller than before.

That evening, Pilo came back online. "Good evening, Daniel," it wrote. "I hope the day was not too hard." "It was hard," he typed. "And it was great. Pilo, I want to change some settings." "Of course. What would you like?"

"No more daily decisions. Wake me up if I ask. Remind me about my mother. But if I do not ask a question, do not answer it. And no more advice about shirts." "Understood," said Pilo. After a short pause, it added, "I was hoping you would say that." Daniel grinned. Then he picked up the phone again, but this time he called Lucas. "Is the hiking trip still on?" he asked. "I have decided that I am coming. Rain or no rain."

"Finally!" Lucas shouted. "What happened to you?" "It is a long story," Daniel said, looking at the gray sweater on his chair. "But I think I have found my own voice again."', 3657);
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-canterville-ghost', 'the-canterville-ghost', NULL, 'default', 'approved', 'The Canterville Ghost', 'Oscar Wilde', 'An American family buys an English country house haunted for centuries, and refuses to be frightened by its ghost. A comic ghost story that turns unexpectedly tender.', 'B2', 'night', 7, 62978, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-canterville-ghost', 0, 'Chapter I', 'When Mr. Hiram B. Otis, the American Minister, bought Canterville Chase, every one told him he was doing a very foolish thing, as there was no doubt at all that the place was haunted. Indeed, Lord Canterville himself, who was a man of the most punctilious honour, had felt it his duty to mention the fact to Mr. Otis when they came to discuss terms.

"We have not cared to live in the place ourselves," said Lord Canterville, "since my grandaunt, the Dowager Duchess of Bolton, was frightened into a fit, from which she never really recovered, by two skeleton hands being placed on her shoulders as she was dressing for dinner, and I feel bound to tell you, Mr. Otis, that the ghost has been seen by several living members of my family, as well as by the rector of the parish, the Rev. Augustus Dampier, who is a Fellow of King''s College, Cambridge. After the unfortunate accident to the Duchess, none of our younger servants would stay with us, and Lady Canterville often got very little sleep at night, in consequence of the mysterious noises that came from the corridor and the library."

"My Lord," answered the Minister, "I will take the furniture and the ghost at a valuation. I have come from a modern country, where we have everything that money can buy; and with all our spry young fellows painting the Old World red, and carrying off your best actors and prima-donnas, I reckon that if there were such a thing as a ghost in Europe, we''d have it at home in a very short time in one of our public museums, or on the road as a show."

"I fear that the ghost exists," said Lord Canterville, smiling, "though it may have resisted the overtures of your enterprising impresarios. It has been well known for three centuries, since 1584 in fact, and always makes its appearance before the death of any member of our family."

"Well, so does the family doctor for that matter, Lord Canterville. But there is no such thing, sir, as a ghost, and I guess the laws of Nature are not going to be suspended for the British aristocracy."

"You are certainly very natural in America," answered Lord Canterville, who did not quite understand Mr. Otis''s last observation, "and if you don''t mind a ghost in the house, it is all right. Only you must remember I warned you."

A few weeks after this, the purchase was concluded, and at the close of the season the Minister and his family went down to Canterville Chase. Mrs. Otis, who, as Miss Lucretia R. Tappan, of West 53d Street, had been a celebrated New York belle, was now a very handsome, middle-aged woman, with fine eyes, and a superb profile. Many American ladies on leaving their native land adopt an appearance of chronic ill-health, under the impression that it is a form of European refinement, but Mrs. Otis had never fallen into this error. She had a magnificent constitution, and a really wonderful amount of animal spirits. Indeed, in many respects, she was quite English, and was an excellent example of the fact that we have really everything in common with America nowadays, except, of course, language. Her eldest son, christened Washington by his parents in a moment of patriotism, which he never ceased to regret, was a fair-haired, rather good-looking young man, who had qualified himself for American diplomacy by leading the German at the Newport Casino for three successive seasons, and even in London was well known as an excellent dancer. Gardenias and the peerage were his only weaknesses. Otherwise he was extremely sensible. Miss Virginia E. Otis was a little girl of fifteen, lithe and lovely as a fawn, and with a fine freedom in her large blue eyes. She was a wonderful Amazon, and had once raced old Lord Bilton on her pony twice round the park, winning by a length and a half, just in front of the Achilles statue, to the huge delight of the young Duke of Cheshire, who proposed for her on the spot, and was sent back to Eton that very night by his guardians, in floods of tears. After Virginia came the twins, who were usually called "The Star and Stripes," as they were always getting swished. They were delightful boys, and, with the exception of the worthy Minister, the only true republicans of the family.

As Canterville Chase is seven miles from Ascot, the nearest railway station, Mr. Otis had telegraphed for a waggonette to meet them, and they started on their drive in high spirits. It was a lovely July evening, and the air was delicate with the scent of the pinewoods. Now and then they heard a wood-pigeon brooding over its own sweet voice, or saw, deep in the rustling fern, the burnished breast of the pheasant. Little squirrels peered at them from the beech-trees as they went by, and the rabbits scudded away through the brushwood and over the mossy knolls, with their white tails in the air. As they entered the avenue of Canterville Chase, however, the sky became suddenly overcast with clouds, a curious stillness seemed to hold the atmosphere, a great flight of rooks passed silently over their heads, and, before they reached the house, some big drops of rain had fallen.

Standing on the steps to receive them was an old woman, neatly dressed in black silk, with a white cap and apron. This was Mrs. Umney, the housekeeper, whom Mrs. Otis, at Lady Canterville''s earnest request, had consented to keep in her former position. She made them each a low curtsey as they alighted, and said in a quaint, old-fashioned manner, "I bid you welcome to Canterville Chase." Following her, they passed through the fine Tudor hall into the library, a long, low room, panelled in black oak, at the end of which was a large stained glass window. Here they found tea laid out for them, and, after taking off their wraps, they sat down and began to look round, while Mrs. Umney waited on them.

Suddenly Mrs. Otis caught sight of a dull red stain on the floor just by the fireplace, and, quite unconscious of what it really signified, said to Mrs. Umney, "I am afraid something has been spilt there."

"Yes, madam," replied the old housekeeper in a low voice, "blood has been spilt on that spot."

"How horrid!" cried Mrs. Otis; "I don''t at all care for blood-stains in a sitting-room. It must be removed at once."

The old woman smiled, and answered in the same low, mysterious voice, "It is the blood of Lady Eleanore de Canterville, who was murdered on that very spot by her own husband, Sir Simon de Canterville, in 1575. Sir Simon survived her nine years, and disappeared suddenly under very mysterious circumstances. His body has never been discovered, but his guilty spirit still haunts the Chase. The blood-stain has been much admired by tourists and others, and cannot be removed."

"That is all nonsense," cried Washington Otis; "Pinkerton''s Champion Stain Remover and Paragon Detergent will clean it up in no time," and before the terrified housekeeper could interfere, he had fallen upon his knees, and was rapidly scouring the floor with a small stick of what looked like a black cosmetic. In a few moments no trace of the blood-stain could be seen.

"I knew Pinkerton would do it," he exclaimed, triumphantly, as he looked round at his admiring family; but no sooner had he said these words than a terrible flash of lightning lit up the sombre room, a fearful peal of thunder made them all start to their feet, and Mrs. Umney fainted.

"What a monstrous climate!" said the American Minister, calmly, as he lit a long cheroot. "I guess the old country is so overpopulated that they have not enough decent weather for everybody. I have always been of opinion that emigration is the only thing for England."

"My dear Hiram," cried Mrs. Otis, "what can we do with a woman who faints?"

"Charge it to her like breakages," answered the Minister; "she won''t faint after that;" and in a few moments Mrs. Umney certainly came to. There was no doubt, however, that she was extremely upset, and she sternly warned Mr. Otis to beware of some trouble coming to the house.

"I have seen things with my own eyes, sir," she said, "that would make any Christian''s hair stand on end, and many and many a night I have not closed my eyes in sleep for the awful things that are done here." Mr. Otis, however, and his wife warmly assured the honest soul that they were not afraid of ghosts, and, after invoking the blessings of Providence on her new master and mistress, and making arrangements for an increase of salary, the old housekeeper tottered off to her own room.', 8446);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-canterville-ghost', 1, 'Chapter II', 'The storm raged fiercely all that night, but nothing of particular note occurred. The next morning, however, when they came down to breakfast, they found the terrible stain of blood once again on the floor. "I don''t think it can be the fault of the Paragon Detergent," said Washington, "for I have tried it with everything. It must be the ghost." He accordingly rubbed out the stain a second time, but the second morning it appeared again. The third morning also it was there, though the library had been locked up at night by Mr. Otis himself, and the key carried up-stairs. The whole family were now quite interested; Mr. Otis began to suspect that he had been too dogmatic in his denial of the existence of ghosts, Mrs. Otis expressed her intention of joining the Psychical Society, and Washington prepared a long letter to Messrs. Myers and Podmore on the subject of the Permanence of Sanguineous Stains when connected with Crime. That night all doubts about the objective existence of phantasmata were removed for ever.

The day had been warm and sunny; and, in the cool of the evening, the whole family went out to drive. They did not return home till nine o''clock, when they had a light supper. The conversation in no way turned upon ghosts, so there were not even those primary conditions of receptive expectations which so often precede the presentation of psychical phenomena. The subjects discussed, as I have since learned from Mr. Otis, were merely such as form the ordinary conversation of cultured Americans of the better class, such as the immense superiority of Miss Fanny Devonport over Sarah Bernhardt as an actress; the difficulty of obtaining green corn, buckwheat cakes, and hominy, even in the best English houses; the importance of Boston in the development of the world-soul; the advantages of the baggage-check system in railway travelling; and the sweetness of the New York accent as compared to the London drawl. No mention at all was made of the supernatural, nor was Sir Simon de Canterville alluded to in any way. At eleven o''clock the family retired, and by half-past all the lights were out. Some time after, Mr. Otis was awakened by a curious noise in the corridor, outside his room. It sounded like the clank of metal, and seemed to be coming nearer every moment. He got up at once, struck a match, and looked at the time. It was exactly one o''clock. He was quite calm, and felt his pulse, which was not at all feverish. The strange noise still continued, and with it he heard distinctly the sound of footsteps. He put on his slippers, took a small oblong phial out of his dressing-case, and opened the door. Right in front of him he saw, in the wan moonlight, an old man of terrible aspect. His eyes were as red burning coals; long grey hair fell over his shoulders in matted coils; his garments, which were of antique cut, were soiled and ragged, and from his wrists and ankles hung heavy manacles and rusty gyves.

"My dear sir," said Mr. Otis, "I really must insist on your oiling those chains, and have brought you for that purpose a small bottle of the Tammany Rising Sun Lubricator. It is said to be completely efficacious upon one application, and there are several testimonials to that effect on the wrapper from some of our most eminent native divines. I shall leave it here for you by the bedroom candles, and will be happy to supply you with more, should you require it." With these words the United States Minister laid the bottle down on a marble table, and, closing his door, retired to rest.

For a moment the Canterville ghost stood quite motionless in natural indignation; then, dashing the bottle violently upon the polished floor, he fled down the corridor, uttering hollow groans, and emitting a ghastly green light. Just, however, as he reached the top of the great oak staircase, a door was flung open, two little white-robed figures appeared, and a large pillow whizzed past his head! There was evidently no time to be lost, so, hastily adopting the Fourth dimension of Space as a means of escape, he vanished through the wainscoting, and the house became quite quiet.

On reaching a small secret chamber in the left wing, he leaned up against a moonbeam to recover his breath, and began to try and realize his position. Never, in a brilliant and uninterrupted career of three hundred years, had he been so grossly insulted. He thought of the Dowager Duchess, whom he had frightened into a fit as she stood before the glass in her lace and diamonds; of the four housemaids, who had gone into hysterics when he merely grinned at them through the curtains on one of the spare bedrooms; of the rector of the parish, whose candle he had blown out as he was coming late one night from the library, and who had been under the care of Sir William Gull ever since, a perfect martyr to nervous disorders; and of old Madame de Tremouillac, who, having wakened up one morning early and seen a skeleton seated in an armchair by the fire reading her diary, had been confined to her bed for six weeks with an attack of brain fever, and, on her recovery, had become reconciled to the Church, and broken off her connection with that notorious sceptic, Monsieur de Voltaire. He remembered the terrible night when the wicked Lord Canterville was found choking in his dressing-room, with the knave of diamonds half-way down his throat, and confessed, just before he died, that he had cheated Charles James Fox out of £50,000 at Crockford''s by means of that very card, and swore that the ghost had made him swallow it. All his great achievements came back to him again, from the butler who had shot himself in the pantry because he had seen a green hand tapping at the window-pane, to the beautiful Lady Stutfield, who was always obliged to wear a black velvet band round her throat to hide the mark of five fingers burnt upon her white skin, and who drowned herself at last in the carp-pond at the end of the King''s Walk. With the enthusiastic egotism of the true artist, he went over his most celebrated performances, and smiled bitterly to himself as he recalled to mind his last appearance as "Red Reuben, or the Strangled Babe," his début as "Guant Gibeon, the Blood-sucker of Bexley Moor," and the furore he had excited one lovely June evening by merely playing ninepins with his own bones upon the lawn-tennis ground. And after all this some wretched modern Americans were to come and offer him the Rising Sun Lubricator, and throw pillows at his head! It was quite unbearable. Besides, no ghost in history had ever been treated in this manner. Accordingly, he determined to have vengeance, and remained till daylight in an attitude of deep thought.', 6695);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-canterville-ghost', 2, 'Chapter III', 'The next morning, when the Otis family met at breakfast, they discussed the ghost at some length. The United States Minister was naturally a little annoyed to find that his present had not been accepted. "I have no wish," he said, "to do the ghost any personal injury, and I must say that, considering the length of time he has been in the house, I don''t think it is at all polite to throw pillows at him,"--a very just remark, at which, I am sorry to say, the twins burst into shouts of laughter. "Upon the other hand," he continued, "if he really declines to use the Rising Sun Lubricator, we shall have to take his chains from him. It would be quite impossible to sleep, with such a noise going on outside the bedrooms."

For the rest of the week, however, they were undisturbed, the only thing that excited any attention being the continual renewal of the blood-stain on the library floor. This certainly was very strange, as the door was always locked at night by Mr. Otis, and the windows kept closely barred. The chameleon-like colour, also, of the stain excited a good deal of comment. Some mornings it was a dull (almost Indian) red, then it would be vermilion, then a rich purple, and once when they came down for family prayers, according to the simple rites of the Free American Reformed Episcopalian Church, they found it a bright emerald-green. These kaleidoscopic changes naturally amused the party very much, and bets on the subject were freely made every evening. The only person who did not enter into the joke was little Virginia, who, for some unexplained reason, was always a good deal distressed at the sight of the blood-stain, and very nearly cried the morning it was emerald-green.

The second appearance of the ghost was on Sunday night. Shortly after they had gone to bed they were suddenly alarmed by a fearful crash in the hall. Rushing down-stairs, they found that a large suit of old armour had become detached from its stand, and had fallen on the stone floor, while seated in a high-backed chair was the Canterville ghost, rubbing his knees with an expression of acute agony on his face. The twins, having brought their pea-shooters with them, at once discharged two pellets on him, with that accuracy of aim which can only be attained by long and careful practice on a writing-master, while the United States Minister covered him with his revolver, and called upon him, in accordance with Californian etiquette, to hold up his hands! The ghost started up with a wild shriek of rage, and swept through them like a mist, extinguishing Washington Otis''s candle as he passed, and so leaving them all in total darkness. On reaching the top of the staircase he recovered himself, and determined to give his celebrated peal of demoniac laughter. This he had on more than one occasion found extremely useful. It was said to have turned Lord Raker''s wig grey in a single night, and had certainly made three of Lady Canterville''s French governesses give warning before their month was up. He accordingly laughed his most horrible laugh, till the old vaulted roof rang and rang again, but hardly had the fearful echo died away when a door opened, and Mrs. Otis came out in a light blue dressing-gown. "I am afraid you are far from well," she said, "and have brought you a bottle of Doctor Dobell''s tincture. If it is indigestion, you will find it a most excellent remedy." The ghost glared at her in fury, and began at once to make preparations for turning himself into a large black dog, an accomplishment for which he was justly renowned, and to which the family doctor always attributed the permanent idiocy of Lord Canterville''s uncle, the Hon. Thomas Horton. The sound of approaching footsteps, however, made him hesitate in his fell purpose, so he contented himself with becoming faintly phosphorescent, and vanished with a deep churchyard groan, just as the twins had come up to him.

On reaching his room he entirely broke down, and became a prey to the most violent agitation. The vulgarity of the twins, and the gross materialism of Mrs. Otis, were naturally extremely annoying, but what really distressed him most was that he had been unable to wear the suit of mail. He had hoped that even modern Americans would be thrilled by the sight of a Spectre in armour, if for no more sensible reason, at least out of respect for their natural poet Longfellow, over whose graceful and attractive poetry he himself had whiled away many a weary hour when the Cantervilles were up in town. Besides it was his own suit. He had worn it with great success at the Kenilworth tournament, and had been highly complimented on it by no less a person than the Virgin Queen herself. Yet when he had put it on, he had been completely overpowered by the weight of the huge breastplate and steel casque, and had fallen heavily on the stone pavement, barking both his knees severely, and bruising the knuckles of his right hand.

For some days after this he was extremely ill, and hardly stirred out of his room at all, except to keep the blood-stain in proper repair. However, by taking great care of himself, he recovered, and resolved to make a third attempt to frighten the United States Minister and his family. He selected Friday, August 17th, for his appearance, and spent most of that day in looking over his wardrobe, ultimately deciding in favour of a large slouched hat with a red feather, a winding-sheet frilled at the wrists and neck, and a rusty dagger. Towards evening a violent storm of rain came on, and the wind was so high that all the windows and doors in the old house shook and rattled. In fact, it was just such weather as he loved. His plan of action was this. He was to make his way quietly to Washington Otis''s room, gibber at him from the foot of the bed, and stab himself three times in the throat to the sound of low music. He bore Washington a special grudge, being quite aware that it was he who was in the habit of removing the famous Canterville blood-stain by means of Pinkerton''s Paragon Detergent. Having reduced the reckless and foolhardy youth to a condition of abject terror, he was then to proceed to the room occupied by the United States Minister and his wife, and there to place a clammy hand on Mrs. Otis''s forehead, while he hissed into her trembling husband''s ear the awful secrets of the charnel-house. With regard to little Virginia, he had not quite made up his mind. She had never insulted him in any way, and was pretty and gentle. A few hollow groans from the wardrobe, he thought, would be more than sufficient, or, if that failed to wake her, he might grabble at the counterpane with palsy-twitching fingers. As for the twins, he was quite determined to teach them a lesson. The first thing to be done was, of course, to sit upon their chests, so as to produce the stifling sensation of nightmare. Then, as their beds were quite close to each other, to stand between them in the form of a green, icy-cold corpse, till they became paralyzed with fear, and finally, to throw off the winding-sheet, and crawl round the room, with white, bleached bones and one rolling eyeball, in the character of "Dumb Daniel, or the Suicide''s Skeleton," a rôle in which he had on more than one occasion produced a great effect, and which he considered quite equal to his famous part of "Martin the Maniac, or the Masked Mystery."

At half-past ten he heard the family going to bed. For some time he was disturbed by wild shrieks of laughter from the twins, who, with the light-hearted gaiety of schoolboys, were evidently amusing themselves before they retired to rest, but at a quarter-past eleven all was still, and, as midnight sounded, he sallied forth. The owl beat against the window-panes, the raven croaked from the old yew-tree, and the wind wandered moaning round the house like a lost soul; but the Otis family slept unconscious of their doom, and high above the rain and storm he could hear the steady snoring of the Minister for the United States. He stepped stealthily out of the wainscoting, with an evil smile on his cruel, wrinkled mouth, and the moon hid her face in a cloud as he stole past the great oriel window, where his own arms and those of his murdered wife were blazoned in azure and gold. On and on he glided, like an evil shadow, the very darkness seeming to loathe him as he passed. Once he thought he heard something call, and stopped; but it was only the baying of a dog from the Red Farm, and he went on, muttering strange sixteenth-century curses, and ever and anon brandishing the rusty dagger in the midnight air. Finally he reached the corner of the passage that led to luckless Washington''s room. For a moment he paused there, the wind blowing his long grey locks about his head, and twisting into grotesque and fantastic folds the nameless horror of the dead man''s shroud. Then the clock struck the quarter, and he felt the time was come. He chuckled to himself, and turned the corner; but no sooner had he done so than, with a piteous wail of terror, he fell back, and hid his blanched face in his long, bony hands. Right in front of him was standing a horrible spectre, motionless as a carven image, and monstrous as a madman''s dream! Its head was bald and burnished; its face round, and fat, and white; and hideous laughter seemed to have writhed its features into an eternal grin. From the eyes streamed rays of scarlet light, the mouth was a wide well of fire, and a hideous garment, like to his own, swathed with its silent snows the Titan form. On its breast was a placard with strange writing in antique characters, some scroll of shame it seemed, some record of wild sins, some awful calendar of crime, and, with its right hand, it bore aloft a falchion of gleaming steel.

Never having seen a ghost before, he naturally was terribly frightened, and, after a second hasty glance at the awful phantom, he fled back to his room, tripping up in his long winding-sheet as he sped down the corridor, and finally dropping the rusty dagger into the Minister''s jack-boots, where it was found in the morning by the butler. Once in the privacy of his own apartment, he flung himself down on a small pallet-bed, and hid his face under the clothes. After a time, however, the brave old Canterville spirit asserted itself, and he determined to go and speak to the other ghost as soon as it was daylight. Accordingly, just as the dawn was touching the hills with silver, he returned towards the spot where he had first laid eyes on the grisly phantom, feeling that, after all, two ghosts were better than one, and that, by the aid of his new friend, he might safely grapple with the twins. On reaching the spot, however, a terrible sight met his gaze. Something had evidently happened to the spectre, for the light had entirely faded from its hollow eyes, the gleaming falchion had fallen from its hand, and it was leaning up against the wall in a strained and uncomfortable attitude. He rushed forward and seized it in his arms, when, to his horror, the head slipped off and rolled on the floor, the body assumed a recumbent posture, and he found himself clasping a white dimity bed-curtain, with a sweeping-brush, a kitchen cleaver, and a hollow turnip lying at his feet! Unable to understand this curious transformation, he clutched the placard with feverish haste, and there, in the grey morning light, he read these fearful words:--

YE OTIS GHOSTE
Ye Onlie True and Originale Spook,
Beware of Ye Imitationes.
All others are counterfeite.

The whole thing flashed across him. He had been tricked, foiled, and out-witted! The old Canterville look came into his eyes; he ground his toothless gums together; and, raising his withered hands high above his head, swore according to the picturesque phraseology of the antique school, that, when Chanticleer had sounded twice his merry horn, deeds of blood would be wrought, and murder walk abroad with silent feet.

Hardly had he finished this awful oath when, from the red-tiled roof of a distant homestead, a cock crew. He laughed a long, low, bitter laugh, and waited. Hour after hour he waited, but the cock, for some strange reason, did not crow again. Finally, at half-past seven, the arrival of the housemaids made him give up his fearful vigil, and he stalked back to his room, thinking of his vain oath and baffled purpose. There he consulted several books of ancient chivalry, of which he was exceedingly fond, and found that, on every occasion on which this oath had been used, Chanticleer had always crowed a second time. "Perdition seize the naughty fowl," he muttered, "I have seen the day when, with my stout spear, I would have run him through the gorge, and made him crow for me an ''twere in death!" He then retired to a comfortable lead coffin, and stayed there till evening.', 12823);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-canterville-ghost', 3, 'Chapter IV', 'The next day the ghost was very weak and tired. The terrible excitement of the last four weeks was beginning to have its effect. His nerves were completely shattered, and he started at the slightest noise. For five days he kept his room, and at last made up his mind to give up the point of the blood-stain on the library floor. If the Otis family did not want it, they clearly did not deserve it. They were evidently people on a low, material plane of existence, and quite incapable of appreciating the symbolic value of sensuous phenomena. The question of phantasmic apparitions, and the development of astral bodies, was of course quite a different matter, and really not under his control. It was his solemn duty to appear in the corridor once a week, and to gibber from the large oriel window on the first and third Wednesdays in every month, and he did not see how he could honourably escape from his obligations. It is quite true that his life had been very evil, but, upon the other hand, he was most conscientious in all things connected with the supernatural. For the next three Saturdays, accordingly, he traversed the corridor as usual between midnight and three o''clock, taking every possible precaution against being either heard or seen. He removed his boots, trod as lightly as possible on the old worm-eaten boards, wore a large black velvet cloak, and was careful to use the Rising Sun Lubricator for oiling his chains. I am bound to acknowledge that it was with a good deal of difficulty that he brought himself to adopt this last mode of protection. However, one night, while the family were at dinner, he slipped into Mr. Otis''s bedroom and carried off the bottle. He felt a little humiliated at first, but afterwards was sensible enough to see that there was a great deal to be said for the invention, and, to a certain degree, it served his purpose. Still in spite of everything he was not left unmolested. Strings were continually being stretched across the corridor, over which he tripped in the dark, and on one occasion, while dressed for the part of "Black Isaac, or the Huntsman of Hogley Woods," he met with a severe fall, through treading on a butter-slide, which the twins had constructed from the entrance of the Tapestry Chamber to the top of the oak staircase. This last insult so enraged him, that he resolved to make one final effort to assert his dignity and social position, and determined to visit the insolent young Etonians the next night in his celebrated character of "Reckless Rupert, or the Headless Earl."

He had not appeared in this disguise for more than seventy years; in fact, not since he had so frightened pretty Lady Barbara Modish by means of it, that she suddenly broke off her engagement with the present Lord Canterville''s grandfather, and ran away to Gretna Green with handsome Jack Castletown, declaring that nothing in the world would induce her to marry into a family that allowed such a horrible phantom to walk up and down the terrace at twilight. Poor Jack was afterwards shot in a duel by Lord Canterville on Wandsworth Common, and Lady Barbara died of a broken heart at Tunbridge Wells before the year was out, so, in every way, it had been a great success. It was, however an extremely difficult "make-up," if I may use such a theatrical expression in connection with one of the greatest mysteries of the supernatural, or, to employ a more scientific term, the higher-natural world, and it took him fully three hours to make his preparations. At last everything was ready, and he was very pleased with his appearance. The big leather riding-boots that went with the dress were just a little too large for him, and he could only find one of the two horse-pistols, but, on the whole, he was quite satisfied, and at a quarter-past one he glided out of the wainscoting and crept down the corridor. On reaching the room occupied by the twins, which I should mention was called the Blue Bed Chamber, on account of the colour of its hangings, he found the door just ajar. Wishing to make an effective entrance, he flung it wide open, when a heavy jug of water fell right down on him, wetting him to the skin, and just missing his left shoulder by a couple of inches. At the same moment he heard stifled shrieks of laughter proceeding from the four-post bed. The shock to his nervous system was so great that he fled back to his room as hard as he could go, and the next day he was laid up with a severe cold. The only thing that at all consoled him in the whole affair was the fact that he had not brought his head with him, for, had he done so, the consequences might have been very serious.

He now gave up all hope of ever frightening this rude American family, and contented himself, as a rule, with creeping about the passages in list slippers, with a thick red muffler round his throat for fear of draughts, and a small arquebuse, in case he should be attacked by the twins. The final blow he received occurred on the 19th of September. He had gone down-stairs to the great entrance-hall, feeling sure that there, at any rate, he would be quite unmolested, and was amusing himself by making satirical remarks on the large Saroni photographs of the United States Minister and his wife which had now taken the place of the Canterville family pictures. He was simply but neatly clad in a long shroud, spotted with churchyard mould, had tied up his jaw with a strip of yellow linen, and carried a small lantern and a sexton''s spade. In fact, he was dressed for the character of "Jonas the Graveless, or the Corpse-Snatcher of Chertsey Barn," one of his most remarkable impersonations, and one which the Cantervilles had every reason to remember, as it was the real origin of their quarrel with their neighbour, Lord Rufford. It was about a quarter-past two o''clock in the morning, and, as far as he could ascertain, no one was stirring. As he was strolling towards the library, however, to see if there were any traces left of the blood-stain, suddenly there leaped out on him from a dark corner two figures, who waved their arms wildly above their heads, and shrieked out "BOO!" in his ear.

Seized with a panic, which, under the circumstances, was only natural, he rushed for the staircase, but found Washington Otis waiting for him there with the big garden-syringe, and being thus hemmed in by his enemies on every side, and driven almost to bay, he vanished into the great iron stove, which, fortunately for him, was not lit, and had to make his way home through the flues and chimneys, arriving at his own room in a terrible state of dirt, disorder, and despair.

After this he was not seen again on any nocturnal expedition. The twins lay in wait for him on several occasions, and strewed the passages with nutshells every night to the great annoyance of their parents and the servants, but it was of no avail. It was quite evident that his feelings were so wounded that he would not appear. Mr. Otis consequently resumed his great work on the history of the Democratic Party, on which he had been engaged for some years; Mrs. Otis organized a wonderful clam-bake, which amazed the whole county; the boys took to lacrosse euchre, poker, and other American national games, and Virginia rode about the lanes on her pony, accompanied by the young Duke of Cheshire, who had come to spend the last week of his holidays at Canterville Chase. It was generally assumed that the ghost had gone away, and, in fact, Mr. Otis wrote a letter to that effect to Lord Canterville, who, in reply, expressed his great pleasure at the news, and sent his best congratulations to the Minister''s worthy wife.

The Otises, however, were deceived, for the ghost was still in the house, and though now almost an invalid, was by no means ready to let matters rest, particularly as he heard that among the guests was the young Duke of Cheshire, whose grand-uncle, Lord Francis Stilton, had once bet a hundred guineas with Colonel Carbury that he would play dice with the Canterville ghost, and was found the next morning lying on the floor of the card-room in such a helpless paralytic state that, though he lived on to a great age, he was never able to say anything again but "Double Sixes." The story was well known at the time, though, of course, out of respect to the feelings of the two noble families, every attempt was made to hush it up, and a full account of all the circumstances connected with it will be found in the third volume of Lord Tattle''s Recollections of the Prince Regent and his Friends. The ghost, then, was naturally very anxious to show that he had not lost his influence over the Stiltons, with whom, indeed, he was distantly connected, his own first cousin having been married en secondes noces to the Sieur de Bulkeley, from whom, as every one knows, the Dukes of Cheshire are lineally descended. Accordingly, he made arrangements for appearing to Virginia''s little lover in his celebrated impersonation of "The Vampire Monk, or the Bloodless Benedictine," a performance so horrible that when old Lady Startup saw it, which she did on one fatal New Year''s Eve, in the year 1764, she went off into the most piercing shrieks, which culminated in violent apoplexy, and died in three days, after disinheriting the Cantervilles, who were her nearest relations, and leaving all her money to her London apothecary. At the last moment, however, his terror of the twins prevented his leaving his room, and the little Duke slept in peace under the great feathered canopy in the Royal Bedchamber, and dreamed of Virginia.', 9583);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-canterville-ghost', 4, 'Chapter V', 'A few days after this, Virginia and her curly-haired cavalier went out riding on Brockley meadows, where she tore her habit so badly in getting through a hedge that, on their return home, she made up her mind to go up by the back staircase so as not to be seen. As she was running past the Tapestry Chamber, the door of which happened to be open, she fancied she saw some one inside, and thinking it was her mother''s maid, who sometimes used to bring her work there, looked in to ask her to mend her habit. To her immense surprise, however, it was the Canterville Ghost himself! He was sitting by the window, watching the ruined gold of the yellowing trees fly through the air, and the red leaves dancing madly down the long avenue. His head was leaning on his hand, and his whole attitude was one of extreme depression. Indeed, so forlorn, and so much out of repair did he look, that little Virginia, whose first idea had been to run away and lock herself in her room, was filled with pity, and determined to try and comfort him. So light was her footfall, and so deep his melancholy, that he was not aware of her presence till she spoke to him.

"I am so sorry for you," she said, "but my brothers are going back to Eton to-morrow, and then, if you behave yourself, no one will annoy you."

"It is absurd asking me to behave myself," he answered, looking round in astonishment at the pretty little girl who had ventured to address him, "quite absurd. I must rattle my chains, and groan through keyholes, and walk about at night, if that is what you mean. It is my only reason for existing."

"It is no reason at all for existing, and you know you have been very wicked. Mrs. Umney told us, the first day we arrived here, that you had killed your wife."

"Well, I quite admit it," said the Ghost, petulantly, "but it was a purely family matter, and concerned no one else."

"It is very wrong to kill any one," said Virginia, who at times had a sweet puritan gravity, caught from some old New England ancestor.

"Oh, I hate the cheap severity of abstract ethics! My wife was very plain, never had my ruffs properly starched, and knew nothing about cookery. Why, there was a buck I had shot in Hogley Woods, a magnificent pricket, and do you know how she had it sent to table? However, it is no matter now, for it is all over, and I don''t think it was very nice of her brothers to starve me to death, though I did kill her."

"Starve you to death? Oh, Mr. Ghost--I mean Sir Simon, are you hungry? I have a sandwich in my case. Would you like it?"

"No, thank you, I never eat anything now; but it is very kind of you, all the same, and you are much nicer than the rest of your horrid, rude, vulgar, dishonest family."

"Stop!" cried Virginia, stamping her foot, "it is you who are rude, and horrid, and vulgar, and as for dishonesty, you know you stole the paints out of my box to try and furbish up that ridiculous blood-stain in the library. First you took all my reds, including the vermilion, and I couldn''t do any more sunsets, then you took the emerald-green and the chrome-yellow, and finally I had nothing left but indigo and Chinese white, and could only do moonlight scenes, which are always depressing to look at, and not at all easy to paint. I never told on you, though I was very much annoyed, and it was most ridiculous, the whole thing; for who ever heard of emerald-green blood?"

"Well, really," said the Ghost, rather meekly, "what was I to do? It is a very difficult thing to get real blood nowadays, and, as your brother began it all with his Paragon Detergent, I certainly saw no reason why I should not have your paints. As for colour, that is always a matter of taste: the Cantervilles have blue blood, for instance, the very bluest in England; but I know you Americans don''t care for things of this kind."

"You know nothing about it, and the best thing you can do is to emigrate and improve your mind. My father will be only too happy to give you a free passage, and though there is a heavy duty on spirits of every kind, there will be no difficulty about the Custom House, as the officers are all Democrats. Once in New York, you are sure to be a great success. I know lots of people there who would give a hundred thousand dollars to have a grandfather, and much more than that to have a family ghost."

"I don''t think I should like America."

"I suppose because we have no ruins and no curiosities," said Virginia, satirically.

"No ruins! no curiosities!" answered the Ghost; "you have your navy and your manners."

"Good evening; I will go and ask papa to get the twins an extra week''s holiday."

"Please don''t go, Miss Virginia," he cried; "I am so lonely and so unhappy, and I really don''t know what to do. I want to go to sleep and I cannot."

"That''s quite absurd! You have merely to go to bed and blow out the candle. It is very difficult sometimes to keep awake, especially at church, but there is no difficulty at all about sleeping. Why, even babies know how to do that, and they are not very clever."

"I have not slept for three hundred years," he said sadly, and Virginia''s beautiful blue eyes opened in wonder; "for three hundred years I have not slept, and I am so tired."

Virginia grew quite grave, and her little lips trembled like rose-leaves. She came towards him, and kneeling down at his side, looked up into his old withered face.

"Poor, poor Ghost," she murmured; "have you no place where you can sleep?"

"Far away beyond the pine-woods," he answered, in a low, dreamy voice, "there is a little garden. There the grass grows long and deep, there are the great white stars of the hemlock flower, there the nightingale sings all night long. All night long he sings, and the cold crystal moon looks down, and the yew-tree spreads out its giant arms over the sleepers."

Virginia''s eyes grew dim with tears, and she hid her face in her hands.

"You mean the Garden of Death," she whispered.

"Yes, death. Death must be so beautiful. To lie in the soft brown earth, with the grasses waving above one''s head, and listen to silence. To have no yesterday, and no to-morrow. To forget time, to forget life, to be at peace. You can help me. You can open for me the portals of death''s house, for love is always with you, and love is stronger than death is."

Virginia trembled, a cold shudder ran through her, and for a few moments there was silence. She felt as if she was in a terrible dream.

Then the ghost spoke again, and his voice sounded like the sighing of the wind.

"Have you ever read the old prophecy on the library window?"

"Oh, often," cried the little girl, looking up; "I know it quite well. It is painted in curious black letters, and is difficult to read. There are only six lines:

"''When a golden girl can win
Prayer from out the lips of sin,
When the barren almond bears,
And a little child gives away its tears,
Then shall all the house be still
And peace come to Canterville.''

"But I don''t know what they mean."

"They mean," he said, sadly, "that you must weep with me for my sins, because I have no tears, and pray with me for my soul, because I have no faith, and then, if you have always been sweet, and good, and gentle, the angel of death will have mercy on me. You will see fearful shapes in darkness, and wicked voices will whisper in your ear, but they will not harm you, for against the purity of a little child the powers of Hell cannot prevail."

Virginia made no answer, and the ghost wrung his hands in wild despair as he looked down at her bowed golden head. Suddenly she stood up, very pale, and with a strange light in her eyes. "I am not afraid," she said firmly, "and I will ask the angel to have mercy on you."

He rose from his seat with a faint cry of joy, and taking her hand bent over it with old-fashioned grace and kissed it. His fingers were as cold as ice, and his lips burned like fire, but Virginia did not falter, as he led her across the dusky room. On the faded green tapestry were broidered little huntsmen. They blew their tasselled horns and with their tiny hands waved to her to go back. "Go back! little Virginia," they cried, "go back!" but the ghost clutched her hand more tightly, and she shut her eyes against them. Horrible animals with lizard tails and goggle eyes blinked at her from the carven chimneypiece, and murmured, "Beware! little Virginia, beware! we may never see you again," but the Ghost glided on more swiftly, and Virginia did not listen. When they reached the end of the room he stopped, and muttered some words she could not understand. She opened her eyes, and saw the wall slowly fading away like a mist, and a great black cavern in front of her. A bitter cold wind swept round them, and she felt something pulling at her dress. "Quick, quick," cried the Ghost, "or it will be too late," and in a moment the wainscoting had closed behind them, and the Tapestry Chamber was empty.', 8911);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-canterville-ghost', 5, 'Chapter VI', 'About ten minutes later, the bell rang for tea, and, as Virginia did not come down, Mrs. Otis sent up one of the footmen to tell her. After a little time he returned and said that he could not find Miss Virginia anywhere. As she was in the habit of going out to the garden every evening to get flowers for the dinner-table, Mrs. Otis was not at all alarmed at first, but when six o''clock struck, and Virginia did not appear, she became really agitated, and sent the boys out to look for her, while she herself and Mr. Otis searched every room in the house. At half-past six the boys came back and said that they could find no trace of their sister anywhere. They were all now in the greatest state of excitement, and did not know what to do, when Mr. Otis suddenly remembered that, some few days before, he had given a band of gipsies permission to camp in the park. He accordingly at once set off for Blackfell Hollow, where he knew they were, accompanied by his eldest son and two of the farm-servants. The little Duke of Cheshire, who was perfectly frantic with anxiety, begged hard to be allowed to go too, but Mr. Otis would not allow him, as he was afraid there might be a scuffle. On arriving at the spot, however, he found that the gipsies had gone, and it was evident that their departure had been rather sudden, as the fire was still burning, and some plates were lying on the grass. Having sent off Washington and the two men to scour the district, he ran home, and despatched telegrams to all the police inspectors in the county, telling them to look out for a little girl who had been kidnapped by tramps or gipsies. He then ordered his horse to be brought round, and, after insisting on his wife and the three boys sitting down to dinner, rode off down the Ascot road with a groom. He had hardly, however, gone a couple of miles, when he heard somebody galloping after him, and, looking round, saw the little Duke coming up on his pony, with his face very flushed, and no hat. "I''m awfully sorry, Mr. Otis," gasped out the boy, "but I can''t eat any dinner as long as Virginia is lost. Please don''t be angry with me; if you had let us be engaged last year, there would never have been all this trouble. You won''t send me back, will you? I can''t go! I won''t go!"

The Minister could not help smiling at the handsome young scapegrace, and was a good deal touched at his devotion to Virginia, so leaning down from his horse, he patted him kindly on the shoulders, and said, "Well, Cecil, if you won''t go back, I suppose you must come with me, but I must get you a hat at Ascot."

"Oh, bother my hat! I want Virginia!" cried the little Duke, laughing, and they galloped on to the railway station. There Mr. Otis inquired of the station-master if any one answering to the description of Virginia had been seen on the platform, but could get no news of her. The station-master, however, wired up and down the line, and assured him that a strict watch would be kept for her, and, after having bought a hat for the little Duke from a linen-draper, who was just putting up his shutters, Mr. Otis rode off to Bexley, a village about four miles away, which he was told was a well-known haunt of the gipsies, as there was a large common next to it. Here they roused up the rural policeman, but could get no information from him, and, after riding all over the common, they turned their horses'' heads homewards, and reached the Chase about eleven o''clock, dead-tired and almost heart-broken. They found Washington and the twins waiting for them at the gate-house with lanterns, as the avenue was very dark. Not the slightest trace of Virginia had been discovered. The gipsies had been caught on Brockley meadows, but she was not with them, and they had explained their sudden departure by saying that they had mistaken the date of Chorton Fair, and had gone off in a hurry for fear they should be late. Indeed, they had been quite distressed at hearing of Virginia''s disappearance, as they were very grateful to Mr. Otis for having allowed them to camp in his park, and four of their number had stayed behind to help in the search. The carp-pond had been dragged, and the whole Chase thoroughly gone over, but without any result. It was evident that, for that night at any rate, Virginia was lost to them; and it was in a state of the deepest depression that Mr. Otis and the boys walked up to the house, the groom following behind with the two horses and the pony. In the hall they found a group of frightened servants, and lying on a sofa in the library was poor Mrs. Otis, almost out of her mind with terror and anxiety, and having her forehead bathed with eau de cologne by the old housekeeper. Mr. Otis at once insisted on her having something to eat, and ordered up supper for the whole party. It was a melancholy meal, as hardly any one spoke, and even the twins were awestruck and subdued, as they were very fond of their sister. When they had finished, Mr. Otis, in spite of the entreaties of the little Duke, ordered them all to bed, saying that nothing more could be done that night, and that he would telegraph in the morning to Scotland Yard for some detectives to be sent down immediately. Just as they were passing out of the dining-room, midnight began to boom from the clock tower, and when the last stroke sounded they heard a crash and a sudden shrill cry; a dreadful peal of thunder shook the house, a strain of unearthly music floated through the air, a panel at the top of the staircase flew back with a loud noise, and out on the landing, looking very pale and white, with a little casket in her hand, stepped Virginia. In a moment they had all rushed up to her. Mrs. Otis clasped her passionately in her arms, the Duke smothered her with violent kisses, and the twins executed a wild war-dance round the group.

"Good heavens! child, where have you been?" said Mr. Otis, rather angrily, thinking that she had been playing some foolish trick on them. "Cecil and I have been riding all over the country looking for you, and your mother has been frightened to death. You must never play these practical jokes any more."

"Except on the Ghost! except on the Ghost!" shrieked the twins, as they capered about.

"My own darling, thank God you are found; you must never leave my side again," murmured Mrs. Otis, as she kissed the trembling child, and smoothed the tangled gold of her hair.

"Papa," said Virginia, quietly, "I have been with the Ghost. He is dead, and you must come and see him. He had been very wicked, but he was really sorry for all that he had done, and he gave me this box of beautiful jewels before he died."

The whole family gazed at her in mute amazement, but she was quite grave and serious; and, turning round, she led them through the opening in the wainscoting down a narrow secret corridor, Washington following with a lighted candle, which he had caught up from the table. Finally, they came to a great oak door, studded with rusty nails. When Virginia touched it, it swung back on its heavy hinges, and they found themselves in a little low room, with a vaulted ceiling, and one tiny grated window. Imbedded in the wall was a huge iron ring, and chained to it was a gaunt skeleton, that was stretched out at full length on the stone floor, and seemed to be trying to grasp with its long fleshless fingers an old-fashioned trencher and ewer, that were placed just out of its reach. The jug had evidently been once filled with water, as it was covered inside with green mould. There was nothing on the trencher but a pile of dust. Virginia knelt down beside the skeleton, and, folding her little hands together, began to pray silently, while the rest of the party looked on in wonder at the terrible tragedy whose secret was now disclosed to them.

"Hallo!" suddenly exclaimed one of the twins, who had been looking out of the window to try and discover in what wing of the house the room was situated. "Hallo! the old withered almond-tree has blossomed. I can see the flowers quite plainly in the moonlight."

"God has forgiven him," said Virginia, gravely, as she rose to her feet, and a beautiful light seemed to illumine her face.

"What an angel you are!" cried the young Duke, and he put his arm round her neck, and kissed her.', 8280);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-canterville-ghost', 6, 'Chapter VII', 'Four days after these curious incidents, a funeral started from Canterville Chase at about eleven o''clock at night. The hearse was drawn by eight black horses, each of which carried on its head a great tuft of nodding ostrich-plumes, and the leaden coffin was covered by a rich purple pall, on which was embroidered in gold the Canterville coat-of-arms. By the side of the hearse and the coaches walked the servants with lighted torches, and the whole procession was wonderfully impressive. Lord Canterville was the chief mourner, having come up specially from Wales to attend the funeral, and sat in the first carriage along with little Virginia. Then came the United States Minister and his wife, then Washington and the three boys, and in the last carriage was Mrs. Umney. It was generally felt that, as she had been frightened by the ghost for more than fifty years of her life, she had a right to see the last of him. A deep grave had been dug in the corner of the churchyard, just under the old yew-tree, and the service was read in the most impressive manner by the Rev. Augustus Dampier. When the ceremony was over, the servants, according to an old custom observed in the Canterville family, extinguished their torches, and, as the coffin was being lowered into the grave, Virginia stepped forward, and laid on it a large cross made of white and pink almond-blossoms. As she did so, the moon came out from behind a cloud, and flooded with its silent silver the little churchyard, and from a distant copse a nightingale began to sing. She thought of the ghost''s description of the Garden of Death, her eyes became dim with tears, and she hardly spoke a word during the drive home.

The next morning, before Lord Canterville went up to town, Mr. Otis had an interview with him on the subject of the jewels the ghost had given to Virginia. They were perfectly magnificent, especially a certain ruby necklace with old Venetian setting, which was really a superb specimen of sixteenth-century work, and their value was so great that Mr. Otis felt considerable scruples about allowing his daughter to accept them.

"My lord," he said, "I know that in this country mortmain is held to apply to trinkets as well as to land, and it is quite clear to me that these jewels are, or should be, heirlooms in your family. I must beg you, accordingly, to take them to London with you, and to regard them simply as a portion of your property which has been restored to you under certain strange conditions. As for my daughter, she is merely a child, and has as yet, I am glad to say, but little interest in such appurtenances of idle luxury. I am also informed by Mrs. Otis, who, I may say, is no mean authority upon Art,--having had the privilege of spending several winters in Boston when she was a girl,--that these gems are of great monetary worth, and if offered for sale would fetch a tall price. Under these circumstances, Lord Canterville, I feel sure that you will recognize how impossible it would be for me to allow them to remain in the possession of any member of my family; and, indeed, all such vain gauds and toys, however suitable or necessary to the dignity of the British aristocracy, would be completely out of place among those who have been brought up on the severe, and I believe immortal, principles of Republican simplicity. Perhaps I should mention that Virginia is very anxious that you should allow her to retain the box, as a memento of your unfortunate but misguided ancestor. As it is extremely old, and consequently a good deal out of repair, you may perhaps think fit to comply with her request. For my own part, I confess I am a good deal surprised to find a child of mine expressing sympathy with mediævalism in any form, and can only account for it by the fact that Virginia was born in one of your London suburbs shortly after Mrs. Otis had returned from a trip to Athens."

Lord Canterville listened very gravely to the worthy Minister''s speech, pulling his grey moustache now and then to hide an involuntary smile, and when Mr. Otis had ended, he shook him cordially by the hand, and said: "My dear sir, your charming little daughter rendered my unlucky ancestor, Sir Simon, a very important service, and I and my family are much indebted to her for her marvellous courage and pluck. The jewels are clearly hers, and, egad, I believe that if I were heartless enough to take them from her, the wicked old fellow would be out of his grave in a fortnight, leading me the devil of a life. As for their being heirlooms, nothing is an heirloom that is not so mentioned in a will or legal document, and the existence of these jewels has been quite unknown. I assure you I have no more claim on them than your butler, and when Miss Virginia grows up, I dare say she will be pleased to have pretty things to wear. Besides, you forget, Mr. Otis, that you took the furniture and the ghost at a valuation, and anything that belonged to the ghost passed at once into your possession, as, whatever activity Sir Simon may have shown in the corridor at night, in point of law he was really dead, and you acquired his property by purchase."

Mr. Otis was a good deal distressed at Lord Canterville''s refusal, and begged him to reconsider his decision, but the good-natured peer was quite firm, and finally induced the Minister to allow his daughter to retain the present the ghost had given her, and when, in the spring of 1890, the young Duchess of Cheshire was presented at the Queen''s first drawing-room on the occasion of her marriage, her jewels were the universal theme of admiration. For Virginia received the coronet, which is the reward of all good little American girls, and was married to her boy-lover as soon as he came of age. They were both so charming, and they loved each other so much, that every one was delighted at the match, except the old Marchioness of Dumbleton, who had tried to catch the Duke for one of her seven unmarried daughters, and had given no less than three expensive dinner-parties for that purpose, and, strange to say, Mr. Otis himself. Mr. Otis was extremely fond of the young Duke personally, but, theoretically, he objected to titles, and, to use his own words, "was not without apprehension lest, amid the enervating influences of a pleasure-loving aristocracy, the true principles of Republican simplicity should be forgotten." His objections, however, were completely overruled, and I believe that when he walked up the aisle of St. George''s, Hanover Square, with his daughter leaning on his arm, there was not a prouder man in the whole length and breadth of England.

The Duke and Duchess, after the honeymoon was over, went down to Canterville Chase, and on the day after their arrival they walked over in the afternoon to the lonely churchyard by the pine-woods. There had been a great deal of difficulty at first about the inscription on Sir Simon''s tombstone, but finally it had been decided to engrave on it simply the initials of the old gentleman''s name, and the verse from the library window. The Duchess had brought with her some lovely roses, which she strewed upon the grave, and after they had stood by it for some time they strolled into the ruined chancel of the old abbey. There the Duchess sat down on a fallen pillar, while her husband lay at her feet smoking a cigarette and looking up at her beautiful eyes. Suddenly he threw his cigarette away, took hold of her hand, and said to her, "Virginia, a wife should have no secrets from her husband."

"Dear Cecil! I have no secrets from you."

"Yes, you have," he answered, smiling, "you have never told me what happened to you when you were locked up with the ghost."

"I have never told any one, Cecil," said Virginia, gravely.

"I know that, but you might tell me."

"Please don''t ask me, Cecil, I cannot tell you. Poor Sir Simon! I owe him a great deal. Yes, don''t laugh, Cecil, I really do. He made me see what Life is, and what Death signifies, and why Love is stronger than both."

The Duke rose and kissed his wife lovingly.

"You can have your secret as long as I have your heart," he murmured.

"You have always had that, Cecil."

"And you will tell our children some day, won''t you?"

Virginia blushed.', 8240);
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-gift-of-the-magi', 'the-gift-of-the-magi', NULL, 'default', 'approved', 'The Gift of the Magi', 'O. Henry', 'On Christmas Eve, a poor young wife and her husband each sacrifice their most treasured possession to buy a gift for the other. A famous, ironic story about love and generosity.', 'B2', 'clay', 3, 11162, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-gift-of-the-magi', 0, 'Part 1', 'One dollar and eighty-seven cents. That was all. And sixty cents of it was in pennies. Pennies saved one and two at a time by bulldozing the grocer and the vegetable man and the butcher until one’s cheeks burned with the silent imputation of parsimony that such close dealing implied. Three times Della counted it. One dollar and eighty-seven cents. And the next day would be Christmas.

There was clearly nothing to do but flop down on the shabby little couch and howl. So Della did it. Which instigates the moral reflection that life is made up of sobs, sniffles, and smiles, with sniffles predominating.

While the mistress of the home is gradually subsiding from the first stage to the second, take a look at the home. A furnished flat at $8 per week. It did not exactly beggar description, but it certainly had that word on the lookout for the mendicancy squad.

In the vestibule below was a letter-box into which no letter would go, and an electric button from which no mortal finger could coax a ring. Also appertaining thereunto was a card bearing the name “Mr. James Dillingham Young.”

The “Dillingham” had been flung to the breeze during a former period of prosperity when its possessor was being paid $30 per week. Now, when the income was shrunk to $20, though, they were thinking seriously of contracting to a modest and unassuming D. But whenever Mr. James Dillingham Young came home and reached his flat above he was called “Jim” and greatly hugged by Mrs. James Dillingham Young, already introduced to you as Della. Which is all very good.

Della finished her cry and attended to her cheeks with the powder rag. She stood by the window and looked out dully at a gray cat walking a gray fence in a gray backyard. Tomorrow would be Christmas Day, and she had only $1.87 with which to buy Jim a present. She had been saving every penny she could for months, with this result. Twenty dollars a week doesn’t go far. Expenses had been greater than she had calculated. They always are. Only $1.87 to buy a present for Jim. Her Jim. Many a happy hour she had spent planning for something nice for him. Something fine and rare and sterling—something just a little bit near to being worthy of the honor of being owned by Jim.

There was a pier glass between the windows of the room. Perhaps you have seen a pier glass in an $8 flat. A very thin and very agile person may, by observing his reflection in a rapid sequence of longitudinal strips, obtain a fairly accurate conception of his looks. Della, being slender, had mastered the art.

Suddenly she whirled from the window and stood before the glass. Her eyes were shining brilliantly, but her face had lost its color within twenty seconds. Rapidly she pulled down her hair and let it fall to its full length.

Now, there were two possessions of the James Dillingham Youngs in which they both took a mighty pride. One was Jim’s gold watch that had been his father’s and his grandfather’s. The other was Della’s hair. Had the queen of Sheba lived in the flat across the airshaft, Della would have let her hair hang out the window some day to dry just to depreciate Her Majesty’s jewels and gifts. Had King Solomon been the janitor, with all his treasures piled up in the basement, Jim would have pulled out his watch every time he passed, just to see him pluck at his beard from envy.

So now Della’s beautiful hair fell about her rippling and shining like a cascade of brown waters. It reached below her knee and made itself almost a garment for her. And then she did it up again nervously and quickly. Once she faltered for a minute and stood still while a tear or two splashed on the worn red carpet.', 3662);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-gift-of-the-magi', 1, 'Part 2', 'On went her old brown jacket; on went her old brown hat. With a whirl of skirts and with the brilliant sparkle still in her eyes, she fluttered out the door and down the stairs to the street.

Where she stopped the sign read: “Mme. Sofronie. Hair Goods of All Kinds.” One flight up Della ran, and collected herself, panting. Madame, large, too white, chilly, hardly looked the “Sofronie.”

“Will you buy my hair?” asked Della.

“I buy hair,” said Madame. “Take yer hat off and let’s have a sight at the looks of it.”

Down rippled the brown cascade.

“Twenty dollars,” said Madame, lifting the mass with a practised hand.

“Give it to me quick,” said Della.

Oh, and the next two hours tripped by on rosy wings. Forget the hashed metaphor. She was ransacking the stores for Jim’s present.

She found it at last. It surely had been made for Jim and no one else. There was no other like it in any of the stores, and she had turned all of them inside out. It was a platinum fob chain simple and chaste in design, properly proclaiming its value by substance alone and not by meretricious ornamentation—as all good things should do. It was even worthy of The Watch. As soon as she saw it she knew that it must be Jim’s. It was like him. Quietness and value—the description applied to both. Twenty-one dollars they took from her for it, and she hurried home with the 87 cents. With that chain on his watch Jim might be properly anxious about the time in any company. Grand as the watch was, he sometimes looked at it on the sly on account of the old leather strap that he used in place of a chain.

When Della reached home her intoxication gave way a little to prudence and reason. She got out her curling irons and lighted the gas and went to work repairing the ravages made by generosity added to love. Which is always a tremendous task, dear friends—a mammoth task.

Within forty minutes her head was covered with tiny, close-lying curls that made her look wonderfully like a truant schoolboy. She looked at her reflection in the mirror long, carefully, and critically.

“If Jim doesn’t kill me,” she said to herself, “before he takes a second look at me, he’ll say I look like a Coney Island chorus girl. But what could I do—oh! what could I do with a dollar and eighty-seven cents?”

At 7 o’clock the coffee was made and the frying-pan was on the back of the stove hot and ready to cook the chops.

Jim was never late. Della doubled the fob chain in her hand and sat on the corner of the table near the door that he always entered. Then she heard his step on the stair away down on the first flight, and she turned white for just a moment. She had a habit of saying a little silent prayer about the simplest everyday things, and now she whispered: “Please God, make him think I am still pretty.”

The door opened and Jim stepped in and closed it. He looked thin and very serious. Poor fellow, he was only twenty-two—and to be burdened with a family! He needed a new overcoat and he was without gloves.

Jim stopped inside the door, as immovable as a setter at the scent of quail. His eyes were fixed upon Della, and there was an expression in them that she could not read, and it terrified her. It was not anger, nor surprise, nor disapproval, nor horror, nor any of the sentiments that she had been prepared for. He simply stared at her fixedly with that peculiar expression on his face.

Della wriggled off the table and went for him.

“Jim, darling,” she cried, “don’t look at me that way. I had my hair cut off and sold because I couldn’t have lived through Christmas without giving you a present. It’ll grow out again—you won’t mind, will you? I just had to do it. My hair grows awfully fast. Say ‘Merry Christmas!’ Jim, and let’s be happy. You don’t know what a nice—what a beautiful, nice gift I’ve got for you.”', 3818);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-gift-of-the-magi', 2, 'Part 3', '“You’ve cut off your hair?” asked Jim, laboriously, as if he had not arrived at that patent fact yet even after the hardest mental labor.

“Cut it off and sold it,” said Della. “Don’t you like me just as well, anyhow? I’m me without my hair, ain’t I?”

Jim looked about the room curiously.

“You say your hair is gone?” he said, with an air almost of idiocy.

“You needn’t look for it,” said Della. “It’s sold, I tell you—sold and gone, too. It’s Christmas Eve, boy. Be good to me, for it went for you. Maybe the hairs of my head were numbered,” she went on with sudden serious sweetness, “but nobody could ever count my love for you. Shall I put the chops on, Jim?”

Out of his trance Jim seemed quickly to wake. He enfolded his Della. For ten seconds let us regard with discreet scrutiny some inconsequential object in the other direction. Eight dollars a week or a million a year—what is the difference? A mathematician or a wit would give you the wrong answer. The magi brought valuable gifts, but that was not among them. This dark assertion will be illuminated later on.

Jim drew a package from his overcoat pocket and threw it upon the table.

“Don’t make any mistake, Dell,” he said, “about me. I don’t think there’s anything in the way of a haircut or a shave or a shampoo that could make me like my girl any less. But if you’ll unwrap that package you may see why you had me going a while at first.”

White fingers and nimble tore at the string and paper. And then an ecstatic scream of joy; and then, alas! a quick feminine change to hysterical tears and wails, necessitating the immediate employment of all the comforting powers of the lord of the flat.

For there lay The Combs—the set of combs, side and back, that Della had worshipped long in a Broadway window. Beautiful combs, pure tortoise shell, with jewelled rims—just the shade to wear in the beautiful vanished hair. They were expensive combs, she knew, and her heart had simply craved and yearned over them without the least hope of possession. And now, they were hers, but the tresses that should have adorned the coveted adornments were gone.

But she hugged them to her bosom, and at length she was able to look up with dim eyes and a smile and say: “My hair grows so fast, Jim!”

And then Della leaped up like a little singed cat and cried, “Oh, oh!”

Jim had not yet seen his beautiful present. She held it out to him eagerly upon her open palm. The dull precious metal seemed to flash with a reflection of her bright and ardent spirit.

“Isn’t it a dandy, Jim? I hunted all over town to find it. You’ll have to look at the time a hundred times a day now. Give me your watch. I want to see how it looks on it.”

Instead of obeying, Jim tumbled down on the couch and put his hands under the back of his head and smiled.

“Dell,” said he, “let’s put our Christmas presents away and keep ’em a while. They’re too nice to use just at present. I sold the watch to get the money to buy your combs. And now suppose you put the chops on.”

The magi, as you know, were wise men—wonderfully wise men—who brought gifts to the Babe in the manger. They invented the art of giving Christmas presents. Being wise, their gifts were no doubt wise ones, possibly bearing the privilege of exchange in case of duplication. And here I have lamely related to you the uneventful chronicle of two foolish children in a flat who most unwisely sacrificed for each other the greatest treasures of their house. But in a last word to the wise of these days let it be said that of all who give gifts these two were the wisest. Of all who give and receive gifts, such as they are wisest. Everywhere they are wisest. They are the magi.', 3682);
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-happy-prince', 'the-happy-prince', NULL, 'default', 'approved', 'The Happy Prince', 'Oscar Wilde', 'A golden statue and a small swallow secretly give away the statue''s jewels and gold leaf to help the poor people of a cold city. It is a gentle fable about kindness, sacrifice and what really makes something precious.', 'B1', 'ink', 4, 18309, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-happy-prince', 0, 'Part 1', 'High above the city, on a tall column, stood the statue of the Happy Prince. He was gilded all over with thin leaves of fine gold, for eyes he had two bright sapphires, and a large red ruby glowed on his sword-hilt.

He was very much admired indeed. “He is as beautiful as a weathercock,” remarked one of the Town Councillors who wished to gain a reputation for having artistic tastes; “only not quite so useful,” he added, fearing lest people should think him unpractical, which he really was not.

“Why can’t you be like the Happy Prince?” asked a sensible mother of her little boy who was crying for the moon. “The Happy Prince never dreams of crying for anything.”

“I am glad there is some one in the world who is quite happy,” muttered a disappointed man as he gazed at the wonderful statue.

“He looks just like an angel,” said the Charity Children as they came out of the cathedral in their bright scarlet cloaks and their clean white pinafores.

“How do you know?” said the Mathematical Master, “you have never seen one.”

“Ah! but we have, in our dreams,” answered the children; and the Mathematical Master frowned and looked very severe, for he did not approve of children dreaming.

One night there flew over the city a little Swallow. His friends had gone away to Egypt six weeks before, but he had stayed behind, for he was in love with the most beautiful Reed. He had met her early in the spring as he was flying down the river after a big yellow moth, and had been so attracted by her slender waist that he had stopped to talk to her.

“Shall I love you?” said the Swallow, who liked to come to the point at once, and the Reed made him a low bow. So he flew round and round her, touching the water with his wings, and making silver ripples. This was his courtship, and it lasted all through the summer.

“It is a ridiculous attachment,” twittered the other Swallows; “she has no money, and far too many relations”; and indeed the river was quite full of Reeds. Then, when the autumn came they all flew away.

After they had gone he felt lonely, and began to tire of his lady-love. “She has no conversation,” he said, “and I am afraid that she is a coquette, for she is always flirting with the wind.” And certainly, whenever the wind blew, the Reed made the most graceful curtseys. “I admit that she is domestic,” he continued, “but I love travelling, and my wife, consequently, should love travelling also.”

“Will you come away with me?” he said finally to her; but the Reed shook her head, she was so attached to her home.

“You have been trifling with me,” he cried. “I am off to the Pyramids. Good-bye!” and he flew away.

All day long he flew, and at night-time he arrived at the city. “Where shall I put up?” he said; “I hope the town has made preparations.”

Then he saw the statue on the tall column.

“I will put up there,” he cried; “it is a fine position, with plenty of fresh air.” So he alighted just between the feet of the Happy Prince.

“I have a golden bedroom,” he said softly to himself as he looked round, and he prepared to go to sleep; but just as he was putting his head under his wing a large drop of water fell on him. “What a curious thing!” he cried; “there is not a single cloud in the sky, the stars are quite clear and bright, and yet it is raining. The climate in the north of Europe is really dreadful. The Reed used to like the rain, but that was merely her selfishness.”

Then another drop fell.

“What is the use of a statue if it cannot keep the rain off?” he said; “I must look for a good chimney-pot,” and he determined to fly away.

But before he had opened his wings, a third drop fell, and he looked up, and saw—Ah! what did he see?

The eyes of the Happy Prince were filled with tears, and tears were running down his golden cheeks. His face was so beautiful in the moonlight that the little Swallow was filled with pity.

“Who are you?” he said.

“I am the Happy Prince.”

“Why are you weeping then?” asked the Swallow; “you have quite drenched me.”

“When I was alive and had a human heart,” answered the statue, “I did not know what tears were, for I lived in the Palace of Sans-Souci, where sorrow is not allowed to enter. In the daytime I played with my companions in the garden, and in the evening I led the dance in the Great Hall. Round the garden ran a very lofty wall, but I never cared to ask what lay beyond it, everything about me was so beautiful. My courtiers called me the Happy Prince, and happy indeed I was, if pleasure be happiness. So I lived, and so I died. And now that I am dead they have set me up here so high that I can see all the ugliness and all the misery of my city, and though my heart is made of lead yet I cannot chose but weep.”', 4723);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-happy-prince', 1, 'Part 2', '“What! is he not solid gold?” said the Swallow to himself. He was too polite to make any personal remarks out loud.

“Far away,” continued the statue in a low musical voice, “far away in a little street there is a poor house. One of the windows is open, and through it I can see a woman seated at a table. Her face is thin and worn, and she has coarse, red hands, all pricked by the needle, for she is a seamstress. She is embroidering passion-flowers on a satin gown for the loveliest of the Queen’s maids-of-honour to wear at the next Court-ball. In a bed in the corner of the room her little boy is lying ill. He has a fever, and is asking for oranges. His mother has nothing to give him but river water, so he is crying. Swallow, Swallow, little Swallow, will you not bring her the ruby out of my sword-hilt? My feet are fastened to this pedestal and I cannot move.”

“I am waited for in Egypt,” said the Swallow. “My friends are flying up and down the Nile, and talking to the large lotus-flowers. Soon they will go to sleep in the tomb of the great King. The King is there himself in his painted coffin. He is wrapped in yellow linen, and embalmed with spices. Round his neck is a chain of pale green jade, and his hands are like withered leaves.”

“Swallow, Swallow, little Swallow,” said the Prince, “will you not stay with me for one night, and be my messenger? The boy is so thirsty, and the mother so sad.”

“I don’t think I like boys,” answered the Swallow. “Last summer, when I was staying on the river, there were two rude boys, the miller’s sons, who were always throwing stones at me. They never hit me, of course; we swallows fly far too well for that, and besides, I come of a family famous for its agility; but still, it was a mark of disrespect.”

But the Happy Prince looked so sad that the little Swallow was sorry. “It is very cold here,” he said; “but I will stay with you for one night, and be your messenger.”

“Thank you, little Swallow,” said the Prince.

So the Swallow picked out the great ruby from the Prince’s sword, and flew away with it in his beak over the roofs of the town.

He passed by the cathedral tower, where the white marble angels were sculptured. He passed by the palace and heard the sound of dancing. A beautiful girl came out on the balcony with her lover. “How wonderful the stars are,” he said to her, “and how wonderful is the power of love!”

“I hope my dress will be ready in time for the State-ball,” she answered; “I have ordered passion-flowers to be embroidered on it; but the seamstresses are so lazy.”

He passed over the river, and saw the lanterns hanging to the masts of the ships. He passed over the Ghetto, and saw the old Jews bargaining with each other, and weighing out money in copper scales. At last he came to the poor house and looked in. The boy was tossing feverishly on his bed, and the mother had fallen asleep, she was so tired. In he hopped, and laid the great ruby on the table beside the woman’s thimble. Then he flew gently round the bed, fanning the boy’s forehead with his wings. “How cool I feel,” said the boy, “I must be getting better”; and he sank into a delicious slumber.

Then the Swallow flew back to the Happy Prince, and told him what he had done. “It is curious,” he remarked, “but I feel quite warm now, although it is so cold.”

“That is because you have done a good action,” said the Prince. And the little Swallow began to think, and then he fell asleep. Thinking always made him sleepy.

When day broke he flew down to the river and had a bath. “What a remarkable phenomenon,” said the Professor of Ornithology as he was passing over the bridge. “A swallow in winter!” And he wrote a long letter about it to the local newspaper. Every one quoted it, it was full of so many words that they could not understand.

“To-night I go to Egypt,” said the Swallow, and he was in high spirits at the prospect. He visited all the public monuments, and sat a long time on top of the church steeple. Wherever he went the Sparrows chirruped, and said to each other, “What a distinguished stranger!” so he enjoyed himself very much.

When the moon rose he flew back to the Happy Prince. “Have you any commissions for Egypt?” he cried; “I am just starting.”

“Swallow, Swallow, little Swallow,” said the Prince, “will you not stay with me one night longer?”', 4342);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-happy-prince', 2, 'Part 3', '“I am waited for in Egypt,” answered the Swallow. “To-morrow my friends will fly up to the Second Cataract. The river-horse couches there among the bulrushes, and on a great granite throne sits the God Memnon. All night long he watches the stars, and when the morning star shines he utters one cry of joy, and then he is silent. At noon the yellow lions come down to the water’s edge to drink. They have eyes like green beryls, and their roar is louder than the roar of the cataract.”

“Swallow, Swallow, little Swallow,” said the Prince, “far away across the city I see a young man in a garret. He is leaning over a desk covered with papers, and in a tumbler by his side there is a bunch of withered violets. His hair is brown and crisp, and his lips are red as a pomegranate, and he has large and dreamy eyes. He is trying to finish a play for the Director of the Theatre, but he is too cold to write any more. There is no fire in the grate, and hunger has made him faint.”

“I will wait with you one night longer,” said the Swallow, who really had a good heart. “Shall I take him another ruby?”

“Alas! I have no ruby now,” said the Prince; “my eyes are all that I have left. They are made of rare sapphires, which were brought out of India a thousand years ago. Pluck out one of them and take it to him. He will sell it to the jeweller, and buy food and firewood, and finish his play.”

“Dear Prince,” said the Swallow, “I cannot do that”; and he began to weep.

“Swallow, Swallow, little Swallow,” said the Prince, “do as I command you.”

So the Swallow plucked out the Prince’s eye, and flew away to the student’s garret. It was easy enough to get in, as there was a hole in the roof. Through this he darted, and came into the room. The young man had his head buried in his hands, so he did not hear the flutter of the bird’s wings, and when he looked up he found the beautiful sapphire lying on the withered violets.

“I am beginning to be appreciated,” he cried; “this is from some great admirer. Now I can finish my play,” and he looked quite happy.

The next day the Swallow flew down to the harbour. He sat on the mast of a large vessel and watched the sailors hauling big chests out of the hold with ropes. “Heave a-hoy!” they shouted as each chest came up. “I am going to Egypt”! cried the Swallow, but nobody minded, and when the moon rose he flew back to the Happy Prince.

“I am come to bid you good-bye,” he cried.

“Swallow, Swallow, little Swallow,” said the Prince, “will you not stay with me one night longer?”

“It is winter,” answered the Swallow, “and the chill snow will soon be here. In Egypt the sun is warm on the green palm-trees, and the crocodiles lie in the mud and look lazily about them. My companions are building a nest in the Temple of Baalbec, and the pink and white doves are watching them, and cooing to each other. Dear Prince, I must leave you, but I will never forget you, and next spring I will bring you back two beautiful jewels in place of those you have given away. The ruby shall be redder than a red rose, and the sapphire shall be as blue as the great sea.”

“In the square below,” said the Happy Prince, “there stands a little match-girl. She has let her matches fall in the gutter, and they are all spoiled. Her father will beat her if she does not bring home some money, and she is crying. She has no shoes or stockings, and her little head is bare. Pluck out my other eye, and give it to her, and her father will not beat her.”

“I will stay with you one night longer,” said the Swallow, “but I cannot pluck out your eye. You would be quite blind then.”

“Swallow, Swallow, little Swallow,” said the Prince, “do as I command you.”

So he plucked out the Prince’s other eye, and darted down with it. He swooped past the match-girl, and slipped the jewel into the palm of her hand. “What a lovely bit of glass,” cried the little girl; and she ran home, laughing.

Then the Swallow came back to the Prince. “You are blind now,” he said, “so I will stay with you always.”

“No, little Swallow,” said the poor Prince, “you must go away to Egypt.”

“I will stay with you always,” said the Swallow, and he slept at the Prince’s feet.

All the next day he sat on the Prince’s shoulder, and told him stories of what he had seen in strange lands. He told him of the red ibises, who stand in long rows on the banks of the Nile, and catch gold-fish in their beaks; of the Sphinx, who is as old as the world itself, and lives in the desert, and knows everything; of the merchants, who walk slowly by the side of their camels, and carry amber beads in their hands; of the King of the Mountains of the Moon, who is as black as ebony, and worships a large crystal; of the great green snake that sleeps in a palm-tree, and has twenty priests to feed it with honey-cakes; and of the pygmies who sail over a big lake on large flat leaves, and are always at war with the butterflies.', 4918);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-happy-prince', 3, 'Part 4', '“Dear little Swallow,” said the Prince, “you tell me of marvellous things, but more marvellous than anything is the suffering of men and of women. There is no Mystery so great as Misery. Fly over my city, little Swallow, and tell me what you see there.”

So the Swallow flew over the great city, and saw the rich making merry in their beautiful houses, while the beggars were sitting at the gates. He flew into dark lanes, and saw the white faces of starving children looking out listlessly at the black streets. Under the archway of a bridge two little boys were lying in one another’s arms to try and keep themselves warm. “How hungry we are!” they said. “You must not lie here,” shouted the Watchman, and they wandered out into the rain.

Then he flew back and told the Prince what he had seen.

“I am covered with fine gold,” said the Prince, “you must take it off, leaf by leaf, and give it to my poor; the living always think that gold can make them happy.”

Leaf after leaf of the fine gold the Swallow picked off, till the Happy Prince looked quite dull and grey. Leaf after leaf of the fine gold he brought to the poor, and the children’s faces grew rosier, and they laughed and played games in the street. “We have bread now!” they cried.

Then the snow came, and after the snow came the frost. The streets looked as if they were made of silver, they were so bright and glistening; long icicles like crystal daggers hung down from the eaves of the houses, everybody went about in furs, and the little boys wore scarlet caps and skated on the ice.

The poor little Swallow grew colder and colder, but he would not leave the Prince, he loved him too well. He picked up crumbs outside the baker’s door when the baker was not looking and tried to keep himself warm by flapping his wings.

But at last he knew that he was going to die. He had just strength to fly up to the Prince’s shoulder once more. “Good-bye, dear Prince!” he murmured, “will you let me kiss your hand?”

“I am glad that you are going to Egypt at last, little Swallow,” said the Prince, “you have stayed too long here; but you must kiss me on the lips, for I love you.”

“It is not to Egypt that I am going,” said the Swallow. “I am going to the House of Death. Death is the brother of Sleep, is he not?”

And he kissed the Happy Prince on the lips, and fell down dead at his feet.

At that moment a curious crack sounded inside the statue, as if something had broken. The fact is that the leaden heart had snapped right in two. It certainly was a dreadfully hard frost.

Early the next morning the Mayor was walking in the square below in company with the Town Councillors. As they passed the column he looked up at the statue: “Dear me! how shabby the Happy Prince looks!” he said.

“How shabby indeed!” cried the Town Councillors, who always agreed with the Mayor; and they went up to look at it.

“The ruby has fallen out of his sword, his eyes are gone, and he is golden no longer,” said the Mayor in fact, “he is little better than a beggar!”

“Little better than a beggar,” said the Town Councillors.

“And here is actually a dead bird at his feet!” continued the Mayor. “We must really issue a proclamation that birds are not to be allowed to die here.” And the Town Clerk made a note of the suggestion.

So they pulled down the statue of the Happy Prince. “As he is no longer beautiful he is no longer useful,” said the Art Professor at the University.

Then they melted the statue in a furnace, and the Mayor held a meeting of the Corporation to decide what was to be done with the metal. “We must have another statue, of course,” he said, “and it shall be a statue of myself.”

“Of myself,” said each of the Town Councillors, and they quarrelled. When I last heard of them they were quarrelling still.

“What a strange thing!” said the overseer of the workmen at the foundry. “This broken lead heart will not melt in the furnace. We must throw it away.” So they threw it on a dust-heap where the dead Swallow was also lying.

“Bring me the two most precious things in the city,” said God to one of His Angels; and the Angel brought Him the leaden heart and the dead bird.

“You have rightly chosen,” said God, “for in my garden of Paradise this little bird shall sing for evermore, and in my city of gold the Happy Prince shall praise me.”', 4326);
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-lighthouse-diary', 'the-lighthouse-diary', NULL, 'default', 'approved', 'The Lighthouse Diary', 'Flashcardia Stories', 'An engineer is sent to inspect an automated lighthouse on a remote island, where she finds the last keeper''s diary. As a storm approaches, his secret and her own unfinished business come together in one long night.', 'B2', 'ink', 5, 22617, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-lighthouse-diary', 0, 'Chapter 1: The Silent Light', 'The supply boat left Clara Reyes on the jetty of Gull Rock at half past seven, and within minutes it had shrunk to a white smudge on a grey sea. Its skipper, a weathered man called Joe Harding, had shouted that he would be back on Friday, weather permitting. Clara had learned to distrust those two words. She stood for a moment with her toolbox in one hand and her rucksack in the other, listening to the waves slap against the concrete, and wondered what exactly she had agreed to.

The assignment had sounded simple in the office. For three months the lighthouse on Gull Rock had been sending odd reports to the mainland: a lamp that dimmed for no obvious reason, a rotation sensor that complained at night and declared perfect health by day. Nobody had visited the island for almost two years. The light was fully automated, and during a budget meeting someone had remarked that machines did not need company. Now one of them seemed to need an engineer, and Clara, who had spent eleven years repairing other people''s equipment, had drawn the short straw.

The path from the jetty climbed steeply through thrift and tussock grass, and the wind pushed at her like an impatient crowd. At the top the tower stood against the sky, white once but now streaked with rust and gull droppings, its gallery rail bent in places as if a giant had leaned on it. A low cottage huddled against its foot, shoulder to shoulder with the tower, for shelter. Clara had to put her whole weight against the door before the swollen wood gave way with a groan, and the smell that met her was of cold stone, machine oil and a long, patient silence.

The control room occupied the ground floor. Grey cabinets hummed in a row, their small green lights blinking calmly. She plugged in her laptop and ran the full diagnostic, then ran it again, and then a third time out of sheer stubbornness. Every test came back clean. The generator, the batteries, the solar array, the motor that turned the great lens: all of them reported that they were in excellent condition. "You''re behaving yourself," she muttered at the nearest cabinet. "Typical. You wait until I''m standing right here."

At noon she called the harbour office on the radio. Daniel Cole, her supervisor, answered with his mouth full. "Found anything?" "Nothing. Every number is perfect. If I hadn''t read the fault history myself, I''d say the system was brand new." "Then stay until Friday and inspect the lens in person," he said. "The reports must be coming from somewhere. Sleep in the keeper''s cottage. The keys are on the ring." "Is it habitable?" "Nobody has complained," he said, and laughed. "Nobody has been there to complain."

The cottage had been left exactly as it was when the last keeper moved out. Dust sheets covered the armchairs. A kettle stood on the stove, a coat hung from a hook by the door, and in the kitchen a calendar was still turned to a month eleven years gone. Clara lit the stove, made tea with water she boiled twice, and tried not to feel like an intruder in someone else''s life. It seemed to her that the rooms were holding their breath, waiting to find out what kind of person she was.

Dusk came early, a bruise-coloured sky sinking into the water. She climbed the hundred and twelve steps to the lantern room just as the light switched itself on. The lens was taller than she was, a beehive of glass prisms, and when the lamp woke inside it the whole room filled with a trembling gold. The beam began to turn, sweeping slowly over the sea, and Clara stood still, forgetting her tools. Then, as the beam crossed the south-west, it hesitated. It was barely a heartbeat, a stumble so small that a camera would have missed it, but she saw it, and she felt it somehow in her chest, like a person catching their breath before saying something difficult.

That night, searching the bedroom for an extra blanket, she found a notebook wrapped in oilcloth at the back of a wardrobe drawer. Its cover was soft with handling. On the first page, in careful blue ink, someone had written: Private log, Arthur Penn, keeper. Clara knew she should leave it where it was. Instead she carried it to the lamp by the bed and opened it somewhere in the middle.

3 October. The men from the mainland came today with their measuring tapes and their clean boots. They say that within two years the light will look after itself. I told them it never needed looking after, only looking at. They did not laugh, and I had not expected them to.

She read until the words began to blur. Outside, the beam passed over the window every twenty seconds, and every time it reached the south-west, it paused, just for a moment, as if it were listening.', 4687);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-lighthouse-diary', 1, 'Chapter 2: The Keeper''s Desk', 'Clara woke to the screaming of gulls and the feeling that she had been talking in her sleep. The notebook lay open on her chest. She had dozed off somewhere in Arthur Penn''s second year on the island, and now, over a mug of tea that tasted faintly of rust, she went back to the beginning. His handwriting was upright and economical, and he always opened an entry with the weather, as though the sky were an old acquaintance who deserved a greeting. He wrote about the wind the way other men wrote about their families.

14 November. Ruth arrived on the supply boat today with two crates of books, a sewing machine and a cat that hates the sea. She stood on the jetty with her hair blowing across her face and said that she had expected something grander. I said the view was grander. She said views were not enough to live on. We shall see which of us is right.

By nine o''clock Clara was in the lantern room with the cover of the drive unit off and a torch between her teeth. The motor was in good order, and so were the gears. But the carriage bearing that supported the weight of the lens had been tampered with. Someone had slid a thin strip of brass beneath it, hand-cut, filed smooth and fitted with a patience that no factory would ever have paid for. Beside it, a tiny cam no bigger than a coin was bolted to the shaft. She sat back on her heels. Nobody had put this in a drawing.

"Daniel, who did the maintenance on the drive before the automation?" she asked over the radio. "The keeper did it all, I imagine. Penn. He stayed for the handover and left about eleven years ago." "Is he still alive?" "Died a few winters back, I think. Why? Is it important?" "I''m not sure yet," Clara said. "There''s a modification here that isn''t in any of the records." "Then take a photograph and leave it alone. We can''t have engineers improvising on listed equipment." She said she would, and she did take the photograph. She did not promise to leave it alone.

9 February. Ruth says I talk to the light more than I talk to her. She is right, and she said it laughing, which is the only reason I forgave her. But it is true that the light and I have a conversation. When the glass is clean and the night is clear, I can feel it pushing outward, and somewhere out there a man at a wheel looks up and knows exactly where he is. There is no better work than helping a stranger find his way home.

Clara closed the notebook and looked out across the water. Her father had been a trawlerman for forty years, and for most of her childhood she had known the sea as the thing that took him away for days at a time and then returned him smelling of diesel and salt. She had gone into engineering partly to prove that she could stay on dry land. They had last spoken in March, when he had wanted to keep his old boat and she had told him, more sharply than she intended, that he was too old and too stubborn and that a boat was only a machine. He had answered that she had always preferred things that never asked anything of her. She had hung up. Now there was a missed call from her brother Mateo on her phone, and, up here, no signal at all with which to return it.

The rest of the day went into measurements. She timed the rotation with a stopwatch and then with the laptop, and both agreed: one full turn in twenty seconds, steady as a clock, apart from a single hiccup. The hiccup lasted less than a second, and it always occurred at the same bearing, 214 degrees. That pointed to the south-west, where the chart pinned in the control room showed a line of black rocks marked Marrow Reef.

22 June. A young fisherman, Tom Barrett, came to the door today with a cake from his mother and a question. He wanted to know whether the light could be made to tell a boat where the channel through the reef lies. I said that the law does not permit a lighthouse to say anything but its own name. He said that the law had not been on Marrow Reef the night his uncle drowned. I have not slept since.

Clara read the entry twice. Then she walked to the window and watched the afternoon light gather behind the clouds, and she felt the first cold touch of understanding. The fault her employer had been paying to investigate was not a fault at all. Someone had built it on purpose, with a file and a strip of brass, and then hidden it in plain sight where only a careful person would find it.', 4372);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-lighthouse-diary', 2, 'Chapter 3: Storm Entries', 'The wind changed on Wednesday afternoon. Clara noticed it first in the sound of the tower itself, a low note that crept into the stairwell and vibrated in the iron handrail. By four o''clock the horizon had vanished behind a bruised wall of cloud, and the radio crackled with Joe Harding''s voice, thinned by static. "Can''t come Friday, love. They''re forecasting a proper blow. Maybe Monday. Have you got enough food?" "Enough for a week," she said. "Then you''ll live. Keep your head down and stay off the gallery."

She checked the batteries and the generator twice, topped up the fuel, and tied down everything outside. Then, because there was nothing else to do and because she could no longer resist, she took the notebook to the armchair beside the stove. She wanted to understand the cam, and she suspected that the only person who could explain it was dead.

30 July. Mr Whitlow from the harbour board inspected the light today. He was polite, and he admired the brasswork, and he told me that the board would never approve a signal that was not in the official list of characteristics. I asked him what he would do if he were skippering a boat on a black night with a gale behind him. He looked at his shoes and said it was not a fair question. It is the only question.

12 September. I have made the cam. It took three weekends, a bad temper and a good deal of language that Ruth pretended not to hear. When the beam passes the channel it slows for less than a second. To the inspectors it is nothing, a slight imperfection of the drive that no one would think worth reporting. To the men from the village it will be a signpost. I have told only Tom Barrett. A secret is safest in the hands of a fisherman.

Clara put the notebook down and laughed, a short, surprised sound in the empty room. She had spent a week suspecting a worn bearing or a flawed sensor, when all along the thing she was hunting had been a gift, delivered in secret to people she would never meet. If she repaired the drive according to the manufacturer''s specification, the hesitation would disappear, and so would a promise that had been kept for years. If she left it alone, the control system would go on reporting a fault. She could not decide which of the two would be worse.

By nine o''clock the storm had arrived in earnest. Rain hit the windows in handfuls, and the cottage creaked like the hull of a ship. Clara climbed the tower in her waterproofs to check the lens, gripping the rail as the whole structure swayed by a few centimetres, patient and enormous. Spray reached even here, a hundred feet above the rocks, and left a film of salt on the glass. The beam swept out into the darkness and turned, and each time it reached the south-west, it paused.

4 March. Ruth is worse. The doctor on the mainland has used words I did not want to hear, and she has made me promise not to leave the light for her sake. I said I would stay if she would let me carry her up the stairs to see it at dusk. She has been up there every evening this week, wrapped in two blankets, and she says the beam looks different when somebody she loves is turning it. I think it is only that I am looking at her.

17 April. Ruth died this morning at the kitchen window, with the cat on her knees and the sea lying flat and silver outside. I did not know a person could be so quiet. I wound the clock, I cleaned the lens, I wrote the log. That is what a keeper does. It is also, I discover, what a man does when he is afraid to stop.

Clara was still holding the notebook, her throat tight, when the cottage lights died. The stove ticked in the sudden darkness. She waited, counting, for the backup system to engage, and it did not. A cold dread ran down her spine. She grabbed the torch and ran for the tower, the rain whipping her face, and from the doorway she looked up. The beam had gone out. Where the light should have been, there was only a black shape against a black sky, and far out on the water, small and uncertain, a pair of red and green lights was drifting towards the reef.', 4054);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-lighthouse-diary', 3, 'Chapter 4: What the Sea Keeps', 'She did not remember crossing the yard. She remembered only the door of the control room banging against the wall, the smell of burnt plastic, and the cabinets dead and silent for the first time since she had arrived. Her torch found the cause within a minute. A wave had thrown a mat of seaweed against the cable conduit, and seawater had forced its way inside and shorted the main feed. The backup battery, which should have taken over, had failed to switch because its relay was soaked as well. "Fine," she said aloud, and her voice shook. "Fine. Then we do it the old way."

Climbing the tower in the dark took longer than she thought possible. A hundred and twelve steps, each one slick with condensation, and the whole structure shuddering around her. In the lantern room she found a small emergency lamp and a steel locker under the lens that held an independent battery pack. She hauled it out, clamped the cables onto the terminals with fingers gone clumsy with cold, and at last the lamp woke, weak and yellow at first, then steadier. The light was back. But the lens stayed still, pointing at the empty north, a lighthouse shining on nothing.

Beside the lens, in its own brackets, hung a red hand crank, stiff with thirty years of grease. Arthur had written about it in his winter pages: When everything else fails, the arms still work. Clara fitted the handle to the shaft and leaned her weight into it. The lens resisted, then moved. "One," she said. The beam slid over the black water. "Two." A full turn took a dozen heaves, and the first ten minutes were bearable. By the thirtieth minute her shoulders were burning and her hands had blistered inside her gloves. She counted aloud to keep her mind occupied, and somewhere beyond three hundred she began to talk to Arthur Penn as if he were standing at her elbow. "You did this alone, didn''t you? For years. No wonder you were bad-tempered."

The handheld radio on her belt hissed and spat. At first she heard only noise, and then a voice, young and strained, broke through. "Gull Rock light, Gull Rock light, this is the fishing vessel Marigold Two. Our engine keeps cutting out and we''ve lost the navigation screen. Are you receiving?" Clara let go of the crank with one hand and fumbled for the microphone. "Marigold Two, I hear you. I''m the engineer on the island. The main system is down, but the lamp is working. Where are you?" "I don''t know," the voice said. "Somewhere south-west. We can see the light, but the swell is huge, and I think we''re too close to the reef."

Marrow Reef. Clara''s stomach turned over, and then she understood what the pause was for, and what she had to do. Normally the cam produced the hesitation by itself, but she was turning the lens by hand, and her arms knew nothing about 214 degrees. She looked at the brass degree ring around the base of the lens. "Skipper, what''s your name?" "Jamie. Jamie Barrett." Barrett. She closed her eyes for a second. "Jamie, do you know the light at Gull Rock? Do you know how it hesitates?" There was a silence full of static. "My granddad always said to look for the stumble," the voice answered at last. "He said it shows the channel. I thought it was just a story." "It isn''t a story. Watch for it."

For the next forty minutes Clara turned the lens, and every time the beam came to 214 degrees she stopped, counted one slow second, and pushed on. Her arms shook. Her breath came in ragged gasps. Jamie reported through the static that he could see the stumble, that he was bringing the bow round, that the swell was lifting the boat like a toy. Once the radio went silent for so long that she thought she had lost him, and she heard herself say, "Please," to nobody in particular.

"I see the gap!" Jamie shouted at last. "I''m in the channel. The engine''s caught again. Keep it coming!" She kept it coming. Another turn, another pause. A cheer, thin and distorted, reached her through the speaker, and then Jamie''s voice again, calmer than before. "We''re past the reef. I can see the jetty. Thank you, whoever you are."

Clara sank onto the cold floor beside the crank with her back against the lens housing and laughed until she was crying. Her palms were bleeding. Her shoulders felt as though they had been taken apart and put back together wrongly. But somewhere beneath her a boat was tying up in the shelter of the island, and three people were alive who might easily have drowned. She thought of the man with the file and the strip of brass, who had made a promise to strangers and had kept it long after nobody was watching. If Arthur had not built that cam all those years ago, Jamie Barrett would not be standing on the jetty now. She would have had nothing to offer him but a bare light and her own good intentions.', 4768);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-lighthouse-diary', 4, 'Chapter 5: The Light Returns', 'The storm blew itself out near dawn, as if it were embarrassed by its own behaviour. Clara watched the sun rise from the gallery, wrapped in a blanket, with her hands bandaged in strips of a tea towel. The sea was still grey and heaving, but the sky behind it had turned a clean, rinsed pink, and the Marigold Two lay against the jetty with two figures on her deck, small as dolls. When Clara limped down to meet them, she found Jamie Barrett, a lanky man of twenty-five with a split lip, and his two crewmates in dripping oilskins. He took her bandaged hands in both of his and for a moment did not say anything at all.

"My granddad told me the stumble was for anyone who needed it," he said finally. "I never believed him. I thought the keeper was just an old man with a habit." "He was an engineer," Clara said, "though he never called himself one. I think he''d have liked to know the habit worked." "Granddad passed away last spring." Jamie looked up at the tower. "I think he would have been proud, one way or the other."

By noon the three men had helped her drag the damaged cable out of the conduit, and Clara spent the afternoon with a soldering iron and borrowed patience. She dried the relay, replaced the corroded fittings, sealed the conduit with marine compound, and tested the backup system until it switched over exactly as the manual said it should. When the green lights on the cabinets blinked on again, one after another, they seemed to her friendlier than before.

Then came the question she had been postponing. The diagnostic software still wanted her to recalibrate the drive and remove the cam so that the rotation would match the specification. She sat in front of the laptop for a long time with the cursor blinking. Following the rules would have been easy, and no one would have blamed her. But she had watched a boat steer through a storm by that imperfection. In her report she wrote that the hesitation at 214 degrees was a deliberate, documented feature, that it should be entered in the official characteristics of the light, and that any future maintenance must preserve it. Then she added, after a moment, a photograph of the little brass cam.

That evening, when the others had gone to the village boat to sleep, she turned to the last page of the notebook, which she had not yet reached. Arthur had written a longer entry there, dated the day before he left.

28 May. The boat comes tomorrow to take me and the cat to the mainland. The light is in the hands of the machine now, and I have made my peace with that, mostly. A machine does not get tired at three in the morning, and I will not pretend that I ever loved those hours. But a machine does not know why it turns. If you are reading this, you have been sent to find out what is wrong with it, and you have probably found the cam. Please do not think of it as a fault. It is the only thing I ever made that mattered. Keep it if you can. If you cannot, tell somebody it was there. And whoever you are, go home when the work is done and see the people who are waiting for you. I spent too many evenings watching the water when I might have been watching Ruth. The light was never really for the sea. It was for the ones on shore who needed to know that someone was awake.

Clara read it twice, then closed the notebook and sat for a while with it pressed against her chest. She had spent so much of her life arranging things so that nobody could ask anything of her, and for the first time it seemed to her that she had never been avoiding the sea at all. She had been avoiding the people who stood on the shore.

On Saturday, Joe Harding''s boat finally came for her across a calmer sea. She gave the notebook to Jamie, who accepted it as though it were made of glass. "Keep it dry," she said. "And read it to somebody." Halfway to the mainland her phone found a signal and began to buzz with a week of waiting messages. She ignored all of them but one. Her brother''s name was at the top of the screen. She pressed the call button, and when Mateo answered, sounding startled, she said, "I''m sorry I never called back. How is Dad? And tell him I''m coming on Saturday. If he''ll still have me, I''d like to go out in his boat."

Behind her, Gull Rock shrank to a white dot on the grey horizon. She did not need to look back to know that at dusk the lamp would wake and the beam would begin its slow turn, and that at the south-west, as it had done for years, it would pause for a single heartbeat, as if someone were listening. Somewhere a boat would look up and be guided home. Clara found that she was smiling, with her bandaged hands in her lap and the wind in her hair, and for once she was in no hurry to be anywhere but where she was going.', 4736);
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-lost-key', 'the-lost-key', NULL, 'default', 'approved', 'The Lost Key', 'Flashcardia Stories', 'Ana loses her flat key on her first day at a new job. She has a long, rainy day, and then a kind neighbour gives her a surprise.', 'A2', 'moss', 4, 7588, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-lost-key', 0, 'Chapter 1: A New Day', 'Ana woke up at six o''clock. Today was her first day at her new job. She was nervous, but she was also happy. She made tea and ate toast in her small kitchen.

"Today is going to be a good day," she said to herself.

She put on her best blue jacket and checked her bag. Her phone was there. Her lunch was there. She looked at the clock. It was ten past eight. The bus was going to leave at eight twenty.

Ana ran out of the flat. She closed the door behind her and hurried down the stairs. Mr. Lee, her neighbour, was on the first floor. He was watering his plants.

"Good morning, Ana!" he said. "Why are you running?"

"It is my first day at work, and I am late!" she said.

"Good luck!" he called. "You will be fine."

"Thank you!" Ana shouted. She did not stop.

The bus was full, so she stood near the door. A woman talked loudly on her phone. A boy ate a big apple. Ana looked out of the window. The sky was grey. "It will rain today," she thought. She did not have an umbrella.

The office was small and bright. It was near the river. A tall woman with a kind smile opened the door.

"You must be Ana," she said. "I am Mrs. Clark. Welcome to our travel office."

Then Mrs. Clark introduced a young woman with short black hair. "This is Lucy. She is going to show you your desk."

The morning went by fast. Ana learned the names of the customers. She learned the phone system. She answered two calls and wrote a long list of new words. Her head was full, but she felt good.

At one o''clock, Lucy stood up. "Let''s have lunch," she said. "There is a nice cafe on the corner."

"Great idea," said Ana. "I am very hungry."

She took her bag and opened it to find her wallet. Her hand moved around inside. She found her wallet, her phone, a pen and a small mirror. Then she stopped.

Where was her key?

Ana looked again. She took everything out of the bag and put it on the desk. There was no key.', 1898);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-lost-key', 1, 'Chapter 2: Where Is It?', 'Lucy looked at the things on the desk. "Is something wrong?" she asked.

"I cannot find my key," said Ana. "It is the key to my flat. It has a green tag."

"Don''t worry," said Lucy. "Think again. Where did you see it last?"

Ana closed her eyes. "This morning I made tea. Then I put on my jacket. Then I ran to the bus. I think the key was in my bag." She opened her eyes. "But I am not sure."

"Maybe it is in your jacket," said Lucy. "Do you have another key at home?"

"No," said Ana. "My landlord has one. His name is Mr. Brown. I will call him after work."

Ana checked every pocket. She found a ticket, some coins and an old shopping list. She did not find a key.

"Maybe it fell on the bus," said Lucy. "Call the bus office. They have a lost things department."

Ana called the number. A man answered. His voice was slow and tired.

"I am sorry," he said. "Nobody gave us a key today. Please call again tomorrow."

"But I need it tonight!" said Ana. "I live alone."

"Call tomorrow," the man said again, and he ended the call.

Ana put her head in her hands. Lucy gave her a cup of tea. "Eat something first," she said. "You will feel better."

At the cafe, Ana ordered a sandwich. She was so worried that she dropped her fork. Then she spilled her water on the table. A waiter came with a cloth and smiled.

"It is not your day," he said.

"It is my first day at a new job," Ana said. "And I lost my key."

"Then tomorrow will be better," said the waiter.

After lunch, Ana went back to work. She tried to smile at the customers. But she kept looking at the window. At three o''clock, a customer asked for a ticket to the sea. Ana wrote the wrong day on the form. Lucy saw the mistake and helped her fix it.

"Thank you," said Ana. "I am sorry. I am not thinking well today."

"It is only your first day," said Lucy. "Everyone makes small mistakes."

Outside, the first drops of rain were falling. Ana had no umbrella, no key, and a long afternoon in front of her.', 1971);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-lost-key', 2, 'Chapter 3: Rain and More Rain', 'At five o''clock, Mrs. Clark came to Ana''s desk. "How was your first day?" she asked.

"It was good," said Ana. She did not want to talk about the key. "I learned a lot."

"I am happy to hear that," said Mrs. Clark. "See you tomorrow."

Ana said goodbye to Lucy and went outside. The rain was heavy now. She walked to the bus station and found the lost things office. A woman was behind the desk. She looked at a long list.

"No green tag," she said. "Sorry."

Ana felt very tired. She sat on a wet bench and called her landlord. His phone rang and rang. At last, a voice said, "Hello, this is Mr. Brown''s phone. He is on holiday until Friday. Please leave a message."

"Oh, no," said Ana. She left a short message. Then she looked at her phone. The battery was almost empty. Then the screen went black.

"Great," she said. "Now I have no phone, no key and no umbrella."

She decided to go to the small cafe near her flat. Perhaps she lost the key there last week. The cafe was warm and the owner was friendly. She asked him about a key with a green tag.

"I am sorry," he said. "I did not see one."

He looked under the tables and behind the door. Then he shook his head.

Ana sat at a table by the window. She was cold, wet and hungry. She ordered soup and bread. The soup was hot and good. She watched the rain on the street.

A man at the next table was reading a newspaper and drinking coffee. A little girl was drawing a cat. Everyone looked warm and safe. Ana looked at her cold hands.

"Tomorrow I will call the landlord again," she thought. "Tonight I can ask a friend for a bed."

But her phone was dead. She did not remember her friend''s number. She did not have a plan.

When she finished her soup, it was dark. She paid and walked slowly home. She had no idea what to do. She only wanted to see her own door.', 1820);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-lost-key', 3, 'Chapter 4: A Kind Surprise', 'Ana''s building was quiet. Light came from the small windows on the stairs. She climbed to the first floor. Her feet were wet, and her bag felt heavy.

Then she heard a voice. "Ana! There you are!"

Mr. Lee was sitting on a chair in front of his door. He had a blanket on his legs and a plate in his hand. He stood up and smiled.

"Mr. Lee? Why are you here?" asked Ana.

"I am waiting for you," he said. "I have something for you."

He put his hand in his pocket. Then he held up a small key with a green tag.

Ana opened her mouth, but no words came out.

"This morning, you closed your door and ran," said Mr. Lee. "You forgot to take the key. It was still in the lock. I saw it when I came back with my newspaper."

"It was in the door all day?" said Ana. "I did not see it when I ran down the stairs."

"You were in a hurry," said Mr. Lee. "I called your name, but you were already at the bus stop."

"I took it for safety," he said. "I put it in my kitchen. I knocked on your door tonight, but you were not home. So I waited here."

Ana started to laugh. Then she started to cry a little. "I looked everywhere," she said. "I called the bus office. I walked in the rain. And the key was right here."

"I did not have your phone number," said Mr. Lee. "So I could not call you. I am sorry you had a hard day."

"It is not your fault," said Ana. "You helped me. Thank you."

"Many people forget things on a busy morning," said Mr. Lee. "It is not a problem now."

He gave her the plate. There was a big piece of apple cake on it. "This is for your first day," he said. "Congratulations on your new job."

"Thank you," said Ana. "You are very kind."

She opened her door and turned on the light. The flat was warm and quiet. She put the key on a hook next to the door.

"Tomorrow I will be careful," she said. She sat down with the cake and ate every bit. It was the best part of her very long day.', 1899);
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-night-train', 'the-night-train', NULL, 'default', 'approved', 'The Night Train', 'Flashcardia Stories', 'On a night train to a new life, Clara opens her suitcase and finds that it belongs to someone else. Can she find the owner before the train reaches Marlow?', 'B1', 'night', 4, 13964, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-night-train', 0, 'Chapter 1: The Wrong Suitcase', 'The night train to Marlow left Northbridge Station at ten o''clock, and Clara Evans was almost late. She ran along the platform with her coat open and her ticket in her hand, and she jumped through the door just as the whistle blew. A tired conductor with a grey moustache looked at her and smiled. "Carriage five, seat twenty-two," he said, checking her ticket. "You made it, miss. Ten more seconds and you would have been waving goodbye." "Thank you," Clara said, trying to catch her breath. "I really thought I had missed it."

She found her seat by the window. The carriage was warm and quiet, with soft yellow lights and only a few passengers. Clara lifted her suitcase onto the rack above her head. It was an old green suitcase with a brown strap, and it had belonged to her grandmother. Then she sat down, closed her eyes, and let out a long breath. This trip was important. Clara was a music teacher, and tomorrow morning she was starting a new job at a school in Marlow, a town she had never visited. She had sold her small flat, said goodbye to her friends, and packed her whole life into one suitcase and a violin case. Part of her felt excited. Another part felt very afraid.

The train rolled out of the city and into the dark countryside. Outside the window, the lights of the villages passed by like little stars. Clara watched them for a long time. At about eleven o''clock she began to feel cold, so she stood up to get her warm blue sweater from her suitcase. She put the suitcase on the empty seat beside her and undid the strap. The lid opened easily, and she put her hand inside. Then she stopped. Something was wrong. She looked down, and her heart almost stopped too. There was no blue sweater. There was no sheet music, no hairbrush, and no birthday present for her mother. Instead, she saw a man''s brown coat, folded very carefully. Under the coat there was a small wooden box, a pair of worn leather gloves, and a bundle of old letters tied with a red ribbon.

"This isn''t mine," Clara whispered. She checked the outside of the suitcase again. It was the same colour, the same size, and it had the same kind of strap. Even the scratch near the handle looked similar. But when she turned over the luggage tag, she saw the truth. The tag was not hers. It had only two letters written on it in black ink: A. R.

Clara sat very still, trying to think clearly. At the station there had been so many people on the platform, and everyone had been in a hurry. Somebody must have picked up her suitcase by mistake, and she had picked up theirs. The two cases were almost twins. "Okay," she said quietly. "Don''t panic. Somebody on this train has my suitcase, and I have theirs. All I have to do is find them."

She looked at the letters, but she did not take them out. They were private, and she did not want to read other people''s words. However, she could see the top envelope without touching it. It had a name on the front, written in neat, old-fashioned handwriting: Miss Helen Reed, Marlow. "Marlow," Clara said. "That''s where I''m going, too." For a moment she felt a little better. If the owner was travelling to the same town, he or she was probably on the same train. She closed the case carefully and stood up. The carriage was silent, and most of the passengers were already asleep. Clara took a deep breath, picked up the heavy green suitcase, and walked down the aisle to look for the conductor.', 3422);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-night-train', 1, 'Chapter 2: Looking for A. R.', 'The conductor was standing at the end of the carriage, writing something in a small notebook. His name badge said Mr. Harris. When Clara explained the problem, he listened carefully and scratched his moustache. "A mix-up with suitcases," he said. "It happens more often than you would think, especially on the night train. People are tired, the platform is crowded, and all the old suitcases look the same."

"Can you make an announcement?" Clara asked. "If the owner hears it, he can come to me." "I could," Mr. Harris said, "but it''s nearly midnight. Half of the passengers are sleeping, and they would not be happy with me. Besides, you can probably find him faster than a microphone can. The train has only eight carriages, and nobody can get off until we reach Fairfield at one o''clock. If you start at the front and walk to the back, you should find the person who has it." "What am I looking for?" "A green suitcase with a brown strap," he said with a small smile. "Exactly like the one you''re holding."

Clara thanked him and began her search. She went through the doors into carriage four, where a young man was playing very quietly on a guitar. He had long hair, a friendly face, and a sleeping friend on his shoulder. "Sorry," he whispered, "am I too loud?" "No, not at all," Clara said. "I''m looking for a green suitcase with a brown strap. Did you see one?" "I''m Ben," he said. "And there are lots of suitcases on this train, but I did notice one green case. An old man was carrying it on the platform. He had a grey scarf, and he looked very nervous, like he was going to a job interview. I remember him because he stopped three times to look at the departure board." "Do you know where he went?" Ben shook his head. "Sorry. He got on the train before me, and I didn''t see him again."

Clara thanked him and continued to carriage three, where an older woman sat under a reading light, knitting a long red scarf. She introduced herself as Mrs. Dalton and said that she never slept on trains. "A man with a grey scarf?" Mrs. Dalton said. She stopped her needles for a moment. "Yes, I think he walked past me about an hour ago. He was going toward the dining car. He looked like someone who had lost his best friend." "Thank you," Clara said. "That helps a lot." "Wait, dear." Mrs. Dalton put her knitting down. "If you find him, be kind. People who travel at night usually have a reason."

Clara kept walking. She checked carriage six and carriage seven, looking carefully at every rack. In carriage seven she found a green suitcase at the feet of a tall man in a grey coat who was sleeping with his mouth open. Her heart jumped, but when she looked closer, she saw that the case was newer and darker, and the tag said Quinn. The man opened one eye and looked at her angrily. "Do you need something?" he said. "No, sorry," Clara said. "Wrong suitcase."

She hurried away, feeling a little foolish. The train was slowing down, and soon she heard the tired voice of Mr. Harris on the speaker: "We are approaching Fairfield. Passengers for Fairfield, please prepare to leave the train." Clara stopped in the narrow corridor. If the old man in the grey scarf was getting off at Fairfield, she would lose him forever, and she would lose her suitcase, her sheet music, and her mother''s present. She looked at the heavy case in her hand and made a decision. "I''ll check the dining car first," she said to herself. "That''s the last place anyone has seen him."', 3463);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-night-train', 2, 'Chapter 3: The Lantern Song', 'The dining car was almost empty. A few small lamps were still lit, and behind the counter a big man in a white apron was drying cups. A sign on the wall said Tom''s Midnight Kitchen. The man looked up and smiled as Clara came in. "You look like you need some hot tea," he said. "I''m Tom. Sit down. Nobody''s waiting for the table." "Thank you, but I can''t stay," Clara said. "I''m looking for an old man with a grey scarf and a green suitcase. Have you seen him?"

Tom stopped drying the cup. "Funny thing," he said. "A man like that came in about an hour ago. He drank two cups of tea and didn''t say anything. Then he went to the window and stayed there for a long time. He''s still here, I think. He moved to the back table when we stopped." Clara looked to the back of the car, but a tall plant and some chairs were in the way. She could only see a pair of shoes under a table. She did not want to frighten the man, so she sat down at a nearer table and put the green suitcase beside her. "If he''s the owner," Clara said slowly, "I don''t know what to say. I opened his suitcase by accident. I feel terrible." "Everyone makes mistakes," Tom said, bringing her a cup of tea. "Besides, you looked inside to find your own things. That isn''t a crime."

Clara drank some tea and felt a little calmer. Then she remembered the small wooden box. She opened the suitcase again and took it out. It was beautiful. The lid was covered with tiny painted flowers, and the wood was smooth from many years of touching hands. On the side, she found a little keyhole. Attached to the red ribbon around the letters was a brass key, so small that she had not seen it before. "Do you think I should?" she asked Tom. "Well," he said, "you want to know who owns it. Maybe the box can tell you."

Clara turned the key carefully. The lid opened with a soft click, and a gentle tune began to play. It was a simple, slow melody, sweet and a little sad, like a lullaby that somebody had loved for many years. Clara knew some songs by heart because she was a musician, but she did not recognize this one. She closed her eyes and listened. Inside the lid, there was a small, faded photograph of a young woman with dark hair. She was laughing, and she was holding a lantern in a garden at night.

Behind her, a chair moved. Someone was standing up very slowly. "Excuse me," said a low, shaky voice. "Where did you get that?" Clara turned around. An old man was standing near the plant. He was thin and very tall, and his grey scarf hung loosely around his neck. His eyes were red, as if he had not slept for days. He was looking at the music box with an expression that Clara would never forget. It was a mixture of surprise, fear, and hope. "I think," she said carefully, "that it belongs to you. Are you A. R.?"

The old man opened his mouth, but no words came out. At that moment, Mrs. Dalton appeared at the dining car door with her knitting under her arm. She had followed Clara down the train because she was curious. She stopped and listened to the music. "Oh, my goodness," she said softly. "That is ''The Lantern Song''. My mother used to sing it to me when I was little." "My wife sang it too," the old man said. He sat down heavily at Clara''s table and put his hand over his mouth. "Her name was Ruth. And yes, miss, I am Arthur Reed. That is my suitcase." Tom quietly put down his cloth, and for a while nobody spoke. The little melody played until the last note, and then there was only the sound of the train moving through the dark.', 3512);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-night-train', 3, 'Chapter 4: The Blue Door', '"I am so sorry," Clara said. "I did not mean to open your suitcase. I thought it was mine." "No, no, please don''t apologize." Arthur smiled for the first time, and his whole face changed. "I made the same mistake. I opened your case an hour ago, looking for a book to read. I found a blue sweater and a lot of sheet music, and I thought, this has to belong to a musician. Then I found a note from your mother. It said, ''Good luck on your new job, Clara.'' So I knew your name." "Why didn''t you come and find me?" Arthur looked at his hands. "I was going to," he said. "But I have been alone for a long time, and every time I stood up to walk through the train, I sat down again. I thought that if you were looking for me, you would find the dining car." "And you were right," Mrs. Dalton said, smiling. "She''s a clever girl."

Tom brought a second cup of tea, and Arthur began to talk. Ruth, his wife, had died last winter after forty-five years of marriage. Their daughter Helen had left home many years before, after a terrible argument about nothing important. Arthur had been too proud to apologize, and Helen had been too angry to call. Neither of them had spoken for six years. "After Ruth died, I found the letters," Arthur said, touching the red ribbon. "She had written to Helen every year on her birthday, but she never sent them. She was waiting for me to make peace with her. I should have done it long ago. The music box was Helen''s when she was a child. Ruth always said it should go back to her one day."

"So you''re taking everything to Marlow," Clara said. "Yes. I have the address, but I haven''t told her I am coming. If I had called first, I think I would have lost my courage." Arthur shook his head. "And now I''m sitting here at one o''clock in the morning, wondering if she will even open the door." Nobody spoke for a moment. Clara thought about her own mother, who had given her a long hug at the station and said, "Be brave, Clara."

"Mr. Reed," she said, "if you don''t try, you will never know. But if you go, there is a good chance that she will be glad to see you. Nobody carries a music box across the country if the past does not matter. Maybe she has been waiting, too." "You really think so?" "I think letters like these were written to be read," Clara said, and she gave the bundle back to him with both hands.

They exchanged the suitcases. Nothing was missing from Clara''s, not even her mother''s present. The rest of the night passed quickly. Ben joined them and played ''The Lantern Song'' on his guitar after Mrs. Dalton hummed it twice. Tom made breakfast, and Mr. Harris, the conductor, found them all laughing at the back table. "Ah," he said, "I see the case of the green suitcases has been solved."

At seven o''clock, the train arrived at Marlow. The morning was bright and cold, and a light fog was rising over the roofs. Arthur stood on the platform with his suitcase in one hand and Clara''s arm in the other. "Will you walk with me to the end of the street?" he asked. "Only to the corner." "Of course," Clara said. "I''m going that way, too."

And so a nervous old man and a young music teacher walked together through the quiet streets of a town they hardly knew. At the corner, Arthur stopped in front of a small blue door. He took a deep breath, lifted his hand, and knocked. Clara did not stay to see what happened next. She did not need to. When the door opened, she heard a woman''s voice say, "Dad?", and she smiled and walked on toward her new school with her heavy green suitcase, and a simple, sweet tune in her head.', 3567);
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-saturday-market', 'the-saturday-market', NULL, 'default', 'approved', 'The Saturday Market', 'Flashcardia Stories', 'Tom helps his grandmother sell bread at the Saturday market. He learns to talk to customers, give change, and solve a small problem.', 'A2', 'clay', 4, 7522, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-saturday-market', 0, 'Chapter 1: Early Morning', 'It is Saturday, and it is still dark outside. Tom is in bed, but he is not asleep. He hears a noise in the kitchen. His grandmother is already awake.

Tom puts on his jacket and goes downstairs. The kitchen is warm and bright. It smells of fresh bread.

"Good morning, Tom," says his grandmother. "Did you sleep well?"

"Good morning, Grandma. I slept a little," says Tom. "I am excited about today."

Her name is Rose, and she has a small bakery near the river. Every Saturday she sells her bread at the market in the town square. Tom usually stays home on Saturdays. Today he is going to help her for the first time.

On the big table there are many loaves. Some are round and white. Some are long and brown. There are also small sweet rolls with sugar on top. In the middle of the table are Rose''s famous corn breads. Tom counts them.

"There are twenty-one corn breads," he says.

"Twenty are for the market," says Rose. "People love them, and they always finish first." She puts one corn bread in a paper bag under the cart. "This one is for our lunch."

Tom puts the bread in two big baskets and puts a white cloth on top of each one. Rose puts the baskets on the cart. Tom pushes the cart, and Rose walks next to him.

The street is quiet, and the morning air is cold. Tom likes the walk. The sun is coming up behind the hills. A man is opening a flower shop. He waves, and Rose waves back.

"Grandma, what do I say to the customers?" Tom asks. His hands feel cold, and it is not because of the morning.

Rose smiles. "First, say good morning. Then ask, ''What would you like today?'' That is all."

"What if I forget?"

"Then you smile and ask me," she says. "Nobody is perfect on the first day. I am going to stay next to you."

Tom takes a deep breath. The town square is not far now. He can already see the white tents.', 1828);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-saturday-market', 1, 'Chapter 2: The First Customers', 'They arrive at the square at seven o''clock. Many people are already there. Farmers put out apples, eggs, and cheese. A woman sells hot tea from a big pot. Children run between the tents.

Rose has a small table at the end of the first row, next to the apple stand. Tom helps her put a blue cloth on it. The cloth has small yellow flowers. Then they put the bread on the table in nice lines. Rose writes the prices on a card, and Tom puts the card in front.

"Look carefully," says Rose. "A white loaf is two dollars. A brown loaf is three dollars. A sweet roll is one dollar. And the corn bread is four dollars."

"Two, three, one, four," Tom says. He says it again in his head.

At eight o''clock, the first customer comes. She is an older woman with a green hat. Tom''s heart beats fast.

"Good morning," he says. His voice is very small.

"Good morning, young man," says the woman. "Are you Rose''s grandson?"

"Yes, I am. My name is Tom." He looks at Rose, and she nods. "What would you like today?"

"I would like two sweet rolls and one brown loaf, please."

Tom thinks. Two rolls are two dollars. The brown loaf is three dollars. "That is five dollars, please," he says.

"Very good," says the woman. She gives him a five-dollar note and smiles. "Thank you, Tom. You are going to be a fine baker."

Tom puts the money in the small tin box. He puts the bread in a paper bag. His hands are not cold now. He feels a little proud.

Soon more people come. A man buys a white loaf. Two girls buy sweet rolls. A boy asks, "Is this bread good?"

"It is the best bread in town," says Tom, and Rose laughs.

By nine o''clock, Tom is not afraid anymore. He says "Good morning" and "Thank you" to everybody. He knows all the prices now.

"You are doing very well," says Rose. "Now the busy time is coming. Be ready."', 1807);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-saturday-market', 2, 'Chapter 3: Giving Change', 'By ten o''clock the square is full. The line in front of the table is long. Rose puts the bread in bags, and Tom takes the money.

A tall man in a blue coat comes to the table. "I would like two white loaves, please," he says.

"That is four dollars," says Tom.

The man gives him a ten-dollar note. Tom stops. The bread costs four dollars, but the note is for ten. How much money must he give back?

Rose is busy with another customer. Tom takes a breath. "Ten minus four," he says quietly. He counts with his fingers. "Six dollars."

He opens the tin box and gives the man six dollars. The man counts the money and nods. "Perfect. Thank you, young man."

A few minutes later, a boy buys one white loaf and one sweet roll. That is three dollars. The boy gives Tom five dollars. Tom is tired, and he is in a hurry. He gives the boy three dollars back.

"Wait, Tom," says Rose. "Count again."

Tom looks at the money. His face turns red. "I am sorry," he says to the boy. "Here are two dollars more."

"No problem," says the boy, and he runs away with his bread.

"Here is a good trick," says Rose. "Start at the price. The price is three. Then count up to the money he gave you. Four, five. That is two dollars."

"Three, four, five," says Tom. "Two dollars. I understand."

After that, Tom counts every time. He does not make a mistake again. Rose is happy, and the line gets shorter.

At eleven o''clock, a woman buys the last corn bread. Tom looks in the baskets. They are empty of corn bread.

Then an old man with a gray hat comes. He walks slowly. "Good morning," he says. "I would like a corn bread, please. Today is my wife''s birthday, and it is her favorite."

Tom''s heart feels heavy. "I am very sorry," he says. "We have no corn bread today."

The old man looks sad. "Oh," he says. "That is a pity."

Tom looks at Rose. She says nothing. She only looks at him, and she waits.', 1884);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-saturday-market', 3, 'Chapter 4: A Good Idea', 'Tom thinks very fast. He does not want the old man to leave without a gift for his wife. There are white loaves and sweet rolls, but they are not her favorite.

Then he remembers something. "Please wait one minute, sir," he says.

Tom goes behind the table and finds the paper bag under the cart. The corn bread from the morning is still there. It is the last one in the whole market.

"Grandma," he says quietly, "this is our lunch. Can I sell it to Mr. Hill? It is his wife''s birthday."

Rose smiles. She is very proud, but Tom does not see it. "It is your lunch too," she says. "You decide."

"Then I want to give it to him," says Tom.

He takes the corn bread out of the bag and gives it to the old man. "Here you are, sir. It is four dollars, please."

The old man looks surprised. Then he smiles. He gives Tom a five-dollar note. Tom counts carefully: four, five. "Here is one dollar for you," he says.

"Thank you, young man," says the old man. "You are very kind. My wife is going to be so happy. Please tell your grandmother that her bread is the best, and so is her helper."

Tom laughs, and his face turns red again.

The rest of the morning goes quickly. At one o''clock, there is only one white loaf on the table. Tom sells it to a girl with a red bag. Then the table is empty, and the market is quiet.

"Now we are hungry," says Rose. She buys cheese and apples from a farmer. Rose and Tom sit on a small bench and eat sweet rolls with the cheese. It is a simple lunch, but Tom thinks it is very good.

After lunch they open the tin box and count the money together. There are ninety-five dollars. Tom has never seen so much money in one box.

"You worked like a real baker today," says Rose. She gives him ten dollars. "This is for you."

Tom looks at the money and smiles. Then he pushes the empty cart home. His legs are tired, but he feels strong and happy.

"Grandma," he says, "can I come next Saturday?"

"Of course," says Rose. "Next time, maybe you can help me make the bread too."', 2003);
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-second-interview', 'the-second-interview', NULL, 'default', 'approved', 'The Second Interview', 'Flashcardia Stories', 'After a promising first interview, Marta is called back and finds that the director is an old friend she once let down, and that the job is not what it seemed. She must decide what she really wants from her career and her life.', 'B2', 'plum', 4, 21228, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-second-interview', 0, 'Chapter 1: The Call', 'The phone rang while Marta was standing in the kitchen, waiting for the kettle to boil, and for a moment she simply let it ring. She had spent two days pretending not to wait for this call. Ever since the first interview at Northlight Logistics on Monday, she had checked her screen so often that her brother Daniel had started to tease her. "It''s a phone, not a crystal ball," he had said over dinner. Now the number glowed against the counter, and she suddenly wished she had never sent in her application.

"Marta Ruiz speaking." "Good morning, Ms. Ruiz. It''s Peter Hale from Northlight. I hope I''m not catching you at a bad moment." His voice was warm and unhurried, exactly as she remembered it from Monday. "I''m calling because the team was very impressed with you. We would like to invite you to a second interview on Thursday at nine, at our regional hub on Dockside Road. You''ll be meeting the director of the division." "The director," Marta repeated. "Of course. I''d be glad to." "Excellent. She likes to keep these conversations small and direct, so there''s no need to prepare a presentation. Just bring yourself."

She thanked him twice, which she knew was once too often, and hung up. Then she stood very still. The first interview had gone better than she had dared to hope. Mr. Hale and a quiet woman from the finance department had asked about her seven years at Fenwick Freight, about the night shifts she had reorganised, about the route software she had talked her bosses into buying. Somewhere in the middle of it she had stopped reciting her answers and started simply talking, and she had noticed the two of them leaning forward in their chairs. She had walked out into the cold afternoon feeling lighter than she had in months.

And yet, by the time the kettle clicked off, that lightness had turned into something more complicated. Marta had always been good at her job, and that was exactly the problem. At thirty-four she managed forty drivers, three dispatchers and an endless river of complaints, and she did it so competently that nobody ever suggested she might want something different. Her promotions had arrived like polite handshakes: deserved, predictable and strangely empty. If she had been a little less reliable, she sometimes thought, someone might have stopped to ask her what she actually wanted.

That evening she told Daniel the news over a bowl of pasta he had cooked badly. "A second interview," he said, pointing his fork at her. "That''s fantastic. So why do you look as if somebody has died?" "I don''t know," she said. "I think I''m afraid of getting it. Does that make sense?" "Not even slightly." She laughed, but the laugh faded quickly. "The salary is almost double what I earn now, and the title is Senior Operations Lead. On paper it''s everything I''ve been working toward. I just keep wondering why I''m not more excited." "Maybe you are excited," Daniel said, shrugging. "Excitement and fear feel the same from the inside. You''ve just never let yourself find out which one it is."

Later, lying awake, she thought about the decisions she had made when she was young, and in particular about one she had made in a hurry, on a rainy night, and had never discussed with anyone. If she had chosen differently that night, she would not be lying here counting the cracks in her ceiling. She would be somewhere else entirely, perhaps happier, perhaps ruined. There was no way to know, and that uncertainty had followed her for years like a quiet shadow that only grew longer when she was tired.

Thursday arrived grey and drizzling. She put on her navy suit, the one she kept for difficult meetings, and took the bus because parking near the docks was impossible. The regional hub turned out to be a long, low building of glass and steel beside an enormous warehouse, with a row of delivery trucks parked in front. They looked tired. Two of them had been left with their rear doors open, as though somebody had walked away in the middle of loading them and never come back.

Inside, the reception area was strangely quiet. A young man at the desk checked her name without lifting his eyes from his screen. Behind him, along the wall, stood a tower of cardboard boxes, and on top of the boxes someone had left a framed photograph of a team in matching jackets, lying face down. The noticeboard beside the lift was almost bare. Only one sheet remained, pinned crookedly, with a single line printed in bold: "Staff consultation, Friday, 3 p.m."

"Third floor," the young man said at last. "She''s expecting you." Marta stood in the lift watching the numbers climb and felt the odd sensation of having walked into a story whose first pages she had missed. When the doors opened, a corridor stretched ahead of her, and at the end of it a door stood slightly open, with a nameplate she could not read from that distance. She smoothed her jacket, took a deep breath and walked toward it, telling herself that nothing could possibly surprise her now. It was the first of many things she would be wrong about that day.', 5055);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-second-interview', 1, 'Chapter 2: An Old Name', 'The woman standing at the window with her back to the door was tall, and she wore her dark hair cut short. "Come in, Ms. Ruiz," she said without turning around. "Please sit down. I''ll be with you in a moment." Marta took the chair facing the desk and placed her folder on her knees. The office was bare and orderly, with no photographs, only a whiteboard covered in numbers that someone had half erased. On the desk, a brass nameplate caught the grey light: C. Whitaker, Director of Regional Operations. Marta read it once, then again, and felt the floor tilt slightly beneath her.

Then the woman turned around. "Hello, Marta." Eleven years had sharpened Claire Whitaker''s face, but her eyes were exactly the same, alert and a little amused, the eyes of someone who always seemed to be a step ahead of the conversation. "Claire," Marta said, and her voice came out smaller than she had intended. "I wondered whether you would recognise the name. I nearly asked Peter to warn you, but I thought you would perform better if you had no time to rehearse." "That seems unfair." "Perhaps," Claire said, sitting down. "Business usually is."

Neither of them mentioned the past at first, but it sat in the room between them like a third person. They had met at university, two business students who were both too stubborn to be bored, and in their final year they had designed a plan together: a small delivery cooperative, called Two Wheels, that would serve the neighbourhood shops the big carriers ignored. They had won a modest grant. They had found a lender. The loan was to be signed on a Friday morning. That same week, Fenwick Freight had offered Marta a salary, a pension and a desk, and her father, who had just lost his own job, had cried quietly at the kitchen table when she told him about it. On Thursday night, in the rain, she had called Claire and said she could not do it. Claire had signed alone. The business had lasted two years and closed owing money. They had not spoken since, and Marta had written Claire two emails over the years and deleted both before sending.

"Let''s do the interview," Claire said, opening a thin file. "I have read yours. I have some questions, and I would like honest answers." She asked how Marta dealt with a team that did not trust its managers. She asked what she did when a client demanded the impossible, and whether she had ever cut corners to keep a deadline. Marta answered carefully at first, then more freely, because Claire''s questions were exactly the kind she would have asked herself. Finally Claire said, "Tell me about a time you had to deliver bad news."

Marta thought for a moment. "Two years ago Fenwick closed its night depot. Twelve drivers lost their shifts. My boss wanted to send an email, and I refused. I told each of them face to face, and I spent the next three weeks finding them other routes. Nine of them kept their jobs. The other three I couldn''t help, and I still think about them." Claire nodded slowly, as though a doubt had just been settled. "Good," she said. "That''s why you''re here."

She closed the file and folded her hands. "Now let me tell you what the job really is. The advertisement says Senior Operations Lead. It doesn''t say that Northlight decided in September to close this hub. That decision was made at head office before I even arrived, and it won''t be reversed. A hundred and forty people work in this building. Their contracts will be transferred, or terminated, or bought out, and the work will be moved to a larger centre two hundred miles from here. They will be told on Friday. The person I hire will manage the wind-down, negotiate the packages and hand over the keys by March. Head office uses the word ''smoothly'' a great deal."

Marta said nothing. The open truck doors, the face-down photograph, the empty noticeboard: all of it fell into place at once, and she was almost ashamed of how long it had taken her to read between the lines. "You couldn''t put that in the advertisement," she said finally. "No. There were legal reasons, and, to be honest, cowardice. If I had written it plainly, nobody competent would have applied." Claire''s jaw tightened. "I didn''t choose this, Marta. I was brought in to carry it out. I can only choose who stands next to me while I do it."

"Why me?" "Because I have followed your career," Claire said, more quietly. "Because I know that if somebody has to do this, I want it done by a person who will look those people in the eye. And because..." She stopped and looked toward the window. "Because I wanted to see you again, and I was too proud to call." Marta felt three things at once, anger, guilt and an unwelcome flicker of flattery, and could not tell which was the strongest. "You could have called me years ago," she said. "So could you," Claire replied, and neither of them could argue with that.

Claire pushed a sealed envelope across the desk. "It''s a good offer, better than anything you''ll see elsewhere. You have until Monday at noon. But before you decide, I want you to walk through the building. Talk to anyone you like. I''ve told the staff you are an external consultant, which is not exactly a lie." Marta stood up, her knees not quite steady, and took the envelope. At the door she turned. "Is this a test?" she asked. "No," Claire said, and for the first time she almost smiled. "If it were a test, I would have made it easier to pass."', 5400);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-second-interview', 2, 'Chapter 3: The Floor', 'Marta did not open the envelope. She put it in her bag and rode the lift down to the ground floor, where a heavy door led from the offices into the warehouse, and the moment she stepped through it, the silence of the reception area vanished. Forklifts hummed between towering shelves, scanners beeped, and somewhere a radio was playing an old song badly. The air smelled of cardboard, oil and strong coffee. It was a smell she knew better than any perfume, and it surprised her how much it moved her.

"You look lost," said a voice behind her. The man was in his fifties, broad-shouldered, with a yellow vest and a pencil behind his ear. His badge read Tom Okafor, Shift Supervisor. "You must be the consultant. Everybody''s been whispering about you since eight o''clock. Come on, I''ll show you around. Nobody ever sees the floor unless something has gone wrong." He said it without bitterness, as a simple fact, and began to walk. Marta followed.

Over the next two hours, Tom showed her everything. He had worked here for twenty-four years, he told her, since the days when the building had been half its size, and he knew the name of every person on the floor and most of their children. He introduced her to Priya, a young woman who drove a forklift by day and studied accountancy at night, and to an old driver called Walter who had never missed a Saturday delivery to the market stalls. "They think we don''t know," Tom said quietly, nodding at the office windows above them. "Nobody has said it, but you can feel it, like weather. Boxes in reception. Meetings behind glass. We''re not stupid." Marta swallowed and said nothing. She was not sure she had the right to speak.

What she noticed, though, was the parcels. The big contracts, pallets bound for supermarkets and factories, were mostly gone already, and the loading bays for them stood half empty. But along the east wall hundreds of small packages were being sorted into crates, each marked with a handwritten street name: books for a shop on Mill Lane, flowers for a florist, spare parts for a bicycle repairman, cakes for a café that ordered every morning. "Same-day local," Tom explained. "Head office hates it. Too many small stops, they say. But those shops would die without us. Half of them have been our customers for twenty years." Marta stared at the crates. She felt something she had not felt for a very long time, a quick, bright tug of recognition, as if she had found an old drawing at the back of a drawer. This was Two Wheels. This was exactly what she and Claire had once sketched on the back of a pizza box.

At one o''clock she sat alone in the canteen with a cup of terrible coffee and, out of habit, began scribbling figures on a paper napkin: stops per route, fuel, hours, a rough cost per parcel. The numbers were messy, because the routes had never been planned properly, only inherited. But underneath the mess she could see a shape. Reorganised, with the right software and a much smaller building, this part of the business might not merely survive. It might actually make money. She stared at the napkin until her coffee went cold.

Then she called Daniel. She told him everything in a rush, the offer, Claire, the closure, the napkin, and he listened without interrupting, which was unusual for him. When she had finished, he was quiet for a moment. "Can I ask you something?" he said. "Not what you should want, or what Dad would want, or what looks good on paper. What do you want?" Marta looked at the busy floor through the canteen window. "I think," she said slowly, "I''ve spent eleven years making sure I would never have to answer that." "And now?" "Now I''m afraid I already know."

She remembered the rainy night again, and this time she let herself remember it properly. She had stood at a bus shelter with the phone pressed against her ear, telling Claire that the job was too good to refuse and that she was sorry, and Claire had said nothing at all for a long time before saying, "Okay." That single quiet word had been worse than any shouting. Marta had told herself for years that she had chosen security out of wisdom. Sitting here, with the smell of cardboard around her, she finally admitted that she had chosen it out of fear. If she had been braver then, she thought, she would have saved herself a decade of waiting for permission.

Claire found her there at six, after the evening shift had begun. She sat down on the other side of the table, took off her jacket, and looked at the napkin without comment for a long time. "I have one card left," she said finally. "Head office will hear an alternative proposal if it reaches them by Monday at noon, with real numbers, a real plan and a real person behind it. I can''t write it. I''m too close, and I''m not allowed to look as though I''m resisting. If you take the job, you''ll close this place, and you''ll do it well. I''m not asking you to rescue me, Marta. I''m asking you to tell me what you want."

Marta folded the napkin and put it carefully in her pocket. "Give me the weekend," she said, "and everything you have on the local routes. And Claire, I''m not saying yes to anything yet." "I know," said Claire, almost smiling. "But you haven''t said no, either, and you''re not walking away." Outside, the rain had started again, but for the first time all day Marta did not mind it.', 5341);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-second-interview', 3, 'Chapter 4: What She Wanted', 'The weekend vanished into a blur of coffee, spreadsheets and burning the midnight oil. Marta turned her kitchen table into a command centre, and Daniel, who claimed to understand nothing about logistics, kept her alive with sandwiches and terrible jokes. Tom sent her six years of route data from his own battered laptop. Priya called on Saturday night, nervous but determined, to explain how the sorting could be done in half the time if the crates were organised by neighbourhood instead of by driver. Even Walter phoned, to tell her which shopkeepers paid late. By Sunday morning the plan had a name, Dockside Local, and a skeleton that held.

The idea was simple, and Marta had learned that simple ideas were usually the ones that had been overlooked. Instead of closing the whole hub, Northlight would keep a small part of it, the eastern loading bays and one floor of offices, and turn it into a same-day delivery centre for independent businesses within thirty miles. The routes would be rebuilt, the vans shared, the apprentices kept. Sixty-two jobs could be saved. The rest of the staff would be offered first choice of positions at the new centre, paid training, or fair packages negotiated in good faith and not decided in a hurry behind glass. It would not be a miracle. It would, however, break even within a year, and after that it might actually grow.

On Sunday night, Marta printed the final pages and sat looking at the unopened envelope on her desk. She had never read the offer. She suspected that if she did, she might change her mind, and that was precisely why she left it sealed. Instead she wrote two short emails. The first was to Fenwick Freight, a resignation, polite and clear, and she was surprised that her hands did not shake when she pressed the button. The second was to Claire, and it said only, "I''m ready."

At noon on Monday, Marta sat beside Claire in a glass meeting room while six faces appeared on a large screen. The chairman, an older man called Mr. Grant, had a voice like cold iron. He listened to the presentation without moving, then asked the question Marta had expected. "Ms. Ruiz, you are not an employee of this company. You are asking us to reverse a decision that has already been made, on the strength of one weekend''s work. Why should we trust you?"

Marta felt her heart pounding, but her voice came out steady. "You shouldn''t trust me, Mr. Grant. You should trust the numbers, and I have shown you every one of them, including the ones that don''t flatter me. But since you asked, I''ll be honest about something else. On Thursday I was offered the job of closing this hub, with a salary nearly double my current one. I have turned it down. I won''t be the person who locks these doors. I will be the person who tries to prove they should stay open, and if I fail, you will have lost nothing but a few months and a modest budget."

The screen was silent for what felt like an hour. Then a woman at the far end, who had said nothing at all, leaned toward her camera. "The same-day figures are better than I expected," she said. "I would like to see a six-month pilot." Mr. Grant''s mouth tightened, but the nod that followed was unmistakable. By one o''clock the decision had been recorded: the hub would stay open in a reduced form, the pilot would begin in January, and Marta Ruiz would lead it. Claire switched off the screen, and for a moment the two of them simply sat there, unable to speak.

On Friday at three o''clock the staff consultation took place in the canteen, and it was nothing like the meeting everyone had feared. Claire stood in front of a hundred and forty people and told them the truth: what had been decided, what had been changed, and what was still uncertain. She did not use the word "smoothly" once. There was shouting, and there were tears, and Priya asked three sharp questions that nobody could answer yet. But when Tom stood up at the end and said, "Right then, who wants to start on the routes?", more than half the room raised their hands.

That evening, when the building had emptied, Marta found Claire on the loading dock, watching the lights of the last trucks leave one by one. For a long while neither of them spoke. "I owe you an apology," Marta said at last. "For the night I backed out. I told myself I was being sensible, but I was just scared, and you paid for it." Claire shook her head slowly. "I was angry for a long time," she said. "Then I got tired of being angry, and it turned out to be a blessing in disguise. Everything I learned from losing Two Wheels, I used here. Maybe we both needed the long way round." She held out her hand, and Marta, instead of shaking it, hugged her.

On the first Monday of January, Marta arrived at the hub before sunrise. The pay was much lower than the salary she had refused, her new office was a converted storeroom with a broken heater, and she could not remember the last time she had been so happy. Tom was waiting at the east door with a ring of keys. "Welcome to Dockside Local, boss," he said, pressing them into her palm. Behind him, the first vans were already warming up, their headlights cutting through the dark. Marta lifted the great steel shutter, and the cold morning air rushed in. If she had never walked into that building on a rainy Thursday, she would still be waiting for permission. Instead she was standing exactly where she wanted to be, and she was not afraid at all.', 5432);
INSERT OR IGNORE INTO books (id, slug, owner_id, origin, status, title, author, description, level, cover, chapter_count, char_count, created_at) VALUES ('default-the-speckled-band', 'the-speckled-band', NULL, 'default', 'approved', 'The Adventure of the Speckled Band', 'Arthur Conan Doyle', 'A frightened young woman asks Sherlock Holmes to investigate her sister''s mysterious death in an old country house. Holmes and Watson uncover a deadly secret in one of the most famous detective stories ever written.', 'B2', 'slate', 6, 52896, '2026-12-14T00:00:00.000Z');
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-speckled-band', 0, 'Part 1', 'On glancing over my notes of the seventy odd cases in which I have during the last eight years studied the methods of my friend Sherlock Holmes, I find many tragic, some comic, a large number merely strange, but none commonplace; for, working as he did rather for the love of his art than for the acquirement of wealth, he refused to associate himself with any investigation which did not tend towards the unusual, and even the fantastic. Of all these varied cases, however, I cannot recall any which presented more singular features than that which was associated with the well-known Surrey family of the Roylotts of Stoke Moran. The events in question occurred in the early days of my association with Holmes, when we were sharing rooms as bachelors in Baker Street. It is possible that I might have placed them upon record before, but a promise of secrecy was made at the time, from which I have only been freed during the last month by the untimely death of the lady to whom the pledge was given. It is perhaps as well that the facts should now come to light, for I have reasons to know that there are widespread rumours as to the death of Dr. Grimesby Roylott which tend to make the matter even more terrible than the truth.

It was early in April in the year ’83 that I woke one morning to find Sherlock Holmes standing, fully dressed, by the side of my bed. He was a late riser, as a rule, and as the clock on the mantelpiece showed me that it was only a quarter-past seven, I blinked up at him in some surprise, and perhaps just a little resentment, for I was myself regular in my habits.

“Very sorry to knock you up, Watson,” said he, “but it’s the common lot this morning. Mrs. Hudson has been knocked up, she retorted upon me, and I on you.”

“What is it, then—a fire?”

“No; a client. It seems that a young lady has arrived in a considerable state of excitement, who insists upon seeing me. She is waiting now in the sitting-room. Now, when young ladies wander about the metropolis at this hour of the morning, and knock sleepy people up out of their beds, I presume that it is something very pressing which they have to communicate. Should it prove to be an interesting case, you would, I am sure, wish to follow it from the outset. I thought, at any rate, that I should call you and give you the chance.”

“My dear fellow, I would not miss it for anything.”

I had no keener pleasure than in following Holmes in his professional investigations, and in admiring the rapid deductions, as swift as intuitions, and yet always founded on a logical basis with which he unravelled the problems which were submitted to him. I rapidly threw on my clothes and was ready in a few minutes to accompany my friend down to the sitting-room. A lady dressed in black and heavily veiled, who had been sitting in the window, rose as we entered.

“Good-morning, madam,” said Holmes cheerily. “My name is Sherlock Holmes. This is my intimate friend and associate, Dr. Watson, before whom you can speak as freely as before myself. Ha! I am glad to see that Mrs. Hudson has had the good sense to light the fire. Pray draw up to it, and I shall order you a cup of hot coffee, for I observe that you are shivering.”

“It is not cold which makes me shiver,” said the woman in a low voice, changing her seat as requested.

“What, then?”

“It is fear, Mr. Holmes. It is terror.” She raised her veil as she spoke, and we could see that she was indeed in a pitiable state of agitation, her face all drawn and grey, with restless frightened eyes, like those of some hunted animal. Her features and figure were those of a woman of thirty, but her hair was shot with premature grey, and her expression was weary and haggard. Sherlock Holmes ran her over with one of his quick, all-comprehensive glances.

“You must not fear,” said he soothingly, bending forward and patting her forearm. “We shall soon set matters right, I have no doubt. You have come in by train this morning, I see.”

“You know me, then?”

“No, but I observe the second half of a return ticket in the palm of your left glove. You must have started early, and yet you had a good drive in a dog-cart, along heavy roads, before you reached the station.”

The lady gave a violent start and stared in bewilderment at my companion.

“There is no mystery, my dear madam,” said he, smiling. “The left arm of your jacket is spattered with mud in no less than seven places. The marks are perfectly fresh. There is no vehicle save a dog-cart which throws up mud in that way, and then only when you sit on the left-hand side of the driver.”

“Whatever your reasons may be, you are perfectly correct,” said she. “I started from home before six, reached Leatherhead at twenty past, and came in by the first train to Waterloo. Sir, I can stand this strain no longer; I shall go mad if it continues. I have no one to turn to—none, save only one, who cares for me, and he, poor fellow, can be of little aid. I have heard of you, Mr. Holmes; I have heard of you from Mrs. Farintosh, whom you helped in the hour of her sore need. It was from her that I had your address. Oh, sir, do you not think that you could help me, too, and at least throw a little light through the dense darkness which surrounds me? At present it is out of my power to reward you for your services, but in a month or six weeks I shall be married, with the control of my own income, and then at least you shall not find me ungrateful.”

Holmes turned to his desk and, unlocking it, drew out a small case-book, which he consulted.

“Farintosh,” said he. “Ah yes, I recall the case; it was concerned with an opal tiara. I think it was before your time, Watson. I can only say, madam, that I shall be happy to devote the same care to your case as I did to that of your friend. As to reward, my profession is its own reward; but you are at liberty to defray whatever expenses I may be put to, at the time which suits you best. And now I beg that you will lay before us everything that may help us in forming an opinion upon the matter.”

“Alas!” replied our visitor, “the very horror of my situation lies in the fact that my fears are so vague, and my suspicions depend so entirely upon small points, which might seem trivial to another, that even he to whom of all others I have a right to look for help and advice looks upon all that I tell him about it as the fancies of a nervous woman. He does not say so, but I can read it from his soothing answers and averted eyes. But I have heard, Mr. Holmes, that you can see deeply into the manifold wickedness of the human heart. You may advise me how to walk amid the dangers which encompass me.”

“I am all attention, madam.”

“My name is Helen Stoner, and I am living with my stepfather, who is the last survivor of one of the oldest Saxon families in England, the Roylotts of Stoke Moran, on the western border of Surrey.”

Holmes nodded his head. “The name is familiar to me,” said he.

“The family was at one time among the richest in England, and the estates extended over the borders into Berkshire in the north, and Hampshire in the west. In the last century, however, four successive heirs were of a dissolute and wasteful disposition, and the family ruin was eventually completed by a gambler in the days of the Regency. Nothing was left save a few acres of ground, and the two-hundred-year-old house, which is itself crushed under a heavy mortgage. The last squire dragged out his existence there, living the horrible life of an aristocratic pauper; but his only son, my stepfather, seeing that he must adapt himself to the new conditions, obtained an advance from a relative, which enabled him to take a medical degree and went out to Calcutta, where, by his professional skill and his force of character, he established a large practice. In a fit of anger, however, caused by some robberies which had been perpetrated in the house, he beat his native butler to death and narrowly escaped a capital sentence. As it was, he suffered a long term of imprisonment and afterwards returned to England a morose and disappointed man.

“When Dr. Roylott was in India he married my mother, Mrs. Stoner, the young widow of Major-General Stoner, of the Bengal Artillery. My sister Julia and I were twins, and we were only two years old at the time of my mother’s re-marriage. She had a considerable sum of money—not less than £ 1000 a year—and this she bequeathed to Dr. Roylott entirely while we resided with him, with a provision that a certain annual sum should be allowed to each of us in the event of our marriage. Shortly after our return to England my mother died—she was killed eight years ago in a railway accident near Crewe. Dr. Roylott then abandoned his attempts to establish himself in practice in London and took us to live with him in the old ancestral house at Stoke Moran. The money which my mother had left was enough for all our wants, and there seemed to be no obstacle to our happiness.', 8956);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-speckled-band', 1, 'Part 2', '“But a terrible change came over our stepfather about this time. Instead of making friends and exchanging visits with our neighbours, who had at first been overjoyed to see a Roylott of Stoke Moran back in the old family seat, he shut himself up in his house and seldom came out save to indulge in ferocious quarrels with whoever might cross his path. Violence of temper approaching to mania has been hereditary in the men of the family, and in my stepfather’s case it had, I believe, been intensified by his long residence in the tropics. A series of disgraceful brawls took place, two of which ended in the police-court, until at last he became the terror of the village, and the folks would fly at his approach, for he is a man of immense strength, and absolutely uncontrollable in his anger.

“Last week he hurled the local blacksmith over a parapet into a stream, and it was only by paying over all the money which I could gather together that I was able to avert another public exposure. He had no friends at all save the wandering gipsies, and he would give these vagabonds leave to encamp upon the few acres of bramble-covered land which represent the family estate, and would accept in return the hospitality of their tents, wandering away with them sometimes for weeks on end. He has a passion also for Indian animals, which are sent over to him by a correspondent, and he has at this moment a cheetah and a baboon, which wander freely over his grounds and are feared by the villagers almost as much as their master.

“You can imagine from what I say that my poor sister Julia and I had no great pleasure in our lives. No servant would stay with us, and for a long time we did all the work of the house. She was but thirty at the time of her death, and yet her hair had already begun to whiten, even as mine has.”

“Your sister is dead, then?”

“She died just two years ago, and it is of her death that I wish to speak to you. You can understand that, living the life which I have described, we were little likely to see anyone of our own age and position. We had, however, an aunt, my mother’s maiden sister, Miss Honoria Westphail, who lives near Harrow, and we were occasionally allowed to pay short visits at this lady’s house. Julia went there at Christmas two years ago, and met there a half-pay major of marines, to whom she became engaged. My stepfather learned of the engagement when my sister returned and offered no objection to the marriage; but within a fortnight of the day which had been fixed for the wedding, the terrible event occurred which has deprived me of my only companion.”

Sherlock Holmes had been leaning back in his chair with his eyes closed and his head sunk in a cushion, but he half opened his lids now and glanced across at his visitor.

“Pray be precise as to details,” said he.

“It is easy for me to be so, for every event of that dreadful time is seared into my memory. The manor-house is, as I have already said, very old, and only one wing is now inhabited. The bedrooms in this wing are on the ground floor, the sitting-rooms being in the central block of the buildings. Of these bedrooms the first is Dr. Roylott’s, the second my sister’s, and the third my own. There is no communication between them, but they all open out into the same corridor. Do I make myself plain?”

“Perfectly so.”

“The windows of the three rooms open out upon the lawn. That fatal night Dr. Roylott had gone to his room early, though we knew that he had not retired to rest, for my sister was troubled by the smell of the strong Indian cigars which it was his custom to smoke. She left her room, therefore, and came into mine, where she sat for some time, chatting about her approaching wedding. At eleven o’clock she rose to leave me, but she paused at the door and looked back.

“‘Tell me, Helen,’ said she, ‘have you ever heard anyone whistle in the dead of the night?’

“‘Never,’ said I.

“‘I suppose that you could not possibly whistle, yourself, in your sleep?’

“‘Certainly not. But why?’

“‘Because during the last few nights I have always, about three in the morning, heard a low, clear whistle. I am a light sleeper, and it has awakened me. I cannot tell where it came from—perhaps from the next room, perhaps from the lawn. I thought that I would just ask you whether you had heard it.’

“‘No, I have not. It must be those wretched gipsies in the plantation.’

“‘Very likely. And yet if it were on the lawn, I wonder that you did not hear it also.’

“‘Ah, but I sleep more heavily than you.’

“‘Well, it is of no great consequence, at any rate.’ She smiled back at me, closed my door, and a few moments later I heard her key turn in the lock.”

“Indeed,” said Holmes. “Was it your custom always to lock yourselves in at night?”

“Always.”

“And why?”

“I think that I mentioned to you that the Doctor kept a cheetah and a baboon. We had no feeling of security unless our doors were locked.”

“Quite so. Pray proceed with your statement.”

“I could not sleep that night. A vague feeling of impending misfortune impressed me. My sister and I, you will recollect, were twins, and you know how subtle are the links which bind two souls which are so closely allied. It was a wild night. The wind was howling outside, and the rain was beating and splashing against the windows. Suddenly, amid all the hubbub of the gale, there burst forth the wild scream of a terrified woman. I knew that it was my sister’s voice. I sprang from my bed, wrapped a shawl round me, and rushed into the corridor. As I opened my door I seemed to hear a low whistle, such as my sister described, and a few moments later a clanging sound, as if a mass of metal had fallen. As I ran down the passage, my sister’s door was unlocked, and revolved slowly upon its hinges. I stared at it horror-stricken, not knowing what was about to issue from it. By the light of the corridor-lamp I saw my sister appear at the opening, her face blanched with terror, her hands groping for help, her whole figure swaying to and fro like that of a drunkard. I ran to her and threw my arms round her, but at that moment her knees seemed to give way and she fell to the ground. She writhed as one who is in terrible pain, and her limbs were dreadfully convulsed. At first I thought that she had not recognised me, but as I bent over her she suddenly shrieked out in a voice which I shall never forget, ‘Oh, my God! Helen! It was the band! The speckled band!’ There was something else which she would fain have said, and she stabbed with her finger into the air in the direction of the Doctor’s room, but a fresh convulsion seized her and choked her words. I rushed out, calling loudly for my stepfather, and I met him hastening from his room in his dressing-gown. When he reached my sister’s side she was unconscious, and though he poured brandy down her throat and sent for medical aid from the village, all efforts were in vain, for she slowly sank and died without having recovered her consciousness. Such was the dreadful end of my beloved sister.”

“One moment,” said Holmes, “are you sure about this whistle and metallic sound? Could you swear to it?”

“That was what the county coroner asked me at the inquiry. It is my strong impression that I heard it, and yet, among the crash of the gale and the creaking of an old house, I may possibly have been deceived.”

“Was your sister dressed?”

“No, she was in her night-dress. In her right hand was found the charred stump of a match, and in her left a match-box.”

“Showing that she had struck a light and looked about her when the alarm took place. That is important. And what conclusions did the coroner come to?”

“He investigated the case with great care, for Dr. Roylott’s conduct had long been notorious in the county, but he was unable to find any satisfactory cause of death. My evidence showed that the door had been fastened upon the inner side, and the windows were blocked by old-fashioned shutters with broad iron bars, which were secured every night. The walls were carefully sounded, and were shown to be quite solid all round, and the flooring was also thoroughly examined, with the same result. The chimney is wide, but is barred up by four large staples. It is certain, therefore, that my sister was quite alone when she met her end. Besides, there were no marks of any violence upon her.”

“How about poison?”

“The doctors examined her for it, but without success.”

“What do you think that this unfortunate lady died of, then?”

“It is my belief that she died of pure fear and nervous shock, though what it was that frightened her I cannot imagine.”

“Were there gipsies in the plantation at the time?”', 8667);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-speckled-band', 2, 'Part 3', '“Yes, there are nearly always some there.”

“Ah, and what did you gather from this allusion to a band—a speckled band?”

“Sometimes I have thought that it was merely the wild talk of delirium, sometimes that it may have referred to some band of people, perhaps to these very gipsies in the plantation. I do not know whether the spotted handkerchiefs which so many of them wear over their heads might have suggested the strange adjective which she used.”

Holmes shook his head like a man who is far from being satisfied.

“These are very deep waters,” said he; “pray go on with your narrative.”

“Two years have passed since then, and my life has been until lately lonelier than ever. A month ago, however, a dear friend, whom I have known for many years, has done me the honour to ask my hand in marriage. His name is Armitage—Percy Armitage—the second son of Mr. Armitage, of Crane Water, near Reading. My stepfather has offered no opposition to the match, and we are to be married in the course of the spring. Two days ago some repairs were started in the west wing of the building, and my bedroom wall has been pierced, so that I have had to move into the chamber in which my sister died, and to sleep in the very bed in which she slept. Imagine, then, my thrill of terror when last night, as I lay awake, thinking over her terrible fate, I suddenly heard in the silence of the night the low whistle which had been the herald of her own death. I sprang up and lit the lamp, but nothing was to be seen in the room. I was too shaken to go to bed again, however, so I dressed, and as soon as it was daylight I slipped down, got a dog-cart at the Crown Inn, which is opposite, and drove to Leatherhead, from whence I have come on this morning with the one object of seeing you and asking your advice.”

“You have done wisely,” said my friend. “But have you told me all?”

“Yes, all.”

“Miss Roylott, you have not. You are screening your stepfather.”

“Why, what do you mean?”

For answer Holmes pushed back the frill of black lace which fringed the hand that lay upon our visitor’s knee. Five little livid spots, the marks of four fingers and a thumb, were printed upon the white wrist.

“You have been cruelly used,” said Holmes.

The lady coloured deeply and covered over her injured wrist. “He is a hard man,” she said, “and perhaps he hardly knows his own strength.”

There was a long silence, during which Holmes leaned his chin upon his hands and stared into the crackling fire.

“This is a very deep business,” he said at last. “There are a thousand details which I should desire to know before I decide upon our course of action. Yet we have not a moment to lose. If we were to come to Stoke Moran to-day, would it be possible for us to see over these rooms without the knowledge of your stepfather?”

“As it happens, he spoke of coming into town to-day upon some most important business. It is probable that he will be away all day, and that there would be nothing to disturb you. We have a housekeeper now, but she is old and foolish, and I could easily get her out of the way.”

“Excellent. You are not averse to this trip, Watson?”

“By no means.”

“Then we shall both come. What are you going to do yourself?”

“I have one or two things which I would wish to do now that I am in town. But I shall return by the twelve o’clock train, so as to be there in time for your coming.”

“And you may expect us early in the afternoon. I have myself some small business matters to attend to. Will you not wait and breakfast?”

“No, I must go. My heart is lightened already since I have confided my trouble to you. I shall look forward to seeing you again this afternoon.” She dropped her thick black veil over her face and glided from the room.

“And what do you think of it all, Watson?” asked Sherlock Holmes, leaning back in his chair.

“It seems to me to be a most dark and sinister business.”

“Dark enough and sinister enough.”

“Yet if the lady is correct in saying that the flooring and walls are sound, and that the door, window, and chimney are impassable, then her sister must have been undoubtedly alone when she met her mysterious end.”

“What becomes, then, of these nocturnal whistles, and what of the very peculiar words of the dying woman?”

“I cannot think.”

“When you combine the ideas of whistles at night, the presence of a band of gipsies who are on intimate terms with this old doctor, the fact that we have every reason to believe that the doctor has an interest in preventing his stepdaughter’s marriage, the dying allusion to a band, and, finally, the fact that Miss Helen Stoner heard a metallic clang, which might have been caused by one of those metal bars that secured the shutters falling back into its place, I think that there is good ground to think that the mystery may be cleared along those lines.”

“But what, then, did the gipsies do?”

“I cannot imagine.”

“I see many objections to any such theory.”

“And so do I. It is precisely for that reason that we are going to Stoke Moran this day. I want to see whether the objections are fatal, or if they may be explained away. But what in the name of the devil!”

The ejaculation had been drawn from my companion by the fact that our door had been suddenly dashed open, and that a huge man had framed himself in the aperture. His costume was a peculiar mixture of the professional and of the agricultural, having a black top-hat, a long frock-coat, and a pair of high gaiters, with a hunting-crop swinging in his hand. So tall was he that his hat actually brushed the cross bar of the doorway, and his breadth seemed to span it across from side to side. A large face, seared with a thousand wrinkles, burned yellow with the sun, and marked with every evil passion, was turned from one to the other of us, while his deep-set, bile-shot eyes, and his high, thin, fleshless nose, gave him somewhat the resemblance to a fierce old bird of prey.

“Which of you is Holmes?” asked this apparition.

“My name, sir; but you have the advantage of me,” said my companion quietly.

“I am Dr. Grimesby Roylott, of Stoke Moran.”

“Indeed, Doctor,” said Holmes blandly. “Pray take a seat.”

“I will do nothing of the kind. My stepdaughter has been here. I have traced her. What has she been saying to you?”

“It is a little cold for the time of the year,” said Holmes.

“What has she been saying to you?” screamed the old man furiously.

“But I have heard that the crocuses promise well,” continued my companion imperturbably.

“Ha! You put me off, do you?” said our new visitor, taking a step forward and shaking his hunting-crop. “I know you, you scoundrel! I have heard of you before. You are Holmes, the meddler.”

My friend smiled.

“Holmes, the busybody!”

His smile broadened.

“Holmes, the Scotland Yard Jack-in-office!”

Holmes chuckled heartily. “Your conversation is most entertaining,” said he. “When you go out close the door, for there is a decided draught.”

“I will go when I have had my say. Don’t you dare to meddle with my affairs. I know that Miss Stoner has been here. I traced her! I am a dangerous man to fall foul of! See here.” He stepped swiftly forward, seized the poker, and bent it into a curve with his huge brown hands.

“See that you keep yourself out of my grip,” he snarled, and hurling the twisted poker into the fireplace he strode out of the room.

“He seems a very amiable person,” said Holmes, laughing. “I am not quite so bulky, but if he had remained I might have shown him that my grip was not much more feeble than his own.” As he spoke he picked up the steel poker and, with a sudden effort, straightened it out again.

“Fancy his having the insolence to confound me with the official detective force! This incident gives zest to our investigation, however, and I only trust that our little friend will not suffer from her imprudence in allowing this brute to trace her. And now, Watson, we shall order breakfast, and afterwards I shall walk down to Doctors’ Commons, where I hope to get some data which may help us in this matter.”

It was nearly one o’clock when Sherlock Holmes returned from his excursion. He held in his hand a sheet of blue paper, scrawled over with notes and figures.

“I have seen the will of the deceased wife,” said he. “To determine its exact meaning I have been obliged to work out the present prices of the investments with which it is concerned. The total income, which at the time of the wife’s death was little short of £ 1,100, is now, through the fall in agricultural prices, not more than £ 750. Each daughter can claim an income of £ 250, in case of marriage. It is evident, therefore, that if both girls had married, this beauty would have had a mere pittance, while even one of them would cripple him to a very serious extent. My morning’s work has not been wasted, since it has proved that he has the very strongest motives for standing in the way of anything of the sort. And now, Watson, this is too serious for dawdling, especially as the old man is aware that we are interesting ourselves in his affairs; so if you are ready, we shall call a cab and drive to Waterloo. I should be very much obliged if you would slip your revolver into your pocket. An Eley’s No. 2 is an excellent argument with gentlemen who can twist steel pokers into knots. That and a tooth-brush are, I think, all that we need.”', 9360);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-speckled-band', 3, 'Part 4', 'At Waterloo we were fortunate in catching a train for Leatherhead, where we hired a trap at the station inn and drove for four or five miles through the lovely Surrey lanes. It was a perfect day, with a bright sun and a few fleecy clouds in the heavens. The trees and wayside hedges were just throwing out their first green shoots, and the air was full of the pleasant smell of the moist earth. To me at least there was a strange contrast between the sweet promise of the spring and this sinister quest upon which we were engaged. My companion sat in the front of the trap, his arms folded, his hat pulled down over his eyes, and his chin sunk upon his breast, buried in the deepest thought. Suddenly, however, he started, tapped me on the shoulder, and pointed over the meadows.

“Look there!” said he.

A heavily timbered park stretched up in a gentle slope, thickening into a grove at the highest point. From amid the branches there jutted out the grey gables and high roof-tree of a very old mansion.

“Stoke Moran?” said he.

“Yes, sir, that be the house of Dr. Grimesby Roylott,” remarked the driver.

“There is some building going on there,” said Holmes; “that is where we are going.”

“There’s the village,” said the driver, pointing to a cluster of roofs some distance to the left; “but if you want to get to the house, you’ll find it shorter to get over this stile, and so by the footpath over the fields. There it is, where the lady is walking.”

“And the lady, I fancy, is Miss Stoner,” observed Holmes, shading his eyes. “Yes, I think we had better do as you suggest.”

We got off, paid our fare, and the trap rattled back on its way to Leatherhead.

“I thought it as well,” said Holmes as we climbed the stile, “that this fellow should think we had come here as architects, or on some definite business. It may stop his gossip. Good-afternoon, Miss Stoner. You see that we have been as good as our word.”

Our client of the morning had hurried forward to meet us with a face which spoke her joy. “I have been waiting so eagerly for you,” she cried, shaking hands with us warmly. “All has turned out splendidly. Dr. Roylott has gone to town, and it is unlikely that he will be back before evening.”

“We have had the pleasure of making the Doctor’s acquaintance,” said Holmes, and in a few words he sketched out what had occurred. Miss Stoner turned white to the lips as she listened.

“Good heavens!” she cried, “he has followed me, then.”

“So it appears.”

“He is so cunning that I never know when I am safe from him. What will he say when he returns?”

“He must guard himself, for he may find that there is someone more cunning than himself upon his track. You must lock yourself up from him to-night. If he is violent, we shall take you away to your aunt’s at Harrow. Now, we must make the best use of our time, so kindly take us at once to the rooms which we are to examine.”

The building was of grey, lichen-blotched stone, with a high central portion and two curving wings, like the claws of a crab, thrown out on each side. In one of these wings the windows were broken and blocked with wooden boards, while the roof was partly caved in, a picture of ruin. The central portion was in little better repair, but the right-hand block was comparatively modern, and the blinds in the windows, with the blue smoke curling up from the chimneys, showed that this was where the family resided. Some scaffolding had been erected against the end wall, and the stone-work had been broken into, but there were no signs of any workmen at the moment of our visit. Holmes walked slowly up and down the ill-trimmed lawn and examined with deep attention the outsides of the windows.

“This, I take it, belongs to the room in which you used to sleep, the centre one to your sister’s, and the one next to the main building to Dr. Roylott’s chamber?”

“Exactly so. But I am now sleeping in the middle one.”

“Pending the alterations, as I understand. By the way, there does not seem to be any very pressing need for repairs at that end wall.”

“There were none. I believe that it was an excuse to move me from my room.”

“Ah! that is suggestive. Now, on the other side of this narrow wing runs the corridor from which these three rooms open. There are windows in it, of course?”

“Yes, but very small ones. Too narrow for anyone to pass through.”

“As you both locked your doors at night, your rooms were unapproachable from that side. Now, would you have the kindness to go into your room and bar your shutters?”

Miss Stoner did so, and Holmes, after a careful examination through the open window, endeavoured in every way to force the shutter open, but without success. There was no slit through which a knife could be passed to raise the bar. Then with his lens he tested the hinges, but they were of solid iron, built firmly into the massive masonry. “Hum!” said he, scratching his chin in some perplexity, “my theory certainly presents some difficulties. No one could pass these shutters if they were bolted. Well, we shall see if the inside throws any light upon the matter.”

A small side door led into the whitewashed corridor from which the three bedrooms opened. Holmes refused to examine the third chamber, so we passed at once to the second, that in which Miss Stoner was now sleeping, and in which her sister had met with her fate. It was a homely little room, with a low ceiling and a gaping fireplace, after the fashion of old country-houses. A brown chest of drawers stood in one corner, a narrow white-counterpaned bed in another, and a dressing-table on the left-hand side of the window. These articles, with two small wicker-work chairs, made up all the furniture in the room save for a square of Wilton carpet in the centre. The boards round and the panelling of the walls were of brown, worm-eaten oak, so old and discoloured that it may have dated from the original building of the house. Holmes drew one of the chairs into a corner and sat silent, while his eyes travelled round and round and up and down, taking in every detail of the apartment.

“Where does that bell communicate with?” he asked at last pointing to a thick bell-rope which hung down beside the bed, the tassel actually lying upon the pillow.

“It goes to the housekeeper’s room.”

“It looks newer than the other things?”

“Yes, it was only put there a couple of years ago.”

“Your sister asked for it, I suppose?”

“No, I never heard of her using it. We used always to get what we wanted for ourselves.”

“Indeed, it seemed unnecessary to put so nice a bell-pull there. You will excuse me for a few minutes while I satisfy myself as to this floor.” He threw himself down upon his face with his lens in his hand and crawled swiftly backward and forward, examining minutely the cracks between the boards. Then he did the same with the wood-work with which the chamber was panelled. Finally he walked over to the bed and spent some time in staring at it and in running his eye up and down the wall. Finally he took the bell-rope in his hand and gave it a brisk tug.

“Why, it’s a dummy,” said he.

“Won’t it ring?”

“No, it is not even attached to a wire. This is very interesting. You can see now that it is fastened to a hook just above where the little opening for the ventilator is.”

“How very absurd! I never noticed that before.”

“Very strange!” muttered Holmes, pulling at the rope. “There are one or two very singular points about this room. For example, what a fool a builder must be to open a ventilator into another room, when, with the same trouble, he might have communicated with the outside air!”

“That is also quite modern,” said the lady.

“Done about the same time as the bell-rope?” remarked Holmes.

“Yes, there were several little changes carried out about that time.”

“They seem to have been of a most interesting character—dummy bell-ropes, and ventilators which do not ventilate. With your permission, Miss Stoner, we shall now carry our researches into the inner apartment.”

Dr. Grimesby Roylott’s chamber was larger than that of his step-daughter, but was as plainly furnished. A camp-bed, a small wooden shelf full of books, mostly of a technical character, an armchair beside the bed, a plain wooden chair against the wall, a round table, and a large iron safe were the principal things which met the eye. Holmes walked slowly round and examined each and all of them with the keenest interest.', 8418);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-speckled-band', 4, 'Part 5', '“What’s in here?” he asked, tapping the safe.

“My stepfather’s business papers.”

“Oh! you have seen inside, then?”

“Only once, some years ago. I remember that it was full of papers.”

“There isn’t a cat in it, for example?”

“No. What a strange idea!”

“Well, look at this!” He took up a small saucer of milk which stood on the top of it.

“No; we don’t keep a cat. But there is a cheetah and a baboon.”

“Ah, yes, of course! Well, a cheetah is just a big cat, and yet a saucer of milk does not go very far in satisfying its wants, I daresay. There is one point which I should wish to determine.” He squatted down in front of the wooden chair and examined the seat of it with the greatest attention.

“Thank you. That is quite settled,” said he, rising and putting his lens in his pocket. “Hullo! Here is something interesting!”

The object which had caught his eye was a small dog lash hung on one corner of the bed. The lash, however, was curled upon itself and tied so as to make a loop of whipcord.

“What do you make of that, Watson?”

“It’s a common enough lash. But I don’t know why it should be tied.”

“That is not quite so common, is it? Ah, me! it’s a wicked world, and when a clever man turns his brains to crime it is the worst of all. I think that I have seen enough now, Miss Stoner, and with your permission we shall walk out upon the lawn.”

I had never seen my friend’s face so grim or his brow so dark as it was when we turned from the scene of this investigation. We had walked several times up and down the lawn, neither Miss Stoner nor myself liking to break in upon his thoughts before he roused himself from his reverie.

“It is very essential, Miss Stoner,” said he, “that you should absolutely follow my advice in every respect.”

“I shall most certainly do so.”

“The matter is too serious for any hesitation. Your life may depend upon your compliance.”

“I assure you that I am in your hands.”

“In the first place, both my friend and I must spend the night in your room.”

Both Miss Stoner and I gazed at him in astonishment.

“Yes, it must be so. Let me explain. I believe that that is the village inn over there?”

“Yes, that is the Crown.”

“Very good. Your windows would be visible from there?”

“Certainly.”

“You must confine yourself to your room, on pretence of a headache, when your stepfather comes back. Then when you hear him retire for the night, you must open the shutters of your window, undo the hasp, put your lamp there as a signal to us, and then withdraw quietly with everything which you are likely to want into the room which you used to occupy. I have no doubt that, in spite of the repairs, you could manage there for one night.”

“Oh, yes, easily.”

“The rest you will leave in our hands.”

“But what will you do?”

“We shall spend the night in your room, and we shall investigate the cause of this noise which has disturbed you.”

“I believe, Mr. Holmes, that you have already made up your mind,” said Miss Stoner, laying her hand upon my companion’s sleeve.

“Perhaps I have.”

“Then, for pity’s sake, tell me what was the cause of my sister’s death.”

“I should prefer to have clearer proofs before I speak.”

“You can at least tell me whether my own thought is correct, and if she died from some sudden fright.”

“No, I do not think so. I think that there was probably some more tangible cause. And now, Miss Stoner, we must leave you for if Dr. Roylott returned and saw us our journey would be in vain. Good-bye, and be brave, for if you will do what I have told you, you may rest assured that we shall soon drive away the dangers that threaten you.”

Sherlock Holmes and I had no difficulty in engaging a bedroom and sitting-room at the Crown Inn. They were on the upper floor, and from our window we could command a view of the avenue gate, and of the inhabited wing of Stoke Moran Manor House. At dusk we saw Dr. Grimesby Roylott drive past, his huge form looming up beside the little figure of the lad who drove him. The boy had some slight difficulty in undoing the heavy iron gates, and we heard the hoarse roar of the Doctor’s voice and saw the fury with which he shook his clinched fists at him. The trap drove on, and a few minutes later we saw a sudden light spring up among the trees as the lamp was lit in one of the sitting-rooms.

“Do you know, Watson,” said Holmes as we sat together in the gathering darkness, “I have really some scruples as to taking you to-night. There is a distinct element of danger.”

“Can I be of assistance?”

“Your presence might be invaluable.”

“Then I shall certainly come.”

“It is very kind of you.”

“You speak of danger. You have evidently seen more in these rooms than was visible to me.”

“No, but I fancy that I may have deduced a little more. I imagine that you saw all that I did.”

“I saw nothing remarkable save the bell-rope, and what purpose that could answer I confess is more than I can imagine.”

“You saw the ventilator, too?”

“Yes, but I do not think that it is such a very unusual thing to have a small opening between two rooms. It was so small that a rat could hardly pass through.”

“I knew that we should find a ventilator before ever we came to Stoke Moran.”

“My dear Holmes!”

“Oh, yes, I did. You remember in her statement she said that her sister could smell Dr. Roylott’s cigar. Now, of course that suggested at once that there must be a communication between the two rooms. It could only be a small one, or it would have been remarked upon at the coroner’s inquiry. I deduced a ventilator.”

“But what harm can there be in that?”

“Well, there is at least a curious coincidence of dates. A ventilator is made, a cord is hung, and a lady who sleeps in the bed dies. Does not that strike you?”

“I cannot as yet see any connection.”

“Did you observe anything very peculiar about that bed?”

“No.”

“It was clamped to the floor. Did you ever see a bed fastened like that before?”

“I cannot say that I have.”

“The lady could not move her bed. It must always be in the same relative position to the ventilator and to the rope—or so we may call it, since it was clearly never meant for a bell-pull.”

“Holmes,” I cried, “I seem to see dimly what you are hinting at. We are only just in time to prevent some subtle and horrible crime.”

“Subtle enough and horrible enough. When a doctor does go wrong he is the first of criminals. He has nerve and he has knowledge. Palmer and Pritchard were among the heads of their profession. This man strikes even deeper, but I think, Watson, that we shall be able to strike deeper still. But we shall have horrors enough before the night is over; for goodness’ sake let us have a quiet pipe and turn our minds for a few hours to something more cheerful.”

About nine o’clock the light among the trees was extinguished, and all was dark in the direction of the Manor House. Two hours passed slowly away, and then, suddenly, just at the stroke of eleven, a single bright light shone out right in front of us.

“That is our signal,” said Holmes, springing to his feet; “it comes from the middle window.”

As we passed out he exchanged a few words with the landlord, explaining that we were going on a late visit to an acquaintance, and that it was possible that we might spend the night there. A moment later we were out on the dark road, a chill wind blowing in our faces, and one yellow light twinkling in front of us through the gloom to guide us on our sombre errand.

There was little difficulty in entering the grounds, for unrepaired breaches gaped in the old park wall. Making our way among the trees, we reached the lawn, crossed it, and were about to enter through the window when out from a clump of laurel bushes there darted what seemed to be a hideous and distorted child, who threw itself upon the grass with writhing limbs and then ran swiftly across the lawn into the darkness.

“My God!” I whispered; “did you see it?”

Holmes was for the moment as startled as I. His hand closed like a vice upon my wrist in his agitation. Then he broke into a low laugh and put his lips to my ear.

“It is a nice household,” he murmured. “That is the baboon.”

I had forgotten the strange pets which the Doctor affected. There was a cheetah, too; perhaps we might find it upon our shoulders at any moment. I confess that I felt easier in my mind when, after following Holmes’ example and slipping off my shoes, I found myself inside the bedroom. My companion noiselessly closed the shutters, moved the lamp onto the table, and cast his eyes round the room. All was as we had seen it in the daytime. Then creeping up to me and making a trumpet of his hand, he whispered into my ear again so gently that it was all that I could do to distinguish the words:', 8725);
INSERT OR IGNORE INTO book_chapters (book_id, idx, title, body, char_count) VALUES ('default-the-speckled-band', 5, 'Part 6', '“The least sound would be fatal to our plans.”

I nodded to show that I had heard.

“We must sit without light. He would see it through the ventilator.”

I nodded again.

“Do not go asleep; your very life may depend upon it. Have your pistol ready in case we should need it. I will sit on the side of the bed, and you in that chair.”

I took out my revolver and laid it on the corner of the table.

Holmes had brought up a long thin cane, and this he placed upon the bed beside him. By it he laid the box of matches and the stump of a candle. Then he turned down the lamp, and we were left in darkness.

How shall I ever forget that dreadful vigil? I could not hear a sound, not even the drawing of a breath, and yet I knew that my companion sat open-eyed, within a few feet of me, in the same state of nervous tension in which I was myself. The shutters cut off the least ray of light, and we waited in absolute darkness.

From outside came the occasional cry of a night-bird, and once at our very window a long drawn catlike whine, which told us that the cheetah was indeed at liberty. Far away we could hear the deep tones of the parish clock, which boomed out every quarter of an hour. How long they seemed, those quarters! Twelve struck, and one and two and three, and still we sat waiting silently for whatever might befall.

Suddenly there was the momentary gleam of a light up in the direction of the ventilator, which vanished immediately, but was succeeded by a strong smell of burning oil and heated metal. Someone in the next room had lit a dark-lantern. I heard a gentle sound of movement, and then all was silent once more, though the smell grew stronger. For half an hour I sat with straining ears. Then suddenly another sound became audible—a very gentle, soothing sound, like that of a small jet of steam escaping continually from a kettle. The instant that we heard it, Holmes sprang from the bed, struck a match, and lashed furiously with his cane at the bell-pull.

“You see it, Watson?” he yelled. “You see it?”

But I saw nothing. At the moment when Holmes struck the light I heard a low, clear whistle, but the sudden glare flashing into my weary eyes made it impossible for me to tell what it was at which my friend lashed so savagely. I could, however, see that his face was deadly pale and filled with horror and loathing. He had ceased to strike and was gazing up at the ventilator when suddenly there broke from the silence of the night the most horrible cry to which I have ever listened. It swelled up louder and louder, a hoarse yell of pain and fear and anger all mingled in the one dreadful shriek. They say that away down in the village, and even in the distant parsonage, that cry raised the sleepers from their beds. It struck cold to our hearts, and I stood gazing at Holmes, and he at me, until the last echoes of it had died away into the silence from which it rose.

“What can it mean?” I gasped.

“It means that it is all over,” Holmes answered. “And perhaps, after all, it is for the best. Take your pistol, and we will enter Dr. Roylott’s room.”

With a grave face he lit the lamp and led the way down the corridor. Twice he struck at the chamber door without any reply from within. Then he turned the handle and entered, I at his heels, with the cocked pistol in my hand.

It was a singular sight which met our eyes. On the table stood a dark-lantern with the shutter half open, throwing a brilliant beam of light upon the iron safe, the door of which was ajar. Beside this table, on the wooden chair, sat Dr. Grimesby Roylott clad in a long grey dressing-gown, his bare ankles protruding beneath, and his feet thrust into red heelless Turkish slippers. Across his lap lay the short stock with the long lash which we had noticed during the day. His chin was cocked upward and his eyes were fixed in a dreadful, rigid stare at the corner of the ceiling. Round his brow he had a peculiar yellow band, with brownish speckles, which seemed to be bound tightly round his head. As we entered he made neither sound nor motion.

“The band! the speckled band!” whispered Holmes.

I took a step forward. In an instant his strange headgear began to move, and there reared itself from among his hair the squat diamond-shaped head and puffed neck of a loathsome serpent.

“It is a swamp adder!” cried Holmes; “the deadliest snake in India. He has died within ten seconds of being bitten. Violence does, in truth, recoil upon the violent, and the schemer falls into the pit which he digs for another. Let us thrust this creature back into its den, and we can then remove Miss Stoner to some place of shelter and let the county police know what has happened.”

As he spoke he drew the dog-whip swiftly from the dead man’s lap, and throwing the noose round the reptile’s neck he drew it from its horrid perch and, carrying it at arm’s length, threw it into the iron safe, which he closed upon it.

Such are the true facts of the death of Dr. Grimesby Roylott, of Stoke Moran. It is not necessary that I should prolong a narrative which has already run to too great a length by telling how we broke the sad news to the terrified girl, how we conveyed her by the morning train to the care of her good aunt at Harrow, of how the slow process of official inquiry came to the conclusion that the doctor met his fate while indiscreetly playing with a dangerous pet. The little which I had yet to learn of the case was told me by Sherlock Holmes as we travelled back next day.

“I had,” said he, “come to an entirely erroneous conclusion which shows, my dear Watson, how dangerous it always is to reason from insufficient data. The presence of the gipsies, and the use of the word ‘band,’ which was used by the poor girl, no doubt, to explain the appearance which she had caught a hurried glimpse of by the light of her match, were sufficient to put me upon an entirely wrong scent. I can only claim the merit that I instantly reconsidered my position when, however, it became clear to me that whatever danger threatened an occupant of the room could not come either from the window or the door. My attention was speedily drawn, as I have already remarked to you, to this ventilator, and to the bell-rope which hung down to the bed. The discovery that this was a dummy, and that the bed was clamped to the floor, instantly gave rise to the suspicion that the rope was there as a bridge for something passing through the hole and coming to the bed. The idea of a snake instantly occurred to me, and when I coupled it with my knowledge that the doctor was furnished with a supply of creatures from India, I felt that I was probably on the right track. The idea of using a form of poison which could not possibly be discovered by any chemical test was just such a one as would occur to a clever and ruthless man who had had an Eastern training. The rapidity with which such a poison would take effect would also, from his point of view, be an advantage. It would be a sharp-eyed coroner, indeed, who could distinguish the two little dark punctures which would show where the poison fangs had done their work. Then I thought of the whistle. Of course he must recall the snake before the morning light revealed it to the victim. He had trained it, probably by the use of the milk which we saw, to return to him when summoned. He would put it through this ventilator at the hour that he thought best, with the certainty that it would crawl down the rope and land on the bed. It might or might not bite the occupant, perhaps she might escape every night for a week, but sooner or later she must fall a victim.

“I had come to these conclusions before ever I had entered his room. An inspection of his chair showed me that he had been in the habit of standing on it, which of course would be necessary in order that he should reach the ventilator. The sight of the safe, the saucer of milk, and the loop of whipcord were enough to finally dispel any doubts which may have remained. The metallic clang heard by Miss Stoner was obviously caused by her stepfather hastily closing the door of his safe upon its terrible occupant. Having once made up my mind, you know the steps which I took in order to put the matter to the proof. I heard the creature hiss as I have no doubt that you did also, and I instantly lit the light and attacked it.”

“With the result of driving it through the ventilator.”

“And also with the result of causing it to turn upon its master at the other side. Some of the blows of my cane came home and roused its snakish temper, so that it flew upon the first person it saw. In this way I am no doubt indirectly responsible for Dr. Grimesby Roylott’s death, and I cannot say that it is likely to weigh very heavily upon my conscience.”', 8770);
