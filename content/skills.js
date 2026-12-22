/* The eight reading skills. `year` lines are short descriptions; the official wording is in curriculum/reading-skills.json. */
window.SKILLS = [
  { id: 'infer', core: 1, label: 'Reading between the lines', kid: 'Work out what nobody says.', y6: 'Backs up an inference with evidence from the text', y7: 'Infers about characters, settings and themes across a whole text',
    help: 'Pause a film or a book and ask “How do you know?” about what someone is feeling. Look for the clue together.' },
  { id: 'words', core: 1, label: 'Working out words', kid: 'Take a strange word to pieces.', y6: 'Uses context and word parts to understand challenging words', y7: 'Handles academic and subject words using roots and affixes',
    help: 'At a new word, ask for a guess before giving the meaning. Read on to the next sentence, then check the guess.' },
  { id: 'key-ideas', core: 1, label: 'Finding what matters', kid: 'Three facts fit in the notebook. Which three?', y6: 'Tracks how the key ideas develop and organises the details', y7: 'Summarises themes and explains how details support them',
    help: 'After a chapter or an article, ask to hear about it in one breath. Then ask what was left out, and why.' },
  { id: 'conclude', core: 1, label: 'Drawing a conclusion', kid: 'Make every clue fit.', y6: 'Reaches a reasoned conclusion about the whole text', y7: 'Chooses and explains the evidence for a view',
    help: 'Play detective with small things: whose shoes, which day, who ate the last one. Ask whether every clue fits the answer.' },
  { id: 'viewpoint', core: 1, label: 'Whose side is this?', kid: 'Who wrote it, and what did they leave out?', y6: 'Spots bias and missing information', y7: 'Works out the author’s purpose and how time and place shaped the text',
    help: 'Read an advertisement or a news story together. Ask who made it, what they want, and whose voice is missing.' },
  { id: 'compare', core: 0, label: 'Comparing sources', kid: 'Put two stories side by side.', y6: 'Compares how well texts suit their purpose', y7: 'Explains why texts treat the same topic differently',
    help: 'Find two reviews of the same film or game. Ask what they agree on, then where they differ.' },
  { id: 'wording', core: 0, label: 'How the words work on you', kid: 'What are these words up to?', y6: 'Names persuasive techniques and their effect', y7: 'Explains how language features shape meaning',
    help: 'Collect slippery phrases from adverts and songs. Ask what the words make you picture, and what is really there.' },
  { id: 'build', core: 0, label: 'How a text is built', kid: 'Big letters, small print and everything between.', y6: 'Explains how images, layout and digital features carry meaning', y7: 'Explains how form and structure shape meaning',
    help: 'Look at a website or a leaflet together. Ask what is biggest, what is smallest, and why.' }
];
/* The letter on a wrong answer names the mistake behind it. */
window.SLIPS = {
  F: 'takes a statement at face value', D: 'picks a true detail that doesn’t answer the question', G: 'guesses something the text doesn’t say',
  W: 'goes by what a word looks or sounds like', P: 'uses only part of the evidence', L: 'reads a figure of speech word for word',
  O: 'gets it the wrong way round', X: 'mixes up who, when, where or what kind of text', proof: 'gets the answer but not the line that proves it'
};
