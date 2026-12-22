/* The opening check: one question on each skill, wrapped in a very small mystery. */
window.CHECK = {
  title: 'The Case of the Missing Lunch',
  texts: {
    pip: { title: "Pip's report", kind: 'typed', skill: 'infer', head: 'REPORT BY PIP OKAFOR, JUNIOR DETECTIVE', steady: [
      "Somebody has eaten the Chief's lunch.|It was a cheese and pickle sandwich in a blue box with a very stiff lid.",
      "I left the box on the windowsill at noon, beside the open window.|When I came back, the box was empty.|We are three floors up.",
      "There were crumbs on the outside ledge.|There was also a long green feather, but I don't think that matters."] },
    poster: { title: 'The poster on the fridge', kind: 'poster', skill: 'wording', head: 'ARE YOU STILL EATING SANDWICHES?', steady: [
      "Everybody who is anybody eats pie!", "Fennel's Pie Cart sells the happiest pies in Wellington.", "Come today, before they are gone!",
      "~Each pie costs nineteen dollars.|~We do not give refunds, even if you cry."] },
    witness: { title: 'Two witnesses', kind: 'letter', skill: 'compare', head: '', steady: [
      "Mrs Tan, window cleaner: At ten past twelve I saw a green bird on your ledge.|It was wrestling with a blue box, and the bird was winning.",
      "Mr Boyd, across the road: Around lunchtime I looked up and saw a large parrot, or a small dragon.|It was standing on your ledge and eating something.|I did not have my glasses on."] },
    memo: { title: "The Chief's memo", kind: 'typed', skill: 'words', head: 'TO ALL STAFF', steady: [
      "Our kea, Exhibit B, is incorrigible.|We have scolded him, bribed him, and locked the biscuits in a drawer.|He now has the key.",
      "Please do not leave food where he can reach it.|He can reach everything."] }
  },
  steps: [
    { t: 'talk', place: 'wellington', lines: [
      ['chief', 'calm', "Before I send you after a real thief, {name}, I need to see how you read. Somebody has eaten my lunch."],
      ['pip', 'happy', "I have written a report! It is very thorough!"],
      ['chief', 'calm', "There are eight questions. Guessing is allowed, but looking back at the page is better. Nobody here is in a hurry."]] },
    { t: 'q', id: 'k1', skill: 'infer', texts: ['pip'], ask: "Who, or what, probably took the sandwich?", opts: [["Something that flew in at the window"], ["Pip, who was alone with the box", 'G'], ["Somebody who climbed the stairs", 'G'], ["The Chief, who forgot eating it", 'G']], proof: [["crumbs on the outside ledge", "long green feather", "three floors up"]] },
    { t: 'q', id: 'k2', skill: 'key-ideas', texts: ['pip'], ask: "Pip gets one line to tell the Chief what matters most. Which is best?", opts: [["There was a green feather, and crumbs on the outside ledge"], ["The sandwich had cheese and pickle in it", 'D'], ["The box was blue, with a very stiff lid", 'D'], ["Pip put the box down at noon", 'D']], proof: null },
    { t: 'q', id: 'k3', skill: 'wording', texts: ['poster'], ask: "“Everybody who is anybody eats pie!” How does this line try to work on you?", opts: [["It makes you feel left out if you don't buy a pie"], ["It proves that most people in Wellington eat pie", 'F'], ["It explains how the pies are made", 'D'], ["It warns you not to eat too many pies", 'O']], proof: null },
    { t: 'q', id: 'k4', skill: 'build', texts: ['poster'], ask: "Why is the price at the bottom in tiny letters?", opts: [["They hope you won't notice how much it costs"], ["The price is the part they are proudest of", 'O'], ["Numbers always go at the bottom of a poster", 'G'], ["They ran out of room for big letters", 'G']], proof: [["nineteen dollars"]] },
    { t: 'q', id: 'k5', skill: 'viewpoint', texts: ['poster'], ask: "Who made this poster, and what do they want?", opts: [["The pie cart, and they want you to buy a pie"], ["The Chief, who wants everyone to eat better", 'G'], ["A doctor, who wants to warn you about pies", 'O'], ["A reporter, who wants to compare two lunches", 'G']], proof: [["happiest pies in Wellington"]] },
    { t: 'q', id: 'k6', skill: 'compare', texts: ['witness'], ask: "What do both witnesses agree about?", opts: [["Some kind of creature was on the ledge around lunchtime"], ["The creature was definitely a green bird", 'P'], ["A small dragon was eating the sandwich", 'P'], ["The box on the ledge was blue", 'P']], proof: [["green bird on your ledge"], ["large parrot", "standing on your ledge"]], ask2: "Tap one line from each witness that shows it." },
    { t: 'q', id: 'k7', skill: 'words', texts: ['memo'], ask: "What does “incorrigible” mean here?", opts: [["Impossible to teach good manners"], ["Too sick to be moved", 'G'], ["Correct about most things", 'W'], ["Loved by everybody in the office", 'G']], proof: [["scolded him", "has the key"]] },
    { t: 'q', id: 'k8', skill: 'conclude', texts: ['pip', 'witness', 'memo'], ask: "Which conclusion fits all of the evidence?", opts: [["Exhibit B opened the box and ate the sandwich on the ledge"], ["Mr Boyd's small dragon flew in and stole the sandwich", 'P'], ["Mrs Tan took the box while she was cleaning the window", 'G'], ["Exhibit B unlocked the drawer, so he can't have been outside", 'P']], proof: null },
    { t: 'talk', place: 'wellington', end: true, lines: [
      ['kea', 'happy', "Kraaaa."],
      ['pip', 'oops', "He's got pickle on his beak."],
      ['chief', 'calm', "Thank you, {name}. You looked back at the page. Pip, you could try that."]] }
  ]
};
