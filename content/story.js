/* Story chapters between cases. `when` says whether the chapter has been earned. {name} is the player. */
window.CHAPTERS = [
  { title: 'The empty desk', when: () => true, lines: [
    ['chief', 'calm', "So you're {name}. Chief Moana Tait. Welcome to the Bureau of Missing Marvels. Mind the bucket, the roof leaks. So does the bucket."],
    ['pip', 'happy', "I'm Pip! I solve things very quickly!"],
    ['chief', 'calm', "Pip solves things before they have happened. It is not the same as solving them."],
    ['chief', 'calm', "Museums all over the world are losing their treasures, and every thief leaves a note. We have forty-one notes. Nobody here has read them properly. We are all… skimmers."],
    ['kea', 'happy', "Kraa."],
    ['pip', 'calm', "That's Exhibit B. He's a kea. Don't ask about Exhibit A."],
    ['chief', 'calm', "We need somebody who reads every word. You can have that desk by the window. Nobody has used it for a long time."]] },
  { title: 'A true note', when: (S) => S.checkDone, lines: [
    ['chief', 'calm', "I have pinned all forty-one notes to the wall. They are signed O.F. That is Ondine Farthing: green coat, excellent handwriting, never caught."],
    ['pip', 'happy', "And a liar!"],
    ['chief', 'calm', "That's the odd thing. I had the notes checked. Every word in every one of them is true."],
    ['pip', 'oops', "So the thief tells the truth, and the museums…?"],
    ['chief', 'calm', "Let's not get ahead of the evidence, Pip. For once."]] },
  { title: 'The drawer', when: (S) => S.cases.c1?.done, lines: [
    ['pip', 'oops', "{name}, I was looking for a stapler, and I opened the bottom drawer of your desk. It was stuck."],
    ['pip', 'calm', "There's a library card in it. Really old. It says “Best Reader in the Bureau”. The name has been scratched out."],
    ['kea', 'oops', "Kraa. Kraa."],
    ['pip', 'oops', "He never makes that noise. He only makes it when somebody he knows has left."]] },
  { title: 'Forty pages, unopened', when: (S, share) => S.cases.c1?.done && (share >= .4 || S.cases.c2?.done), lines: [
    ['chief', 'oops', "You've found the card. I suppose you were bound to. You do read things."],
    ['chief', 'calm', "Years ago, somebody at that desk sent me a report. It said that a museum label was a lie. It was marked “urgent”. It was forty pages long."],
    ['pip', 'calm', "What did it say?"],
    ['chief', 'oops', "I don't know, Pip. I put it in a pile. I said that I would read it later."]] },
  { title: 'A coat on the hook', when: (S, share) => S.cases.c1?.done && (share >= .75 || S.cases.c3?.done), lines: [
    ['pip', 'happy', "{name}! There's a wet green coat on the hook by the door! It wasn't there this morning!"],
    ['chief', 'oops', "And the report is gone from my pile."],
    ['pip', 'oops', "There's a note. “I waited nine years for someone to read this. I think I have found them. The next label is much worse. O.F.”"],
    ['chief', 'calm', "Get your hat, {name}. There will be another case."]] }
];
