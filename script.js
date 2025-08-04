let current = 0;
let score = 0;
let time = 30;
let timerInterval;

const questionBox = document.getElementById('question-box');
const scoreSpan = document.getElementById('score');
const timeSpan = document.getElementById('time');
const feedback = document.getElementById('feedback');

// Task descriptions
const taskDescriptions = {
  'wordformation': 'Complete the gap with the correct form of the WORD IN CAPITAL.',
  'mcq': 'Choose the correct option.',
  'multi': 'Are BOTH options correct or ONLY ONE?',
  'audio': 'Listen and write the answer.',
  'fill': 'Complete the gap with ONE word.',
  'error': "Correct the ONE MISTAKE in the phrase. Write the word into the gap."
  // add your new task types here:
};

const questions = [
  {
    type: 'mcq',
    task: 'Choose the correct option.',
    content: 'July 3rd is international Plastic Bag Free Day - it is a day about making a little change to make a big ___ for the better in the future.',
    options: ['impression', 'effect', 'affect', 'impact'],
    answer: 'impact'
  },
  {
  type: 'mcq',
  content: "The Mayan Civilization is extinct? There are 7 million Mayans still ___ in Mexico and Guatemala. While some of them live on the outskirts of society, a large percentage of them are completely assimilated into modern life.",
  options: ['live', 'living', 'to live', 'to living'],
  answer: 'living'
},
{
  type: 'mcq',
  content: "The defibrillator is actually used ___ stop the heart that is beating incorrectly, in the hope of restarting it to beat properly.",
  options: ['for', 'with', 'for to', 'to'],
  answer: 'to'
},
{
    type: 'mcq',
    content: "Elvis Presley had black hair? Elvis used to dye his hair black for most of his career. His real hair color was ___.",
    options: ['white', 'yellow', 'highlights', 'blonde'],
    answer: 'blonde'
  },
  {
    type: 'mcq',
    content: "St. Patrick was Irish? St. Patrick was ___ Welsh or Scottish. He was kidnapped and shipped to Ireland at 16 as a slave.",
    options: ['neither', 'or', 'either', 'nor'],
    answer: 'either'
  },
  {
    type: 'mcq',
    content: "Mozart's middle name was Amadeus? Mozart did have a ___ of Amade, but he was never called Amadeus.",
    options: ['surname', 'maiden name', 'pen name', 'nickname'],
    answer: 'nickname'
  },
  {
    type: 'mcq',
    content: "Milk is considered essential to your overall health. Milk is just one of ___ different sources for calcium and Vitamin D.",
    options: ['many', 'much', 'little', 'few'],
    answer: 'many'
  },
  {
    type: 'mcq',
    content: "Excessive smoke in your lungs is what causes cancer. The Radon and Polonium in the smoke is ___ to account for almost all cases of cigarette related lung cancer.",
    options: ['so', 'very', 'enough', 'too'],
    answer: 'enough'
  },
  {
    type: 'mcq',
    content: "___ overworked can cause a nervous breakdown. Nervous breakdowns don't even appear as an official mental health disorder.",
    options: ['Being', 'Be', 'To be', 'To being'],
    answer: 'Being'
  },
  {
    type: 'mcq',
    content: "Biodiesel is more expensive, increases the overall ___ of food and still pollutes the environment in much the same way as gasoline.",
    options: ['prize', 'buy', 'cost', 'sell'],
    answer: 'cost'
  },
  {
    type: 'mcq',
    content: "Highly social people are not in any way healthier than non social people; however, they are usually ___.",
    options: ['happier', 'most happy', 'more happily', 'the most happily'],
    answer: 'happier'
  },
  {
    type: 'mcq',
    content: "The Big Bang was actually an expansion of space, ___ an explosion.",
    options: ['not', 'when', 'although', 'because'],
    answer: 'not'
  },
  {
    type: 'mcq',
    content: "Plain hand soap doesn't kill germs. ___ it does is that it lifts the germs off the surface of your skin, forcing them to be washed down the drain.",
    options: ['That', 'Which', 'What', 'This'],
    answer: 'What'
  },
  {
    type: 'mcq',
    content: "Alcohol is a great disinfectant for intact skin and inanimate objects; however, alcohol ___ effective when applied to open wounds.",
    options: ['is not', 'does not', 'has not', 'cannot'],
    answer: 'is not'
  },
  {
    type: 'mcq',
    content: "While eggs contain a large amount of cholesterol in their yolks, ___ cholesterol clogs our arteries, considering eggs as bad for your heart is simply wrong.",
    options: ['while', 'and', 'as', 'but'],
    answer: 'and'
  },
  {
    type: 'mcq',

    content: "The myth that wild dolphins are friendly and will come to your assistance when you're in trouble is absolutely false. In fact, many people have been bitten or injured while ___ to swim with wild dolphins.",
    options: ['try', 'to try', 'to trying', 'trying'],
    answer: 'trying'
  },
  {
    type: 'mcq',
    content: "Eating a lot of fruit is healthy. Actually, fruit has a lot of fructose, a type of sugar, which is not good in large quantities. Excessive sugar, no ___ where it comes from, is still bad for your body.",
    options: ['mind', 'matter', 'care', 'doubt'],
    answer: 'matter'
  },
  {
    type: 'mcq',
    content: "The legal drinking age, for drinking at a pub, in the United Kingdom is 18; however, if you can get someone ___ to buy the alcohol for you, you can drink it at home at the age of 5 or older.",
    options: ['more', 'another', 'other', 'else'],
    answer: 'else'
  },
  {
    type: 'mcq',
    content: "Slavery became illegal in the United Kingdom ___ April 6th, 2010. However, the status of slavery had never even existed under common law in England.",
    options: ['with', 'on', 'in', 'at'],
    answer: 'on'
  },
   {
    type: 'mcq',
    content: "The 100 Years War actually ___ for 116 years and not 100 years.",
    options: ['spent', 'wasted', 'went', 'lasted'],
    answer: 'lasted'
  },
  {
    type: 'mcq',
    content: "___ Spanish came up with the idea of concentration camps in 1895 to control their civilian population. The conditions weren't as brutal as Auschwitz.",
    options: ['-', 'The', 'A', 'An'],
    answer: 'The'
  },
  {
    type: 'mcq',
    content: "Originally, planes' black box was black but they changed it to orange in 1965 ___ it was easier to find after a plane crash.",
    options: ['because', 'and', 'so', 'but'],
    answer: 'because'
  },
  {
    type: 'mcq',
    content: "The Amish don't use electricity? The Amish use solar power, artificial light, and batteries for their various ___ and business appliances.",
    options: ['house', 'housing', 'housy', 'household'],
    answer: 'household'
  },
  {
    type: 'mcq',
    content: "When you get a text or a call, if your phone vibrates ___ of making a sound, the amount of kinetic energy needed to make your phone move requires far more energy than emitting a sound.",
    options: ['in spite', 'instead', 'in need', 'in favour'],
    answer: 'instead'
  },
  {
    type: 'mcq',
    content: "Recent research into online dating profiles has ___ that the most common job that a person with an online dating profile has is a teacher.",
    options: ['found out', 'sorted out', 'made out', 'said out'],
    answer: 'found out'
  },
  {
    type: 'mcq',
    content: "The Vikings were never one nation, but a collection of different tribes of warriors, explorers and merchants. During the era of Vikings, Scandinavia was separated ___ small areas where a chieftain ruled over his tribe.",
    options: ['for', 'in', 'into', 'by'],
    answer: 'into'
  },
  {
    type: 'mcq',
    content: "E-cigarettes contain formaldehyde and acetone, which can cause eye disorders, respiratory problems, and cancer. The ___ from e-cigarettes are also more common than those of real cigarettes.",
    options: ['chronical effects', 'side effects', 'secundary effects', 'besides effects'],
    answer: 'side effects'
  },
  {
    type: 'mcq',
    content: "If a window or door got opened on a plane, it would cause suction until the pressure stabilized in the cabin after a few seconds. The people that were next to the door or window ___ get sucked out, but the plane wouldn't rip apart.",
    options: ['should', 'might', 'can', 'would'],
    answer: 'would'
  },
  {
    type: 'mcq',
    content: "Space doesn't make your head explode, nor does it make your eyes swell up and burst. If you ___ floating in space without a suit, you would first experience yourself begin to freeze, followed by suffocation.",
    options: ['would be', 'were', 'are', 'will be'],
    answer: 'were'
  },
  {
    type: 'mcq',
    content: "Saturn and Uranus are the only planets that have rings? Jupiter and Neptune also have rings but they are ___ to see.",
    options: ['too faint', 'too much faint', 'too many faints', 'faint too'],
    answer: 'too faint'
  },
  {
    type: 'mcq',
    content: "Only very large stars that die turn into black holes. For example, when our Sun dies in a few billion years, it will collapse into itself and turn ___ a white dwarf.",
    options: ['off', 'away', 'out', 'into'],
    answer: 'into'
  },
  {
    type: 'mcq',
    content: "Air is mostly made up of oxygen? 78% of the air that we ___ is actually nitrogen, and only 21% of it is oxygen.",
    options: ['breath', 'sight', 'breathe', 'sigh'],
    answer: 'breathe'
  },
  {
    type: 'mcq',
    content: "Clones look identical? If you cloned an animal five times, ____ a good chance that you will have five different looking animals.",
    options: ["it's", 'is', "there's", 'there'],
    answer: "there's"
  },
  {
    type: 'mcq',
    content: "Mushrooms are plants? Mushrooms are fungi. Mushrooms have a DNA that's closer ___ an animal than a plant. Strangely enough, mushrooms have more genetic similarities to human beings than to any tree or flower.",
    options: ['at', 'of', '-', 'to'],
    answer: 'to'
  },
  {
    type: 'mcq',
    content: "The busy city of Giza is only a few miles away from the pyramids. There are pizza franchises located on the strip across the pyramids, ___ you can see them while you're ordering your food.",
    options: ['in where', 'where', 'in that', 'that'],
    answer: 'where'
  },
  {
    type: 'mcq',
    content: "The tallest mountain in Europe is Mont Blanc? Mount Elbrus was thought to be in Asia but it is actually in Europe, and at the very ___ of Asia. Since Mount Elbrus is 5,632m high, it makes it the tallest mountain in Europe.",
    options: ['edge', 'point', 'part', 'border'],
    answer: 'edge'
  },
  {
  type: 'mcq',
  content: "England has the world's oldest parliament? Iceland has the oldest parliament, dating ___ to 930 AD.",
  options: ['before', 'ago', 'back', 'backwards'],
  answer: 'back'
},
{
  type: 'mcq',
  content: "Christmas trees originate from the United States? Actually, Christmas trees originate from ___ in the 16th century.",
  options: ['German', 'Germany', 'Almenia', 'Almeny'],
  answer: 'Germany'
},
{
  type: 'mcq',
  content: "The longest waterfall in the world is Niagara Falls? Angel Falls in Venezuela is ___ the longest waterfall in the world.",
  options: ['far', 'a lot', 'by far', 'most'],
  answer: 'by far'
},
{
  type: 'mcq',
  content: "The most common language in the world is English. While 500 million people ___ English worldwide, nearly 2 billion speak Mandarin.",
  options: ['are speaking', 'are spoken', 'to speak', 'speak'],
  answer: 'speak'
},
{
  type: 'mcq',
  content: "Poland is the country with the worst dental care and the United Kingdom was considered to have ___ teeth in Europe.",
  options: ['the better', 'best', 'better', 'the best'],
  answer: 'the best'
},
{
  type: 'mcq',
  content: "Japan exports more soy sauce than any other country. The ___ export more soy sauce than Japan.",
  options: ['Holland', 'Dutchland', 'Hollandia', 'Netherlands'],
  answer: 'Netherlands'
},
{
  type: 'mcq',
  content: "As the highest life expectancy? The average life expectancy in Japan is 83 years old. The country with the highest life expectancy is ___, with 90 years old.",
  options: ['Monaquo', 'Mounaco', 'Monaco', 'Munaco'],
  answer: 'Monaco'
},
{
  type: 'mcq',
  content: "Trees create most of the oxygen on Earth? It's actually algae that provides 90% of all the oxygen ___ the planet.",
  options: ['for', 'in', 'on', 'across'],
  answer: 'on'
},
{
  type: 'mcq',
  content: "While chameleons often do change their color to match that of their environment, they do it ___ communicate.",
  options: ['so that', 'for to', 'so as to', 'in order for'],
  answer: 'so as to'
},
{
  type: 'mcq',
  content: "___ the average height of a French man, Napoleon was actually taller than the average.",
  options: ['Accordingly', 'According to the opinions,', 'According for', 'According to'],
  answer: 'According to'
},
{
    type: 'mcq',
    content: "Life expectancy in the middle ages wasn't as low as many people think. The average age was brought down due to high infant mortality rates, ___, most adults lived well into their late 60s.",
    options: ['but', 'although', 'however', 'in spite of'],
    answer: 'however'
  },
  {
    type: 'mcq',
    content: "Your fingers don't wrinkle because they absorbed water, they wrinkle because your brain sends them a message ___. Many researchers suspect it's to improve our grip on wet surfaces.",
    options: ['with', 'to', '-', 'across'],
    answer: 'to'
  },
  {
    type: 'mcq',
    content: "While the goldfish doesn't remember things like us, their memory is capable to absorb ___ more than 3 seconds of information.",
    options: ['further', 'by far', 'feather', 'far'],
    answer: 'far'
  },
  {
    type: 'mcq',
    content: "Fingernails and hair do not continue to grow after death, yet, the surrounding skin will start to recede, ___ gives off the illusion that the nails are growing.",
    options: ['which', 'that', '-', 'whom'],
    answer: 'which'
  },
  {
    type: 'mcq',
    content: "Dogs don't sweat through their tongue ___ most of their sweat glands are located in their foot pads.",
    options: ['on account of this', 'thus', 'since', 'whereas'],
    answer: 'since'
  },
  {
    type: 'mcq',
    content: "You ___ with all of the brain cells that you will ever have because your brain continues to grow and produce new cells in certain regions.",
    options: ["don't born", "aren't born", "haven' born", "didn't born"],
    answer: "aren't born"
  },
  {
    type: 'mcq',
    content: "Lightning can and does ___ the same spot multiple times. As a matter of fact, the Empire State Building is struck up to 100 times a year.",
    options: ['stroke', 'strick', 'strike', 'struck'],
    answer: 'strike'
  },
  {
    type: 'mcq',
    content: "There is no such thing as having a photographic memory. While there are people who have exceptional memories, they still can't recall events with as much detail ___ a photo taken with a camera.",
    options: ['so', 'as', 'than', 'to'],
    answer: 'as'
  },
  {
    type: 'mcq',
    content: "Shaving your hair doesn't make it thicker. While it ___ feel coarser, that's just because the ends are more blunt from being freshly shaved than from the hair being thicker.",
    options: ['might', 'has to', 'had better', 'ought'],
    answer: 'might'
  },
  {
    type: 'mcq',
    content: "McDonald's burgers can and will rot under the right conditions in order for the processed foods to be broken ___.",
    options: ['apart', 'out', 'down', 'up'],
    answer: 'down'
  },
  {
    type: 'mcq',
    content: "While stress can temporarily increase blood pressure, the ___ causes of chronic high blood pressure are smoking, genetics and a bad diet.",
    options: ['main', 'mane', 'mine', 'maine'],
    answer: 'main'
  },
  {
    type: 'mcq',
    content: "Ostriches don't stick their heads in the ground when they're scared, they flop on the ground and play ___.",
    options: ['die', 'death', 'died', 'dead'],
    answer: 'dead'
  },
  {
    type: 'mcq',
    content: "Most diamonds aren't actually made ___ compressed coal, they're compressed and heated 90 miles below the surface of the Earth, while coal is found at about 2 miles below the Earth's surface.",
    options: ['from', 'with', 'for', 'at'],
    answer: 'from'
  },
  {
    type: 'mcq',
    content: "Actually, dogs and cats don't see in grayscale, they see in different ___ of blue and green.",
    options: ['shadows', 'stroke', 'shades', 'ink'],
    answer: 'shades'
  },
  {
    type: 'mcq',
    content: "People use their entire brain, we just use different parts of the brain ___ different times.",
    options: ['in', 'per', 'with', 'at'],
    answer: 'at'
  },
  {
    type: 'mcq',
    content: "A baby opossum can hang from its tail for a few seconds before it falls ___, but an adult is too heavy.",
    options: ['below', 'under', 'off', 'over'],
    answer: 'off'
  },
  {
    type: 'mcq',
    content: "Sushi doesn't mean raw fish and not all sushi includes raw fish in it. The name 'Sushi' simply refers to ___ dish that includes vinegared rice.",
    options: ['few', 'any', 'little', 'either'],
    answer: 'any'
  },
  {
    type: 'mcq',
    content: "Despite being associated with Chinese cuisine in the United States, fortune cookies were brought in by the Japanese. The cookies are extremely rare in China, where they're actually seen ___ symbols of American cuisine.",
    options: ['similarly', 'than', 'as', 'like'],
    answer: 'as'
  },
  {
    type: 'mcq',
    content: "It's extremely rare that you must wait 24 hours before filing a missing person report. In fact, if there is any evidence of violence or unusual absence, law enforcement agencies ___ the importance of investigating as early as possible.",
    options: ['point at', 'point out', 'point to', 'point for'],
    answer: 'point out'
  },
  {
    type: 'mcq',
    content: "The black belt doesn't necessarily indicate mastery in martial arts. The belt was first introduced for judo in the 1880s to indicate competency of ___ the basic techniques of the sport.",
    options: ['every', 'each', 'another', 'all'],
    answer: 'all'
  },
  {
    type: 'mcq',
    content: "Walt Disney's first animated character was Mickey Mouse? Walt Disney first created Oswald the Lucky Rabbit. While it was successful ___ first, he lost the rights to the character to Universal Studios.",
    options: ['in', 'after', 'at', 'for'],
    answer: 'at'
  },
  {
    type: 'mcq',
    content: "Eskimos don't rub their noses together, but they ___ as close to the person as possible, to be able to smell them.",
    options: ['get', 'arrive', 'step', 'come'],
    answer: 'get'
  },
  {
    type: 'mcq',
    content: "___ the common belief, there's no correlation between eating and cramping, and our bodies are well adapted to simultaneously swim and digest.",
    options: ['Despite', 'In spite', 'Although', 'But'],
    answer: 'Despite'
  },
  {
    type: 'mcq',
    content: "Even from a very low orbit of the International Space Station, the Great Wall is impossible to ___. While this myth is still found in old school textbooks, it was actually disproven by one of China's own astronauts, Yang Liwei.",
    options: ['make up', 'make out', 'make apart', 'make at'],
    answer: 'make out'
  },
  {
    type: 'mcq',
    content: "Many historians actually believe that the ear injury was inflicted by Van Gogh's friend and ___ artist, Paul Gaugin.",
    options: ['follow', 'friend', 'fellow', 'friendship'],
    answer: 'fellow'
  },
  {
    type: 'mcq',
    content: "___ the average height of a French man, Napoleon was actually taller than the average.",
    options: ['Accordingly', 'According to the opinions,', 'According for', 'According to'],
    answer: 'According to'
  },
   {
    type: 'mcq',
    content: "Hydrogen Peroxide doesn't help your wounds heal. The bubbling that you see when you apply it to a wound is the solution attacking you. It causes cellular damage and makes it even ___ for the wound to heal properly.",
    options: ['hard', 'harder', 'more hardly', 'hardlier'],
    answer: 'harder'
  },
  {
    type: 'mcq',
    content: "The ___ of water a person should drink varies wildly from each individual. For example, if you do plenty of physical labor then you should be drinking much more than 8 glasses of water.",
    options: ['size', 'quantifer', 'number', 'amount'],
    answer: 'amount'
  },
  {
    type: 'mcq',
    content: "Newtown never really claimed that the apple fell on his head nor did he make any discoveries that would lead him to develop the theory of universal gravitation until ___ 20 years later.",
    options: ['after', 'nearly', 'afterwards', 'near to'],
    answer: 'nearly'
  },
  {
    type: 'mcq',
    content: "If you were only consuming caffeine, it might dehydrate you to some degree but the water that is contained in most caffeinated drinks offsets that ___.",
    options: ['effect', 'affect', 'impress', 'appeal'],
    answer: 'effect'
  },
  {
    type: 'mcq',
    content: "Bulls are actually color blind and generally react to the bull fighter's waving of the cloth ___ than the actual color of the cloth.",
    options: ['rather', 'much', 'so', 'as'],
    answer: 'rather'
  },
  {
    type: 'mcq',
    content: "All that will happen if you wake up a sleepwalker is that they'll experience confusion for a couple of seconds ___ they come to. However, it's a lot safer to wake them than to let them wander around unconscious.",
    options: ['before of', 'until', 'when', 'unless'],
    answer: 'until'
  },
  {
    type: 'mcq',
    content: "Camel humps are actually large mounds of fat, not water containers, which ___ them to survive in extreme temperatures for long periods of time.",
    options: ['make', 'force', 'let', 'allow'],
    answer: 'allow'
  },
  {
    type: 'mcq',
    content: "Cows can't predict weather conditions and the reason they ___ down is often to chew their cud or just relax.",
    options: ['lay', 'rest', 'lie', 'relax'],
    answer: 'lie'
  },
  {
    type: 'mcq',
    content: "Researchers have found that wild sloths sleep for only 10 hours a day. However, the sloths are ___ captive in zoos sleep up to 16 hours a day, sometimes even more, because they don't need to stay awake to find food.",
    options: ['kept', 'maintained', 'remained', 'held'],
    answer: 'held'
  },
  {
    type: 'mcq',
    content: "Rattlesnakes only rattle their tail when they're frightened. Doing so, alerts predators around them to their presence so they are very ___ where they step. However, they definitely don't want to warn their prey before striking it.",
    options: ['caring', 'careful', 'care', 'careless'],
    answer: 'careful'
  },
  {
    type: 'mcq',
    content: "Gladiators didn't kill each other as often as everyone thinks. The most ___ gladiators were worth a lot of money and they were trained as entertainers, with many living very long lives.",
    options: ['prized', 'reward', 'trophy', 'award'],
    answer: 'prized'
  },
  {
    type: 'mcq',
    content: "Thomas Edison invented many other things, but the first electric light bulb wasn't ___. Several people had invented light bulbs before him, but Edison was the first one who brought out the longer lasting incandescent versions.",
    options: ['one of it', 'one of that', '-', 'it'],
    answer: 'it'
  },
  {
    type: 'mcq',
    content: "Einstein was actually brilliant from an early age. What did happen is that he failed his ___ to the Swiss Polytechnic in Zurich, despite excelling in the math and physics sections.",
    options: ['entrance exam', 'selectivity exam', 'final exam', 'end-term exam'],
    answer: 'entrance exam'
  },
  {
    type: 'mcq',
    content: "The amount of dog years that one human year is equal ___ varies widely between the size and the breed of the dog.",
    options: ['with', 'for', 'to', 'at'],
    answer: 'to'
  },
  {
    type: 'mcq',
    content: "Most researchers and experts say that there is little to no actual evidence that ___ the fact that Vitamin C is good for treating a cold.",
    options: ['supports', 'manages', 'results', 'leads'],
    answer: 'supports'
  },
  {
    type: 'mcq',
    content: "While penguins are mostly monogamous, there are some species, ___ the Emperor Penguin, which is only monogamous for the season.",
    options: ['so such as', 'as such', 'such as', 'as such as'],
    answer: 'such as'
  },
  {
    type: 'mcq',
    content: "___ isn't any one place on the Moon that's always in the dark. The moon constantly rotates on its own axis, which means that every area on the moon is dark at some point in time.",
    options: ['This', 'It', 'That', 'There'],
    answer: 'There'
  },
  {
    type: 'mcq',
    content: "Most experts say that microwave ovens don't ___ enough energy to damage DNA in cells so they can't cause cancer.",
    options: ['give out', 'give off', 'give up', 'give away'],
    answer: 'give off'
  },
  {
    type: 'mcq',
    content: "Adult houseflies ___ live up to one month in the wild, with some living for up to two months.",
    options: ['can', 'must', 'ought', 'need'],
    answer: 'can'
  },
  {
    type: 'mcq',
    content: "Cheese is widely believed to give you more ___ charged dreams but that doesn't necessarily mean that you'll have nightmares.",
    options: ['emotion', 'emotional', 'emotionally', 'emotionfully'],
    answer: 'emotionally'
  },
  {
    type: 'mcq',
    content: "The capital of Australia is ___ Canberra and not Sydney.",
    options: ['actingly', 'actual', 'actualmently', 'actually'],
    answer: 'actually'
  },
  {
    type: 'mcq',
    content: "While you ___ feel cold, there's no evidence that supports that going out in the cold with wet hair will make you sick.",
    options: ['likely to', 'have to', 'able', 'can'],
    answer: 'can'
  },
  {
    type: 'mcq',
    content: "It's common belief that raindrops have a teardrop shape. Raindrops are actually shaped more like kidney beans or ____ small hamburger buns.",
    options: ['really', 'incredibly', 'totally', 'unbelievably'],
    answer: 'really'
  },
  {
    type: 'mcq',
    content: "Gravity can be found everywhere in the solar system. In space, shuttles are in a constant state of free-fall towards the Earth, so astronauts appear ___ weightless because they are falling at the same speed that the shuttle is falling.",
    options: ['like', '-', 'as if', 'as though'],
    answer: '-'
  },
{
  type: 'mcq',
  content: "It doesn't take 7 years to digest chewing gum. ___, it can't be digested at all and will simply pass right through you as is.",
  options: ['Actually', 'A matter of fact', 'In fact', 'Factually'],
  answer: 'In fact'
},
{
  type: 'mcq',
  content: "Bats aren't actually blind. While some do use echolocation, they also have excellent night ___, allowing them to see well in the dark.",
  options: ['vision', 'look', 'view', 'watch'],
  answer: 'vision'
},

  {
    type: 'mcq',
    content: "___ day varies in length. For example, some days can last 50 seconds longer while others will be 50 seconds shorter. Time can never be exact because it all varies on the Earth's rotation, the tides, the weather, and other factors.",
    options: ['Each', 'All', 'Most', 'Some'],
    answer: 'Each'
  },
  {
    type: 'wordformation',
    content: 'During a Pepsi commercial, a pyrotechnic malfunction burned Jackson"s hair off entirely. He had to wear a wig until the day he ___. DEATH', 
    answer: 'died'
  },
{
    type: 'wordformation',
    content: "India's Bollywood is a far larger movie distributor, followed by Nigeria. Hollywood is in ___ place. THREE",
    answer: 'third'
  },
  {
    type: 'wordformation',
    content: "Skydivers can hear what each other are saying? Due to the speed at which they're falling, no matter how loudly they yell at each other, they won't be able to hear ___. THING",
    answer: 'anything'
  },
  {
    type: 'wordformation',
    content: "Galileo invented the telescope? Hans Lippershey invented the telescope in 1608. However, Galileo found out about his ___ and made a much better version a few years later. INVENT",
    answer: 'inventions'
  },
  {
    type: 'wordformation',
    content: "You get one phone call after you've been arrested? All cells are ___ with a phone and you can make as many calls as you want as long as they are prepaid or collect calls. EQUIP",
    answer: 'equipped'
  },
  {
    type: 'wordformation',
    content: "The first domesticated animal was the dog. 14,000 years ago, the first animal to be ___ was the reindeer by the Mongolians. DOMESTIC",
    answer: 'domesticated'
  },
  {
    type: 'wordformation',
    content: "Polar bears are white. A polar bear's fur is transparent and the white color that you ___ in their fur is actually snow. SIGHT",
    answer: 'see'
  },
  {
    type: 'wordformation',
    content: "Cats are lactose ___ and it's extremely dangerous for them to drink milk. TOLERATE",
    answer: 'intolerant'
  },
  {
    type: 'wordformation',
    content: "A blue whale can swallow a car? While the blue whale is ___ massive, it's throat is only big enough to swallow a beach ball. CREDIT",
    answer: 'incredibly'
  },
  {
    type: 'wordformation',
    content: "Humans are the only animals that experience menopause? ___ whales also experience menopause. KILL",
    answer: 'Killer'
  },
  {
    type: 'wordformation',
    content: "Wolves howl to communicate with other wolves. The reason they do this at night is because they're nocturnal animals and they howl upwards because it helps them project the sound to ___ distances. FAR",
    answer: 'further'
  },
  {
    type: 'wordformation',
    content: "Sharks kill more people than any other animal. Sharks only kill about 5 people per year. The animal with the ___ kills is the hippo, which kills up to 3,000 people per year. MANY",
    answer: 'most'
  },
  {
    type: 'wordformation',
    content: "Pigs are one of the cleanest animals. They're one of the only farm animals that make sleeping ___ in their pen. The reason why they're always covered in mud isn't because they're dirty, it's because they don't have sweat glands and the mud helps keep them cool. ARRANGE",
    answer: 'arrangements'
  },
  {
    type: 'wordformation',
    content: "Mammoths went extinct in the Ice Age 15,000 years ago. Mammoths went extinct 4,600 years ago. They were still around when the pyramids were being ___. BUILD",
    answer: 'built'
  },
  {
    type: 'wordformation',
    content: "Only humans hold funerals for their dead. Elephants bury their dead and mourn other elephants. It's even common for them to suffer from depression after the ___ of a loved one. DIE",
    answer: 'death'
  },
  {
    type: 'wordformation',
    content: "Tigers are mostly found in the jungle? There are ___ as many tigers in the United States that in the rest of the world combined. However, a lot of the tigers were brought in through the illegal exotic wildlife trade. TWO",
    answer: 'twice'
  },
  {
    type: 'wordformation',
    content: "The lion is the king of the jungle? The male lion is actually lazier and smaller than a tiger. ___, lions live in Saharan Africa and Asia and not in the jungle. MORE",
    answer: 'Furthermore'
  },
  {
    type: 'wordformation',
    content: "An octopus has eight legs? The octopus has two legs and six arms. The octopus uses its six arms for eating while its two longer leg tentacles propel them ___. FOR",
    answer: 'forward'
  },
  {
    type: 'wordformation',
    content: "Black mamba snakes are black? Black mambas get their name because the ___ of their mouth is black. IN",
    answer: 'inside'
  },
  {
    type: 'wordformation',
    content: "Dolly the sheep was the first cloned animal? The first animal was cloned in 1885, well over a century before Dolly, and it ___ a sea urchin. BE",
    answer: 'was'
  },
  {
    type: 'wordformation',
    content: "Elephants can't jump? An adult elephant can't jump but a ___ one can. The only mammals that can't jump at all are hippos and sloths. YOUTH",
    answer: 'young'
  },
  {
    type: 'wordformation',
    content: "Twins that are attached to each other are called Siamese Twins? Twins that are attached to each other are called ___ Twins. JOIN",
    answer: 'Conjoined'
  },
  {
    type: 'wordformation',
    content: "The most common illness doctors deal with in the United States is the common cold? Depression is the most common diagnosis in the United States. It's the fourth most common diagnosis ___, behind pneumonia, diarrhea, and AIDS. WORLD",
    answer: 'worldwide'
  },
  {
    type: 'wordformation',
    content: "Nicotine causes cancer? Nicotine creates the ___ to smoking, but it's the tar in cigarettes that causes cancer. ADDICT",
    answer: 'addiction'
  },
{
  id: 26,
  type: 'wordformation',
  content: "French ___ originated in France? French fries are actually Belgian and 'frenching' means to cut into thin strips. FRY",
  answer: "fries"
},
{
  id: 27,
  type: 'wordformation',
  content: "Spaghetti originated in Italy? Spaghetti originated in China. Magellan tasted it on his travels in Asian and brought it back to Venice, where it ___ popular. COME",
  answer: "became"
},
{
  id: 28,
  type: 'wordformation',
  content: "Coca-Cola will not dissolve a tooth ___, but it will dissolve it eventually. This is because Coca-Cola contains phosphoric acid and citric acid, the same stuff found in orange juice; therefore, if you put a tooth in orange juice, it will also dissolve eventually. NIGHT",
  answer: "overnight"
},
{
  id: 29,
  type: 'wordformation',
  content: "Honey can last for over 32,000 years before going bad. By the time honey goes bad, you will be long ___. GO",
  answer: "gone"
},
{
  id: 30,
  type: 'wordformation',
  content: "Ketchup is an American invention? Ketchup was originally invented in China, 500 years ago. It was originally made from anchovies and ___ tomatoes. NO",
  answer: "not"
},
{
  id: 31,
  type: 'wordformation',
  content: "McDonalds is the world biggest food brand? Subway is the biggest food brand in the world with 41,641 locations open worldwide, ___ McDonalds has 34,492 locations open worldwide. AS",
  answer: "whereas"
},
{
  id: 32,
  type: 'wordformation',
  content: "The carrots that we eat today have been heavily mutated over 5,000 years. Originally, carrots came from Afghanistan and they were purple with a yellow ___. IN",
  answer: "interior"
},
{
  id: 33,
  type: 'wordformation',
  content: "If you drop your food, you can still eat it if it's spent less than five seconds on the floor? Food is contaminated the ___ that it touches the ground. TWO",
  answer: "second"
},
{
  id: 34,
  type: 'wordformation',
  content: "Olympic Gold Medals are made out of gold? 92.5% of all Olympic Gold Medals is silver, and the very small part ___ is gold. LEAVE",
  answer: "left"
},
{
  id: 35,
  type: 'wordformation',
  content: "Football was invented in England? Football originated in China and was the first known game in early 4 B.C. It was played ___ exactly the same as we play it today. MOST",
  answer: "almost"
},
{
  id: 36,
  type: 'wordformation',
  content: "When you're pregnant, you can't conceive another child? While it is very rare, there are several ___ instances of women getting pregnant once they're already pregnant. The event is called superfetation. DOCUMENT",
  answer: "documented"
},
{
  id: 37,
  type: 'wordformation',
  content: "You can't get a sunburn if you're under water? Sunrays penetrate the water at up to 30 meters. In fact, people are more ___ to get a sunburn while they're in the water because water absorbs sunlight. LIKE",
  answer: "likely"
},
{
  id: 38,
  type: 'wordformation',
  content: "When you cut yourself, you should suck the wound? While many people have done this, the mouth is one of the ___ places to put your open wound in. The mouth is filled with bacteria and you'll much more probable to get your wound infected. BAD",
  answer: "worst"
},
{
  id: 39,
  type: 'wordformation',
  content: "Whitening your teeth is healthy? The procedure that whitens your teeth actually damages the enamel. If you get your teeth whitened, they will appear ___, but will be far more damaged in the long run. HEALTH",
  answer: "healthier"
},
{
  id: 40,
  type: 'wordformation',
  content: "Leaning your neck back when you have a nosebleed? Leaning back when you have a nose bleed causes the blood to go into your throat, which can make you sick. Leaning forward ___ the bleeding and clears your nose. LITTLE",
  answer: "lessens"
},
{
  id: 41,
  type: 'wordformation',
  content: "Contact lenses can get stuck behind your eye? There is no ___ behind your eye, therefore, the lens would have nowhere to go. CAVE",
  answer: "cavity"
},
{
  id: 42,
  type: 'wordformation',
  content: "Humans have two nostrils? We actually have four nostrils, two external ones that we can see and two ___ ones, called choannae, that are connected to the inside of your throat. IN",
  answer: "internal"
},
{
  id: 43,
  type: 'wordformation',
  content: "A woman doesn't have an Adam's apple? All ___ have Adam's apples, they're just not as pronounced as a man's. MAN",
  answer: "women"
},
{
  id: 44,
  type: 'wordformation',
  content: "There are no muscles in your fingers, all finger ___ are done by the muscles in the forearm and palm. MOVE",
  answer: "movements"
},
{
  id: 45,
  type: 'wordformation',
  content: "You would have to be washing your hands with water that is at least 80 degrees Celsius to kill the germs on your hands, which simply isn't ___. Even intense scrubbing under water with soap doesn't kill germs, it simply removes them from your hand so you can wash them down the drain. REAL",
  answer: "realistic"
},
{
  id: 46,
  type: 'wordformation',
  content: "Some people don't have dreams when they sleep? Everyone has dreams, some people just don't remember ___. In fact, the average person has about nine dreams every single night. THEY",
  answer: "theirs"
},
{
  id: 47,
  type: 'wordformation',
  content: "Cleaning your ears with cotton buds is good for your ears? Actually, earwax is there to protect your ears. Pushing a cotton bud into your ear will push the earwax ___ down your ear, which makes you far more prone to infections. FAR",
  answer: "further"
},
{
  id: 48,
  type: 'wordformation',
  content: "Doing crossword puzzles will keep your brain mentally alert? While doing crossword puzzles may improve your ___ to find words, they won't help your brain's overall cognition or memory. ABLE",
  answer: "ability"
},
{
  id: 49,
  type: 'wordformation',
  content: "The bigger the brain, the smarter the person? This myth can easily be busted by looking at different animal species. An average whale's brain can ___ up to 20 pounds, while an average humans brain can be up to 3 pounds. WEIGHT",
  answer: "weigh"
},
{
  id: 50,
  type: 'wordformation',
  content: "The human body can 'sweat out' toxins? Sweat glands are found in your skin, and since they're not connected to any other part of your body's systems, they can't eliminate toxins. Sweat is the body's way of ___ itself, not a way for the body to release toxins. COLD",
  answer: "cooling"
},
  {
    "id": 51,
    "type": "wordformation",
    "content": "Humans can't become resistant to antibiotics but bacteria can. If you take a certain medication many times over a long course of time, there is a chance that the bacteria in your body can become ___ and immune to it. COSTUM",
    "answer": "accostumed"
  },
  {
    "id": 52,
    "type": "wordformation",
    "content": "Chocolate and fried foods cause acne? Acne is caused by many different things, like cosmetics, sweating, high ___, genetics, bacteria, etc. However, eating chocolate or fried foods won't cause you to suddenly get acne. HUMID",
    "answer": "humidity"
  },
  {
    "id": 53,
    "type": "wordformation",
    "content": "Cold showers can help sober people up? Drinking alcohol ___ the bodies core body temperature, and a cold shower would simply put the person at risk for hypothermia. The only thing that can sober a person up is time and rest. LOW",
    "answer": "lowers"
  },
  {
    "id": 54,
    "type": "wordformation",
    "content": "Organic food is more nutritious? What makes a difference in nutrients is how long a certain product sits on the shelf at a grocery store and not if its organic or not. For example, spinach loses about half of its foliate ___ a week. IN",
    "answer": "within"
  },
  {
    "id": 55,
    "type": "wordformation",
    "content": "Skipping breakfast can help you lose weight? Research has shown that people who skip breakfast tend to have higher body weights than those who regularly eat breakfast. This is because the people who skip breakfast ___ to snack on unhealthy alternatives during the day. TENDENCY",
    "answer": "tend"
  },
  {
    "id": 56,
    "type": "wordformation",
    "content": "Avoiding carbohydrates after 5 PM will help you lose weight? There were studies done that show that the body doesn't react any ___ if you were to eat carbohydrates after 5 PM. DIFFERENCE",
    "answer": "differently"
  },
  {
    "id": 57,
    "type": "wordformation",
    "content": "Low carbohydrate diets are good for you? Your brain needs carbohydrates to function. Your body can't tell which types of carbohydrates you ___ it, so it's best to get them from whole grains and fruits, as those foods are packed with other types of nutrients as well. FOOD",
    "answer": "feed"
  },
  {
    "id": 58,
    "type": "wordformation",
    "content": "Chocolate is an antidepressant? Chocolate was claimed to have the ability to boost serotonin levels, which make you feel good. Serotonin levels increase only if the protein content of the food is ___ than 2% and chocolate contains about 5% of protein. LITTLE",
    "answer": "less"
  },
  {
    "id": 59,
    "type": "wordformation",
    "content": "It takes 21 days to form a new habit? A study done on evaluated behavior change found that creating a new habit takes an average of 66 days. However, the study also found that there were wide ___ between its subjects; for example, some would take 18 days while others would take 254 days. VARY",
    "answer": "variations"
  },
  {
    "id": 60,
    "type": "wordformation",
    "content": "Eating meat is bad for your health? Lean meat is a ___ in a healthy diet. While chicken, fish, and red meat do contain some cholesterol, they also contain lots of iron, protein and zinc. NEED",
    "answer": "necessity"
  },
  {
    "id": 61,
    "type": "wordformation",
    "content": "Washing raw meat before cooking gets rid of bacteria? This is a common myth but the fact is that when you cook the meat, the ___ alone will kill all the bacteria that was living in the meat. HOT",
    "answer": "heat"
  },
  {
    "id": 62,
    "type": "wordformation",
    "content": "Cleopatra was Egyptian? Cleopatra ___ to the Ptolemaic dynasty, a family of Greek origin that ruled Egypt after Alexander the Great. LONG",
    "answer": "belonged"
  },
  {
    "id": 63,
    "type": "wordformation",
    "content": "Fire and lava only burn if they touch you? You can actually get flash ___ from standing close to lava, that's why volcanologists wear suits. BURN",
    "answer": "burns"
  },
  {
    "id": 64,
    "type": "wordformation",
    "content": "Rudolph the Red-Nosed Reindeer was male? Rudolph was actually a female because it had antlers. Male reindeer lose ___ antlers in winter. THEY",
    "answer": "their"
  },
  {
    "id": 65,
    "type": "wordformation",
    "content": "Cats stroke you because they like you? Cats don't see themselves as pets, rather, they see themselves as the master and you as the pet. Humans feed them, stroke them, buy things for them, so the cat stroke ___ you that you are its property. MIND",
    "answer": "reminds"
  },
  {
    "id": 66,
    "type": "wordformation",
    "content": "Off-brand gas will hurt your car? Off-brand gas has to meet the same ___ as any brand name gasoline. The only difference might be that Mobil and Shell claim that they put extra engine-cleaning additives in their gasoline. STAND",
    "answer": "standards"
  },
  {
    "id": 67,
    "type": "wordformation",
    "content": "Charles Darwin was the first to publish a book on evolution? The idea of evolution dated back to the 7th century BC. In the early 19th century, there was even a theory of evolution proposed by a Catholic ___ named Jean-Baptise Lamarck. SCIENCE",
    "answer": "scientist"
  },
  {
    "id": 68,
    "type": "wordformation",
    "content": "Subliminal advertising works? Many studies have been done on this topic through carefully controlled laboratory trials and the ___ found that subliminal messages didn't affect the subjects consumer choices or voting preferences. SEARCH",
    "answer": "researchers"
  },
  {
    "id": 69,
    "type": "wordformation",
    "content": "Dreams have symbolic meaning? Dreaming is just a random ___ of your brain's actions when it tries to sort together information and experience that you have given it. It works a lot like a filing system, shifting through all the memories you've created and organizing them in different places. PRESENT",
    "answer": "representation"
  },
  {
    "id": 70,
    "type": "wordformation",
    "content": "Playing Mozart to your baby will make it more likely to become a genius? Recent studies have found that playing Mozart to your baby has no ___ effects other than helping the baby keep calm. OUT",
    "answer": "outside"
  },
  {
    "id": 71,
    "type": "wordformation",
    "content": "You need 8 hours of sleep every night? The amount of sleep a person need ___ from 5 hours to 8 hours; however, an average person needs, at most, 7 hours of sleep. VARY",
    "answer": "varies"
  },
  {
    "id": 72,
    "type": "wordformation",
    "content": "Humid air is heavier than dry air? Dry air is heavier than humid air. There are more molecules of water in humid air, which are lighter than molecules of air. While you can feel the ___ of humid air, it's a lot less dense than dry air. PRESENT",
    "answer": "presence"
  },
  {
    "id": 73,
    "type": "wordformation",
    "content": "The free market can solve all problems? Capitalism, when left by itself, will pursue profit maximization and nothing else. This will naturally turn into monopolies and unregulated monopolies mean small wages, little employment, consumer loss, and increased ___. EQUAL",
    "answer": "inequality"
  },
  {
    "id": 74,
    "type": "wordformation",
    "content": "Private browsing online keeps you anonymous? If you're using Incognito Mode on Google Chrome, it just means that the browser won't keep track of your history, import your bookmarks, or ___ log you into any of your accounts. AUTO",
    "answer": "automatically"
  },
  {
    "id": 75,
    "type": "wordformation",
    "content": "Many people believe that leaving your phone to charge overnight damages the battery, however, there's nothing to back this claim up. Modern smartphones run on lithium ion batteries, which are advanced enough to know when to stop charging once ___ is reached. CAPABLE",
    "answer": "capacity"
  },
  {
    "id": 76,
    "type": "wordformation",
    "content": "More megapixels means a better camera? The quality of an image is determined by how much light the sensor can take in. ___, bigger sensors come with bigger pixels, but the pixels tend to be larger as well. In the end, it's the size of the megapixels that matters more than how many of them there are. TYPE",
    "answer": "Typically"
  },
  {
    "id": 77,
    "type": "wordformation",
    "content": "Breastfeeding makes your child smarter? Breastfeeding won't make your child smarter. Intelligence is linked closely to the genetics the parents pass down to the child and the child's ___ to learn. WILL",
    "answer": "willingness"
  },
  {
    "id": 78,
    "type": "wordformation",
    "content": "You can catch Ebola if someone coughs or sneezes on you? Ebola isn't airborne, meaning that you can't catch it from people coughing and sneezing. It's spread through a person's broken skin or mucous membranes coming into contact with bodily ___ of infected  people. FLOW",
    "answer": "fluids"
  },
  {
    "id": 79,
    "type": "wordformation",
    "content": "The vaccine will completely shield you from getting the flu? While a vaccine does help, there are so many different flu viruses that the vaccine can't ___ protect you from all of them. POSSIBILITY",
    "answer": "possibly"
  },
  {
    "id": 80,
    "type": "wordformation",
    "content": "Vegetarians don't get enough protein? There are plenty of beans and nuts that are high in protein and that vegetarians can eat. Also, it's ___ to note that the average woman needs only 46g of protein per day and an average man needs about 56g. ESSENCE",
    "answer": "essential"
  },
  {
    "id": 81,
    "type": "wordformation",
    "content": "The best way to remove ink stains from your clothes is with hairspray? It's actually the alcohol that's in the hairspray that can help with removing the stains. MOVE",
    "answer": "removing"
  },
  {
    "id": 82,
    "type": "wordformation",
    "content": "The universe is slowing down? In the 1990s, scientists thought that gravity must be slowing down the expansion of the universe. However, recent studies have shown that the universe is ___ at an even faster rate. EXPANSION",
    "answer": "expanding"
  },
  {
    "id": 83,
    "type": "wordformation",
    "content": "The universe is 13.73 billion years old? The European Space ___'s Planck mission found that the universe is 13.82 billion years old. AGENT",
    "answer": "Agency"
  },
  {
    "id": 84,
    "type": "wordformation",
    "content": "Mercury is the hottest planet? Even though Mercury is the closest planet to the Sun, Venus is the hottest planet. It has an average ___ temperature of 864 degrees Fahrenheit or 462 degrees Celsius. FACE",
    "answer": "surface"
  },
  {
    "id": 85,
    "type": "wordformation",
    "content": "Coconut milk is healthy? Just a quarter of a can of coconut milk is three quarters of your daily recommended ___ of saturated fats. TAKE",
    "answer": "intake"
  },
  {
    "id": 86,
    "type": "wordformation",
    "content": "Carrot cake is healthy? Just one slice of carrot cake has 560 calories, that's the same as ___ 14 pieces of bacon. EAT",
    "answer": "eating"
  },
  {
    "id": 87,
    "type": "wordformation",
    "content": "Cats always land on their feet? Cats need time to ___ their body in free-fall, therefore, the shorter the fall, the less likely the cat will land on its feet. JUST",
    "answer": "readjust"
  },
  {
    "id": 88,
    "type": "wordformation",
    "content": "There is an American flag on the Moon? According to Buzz Aldrin, one of the astronauts who was on the Moon, he and Neil Armstrong accidentally placed the original American flag too close to their spacecraft, and when they took off, the flag was ___ away. BLOW",
    "answer": "blown"
  },
  {
    "id": 89,
    "type": "wordformation",
    "content": "Even though we're not really sure who did build Stonehenge, it definitely wasn't the druids. Carbon dating puts the ___ monument centuries before the Celtic tribe with druid priests even arrived in Britain. FINISH",
    "answer": "finished"
  },
  {
    "id": 90,
    "type": "wordformation",
    "content": "Certain wines should only be paired with certain food? All that really matters is your personal preference. No one's taste buds will work in the same way, and as a result, no two people will have the same preference when it comes to which food they ___ with which wine. JOY",
    "answer": "enjoy"
  },
  {
    "id": 91,
    "type": "wordformation",
    "content": "Puking doesn't do anything to clear alcohol out of your system because most of it is already in there. Since alcohol works its way into your system so ___, the only way to get rid of it by puking is to puke it out as soon as you drink it. QUICK",
    "answer": "quickly"
  },
  {
    "id": 92,
    "type": "wordformation",
    "content": "Margarine is actually plastic? Margarine isn't plastic, it's made from vegetable oil. It was originally invented as a ___ substitute for butter in 19th century France. CHEAP",
    "answer": "cheaper"
  },
  {
    "id": 93,
    "type": "wordformation",
    "content": "Pirates wore eye patches to cover a missing eye? Pirate wore eye patches to keep one eye adjusted to ___ while boarding another ship. This means that they only wore the patch before and during a raid. DARK",
    "answer": "darkness"
  },
  {
    "id": 94,
    "type": "wordformation",
    "content": "All pirate ships had a skull flag? The black flag waving on a pirate ship meant that the pirates were ___ to give quarter. When they were attacking, pirates would put up a completely red flag. WILL",
    "answer": "willing"
  },
  {
    "id": 95,
    "type": "wordformation",
    "content": "Taking Aspirin prior to drinking will prevent ___? A study by the American Medical Association found that ingesting aspiring slows the rate at which your body metabolizes alcohol. This increases blood alcohol levels, and makes the effects of alcohol last longer in the body. HANG",
    "answer": "hangovers"
  },
  {
    "id": 96,
    "type": "wordformation",
    "content": "Washington, D.C., has skyscrapers? The highest ___ building in Washington is only 12 stories tall. In fact, the tallest thing in Washington is the Washington Monument that is 329 feet tall. COMMERCE",
    "answer": "commercial"
  },
  {
    "id": 97,
    "type": "wordformation",
    "content": "It's always winter in Moscow? Just like many other cities in the world, Moscow has a winter season and a summer season. While their winters tend to last longer, it doesn't mean that they don't have ___ hot summers as well. SIZZLE",
    "answer": "sizzling"
  },
  {
    "id": 98,
    "type": "wordformation",
    "content": "It's always sunny in Australia? Though much of Australia is dessert, there's plenty of snow to find during the winter seasons in the right parts. For example, it's not ___ to see snow in Canberra, Australia during the winter months. COMMONLY",
    "answer": "uncommon"
  },
  {
    "id": 99,
    "type": "wordformation",
    "content": "If you let your anger out, you'll feel better? Researchers say that letting your anger out doesn't work. In fact, it makes you more angry because the rush of anger that we let out becomes ___, meaning that we are more likely to lash out as a mean of controlling our anger. ADDICT",
    "answer": "addicting"
  },
  {
    "id": 100,
    "type": "wordformation",
    "content": "You'll stay the same shoe size your entire adult life? Feet expand in both length and ___ as you get older so don't be surprised when you need to buy a bigger size of shoe. WIDE",
    "answer": "width"
  },
  {
    "id": 101,
    "type": "wordformation",
    "content": "Bitcoins are ___ because they aren't backed by anything? Bitcoin doesn't need anything to back its value up because, as the subjective theory of value states, anything can have value if it serves a purpose for someone. WORTH",
    "answer": "worthless"
  },
  {
		"id": 102,
		"type": "fill",
		"content": "Oranges have the most vitamin C? In Oranges actually have less vitamin C than ___ other common fruits and vegetables. For example, a cup of shopped red bell pepper has almost three times more vitamin C than an orange.",
		"answer": "many"
	},
	{
		"id": 3,
		"type": "fill",
		"content": "The majority of rich people are investment bankers? Only 19% of the richest people ___ Earth are involved in the finance industry.",
		"answer": "on"
	},
	{
		"id": 4,
		"type": "fill",
		"content": "The five stages of grieving put acceptance at the end but, it actually happens first, ___ more emotional pain followed within the weeks after the death.",
		"answer": "with"
	},
	{
		"id": 5,
		"type": "fill",
		"content": "Men feel the exact same pressure to look as close ___ perfect as they can.",
		"answer": "to"
	},
	{
		"id": 6,
		"type": "fill",
		"content": "Women are more likely to abuse, stalk and attack their partner than men ___.",
		"answer": "are"
	},
	{
		"id": 7,
		"type": "fill",
		"content": "The last resort to defusing a bomb is often to send a robot in and shoot the bomb until it ___ falls apart or it explodes in a safe and covered area.",
		"answer": "either"
	},
	{
		"id": 8,
		"type": "fill",
		"content": "The last resort to defusing a bomb is often to send a robot in and shoot the bomb until it ___ falls apart or it explodes in a safe and covered area.",
		"answer": "either"
	},
	{
		"id": 9,
		"type": "fill",
		"content": "Doctors say that if you're ever knocked out for more than five minutes, you must go to the emergency room as ___ is a very good chance that you have severe brain injury.",
		"answer": "there"
	},
	{
		"id": 10,
		"type": "fill",
		"content": "Falls above 45 feet are almost always fatal, ___ if you land on something soft.",
		"answer": "even"
	},
	{
		"id": 11,
		"type": "fill",
		"content": "Air has weight? Air has ___ weight.",
		"answer": "no"
	},
	{
		"id": 12,
		"type": "fill",
		"content": "Air fresheners work by covering the smell of the odor with an even stronger scent, ___ leaves the odor undetectable.",
		"answer": "which"
	},
	{
		"id": 13,
		"type": "fill",
		"content": "Both of the shadows are the same size as each of them would be as big as the plane ___.",
		"answer": "itself"
	},
	{
		"id": 14,
		"type": "fill",
		"content": "The names England, ___ Britain, British Isles, United Kingdom and the British Commonwealth are interchangeable?",
		"answer": "Great"
	},
	{
		"id": 15,
		"type": "fill",
		"content": "According to the United States Department of Agriculture, ___ green and red, or unripe and ripe, apples are digestible by the stomach.",
		"answer": "both"
	},
	{
		"id": 16,
		"type": "fill",
		"content": "The horses color and markings are purely genetic and don't have ___ to do with the conformation or the temperament of the horse.",
		"answer": "anything"
	},
	{
		"id": 17,
		"type": "fill",
		"content": "Gutenberg was the first European to use movable type, ___ bringing the technology over from China.",
		"answer": "after"
	},
	{
		"id": 18,
		"type": "fill",
		"content": "Now, all modern cars are ready to go as ___ as you turn them on.",
		"answer": "soon"
	},
	{
		"id": 19,
		"type": "fill",
		"content": "Android is ahead ___ Apple.",
		"answer": "of"
	},
	{
		"id": 20,
		"type": "fill",
		"content": "Taping your windows won't do anything to help keep it in place ___ a serious hurricane blows through.",
		"answer": "when"
	},
	{
		"id": 21,
		"type": "fill",
		"content": "Everything in motion will stay in motion, ___ acted upon by an external force.",
		"answer": "unless"
	},
	{
		"id": 22,
		"type": "fill",
		"content": "Some creatures have their environment changed so rapidly that they can't adapt fast ___.",
		"answer": "enough"
	},
	{
		"id": 23,
		"type": "fill",
		"content": "Africa is made ___ of rural and urban regions.",
		"answer": "up"
	},
	{
		"id": 24,
		"type": "fill",
		"content": "Penicillin was toxic at very high doses, which is the same effect that long term penicillin use ___ to human patients.",
		"correct": "does"
	},
	{
		"id": 25,
		"type": "fill",
		"content": "Cinderella has a magic ring or magic slippers made out of gold, silver or some ___ rare metal.",
		"answer": "other"
	},
 {
    "id": 26,
    "type": "fill",
    "content": "Introverted people don't like to talk? Introverted people like to talk, but just when they have something to say. They don't like small talk but if they're talking about something that they're interested in, they can talk for as ___ as an extroverted person.",
    "answer": "long"
  },
  {
    "id": 27,
    "type": "fill",
    "content": "Only brown chickens lay brown eggs? The shell of any egg starts off white and the pigment is added as the egg travels through the chicken. The color of the shell at the end depends entirely ___ the breed of chicken that it comes from.",
    "answer": "on"
  },
  {
    "id": 28,
    "type": "fill",
    "content": "All sharks eat humans? Humans are not a sharks primary food source and every ___ a shark is involved with a human, it's because it's already hunting for a similar sized pray as a human, such as a dolphin or seal.",
    "answer": "time"
  },
  {
    "id": 29,
    "type": "fill",
    "content": "Down syndrome is a rare disorder? Down syndrome is the most common genetic condition. 1 in every 691 babies in the United States is born with Down Syndrome and ___ are more than 400,000 people living with the condition in the United States.",
    "answer": "there"
  },
  {
    "id": 45,
    "type": "fill",
    "content": "Some people can't be hypnotized? Everyone has the ability to be hypnotized because it's a natural, normal state that each of us enter ___ least twice every single day, once when we wake up and once when we fall asleep.",
    "answer": "at"
  },
  {
    "id": 31,
    "type": "fill",
    "content": "Artificial sweeteners cause cancer? There have ___ numerous studies done on the safety of all the different types of artificial sweeteners and researchers haven't found any evidence to suggest that they cause cancer in people.",
    "answer": "been"
  },
  {
    "id": 32,
    "type": "fill",
    "content": "Getting too many vaccines could overwhelm a child's immune system? Children are exposed to 700 foreign substances that trigger an immune response every ___ day. Their bodies constantly face things that attack their immune systems.",
    "answer": "single"
  },
  {
    "id": 33,
    "type": "fill",
    "content": "You can swallow your tongue during a seizure? It's physically impossible for anyone to swallow ___ tongue.",
    "answer": "their"
  },
  {
    "id": 34,
    "type": "fill",
    "content": "All E.coli bacteria is dangerous? In fact, there are strains of E.coli that help with normal human digestive processes. Most people carry this type of strain in their guts all the time without coming down ___ any illnesses.",
    "answer": "with"
  },
  {
    "id": 35,
    "type": "fill",
    "content": "The appearance of autism is relatively new? Autism was first described ___ Leo Kranner in 1943, but the earliest case of a child known to have had autism was written in 1799.",
    "answer": "by"
  },
  {
    "id": 36,
    "type": "fill",
    "content": "It's good to have a sports drink after you exercise? Plain water is the best and most sufficient liquid ___ quench your thirst and replenish any fluids you have lost.",
    "answer": "to"
  },
  {
    "id": 37,
    "type": "fill",
    "content": "Bees gather honey from flowers? Honey bees collect nectar from flowers, they then convert that nectar ___ honey. Therefore, they don't directly gather honey from flowers but they do collect the key ingredient needed for honey.",
    "answer": "into"
  },
  {
    "id": 38,
    "type": "fill",
    "content": "You can tell the age of a lady bug by counting the number of spots on its wings? While lady bugs species can be told apart by the markings on their wings, the spots on the wings won't tell you anything ___ their age.",
    "answer": "about"
  },
  {
    "id": 39,
    "type": "fill",
    "content": "Plasma TVs need to have their plasma changed every couple of years? Even if you did have ___, the top tier plasma brands thatare currently on the market have a half life of 100,000 hours, which is more than enough to outlast your life.",
    "answer": "to"
  },
  {
    "id": 40,
    "type": "fill",
    "content": "Psychopaths are insane? The American Psychiatric Association considers psychopathy to be a personality disorder and ___ argues that psychopaths know the difference between right and wrong and, therefore, are not insane.",
    "answer": "it"
  },
  {
    "id": 41,
    "type": "fill",
    "content": "Depression isn't a real illness? Depression is a complex disorder that has psychological, social and biological origins. Depression is a mental illness that must ___ treated in various ways and it shouldn't be ignored.",
    "answer": "be"
  },
  {
    "id": 42,
    "type": "fill",
    "content": "Antidepressant can cure depression? While antidepressants do help with treating depression, therapy is often necessary along ___ the medication to help a person overcome the disorder.",
    "answer": "with"
  },
  {
    "id": 43,
    "type": "fill",
    "content": "Parrots naturally scream? Parrots don't naturally scream, their owners teach them to scream because we react to them. Parrots quickly learn that when they scream, they get our attention, that's ___ they do it.",
    "answer": "why"
  },
  {
    "id": 44,
    "type": "fill",
    "content": "Birth control pills make you gain weight? In 2011, researchers at the Cochran Database System Review analyzed 49 studies that compared a variety of different birth control methods ___ placebos and found that birth control pills don't cause a woman to gain weight.",
    "answer": "with"
  },
  {
    "id": 45,
    "type": "fill",
    "content": "All penguins live in Antarctica? More than 20 species of penguins live throughout the Southern Hemisphere, and there ___ even tropical species in the Galapagos.",
    "answer": "is"
  },
  {
    "id": 46,
    "type": "fill",
    "content": "Cellphones are dangerous in hospitals? A recent study done in 75 treatment rooms did 450 tests to see if there was interference ___ cellphones and hospital equipment, and found no evidence to support the claim.",
    "answer": "between"
  },
  {
    "id": 47,
    "type": "fill",
    "content": "Eating disorders are a lifestyle choice? Eating disorders are a serious and potentially life threatening mental illnesses. A person who has an eating disorder experiences severe disturbances in their behavior when it ___ to eating and must seek medical attention.",
    "answer": "comes"
  },
  {
    "id": 48,
    "type": "fill",
    "content": "Water is blue because it reflects the sky? Water looks blue because pure water is a blue chemical. The blue color is brought about by the molecular structure as ___ as selective absorption and scattering of the light spectrum.",
    "answer": "well"
  },
  {
    "id": 49,
    "type": "fill",
    "content": "Organic food production doesn't use pesticides? Organic production can use 'natural' pesticides, ___ include mineral salts and pesticides from planet based materials.",
    "answer": "which"
  },
  {
    "id": 50,
    "type": "fill",
    "content": "Rapid weight loss is more likely to be regained? Recent studies suggest that those who drop more weight quickly are more likely to weigh less years ___.",
    "answer": "later"
  },
  {
  "id": 51,
  "type": "fill",
  "content": "Physical education classes are important in the prevention and treatment of childhood obesity? In their current form, physical education classes aren't long enough or intense enough to ___ a difference in the prevention and treatment of childhood obesity.",
  "answer": "make"
},
{
  "id": 52,
  "type": "fill",
  "content": "St. Patrick brought Christianity to Ireland? In 431, before St. Patrick began preaching in Ireland, Pope Celestine sent a bishop known ___ Palladius to convert the Irish into Christianity.",
  "answer": "as"
},
{
  "id": 53,
  "type": "fill",
  "content": "Homemade juices contain all the fiber from the fruit? Juice doesn't contain any fiber. The fiber component of most plants is what creates its structure, when you juice the plant, you take ___ its structure and are left with its juice only.",
  "answer": "away"
},
{
  "id": 54,
  "type": "fill",
  "content": "Solar panels don't work on cloudy days? On cloudy days the solar panels absorb less energy than they normally would but it doesn't mean that they wouldn't work ___ all.",
  "answer": "at"
},
{
  "id": 55,
  "type": "fill",
  "content": "Different countries see different phases of the Moon on the same day? Everyone sees the same phases of the Moon. However, people that live south of the equator and face north to see the Moon, will see it upside ___ so that the reverse side of it is lit up.",
  "answer": "down"
},
{
  "id": 56,
  "type": "fill",
  "content": "Browser cookies track everything that you do online? Almost all browser cookies are a session token that contain your login credentials to that particular website. ___ login credentials are encrypted and hashed by the website to make sure that they're protected.",
  "answer": "All"
},
{
  "id": 57,
  "type": "fill",
  "content": "William Shakespeare was well educated? Shakespeare only went to school as a child and didn't go to university like other upper class children. It was during his time in school as a child that he learned ___ to read and write.",
  "answer": "how"
},
{
  "id": 58,
  "type": "fill",
  "content": "Alcohol kills brain cells? Alcohol has no effect ___ your brain cells and, recently, researchers have found that red wine helps the brain and can prevent dementia in old age.",
  "answer": "on"
},
{
  "id": 59,
  "type": "fill",
  "content": "Deleting files off your computer means that they are gone forever? The majority of files that you have deleted off your computer can be recovered provided ___ you begin the recovery process early enough.",
  "answer": "that"
},
{
  "id": 60,
  "type": "fill",
  "content": "Restarting computer will be bad for your computer in the long run? Restarting your computer won't damage it at all and is actually beneficial to keep ___ running smoothly.",
  "answer": "it"
},
{
  "id": 61,
  "type": "fill",
  "content": "In space, you can hear sounds? In space, there is no atmosphere through which vibrations could pass, therefore, no sound would be ___.",
  "answer": "heard"
},
{
  "id": 62,
  "type": "fill",
  "content": "The United States was the first country to allow women to vote? While the United States ratified the 19th Amendment in 1920, it wasn't the first country to allow women to vote. The first country to allow women to vote was New Zealand, which ___ it in 1893.",
  "answer": "did"
},
{
  "id": 63,
  "type": "fill",
  "content": "Ants are working all the time? Ants only work about one fifth of their life. They only seem to be busy because the ant colony stays busy throughout ___ day.",
  "answer": "the"
},
{
  "id": 64,
  "type": "fill",
  "content": "Bears hibernate? Bears don't hibernate, they become dormant, which is very similar to sleeping. Their temperature, heart rate, and breathing don't slow ___ like an animal's who is hibernating would.",
  "answer": "down"
},
{
  "id": 65,
  "type": "fill",
  "content": "A chicken is considered a flightless bird? Chickens can actually fly for a short ___ of time. The longest recorded flight was for 13 seconds.",
  "answer": "period"
},
{
  "id": 66,
  "type": "fill",
  "content": "All great painters became famous after their death? The majority of master painters, such as Michelangelo and Leonardo da Vinci, were very well known while they ___ alive and were also in high demand.",
  "answer": "were"
},
{
  "id": 67,
  "type": "fill",
  "content": "All Greek sculptures were white? The majority of Greek sculptures were originally painted with different colors but, ___ time, the colors peeled off and only left the white base underneath.",
  "answer": "over"
},
{
  "id": 68,
  "type": "fill",
  "content": "Walt Disney's signature is used as the company logo? The famous signature was made by a company artist and didn't take ___ Walt Disney's signature at all.",
  "answer": "after"
},
{
  "id": 69,
  "type": "fill",
  "content": "The Barbie doll originated in the United States? The Barbie doll originated in Germany and ___ created by the Mattel Company as a gag for stag parties.",
  "answer": "was"
},
{
  "id": 70,
  "type": "fill",
  "content": "Boomerangs were originally made to be returned to the thrower? The original boomerangs were ___ in war and hunting to kill a target from a distance and wasn't meant to return back to the thrower.",
  "answer": "used"
},
{
  "id": 71,
  "type": "fill",
  "content": "Diamonds are the most valuable gem? Actually, rubies sell ___ about 4 to 5 times the cost of diamonds.",
  "answer": "for"
},
{
  "id": 72,
  "type": "fill",
  "content": "Electric fans cool the room? Electric fans actually don't cool the room, the room just feels cooler because the fan blows the warm air radiated by your body away ___ your skin. Leaving an electric fan in an empty room, therefore, is a waste of energy.",
  "answer": "from"
},
{
  "id": 73,
  "type": "fill",
  "content": "The Sun is constantly on fire? The Sun is actually fusing hydrogen atoms into helium, which gives ___ energy that will last for another 4 billion years.",
  "answer": "off"
},
{
  "id": 74,
  "type": "fill",
  "content": "Going from one star system to another only takes a few days? It would ___ tens of thousands of years for our fastest space probe to reach the next nearest star.",
  "answer": "take"
},
{
  "id": 75,
  "type": "fill",
  "content": "Visible light is the only light that exists? Actually, there are other forms of light which you can't see. For example, heat ___ a form of infrared light that you can feel and ultraviolet light can else be felt as heat hitting your skin when you're outside in the Sun.",
  "answer": "is"
},
{
  "id": 76,
  "type": "fill",
  "content": "There is only one type of amnesia? There is a second form of amnesia called anterograde amnesia ___ which you can remember everything that happened in your past but you can't form any new long-term memories.",
  "answer": "in"
},
{
  "id": 77,
  "type": "fill",
  "content": "It's possible to multi-task? Your brain can only engage in one cognitive task ___ a time. That means that for every extra thing that you try to add simply makes it harder for your brain to work efficiently and effectively.",
  "answer": "at"
},
{
  "id": 78,
  "type": "fill",
  "content": "Boys and girls don't have unique gender characteristics at birth? Boys and girls do have unique gender characteristics at birth that are different in ___ physical and hormonal respects. The difference in physical and hormonal characteristics is what affects their inclinations and behavior.",
  "answer": "both"
},
{
  "id": 79,
  "type": "fill",
  "content": "Many people experience a midlife crisis in their 40s or 50s? On the contrary, people aged 40 to 60 ___ found to be more in control of their lives and emotions than younger people.",
  "answer": "are"
},
{
  "id": 81,
  "type": "fill",
  "content": "It's common for people to repress the memories of traumatic experiences? Research shows that people remember traumatic events, such as natural disasters or instances of rape, very well. They will remember disturbing flashbacks ___ almost crystal clear quality.",
  "answer": "with"
},
{
  "id": 82,
  "type": "fill",
  "content": "When taking a test, if you're unsure of your answer, it's best to stick with your initial gut feeling? Actually it's best not to trust our instincts when taking a test. If you have a good reason to believe that you ___ wrong, you should use your head and not your gut feeling.",
  "answer": "are"
},
{
  "id": 83,
  "type": "fill",
  "content": "People can learn information while asleep? People can't learn information ___ asleep because the brain uses that opportunity to organize the information that you have acquired throughout the day.",
  "answer": "while"
},
{
  "id": 84,
  "type": "fill",
  "content": "The Earth is round ___ not a true sphere. It is slightly egg shaped! This is because the Earth rotates. The strong force of the rotation makes it bulge out in the middle.",
  "answer": "but"
},
{
  "id": 85,
  "type": "fill",
  "content": "It's not just your cheeks that turn red and expose your embarrassment when you’re blushing. Your stomach also turns red, but ___ many people will notice this.",
  "answer": "not"
},
{
  "id": 86,
  "type": "fill",
  "content": "Chewing gum boosts mental proficiency and ___ considered a better test aid than caffeine.",
  "answer": "is"
},
{
  "id": 87,
  "type": "fill",
  "content": "If you're a female and you feel ___ your heart beats quicker than your male counterparts, you're not wrong. Women's hearts are proven to beat faster than men's.",
  "answer": "like"
},
{
  "id": 88,
  "type": "fill",
  "content": "Hiccups can last a very long time. The record is held by Charles Osborne - this poor man had hiccups for a total of 68 years ___ stopping!",
  "answer": "without"
},
{
  "id": 89,
  "type": "fill",
  "content": "Santa Claus was issued a pilot's license from the U.S. government in 1927. They also gave him airway maps and promised to keep the runway lights ___.",
  "answer": "on"
},
{
  "id": 90,
  "type": "fill",
  "content": "When you exercise, the burned fat metabolizes to become carbon dioxide, water, and energy. Meaning: you exhale ___ fat that you lose.",
  "answer": "the"
},
{
  "id": 91,
  "type": "fill",
  "content": "In South Dakota, you can get a drivers permit ___ age 14 with parental consent. Once you turn 16, you can get your license.",
  "answer": "at"
},
{
  "id": 92,
  "type": "fill",
  "content": "Birds are the closest living relatives of crocodilians, as well as the descendants of extinct dinosaurs with feathers. This makes ___ the only surviving dinosaurs.",
  "answer": "them"
},
{
  "id": 93,
  "type": "fill",
  "content": "IKEA is an acronym which stands for Ingvar Kamprad Elmtaryd Agunnaryd, which is the founder's name, farm where he grew ___, and hometown.",
  "answer": "up"
},
{
  "id": 94,
  "type": "fill",
  "content": "Scotland was ___ of the few countries able to hold off being conquered by the Romans in the first century A.D.",
  "answer": "one"
},
{
  "id": 95,
  "type": "fill",
  "content": "There are 10,000 underground nuclear bunkers in Beijing, built during the Cold War. ___ were later sold as real estate, and are currently inhabited by 1 million people.",
  "answer": "They"
},
{
  "id": 96,
  "type": "fill",
  "content": "Samsung means “three stars” in Korean. This was chosen by the founder because he wanted the company to ___ powerful and everlasting like stars in the sky.",
  "answer": "be"
},
{
  "id": 97,
  "type": "fill",
  "content": "The number of stars on the EU flag doesn't represent anything. 12 stars were chosen as a number with no political association and for a symbol ___ unity.",
  "answer": "of"
},
{
  "id": 98,
  "type": "fill",
  "content": "Russia has the most man-made satellites in orbit with 1,324. There is a total of 2,271 and U.S. is in second place at 658.",
  "answer": "of"
},
{
  "id": 99,
  "type": "fill",
  "content": "Pitbulls rank high ___ the most affectionate and least aggressive dogs. Pitbulls are only aggressive when forcibly trained as such; usually for illegal dog fighting.",
  "answer": "among"
},
{
  "id": 100,
  "type": "fill",
  "content": "The full Bible has been translated into over 3,000 languages. Among ___ include fictional languages like Elvish, Klingon and Na'vi.",
  "answer": "those"
},
{
  type: 'multi',
  content: 'Which of thIn 1907, a woman was ___  in Boston for wearing a one-piece swimsuit.',
  options: ['locked up in prison', 'put into prison',],
  answer: ['locked up in prison', 'put into prison']
},
{
  "type": "multi",
  "content": "A crocodile ___ a duffel bag on board a flight in the Congo, causing everybody to go to the front of the plane. This caused the plane to crash, leaving only one survivor.",
  "options": ["got away from", "got out of"],
  "answer": ["got out of"]
},
{
  "type": "multi",
  "content": "Sprite was ___ as Coca-Cola's response to the popularity of 7 Up.",
  "options": ["thought up", "made up"],
  "answer": ["thought up", "made up"]
},
{
  "type": "multi",
  "content": "The word “white” ___ the Indo-European root “kweit” meaning “to shine”.",
  "options": ["comes from", "comes of"],
  "answer": ["comes from"]
},
{
  "type": "multi",
  "content": "Although many people think shaving ___ the hair to grow back quicker, there is no scientific evidence for this.",
  "options": ["brings forth", "brings about"],
  "answer": ["brings forth", "brings about"]
},
{
  "type": "multi",
  "content": "In 1999, PayPal was ___ as one of the top ten worst business ideas.",
  "options": ["put down", "put up with"],
  "answer": ["put down"]
},
  {
    "type": "multi",
    "content": "Sonic the Hedgehog is in the Guinness Book of World Records for ___ be the fastest gaming character ever.",
    "options": ["coming to", "getting to"],
    "answer": ["coming to", "getting to"]
  },
  {
    "type": "multi",
    "content": "Each day, your mouth produces anywhere ___ 2 to 4 pints of saliva.",
    "options": ["oscilating from", "ranging from"],
    "answer": ["ranging from"]
  },
  {
    "type": "multi",
    "content": "Bill Gates house was ___ using a Macintosh Computer.",
    "options": ["made up", "done up"],
    "answer": ["done up"]
  },
  {
    "type": "multi",
    "content": "In 1986, a soviet Aeroflot pilot tried to land the plane blindly with all the windows curtained due to a bet with the co-pilot. He crashed and ___ 70 of the 94 passengers on board.",
    "options": ["did away with", "ended up"],
    "answer": ["did away with"]
  },
  {
    "type": "multi",
    "content": "Biting someone with false teeth in Louisiana, USA is ___ aggravated assault.",
    "options": ["looked up to", "looked upon as"],
    "answer": ["looked upon as"]
  },
  {
    "type": "multi",
    "content": "Temperature affects your attitude towards others. For example if you hold a warm coffee as opposed to a cold coffee, you are more likely to ___ more selfless towards others.",
    "options": ["come across as", "come across"],
    "answer": ["come across as"]
  },
  {
    "type": "multi",
    "content": "Nowhere in the Bible does it say there ___ three wise men, just three gifts.",
    "options": ["showed up", "turned up"],
    "answer": ["showed up", "turned up"]
  },
  {
    "type": "multi",
    "content": "Arachibutyrophobia is the fear of peanut butter ___ the roof of the mouth.",
    "options": ["sticking up to", "sticking to"],
    "answer": ["sticking up to", "sticking to"]
  },
  {
    "type": "multi",
    "content": "Ladybugs bleed from their knees when feeling ___.",
    "options": ["freaked out", "cracked up"],
    "answer": ["freaked out"]
  },
  {
    "type": "multi",
    "content": "The creators of the PNG image file format wanted it to be ___ as “ping”.",
    "options": ["told out", "sounded out"],
    "answer": ["sounded out"]
  },
  {
    "type": "multi",
    "content": "World Kindness Day falls on November 13th and is a day to ___ the world by showing just a little kindness to everybody.",
    "options": ["cheer up", "cheer onto"],
    "answer": ["cheer up"]
  },
  {
    "type": "multi",
    "content": "The British tried to invent a ship ___ wood pulp and ice during World War II. Called Project Habakkuk, it was shelved due to costs.",
    "options": ["made out of", "made up for"],
    "answer": ["made out of"]
  },
  {
    "type": "multi",
    "content": "Although the saltwater crocodile has the highest ___ bite force in any animal, the muscles to open its mouth are weak. Its mouth can be shut with a couple layers of duct tape.",
    "options": ["laid down", "written up"],
    "answer": ["laid down", "written up"]
  },
  {
    "type": "multi",
    "content": "The only 15-letter word that can be spelled without a letter ___ again is 'uncopyrightable'.",
    "options": ["bringing up", "coming up"],
    "answer": ["coming up"]
  },
  {
    "type": "multi",
    "content": "___ air in a high altitude environment, plus UV light reflecting off the snow will cause the roof of your mouth to get sunburnt.",
    "options": ["Sighing for", "Gasping for"],
    "answer": ["Gasping for"]
  },
  {
    "type": "multi",
    "content": "Tutankhamun's parents ___ the same family. They were brother and sister.",
    "options": ["belonged to", "joined up in"],
    "answer": ["belonged to"]
  },
  {
    "type": "multi",
    "content": "A bottle of Coca-Cola has a PH scale of 2.8, and could ___ a nail ___ in just 4 days.",
    "options": ["fall...apart", "break...apart"],
    "answer": []
  },
  {
    "type": "multi",
    "content": "The largest snowflake in the world was ___ in 1887. It was 38 cms wide and 20 cms thick.",
    "options": ["bumped into", "come across"],
    "answer": ["bumped into", "come across"]
  },
  {
    "type": "multi",
    "content": "China banned the movie 'Back to the Future' because it ___ time travel.",
    "options": ["bumped into", "come across"],
    "answer": ["bumped into", "come across"]
  },
  {
    "type": "multi",
    "content": "Donald Trump owns and operates around 18 golf courses around the world.",
    "options": ["take over", "preside over"],
    "answer": ["preside over"]
  },
  {
    "type": "multi",
    "content": "Coca-Cola was the first drink that was ever ___ in space.",
    "options": ["taken in", "taken up"],
    "answer": ["taken in"]
  },
  {
    "type": "multi",
    "content": "The U.S. government ___ Indiana University $1million to study memes.",
    "options": ["gave away", "handed in"],
    "answer": ["gave away"]
  },
  {
    "type": "multi",
    "content": "Enceladus, one of Saturn’s smaller moons, ___ 90% of the sunlight, making it more reflective than snow.",
    "options": ["throw back", "send back"],
    "answer": ["throw back", "send back"]
  },
  {
    "type": "multi",
    "content": "Nike was ___ on January 25, 1964, by Bill Bowerman and Phil Knight.",
    "options": ["set up", "started up"],
    "answer": ["set up", "started up"]
  },
  {
    "type": "multi",
    "content": "___ water and staying hydrated will help the fluids in your sinuses from becoming sticky, which causes more snoring.",
    "options": ["Wolfing down", "Gulping down"],
    "answer": ["Gulping down"]
  },
  {
    "type": "multi",
    "content": "In feudal Japan, lords purposely ___ homes with squeaky floors as a defensive measure against ninjas.",
    "options": ["tore up", "pulled up"],
    "answer": ["pulled up"]
  },
  {
    "type": "multi",
    "content": "In 2015, Ariana Grande ___ two MTV Millennial Awards for the “Global Instagrammer of the Year” and “International Hit of the Year” with her single “One Last Time“.",
    "options": ["came into", "came out"],
    "answer": ["came into"]
  },
  {
    "type": "multi",
    "content": "The word “peacock” does not actually ___ both male and female birds. It’s only the males that are called peacocks, while the females are called peahens. Together, the collective name for them is “peafowl”.",
    "options": ["apply to", "use up to"],
    "answer": ["apply to"]
  },
  {
    "type": "multi",
    "content": "The patterns on a giraffe are totally unique - no two giraffes ___ ever the same.",
    "options": ["turn out", "lead to"],
    "answer": ["turn out"]
  },
  {
    "type": "multi",
    "content": "Drink green tea before bed to burn calories while sleeping. Green tea will also ___ your metabolism.",
    "options": ["go up", "push up"],
    "answer": ["push up"]
  },
   {
    "type": "multi",
    "content": "The average inmate at Alcatraz read 75-100 books per year.",
    "options": ["leaf through", "dig into"],
    "answer": ["leaf through"]
  },
  {
    "type": "multi",
    "content": "There are computers ___ for Amish people, with selling points like “No internet, no video, no music”.",
    "options": ["sorted out", "carried out"],
    "answer": ["carried out"]
  },
  {
    "type": "multi",
    "content": "During 1922 and 1933, The Coca-Cola Company was offered a chance to buy the Pepsi-Cola company, and it ___ on three separate occasions.",
    "options": ["turned down", "turned away"],
    "answer": ["turned down"]
  },
  {
    "type": "multi",
    "content": "___ your phone ___ airplane mode will stop ads while playing games.",
    "options": ["Put...in", "Turn...into"],
    "answer": ["Turn...into"]
  },
  {
    "type": "multi",
    "content": "The word “Android” ___ a human with a male robot appearance.",
    "options": ["stands for", "sticks up for"],
    "answer": ["stands for"]
  },
  {
    "type": "multi",
    "content": "The Earth is the only planet in our solar system not ___ either a Greek or Roman God.",
    "options": ["called by", "named after"],
    "answer": ["named after"]
  },
  {
    "type": "multi",
    "content": "In New Jersey, it's illegal to wear a bulletproof vest while ___ a violent crime.",
    "options": ["carrying out", "carrying on"],
    "answer": ["carrying out"]
  },
  {
    "type": "multi",
    "content": "The most leaves ever ___ on a single clover is 56.",
    "options": ["glanced over", "seen through"],
    "answer": ["glanced over"]
  },
  {
    "type": "multi",
    "content": "Strategic incompetence is the art of ___ certain tasks by pretending you don’t know how to do them.",
    "options": ["stumbling in", "shying away from"],
    "answer": ["shying away from"]
  },
  {
    "type": "multi",
    "content": "Strategic incompetence is the art of ___ certain tasks by pretending you don’t know how to do them.",
    "options": ["passed away", "went away"],
    "answer": ["passed away", "went away"]
  },
  {
    "type": "multi",
    "content": "Led Zeppelin originally ___ be called “Lead Zeppelin” but they felt that “thick Americans” would pronounce the word wrong.",
    "options": ["meant to", "cut out to"],
    "answer": ["meant to"]
  },
  {
    "type": "multi",
    "content": "Led Zeppelin originally ___ be called “Lead Zeppelin” but they felt that “thick Americans” would pronounce the word wrong.",
    "options": ["came to", "put to"],
    "answer": ["came to"]
  },
  {
    "type": "multi",
    "content": "In 1325, two Italian city states ___ a bucket which resulted in 2,000 deaths.",
    "options": ["fought out", "fought over"],
    "answer": ["fought over"]
  },
  {
    "type": "multi",
    "content": "Turkey vultures use defensive vomit to ___ any disturbing animal.",
    "options": ["give out", "get rid of"],
    "answer": ["get rid of"]
  },
  {
    "type": "multi",
    "content": "During World War II, the very first bomb ___ Berlin by the Allies killed the only elephant in Berlin Zoo.",
    "options": ["dropped out to", "dropped on"],
    "answer": ["dropped on"]
  },
  {
    "type": "multi",
    "content": "Losing weight is the most common New Year's resolution ___.",
    "options": ["vowed on", "bet in"],
    "answer": ["vowed on"]
  },
  {
    "type": "multi",
    "content": "The smallest possible measurement of length is known as the Planck Length. Anything smaller than this would ___ everything we understand about physics ___.",
    "options": ["break...down", "tear...into pieces"],
    "answer": ["break...down", "tear...into pieces"]
  },
  {
    "type": "multi",
    "content": "The most expensive domain name ever ___ was cars.com for an astonishing $872.3 million.",
    "options": ["paid off", "paid for"],
    "answer": ["paid for"]
  },
  {
    "type": "multi",
    "content": "At any given moment, there are 1,800 thunderstorms happening on Earth. This ___ 16 million storms each year.",
    "options": ["amounts up", "amounts to"],
    "answer": ["amounts to"]
  },
  {
    "type": "multi",
    "content": "People can ___ a psychological disorder called Boanthropy that makes them believe they are a cow.",
    "options": ["go under", "suffer from"],
    "answer": ["suffer from"]
  },
  {
    "type": "multi",
    "content": "Saturn is so big that Earth could ___ it whooping 755 times!",
    "options": ["fit into", "set in"],
    "answer": ["fit into"]
  },
  {
    "type": "multi",
    "content": "When the Titanic sank in 1912, there were 3 dogs that ___. They had all been traveling with their owners in the First Class cabins.",
    "options": ["get on", "pull through"],
    "answer": ["get on", "pull through"]
  },
  {
    "type": "multi",
    "content": "California law does not allow or prohibit lane splitting - when motorcycles ___ other vehicles within the same lane.",
    "options": ["pass by", "pass over"],
    "answer": ["pass by"]
  },
  {
    "type": "multi",
    "content": "Both KitKat and Rolo is ___ globally by Nestlé, except in the U.S., where it's made by their competitor, Hershey's.",
    "options": ["brought forth", "turned out"],
    "answer": ["turned out"]
  },
  {
    "type": "multi",
    "content": "Being in a negative relationship can ___ your immune system.",
    "options": ["cut down", "cut out"],
    "answer": ["cut down"]
  },
  {
    "type": "multi",
    "content": "Being in a negative relationship can ___ your immune system.",
    "options": ["water down", "thin out"],
    "answer": ["water down", "thin out"]
  },
  {
    "type": "multi",
    "content": "October 19th is “Evaluate Your Life Day” - a day to think about your situation in life and wonder how it could be improved. Be sure to ___ the good and bad!",
    "options": ["balance off", "weigh up"],
    "answer": ["weigh up"]
  },
  {
    "type": "multi",
    "content": "Originally, the Eiffel Tower was going to be erected in Barcelona, but the project was ___ because citizens thought it was an eyesore.",
    "options": ["passed up", "ruled out"],
    "answer": ["passed up", "ruled out"]
  },
  {
    "type": "multi",
    "content": "The world's longest place name has 85 letters and ___ in New Zealand.",
    "options": ["cut apart", "cut off"],
    "answer": ["cut off"]
  },
  {
    "type": "multi",
    "content": "The first jet aircraft was invented in Nazi Germany. Development started in 1936, but it first ___ in 1939.",
    "options": ["take off", "take up"],
    "answer": ["take off"]
  },
  {
    "type": "multi",
    "content": "If you were to have your picture taken by the very first camera, you’d need to ___ still for 8 hours.",
    "options": ["sit up", "sit"],
    "answer": ["sit"]
  },
  {
    "type": "multi",
    "content": "Females are better at distinguishing colors, while males excel at keeping track of fast-moving objects and ___ eyes ___ detail from a distance.",
    "options": ["set...on", "lay...on"],
    "answer": ["set...on", "lay...on"]
  },
  {
    "type": "multi",
    "content": "During the Aztec reign, a slave could be ___ 100 cocoa beans.",
    "options": ["sold out", "bought for"],
    "answer": ["bought for"]
  },
  {
    "type": "multi",
    "content": "The famous Lacoste crocodile symbol was ___ in 1933, and became the first designer logo ever.",
    "options": ["put forth", "brought up"],
    "answer": ["put forth", "brought up"]
  },
  {
    "type": "multi",
    "content": "Each day on Neptune ___ around 16 hours, 6 minutes and 36 seconds.",
    "options": ["rolls out", "rolls on"],
    "answer": ["rolls on"]
  },
  {
    "type": "multi",
    "content": "On a 50 hour road trip, each person will consume an average of 5-7 sugary snacks.",
    "options": ["wolf down", "cut down"],
    "answer": ["wolf down"]
  },
  {
    "type": "multi",
    "content": "Sonic the Hedgehog is in the Guinness Book of World Records for ___ be the fastest gaming character ever.",
    "options": ["coming to", "getting to"],
    "answer": ["coming to", "getting to"]
  },
  {
    "type": "multi",
    "content": "Each day, your mouth produces anywhere ___ 2 to 4 pints of saliva.",
    "options": ["oscilating from", "ranging from"],
    "answer": ["ranging from"]
  },
  {
    "type": "multi",
    "content": "Bill Gates house was ___ using a Macintosh Computer.",
    "options": ["made up", "done up"],
    "answer": ["done up"]
  },
  {
    "type": "multi",
    "content": "In 1986, a soviet Aeroflot pilot tried to land the plane blindly with all the windows curtained due to a bet with the co-pilot. He crashed and ___ 70 of the 94 passengers on board.",
    "options": ["did away with", "ended up"],
    "answer": ["did away with"]
  },
  {
    "type": "multi",
    "content": "Biting someone with false teeth in Louisiana, USA is ___ aggravated assault.",
    "options": ["looked up to", "looked upon as"],
    "answer": ["looked upon as"]
  },
  {
    "type": "multi",
    "content": "Temperature affects your attitude towards others. For example if you hold a warm coffee as opposed to a cold coffee, you are more likely to ___ more selfless towards others.",
    "options": ["come across as", "come across"],
    "answer": ["come across as"]
  },
  {
    "type": "multi",
    "content": "Nowhere in the Bible does it say there ___ three wise men, just three gifts.",
    "options": ["showed up", "turned up"],
    "answer": ["showed up", "turned up"]
  },
  {
    "type": "multi",
    "content": "Arachibutyrophobia is the fear of peanut butter ___ the roof of the mouth.",
    "options": ["sticking up to", "sticking to"],
    "answer": ["sticking up to", "sticking to"]
  },
  {
    "type": "multi",
    "content": "Ladybugs bleed from their knees when feeling ___.",
    "options": ["freaked out", "cracked up"],
    "answer": ["freaked out"]
  },
  {
    "type": "multi",
    "content": "The creators of the PNG image file format wanted it to be ___ as “ping”.",
    "options": ["told out", "sounded out"],
    "answer": ["sounded out"]
  },
  {
    "type": "multi",
    "content": "World Kindness Day falls on November 13th and is a day to ___ the world by showing just a little kindness to everybody.",
    "options": ["cheer up", "cheer onto"],
    "answer": ["cheer up"]
  },
  {
    "type": "multi",
    "content": "The British tried to invent a ship ___ wood pulp and ice during World War II. Called Project Habakkuk, it was shelved due to costs.",
    "options": ["made out of", "made up for"],
    "answer": ["made out of"]
  },
  {
    "type": "multi",
    "content": "Although the saltwater crocodile has the highest ___ bite force in any animal, the muscles to open its mouth are weak. Its mouth can be shut with a couple layers of duct tape.",
    "options": ["laid down", "written up"],
    "answer": ["laid down", "written up"]
  },
  {
    "type": "multi",
    "content": "The only 15-letter word that can be spelled without a letter ___ again is 'uncopyrightable'.",
    "options": ["bringing up", "coming up"],
    "answer": ["coming up"]
  },
  {
    "type": "multi",
    "content": "___ air in a high altitude environment, plus UV light reflecting off the snow will cause the roof of your mouth to get sunburnt.",
    "options": ["Sighing for", "Gasping for"],
    "answer": ["Gasping for"]
  },
  {
    "type": "multi",
    "content": "Tutankhamun's parents ___ the same family. They were brother and sister.",
    "options": ["belonged to", "joined up in"],
    "answer": ["belonged to"]
  },
  {
    "type": "multi",
    "content": "A bottle of Coca-Cola has a PH scale of 2.8, and could ___ a nail ___ in just 4 days.",
    "options": ["fall...apart", "break...apart"],
    "answer": []
  },
  {
    "type": "multi",
    "content": "The largest snowflake in the world was ___ in 1887. It was 38 cms wide and 20 cms thick.",
    "options": ["bumped into", "come across"],
    "answer": ["bumped into", "come across"]
  },
  {
    "type": "multi",
    "content": "China banned the movie 'Back to the Future' because it ___ time travel.",
    "options": ["bumped into", "come across"],
    "answer": ["bumped into", "come across"]
  },
  {
    "type": "multi",
    "content": "Donald Trump owns and operates around 18 golf courses around the world.",
    "options": ["take over", "preside over"],
    "answer": ["preside over"]
  },
  {
    "type": "multi",
    "content": "Coca-Cola was the first drink that was ever ___ in space.",
    "options": ["taken in", "taken up"],
    "answer": ["taken in"]
  },
  {
    "type": "multi",
    "content": "The U.S. government ___ Indiana University $1million to study memes.",
    "options": ["gave away", "handed in"],
    "answer": ["gave away"]
  },
  {
    "type": "multi",
    "content": "Enceladus, one of Saturn’s smaller moons, ___ 90% of the sunlight, making it more reflective than snow.",
    "options": ["throw back", "send back"],
    "answer": ["throw back", "send back"]
  },
  {
    "type": "multi",
    "content": "Nike was ___ on January 25, 1964, by Bill Bowerman and Phil Knight.",
    "options": ["set up", "started up"],
    "answer": ["set up", "started up"]
  },
  {
    "type": "multi",
    "content": "___ water and staying hydrated will help the fluids in your sinuses from becoming sticky, which causes more snoring.",
    "options": ["Wolfing down", "Gulping down"],
    "answer": ["Gulping down"]
  },
  {
    "type": "multi",
    "content": "In feudal Japan, lords purposely ___ homes with squeaky floors as a defensive measure against ninjas.",
    "options": ["tore up", "pulled up"],
    "answer": ["pulled up"]
  },
  {
    "type": "multi",
    "content": "In 2015, Ariana Grande ___ two MTV Millennial Awards for the “Global Instagrammer of the Year” and “International Hit of the Year” with her single “One Last Time“.",
    "options": ["came into", "came out"],
    "answer": ["came into"]
  },
  {
    "type": "multi",
    "content": "The word “peacock” does not actually ___ both male and female birds. It’s only the males that are called peacocks, while the females are called peahens. Together, the collective name for them is “peafowl”.",
    "options": ["apply to", "use up to"],
    "answer": ["apply to"]
  },
  {
    "type": "multi",
    "content": "The patterns on a giraffe are totally unique - no two giraffes ___ ever the same.",
    "options": ["turn out", "lead to"],
    "answer": ["turn out"]
  },
  {
    "type": "multi",
    "content": "Drink green tea before bed to burn calories while sleeping. Green tea will also ___ your metabolism.",
    "options": ["go up", "push up"],
    "answer": ["push up"]
  },
  {
    type: 'audio',
    content: "The blue whale's ___ is the size of a VW Beetle and weighs up to 453 kg.",
    audioSrc: 'audio/listening_018.WAV',
    answer: 'heart'
  },
  {
    type: 'audio',
    content: "One of the most widely used symbols for medical ___ is actually the Swiss flag and not a medical symbol.",
    audioSrc: 'audio/listening_019.WAV',
    answer: 'assistance'
  },
  {
    type: 'audio',
    content: "The longest unbroken alliance in world history is between England and Portugal. It has lasted since 1386, and still stands today.",
    audioSrc: 'audio/listening_020.WAV',
    answer: 'alliance'
  },
  {
    type: 'audio',
    content: "Before finally being accepted, J.K. Rowling's original Harry Potter pitch was rejected by 12 ___.",
    audioSrc: 'audio/listening_021.WAV',
    answer: 'publishers'
  },
  {
    type: 'audio',
    content: "It takes Uranus 84 years to orbit the ___ once.",
    audioSrc: 'audio/listening_022.WAV',
    answer: 'Sun'
  },
  {
    type: 'audio',
    content: "So far, two ___ have successfully been eradicated: smallpox and rinderpest. The last case of smallpox was in 1977, and the last of rinderpest was in 2001.",
    audioSrc: 'audio/listening_023.WAV',
    answer: 'diseases'
  },
  {
    type: 'audio',
    content: "'Time ___' occurs in a person when they are perpetually afraid of being late, or of others being late.",
    audioSrc: 'audio/listening_024.WAV',
    answer: 'anxiety'
  },
  {
    type: 'audio',
    content: "___ queens can live for up to 30 years.",
    audioSrc: 'audio/listening_025.WAV',
    answer: 'Ant'
  },
  {
    type: 'audio',
    content: "The logo on the Red Bull cans are not ___, but a type of bovine called a 'gaur'.",
    audioSrc: 'audio/listening_026.WAV',
    answer: 'cattle'
  },
  {
    type: 'audio',
    content: "In Bruges, Belgium, there is an underground pipeline that runs 3,2 kms to transfer ___ from a brewery to the bottling plant.",
    audioSrc: 'audio/listening_027.WAV',
    answer: 'beer'
  },
  {
    type: 'audio',
    content: "The first Primark store opened in ___ in June 1969 under the name Penney's.",
    audioSrc: 'audio/listening_028.WAV',
    answer: 'Dublin'
  },
  {
    type: 'audio',
    content: "Captive tigers in the U.S. alone outnumber the amount of ___ tigers worldwide.",
    audioSrc: 'audio/listening_029.WAV',
    answer: 'wild'
  },
  {
    type: 'audio',
    content: "The 1831 London Bridge was sold in 1962 when it needed to be replaced. It was ___ by Lake Havasu City, Arizona, to help tourism.",
    audioSrc: 'audio/listening_030.WAV',
    answer: 'bought'
  },
  {
    type: 'audio',
    content: "Facebook will track and record nearly everything you do, if you browse the web while ___ in to your Facebook account.",
    audioSrc: 'audio/listening_031.WAV',
    answer: 'logged'
  },
  {
    type: 'audio',
    content: "High ___ are nothing new to the world. In the 18th century, they were fashionable even for children.",
    audioSrc: 'audio/listening_032.WAV',
    answer: 'heels'
  },
  {
    type: 'audio',
    content: "Elephants think people are cute, the same way people think ___ or kittens are cute.",
    audioSrc: 'audio/listening_033.WAV',
    answer: 'puppies'
  },
  {
    type: 'audio',
    content: "Cats, which have blue eyes for the duration of their lives, are likely to be ___.",
    audioSrc: 'audio/listening_034.WAV',
    answer: 'deaf'
  },
  {
    type: 'audio',
    content: "In order to keep Nazis away, a Polish doctor ___ a typhus outbreak. This strategy saved 8,000 people.",
    audioSrc: 'audio/listening_035.WAV',
    answer: 'faked'
  },
  {
    type: 'audio',
    content: "In the United States, each person ___ an average of seven pairs of blue jeans. That’s one for every day of the week!",
    audioSrc: 'audio/listening_036.WAV',
    answer: 'owns'
  },
  {
    type: 'audio',
    content: "During a conversation each speaker's 'turn' averages 2 seconds, and the ___ in between only 200 milliseconds. That figure is nearly universal.",
    audioSrc: 'audio/listening_037.WAV',
    answer: 'pause'
  },
  {
    type: 'audio',
    content: "In Alabama, it is illegal to participate in ___, hunting, gaming, card playing, or racing on Sundays. The fine ranges from $10 to $100.",
    audioSrc: 'audio/listening_038.WAV',
    answer: 'shooting'
  },
  {
    type: 'audio',
    content: "Humans have been performing dentistry since 7000 BC, which makes ___ one of the oldest professions.",
    audioSrc: 'audio/listening_039.WAV',
    answer: 'dentists'
  },
  {
    type: 'audio',
    content: "The first-ever documented ___ film was made in Australia in 1906.",
    audioSrc: 'audio/listening_040.WAV',
    answer: 'feature'
  },
  {
    type: 'audio',
    content: 'Ancient Roman ___ were trained to block out the screams of human pain.',
    audioSrc: 'audio/listening_041.WAV',
    answer: 'surgeons'
  },
  {
    type: 'audio',
    content: 'The Vatican had music that was forbidden to be copied and was only played twice per year. It was secret for almost 150 years until a 14-year-old Mozart ___ it and transcribed it from memory.',
    audioSrc: 'audio/listening_042.WAV',
    answer: 'heard'
  },
  {
    type: 'audio',
    content: 'In 1866, The United States ___ Alaska from Russia for $7.2 million by writing a check.',
    audioSrc: 'audio/listening_043.WAV',
    answer: 'purchased'
  },
  {
    type: 'audio',
    content: 'When dogs are born, they are completely blind and cannot hear anything. The first sense which they develop is the sense of ___.',
    audioSrc: 'audio/listening_044.WAV',
    answer: 'touch'
  },
  {
    type: 'audio',
    content: 'Margherita Pizza uses tomato, mozzarella, and basil toppings to represent the Italian national flag. It was originally to honor the ___ of Italy in 1890.',
    audioSrc: 'audio/listening_045.WAV',
    answer: 'Queen'
  },
  {
    type: 'audio',
    content: 'Sudan has more pyramids than any country. They outnumber ___ pyramids by twice the amount.',
    audioSrc: 'audio/listening_046.WAV',
    answer: 'Egyptian'
  },
  {
    type: 'audio',
    content: 'The money for the Statue of Liberty came from fundraising from auctions, a lottery, and boxing ___ in Europe and the U.S. The Statue cost the French about $250,000, which today would be over $5.5 million.',
    audioSrc: 'audio/listening_047.WAV',
    answer: 'matches'
  },
  {
    type: 'audio',
    content: 'Snakes can help predict earthquakes. They can sense a coming earthquake from 120 kms ___, up to five days before it happens.',
    audioSrc: 'audio/listening_048.WAV',
    answer: 'away'
  },
  {
    type: 'audio',
    content: 'Animal’s yawn based on how large their brain is. The bigger the brain, the longer they ___ yawn.',
    audioSrc: 'audio/listening_049.WAV',
    answer: 'will'
  },
  {
    type: 'audio',
    content: 'San Marino is the ___ smallest country in the world (and the third smallest in Europe).',
    audioSrc: 'audio/listening_050.WAV',
    answer: 'fifth'
  },
  {
    type: 'audio',
    content: "December 3rd is known as 'Roof Over Your Head Day' - a day to be ___ of what we have in life!",
    audioSrc: 'audio/listening_051.WAV',
    answer: 'grateful'
  },
  {
    type: 'audio',
    content: "Michael Jackson's ___ glove was actually just a modified golf glove.",
    audioSrc: 'audio/listening_052.WAV',
    answer: 'shiny'
  },
  {
    type: 'audio',
    content: 'The spiked dog collar was invented by the Ancient Greeks to protect their dogs from ___ attacks.',
    audioSrc: 'audio/listening_053.WAV',
    answer: 'wolf'
  },
  {
    type: 'audio',
    content: 'Mr. and Mrs. originated from using the words master and ___.',
    audioSrc: 'audio/listening_054.WAV',
    answer: 'mistress'
  },
  {
    type: 'audio',
    content: 'Every 10 years, the human skeleton repairs and ___ itself. Essentially, you have different bones now than you did 10 years ago!',
    audioSrc: 'audio/listening_055.WAV',
    answer: 'renews'
  },
  {
    type: 'audio',
    content: 'Houston is the most diverse city in the United States. As of 2010, 43.8% is Latino, 25.6% is White, 23.1% is Black, and 6% is ___.',
    audioSrc: 'audio/listening_056.WAV',
    answer: 'Asian'
  },
  {
    type: 'audio',
    content: 'When water freezes to ice cubes, it will take up 9% more ___.',
    audioSrc: 'audio/listening_057.WAV',
    answer: 'volume'
  },
  {
    type: 'audio',
    content: 'Eating ___ can restrict the effects of 43 different kinds of medications.',
    audioSrc: 'audio/listening_058.WAV',
    answer: 'grapefruit'
  },
  {
    type: 'audio',
    content: 'Dinosaurs would swallow large rocks which stayed in their stomach to help churn and ___ food.',
    audioSrc: 'audio/listening_059.WAV',
    answer: 'digest'
  },
  {
    type: 'audio',
    content: "The word robot comes from the Czech 'robota'. This translates into ___ labor or work.",
    audioSrc: 'audio/listening_060.WAV',
    answer: 'forced'
  },
  {
    type: 'audio',
    content: "Japan is facing a ninja shortage. There is a high demand for 'ninja shows', but it is a ___ tradition and companies have trouble time finding properly trained ninjas.",
    audioSrc: 'audio/listening_061.WAV',
    answer: 'dying'
  },
  {
    type: 'audio',
    content: 'Surgeons who play video games at least 3 hours a week perform 27% faster and make 37% ___ errors.',
    audioSrc: 'audio/listening_062.WAV',
    answer: 'fewer'
  },
  {
    type: 'audio',
    content: 'When cellophane was invented in 1908, it was originally intended to be used to protect table ___ from wine spills.',
    audioSrc: 'audio/listening_063.WAV',
    answer: 'cloths'
  },
  {
    type: 'audio',
    content: "We feel 'hangry' because it's harder for us to control our emotions when our brains are ___ on glucose.",
    audioSrc: 'audio/listening_064.WAV',
    answer: 'low'
  },
  {
    type: 'audio',
    content: 'During the first live iPhone presentation, Steve Jobs had to frequently switch phones ___ his desk. Otherwise, it would run out of RAM and crash.',
    audioSrc: 'audio/listening_065.WAV',
    answer: 'behind'
  },
  {
    type: 'audio',
    content: "In the popular film, The Godfather, the word 'mafia' is never ___ because the actual mafia commanded it.",
    audioSrc: 'audio/listening_066.WAV',
    answer: 'said'
  },
  {
    type: 'audio',
    content: "When ___ down, the word 'almost' is the longest word in the English language to have all of its letters in alphabetical order.",
    audioSrc: 'audio/listening_067.WAV',
    answer: 'written'
  },
  {
    type: 'audio',
    content: 'Greenland voted to leave the European Union in 1985 and has not rejoined ever ___.',
    audioSrc: 'audio/listening_068.WAV',
    answer: 'since'
  },
  {
    type: 'audio',
    content: 'Every second, the human ___ moves about 50 times.',
    audioSrc: 'audio/listening_069.WAV',
    answer: 'eye'
  },
  {
    type: 'audio',
    content: 'People who donate blood in Sweden are sent a text ___ each time their blood saves a life.',
    audioSrc: 'audio/listening_070.WAV',
    answer: 'message'
  },
  {
    type: 'audio',
    content: 'Comets only reflect 4% of the light that ___ on them,the rest is absorbed.',
    audioSrc: 'audio/listening_071.WAV',
    answer: 'falls'
  },
  {
    type: 'audio',
    content: 'Writing down your worries before taking an exam can help combat test anxiety, improve ___ and boost your test scores.',
    audioSrc: 'audio/listening_072.WAV',
    answer: 'performance'
  },
  {
    type: 'audio',
    content: 'Without saliva, humans are ___ to taste food.',
    audioSrc: 'audio/listening_073.WAV',
    answer: 'unable'
  },
  {
    type: 'audio',
    content: 'The smallest thing ever photographed is the ___ of an atom.',
    audioSrc: 'audio/listening_074.WAV',
    answer: 'shadow'
  },
  {
    type: 'audio',
    content: '___ Mercury being the closest planet to the Sun, Venus is the warmest planet.',
    audioSrc: 'audio/listening_075.WAV',
    answer: 'Despite'
  },
  {
    type: 'audio',
    content: 'If you keep smelling something that is not really there, you may be experiencing the earliest ___ of schizophrenia.',
    audioSrc: 'audio/listening_076.WAV',
    answer: 'symptoms'
  },
  {
    type: 'audio',
    content: 'When double rainbows occur, the colors of the second arc are always ___.',
    audioSrc: 'audio/listening_077.WAV',
    answer: 'reversed'
  },
  {
    type: 'audio',
    content: 'In order to protect themselves from poachers, African Elephants have been evolving without tusks, which unfortunately also ___ their species.',
    audioSrc: 'audio/listening_078.WAV',
    answer: 'hurts'
  },
  {
    type: 'audio',
    content: 'In ___, it is illegal to flush the toilet after 10pm.',
    audioSrc: 'audio/listening_079.WAV',
    answer: 'Switzerland'
  },
  {
    type: 'audio',
    content: 'Feel like you need to go to bed? We can survive for much longer without eating food than without sleeping. ___ may change, and you may find it impossible to function after not sleeping for a day or two.',
    audioSrc: 'audio/listening_080.WAV',
    answer: 'Personalities'
  },
  {
    type: 'audio',
    content: "Although you can't always remember what the smell is, your nose can remember around 50,000 different ___.",
    audioSrc: 'audio/listening_081.WAV',
    answer: 'scents'
  },
  {
    type: 'audio',
    content: 'Sunburn can permanently damage your blood vessels, so make sure you wear sun protection when the sun is ___!',
    audioSrc: 'audio/listening_082.WAV',
    answer: 'out'
  },
  {
    type: 'audio',
    content: 'Around 90% of illness and disease are ___ caused or complicated by stress, which is why it’s important to work on reducing stress levels over the course of your life.',
    audioSrc: 'audio/listening_083.WAV',
    answer: 'either'
  },
  {
    type: 'audio',
    content: 'No other creatures besides humans produce tears of emotion. You may see other animals with tears, but these are not ___ emotion.',
    audioSrc: 'audio/listening_084.WAV',
    answer: 'through'
  },
  {
    type: 'audio',
    content: "Your body has lots of iron in it - there's ___ to grow your nails to a maximum of 7,62 cm long!",
    audioSrc: 'audio/listening_085.WAV',
    answer: 'enough'
  },
  {
    type: 'audio',
    content: 'One million billion ___ of information can be stored by the brain.',
    audioSrc: 'audio/listening_086.WAV',
    answer: 'pieces'
  },
  {
    type: 'audio',
    content: "A fever with a temperature of more than 41.9 degrees Celsius is enough to damage your brain significantly and cause ___ if you don't seek medical attention.",
    audioSrc: 'audio/listening_087.WAV',
    answer: 'death'
  },
  {
    type: 'audio',
    content: 'On average, fat cells will exist in your body for 10 years before they are ___.',
    audioSrc: 'audio/listening_088.WAV',
    answer: 'replaced'
  },
  {
    type: 'audio',
    content: "Your little finger is the smallest one on your hand, but it is actually responsible for 50% of your hand ___. Without it, you would notice more difference than losing any of your other fingers.",
    audioSrc: 'audio/listening_089.WAV',
    answer: 'strength'
  },
  {
    type: 'audio',
    content: "Want to know how to tell if somebody is ___? People blink a lot less while telling a lie, and then speed up afterwards.",
    audioSrc: 'audio/listening_090.WAV',
    answer: 'lying'
  },
  {
    type: 'audio',
    content: "If you want to burn maximum calories, go for a run when you first wake up and before you eat anything. ___ on an empty stomach will burn around 20% more calories.",
    audioSrc: 'audio/listening_091.WAV',
    answer: 'Exercising'
  },
  {
    type: 'audio',
    content: 'You can recognize a sound in as little as ___ seconds, which is less time than it takes to blink.',
    audioSrc: 'audio/listening_092.WAV',
    answer: '0.05'
  },
  {
    type: 'audio',
    content: "Your big toe is the most useful one when it comes to moving around - it bears around 40% of your overall body ___.",
    audioSrc: 'audio/listening_093.WAV',
    answer: 'weight'
  },
  {
    type: 'audio',
    content: "On average, the body takes ___ 12 hours to totally digest food that you've just eaten.",
    audioSrc: 'audio/listening_094.WAV',
    answer: 'around'
  },
  {
    type: 'audio',
    content: "The surface area of an adult's set of lungs is approximately 70 ___ meters.",
    audioSrc: 'audio/listening_095.WAV',
    answer: 'square'
  },
  {
    type: 'audio',
    content: "Darker chocolates can have as much ___ as a can of Coca Cola.",
    audioSrc: 'audio/listening_096.WAV',
    answer: 'caffeine'
  },
  {
    type: 'audio',
    content: "Humans have less ___ than a tomato, and worms have just as many genes as humans.",
    audioSrc: 'audio/listening_097.WAV',
    answer: 'genes'
  },
  {
    type: 'audio',
    content: "Red blood cells are responsible for carrying oxygen all over the human body. This is why people with a low blood count often feel tired and ___.",
    audioSrc: 'audio/listening_098.WAV',
    answer: 'fatigued'
  }
];

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function renderQuestion() {
  clearInterval(timerInterval);
  time = 30;
  timeSpan.textContent = time;

  document.getElementById('feedback').style.display = 'none';
  document.getElementById('submitBtn').disabled = false;
  document.getElementById('nextBtn').disabled = false;

  const q = questions[current];
  const taskText = q.task || taskDescriptions[q.type] || 'Complete the task.';

  let html = `<p><strong>Task:</strong> ${taskText}</p>`;
  html += `<p>${q.content}</p>`;

  if (q.type === 'wordformation' || q.type === 'fill') {
    html += '<input type="text" id="userInput" placeholder="Type your answer here" />';
  } else if (q.type === 'mcq') {
    q.options.forEach(opt => {
      html += `<label style="margin-right:10px;"><input type="radio" name="mcq" value="${opt}" /> ${opt}</label>`;
    });
  } else if (q.type === 'multi') {
    q.options.forEach(opt => {
      html += `<label style="margin-right:10px;"><input type="checkbox" name="multi" value="${opt}" /> ${opt}</label>`;
    });
  } else if (q.type === 'audio') {
    html = `
      <p><strong>Task:</strong> ${taskText}</p>
      <p>${q.content}</p>
      <audio id="audioPlayer" controls controlsList="nodownload">
  <source src="${q.audioSrc}" type="audio/mpeg" />
  Your browser does not support the audio element.
</audio>
      <p><em>Timer will start after the audio ends.</em></p>
      <input type="text" id="userInput" placeholder="Type your answer here" />
    `;
  }

  questionBox.innerHTML = html;

  if (q.type === 'audio') {
    const audio = document.getElementById('audioPlayer');
    audio.addEventListener('ended', () => {
      updateTimer();
    });
  } else {
    updateTimer();
  }
}

