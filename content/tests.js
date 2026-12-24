/* More tests for each lens, so that a retake has new questions. Same shape as `a` and `b` in training.js. */
window.MORE_TESTS = {
  infer: {
    a: [{ title: 'Hush on the ferry', kind: 'letter', text: [
        "The lady beside me had three suitcases for a trip of twenty minutes.|She said that she was only going over for lunch.",
        "Every time somebody walked past, she moved the smallest suitcase a little closer to her feet.|Once, it sneezed.",
        "When the ticket collector asked if she had any animals with her, she laughed for much too long."],
      qs: [{ ask: "What is in the smallest suitcase?", opts: [["A live animal"], ["Her lunch", 'F'], ["A broken alarm clock", 'G'], ["Some stolen tickets", 'G']], proof: [["it sneezed"]] },
        { ask: "Is she really only going over for lunch?", opts: [["No, she has packed far too much for that"], ["Yes, because she says so herself", 'F'], ["No, she has already eaten her lunch", 'G'], ["Yes, because the trip is so short", 'P']], proof: [["three suitcases"]] },
        { ask: "Why does she laugh for so long?", opts: [["She is nervous about being caught"], ["The collector told a good joke", 'F'], ["She is enjoying the boat trip", 'F'], ["Something is tickling her feet", 'G']], proof: null }] }],
    b: [{ title: 'Hush at the piano lesson', kind: 'letter', text: [
        "Mr Okoro told me that his daughter adored the piano.|She practised, he said, for an hour every single day, and he had never once had to remind her.",
        "While we talked, scales drifted down from the room above, perfectly even, over and over.|I admired them.|The cat, asleep on the piano stool in front of me, did not stir.",
        "After exactly sixty minutes there was a click, and the scales stopped in the middle of a note.|A moment later, a girl with grass on her knees climbed in through the kitchen window."],
      qs: [{ ask: "Where were the scales really coming from?", opts: [["A recording that was playing upstairs"], ["The piano that the cat was sleeping beside", 'O'], ["The girl, who was practising upstairs", 'F'], ["A neighbour who was having a lesson", 'G']], proof: [["there was a click"]] },
        { ask: "What had the girl been doing for that hour?", opts: [["Playing outside"], ["Practising in the kitchen", 'O'], ["Hiding from the visitor", 'G'], ["Cutting the grass for her father", 'G']], proof: [["grass on her knees"]] },
        { ask: "What does this tell you about Mr Okoro?", opts: [["He believes what he hears without checking"], ["He knows about the trick and is proud of it", 'O'], ["He dislikes the piano more than she does", 'G'], ["He is too strict with his daughter", 'G']], proof: null }] }] },

  words: {
    a: [{ title: 'Rules for visitors', kind: 'typed', text: [
        "The floor of my laboratory is hazardous.|There are puddles of glue, and last week we lost a postman.",
        "My assistant is indispensable.|Without him, I could not find my notes, my lunch or the door.",
        "Please remain motionless while the machine is running.|If you so much as wave, it will iron you."],
      qs: [{ ask: "What does “hazardous” mean?", opts: [["Dangerous"], ["Very clean", 'O'], ["Made of glass", 'G'], ["Covered in fog", 'W']], proof: [["puddles of glue"]] },
        { ask: "What does “indispensable” tell you about the assistant?", opts: [["She could not manage without him"], ["She would like to get rid of him", 'O'], ["He spends too much of her money", 'W'], ["He is never there when she calls", 'O']], proof: [["Without him"]] },
        { ask: "What does “motionless” mean?", opts: [["Not moving at all"], ["Without a sound", 'G'], ["Feeling no emotion", 'W'], ["Moving very slowly", 'P']], proof: [["so much as wave"]] }] }],
    b: [{ title: 'Doctor Syllable on her inventions', kind: 'typed', text: [
        "My first umbrella was biodegradable, which was a mistake.|After one good storm it had rotted away, and I was left holding a stick.",
        "The second was semi-transparent.|One could make out the shape of an approaching bus, but not, regrettably, its number.",
        "The third was fitted with an amplifier, so that a whisper on one side of the street could be heard as a bellow on the other.|My neighbours have been most uncooperative.|They will not even lend me a ladder."],
      qs: [{ ask: "The umbrella was “biodegradable”. What does that mean?", opts: [["It could rot away naturally"], ["It could be folded up twice", 'W'], ["It could grow like a plant", 'W'], ["It could survive any storm", 'O']], proof: [["rotted away"]] },
        { ask: "“Semi-transparent” means that you could see through it…", opts: [["partly"], ["perfectly", 'O'], ["only at night", 'G'], ["twice as well", 'W']], proof: [["shape of an approaching bus"]] },
        { ask: "What does an “amplifier” do?", opts: [["It makes a sound louder"], ["It makes a sound clearer to spell", 'G'], ["It makes an umbrella wider", 'W'], ["It keeps a whisper secret", 'O']], proof: [["heard as a bellow"]] }] }] },

  'key-ideas': {
    a: [{ title: 'Waffle on the school bus', kind: 'old', text: [
        "The school bus at Upper Puddle was green, with a dent in one side and a driver called Mr Bone, who hummed.",
        "One morning in winter, the bus broke down on the hill, a long way from anywhere.|It was snowing.|Mr Bone gave his coat to the smallest child, and then he taught all twenty of them to hum.",
        "They hummed so loudly that a farmer heard them two fields away and came with a tractor.|The dent is still there.|So is the humming."],
      qs: [{ ask: "What is this text mostly about?", opts: [["How a driver kept the children safe in the snow"], ["How a green bus got a dent in its side", 'D'], ["How farmers use tractors in the winter", 'D'], ["How to teach a class of children to sing", 'D']], proof: null },
        { ask: "Which detail matters most to the story?", opts: [["The humming led the farmer to them"], ["The bus had a dent in one side", 'D'], ["The bus was painted green", 'D'], ["The driver was called Mr Bone", 'D']], proof: [["heard them two fields away"]] },
        { ask: "Which is the best summary?", opts: [["When a bus broke down in the snow, the driver's humming helped to get everybody rescued"], ["A bus was green and dented, and its driver was called Mr Bone, and he often hummed", 'D'], ["A farmer who had a tractor lived two fields away from a hill in Upper Puddle", 'D'], ["It snowed one winter morning, and a small child was given a coat by somebody", 'P']], proof: null }] }],
    b: [{ title: 'Waffle on the potato', kind: 'old', text: [
        "The potato came to Europe from South America, and for a long time Europeans would not touch it.|It was lumpy.|It was not mentioned in the Bible.|Some believed that it gave you warts.",
        "In France, a man named Parmentier had eaten little else in prison, and had come out in excellent health.|He was certain that potatoes could feed the hungry, but nobody would listen.",
        "So, the story goes, he planted a field of them and had it guarded by soldiers all day long.|At night he sent the soldiers home.|People reasoned that anything worth guarding was worth stealing, and before long, potatoes were growing in gardens for miles around."],
      qs: [{ ask: "What is the main idea of this text?", opts: [["People can be led to want something by making it seem precious"], ["The potato is a lumpy vegetable that first grew in South America", 'D'], ["Soldiers in France were not very good at guarding vegetables", 'F'], ["Prison food in France was healthier than most people thought", 'D']], proof: [["worth guarding was worth stealing"]] },
        { ask: "How do people's feelings about potatoes change?", opts: [["They go from avoiding them to stealing them"], ["They go from liking them to fearing them", 'O'], ["They go from selling them to eating them", 'G'], ["They go from guarding them to planting them", 'X']], proof: null },
        { ask: "Which detail best shows that Parmentier wanted the potatoes to be stolen?", opts: [["He sent the soldiers home at night"], ["He ate potatoes when he was in prison", 'D'], ["He planted the potatoes in a field", 'P'], ["He came out in excellent health", 'D']], proof: [["sent the soldiers home"]] }] }] },

  conclude: {
    a: [{ title: 'The missing trophy', kind: 'typed', text: [
        "The swimming trophy was on its shelf at lunchtime.|By three o'clock it was gone, and there was a ring of water where it had stood.",
        "Only three people had been in the hall.|Ms Tran was wearing her painting apron.|Mr Li was carrying a bucket and a cloth.|Sam was eating a sandwich.",
        "The other trophies were dull with dust.|At four o'clock, the swimming trophy was back, and it shone like the sun."],
      qs: [{ ask: "What happened to the trophy?", opts: [["Somebody took it away to clean it"], ["Somebody stole it and sold it", 'P'], ["Somebody used it for swimming", 'L'], ["Somebody dropped it and broke it", 'G']], proof: [["shone like the sun"]] },
        { ask: "Who most likely took it?", opts: [["Mr Li"], ["Ms Tran", 'P'], ["Sam", 'P'], ["A swimmer from the team", 'G']], proof: [["bucket and a cloth"]] },
        { ask: "Which clue shows that it needed doing?", opts: [["The other trophies were dusty"], ["The trophy was for swimming", 'D'], ["Sam was eating a sandwich", 'D'], ["Only three people were there", 'D']], proof: [["dull with dust"]] }] }],
    b: [{ title: 'The empty restaurant', kind: 'old', text: [
        "The Golden Ladle closed its doors last spring, and everybody in the town has an opinion about why.|The baker says that the food was bad.|Yet it was fully booked, every night, until its final week.",
        "The butcher blames the rent.|The landlord, however, had never raised it, and wept openly at the closing party.",
        "The cook, Mrs Amadi, had not taken a holiday in twenty-two years.|On the last evening she hung up her apron, handed the keys to the landlord, and asked the station clerk for a ticket to the sea.|“One way,” she said, “and a window seat.”"],
      qs: [{ ask: "Why did the restaurant probably close?", opts: [["The cook had decided to stop and rest"], ["The food was not good enough to sell", 'F'], ["The landlord was asking for more rent", 'F'], ["The town had too many restaurants", 'G']], proof: [["not taken a holiday"], ["One way"]] },
        { ask: "Which fact shows that the baker is wrong?", opts: [["The tables were always full"], ["The landlord was very upset", 'D'], ["The cook bought a train ticket", 'D'], ["The restaurant closed in spring", 'D']], proof: [["fully booked"]] },
        { ask: "Why are the baker's and butcher's ideas in the story at all?", opts: [["To show that people guess without checking"], ["To prove that the whole town disliked her", 'G'], ["To tell us which shops sold her the food", 'G'], ["To give the two real reasons it closed", 'F']], proof: null }] }] },

  viewpoint: {
    a: [{ title: 'The new school lunch', kind: 'press', text: [
        "Yum Foods is proud to bring you the lunch of the future!",
        "Our Smart Cube has everything a growing child needs.|It is quick to eat, it fits in a pocket, and it never goes off.",
        "In our test, nine children out of ten finished their cube.|(The test was held on a locked bus.)|You can say goodbye to messy old fruit!"],
      qs: [{ ask: "What does the writer want?", opts: [["For schools to buy the cubes"], ["For children to eat more fruit", 'O'], ["For buses to have better locks", 'G'], ["For parents to cook more lunches", 'O']], proof: [["proud to bring you"]] },
        { ask: "Why doesn't the test prove that children like the cubes?", opts: [["They had nothing else to eat and couldn't leave"], ["There were not enough cubes for everybody", 'G'], ["The children had all eaten lunch already", 'G'], ["Only one child in ten finished a cube", 'O']], proof: [["locked bus"]] },
        { ask: "What does the writer never mention?", opts: [["What the cubes taste like"], ["Where you can carry a cube", 'O'], ["How long a cube will keep", 'O'], ["Who makes the cubes", 'O']], proof: null }] }],
    b: [{ title: 'A guide to good manners, 1896', kind: 'old', text: [
        "A young lady should never run, for it reddens the face.|If a bicycle is to be ridden at all, let it be ridden slowly, in the company of an aunt.",
        "A young gentleman may do as he pleases, provided that he wipes his boots.",
        "It has been put to me by a certain Miss Finch, aged fourteen, that these rules are unfair.|I need hardly say that I did not reply.|She has since won a silver cup for bicycle racing, which only proves how badly she was brought up."],
      qs: [{ ask: "How does the time it was written in shape this guide?", opts: [["The writer thinks different rules for girls and boys are normal"], ["The writer wants girls to have the same freedom as boys", 'O'], ["The writer has never seen a bicycle and is afraid of them", 'G'], ["The writer believes that nobody should ever wipe their boots", 'O']], proof: [["may do as he pleases"]] },
        { ask: "Whose side of the argument does the writer refuse to answer?", opts: [["Miss Finch's"], ["The aunt's", 'X'], ["The young gentleman's", 'X'], ["The bicycle maker's", 'G']], proof: [["did not reply"]] },
        { ask: "What does the silver cup show most readers today?", opts: [["Miss Finch was talented, and the rules were silly"], ["Miss Finch had been very badly brought up", 'F'], ["Miss Finch had stolen it from a gentleman", 'G'], ["Miss Finch should have listened to the writer", 'F']], proof: null }] }] },

  compare: {
    a: [{ title: 'Two notes about one haircut', kind: 'letter', text: [
        "Dit: I gave Ditto a haircut today.|It took five minutes and it is very modern.|Everybody in the street stopped to look.",
        "Ditto: Dit gave me a haircut today.|It took five minutes and there is a hole in it.|Everybody in the street stopped to look, and I am going to live in a hat."],
      qs: [{ ask: "What do both notes agree on?", opts: [["It took five minutes"], ["It looks very modern", 'P'], ["It has a hole in it", 'P'], ["It needs to be hidden", 'P']], proof: [["took five minutes and it is"], ["took five minutes and there is"]] },
        { ask: "Both say that people stopped to look. How are they different?", opts: [["Dit thinks it was good, and Ditto thinks it was bad"], ["Dit says nobody looked, and Ditto says they all did", 'O'], ["Dit was in the street, and Ditto stayed at home", 'G'], ["Dit was looking at a hat, and Ditto wasn't", 'X']], proof: null },
        { ask: "What does “modern” really mean here, when you read both notes?", opts: [["It has a hole in it"], ["It is in all the magazines", 'F'], ["It was done by a machine", 'W'], ["It is short at the back", 'G']], proof: [["very modern"], ["a hole in it"]] }] }],
    b: [{ title: 'Two reports on one bridge', kind: 'news', text: [
        "City Council report: The new footbridge was opened on Friday, on time and within its budget.|A small amount of movement was noticed.|Engineers describe this as normal.",
        "From a blog by a student: They cut the ribbon, a brass band marched on, and the whole bridge began to swing like a hammock.|The tuba player was sick over the side.|I'll give them this: it did open on Friday."],
      qs: [{ ask: "Which fact do both texts support?", opts: [["The bridge opened on Friday"], ["The bridge stayed within its budget", 'P'], ["The bridge made a musician ill", 'P'], ["The bridge moved a normal amount", 'P']], proof: [["was opened on Friday"], ["it did open on Friday"]] },
        { ask: "How do the texts describe the movement differently?", opts: [["One plays it down, and the other makes it vivid"], ["One says it was dangerous, and the other says it was safe", 'O'], ["One measures it, and the other says it never happened", 'O'], ["One blames the band, and the other blames the wind", 'G']], proof: [["small amount of movement"], ["like a hammock"]] },
        { ask: "Why might the Council have chosen such calm words?", opts: [["It paid for the bridge and wants people to trust it"], ["It had not heard that the bridge was open", 'O'], ["It wanted readers to laugh at the tuba player", 'X'], ["It hoped that the students would write more", 'G']], proof: null }] }] },

  wording: {
    a: [{ title: 'The old bus', kind: 'note', text: [
        "The Number 9 is a sleepy bear.|It growls at every hill.",
        "It swallows us at Station Road|and spits us out at Mill.",
        "Bump, bump, bump, along the street,|bump, bump, bump, on every seat."],
      qs: [{ ask: "Why does the writer call the bus “a sleepy bear”?", opts: [["It is slow and makes a low, rumbling noise"], ["It has fur on its seats and very sharp teeth", 'L'], ["It is driven by somebody who is half asleep", 'L'], ["It only runs in the winter when it is dark", 'G']], proof: [["growls at every hill"]] },
        { ask: "“It swallows us at Station Road.” What really happens there?", opts: [["The passengers get on"], ["The passengers get eaten", 'L'], ["The passengers get off", 'O'], ["The passengers have lunch", 'L']], proof: null },
        { ask: "Why does the writer repeat “bump”?", opts: [["To make it sound like the ride"], ["To make the poem longer", 'G'], ["To show that the bus has crashed", 'L'], ["To say that the seats are soft", 'O']], proof: null }] }],
    b: [{ title: 'An advertisement for a quiet village', kind: 'press', text: [
        "Tired of the roar of the city?|Come to Little Snoring, where the loudest thing in the street is a butterfly.",
        "Here, time has put its feet up.|The clock on the church has said ten past four since 1987, and nobody has had the heart to correct it.",
        "Shops!|There is one.|Restaurants!|There is a bench.|Little Snoring: you will never want to leave, and on Sundays, there is no bus."],
      qs: [{ ask: "“The loudest thing in the street is a butterfly.” What is the writer doing?", opts: [["Exaggerating to show how quiet it is"], ["Reporting a scientific test of the noise", 'L'], ["Warning people about noisy insects", 'L'], ["Complaining that nothing ever happens", 'O']], proof: null },
        { ask: "What does “time has put its feet up” suggest about the village?", opts: [["Life there is slow and nothing changes"], ["People there are always in a hurry", 'O'], ["Everybody there has very sore feet", 'L'], ["Nobody there is able to tell the time", 'L']], proof: [["since 1987"]] },
        { ask: "How does the last sentence turn the meaning around?", opts: [["You can't leave, even if you want to"], ["You will be offered a free bus ticket", 'O'], ["You will want to visit every Sunday", 'F'], ["You can stay only until the weekend", 'G']], proof: [["there is no bus"]] }] }] },

  build: {
    a: [{ title: 'A poster', kind: 'poster', head: 'LOST! ONE LION!', text: [
        "Answers to the name of Gerald.",
        "Last seen: outside the butcher's, Tuesday.",
        "What to do: 1. Stay calm.|2. Do not run.|3. Telephone the zoo.",
        "~Gerald has had his breakfast.|~He has not had his lunch."],
      qs: [{ ask: "Why are the biggest words at the top?", opts: [["So that people notice the danger straight away"], ["So that Gerald will be able to read them", 'L'], ["So that there is less room for the small print", 'G'], ["So that the poster looks more expensive", 'G']], proof: null },
        { ask: "Why is “What to do” written as a numbered list?", opts: [["So that people can follow it quickly, in order"], ["So that people can choose their favourite one", 'O'], ["So that people know how many lions there are", 'X'], ["So that people laugh and forget to worry", 'O']], proof: null },
        { ask: "What important news is hidden in the small print?", opts: [["The lion may be hungry"], ["The lion is called Gerald", 'D'], ["The lion was seen on Tuesday", 'D'], ["The lion is back at the zoo", 'O']], proof: [["has not had his lunch"]] }] }],
    b: [{ title: 'A news site', kind: 'news', head: 'SCIENTISTS SAY CHOCOLATE MAKES YOU TALLER', text: [
        "By Paige Turner. Updated one minute ago.|Paid for by the Chocolate Council.",
        "Photo: a basketball player holding a chocolate bar.",
        "Eating chocolate every day could add centimetres to your height, a new study claims.|You won't believe number four!",
        "In the study, eleven children ate chocolate for a year.|All of them grew.",
        "~A group of children who ate no chocolate grew by the same amount."],
      qs: [{ ask: "What job is the photo doing?", opts: [["It makes a link between chocolate and being tall"], ["It proves that the player grew by eating chocolate", 'F'], ["It shows one of the children from the study", 'X'], ["It explains how the scientists measured people", 'G']], proof: null },
        { ask: "Which detail near the top should make you suspicious?", opts: [["Who paid for the story"], ["When the page was updated", 'D'], ["Who the reporter was", 'D'], ["What was in the photo", 'D']], proof: [["Chocolate Council"]] },
        { ask: "Why was the last line put at the bottom, in small print?", opts: [["It shows that the headline is wrong"], ["It is the least useful fact in the story", 'O'], ["It is a joke to finish off the story", 'X'], ["It was added by one of the children", 'G']], proof: [["grew by the same amount"]] }] }] }
};