function checkAnswer() {
  try {
    const q = questions[current];
    const feedback = document.getElementById('feedback');
let userAns = '';

if (q.type === 'wordformation' || q.type === 'fill' || q.type === 'audio' || q.type === 'error') {
  const input = document.getElementById('userInput');
  userAns = input ? input.value.trim().toLowerCase() : '';
} else if (q.type === 'mcq') {
  const selected = document.querySelector('input[name="mcq"]:checked');
  userAns = selected ? selected.value.trim().toLowerCase() : '';
} else if (q.type === 'multi') {
  const checkedBoxes = document.querySelectorAll('input[name="multi"]:checked');
  userAns = Array.from(checkedBoxes).map(cb => cb.value.toLowerCase());
    }

    if ((Array.isArray(userAns) && userAns.length === 0) || (!Array.isArray(userAns) && userAns === '')) {
      feedback.textContent = '⚠️ Please enter an answer before submitting.';
      feedback.className = 'feedback wrong';
      feedback.style.display = 'block';
      return;
    }

    let isCorrect = false;
    if (q.type === 'multi') {
      const correctAnswers = q.answer.map(a => a.toLowerCase()).sort();
      const givenAnswers = userAns.sort();
      isCorrect = JSON.stringify(correctAnswers) === JSON.stringify(givenAnswers);
    } else {
      isCorrect = userAns === q.answer.toLowerCase();
    }

    if (isCorrect) {
      feedback.textContent = '✅ Correct!';
      feedback.className = 'feedback correct';
      score++;
      scoreSpan.textContent = score;
    } else {
      feedback.textContent = '❌ Wrong!';
      feedback.className = 'feedback wrong';
    }

    feedback.style.display = 'block';
    clearInterval(timerInterval);
    document.getElementById('submitBtn').disabled = true;
    document.getElementById('nextBtn').disabled = false;
  } catch (err) {
    console.error('checkAnswer() error:', err);
  }
}

function updateTimer() {
  clearInterval(timerInterval);
  time = 30;
  timeSpan.textContent = time;

  timerInterval = setInterval(() => {
    time--;
    timeSpan.textContent = time;

    if (time <= 0) {
      clearInterval(timerInterval);

      const feedback = document.getElementById('feedback');
      feedback.textContent = `⏰ Time is up! Final score: ${score}`;
      feedback.className = 'feedback wrong';
      feedback.style.display = 'block';

      blockActivity();
    }
  }, 1000);
}

function blockActivity() {
  const inputs = questionBox.querySelectorAll('input');
  inputs.forEach(input => input.disabled = true);

  document.getElementById('submitBtn').disabled = true;
  document.getElementById('nextBtn').disabled = false;
}

document.getElementById('submitBtn').addEventListener('click', checkAnswer);
document.getElementById('nextBtn').addEventListener('click', () => {
  current = (current + 1) % questions.length;
  renderQuestion();
});
document.getElementById('backBtn').addEventListener('click', () => {
  if (current > 0) {
    current--;
    renderQuestion();
  }
});

shuffleArray(questions);
renderQuestion();